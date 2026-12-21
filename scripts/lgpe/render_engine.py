"""Fast 3D-to-2D oblique orthographic map renderer for Pokémon: Let's Go, Pikachu! & Eevee!"""

import ctypes
import glob
import math
import os
import struct
import subprocess
import sys
import zlib
from pathlib import Path

import lz4.block
import numpy as np
import texture2ddecoder
from PIL import Image

HERE = Path(__file__).resolve().parent
ROOT = HERE.parent.parent
ROMFS = ROOT / ".repo" / "lgpe" / "romfs" / "bin"
GFBMDL_LIB = ROOT / ".repo" / "tools" / "gfbmdl"

if str(GFBMDL_LIB) not in sys.path:
    sys.path.insert(0, str(GFBMDL_LIB))

from GFLib.Model.Model import Model  # noqa: E402

TILT = 0.55
SCALE_OVERWORLD = 0.24  # ~12,000 x 12,000 px for full Kanto
SCALE_INTERIOR = 0.30

# World offsets (dx, dz) in LGPE world units for the 9 overworld areas, anchored on area02 = (0, 0).
# Derived from cross-area gate warp pairs with verified loop closure around Saffron City.
AREA_OFFSETS = {
    "area02": (0.0, 0.0),
    "area01": (-5100.0, -23300.0),
    "area03": (-300.0, -20680.0),
    "area04": (13250.0, -22150.0),
    "area05": (7780.0, -13005.0),
    "area06": (13000.0, -14305.0),
    "area07": (20550.0, -16350.0),
    "area08": (26450.0, -13525.0),
    "area09": (22650.0, -9600.0),
}

# Light direction (normalized) for gentle toon-like top-left sunlight
_LIGHT_DIR = np.array([0.32, 0.88, 0.35], dtype=np.float32)
_LIGHT_DIR /= np.linalg.norm(_LIGHT_DIR)

_FMT_SIZES = {0: (4, "f"), 1: (2, "e"), 3: (1, "B"), 5: (2, "H"), 8: (1, "B")}


def _load_raster_lib():
    so = ROOT / "scripts" / "hgss" / "libraster.dylib"
    src = ROOT / "scripts" / "hgss" / "raster.c"
    if not so.exists() or src.stat().st_mtime > so.stat().st_mtime:
        subprocess.check_call(["cc", "-O3", "-shared", "-fPIC", str(src), "-o", str(so), "-lm"])
    lib = ctypes.CDLL(str(so))
    lib.rasterize_triangles.argtypes = [
        ctypes.c_void_p, ctypes.c_void_p, ctypes.c_int, ctypes.c_int,
        ctypes.c_void_p, ctypes.c_int,
        ctypes.c_void_p, ctypes.c_int, ctypes.c_int,
        ctypes.c_int, ctypes.c_int, ctypes.c_int, ctypes.c_int,
        ctypes.c_float, ctypes.c_float, ctypes.c_float, ctypes.c_float,
        ctypes.c_int, ctypes.c_float,
    ]
    return lib


def _fnv1a_64(s: str) -> int:
    h = 0xCBF29CE484222645
    for ch in s.encode("utf-8"):
        h = ((h ^ ch) * 0x00000100000001B3) & 0xFFFFFFFFFFFFFFFF
    return h


def read_gfpak_indexed(path):
    """Unpack a GFLXPACK (.gfpak) archive as dict[fnv1a_64_hash -> decompressed_bytes]."""
    with open(path, "rb") as f:
        data = f.read()
    if len(data) < 48 or data[:8] != b"GFLXPACK":
        return {}
    ver, reloc, fcnt, foldercnt, ptr_ft, ptr_hp = struct.unpack_from("<IIIIQQ", data, 8)
    out = {}
    for i in range(fcnt):
        h = struct.unpack_from("<Q", data, ptr_hp + i * 8)[0]
        lvl, ctype, sz_dec, sz_cmp, pad, off = struct.unpack_from("<HBxIIIQ", data, ptr_ft + i * 24)
        raw = data[off : off + sz_cmp]
        if ctype == 0:
            dec = raw
        elif ctype == 1:
            dec = zlib.decompress(raw)
        elif ctype == 2:
            dec = lz4.block.decompress(raw, uncompressed_size=sz_dec)
        else:
            continue
        out[h] = dec
    return out


