/* Oblique orthographic rasterizer for Pokemon Sword fields: two blended texture layers, mipmaps, banded threads. */
#include <math.h>
#include <stdint.h>

typedef struct { const uint8_t *px; int w, h, levels; } Tex; /* RGBA mip chain stored back to back */

static inline int wrapi(int c, int n) { c %= n; return c < 0 ? c + n : c; }

static const uint8_t *level(const Tex *t, int l, int *w, int *h) {
    const uint8_t *p = t->px;
    *w = t->w; *h = t->h;
    for (int i = 0; i < l; i++) {
        p += (long)*w * *h * 4;
        *w = *w > 1 ? *w / 2 : 1;
        *h = *h > 1 ? *h / 2 : 1;
    }
    return p;
}

static inline void bilinear(const uint8_t *p, int w, int h, float u, float v, float *o) {
    float x = u * w - 0.5f, y = v * h - 0.5f, fx = floorf(x), fy = floorf(y), a = x - fx, b = y - fy;
    int x0 = wrapi((int)fx, w), y0 = wrapi((int)fy, h), x1 = x0 + 1 == w ? 0 : x0 + 1, y1 = y0 + 1 == h ? 0 : y0 + 1;
    const uint8_t *p00 = p + (y0 * w + x0) * 4, *p10 = p + (y0 * w + x1) * 4, *p01 = p + (y1 * w + x0) * 4, *p11 = p + (y1 * w + x1) * 4;
    for (int i = 0; i < 4; i++) o[i] = (p00[i] * (1 - a) + p10[i] * a) * (1 - b) + (p01[i] * (1 - a) + p11[i] * a) * b;
}

static int lod(const Tex *t, float uvarea, float scrarea) {
    float texels = fabsf(uvarea) * t->w * t->h;
    int l = texels > scrarea && scrarea > 0 ? (int)(0.5f * log2f(texels / scrarea) + 0.5f) : 0;
    return l >= t->levels ? t->levels - 1 : l;
}

/* vtx: 11 floats per vertex: x y z (pixels) | u0 v0 | u1 v1 | shade r g b | blend weight. y0..y1 is the band to draw. */
void draw(uint8_t *canvas, float *zbuf, int cw, int y0, int y1, const float *vtx, const uint32_t *idx, int ntris,
          const Tex *t0, const Tex *t1, float ox, float oy, float tilt, float cutoff, float alpha, float zbias) {
    for (int t = 0; t < ntris; t++) {
        const float *a = vtx + idx[t * 3] * 11, *b = vtx + idx[t * 3 + 1] * 11, *c = vtx + idx[t * 3 + 2] * 11;
        float ax = a[0] + ox, ay = a[2] - tilt * a[1] + oy, bx = b[0] + ox, by = b[2] - tilt * b[1] + oy, cx = c[0] + ox, cy = c[2] - tilt * c[1] + oy;
        float area = (bx - ax) * (cy - ay) - (by - ay) * (cx - ax);
        if (fabsf(area) < 1e-5f) continue;
        int mnx = (int)floorf(fminf(ax, fminf(bx, cx))), mxx = (int)ceilf(fmaxf(ax, fmaxf(bx, cx)));
        int mny = (int)floorf(fminf(ay, fminf(by, cy))), mxy = (int)ceilf(fmaxf(ay, fmaxf(by, cy)));
        if (mnx < 0) mnx = 0;
        if (mxx >= cw) mxx = cw - 1;
        if (mny < y0) mny = y0;
        if (mxy >= y1) mxy = y1 - 1;
        if (mnx > mxx || mny > mxy) continue;
        float inv = 1.0f / area;
        float da = a[1] + tilt * a[2] + zbias, db = b[1] + tilt * b[2] + zbias, dc = c[1] + tilt * c[2] + zbias;
        const uint8_t *p0 = 0, *p1 = 0;
        int w0 = 0, h0 = 0, w1 = 0, h1 = 0;
        if (t0->px) p0 = level(t0, lod(t0, (b[3] - a[3]) * (c[4] - a[4]) - (b[4] - a[4]) * (c[3] - a[3]), fabsf(area)), &w0, &h0);
        if (t1->px) p1 = level(t1, lod(t1, (b[5] - a[5]) * (c[6] - a[6]) - (b[6] - a[6]) * (c[5] - a[5]), fabsf(area)), &w1, &h1);
        for (int y = mny; y <= mxy; y++) {
            float fy = y + 0.5f;
            for (int x = mnx; x <= mxx; x++) {
                float fx = x + 0.5f;
                float lb = ((fx - ax) * (cy - ay) - (fy - ay) * (cx - ax)) * inv;
                float lc = ((bx - ax) * (fy - ay) - (by - ay) * (fx - ax)) * inv;
                float la = 1.0f - lb - lc;
                if (la < -1e-5f || lb < -1e-5f || lc < -1e-5f) continue;
                long i = (long)y * cw + x;
                float d = la * da + lb * db + lc * dc;
                if (d < zbuf[i]) continue;
                float s[4] = {255, 255, 255, 255};
                if (p0) bilinear(p0, w0, h0, la * a[3] + lb * b[3] + lc * c[3], la * a[4] + lb * b[4] + lc * c[4], s);
                if (s[3] < cutoff) continue;
                if (p1) {
                    float q[4], k = la * a[10] + lb * b[10] + lc * c[10];
                    if (k > 0.002f) {
                        bilinear(p1, w1, h1, la * a[5] + lb * b[5] + lc * c[5], la * a[6] + lb * b[6] + lc * c[6], q);
                        if (k > 1) k = 1;
                        for (int j = 0; j < 3; j++) s[j] += (q[j] - s[j]) * k;
                    }
                }
                uint8_t *o = canvas + i * 4;
                for (int j = 0; j < 3; j++) {
                    float v = s[j] * (la * a[7 + j] + lb * b[7 + j] + lc * c[7 + j]);
                    if (alpha < 1 && o[3]) v = v * alpha + o[j] * (1 - alpha);
                    o[j] = v > 255 ? 255 : v < 0 ? 0 : (uint8_t)(v + 0.5f);
                }
                o[3] = 255;
                zbuf[i] = d;
            }
        }
    }
}

/* Draw one mesh n times; mats is n * 12 (row major 3x4, world space already in pixels). */
void draw_instanced(uint8_t *canvas, float *zbuf, int cw, int y0, int y1, const float *vtx, int nverts, const uint32_t *idx, int ntris,
                    const float *mats, int n, float *scratch, const Tex *t0, const Tex *t1, float ox, float oy, float tilt, float cutoff,
                    float radius) {
    for (int k = 0; k < n; k++) {
        const float *m = mats + k * 12;
        float sy = m[11] - tilt * m[7] + oy;
        if (sy + radius < y0 || sy - radius > y1) continue;
        for (int i = 0; i < nverts; i++) {
            const float *v = vtx + i * 11;
            float *o = scratch + i * 11;
            for (int r = 0; r < 3; r++) o[r] = m[r * 4] * v[0] + m[r * 4 + 1] * v[1] + m[r * 4 + 2] * v[2] + m[r * 4 + 3];
            for (int j = 3; j < 11; j++) o[j] = v[j];
        }
        draw(canvas, zbuf, cw, y0, y1, scratch, idx, ntris, t0, t1, ox, oy, tilt, cutoff, 1.0f, 0.0f);
    }
}
