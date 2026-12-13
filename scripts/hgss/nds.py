"""Nintendo DS ROM / NARC / 2D (NCGR/NCLR) / 3D (BTX0/BMD0) readers for HGSS."""

import struct
from pathlib import Path
import numpy as np


def rgb555_to_rgba(raw: bytes, transparent_zero: bool = True) -> np.ndarray:
    """Convert little-endian RGB555 palette bytes to (N, 4) uint8 RGBA."""
    u16 = np.frombuffer(raw, dtype="<u2")
    r = ((u16 & 0x1F) << 3) | ((u16 & 0x1F) >> 2)
    g = (((u16 >> 5) & 0x1F) << 3) | (((u16 >> 5) & 0x1F) >> 2)
    b = (((u16 >> 10) & 0x1F) << 3) | (((u16 >> 10) & 0x1F) >> 2)
    a = np.full(len(u16), 255, dtype=np.uint8)
    if transparent_zero and len(a) > 0:
        a[0] = 0
    return np.stack([r.astype(np.uint8), g.astype(np.uint8), b.astype(np.uint8), a], axis=-1)


def lz_decompress(data: bytes) -> bytes:
    """Decompress NDS LZ10 (0x10) or LZ11 (0x11) streams."""
    if not data:
        return data
    kind = data[0]
    if kind == 0x10:
        out_len = data[1] | (data[2] << 8) | (data[3] << 16)
        out = bytearray()
        pos = 4
        while len(out) < out_len and pos < len(data):
            flags = data[pos]
            pos += 1
            for bit in range(7, -1, -1):
                if len(out) >= out_len or pos >= len(data):
                    break
                if flags & (1 << bit):
                    b1 = data[pos]
                    b2 = data[pos + 1]
                    pos += 2
                    length = (b1 >> 4) + 3
                    disp = (((b1 & 0xF) << 8) | b2) + 1
                    for _ in range(length):
                        out.append(out[-disp])
                else:
                    out.append(data[pos])
                    pos += 1
        return bytes(out[:out_len])
    if kind == 0x11:
        out_len = data[1] | (data[2] << 8) | (data[3] << 16)
        pos = 4
        if out_len == 0:
            out_len, = struct.unpack_from("<I", data, 4)
            pos = 8
        out = bytearray()
        while len(out) < out_len and pos < len(data):
            flags = data[pos]
            pos += 1
            for bit in range(7, -1, -1):
                if len(out) >= out_len or pos >= len(data):
                    break
                if flags & (1 << bit):
                    b1 = data[pos]
                    top = b1 >> 4
                    if top == 0:
                        b2, b3 = data[pos + 1], data[pos + 2]
                        pos += 3
                        length = (((b1 & 0xF) << 4) | (b2 >> 4)) + 0x11
                        disp = (((b2 & 0xF) << 8) | b3) + 1
                    elif top == 1:
                        b2, b3, b4 = data[pos + 1], data[pos + 2], data[pos + 3]
                        pos += 4
                        length = (((b1 & 0xF) << 12) | (b2 << 4) | (b3 >> 4)) + 0x111
                        disp = (((b3 & 0xF) << 8) | b4) + 1
                    else:
                        b2 = data[pos + 1]
                        pos += 2
                        length = top + 1
                        disp = (((b1 & 0xF) << 8) | b2) + 1
                    for _ in range(length):
                        out.append(out[-disp])
                else:
                    out.append(data[pos])
                    pos += 1
        return bytes(out[:out_len])
    return data


class NdsRom:
    def __init__(self, path):
        self.path = Path(path)
        self.data = self.path.read_bytes()
        fnt_off, fnt_sz, fat_off, fat_sz = struct.unpack_from("<IIII", self.data, 0x40)
        self.files = {}
        self._narc_cache = {}
        self._walk_fnt(fnt_off, fat_off, 0xF000, "")

    def _walk_fnt(self, fnt_off, fat_off, dir_id, prefix):
        idx = dir_id - 0xF000
        sub_off, first_file, _ = struct.unpack_from("<IHH", self.data, fnt_off + idx * 8)
        pos = fnt_off + sub_off
        fid = first_file
        while True:
            b = self.data[pos]
            pos += 1
            if b == 0:
                break
            if b & 0x80:
                ln = b & 0x7F
                name = self.data[pos:pos + ln].decode("ascii")
                pos += ln
                sub_id, = struct.unpack_from("<H", self.data, pos)
                pos += 2
                self._walk_fnt(fnt_off, fat_off, sub_id, prefix + name + "/")
            else:
                name = self.data[pos:pos + b].decode("ascii")
                pos += b
                s, e = struct.unpack_from("<II", self.data, fat_off + fid * 8)
                self.files[prefix + name] = (s, e)
                fid += 1

    def read_file(self, path: str) -> bytes:
        s, e = self.files[path]
        return self.data[s:e]

    def read_narc(self, path: str):
        if path in self._narc_cache:
            return self._narc_cache[path]
        d = self.read_file(path)
        assert d[:4] == b"NARC", f"Not a NARC: {path}"
        btaf_sz, cnt = struct.unpack_from("<II", d, 20)
        btnf_sz, = struct.unpack_from("<I", d, 16 + btaf_sz + 4)
        base = 16 + btaf_sz + btnf_sz + 8
        out = [
            d[base + ms:base + me]
            for ms, me in (struct.unpack_from("<II", d, 28 + i * 8) for i in range(cnt))
        ]
        self._narc_cache[path] = out
        return out


