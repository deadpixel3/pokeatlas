"""Renders Pokemon Sword fields (gfbmdl models, gfbmdli instances, unit objects) to a top-down oblique map."""

import ctypes
import math
import os
import subprocess
from concurrent.futures import ThreadPoolExecutor

import numpy as np

from gfdata import BIN, ROOT, decode_bntx, fld, fnv, pak, read_gfpak, string, u, vec
from GFLib.Model.Model import Model  # path set up by the LGPE render_engine import in gfdata

TILT = 0.55
_LIGHT = np.array([0.32, 0.88, 0.35], np.float32) / np.linalg.norm([0.32, 0.88, 0.35])
_FMT = {0: (4, np.float32), 1: (2, np.float16), 3: (1, np.uint8), 5: (2, np.uint16), 8: (1, np.uint8)}
_WATER = (0.27, 0.58, 0.84)
THREADS = int(os.environ.get("SWORD_THREADS", os.cpu_count() or 8))


class _Tex(ctypes.Structure):
    _fields_ = [("px", ctypes.c_void_p), ("w", ctypes.c_int), ("h", ctypes.c_int), ("levels", ctypes.c_int)]


def _lib():
    src, so = ROOT / "scripts/sword/raster.c", ROOT / "scripts/sword/libraster.dylib"
    if not so.exists() or so.stat().st_mtime < src.stat().st_mtime:
        subprocess.check_call(["cc", "-O3", "-ffast-math", "-shared", "-fPIC", str(src), "-o", str(so)])
    lib = ctypes.CDLL(str(so))
    P, I, F = ctypes.c_void_p, ctypes.c_int, ctypes.c_float
    lib.draw.argtypes = [P, P, I, I, I, P, P, I, P, P, F, F, F, F, F, F]
    lib.draw_instanced.argtypes = [P, P, I, I, I, P, I, P, I, P, I, P, P, P, F, F, F, F, F]
    return lib


def euler(t, r, s):
    """4x4 from translation, XYZ euler radians, scale."""
    (cx, cy, cz), (sx, sy, sz) = np.cos(r), np.sin(r)
    R = np.array([
        [cz * cy, cz * sy * sx - sz * cx, cz * sy * cx + sz * sx],
        [sz * cy, sz * sy * sx + cz * cx, sz * sy * cx - cz * sx],
        [-sy, cy * sx, cy * cx]], np.float64)
    M = np.eye(4)
    M[:3, :3] = R * np.asarray(s)
    M[:3, 3] = t
    return M


