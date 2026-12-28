const GAMES = ["frlg", "emerald", "hgss", "lgpe", "sword", "sv"];
const GAME_SET = new Set(GAMES);
const MAX_BODY_BYTES = 512 * 1024;
const CODE_MIN_LEN = 6;
const CODE_MAX_LEN = 128;

function getCorsHeaders(request) {
  const origin = request.headers.get("Origin");
  const headers = {
    "Cache-Control": "no-store",
    Vary: "Origin",
  };
  if (!origin) return headers;

  const allowed =
    origin === "https://deadpixel3.github.io" ||
    origin === "https://pokeatlas.emredenen35.workers.dev" ||
    /^https?:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(origin);

  if (allowed) {
    const reqHeaders = request.headers.get("Access-Control-Request-Headers");
    headers["Access-Control-Allow-Origin"] = origin;
    headers["Access-Control-Allow-Methods"] = "GET, PUT, OPTIONS";
    headers["Access-Control-Allow-Headers"] = reqHeaders || "Content-Type, X-Sync-Code, Cache-Control, Pragma";
    headers["Access-Control-Max-Age"] = "86400";
  }
  return headers;
}

function jsonResponse(request, body, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      ...getCorsHeaders(request),
    },
  });
}

async function readBoundedText(request, maxBytes) {
  const cl = Number(request.headers.get("Content-Length") || 0);
  if (cl > maxBytes) {
    return { tooLarge: true, text: "" };
  }
  if (!request.body) {
    return { tooLarge: false, text: "" };
  }
  const reader = request.body.getReader();
  const chunks = [];
  let total = 0;
  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      total += value.byteLength;
      if (total > maxBytes) {
        await reader.cancel();
        return { tooLarge: true, text: "" };
      }
      chunks.push(value);
    }
  } finally {
    reader.releaseLock();
  }
  const out = new Uint8Array(total);
  let offset = 0;
  for (const chunk of chunks) {
    out.set(chunk, offset);
    offset += chunk.byteLength;
  }
  return { tooLarge: false, text: new TextDecoder().decode(out) };
}

async function deriveStorageKey(rawCode) {
  const code = String(rawCode || "").trim();
  if (code.length < CODE_MIN_LEN || code.length > CODE_MAX_LEN) {
    return null;
  }
  const bytes = new TextEncoder().encode(`pokeatlas:sync:v1:${code}`);
  const digest = await crypto.subtle.digest("SHA-256", bytes);
  const hex = Array.from(new Uint8Array(digest))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
  return `save:${hex}`;
}

function cleanStringList(arr, maxItems, maxLen) {
  if (!Array.isArray(arr)) return [];
  const seen = new Set();
  const out = [];
  for (const item of arr) {
    if (typeof item !== "string") continue;
    const s = item.trim();
    if (!s || s.length > maxLen || seen.has(s)) continue;
    seen.add(s);
    out.push(s);
    if (out.length >= maxItems) break;
  }
  return out;
}

function cleanGameMap(obj, maxItems, maxLen) {
  const out = {};
  if (!obj || typeof obj !== "object") return out;
  for (const g of GAMES) {
    if (Array.isArray(obj[g])) {
      const list = cleanStringList(obj[g], maxItems, maxLen);
      if (list.length) out[g] = list;
    }
  }
  return out;
}

function sanitizeData(raw) {
  const src = raw && typeof raw === "object" ? raw : {};
  const guideCur = {};
  if (src.guideCur && typeof src.guideCur === "object") {
    for (const g of GAMES) {
      if (typeof src.guideCur[g] === "string" && src.guideCur[g].length <= 100) {
        guideCur[g] = src.guideCur[g];
      }
    }
  }
  const ver = typeof src.ver === "string" && src.ver.length <= 16 ? src.ver : "BOTH";
  const lastGame = typeof src.lastGame === "string" && GAME_SET.has(src.lastGame) ? src.lastGame : undefined;

  return {
    v: 1,
    caught: cleanGameMap(src.caught, 2000, 100),
    progress: cleanGameMap(src.progress, 10000, 200),
    teams: cleanGameMap(src.teams, 6, 100),
    guideDone: cleanGameMap(src.guideDone, 500, 100),
    guideCur,
    ver,
    ...(lastGame ? { lastGame } : {}),
  };
}

function unionMap(a, b, maxItems) {
  const out = {};
  for (const g of GAMES) {
    const merged = Array.from(new Set([...(a[g] || []), ...(b[g] || [])])).slice(0, maxItems);
    if (merged.length) out[g] = merged;
  }
  return out;
}

function mergeData(existing, incoming) {
  const a = sanitizeData(existing);
  const b = sanitizeData(incoming);
  const teams = {};
  const guideCur = {};
  for (const g of GAMES) {
    const ta = a.teams[g] || [];
    const tb = b.teams[g] || [];
    if (tb.length) teams[g] = tb.slice(0, 6);
    else if (ta.length) teams[g] = ta.slice(0, 6);

    if (a.guideCur[g]) guideCur[g] = a.guideCur[g];
    else if (b.guideCur[g]) guideCur[g] = b.guideCur[g];
  }
  return {
    v: 1,
    caught: unionMap(a.caught, b.caught, 2000),
    progress: unionMap(a.progress, b.progress, 10000),
    teams,
    guideDone: unionMap(a.guideDone, b.guideDone, 500),
    guideCur,
    ver: a.ver && a.ver !== "BOTH" ? a.ver : b.ver || "BOTH",
    ...(a.lastGame || b.lastGame ? { lastGame: a.lastGame || b.lastGame } : {}),
  };
}