def parse_gfbcol_cells(col_path: Path, step: float = 100.0):
    """Extract (cx, cy, cz) grid cell centers covered by a .gfbcol FlatBuffer polygon mesh."""
    dec = col_path.read_bytes()
    if len(dec) < 24:
        return []

    def _u16(o): return struct.unpack_from("<H", dec, o)[0]
    def _u32(o): return struct.unpack_from("<I", dec, o)[0]
    def _i32(o): return struct.unpack_from("<i", dec, o)[0]
    def _ref(o): return o + _u32(o)
    def _field(tbl, idx):
        vt = tbl - _i32(tbl)
        vsz = _u16(vt)
        off = 4 + idx * 2
        if off >= vsz:
            return None
        fo = _u16(vt + off)
        return (tbl + fo) if fo else None
    def _vec(fp):
        v = _ref(fp)
        return _u32(v), v + 4

    root = _u32(0)
    f_meshes = _field(root, 2)
    if not f_meshes:
        return []
    mcnt, mbase = _vec(f_meshes)
    tris_pts = []
    for mi in range(mcnt):
        m = _ref(mbase + mi * 4)
        f_verts = _field(m, 2)
        f_subs = _field(m, 0)
        if not f_verts or not f_subs:
            continue
        vblen, vbase = _vec(f_verts)
        nverts = vblen // 16
        if nverts == 0:
            continue
        verts = np.array([struct.unpack_from("<3f", dec, vbase + i * 16) for i in range(nverts)], dtype=np.float32)
        scnt, sbase = _vec(f_subs)
        for si in range(scnt):
            st = _ref(sbase + si * 4)
            fp = _field(st, 1)
            if not fp:
                continue
            icnt, ibase = _vec(fp)
            if icnt < 3:
                continue
            idx = np.frombuffer(dec, dtype=np.uint16, count=icnt, offset=ibase).reshape(-1, 3)
            tris_pts.append(verts[idx])
    if not tris_pts:
        return []

    all_tris = np.concatenate(tris_pts, axis=0)
    minx, minz = float(all_tris[:, :, 0].min()), float(all_tris[:, :, 2].min())
    maxx, maxz = float(all_tris[:, :, 0].max()), float(all_tris[:, :, 2].max())
    if maxx - minx < step * 0.6 and maxz - minz < step * 0.6:
        c = all_tris.reshape(-1, 3).mean(axis=0)
        return [(float(c[0]), float(c[1]), float(c[2]))]

    xs = np.arange(minx + step * 0.5, maxx, step)
    zs = np.arange(minz + step * 0.5, maxz, step)
    ax, az = all_tris[:, 0, 0], all_tris[:, 0, 2]
    bx, bz = all_tris[:, 1, 0], all_tris[:, 1, 2]
    cx, cz = all_tris[:, 2, 0], all_tris[:, 2, 2]
    v0x, v0z = cx - ax, cz - az
    v1x, v1z = bx - ax, bz - az
    d00 = v0x * v0x + v0z * v0z
    d01 = v0x * v1x + v0z * v1z
    d11 = v1x * v1x + v1z * v1z
    denom = d00 * d11 - d01 * d01
    valid = np.abs(denom) > 1e-4
    safe_denom = np.where(valid, denom, 1.0)
    centers = []
    for px in xs:
        for pz in zs:
            v2x, v2z = px - ax, pz - az
            d20 = v2x * v0x + v2z * v0z
            d21 = v2x * v1x + v2z * v1z
            u = np.where(valid, (d11 * d20 - d01 * d21) / safe_denom, -1.0)
            v = np.where(valid, (d00 * d21 - d01 * d20) / safe_denom, -1.0)
            hit = np.where(valid & (u >= -0.02) & (v >= -0.02) & (u + v <= 1.02))[0]
            if len(hit) > 0:
                centers.append((float(px), float(all_tris[hit[0], :, 1].mean()), float(pz)))
    return centers


def read_gfpak(path):
    """Unpack all decompressed files from a GFLXPACK (.gfpak) archive."""
    with open(path, "rb") as f:
        data = f.read()
    if len(data) < 48 or data[:8] != b"GFLXPACK":
        return []
    ver, reloc, fcnt, foldercnt, ptr_ft, ptr_hp = struct.unpack_from("<IIIIQQ", data, 8)
    out = []
    for i in range(fcnt):
        lvl, ctype, sz_dec, sz_cmp, pad, off = struct.unpack_from("<HBxIIIQ", data, ptr_ft + i * 24)
        raw = data[off : off + sz_cmp]
        if ctype == 0:
            dec = raw
        elif ctype == 1:
            dec = zlib.decompress(raw)
        elif ctype == 2:
            dec = lz4.block.decompress(raw, uncompressed_size=sz_dec)
        else:
            continue
        out.append(dec)
    return out


def _div_round_up(n: int, d: int) -> int:
    return (n + d - 1) // d