# ---------------------------------------------------------------------------
# 2D Graphics: NCLR (RLCN) & NCGR (RGCN)
# ---------------------------------------------------------------------------

def parse_nclr(data: bytes) -> bytes:
    """Return raw RGB555 palette bytes from an NCLR (RLCN) file."""
    if data[:4] != b"RLCN":
        data = lz_decompress(data)
    assert data[:4] == b"RLCN", f"Bad NCLR magic: {data[:4]!r}"
    # Header is 16 bytes, followed by TTPL section
    pos = struct.unpack_from("<H", data, 12)[0]
    assert data[pos:pos + 4] == b"TTLP", f"Expected TTLP, got {data[pos:pos+4]!r}"
    pal_sz, pal_off = struct.unpack_from("<II", data, pos + 16)
    start = pos + 8 + pal_off
    return data[start:start + pal_sz]


def _unscan_pthgss(raw: bytearray):
    n = len(raw) // 2
    u16 = np.frombuffer(raw, dtype="<u2").copy()
    seed = int(u16[0])
    for i in range(n):
        u16[i] ^= (seed & 0xFFFF)
        seed = (seed * 1103515245 + 24691) & 0xFFFFFFFF
    return u16.tobytes()


def _unscan_dp(raw: bytearray):
    n = len(raw) // 2
    u16 = np.frombuffer(raw, dtype="<u2").copy()
    seed = int(u16[n - 1])
    for i in range(n - 1, -1, -1):
        u16[i] ^= (seed & 0xFFFF)
        seed = (seed * 1103515245 + 24691) & 0xFFFFFFFF
    return u16.tobytes()


