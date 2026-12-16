"""Fast 3D-to-2D oblique orthographic map renderer for Pokémon HeartGold & SoulSilver."""

import ctypes
import os
import re
import struct
import subprocess
from pathlib import Path

import numpy as np
from PIL import Image

from nds import NdsRom, BtxTexSet, parse_bmd0

HERE = Path(__file__).resolve().parent
ROOT = HERE.parent.parent
DECOMP = ROOT / ".repo" / "pokeheartgold"

TILT = 0.55  # Oblique orthographic tilt: sy = z - TILT * y
BASE_Y_OVERWORLD = 16.0  # Sea-level ground in HGSS overworld sits at y = 16.0


def _load_raster_lib():
    so = HERE / "libraster.dylib"
    src = HERE / "raster.c"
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


class HgssRenderer:
    def __init__(self, rom: NdsRom):
        self.rom = rom
        self.lib = _load_raster_lib()
        self.ad_narc = rom.read_narc("a/0/4/2")
        self.map_tex_narc = rom.read_narc("a/0/4/4")
        self.bm_tex_narc = rom.read_narc("a/0/7/0")
        self.bld_out_narc = rom.read_narc("a/0/4/0")
        self.bld_in_narc = rom.read_narc("a/1/4/8")
        self.ld_narc = rom.read_narc("a/0/6/5")
        self.mm_narc = rom.read_narc("a/0/4/1")

        self._map_tex_cache = {}
        self._bm_tex_cache = {}
        self._bld_cache = {}
        self._ld_cache = {}
        self._bdhc_cache = {}
        self._mx_cache = {}
        self._ow_cache = {}

    def parse_bdhc(self, ld_id: int):
        """Parse HGSS BDHC (Binary Height Data Container) from land_data NARC."""
        if ld_id in self._bdhc_cache:
            return self._bdhc_cache[ld_id]
        if ld_id == 65535 or ld_id >= len(self.ld_narc):
            self._bdhc_cache[ld_id] = None
            return None
        ld = self.ld_narc[ld_id]
        if len(ld) < 16:
            self._bdhc_cache[ld_id] = None
            return None
        p_sz, b_sz, m_sz, h_sz = struct.unpack_from("<IIII", ld, 0)
        o = 16
        if o + 4 <= len(ld) and struct.unpack_from("<H", ld, o)[0] == 0x1234:
            o += 4 + struct.unpack_from("<H", ld, o + 2)[0]
        h = ld[o + p_sz + b_sz + m_sz : o + p_sz + b_sz + m_sz + h_sz]
        if len(h) < 16 or h[:4] != b"BDHC":
            self._bdhc_cache[ld_id] = None
            return None
        n_pts, n_slp, n_hgt, n_plt, n_str, n_idx = struct.unpack_from("<HHHHHH", h, 4)
        off = 16
        pts = [(x / 65536.0, z / 65536.0) for x, z in (struct.unpack_from("<ii", h, off + i * 8) for i in range(n_pts))]
        off += n_pts * 8
        slopes = [(a / 4096.0, b / 4096.0, c / 4096.0) for a, b, c in (struct.unpack_from("<iii", h, off + i * 12) for i in range(n_slp))]
        off += n_slp * 12
        heights = [struct.unpack_from("<i", h, off + i * 4)[0] / 65536.0 for i in range(n_hgt)]
        off += n_hgt * 4
        plates = [struct.unpack_from("<HHHH", h, off + i * 8) for i in range(n_plt)]
        off += n_plt * 8
        stripes = [(zmax / 65536.0, cnt, ioff) for zmax, cnt, ioff in (struct.unpack_from("<iHH", h, off + i * 8) for i in range(n_str))]
        off += n_str * 8
        indices = list(struct.unpack_from(f"<{n_idx}H", h, off))
        res = (pts, slopes, heights, plates, stripes, indices)
        self._bdhc_cache[ld_id] = res
        return res

    def get_chunk_max_y(self, ld_id: int) -> float:
        """Maximum walkable BDHC plate height (in world units) for a chunk."""
        bdhc = self.parse_bdhc(ld_id)
        if not bdhc:
            return 0.0
        pts, slopes, heights, plates, _, _ = bdhc
        mx = 0.0
        for p0, p1, si, hi in plates:
            a, b, c = slopes[si]
            if abs(b) < 1e-4:
                continue
            d = heights[hi]
            x0, z0 = pts[p0]
            x1, z1 = pts[p1]
            for x in (x0, x1):
                for z in (z0, z1):
                    y = -(a * x + c * z + d) / b * 16.0
                    if y > mx:
                        mx = y
        return mx

    def get_tile_height(self, mx_id: int, tx: int, tz: int, obj_y_raw: int = 0, default_y: float = 0.0):
        """Return (world_y, has_bdhc_plate) for map tile (tx, tz) in matrix mx_id.
        When obj_y_raw != 0, it stores the explicit 20.12 fixed-point world height (e.g. bridges).
        """
        if mx_id not in self._mx_cache:
            self._mx_cache[mx_id] = self.parse_matrix(mx_id)
        w, h, _, _, mdls = self._mx_cache[mx_id]
        cx, cy = tx // 32, tz // 32
        if not (0 <= cx < w and 0 <= cy < h):
            return (obj_y_raw / 4096.0 if obj_y_raw else default_y), False
        mdl = mdls[cy * w + cx]
        if mdl == 65535:
            return (obj_y_raw / 4096.0 if obj_y_raw else default_y), False
        bdhc = self.parse_bdhc(mdl)
        if not bdhc:
            return (obj_y_raw / 4096.0 if obj_y_raw else default_y), False
        pts, slopes, heights, plates, stripes, indices = bdhc
        wx = (tx % 32) - 15.5
        wz = (tz % 32) - 15.5
        cand = []
        for zmax, cnt, ioff in stripes:
            if wz <= zmax + 1e-4:
                cand = indices[ioff : ioff + cnt]
                break
        hits = []
        for pidx in cand:
            p0, p1, si, hi = plates[pidx]
            x0, z0 = pts[p0]
            x1, z1 = pts[p1]
            if min(x0, x1) - 1e-3 <= wx <= max(x0, x1) + 1e-3 and min(z0, z1) - 1e-3 <= wz <= max(z0, z1) + 1e-3:
                a, b, c = slopes[si]
                if abs(b) > 1e-4:
                    y = -(a * wx + c * wz + heights[hi]) / b * 16.0
                    hits.append(y)
        if obj_y_raw:
            ey = obj_y_raw / 4096.0
            if hits:
                # Snap to closest BDHC plate if within 1 tile, else use explicit obj_y
                best = min(hits, key=lambda v: abs(v - ey))
                return (best if abs(best - ey) <= 16.0 else ey), True
            return ey, False
        if hits:
            return max(hits), True
        return default_y, False

    def get_area_info(self, ad_id: int):
        if ad_id >= len(self.ad_narc):
            ad_id = 0
        bm_tid, map_tid, unk, is_out, light = struct.unpack("<HHHBB", self.ad_narc[ad_id])
        return bm_tid, map_tid, bool(is_out)

    def get_map_tex(self, tid: int):
        if tid not in self._map_tex_cache:
            raw = self.map_tex_narc[tid] if tid < len(self.map_tex_narc) else b""
            self._map_tex_cache[tid] = BtxTexSet(raw) if raw[:4] == b"BTX0" else None
        return self._map_tex_cache[tid]

    def get_bm_tex(self, tid: int):
        if tid not in self._bm_tex_cache:
            raw = self.bm_tex_narc[tid] if tid < len(self.bm_tex_narc) else b""
            self._bm_tex_cache[tid] = BtxTexSet(raw) if raw[:4] == b"BTX0" else None
        return self._bm_tex_cache[tid]

    def get_building(self, is_out: bool, mid: int):
        key = (is_out, mid)
        if key not in self._bld_cache:
            narc = self.bld_out_narc if is_out else self.bld_in_narc
            if 0 <= mid < len(narc) and narc[mid][:4] == b"BMD0":
                self._bld_cache[key] = parse_bmd0(narc[mid])
            else:
                self._bld_cache[key] = ([], None)
        return self._bld_cache[key]

    def parse_land_data(self, ld_id: int):
        if ld_id in self._ld_cache:
            return self._ld_cache[ld_id]
        if ld_id == 65535 or ld_id >= len(self.ld_narc):
            return None
        ld = self.ld_narc[ld_id]
        if len(ld) < 16:
            return None
        p_sz, b_sz, m_sz, h_sz = struct.unpack_from("<IIII", ld, 0)
        o = 16
        if o + 4 <= len(ld) and struct.unpack_from("<H", ld, o)[0] == 0x1234:
            o += 4 + struct.unpack_from("<H", ld, o + 2)[0]
        o += p_sz
        blds_raw = ld[o:o + b_sz]
        o += b_sz
        bmd_raw = ld[o:o + m_sz]
        blds = []
        for i in range(b_sz // 48):
            mid, tx, ty, tz, rx, ry, rz, sx, sy, sz = struct.unpack_from("<iiiiiiiiii", blds_raw, i * 48)
            blds.append((mid, tx / 4096.0, ty / 4096.0, tz / 4096.0, sx / 4096.0, sy / 4096.0, sz / 4096.0))
        if bmd_raw[:4] == b"BMD0":
            models, emb = parse_bmd0(bmd_raw)
        else:
            models, emb = [], None
        # Precompute numpy arrays per mesh for speed
        packed_models = []
        for m in models:
            pm = []
            for mesh in m:
                if mesh["tris"]:
                    pm.append((mesh["mat"], np.array(mesh["tris"], dtype=np.float32)))
            packed_models.append(pm)
        res = (packed_models, emb, blds)
        # Keep cache bounded if needed, 676 chunks is small (~30MB)
        self._ld_cache[ld_id] = res
        return res

    def _draw_packed_meshes(self, canvas, zbuf, cw, ch, meshes, texset, emb_tex,
                            gx, gy, gz, sx, sy, sz, ox, oy, pass_mode, z_bias):
        for mat, base_arr in meshes:
            tn, pn = mat["tex_name"], mat["pal_name"]
            tex = None
            if emb_tex and tn in emb_tex.textures:
                tex = emb_tex.decode(tn, pn)
            elif texset and tn in texset.textures:
                tex = texset.decode(tn, pn)
            arr = base_arr.copy()
            if sx != 1.0 or gx != 0.0:
                arr[..., 0] = arr[..., 0] * sx + gx
            if sy != 1.0 or gy != 0.0:
                arr[..., 1] = arr[..., 1] * sy + gy
            if sz != 1.0 or gz != 0.0:
                arr[..., 2] = arr[..., 2] * sz + gz
            su, sv = mat["tex_scale"]
            tu, tv = mat["tex_trans"]
            if tex is not None:
                if su != 1.0 or tu != 0.0:
                    arr[..., 3] = arr[..., 3] * su + tu * tex.shape[1]
                if sv != 1.0 or tv != 0.0:
                    arr[..., 4] = arr[..., 4] * sv + tv * tex.shape[0]
            arr = np.ascontiguousarray(arr)
            tw = tex.shape[1] if tex is not None else 0
            th = tex.shape[0] if tex is not None else 0
            tptr = tex.ctypes.data if tex is not None else 0
            self.lib.rasterize_triangles(
                canvas.ctypes.data, zbuf.ctypes.data, cw, ch,
                arr.ctypes.data, arr.shape[0],
                tptr, tw, th,
                mat["repeat_s"], mat["repeat_t"], mat["flip_s"], mat["flip_t"],
                mat["alpha"], ox, oy, TILT, pass_mode, z_bias,
            )

    def _draw_chunk(self, canvas, zbuf, cw, ch, ld_id, ad_id, gx, gz, base_y, ox, oy, pass_mode):
        parsed = self.parse_land_data(ld_id)
        if parsed is None:
            return
        packed_models, emb, blds = parsed
        bm_tid, map_tid, is_out = self.get_area_info(ad_id)
        mtex = self.get_map_tex(map_tid)
        btex = self.get_bm_tex(bm_tid)

        for pm in packed_models:
            self._draw_packed_meshes(canvas, zbuf, cw, ch, pm, mtex, emb,
                                     gx, -base_y, gz, 1.0, 1.0, 1.0, ox, oy, pass_mode, 0.0)
        for mid, tx, ty, tz, sx, sy, sz in blds:
            bms, bemb = self.get_building(is_out, mid)
            for bm in bms:
                packed_bm = [(mesh["mat"], np.array(mesh["tris"], dtype=np.float32)) for mesh in bm if mesh["tris"]]
                self._draw_packed_meshes(canvas, zbuf, cw, ch, packed_bm, btex, bemb,
                                         gx + tx, ty - base_y, gz + tz, sx, sy, sz, ox, oy, pass_mode, 0.15)

    def parse_matrix(self, mx_id: int):
        d = self.mm_narc[mx_id]
        w, h, has_hdr, has_alt, nlen = d[0], d[1], d[2], d[3], d[4]
        off = 5 + nlen
        hdrs = struct.unpack_from(f"<{w * h}H", d, off) if has_hdr else None
        if has_hdr:
            off += w * h * 2
        alts = d[off:off + w * h] if has_alt else bytes(w * h)
        if has_alt:
            off += w * h
        mdls = struct.unpack_from(f"<{w * h}H", d, off)
        return w, h, hdrs, alts, mdls

    def render_overworld_slice(self, mx_id: int, x0: int, x1: int, y0: int, y1: int,
                               ad_by_map_id: dict, default_ad: int = 2, skip_cells=None):
        """Render matrix cells [x0..x1] x [y0..y1] inclusive onto a single canvas.
        Tile (tx, tz) in global matrix coords maps to pixel:
          px = (tx - x0 * 32) * 16 + 8
          py = (tz - y0 * 32) * 16 + 8
        Returns (rgba_uint8_array, pad_top_px).
        """
        w, h, hdrs, alts, mdls = self.parse_matrix(mx_id)
        cols = x1 - x0 + 1
        rows = y1 - y0 + 1
        cw = cols * 512
        ch = rows * 512
        canvas = np.zeros((ch, cw, 4), dtype=np.uint8)
        zbuf = np.full((ch, cw), -1e9, dtype=np.float32)

        active = []
        for cy in range(y0, y1 + 1):
            if cy < 0 or cy >= h:
                continue
            for cx in range(x0, x1 + 1):
                if cx < 0 or cx >= w:
                    continue
                if skip_cells and (cx, cy) in skip_cells:
                    continue
                idx = cy * w + cx
                mdl = mdls[idx]
                if mdl == 65535:
                    continue
                mid = hdrs[idx] if hdrs else 0
                ad = ad_by_map_id.get(mid, default_ad) if mid else default_ad
                gx = (cx - x0) * 512.0 + 256.0
                gz = (cy - y0) * 512.0 + 256.0
                active.append((mdl, ad, gx, gz))

        for pm in (0, 1):
            for mdl, ad, gx, gz in active:
                self._draw_chunk(canvas, zbuf, cw, ch, mdl, ad, gx, gz, BASE_Y_OVERWORLD, 0.0, 0.0, pm)
        return canvas

    def render_inset(self, mx_id: int, ad_id: int, map_id: int = 0, ad_by_map_id: dict = None):
        """Render a non-overworld map matrix as a tight-cropped RGBA image.
        Returns (rgba_img_arr, origin_x, origin_y) where map tile (tx, tz) at height gy lands at:
          px = tx * 16 + 8 - origin_x
          py = tz * 16 + 8 - TILT * gy - origin_y
        """
        w, h, hdrs, alts, mdls = self.parse_matrix(mx_id)

        # Detect base_y from first valid chunk's lowest walkable floor or 0.0
        base_y = 0.0
        active = []
        max_y = 0.0
        for cy in range(h):
            for cx in range(w):
                idx = cy * w + cx
                mdl = mdls[idx]
                if mdl == 65535:
                    continue
                mid = hdrs[idx] if hdrs else map_id
                ad = ad_by_map_id.get(mid, ad_id) if (ad_by_map_id and mid) else ad_id
                gx = cx * 512.0 + 256.0
                gz = cy * 512.0 + 256.0
                active.append((mdl, ad, gx, gz))
                cy_max = self.get_chunk_max_y(mdl)
                if cy_max > max_y:
                    max_y = cy_max
        if not active:
            return None, 0, 0

        pad_top = max(128, min(400, int(max_y * TILT) + 64))
        pad_bot = 32
        pad_lr = 32
        cw = w * 512 + pad_lr * 2
        ch = h * 512 + pad_top + pad_bot
        canvas = np.zeros((ch, cw, 4), dtype=np.uint8)
        zbuf = np.full((ch, cw), -1e9, dtype=np.float32)

        for pm in (0, 1):
            for mdl, ad, gx, gz in active:
                self._draw_chunk(canvas, zbuf, cw, ch, mdl, ad, gx, gz, base_y, float(pad_lr), float(pad_top), pm)

        # Mask out pure-black void planes (#000000) around indoor/cave rooms when finding content bbox
        non_void = (canvas[..., 3] > 0) & ((canvas[..., 0] > 6) | (canvas[..., 1] > 6) | (canvas[..., 2] > 6))
        ys, xs = np.nonzero(non_void)
        if len(xs) == 0:
            ys, xs = np.nonzero(canvas[..., 3] > 0)
        if len(xs) == 0:
            return None, 0, 0

        # Clamp to map matrix tile region + modest margin so skybox pillars don't bloat insets
        y0 = max(0, int(ys.min()) - 6)
        y1 = min(ch, int(ys.max()) + 7)
        x0 = max(0, int(xs.min()) - 6)
        x1 = min(cw, int(xs.max()) + 7)
        # Snap crop to multiples of 4px for crisp layout
        cropped = canvas[y0:y1, x0:x1].copy()
        # Turn outer pure-black void pixels transparent so inset looks clean on dark map bg
        # Flood-fill from border? Even simpler: keep dark cave rock, only transparent where alpha==0
        origin_x = x0 - pad_lr
        origin_y = y0 - pad_top
        return cropped, origin_x, origin_y

    def get_ow_sprite(self, mmodel_id: int):
        if mmodel_id not in self._ow_cache:
            p = ROOT / "assets" / "sprites" / "hgss" / "ow" / f"{mmodel_id}.png"
            if p.exists():
                self._ow_cache[mmodel_id] = np.array(Image.open(p).convert("RGBA"))
            else:
                self._ow_cache[mmodel_id] = None
        return self._ow_cache[mmodel_id]