def _deswizzle_tegra(width: int, height: int, blk_w: int, blk_h: int, bpp: int, tile_mode: int, blk_h_log2: int, data: bytes) -> bytes:
    bw = _div_round_up(width, blk_w)
    bh = _div_round_up(height, blk_h)
    if tile_mode == 1:
        stride = _div_round_up(bw * bpp, 64) * 64
        out = bytearray(bw * bh * bpp)
        for y in range(bh):
            out[y * bw * bpp : (y + 1) * bw * bpp] = data[y * stride : y * stride + bw * bpp]
        return bytes(out)
    block_height = 1 << (blk_h_log2 & 7)
    while block_height > 1 and (block_height // 2) * 8 >= bh:
        block_height //= 2
    width_in_gobs = _div_round_up(bw * bpp, 64)
    src = np.frombuffer(data, dtype=np.uint8)
    ys = np.arange(bh, dtype=np.int64)[:, None]
    xs_bytes = np.arange(bw * bpp, dtype=np.int64)[None, :]
    block_y = ys // (block_height * 8)
    gob_y = (ys % (block_height * 8)) // 8
    in_gob_y = ys % 8
    gob_x = xs_bytes // 64
    in_gob_x = xs_bytes % 64
    gob_addr = (block_y * width_in_gobs + gob_x) * (block_height * 512) + gob_y * 512
    in_gob_off = (
        (((in_gob_x & 0x20) >> 5) << 8)
        | (((in_gob_y & 0x6) >> 1) << 6)
        | (((in_gob_x & 0x10) >> 4) << 5)
        | ((in_gob_y & 0x1) << 4)
        | (in_gob_x & 0xF)
    )
    addr = gob_addr + in_gob_off
    if addr.max() >= len(src):
        # Pad gracefully if truncated mip
        padded = np.zeros(int(addr.max()) + 1, dtype=np.uint8)
        padded[: len(src)] = src
        src = padded
    return src[addr].tobytes()


def decode_bntx(dec: bytes) -> dict:
    """Decode all textures in a Switch BNTX container into RGBA uint8 numpy arrays."""
    res = {}
    if len(dec) < 0x40 or dec[:4] != b"BNTX":
        return res
    count = struct.unpack_from("<I", dec, 0x24)[0]
    info_ptrs_off = struct.unpack_from("<Q", dec, 0x28)[0]
    for i in range(count):
        brti = struct.unpack_from("<Q", dec, info_ptrs_off + i * 8)[0]
        if dec[brti : brti + 4] != b"BRTI":
            continue
        flags, dim, tile_mode, swiz, mips, samples, fmt = struct.unpack_from("<BBHHHII", dec, brti + 0x10)
        w, h, d = struct.unpack_from("<III", dec, brti + 0x24)
        if w == 0 or h == 0 or w > 4096 or h > 4096:
            continue
        blk_h_log2 = struct.unpack_from("<I", dec, brti + 0x34)[0] & 0x7
        name_off = struct.unpack_from("<Q", dec, brti + 0x60)[0]
        nlen = struct.unpack_from("<H", dec, name_off)[0]
        name = dec[name_off + 2 : name_off + 2 + nlen].decode("utf-8", "replace")
        mip_ptr_off = struct.unpack_from("<Q", dec, brti + 0x70)[0]
        mip0 = struct.unpack_from("<Q", dec, mip_ptr_off)[0]
        fmt_hi = (fmt >> 8) & 0xFF
        raw = dec[mip0:]
        try:
            if fmt_hi == 0x1A:  # BC1
                lin = _deswizzle_tegra(w, h, 4, 4, 8, tile_mode, blk_h_log2, raw)
                bgra = texture2ddecoder.decode_bc1(lin, w, h)
                arr = np.frombuffer(bgra, dtype=np.uint8).reshape(h, w, 4)[:, :, [2, 1, 0, 3]].copy()
            elif fmt_hi == 0x1C:  # BC3
                lin = _deswizzle_tegra(w, h, 4, 4, 16, tile_mode, blk_h_log2, raw)
                bgra = texture2ddecoder.decode_bc3(lin, w, h)
                arr = np.frombuffer(bgra, dtype=np.uint8).reshape(h, w, 4)[:, :, [2, 1, 0, 3]].copy()
            elif fmt_hi == 0x20:  # BC7
                lin = _deswizzle_tegra(w, h, 4, 4, 16, tile_mode, blk_h_log2, raw)
                bgra = texture2ddecoder.decode_bc7(lin, w, h)
                arr = np.frombuffer(bgra, dtype=np.uint8).reshape(h, w, 4)[:, :, [2, 1, 0, 3]].copy()
            elif fmt_hi == 0x0B:  # RGBA8
                lin = _deswizzle_tegra(w, h, 1, 1, 4, tile_mode, blk_h_log2, raw)
                arr = np.frombuffer(lin, dtype=np.uint8).reshape(h, w, 4).copy()
            else:
                continue
        except Exception:
            continue
        res[name] = np.ascontiguousarray(arr)
    return res


def _compute_bone_matrices(model) -> list:
    bone_mats = []
    for i in range(model.BonesLength()):
        b = model.Bones(i)
        tv, rv, sv = b.Translation(), b.Rotation(), b.Scale()
        cx, sx = np.cos(rv.X()), np.sin(rv.X())
        cy, sy = np.cos(rv.Y()), np.sin(rv.Y())
        cz, sz = np.cos(rv.Z()), np.sin(rv.Z())
        Rx = np.array([[1, 0, 0], [0, cx, -sx], [0, sx, cx]], dtype=np.float32)
        Ry = np.array([[cy, 0, sy], [0, 1, 0], [-sy, 0, cy]], dtype=np.float32)
        Rz = np.array([[cz, -sz, 0], [sz, cz, 0], [0, 0, 1]], dtype=np.float32)
        R = Rz @ Ry @ Rx
        M = np.eye(4, dtype=np.float32)
        M[:3, :3] = R * np.array([sv.X(), sv.Y(), sv.Z()], dtype=np.float32)[None, :]
        M[:3, 3] = [tv.X(), tv.Y(), tv.Z()]
        p = b.Parent()
        if 0 <= p < len(bone_mats):
            M = bone_mats[p] @ M
        bone_mats.append(M)
    return bone_mats


def _make_euler_mat(tx, ty, tz, rx, ry, rz, sx, sy, sz):
    """Build 4x4 transform matrix from translation, Euler radians (XYZ), and scale."""
    cx, s_x = np.cos(rx), np.sin(rx)
    cy, s_y = np.cos(ry), np.sin(ry)
    cz, s_z = np.cos(rz), np.sin(rz)
    Rx = np.array([[1, 0, 0], [0, cx, -s_x], [0, s_x, cx]], dtype=np.float32)
    Ry = np.array([[cy, 0, s_y], [0, 1, 0], [-s_y, 0, cy]], dtype=np.float32)
    Rz = np.array([[cz, -s_z, 0], [s_z, cz, 0], [0, 0, 1]], dtype=np.float32)
    M = np.eye(4, dtype=np.float32)
    M[:3, :3] = (Rz @ Ry @ Rx) * np.array([sx, sy, sz], dtype=np.float32)[None, :]
    M[:3, 3] = [tx, ty, tz]
    return M


class LgpeRenderer:
    def __init__(self, romfs_bin: Path = ROMFS):
        self.romfs = Path(romfs_bin)
        self.lib = _load_raster_lib()
        self._tex_cache = {}  # pak_name -> dict[name -> ndarray]
        self._synth_cache = {}  # cache key -> synthesized RGBA ndarray
        self._bmdl_cache = {}  # buildmodel relpath -> raw gfbmdl bytes
        self._col_cache = {}  # col relpath -> list[(cx, cy, cz)]
        self._bmdl_pak = read_gfpak_indexed(self.romfs / "archive" / "field" / "buildmodel.gfpak")
        self.build_texs = self.load_tex_pak("buildmodel")

    def load_tex_pak(self, area_name: str) -> dict:
        if area_name in self._tex_cache:
            return self._tex_cache[area_name]
        p = self.romfs / "archive" / "field" / f"{area_name}.gfpak"
        texs = {}
        if p.exists():
            for dec in read_gfpak(p):
                if len(dec) >= 4 and dec[:4] == b"BNTX":
                    texs.update(decode_bntx(dec))
        self._tex_cache[area_name] = texs
        return texs

    def _get_tex(self, name: str, area_texs: dict):
        if not name:
            return None
        t = area_texs.get(name)
        if t is not None:
            return t
        return self.build_texs.get(name)

    def _synth_tree_tex(self, t1_name, t2_name, t3_name, area_texs):
        """Synthesize bright LGPE tree foliage from Texture01 (alpha/shadow), Texture02 (color ramp), Texture03 (leaf detail)."""
        key = ("tree", t1_name, t2_name, t3_name)
        if key in self._synth_cache:
            return self._synth_cache[key]
        t1 = self._get_tex(t1_name, area_texs)
        if t1 is None:
            return None
        t2 = self._get_tex(t2_name, area_texs) if t2_name else None
        t3 = self._get_tex(t3_name, area_texs) if t3_name else None
        if t2 is not None:
            # Sample average sunlit color from the color LUT (Texture02)
            mask = t2[:, :, 3] > 30
            if mask.any():
                # Take upper-mid bright foliage tone from the LUT
                h2 = t2.shape[0]
                band = t2[h2 // 6 : (h2 * 2) // 3, :, :3]
                band_m = t2[h2 // 6 : (h2 * 2) // 3, :, 3] > 30
                lut_rgb = band[band_m].mean(axis=0) if band_m.any() else t2[mask, :3].mean(axis=0)
            else:
                lut_rgb = np.array([50.0, 175.0, 65.0], dtype=np.float32)
            out = np.empty_like(t1)
            if t3 is not None and t3.shape[:2] == t1.shape[:2]:
                lum = t3[:, :, :3].astype(np.float32) / 255.0
                # Combine subtle leaf texture variation from t1 + lut_rgb modulated by t3
                rgb = t1[:, :, :3].astype(np.float32) * 0.45 + lut_rgb[None, None, :] * (0.42 + 0.58 * lum)
            else:
                rgb = t1[:, :, :3].astype(np.float32) * 0.5 + lut_rgb[None, None, :] * 0.85
            out[:, :, :3] = np.clip(rgb, 0, 255).astype(np.uint8)
            out[:, :, 3] = t1[:, :, 3]
        else:
            out = t1
        out = np.ascontiguousarray(out)
        self._synth_cache[key] = out
        return out

    def _synth_water_tex(self, base_rgb, caustic_name, area_texs):
        key = ("water", tuple(int(c * 255) for c in base_rgb), caustic_name)
        if key in self._synth_cache:
            return self._synth_cache[key]
        # Bright vibrant coastal blue
        br = max(base_rgb[0], 0.08) * 255.0
        bg = max(base_rgb[1], 0.48) * 255.0
        bb = max(base_rgb[2], 0.90) * 255.0
        c = self._get_tex(caustic_name, area_texs) if caustic_name else None
        if c is not None:
            rgb = np.empty((c.shape[0], c.shape[1], 4), dtype=np.uint8)
            caust = c[:, :, :3].astype(np.float32) * 0.45
            rgb[:, :, 0] = np.clip(br + caust[:, :, 0], 0, 255).astype(np.uint8)
            rgb[:, :, 1] = np.clip(bg + caust[:, :, 1], 0, 255).astype(np.uint8)
            rgb[:, :, 2] = np.clip(bb + caust[:, :, 2], 0, 255).astype(np.uint8)
            rgb[:, :, 3] = 255
        else:
            rgb = np.full((16, 16, 4), [int(br), int(bg), int(bb), 255], dtype=np.uint8)
        rgb = np.ascontiguousarray(rgb)
        self._synth_cache[key] = rgb
        return rgb

    def _resolve_material(self, mat, m_tex_names, area_texs):
        """Return dict describing how to render polygons with this material."""
        name = mat.Name().decode("utf-8", "replace")
        shdr = mat.ShaderGroup().decode("utf-8", "replace") if mat.ShaderGroup() else ""
        if "Shadow" in shdr or "shadow" in name.lower():
            return {"skip": True}
        # Skip interior background black voids, skyboxes, and additive light-glow planes
        nl = name.lower()
        if any(k in nl for k in ("sky_enc", "skydome", "combg", "black_back", "void", "comlight", "_light0", "light_0", "window_light")):
            return {"skip": True}

        tmap = {}
        for j in range(mat.TextureMapsLength()):
            tm = mat.TextureMaps(j)
            samp = tm.Sampler().decode("utf-8", "replace")
            tname = m_tex_names[tm.Index()] if tm.Index() < len(m_tex_names) else ""
            params = tm.Params()
            rep_u = 1 if (params is None or params.WrapModeX() != 1) else 0
            rep_v = 1 if (params is None or params.WrapModeY() != 1) else 0
            flip_u = 1 if (params is not None and params.WrapModeX() == 2) else 0
            flip_v = 1 if (params is not None and params.WrapModeY() == 2) else 0
            tmap[samp] = (tname, rep_u, rep_v, flip_u, flip_v)

        cols = {}
        for j in range(mat.ColorsLength()):
            mc = mat.Colors(j)
            c = mc.Color()
            cols[mc.Name().decode("utf-8", "replace")] = (c.R(), c.G(), c.B())

        # Water shaders
        if shdr == "FieldWaterShader01":
            base_c = cols.get("Base_Color2") or cols.get("Base_Color1") or (0.08, 0.48, 0.92)
            wn = tmap.get("WaterNetTex01", (None,))[0]
            tex = self._synth_water_tex(base_c, wn, area_texs)
            return {"skip": False, "tex": tex, "wrap": (1, 1, 0, 0), "alpha": 1.0, "tint": (1.0, 1.0, 1.0), "z_bias": -1.0}

        if shdr == "FieldWaterShader02":
            # Shoreline foam waves
            t1 = tmap.get("Texture01", (None, 1, 1, 0, 0))
            tex = self._get_tex(t1[0], area_texs)
            return {"skip": False, "tex": tex, "wrap": t1[1:], "alpha": 0.65, "tint": (1.0, 1.0, 1.0), "z_bias": 0.5}

        # Tree canopy shaders with LUT (Texture02)
        if shdr in ("FieldTreeShader04", "FieldTreeShader05"):
            t1 = tmap.get("Texture01", (None, 1, 1, 0, 0))
            t2 = tmap.get("Texture02", (None,))[0]
            t3 = tmap.get("Texture03", (None,))[0]
            tex = self._synth_tree_tex(t1[0], t2, t3, area_texs)
            return {"skip": False, "tex": tex, "wrap": t1[1:], "alpha": 1.0, "tint": (1.08, 1.10, 1.04), "z_bias": 0.0}

        if shdr in ("FieldTreeShader01", "FieldTreeShader02"):
            t1 = tmap.get("Texture01", (None, 1, 1, 0, 0))
            tex = self._get_tex(t1[0], area_texs)
            return {"skip": False, "tex": tex, "wrap": t1[1:], "alpha": 1.0, "tint": (1.12, 1.15, 1.08), "z_bias": 0.0}

        # Cliff & Rock shaders: normal-split top vs side
        if shdr in ("FieldCliffShader01", "FieldRockShader", "FieldRockShader02"):
            side = tmap.get("CliffTex01") or tmap.get("Rock_tex") or (None, 1, 1, 0, 0)
            top = tmap.get("GroundTex01") or side
            return {
                "skip": False,
                "cliff_split": True,
                "tex": self._get_tex(side[0], area_texs),
                "wrap": side[1:],
                "top_tex": self._get_tex(top[0], area_texs),
                "top_wrap": top[1:],
                "alpha": 1.0,
                "tint": (1.0, 1.0, 1.0),
                "z_bias": 0.0,
            }

        # Ground shader (splats GrassTex01 and GroundTex02 / GroundTex01)
        if shdr == "FieldGroundShader01":
            g1 = tmap.get("GrassTex01") or tmap.get("GroundTex01") or (None, 1, 1, 0, 0)
            g2 = tmap.get("GroundTex02") or g1
            return {
                "skip": False,
                "ground_split": True,
                "tex": self._get_tex(g1[0], area_texs),
                "wrap": g1[1:],
                "alt_tex": self._get_tex(g2[0], area_texs),
                "alt_wrap": g2[1:],
                "alpha": 1.0,
                "tint": (1.0, 1.0, 1.0),
                "z_bias": 0.0,
            }

        # Standard shaders (Grass, Object, Window, Default)
        chosen = None
        for key in ("Texture01", "TextureMap01", "GroundTex01", "GrassTex01", "Col0Map"):
            if key in tmap:
                chosen = tmap[key]
                break
        if chosen is None and tmap:
            for k, v in tmap.items():
                if k not in ("ShadowToonTable", "lightToonTable", "LightProjMap", "DepthBuffer", "NormalMap"):
                    chosen = v
                    break
        tex = self._get_tex(chosen[0], area_texs) if chosen else None
        wrap = chosen[1:] if chosen else (1, 1, 0, 0)
        return {"skip": False, "tex": tex, "wrap": wrap, "alpha": 1.0, "tint": (1.0, 1.0, 1.0), "z_bias": 0.0}

    def render_gfbmdl(
        self,
        buf: bytes,
        area_texs: dict,
        canvas: np.ndarray,
        zbuf: np.ndarray,
        ox: float,
        oy: float,
        scale: float,
        world_dx: float = 0.0,
        world_dy: float = 0.0,
        world_dz: float = 0.0,
        extra_mat: np.ndarray = None,
        is_interior: bool = False,
        max_y_clip: float = None,
        skip_bones=None,
        bone_clips=None,
    ):
        """Rasterize a GFBMDL buffer onto (canvas, zbuf) with oblique orthographic projection."""
        m = Model.GetRootAsModel(buf, 0)
        m_tex_names = [m.TextureNames(i).decode("utf-8", "replace") for i in range(m.TextureNamesLength())]
        mat_infos = [self._resolve_material(m.Materials(i), m_tex_names, area_texs) for i in range(m.MaterialsLength())]
        bone_mats = _compute_bone_matrices(m)
        bone_names = [m.Bones(i).Name().decode("utf-8", "replace").lower() for i in range(m.BonesLength())]

        mesh_bone = {}
        for g_i in range(m.GroupsLength()):
            g = m.Groups(g_i)
            mesh_bone[g.MeshIndex()] = g.BoneIndex()

        ch, cw = canvas.shape[:2]

        # Pre-extract per-mesh geometry once for both opaque & translucent passes
        draw_calls = []
        for mi in range(m.MeshesLength()):
            bi = mesh_bone.get(mi, -1)
            bn = bone_names[bi] if 0 <= bi < len(bone_names) else ""
            if bn:
                if skip_bones and bn in skip_bones:
                    continue
                if is_interior and any(k in bn for k in ("combg", "ceiling", "tenjo", "roof_in", "sky", "back_plane", "umi_plane", "background_01", "priority_control")):
                    continue
            bclip = bone_clips.get(bn) if bone_clips else None
            mesh = m.Meshes(mi)
            raw = bytes(mesh.DataAsNumpy())
            attrs = []
            stride = 0
            for a_i in range(mesh.AttributesLength()):
                a = mesh.Attributes(a_i)
                bf = a.BufferFormat()
                if bf not in _FMT_SIZES:
                    stride = 0
                    break
                sz, _ = _FMT_SIZES[bf]
                attrs.append((a.VertexType(), bf, a.ElementCount(), stride, sz * a.ElementCount()))
                stride += sz * a.ElementCount()
            if stride == 0:
                continue
            nverts = len(raw) // stride
            if nverts == 0:
                continue
            raw_arr = np.frombuffer(raw, dtype=np.uint8).reshape(nverts, stride)
            pos = nrm = uv = vcol = None
            for vt, bf, cnt, off, blen in attrs:
                sub = raw_arr[:, off : off + blen].copy()
                if bf == 0:
                    arr = sub.view(np.float32).reshape(nverts, cnt)
                elif bf == 1:
                    arr = sub.view(np.float16).reshape(nverts, cnt).astype(np.float32)
                elif bf == 3:
                    arr = sub.astype(np.float32)
                elif bf == 8:
                    arr = sub.astype(np.float32) / 255.0
                else:
                    continue
                if vt == 0:
                    pos = arr[:, :3]
                elif vt == 1:
                    nrm = arr[:, :3]
                elif vt == 3:
                    uv = arr[:, :2]
                elif vt == 7:
                    vcol = arr[:, :4] / (255.0 if bf == 3 else 1.0)
            if pos is None:
                continue

            M = bone_mats[bi] if (0 <= bi < len(bone_mats)) else np.eye(4, dtype=np.float32)
            if extra_mat is not None:
                M = extra_mat @ M
            pos_w = (pos @ M[:3, :3].T) + M[:3, 3]
            if world_dx or world_dy or world_dz:
                pos_w[:, 0] += world_dx
                pos_w[:, 1] += world_dy
                pos_w[:, 2] += world_dz

            if nrm is not None:
                nrm_w = nrm @ M[:3, :3].T
                nl = np.linalg.norm(nrm_w, axis=1, keepdims=True)
                nrm_w = np.divide(nrm_w, np.maximum(nl, 1e-6))
                ndotl = np.clip(nrm_w @ _LIGHT_DIR, 0.0, 1.0)
                shade = 0.64 + 0.36 * ndotl
            else:
                nrm_w = None
                shade = np.ones(nverts, dtype=np.float32)

            if uv is None:
                uv = np.zeros((nverts, 2), dtype=np.float32)

            for pi in range(mesh.PolygonsLength()):
                poly = mesh.Polygons(pi)
                mat_idx = poly.MaterialIndex()
                if mat_idx >= len(mat_infos):
                    continue
                minfo = mat_infos[mat_idx]
                if minfo["skip"]:
                    continue
                faces = poly.FacesAsNumpy()
                if len(faces) < 3:
                    continue
                idx = faces.reshape(-1, 3)

                if max_y_clip is not None:
                    keep = pos_w[idx, 1].mean(axis=1) <= max_y_clip
                    idx = idx[keep]
                    if len(idx) == 0:
                        continue
                if bclip is not None:
                    mnx, mxx, mnz, mxz = bclip
                    keep = np.ones(len(idx), dtype=bool)
                    if mnx is not None:
                        keep &= pos_w[idx, 0].mean(axis=1) >= mnx
                    if mxx is not None:
                        keep &= pos_w[idx, 0].mean(axis=1) <= mxx
                    if mnz is not None:
                        keep &= pos_w[idx, 2].mean(axis=1) >= mnz
                    if mxz is not None:
                        keep &= pos_w[idx, 2].mean(axis=1) <= mxz
                    idx = idx[keep]
                    if len(idx) == 0:
                        continue

                tr, tg, tb = minfo["tint"]
                rgb = np.empty((nverts, 3), dtype=np.float32)
                rgb[:, 0] = shade * tr
                rgb[:, 1] = shade * tg
                rgb[:, 2] = shade * tb

                # Handle normal-split cliffs/rocks or vertex-color ground splatting
                if minfo.get("cliff_split") and nrm_w is not None:
                    face_ny = nrm_w[idx, 1].mean(axis=1)
                    top_mask = face_ny >= 0.65
                    for sub_idx, tex, wrap in (
                        (idx[top_mask], minfo["top_tex"], minfo["top_wrap"]),
                        (idx[~top_mask], minfo["tex"], minfo["wrap"]),
                    ):
                        if len(sub_idx) > 0:
                            draw_calls.append((sub_idx, pos_w, uv, rgb, tex, wrap, minfo["alpha"], minfo["z_bias"]))
                elif minfo.get("ground_split") and vcol is not None and vcol.shape[1] >= 1:
                    # Vertex red/alpha channel splits dirt vs grass
                    face_r = vcol[idx, 0].mean(axis=1)
                    alt_mask = face_r >= 0.5
                    for sub_idx, tex, wrap in (
                        (idx[alt_mask], minfo["alt_tex"], minfo["alt_wrap"]),
                        (idx[~alt_mask], minfo["tex"], minfo["wrap"]),
                    ):
                        if len(sub_idx) > 0:
                            draw_calls.append((sub_idx, pos_w, uv, rgb, tex, wrap, minfo["alpha"], minfo["z_bias"]))
                else:
                    draw_calls.append((idx, pos_w, uv, rgb, minfo["tex"], minfo["wrap"], minfo["alpha"], minfo["z_bias"]))

        for pass_mode in (0, 1):
            for idx, pos_w, uv, rgb, tex, wrap, alpha, z_bias in draw_calls:
                if pass_mode == 0 and alpha < 0.95:
                    continue
                ntris = len(idx)
                tris = np.empty((ntris, 3, 8), dtype=np.float32)
                tris[:, :, 0:3] = pos_w[idx] * scale
                if tex is not None:
                    th, tw = tex.shape[:2]
                    tris[:, :, 3] = uv[idx, 0] * tw
                    tris[:, :, 4] = (1.0 - uv[idx, 1]) * th
                    tex_ptr = tex.ctypes.data
                else:
                    tw = th = 0
                    tris[:, :, 3:5] = 0.0
                    tex_ptr = 0
                tris[:, :, 5:8] = rgb[idx]
                tris = np.ascontiguousarray(tris)
                rep_s, rep_t, flip_s, flip_t = wrap
                self.lib.rasterize_triangles(
                    canvas.ctypes.data, zbuf.ctypes.data, cw, ch,
                    tris.ctypes.data, ntris,
                    tex_ptr, tw, th,
                    rep_s, rep_t, flip_s, flip_t,
                    float(alpha), float(ox), float(oy), float(TILT),
                    pass_mode, float(z_bias),
                )

    def _get_buildmodel_buf(self, rel_path: str):
        buf = self._bmdl_cache.get(rel_path)
        if buf is not None:
            return buf
        buf = self._bmdl_pak.get(_fnv1a_64(rel_path))
        if buf is None:
            fname = os.path.basename(rel_path)
            full = self.romfs / "field" / "model" / "buildmodel" / fname
            if full.exists():
                buf = full.read_bytes()
        if buf is not None:
            self._bmdl_cache[rel_path] = buf
        return buf

    def _get_col_cells(self, col_path: str):
        if col_path in self._col_cache:
            return self._col_cache[col_path]
        full = self.romfs.parent / col_path
        cells = parse_gfbcol_cells(full) if full.exists() else []
        self._col_cache[col_path] = cells
        return cells

    def render_buildmodel_prop(self, rel_path: str, area_texs: dict, canvas, zbuf, ox, oy, scale, world_dx, world_dy, world_dz, transform_9, col_path: str = ""):
        """Render a placed buildmodel prop (tall grass patch, cut tree, boulder, flowers) onto the map."""
        if not rel_path.endswith(".gfbmdl"):
            return
        buf = self._get_buildmodel_buf(rel_path)
        if buf is None:
            return
        tx, ty, tz, rx, ry, rz, sx, sy, sz = transform_9
        M_parent = _make_euler_mat(
            tx, ty, tz,
            math.radians(rx), math.radians(ry), math.radians(rz),
            sx, sy, sz,
        )
        if col_path and "enc_grass" in rel_path:
            cells = self._get_col_cells(col_path)
            if cells:
                for cx, cy, cz in cells:
                    p_w = M_parent @ np.array([cx, cy, cz, 1.0], dtype=np.float32)
                    # Deterministic 90-deg rotation per tile breaks repeating grid look while staying exact
                    rot_y = (int(round(cx * 0.07 + cz * 0.13)) & 3) * (math.pi * 0.5)
                    M = _make_euler_mat(float(p_w[0]), float(p_w[1]), float(p_w[2]), 0.0, rot_y, 0.0, 1.08, 1.08, 1.08)
                    self.render_gfbmdl(
                        buf, area_texs, canvas, zbuf, ox, oy, scale,
                        world_dx=world_dx, world_dy=world_dy, world_dz=world_dz,
                        extra_mat=M,
                    )
                return
        self.render_gfbmdl(
            buf, area_texs, canvas, zbuf, ox, oy, scale,
            world_dx=world_dx, world_dy=world_dy, world_dz=world_dz,
            extra_mat=M_parent,
        )

    def load_area_models(self, area_name: str):
        """Return list of (model_name, gfbmdl_bytes) for an area (handles both gfpak subdirs and loose field/model/)."""
        out = []
        sub = self.romfs / "archive" / "field" / area_name
        if sub.is_dir():
            for p in sorted(sub.glob("*.gfpak")):
                files = read_gfpak(p)
                if files:
                    out.append((p.stem, files[0]))
        else:
            mdir = self.romfs / "field" / "model" / area_name
            if mdir.is_dir():
                for p in sorted(mdir.glob("*.gfbmdl")):
                    out.append((p.stem, p.read_bytes()))
        return out

    def get_model_bounds(self, buf: bytes):
        m = Model.GetRootAsModel(buf, 0)
        bb = m.Bounding()
        return (bb.MinX(), bb.MinY(), bb.MinZ(), bb.MaxX(), bb.MaxY(), bb.MaxZ())

    def render_single_model_image(self, area_name: str, buf: bytes, scale: float = SCALE_INTERIOR, pad: int = 24, is_interior: bool = True, props=None, world_bounds=None):
        """Render a single interior/dungeon GFBMDL into a cropped RGBA PIL Image and return (img, ox, oy, scale)."""
        area_texs = self.load_tex_pak(area_name)
        if world_bounds is not None:
            minx, miny, minz, maxx, maxy, maxz = world_bounds
        else:
            minx, miny, minz, maxx, maxy, maxz = self.get_model_bounds(buf)
            # Clamp runaway skybox/void bounds by scanning actual vertex positions of non-skipped meshes
            m = Model.GetRootAsModel(buf, 0)
            bone_mats = _compute_bone_matrices(m)
            bone_names = [m.Bones(i).Name().decode("utf-8", "replace").lower() for i in range(m.BonesLength())]
            mesh_bone = {m.Groups(g).MeshIndex(): m.Groups(g).BoneIndex() for g in range(m.GroupsLength())}
            xs, ys, zs = [], [], []
            for mi in range(m.MeshesLength()):
                bi = mesh_bone.get(mi, -1)
                if is_interior and 0 <= bi < len(bone_names) and any(k in bone_names[bi] for k in ("combg", "ceiling", "tenjo", "sky", "back_plane", "umi_plane", "background_01", "priority_control")):
                    continue
                mesh = m.Meshes(mi)
                raw = bytes(mesh.DataAsNumpy())
                stride = 0
                pos_off = None
                pos_bf = None
                for a_i in range(mesh.AttributesLength()):
                    a = mesh.Attributes(a_i)
                    bf = a.BufferFormat()
                    if bf not in _FMT_SIZES:
                        stride = 0
                        break
                    sz, _ = _FMT_SIZES[bf]
                    if a.VertexType() == 0:
                        pos_off, pos_bf = stride, bf
                    stride += sz * a.ElementCount()
                if stride == 0 or pos_off is None:
                    continue
                nverts = len(raw) // stride
                if nverts == 0:
                    continue
                raw_arr = np.frombuffer(raw, dtype=np.uint8).reshape(nverts, stride)
                if pos_bf == 0:
                    pos = raw_arr[:, pos_off : pos_off + 12].copy().view(np.float32).reshape(nverts, 3)
                elif pos_bf == 1:
                    pos = raw_arr[:, pos_off : pos_off + 6].copy().view(np.float16).reshape(nverts, 3).astype(np.float32)
                else:
                    continue
                M = bone_mats[bi] if (0 <= bi < len(bone_mats)) else np.eye(4, dtype=np.float32)
                pos_w = (pos @ M[:3, :3].T) + M[:3, 3]
                xs.append(pos_w[:, 0]); ys.append(pos_w[:, 1]); zs.append(pos_w[:, 2])
            if xs:
                all_x = np.concatenate(xs); all_y = np.concatenate(ys); all_z = np.concatenate(zs)
                minx, maxx = float(all_x.min()), float(all_x.max())
                miny, maxy = float(all_y.min()), float(all_y.max())
                minz, maxz = float(all_z.min()), float(all_z.max())

        sx_min = minx * scale
        sx_max = maxx * scale
        sy_min = (minz - TILT * maxy) * scale
        sy_max = (maxz - TILT * miny) * scale
        cw = max(32, min(4096, int(np.ceil(sx_max - sx_min)) + pad * 2))
        ch = max(32, min(4096, int(np.ceil(sy_max - sy_min)) + pad * 2))
        ox = -sx_min + pad
        oy = -sy_min + pad
        canvas = np.zeros((ch, cw, 4), dtype=np.uint8)
        zbuf = np.full((ch, cw), -1e9, dtype=np.float32)
        self.render_gfbmdl(buf, area_texs, canvas, zbuf, ox, oy, scale, is_interior=is_interior)
        if props:
            for item in props:
                if len(item) == 3:
                    mdl, col, tf9 = item
                else:
                    mdl, tf9 = item
                    col = ""
                self.render_buildmodel_prop(mdl, area_texs, canvas, zbuf, ox, oy, scale, 0.0, 0.0, 0.0, tf9, col_path=col)

        # Auto-crop transparent padding while tracking ox/oy shift
        nz = np.where(canvas[:, :, 3] > 0)
        if len(nz[0]) > 0:
            y0 = max(0, int(nz[0].min()) - 8)
            y1 = min(ch, int(nz[0].max()) + 9)
            x0 = max(0, int(nz[1].min()) - 8)
            x1 = min(cw, int(nz[1].max()) + 9)
            canvas = canvas[y0:y1, x0:x1]
            ox -= x0
            oy -= y0
        return Image.fromarray(canvas), ox, oy, scale