class Texture:
    """RGBA image plus mip chain in one buffer; alpha coverage is kept so foliage stays solid when small."""

    def __init__(self, rgba):
        lv, cur = [rgba], rgba.astype(np.float32)
        while min(cur.shape[:2]) > 1:
            h, w = cur.shape[0] // 2 * 2, cur.shape[1] // 2 * 2
            q = cur[:h, :w].reshape(h // 2, 2, w // 2, 2, 4)
            a = q[..., 3:] + 1e-3
            rgb = (q[..., :3] * a).sum((1, 3)) / a.sum((1, 3))
            cur = np.concatenate([rgb, q[..., 3:].mean((1, 3))], 2)
            lv.append(np.clip(cur + 0.5, 0, 255).astype(np.uint8))
        self.buf = np.concatenate([x.reshape(-1) for x in lv])
        self.cutout = bool((rgba[..., 3] < 128).any())
        self.c = _Tex(self.buf.ctypes.data, rgba.shape[1], rgba.shape[0], len(lv))


_NONE = _Tex(None, 0, 0, 0)


def load_textures(path):
    out = {}
    for d in read_gfpak(path):
        if d[:4] == b"BNTX" and b"_alb" in d:
            for k, v in decode_bntx(d).items():
                out[k] = Texture(v)
    return out


class Mesh:
    """All polygons of one material-group in one model, ready for the rasterizer (model units)."""

    __slots__ = ("vtx", "idx", "t0", "t1", "water", "name", "nrm")


class Renderer:
    def __init__(self):
        self.lib, self.pool = _lib(), ThreadPoolExecutor(THREADS)
        self.shared, self.inst, self.unit = {}, None, {}
        self.missing = {}

    # ---- models -------------------------------------------------------------------------------------------------
    def parse(self, buf, texs, skip=lambda bone, mat: False):
        m = Model.GetRootAsModel(buf, 0)
        names = [m.TextureNames(i).decode() for i in range(m.TextureNamesLength())]
        bones, bname = [], []
        for i in range(m.BonesLength()):
            b = m.Bones(i)
            t, r, s = b.Translation(), b.Rotation(), b.Scale()
            M = euler((t.X(), t.Y(), t.Z()), np.array([r.X(), r.Y(), r.Z()]), (s.X(), s.Y(), s.Z()))
            p = b.Parent()
            bones.append(bones[p] @ M if 0 <= p < len(bones) else M)
            bname.append(b.Name().decode())
        mats = [self._material(m.Materials(i), names, texs) for i in range(m.MaterialsLength())]
        owner = {m.Groups(g).MeshIndex(): m.Groups(g).BoneIndex() for g in range(m.GroupsLength())}
        out = []
        for mi in range(m.MeshesLength()):
            me, bi = m.Meshes(mi), owner.get(mi, -1)
            bn = bname[bi] if 0 <= bi < len(bname) else ""
            if "_LOD" in bn:
                continue
            at, off = {}, 0
            for a in range(me.AttributesLength()):
                q = me.Attributes(a)
                sz, ty = _FMT[q.BufferFormat()]
                at[q.VertexType()] = (off, ty, q.ElementCount())
                off += sz * q.ElementCount()
            raw = me.DataAsNumpy().reshape(-1, off)
            n = len(raw)

            def get(k, c):
                if k not in at:
                    return None
                o, ty, ec = at[k]
                w = np.dtype(ty).itemsize * ec
                return raw[:, o:o + w].copy().view(ty).reshape(n, ec)[:, :c].astype(np.float32)

            M = bones[bi] if 0 <= bi < len(bones) else np.eye(4)
            pos = get(0, 3) @ M[:3, :3].T + M[:3, 3]
            nr = get(1, 3)
            nr = nr @ M[:3, :3].T if nr is not None else np.tile([0, 1, 0], (n, 1))
            nr /= np.maximum(np.linalg.norm(nr, axis=1, keepdims=True), 1e-6)
            uv0 = get(3, 2) if 3 in at else np.zeros((n, 2), np.float32)
            uv1 = get(4, 2) if 4 in at else uv0
            col = get(7, 4) / 255.0 if 7 in at else np.ones((n, 4), np.float32)
            for pi in range(me.PolygonsLength()):
                po = me.Polygons(pi)
                mat = mats[po.MaterialIndex()]
                if mat is None or skip(bn, mat["name"]):
                    continue
                o = Mesh()
                o.name, o.water, o.t0, o.t1 = mat["name"], mat["water"], mat["t0"], mat["t1"]
                v = np.empty((n, 11), np.float32)
                v[:, :3] = pos
                for c, uv, (su, sv, tu, tv) in ((3, uv0, mat["x0"]), (5, uv0 if mat["uv1"] == 0 else uv1, mat["x1"])):
                    v[:, c] = uv[:, 0] * su + tu
                    v[:, c + 1] = 1.0 - (uv[:, 1] * sv + tv)
                sh = 0.62 + 0.42 * np.clip(nr @ _LIGHT, 0, 1)
                v[:, 7:10] = sh[:, None] * np.asarray(mat["tint"], np.float32)
                v[:, 10] = self.weight(col)
                o.vtx, o.nrm = np.ascontiguousarray(v), nr
                o.idx = np.ascontiguousarray(po.FacesAsNumpy().astype(np.uint32))
                out.append(o)
        return out

    @staticmethod
    def weight(col):
        return 1.0 - col[:, 3]  # vertex alpha is the share of BaseColor0

    def _material(self, q, names, texs):
        sh, name = (q.ShaderGroup() or b"").decode(), q.Name().decode()
        low = name.lower()
        if sh == "LocalLightShader" or "shadow" in low or "sky" in low:
            return None
        base = dict(name=name, water=False, t0=None, t1=None, tint=(1, 1, 1), x0=(1, 1, 0, 0), x1=(1, 1, 0, 0), uv1=0)
        if sh == "WaterShader":
            return dict(base, water=True, tint=_WATER)
        tm = {q.TextureMaps(j).Sampler().decode(): names[q.TextureMaps(j).Index()] for j in range(q.TextureMapsLength())}
        if "BaseColor0" not in tm:
            return None
        vals = {q.Values(j).Name().decode(): q.Values(j).Value() for j in range(q.ValuesLength())}
        for i in (0, 1):
            n = tm.get(f"BaseColor{i}")
            if n:
                t = texs.get(n) or self.shared.get(n)
                if t is None:
                    self.missing[n] = self.missing.get(n, 0) + 1
                base[f"t{i}"] = t
                base[f"x{i}"] = tuple(vals.get(k + str(i), z) for k, z in (("ScaleU", 1), ("ScaleV", 1), ("TranslateU", 0), ("TranslateV", 0)))
        return base if base["t0"] is not None else None

    # ---- drawing ------------------------------------------------------------------------------------------------
    def begin(self, w, h, ox, oz, scale):
        """World (ox, oz) maps to pixel (0, 0) at height 0."""
        self.w, self.h, self.scale, self.ox, self.oz = w, h, float(scale), float(-ox * scale), float(-oz * scale)
        self.canvas = np.zeros((h, w, 4), np.uint8)
        self.zbuf = np.full((h, w), -1e9, np.float32)

    def _bands(self, fn):
        e = np.linspace(0, self.h, THREADS * 2 + 1).astype(int)
        list(self.pool.map(lambda k: fn(int(e[k]), int(e[k + 1])), range(THREADS * 2)))

    def _args(self, o):
        t0, t1 = (o.t0.c if o.t0 else _NONE), (o.t1.c if o.t1 else _NONE)
        return ctypes.byref(t0), ctypes.byref(t1), 96.0 if o.t0 and o.t0.cutout else 0.0

    def draw(self, meshes, M=None, shift=(0.0, 0.0, 0.0)):
        for o in meshes:
            v = o.vtx.copy()
            p = v[:, :3] if M is None else (v[:, :3] @ M[:3, :3].T + M[:3, 3]).astype(np.float32)
            v[:, :3] = (p + np.asarray(shift, np.float32)) * self.scale
            t0, t1, cut = self._args(o)
            self._bands(lambda a, b: self.lib.draw(
                self.canvas.ctypes.data, self.zbuf.ctypes.data, self.w, a, b, v.ctypes.data, o.idx.ctypes.data, len(o.idx) // 3,
                t0, t1, self.ox, self.oz, TILT, cut, 1.0, 0.0))

    def draw_many(self, meshes, mats, shift=(0.0, 0.0, 0.0)):
        """mats: (n, 4, 4) world transforms."""
        A = mats[:, :3, :].astype(np.float32).copy()
        A[:, :, 3] += np.asarray(shift, np.float32)
        A = np.ascontiguousarray(A * self.scale, np.float32)  # the C side reads float32
        big = np.abs(mats[:, :3, :3]).sum(2).max() * self.scale
        for o in meshes:
            t0, t1, cut = self._args(o)
            r = float(np.abs(o.vtx[:, :3]).max() * big * 2)

            def go(a, b):
                s = np.empty_like(o.vtx)
                self.lib.draw_instanced(
                    self.canvas.ctypes.data, self.zbuf.ctypes.data, self.w, a, b, o.vtx.ctypes.data, len(o.vtx), o.idx.ctypes.data,
                    len(o.idx) // 3, A.ctypes.data, len(A), s.ctypes.data, t0, t1, self.ox, self.oz, TILT, cut, r)
            self._bands(go)

    # ---- game content -------------------------------------------------------------------------------------------
    def instance_model(self, name):
        if self.inst is None:
            self.inst, raw = {}, read_gfpak(BIN / "archive/field/resident/instance_obj.gfpak")
            tex = {}
            for d in raw:
                if d[:4] == b"BNTX" and b"_alb" in d:
                    tex.update({k: Texture(v) for k, v in decode_bntx(d).items()})
            for d in raw:
                if d[:4] not in (b"BNTX", b"BNSH"):
                    self.inst[Model.GetRootAsModel(d, 0).Bones(0).Name().decode()] = self.parse(d, tex)
        return self.inst.get(name)

    def instances(self, area):
        """{model name: (n, 4, 4) transforms} for an area."""
        out = {}
        for f in sorted((BIN / "field/model" / area).glob("*.gfbmdli")):
            d = f.read_bytes()
            for e in vec(d, u(d, "I", 0), 2):
                for g in vec(d, e, 2):
                    L = out.setdefault(string(d, g, 1).split("/")[-1], [])
                    for w in vec(d, g, 4):
                        v = [np.frombuffer(d, "<f4", 3, fld(d, w, i)) if fld(d, w, i) else np.full(3, float(i == 0)) for i in range(3)]
                        L.append(euler(v[2], v[1], v[0]))
        return {k: np.array(v) for k, v in out.items() if v}

    def area(self, name, skip=lambda bone, mat: False, shift=(0.0, 0.0, 0.0), models=None, ceil=None, open_top=False):
        """ceil cuts geometry and props above a height; open_top also drops downward-facing triangles (cave roofs)."""
        tex = load_textures(BIN / f"archive/field/area/texture/{name}.gfpak")
        for f in sorted((BIN / "field/model" / name).glob("*.gfbmdl")):
            if models is None or models(f.stem):
                ms = self.parse(f.read_bytes(), tex, skip)
                if ceil is not None:
                    for m in ms:
                        t = m.idx.reshape(-1, 3)
                        keep = m.vtx[t, 1].min(1) < ceil
                        if open_top:
                            v = m.vtx[t, :3]
                            g = np.cross(v[:, 1] - v[:, 0], v[:, 2] - v[:, 0])
                            keep &= g[:, 1] >= 0
                            if "cave" in m.name:  # smooth outer shell of the rock: far larger triangles than any floor
                                keep &= np.linalg.norm(g, axis=1) < 6e5
                        m.idx = np.ascontiguousarray(t[keep].reshape(-1))
                self.draw(ms, shift=shift)
        for k, mats in self.instances(name).items():
            mdl = self.instance_model(k)
            if ceil is not None:
                mats = mats[mats[:, 1, 3] < ceil]
            if mdl and not len(mats):
                continue
            if mdl:
                self.draw_many(mdl, mats, shift)
            else:
                self.missing["inst:" + k] = len(mats)