function applyOps(baseData, incomingData, ops, changedFields) {
  const merged = sanitizeData(baseData);
  const inc = sanitizeData(incomingData);

  if (Array.isArray(ops)) {
    for (const op of ops.slice(0, 2000)) {
      if (!op || typeof op !== "object") continue;
      const { kind, game, id, on } = op;
      if (!GAME_SET.has(game) || typeof id !== "string" || !id || id.length > 200) continue;
      if (kind !== "caught" && kind !== "progress" && kind !== "guideDone") continue;
      const set = new Set(merged[kind][game] || []);
      if (on) set.add(id);
      else set.delete(id);
      if (set.size) merged[kind][game] = [...set];
      else delete merged[kind][game];
    }
  }

  const fields = new Set(Array.isArray(changedFields) ? changedFields : []);
  for (const g of GAMES) {
    if (fields.has(`teams:${g}`) || fields.has("teams")) {
      if (inc.teams[g]) merged.teams[g] = inc.teams[g];
      else if (fields.has(`teams:${g}`)) delete merged.teams[g];
    }
    if (fields.has(`guideCur:${g}`) || fields.has("guideCur")) {
      if (inc.guideCur[g]) merged.guideCur[g] = inc.guideCur[g];
    }
  }
  if (fields.has("ver") && inc.ver) {
    merged.ver = inc.ver;
  }
  if (fields.has("lastGame") && inc.lastGame) {
    merged.lastGame = inc.lastGame;
  }

  return sanitizeData(merged);
}

async function handleApi(request, env, url) {
  if (request.method === "OPTIONS") {
    return new Response(null, { status: 204, headers: getCorsHeaders(request) });
  }

  if (url.pathname === "/api/health" && request.method === "GET") {
    return jsonResponse(request, { ok: true, service: "pokeatlas" });
  }

  if (url.pathname === "/api/sync") {
    const key = await deriveStorageKey(request.headers.get("X-Sync-Code"));
    if (!key) {
      return jsonResponse(
        request,
        { error: `Sync code must be between ${CODE_MIN_LEN} and ${CODE_MAX_LEN} characters.` },
        400
      );
    }

    if (request.method === "GET") {
      const record = await env.SYNC_KV.get(key, "json");
      if (!record) {
        return jsonResponse(request, { exists: false, rev: 0, updatedAt: 0, data: null });
      }
      return jsonResponse(request, {
        exists: true,
        rev: Number(record.rev) || 1,
        updatedAt: Number(record.updatedAt) || 0,
        data: sanitizeData(record.data),
      });
    }

    if (request.method === "PUT") {
      const { tooLarge, text } = await readBoundedText(request, MAX_BODY_BYTES);
      if (tooLarge) {
        return jsonResponse(request, { error: "Payload too large." }, 413);
      }

      let body;
      try {
        body = JSON.parse(text || "{}");
      } catch (_) {
        return jsonResponse(request, { error: "Invalid JSON body." }, 400);
      }

      if (!body || typeof body !== "object" || !body.data || typeof body.data !== "object") {
        return jsonResponse(request, { error: "Missing data payload." }, 400);
      }

      const mode = body.mode === "merge" || body.mode === "replace" ? body.mode : "auto";
      const baseRev = typeof body.baseRev === "number" ? body.baseRev : null;
      const incoming = sanitizeData(body.data);
      const existing = await env.SYNC_KV.get(key, "json");

      let nextData = incoming;
      let merged = false;

      if (existing && existing.data) {
        const existingRev = Number(existing.rev) || 1;
        if (mode === "merge") {
          nextData = mergeData(existing.data, incoming);
          merged = true;
        } else if (mode === "auto" && baseRev !== null && existingRev > baseRev) {
          const hasDelta =
            (Array.isArray(body.ops) && body.ops.length > 0) ||
            (Array.isArray(body.changedFields) && body.changedFields.length > 0);
          if (hasDelta) {
            nextData = applyOps(existing.data, incoming, body.ops, body.changedFields);
            merged = true;
          } else {
            return jsonResponse(
              request,
              {
                conflict: true,
                rev: existingRev,
                updatedAt: Number(existing.updatedAt) || 0,
                data: sanitizeData(existing.data),
              },
              409
            );
          }
        }
      }

      const nextRev = (existing ? Number(existing.rev) || 1 : 0) + 1;
      const updatedAt = Date.now();
      const record = { rev: nextRev, updatedAt, data: nextData };

      await env.SYNC_KV.put(key, JSON.stringify(record));
      console.log(JSON.stringify({ message: "sync_saved", rev: nextRev, merged, mode }));

      return jsonResponse(request, {
        ok: true,
        rev: nextRev,
        updatedAt,
        merged,
        data: nextData,
      });
    }

    return jsonResponse(request, { error: "Method not allowed." }, 405);
  }

  return jsonResponse(request, { error: "Not found." }, 404);
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    try {
      if (url.pathname.startsWith("/api/")) {
        return await handleApi(request, env, url);
      }
      return env.ASSETS.fetch(request);
    } catch (err) {
      console.error(
        JSON.stringify({
          message: "unhandled_worker_error",
          path: url.pathname,
          method: request.method,
          error: err instanceof Error ? err.message : String(err),
        })
      );
      return jsonResponse(request, { error: "Internal server error." }, 500);
    }
  },
};
