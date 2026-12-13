#include <stddef.h>
#include <stdint.h>
#include <math.h>
#include <float.h>

static inline int wrap_coord(int c, int size, int repeat, int flip) {
    if (!repeat) {
        if (c < 0) return 0;
        if (c >= size) return size - 1;
        return c;
    }
    if (flip) {
        int period = size * 2;
        int m = c % period;
        if (m < 0) m += period;
        if (m >= size) m = period - 1 - m;
        return m;
    } else {
        int m = c % size;
        if (m < 0) m += size;
        return m;
    }
}

static inline float edge_fn(float ax, float ay, float bx, float by, float cx, float cy) {
    return (cx - ax) * (by - ay) - (cy - ay) * (bx - ax);
}

/*
 * tris: float[n_tris * 24]
 *   each tri = 3 verts * 8 floats: (x, y, z, u, v, r, g, b)
 * tex: uint8_t[th * tw * 4] RGBA
 * canvas: uint8_t[ch * cw * 4] RGBA
 * zbuf: float[ch * cw] (initialized to -1e9f)
 */
void rasterize_triangles(
    uint8_t *canvas,
    float *zbuf,
    int cw,
    int ch,
    const float *tris,
    int n_tris,
    const uint8_t *tex,
    int tw,
    int th,
    int repeat_s,
    int repeat_t,
    int flip_s,
    int flip_t,
    float mat_alpha,
    float ox,
    float oy,
    float tilt,
    int pass_mode, /* 0 = opaque only, 1 = translucent blend */
    float z_bias
) {
    const int has_tex = (tex != NULL && tw > 0 && th > 0);
    const float alpha_scale = mat_alpha;

    for (int t = 0; t < n_tris; t++) {
        const float *v = tris + t * 24;
        float x0 = v[0],  y0 = v[1],  z0 = v[2],  u0 = v[3],  w0 = v[4],  r0 = v[5],  g0 = v[6],  b0 = v[7];
        float x1 = v[8],  y1 = v[9],  z1 = v[10], u1 = v[11], w1 = v[12], r1 = v[13], g1 = v[14], b1 = v[15];
        float x2 = v[16], y2 = v[17], z2 = v[18], u2 = v[19], w2 = v[20], r2 = v[21], g2 = v[22], b2 = v[23];

        /* Oblique orthographic projection */
        float sx0 = x0 + ox, sy0 = z0 - tilt * y0 + oy, d0 = y0 + tilt * z0 + z_bias;
        float sx1 = x1 + ox, sy1 = z1 - tilt * y1 + oy, d1 = y1 + tilt * z1 + z_bias;
        float sx2 = x2 + ox, sy2 = z2 - tilt * y2 + oy, d2 = y2 + tilt * z2 + z_bias;

        float area = edge_fn(sx0, sy0, sx1, sy1, sx2, sy2);
        if (fabsf(area) < 1e-4f) continue;

        /* Ensure consistent winding so we render double-sided safely */
        if (area < 0.0f) {
            float tmp;
            tmp = sx1; sx1 = sx2; sx2 = tmp;
            tmp = sy1; sy1 = sy2; sy2 = tmp;
            tmp = d1;  d1  = d2;  d2  = tmp;
            tmp = u1;  u1  = u2;  u2  = tmp;
            tmp = w1;  w1  = w2;  w2  = tmp;
            tmp = r1;  r1  = r2;  r2  = tmp;
            tmp = g1;  g1  = g2;  g2  = tmp;
            tmp = b1;  b1  = b2;  b2  = tmp;
            area = -area;
        }
        float inv_area = 1.0f / area;

        int min_x = (int)floorf(fminf(sx0, fminf(sx1, sx2)));
        int max_x = (int)ceilf(fmaxf(sx0, fmaxf(sx1, sx2)));
        int min_y = (int)floorf(fminf(sy0, fminf(sy1, sy2)));
        int max_y = (int)ceilf(fmaxf(sy0, fmaxf(sy1, sy2)));

        if (max_x < 0 || min_x >= cw || max_y < 0 || min_y >= ch) continue;
        if (min_x < 0) min_x = 0;
        if (max_x >= cw) max_x = cw - 1;
        if (min_y < 0) min_y = 0;
        if (max_y >= ch) max_y = ch - 1;

        for (int py = min_y; py <= max_y; py++) {
            float fy = py + 0.5f;
            int row_off = py * cw;
            for (int px = min_x; px <= max_x; px++) {
                float fx = px + 0.5f;
                float e0 = edge_fn(sx1, sy1, sx2, sy2, fx, fy);
                float e1 = edge_fn(sx2, sy2, sx0, sy0, fx, fy);
                float e2 = edge_fn(sx0, sy0, sx1, sy1, fx, fy);
                if (e0 < -1e-4f || e1 < -1e-4f || e2 < -1e-4f) continue;

                float l0 = e0 * inv_area;
                float l1 = e1 * inv_area;
                float l2 = e2 * inv_area;

                float depth = l0 * d0 + l1 * d1 + l2 * d2;
                int pidx = row_off + px;
                if (pass_mode == 0) {
                    if (depth < zbuf[pidx]) continue;
                } else {
                    if (depth < zbuf[pidx] - 0.5f) continue;
                }

                float tr = 255.0f, tg = 255.0f, tb = 255.0f, ta = 255.0f;
                if (has_tex) {
                    float u = l0 * u0 + l1 * u1 + l2 * u2;
                    float tv = l0 * w0 + l1 * w1 + l2 * w2;
                    int iu = wrap_coord((int)floorf(u), tw, repeat_s, flip_s);
                    int iv = wrap_coord((int)floorf(tv), th, repeat_t, flip_t);
                    const uint8_t *tp = tex + (iv * tw + iu) * 4;
                    tr = (float)tp[0];
                    tg = (float)tp[1];
                    tb = (float)tp[2];
                    ta = (float)tp[3];
                }

                float a = ta * alpha_scale;
                if (a < 8.0f) continue;

                float vr = l0 * r0 + l1 * r1 + l2 * r2;
                float vg = l0 * g0 + l1 * g1 + l2 * g2;
                float vb = l0 * b0 + l1 * b1 + l2 * b2;

                int cr = (int)(tr * vr + 0.5f);
                int cg = (int)(tg * vg + 0.5f);
                int cb = (int)(tb * vb + 0.5f);
                if (cr > 255) cr = 255;
                if (cg > 255) cg = 255;
                if (cb > 255) cb = 255;

                uint8_t *dst = canvas + pidx * 4;
                if (pass_mode == 0) {
                    if (a < 240.0f) continue;
                    dst[0] = (uint8_t)cr;
                    dst[1] = (uint8_t)cg;
                    dst[2] = (uint8_t)cb;
                    dst[3] = 255;
                    zbuf[pidx] = depth;
                } else {
                    if (a >= 240.0f && alpha_scale >= 0.99f) continue;
                    float fa = a / 255.0f;
                    if (dst[3] == 0) {
                        dst[0] = (uint8_t)cr;
                        dst[1] = (uint8_t)cg;
                        dst[2] = (uint8_t)cb;
                        dst[3] = (uint8_t)(a > 255.0f ? 255 : a);
                    } else {
                        float ia = 1.0f - fa;
                        dst[0] = (uint8_t)(cr * fa + dst[0] * ia + 0.5f);
                        dst[1] = (uint8_t)(cg * fa + dst[1] * ia + 0.5f);
                        dst[2] = (uint8_t)(cb * fa + dst[2] * ia + 0.5f);
                        dst[3] = 255;
                    }
                }
            }
        }
    }
}