def decode_ncgr(data: bytes, pal_raw: bytes, pal_idx: int = 0, width=None, height=None,
                unscan: str = None, transparent_zero: bool = True) -> np.ndarray:
    """Decode an NCGR (RGCN) file into an (H, W, 4) uint8 RGBA image."""
    if data[:4] != b"RGCN":
        data = lz_decompress(data)
    assert data[:4] == b"RGCN", f"Bad NCGR magic: {data[:4]!r}"
    pos = struct.unpack_from("<H", data, 12)[0]
    assert data[pos:pos + 4] == b"RAHC", f"Expected RAHC, got {data[pos:pos+4]!r}"
    tiles_y, tiles_x, fmt = struct.unpack_from("<HHI", data, pos + 8)
    char_fmt = struct.unpack_from("<I", data, pos + 20)[0]  # 0=tiled, 1=linear
    data_sz, data_off = struct.unpack_from("<II", data, pos + 24)
    px_raw = data[pos + 8 + data_off:pos + 8 + data_off + data_sz]

    if unscan == "pthgss":
        px_raw = _unscan_pthgss(px_raw)
    elif unscan == "dp":
        px_raw = _unscan_dp(px_raw)

    bpp = 4 if fmt == 3 else 8
    w = width if width is not None else (tiles_x * 8 if tiles_x != 0xFFFF else 0)
    h = height if height is not None else (tiles_y * 8 if tiles_y != 0xFFFF else 0)
    if w == 0 or h == 0:
        npix = len(px_raw) * (8 // bpp)
        if w == 0 and h == 0:
            side = int(round(npix ** 0.5))
            w = h = side
        elif w == 0:
            w = npix // h
        else:
            h = npix // w

    if bpp == 4:
        b = np.frombuffer(px_raw, dtype=np.uint8)
        idx = np.empty(len(b) * 2, dtype=np.uint8)
        idx[0::2] = b & 0x0F
        idx[1::2] = b >> 4
        pal = rgb555_to_rgba(pal_raw[pal_idx * 32:(pal_idx + 1) * 32], transparent_zero=transparent_zero)
    else:
        idx = np.frombuffer(px_raw, dtype=np.uint8)
        pal = rgb555_to_rgba(pal_raw, transparent_zero=transparent_zero)

    idx = idx[:w * h]
    if char_fmt == 0 and unscan is None:
        # 8x8 tiled
        tx, ty = w // 8, h // 8
        idx = idx.reshape(ty, tx, 8, 8).transpose(0, 2, 1, 3).reshape(h, w)
    else:
        idx = idx.reshape(h, w)
    return pal[idx]


# ---------------------------------------------------------------------------
# 3D Texture Archive: BTX0 / TEX0
# ---------------------------------------------------------------------------

def _read_nsb_dict(data: bytes, base: int):
    """Read an NNS_G3D_RESDICT at `base`. Returns list of (name, entry_bytes)."""
    cnt = data[base + 1]
    if cnt == 0:
        return []
    ofs_entry, = struct.unpack_from("<H", data, base + 6)
    ep = base + ofs_entry
    entry_sz, _ = struct.unpack_from("<HH", data, ep)
    data_start = ep + 4
    names_start = data_start + entry_sz * cnt
    out = []
    for i in range(cnt):
        eb = data[data_start + i * entry_sz:data_start + (i + 1) * entry_sz]
        nm = data[names_start + i * 16:names_start + (i + 1) * 16].split(b"\x00", 1)[0].decode("ascii", "replace")
        out.append((nm, eb))
    return out


class BtxTexSet:
    def __init__(self, data: bytes, tex0_off: int = None):
        if tex0_off is None:
            assert data[:4] == b"BTX0", f"Expected BTX0, got {data[:4]!r}"
            tex0_off, = struct.unpack_from("<I", data, 16)
        assert data[tex0_off:tex0_off + 4] == b"TEX0", f"Expected TEX0, got {data[tex0_off:tex0_off+4]!r}"
        self.data = data
        self.base = tex0_off
        # TEX0 header
        self.tex_dict_off, = struct.unpack_from("<H", data, tex0_off + 14)
        self.tex_data_off, = struct.unpack_from("<I", data, tex0_off + 20)
        self.tex4x4_data_off, = struct.unpack_from("<I", data, tex0_off + 36)
        self.tex4x4_pltt_off, = struct.unpack_from("<I", data, tex0_off + 40)
        self.pal_dict_off, = struct.unpack_from("<H", data, tex0_off + 52)
        self.pal_data_off, = struct.unpack_from("<I", data, tex0_off + 56)

        self.textures = {}
        self.tex_list = []
        for nm, eb in _read_nsb_dict(data, tex0_off + self.tex_dict_off):
            img_param, extra = struct.unpack_from("<II", eb, 0)
            info = {
                "name": nm,
                "offset": (img_param & 0xFFFF) << 3,
                "repeat_s": (img_param >> 16) & 1,
                "repeat_t": (img_param >> 17) & 1,
                "flip_s": (img_param >> 18) & 1,
                "flip_t": (img_param >> 19) & 1,
                "width": 8 << ((img_param >> 20) & 7),
                "height": 8 << ((img_param >> 23) & 7),
                "format": (img_param >> 26) & 7,
                "color0_trans": (img_param >> 29) & 1,
            }
            self.textures[nm] = info
            self.tex_list.append(info)

        self.palettes = {}
        self.pal_list = []
        for nm, eb in _read_nsb_dict(data, tex0_off + self.pal_dict_off):
            p_off, flag = struct.unpack_from("<HH", eb, 0)
            off = p_off << 3
            self.palettes[nm] = off
            self.pal_list.append((nm, off))

        self._cache = {}

    def _get_pal_raw(self, pal_name: str) -> bytes:
        if pal_name in self.palettes:
            off = self.palettes[pal_name]
        elif pal_name + "_pl" in self.palettes:
            off = self.palettes[pal_name + "_pl"]
        elif self.pal_list:
            off = self.pal_list[0][1]
        else:
            return b"\x00" * 512
        start = self.base + self.pal_data_off + off
        return self.data[start:]

    def decode(self, tex_name: str, pal_name: str = None) -> np.ndarray:
        key = (tex_name, pal_name)
        if key in self._cache:
            return self._cache[key]
        info = self.textures.get(tex_name)
        if info is None:
            return None
        w, h, fmt = info["width"], info["height"], info["format"]
        c0 = bool(info["color0_trans"])
        pal_raw = self._get_pal_raw(pal_name or tex_name)

        if fmt == 5:
            rgba = self._decode_4x4(info, pal_raw)
        elif fmt == 7:
            start = self.base + self.tex_data_off + info["offset"]
            raw = self.data[start:start + w * h * 2]
            u16 = np.frombuffer(raw, dtype="<u2").reshape(h, w)
            r = ((u16 & 0x1F) << 3) | ((u16 & 0x1F) >> 2)
            g = (((u16 >> 5) & 0x1F) << 3) | (((u16 >> 5) & 0x1F) >> 2)
            b = (((u16 >> 10) & 0x1F) << 3) | (((u16 >> 10) & 0x1F) >> 2)
            a = np.where((u16 >> 15) & 1, 255, 0).astype(np.uint8)
            rgba = np.stack([r.astype(np.uint8), g.astype(np.uint8), b.astype(np.uint8), a], axis=-1)
        else:
            start = self.base + self.tex_data_off + info["offset"]
            if fmt == 1:  # A3I5
                raw = np.frombuffer(self.data[start:start + w * h], dtype=np.uint8).reshape(h, w)
                ci = raw & 0x1F
                ai = (raw >> 5) & 7
                pal = rgb555_to_rgba(pal_raw[:64], transparent_zero=False)
                rgba = pal[ci].copy()
                rgba[..., 3] = ((ai << 5) | (ai << 2) | (ai >> 1)).astype(np.uint8)
            elif fmt == 2:  # 4-color (2bpp)
                raw = np.frombuffer(self.data[start:start + (w * h) // 4], dtype=np.uint8)
                idx = np.empty(w * h, dtype=np.uint8)
                idx[0::4] = raw & 3
                idx[1::4] = (raw >> 2) & 3
                idx[2::4] = (raw >> 4) & 3
                idx[3::4] = (raw >> 6) & 3
                pal = rgb555_to_rgba(pal_raw[:8], transparent_zero=c0)
                rgba = pal[idx.reshape(h, w)]
            elif fmt == 3:  # 16-color (4bpp)
                raw = np.frombuffer(self.data[start:start + (w * h) // 2], dtype=np.uint8)
                idx = np.empty(w * h, dtype=np.uint8)
                idx[0::2] = raw & 0xF
                idx[1::2] = raw >> 4
                pal = rgb555_to_rgba(pal_raw[:32], transparent_zero=c0)
                rgba = pal[idx.reshape(h, w)]
            elif fmt == 4:  # 256-color (8bpp)
                raw = np.frombuffer(self.data[start:start + w * h], dtype=np.uint8).reshape(h, w)
                pal = rgb555_to_rgba(pal_raw[:512], transparent_zero=c0)
                rgba = pal[raw]
            elif fmt == 6:  # A5I3
                raw = np.frombuffer(self.data[start:start + w * h], dtype=np.uint8).reshape(h, w)
                ci = raw & 7
                ai = (raw >> 3) & 0x1F
                pal = rgb555_to_rgba(pal_raw[:16], transparent_zero=False)
                rgba = pal[ci].copy()
                rgba[..., 3] = ((ai << 3) | (ai >> 2)).astype(np.uint8)
            else:
                rgba = np.zeros((h, w, 4), dtype=np.uint8)
        self._cache[key] = rgba
        return rgba

    def _decode_4x4(self, info, pal_raw: bytes) -> np.ndarray:
        w, h = info["width"], info["height"]
        bw, bh = w // 4, h // 4
        nblocks = bw * bh
        t_start = self.base + self.tex4x4_data_off + info["offset"]
        p_start = self.base + self.tex4x4_pltt_off + (info["offset"] >> 1)
        texels = np.frombuffer(self.data[t_start:t_start + nblocks * 4], dtype="<u4")
        pidxs = np.frombuffer(self.data[p_start:p_start + nblocks * 2], dtype="<u2")
        # Full palette buffer starting from pal_raw
        all_pal = rgb555_to_rgba(pal_raw[:len(pal_raw) - (len(pal_raw) & 1)], transparent_zero=False)
        out = np.zeros((bh, bw, 4, 4, 4), dtype=np.uint8)
        for bi in range(nblocks):
            by, bx = divmod(bi, bw)
            pi = int(pidxs[bi])
            mode = (pi >> 14) & 3
            p_off = (pi & 0x3FFF) * 2
            c0 = all_pal[p_off] if p_off < len(all_pal) else np.array([0, 0, 0, 255], np.uint8)
            c1 = all_pal[p_off + 1] if p_off + 1 < len(all_pal) else np.array([0, 0, 0, 255], np.uint8)
            if mode == 0:
                c2 = all_pal[p_off + 2] if p_off + 2 < len(all_pal) else c0
                c3 = np.array([0, 0, 0, 0], np.uint8)
            elif mode == 1:
                c2 = ((c0.astype(np.uint16) + c1.astype(np.uint16)) >> 1).astype(np.uint8)
                c2[3] = 255
                c3 = np.array([0, 0, 0, 0], np.uint8)
            elif mode == 2:
                c2 = all_pal[p_off + 2] if p_off + 2 < len(all_pal) else c0
                c3 = all_pal[p_off + 3] if p_off + 3 < len(all_pal) else c1
            else:
                c2 = ((c0.astype(np.uint16) * 5 + c1.astype(np.uint16) * 3) >> 3).astype(np.uint8)
                c3 = ((c0.astype(np.uint16) * 3 + c1.astype(np.uint16) * 5) >> 3).astype(np.uint8)
                c2[3] = 255
                c3[3] = 255
            cols = np.stack([c0, c1, c2, c3], axis=0)
            tx = int(texels[bi])
            for py in range(4):
                row_bits = (tx >> (py * 8)) & 0xFF
                for px in range(4):
                    out[by, bx, py, px] = cols[(row_bits >> (px * 2)) & 3]
        return out.transpose(0, 2, 1, 3, 4).reshape(h, w, 4)


# ---------------------------------------------------------------------------
# 3D Model: BMD0 / MDL0
# ---------------------------------------------------------------------------

def _fx32(v):
    return v / 4096.0


def _fx16(v):
    return v / 4096.0


def _sign10(v):
    return (v - 1024) if (v & 512) else v


def _mat4_mul(a, b):
    return a @ b


def _parse_node_matrix(data: bytes, off: int):
    flags, = struct.unpack_from("<H", data, off)
    # flags bit0: no_trans, bit1: no_rot, bit2: no_scale, bit3: pivot
    # _00 is at off+2 (fx16)
    m00, = struct.unpack_from("<h", data, off + 2)
    p = off + 4
    T = np.eye(4, dtype=np.float32)
    if not (flags & 1):
        tx, ty, tz = struct.unpack_from("<iii", data, p)
        p += 12
        T[3, 0], T[3, 1], T[3, 2] = tx / 4096.0, ty / 4096.0, tz / 4096.0
    R = np.eye(4, dtype=np.float32)
    if not (flags & 2):
        if flags & 8:
            # Pivot matrix
            a, b = struct.unpack_from("<hh", data, p)
            p += 4
            a, b = a / 4096.0, b / 4096.0
            piv = (flags >> 4) & 0xF
            neg = (flags >> 8) & 1
            c_neg = (flags >> 9) & 1
            d_neg = (flags >> 10) & 1
            r3 = np.zeros((3, 3), dtype=np.float32)
            pr, pc = divmod(piv, 3)
            r3[pr, pc] = -1.0 if neg else 1.0
            rows = [r for r in range(3) if r != pr]
            cols = [c for c in range(3) if c != pc]
            r3[rows[0], cols[0]] = a
            r3[rows[0], cols[1]] = b
            r3[rows[1], cols[0]] = -b if c_neg else b
            r3[rows[1], cols[1]] = -a if d_neg else a
            R[:3, :3] = r3
        else:
            vals = struct.unpack_from("<hhhhhhhh", data, p)
            p += 16
            r3 = np.array([
                [m00, vals[0], vals[1]],
                [vals[2], vals[3], vals[4]],
                [vals[5], vals[6], vals[7]],
            ], dtype=np.float32) / 4096.0
            R[:3, :3] = r3
    S = np.eye(4, dtype=np.float32)
    if not (flags & 4):
        sx, sy, sz = struct.unpack_from("<iii", data, p)
        p += 12
        # skip inv scale (12 bytes)
        S[0, 0], S[1, 1], S[2, 2] = sx / 4096.0, sy / 4096.0, sz / 4096.0
    # Row-vector convention (v * S * R * T)
    return S @ R @ T


def _exec_display_list(dl: bytes, pos_scale: float, cur_mtx: np.ndarray, mtx_stack_table: dict):
    """Execute an NDS GX display list, emitting triangles as
    (v0, v1, v2, uv0, uv1, uv2, col0, col1, col2) in model space.
    """
    n = len(dl)
    p = 0
    mtx = cur_mtx.copy()
    vx = vy = vz = 0.0
    tu = tv = 0.0
    cr = cg = cb = 1.0
    prim_mode = -1
    verts = []
    tris = []

    def emit_vert():
        nonlocal verts
        # Transform by current matrix (row-vector)
        x = vx * pos_scale
        y = vy * pos_scale
        z = vz * pos_scale
        wx = x * mtx[0, 0] + y * mtx[1, 0] + z * mtx[2, 0] + mtx[3, 0]
        wy = x * mtx[0, 1] + y * mtx[1, 1] + z * mtx[2, 1] + mtx[3, 1]
        wz = x * mtx[0, 2] + y * mtx[1, 2] + z * mtx[2, 2] + mtx[3, 2]
        verts.append((wx, wy, wz, tu, tv, cr, cg, cb))
        nv = len(verts)
        if prim_mode == 0:  # separate triangles
            if nv == 3:
                tris.append((verts[0], verts[1], verts[2]))
                verts = []
        elif prim_mode == 1:  # separate quads
            if nv == 4:
                tris.append((verts[0], verts[1], verts[2]))
                tris.append((verts[0], verts[2], verts[3]))
                verts = []
        elif prim_mode == 2:  # triangle strip
            if nv >= 3:
                if nv & 1:
                    tris.append((verts[-3], verts[-2], verts[-1]))
                else:
                    tris.append((verts[-2], verts[-3], verts[-1]))
        elif prim_mode == 3:  # quad strip
            if nv >= 4 and (nv & 1) == 0:
                tris.append((verts[-4], verts[-3], verts[-1]))
                tris.append((verts[-4], verts[-1], verts[-2]))

    PARAM_COUNTS = {
        0x00: 0, 0x10: 1, 0x11: 0, 0x12: 1, 0x13: 1, 0x14: 1, 0x15: 0,
        0x16: 16, 0x17: 12, 0x18: 16, 0x19: 12, 0x1A: 9, 0x1B: 3, 0x1C: 3,
        0x20: 1, 0x21: 1, 0x22: 1, 0x23: 2, 0x24: 1, 0x25: 1, 0x26: 1, 0x27: 1, 0x28: 1,
        0x29: 1, 0x2A: 1, 0x2B: 1, 0x30: 1, 0x31: 1, 0x32: 1, 0x33: 1, 0x34: 32,
        0x40: 1, 0x41: 0, 0x50: 1, 0x60: 1, 0x70: 3, 0x71: 2, 0x72: 1,
    }

    while p + 4 <= n:
        cmds = dl[p:p + 4]
        p += 4
        for cmd in cmds:
            if cmd == 0x00:
                continue
            pc = PARAM_COUNTS.get(cmd, 0)
            if p + pc * 4 > n:
                return tris
            params = struct.unpack_from(f"<{pc}I", dl, p) if pc else ()
            p += pc * 4
            if cmd == 0x14:  # MTX_RESTORE
                idx = params[0] & 0x1F
                if idx in mtx_stack_table:
                    mtx = mtx_stack_table[idx].copy()
            elif cmd == 0x1B:  # MTX_SCALE
                sx = struct.unpack("<i", struct.pack("<I", params[0]))[0] / 4096.0
                sy = struct.unpack("<i", struct.pack("<I", params[1]))[0] / 4096.0
                sz = struct.unpack("<i", struct.pack("<I", params[2]))[0] / 4096.0
                s = np.diag([sx, sy, sz, 1.0]).astype(np.float32)
                mtx = s @ mtx
            elif cmd == 0x1C:  # MTX_TRANS
                tx = struct.unpack("<i", struct.pack("<I", params[0]))[0] / 4096.0
                ty = struct.unpack("<i", struct.pack("<I", params[1]))[0] / 4096.0
                tz = struct.unpack("<i", struct.pack("<I", params[2]))[0] / 4096.0
                t = np.eye(4, dtype=np.float32)
                t[3, 0], t[3, 1], t[3, 2] = tx, ty, tz
                mtx = t @ mtx
            elif cmd == 0x20:  # COLOR
                c = params[0]
                cr = (c & 31) / 31.0
                cg = ((c >> 5) & 31) / 31.0
                cb = ((c >> 10) & 31) / 31.0
            elif cmd == 0x22:  # TEXCOORD
                u_raw, v_raw = struct.unpack("<hh", struct.pack("<I", params[0]))
                tu = u_raw / 16.0
                tv = v_raw / 16.0
            elif cmd == 0x23:  # VTX_16
                x_raw, y_raw = struct.unpack("<hh", struct.pack("<I", params[0]))
                z_raw, _ = struct.unpack("<hh", struct.pack("<I", params[1]))
                vx, vy, vz = x_raw / 4096.0, y_raw / 4096.0, z_raw / 4096.0
                emit_vert()
            elif cmd == 0x24:  # VTX_10
                v = params[0]
                vx = _sign10(v & 0x3FF) / 64.0
                vy = _sign10((v >> 10) & 0x3FF) / 64.0
                vz = _sign10((v >> 20) & 0x3FF) / 64.0
                emit_vert()
            elif cmd == 0x25:  # VTX_XY
                x_raw, y_raw = struct.unpack("<hh", struct.pack("<I", params[0]))
                vx, vy = x_raw / 4096.0, y_raw / 4096.0
                emit_vert()
            elif cmd == 0x26:  # VTX_XZ
                x_raw, z_raw = struct.unpack("<hh", struct.pack("<I", params[0]))
                vx, vz = x_raw / 4096.0, z_raw / 4096.0
                emit_vert()
            elif cmd == 0x27:  # VTX_YZ
                y_raw, z_raw = struct.unpack("<hh", struct.pack("<I", params[0]))
                vy, vz = y_raw / 4096.0, z_raw / 4096.0
                emit_vert()
            elif cmd == 0x28:  # VTX_DIFF
                v = params[0]
                vx += _sign10(v & 0x3FF) / 4096.0
                vy += _sign10((v >> 10) & 0x3FF) / 4096.0
                vz += _sign10((v >> 20) & 0x3FF) / 4096.0
                emit_vert()
            elif cmd == 0x40:  # BEGIN_VTXS
                prim_mode = params[0] & 3
                verts = []
            elif cmd == 0x41:  # END_VTXS
                prim_mode = -1
                verts = []
    return tris


def parse_bmd0(data: bytes):
    """Parse a BMD0 file. Returns (models_list, embedded_texset_or_None).
    Each model is a list of meshes: dict(tex_name, pal_name, repeat_s, repeat_t,
    flip_s, flip_t, alpha, cull_mode, tex_scale, tex_trans, tris).
    """
    assert data[:4] == b"BMD0", f"Bad BMD0: {data[:4]!r}"
    n_sec = struct.unpack_from("<H", data, 14)[0]
    sec_offs = struct.unpack_from(f"<{n_sec}I", data, 16)
    mdl0_off = None
    tex0_off = None
    for so in sec_offs:
        tag = data[so:so + 4]
        if tag == b"MDL0":
            mdl0_off = so
        elif tag == b"TEX0":
            tex0_off = so
    embedded_tex = BtxTexSet(data, tex0_off) if tex0_off is not None else None
    if mdl0_off is None:
        return [], embedded_tex

    mdl_entries = _read_nsb_dict(data, mdl0_off + 8)
    models = []
    for _mname, eb in mdl_entries:
        m_rel, = struct.unpack_from("<I", eb, 0)
        mo = mdl0_off + m_rel
        # Model header
        sbc_off, mat_off, shp_off, evp_off = struct.unpack_from("<IIII", data, mo + 4)
        # Model info at mo+20
        pos_scale_i, inv_pos_scale_i = struct.unpack_from("<ii", data, mo + 28)
        pos_scale = pos_scale_i / 4096.0
        # Node dict at mo + 64
        node_entries = _read_nsb_dict(data, mo + 64)
        node_mats = []
        for _nn, neb in node_entries:
            nr, = struct.unpack_from("<I", neb, 0)
            node_mats.append(_parse_node_matrix(data, mo + 64 + nr))

        # Materials
        mat_base = mo + mat_off
        tex_bind_off, pal_bind_off = struct.unpack_from("<HH", data, mat_base)
        mat_entries = _read_nsb_dict(data, mat_base + 4)
        mat_tex = {}
        for tname, teb in _read_nsb_dict(data, mat_base + tex_bind_off):
            ofs, cnt, _ = struct.unpack_from("<HBB", teb, 0)
            for k in range(cnt):
                mid = data[mat_base + ofs + k]
                mat_tex[mid] = tname
        mat_pal = {}
        for pname, peb in _read_nsb_dict(data, mat_base + pal_bind_off):
            ofs, cnt, _ = struct.unpack_from("<HBB", peb, 0)
            for k in range(cnt):
                mid = data[mat_base + ofs + k]
                mat_pal[mid] = pname

        materials = []
        for mi, (mn, meb) in enumerate(mat_entries):
            mr, = struct.unpack_from("<I", meb, 0)
            mp = mat_base + mr
            item_tag, sz, diff_amb, spec_emi, poly_attr, poly_mask, tex_param, tex_mask, tex_pltt, flag, orig_w, orig_h = (
                struct.unpack_from("<HHIIIIIIHHHH", data, mp)
            )
            alpha = ((poly_attr >> 16) & 0x1F) / 31.0
            cull_back = bool(poly_attr & (1 << 6))
            cull_front = bool(poly_attr & (1 << 7))
            # diffuse color if vertex color unused
            diff_r = (diff_amb & 31) / 31.0
            diff_g = ((diff_amb >> 5) & 31) / 31.0
            diff_b = ((diff_amb >> 10) & 31) / 31.0
            # optional tex matrix scale/rot/trans
            tp = mp + 44
            su = sv = 1.0
            tu = tv = 0.0
            if not (flag & 0x2):  # scale present
                su_i, sv_i = struct.unpack_from("<ii", data, tp)
                su, sv = su_i / 4096.0, sv_i / 4096.0
                tp += 8
            if not (flag & 0x4):  # rot present
                tp += 4
            if not (flag & 0x8):  # trans present
                tu_i, tv_i = struct.unpack_from("<ii", data, tp)
                tu, tv = tu_i / 4096.0, tv_i / 4096.0
                tp += 8
            materials.append({
                "name": mn,
                "tex_name": mat_tex.get(mi),
                "pal_name": mat_pal.get(mi),
                "repeat_s": (tex_param >> 16) & 1,
                "repeat_t": (tex_param >> 17) & 1,
                "flip_s": (tex_param >> 18) & 1,
                "flip_t": (tex_param >> 19) & 1,
                "orig_w": orig_w,
                "orig_h": orig_h,
                "alpha": alpha,
                "cull_back": cull_back,
                "cull_front": cull_front,
                "diff": (diff_r, diff_g, diff_b),
                "tex_scale": (su, sv),
                "tex_trans": (tu, tv),
            })

        # Shapes
        shp_base = mo + shp_off
        shp_entries = _read_nsb_dict(data, shp_base)
        shapes = []
        for sn, seb in shp_entries:
            sr, = struct.unpack_from("<I", seb, 0)
            sp = shp_base + sr
            _tag, _sz, _flags, dl_off, dl_sz = struct.unpack_from("<HHIII", data, sp)
            shapes.append(data[sp + dl_off:sp + dl_off + dl_sz])

        # Execute SBC bytecode
        sbc = data[mo + sbc_off:]
        pc = 0
        mtx_table = {0: np.eye(4, dtype=np.float32)}
        cur_mtx = np.eye(4, dtype=np.float32)
        cur_mat = 0
        meshes = []
        while pc < len(sbc):
            op = sbc[pc]
            cmd = op & 0x1F
            opt = (op >> 5) & 0x7
            pc += 1
            if cmd == 0x00:  # NOP
                continue
            elif cmd == 0x01:  # RET
                break
            elif cmd == 0x02:  # NODE
                pc += 2
            elif cmd == 0x03:  # MTX
                idx = sbc[pc]; pc += 1
                cur_mtx = mtx_table.get(idx, np.eye(4, dtype=np.float32)).copy()
            elif cmd == 0x04:  # MAT
                cur_mat = sbc[pc]; pc += 1
            elif cmd == 0x05:  # SHP
                sid = sbc[pc]; pc += 1
                if sid < len(shapes) and cur_mat < len(materials):
                    tris = _exec_display_list(shapes[sid], pos_scale, cur_mtx, mtx_table)
                    if tris:
                        meshes.append({"mat": materials[cur_mat], "tris": tris})
            elif cmd == 0x06:  # NODEDESC
                nid, pid, _dummy = sbc[pc], sbc[pc + 1], sbc[pc + 2]
                pc += 3
                dest = sbc[pc] if (opt & 1) else None
                if opt & 1: pc += 1
                src = sbc[pc] if (opt & 2) else None
                if opt & 2: pc += 1
                base_m = mtx_table.get(src, cur_mtx) if src is not None else cur_mtx
                nm = node_mats[nid] if nid < len(node_mats) else np.eye(4, dtype=np.float32)
                cur_mtx = nm @ base_m
                if dest is not None:
                    mtx_table[dest] = cur_mtx.copy()
            elif cmd == 0x07:  # BB (billboard)
                nid = sbc[pc]; pc += 1
                if opt & 1: pc += 1
                if opt & 2: pc += 1
            elif cmd == 0x08:  # BBY
                nid = sbc[pc]; pc += 1
                if opt & 1: pc += 1
                if opt & 2: pc += 1
            elif cmd == 0x09:  # NODEMIX
                dest = sbc[pc]; cnt = sbc[pc + 1]; pc += 2 + cnt * 3
            elif cmd == 0x0A:  # CALLDL
                pc += 8
            elif cmd == 0x0B:  # POSSCALE
                pass
            elif cmd == 0x0C:  # ENVMAP
                pc += 2
            elif cmd == 0x0D:  # PRJMAP
                pc += 2
            else:
                break
        models.append(meshes)
    return models, embedded_tex
