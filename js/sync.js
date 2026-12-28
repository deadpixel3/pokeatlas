/* Cloud Sync via Cloudflare Workers + KV (passphrase / sync code) */
(() => {
  "use strict";
  const PX = window.PX;
  const { $, esc } = PX;

  const SYNC_CODE_KEY = "pokeatlas_sync_code";
  const SYNC_REV_KEY = "pokeatlas_sync_rev";
  const SYNC_AT_KEY = "pokeatlas_sync_at";
  const TEAMS_KEY = "pokeatlas_teams_v1";
  const CLOUD_ORIGIN = "https://pokeatlas.emredenen35.workers.dev";
  const MIN_CODE_LEN = 6;
  const PUSH_DEBOUNCE_MS = 700;
  const FOCUS_PULL_MIN_MS = 10000;
  const POLL_INTERVAL_MS = 45000;

  const WORDS_A = [
    "pikachu", "eevee", "mudkip", "torchic", "treecko", "bulba", "char", "squirtle",
    "gengar", "snorlax", "lapras", "lugia", "hooh", "rayquaza", "mew", "latias",
    "cyndaquil", "totodile", "chikorita", "grookey", "scorbunny", "sobble", "fuecoco", "sprigatito",
  ];
  const WORDS_B = [
    "kanto", "johto", "hoenn", "galar", "paldea", "sevii", "indigo", "amber",
    "coral", "jade", "cobalt", "crimson", "silver", "gold", "crystal", "emerald",
    "ruby", "sapphire", "pearl", "scarlet", "violet", "berry", "badge", "safari",
  ];

  function apiEndpoint() {
    if (location.hostname === "deadpixel3.github.io") {
      return `${CLOUD_ORIGIN}/api/sync`;
    }
    return "/api/sync";
  }

  function gameIds() {
    return Object.keys(PX.GAMES || { frlg: 1, emerald: 1, hgss: 1, lgpe: 1, sword: 1, sv: 1 });
  }

  function readCode() {
    try {
      return (localStorage.getItem(SYNC_CODE_KEY) || "").trim();
    } catch (_) {
      return "";
    }
  }
  function saveCode(code) {
    try {
      if (code) localStorage.setItem(SYNC_CODE_KEY, code);
      else localStorage.removeItem(SYNC_CODE_KEY);
    } catch (_) {}
  }
  function readRev() {
    try {
      const n = Number(localStorage.getItem(SYNC_REV_KEY) || "0");
      return Number.isFinite(n) && n > 0 ? n : 0;
    } catch (_) {
      return 0;
    }
  }
  function saveRev(rev) {
    try {
      if (rev > 0) localStorage.setItem(SYNC_REV_KEY, String(rev));
      else localStorage.removeItem(SYNC_REV_KEY);
    } catch (_) {}
  }
  function readSyncedAt() {
    try {
      const n = Number(localStorage.getItem(SYNC_AT_KEY) || "0");
      return Number.isFinite(n) && n > 0 ? n : 0;
    } catch (_) {
      return 0;
    }
  }
  function saveSyncedAt(ts) {
    try {
      if (ts > 0) localStorage.setItem(SYNC_AT_KEY, String(ts));
      else localStorage.removeItem(SYNC_AT_KEY);
    } catch (_) {}
  }

  function generateCode() {
    const buf = new Uint32Array(3);
    crypto.getRandomValues(buf);
    const a = WORDS_A[buf[0] % WORDS_A.length];
    const b = WORDS_B[buf[1] % WORDS_B.length];
    const n = String((buf[2] % 9000) + 1000);
    return `${a}-${b}-${n}`;
  }

  function collectLocalData() {
    const games = gameIds();
    const caught = {};
    const progress = {};
    const teams = {};
    const guideDone = {};
    const guideCur = {};

    let rawTeams = {};
    try {
      rawTeams = JSON.parse(localStorage.getItem(TEAMS_KEY) || "{}") || {};
    } catch (_) {}

    for (const g of games) {
      const c = PX.state.caught && PX.state.caught[g] ? [...PX.state.caught[g]] : [];
      if (c.length) caught[g] = c;

      const p = PX.state.progress && PX.state.progress[g] ? [...PX.state.progress[g]] : [];
      if (p.length) progress[g] = p;

      if (Array.isArray(rawTeams[g]) && rawTeams[g].length) {
        teams[g] = rawTeams[g].slice(0, 6);
      }

      try {
        const gd = JSON.parse(localStorage.getItem(`pokeatlas_guide:${g}`) || "[]");
        if (Array.isArray(gd) && gd.length) guideDone[g] = gd;
      } catch (_) {}

      try {
        const gc = localStorage.getItem(`pokeatlas_guide_cur:${g}`);
        if (gc) guideCur[g] = gc;
      } catch (_) {}
    }

    let lastGame = PX.state.game || "";
    try {
      lastGame = localStorage.getItem("pokeatlas_last_game") || lastGame;
    } catch (_) {}

    return {
      v: 1,
      caught,
      progress,
      teams,
      guideDone,
      guideCur,
      ver: PX.state.ver || "BOTH",
      ...(lastGame && PX.GAMES[lastGame] ? { lastGame } : {}),
    };
  }

  function countDataStats(data) {
    let caught = 0;
    let found = 0;
    let teams = 0;
    let chapters = 0;
    for (const g of gameIds()) {
      caught += (data.caught && Array.isArray(data.caught[g]) ? data.caught[g].length : 0);
      found += (data.progress && Array.isArray(data.progress[g]) ? data.progress[g].length : 0);
      if (data.teams && Array.isArray(data.teams[g]) && data.teams[g].length) teams++;
      chapters += (data.guideDone && Array.isArray(data.guideDone[g]) ? data.guideDone[g].length : 0);
    }
    return { caught, found, teams, chapters, total: caught + found + teams + chapters };
  }

  function formatRelativeTime(ts) {
    if (!ts) return "Never";
    const diffSec = Math.max(0, Math.floor((Date.now() - ts) / 1000));
    if (diffSec < 10) return "Just now";
    if (diffSec < 60) return `${diffSec}s ago`;
    const diffMin = Math.floor(diffSec / 60);
    if (diffMin < 60) return `${diffMin}m ago`;
    const diffHr = Math.floor(diffMin / 60);
    if (diffHr < 24) return `${diffHr}h ago`;
    return new Date(ts).toLocaleDateString();
  }

  const S = (PX.sync = {
    status: "off", // off | syncing | synced | dirty | error
    error: "",
    applyingRemote: false,
    _ops: [],
    _fields: new Set(),
    _replacePending: false,
    _timer: null,
    _inFlight: null,
    _lastPullAt: 0,
    _showCode: false,
  });

  function applyRemoteData(raw) {
    if (!raw || typeof raw !== "object") return;
    S.applyingRemote = true;
    try {
      const games = gameIds();
      for (const g of games) {
        const progArr = raw.progress && Array.isArray(raw.progress[g]) ? raw.progress[g] : [];
        PX.state.progress[g] = new Set(progArr);

        const caughtArr = raw.caught && Array.isArray(raw.caught[g]) ? raw.caught[g] : [];
        PX.state.caught[g] = new Set(caughtArr.map(PX.norm).filter(Boolean));

        const doneArr = raw.guideDone && Array.isArray(raw.guideDone[g]) ? raw.guideDone[g] : [];
        try {
          if (doneArr.length) localStorage.setItem(`pokeatlas_guide:${g}`, JSON.stringify(doneArr));
          else localStorage.removeItem(`pokeatlas_guide:${g}`);
        } catch (_) {}

        const cur = raw.guideCur && typeof raw.guideCur[g] === "string" ? raw.guideCur[g] : "";
        try {
          if (cur) localStorage.setItem(`pokeatlas_guide_cur:${g}`, cur);
        } catch (_) {}
      }

      const teamsObj = {};
      if (raw.teams && typeof raw.teams === "object") {
        for (const g of games) {
          if (Array.isArray(raw.teams[g]) && raw.teams[g].length) {
            teamsObj[g] = raw.teams[g].slice(0, 6);
          }
        }
      }
      try {
        localStorage.setItem(TEAMS_KEY, JSON.stringify(teamsObj));
      } catch (_) {}

      if (typeof raw.ver === "string" && raw.ver) {
        PX.state.ver = raw.ver;
      }

      PX.saveProgress(true);
      PX.saveCaught(true);
      PX.savePrefs(true);
    } finally {
      S.applyingRemote = false;
    }

    document.dispatchEvent(new CustomEvent("px:progress", { detail: { all: true } }));
    document.dispatchEvent(new CustomEvent("px:caught", { detail: { all: true } }));
    document.dispatchEvent(new CustomEvent("px:sync", { detail: { data: raw } }));
  }

  function hasPendingChanges() {
    return S._ops.length > 0 || S._fields.size > 0 || S._replacePending;
  }

  function updateUI() {
    const btn = $("btn-sync");
    if (btn) {
      const code = readCode();
      const st = !code ? "off" : S.status;
      btn.dataset.syncState = st;
      const lbl = btn.querySelector(".sync-btn-label");
      if (lbl) {
        lbl.textContent =
          st === "syncing" ? "Syncing" :
          st === "synced" ? "Synced" :
          st === "dirty" ? "Saving" :
          st === "error" ? "Sync err" : "Sync";
      }
      const titleMap = {
        off: "Set up cloud sync across devices",
        syncing: "Syncing with cloud…",
        synced: `Cloud synced (${formatRelativeTime(readSyncedAt())})`,
        dirty: "Pending cloud sync…",
        error: `Cloud sync error: ${S.error || "offline"}`,
      };
      btn.title = titleMap[st] || "Cloud Sync";
    }

    const modal = $("sync-modal");
    if (modal && !modal.classList.contains("hidden")) {
      renderModal();
    }
  }

  async function apiRequest(method, code, payload, { keepalive = false } = {}) {
    const opts = {
      method,
      headers: {
        "X-Sync-Code": code,
      },
    };
    if (keepalive) opts.keepalive = true;
    if (payload !== undefined) {
      opts.headers["Content-Type"] = "application/json";
      opts.body = JSON.stringify(payload);
    }
    const url = method === "GET" ? `${apiEndpoint()}?_=${Date.now()}` : apiEndpoint();
    const res = await fetch(url, opts);
    let json = null;
    try {
      json = await res.json();
    } catch (_) {}
    return { ok: res.ok, status: res.status, json };
  }

  S.isConnected = () => !!readCode();

  S.recordOp = (kind, game, id, on) => {
    if (S.applyingRemote || !readCode() || !game || !id) return;
    S._ops.push({ kind, game, id, on: !!on });
    schedulePush();
  };

  S.markField = (field) => {
    if (S.applyingRemote || !readCode() || !field) return;
    S._fields.add(field);
    schedulePush();
  };

  S.scheduleReplace = () => {
    if (S.applyingRemote || !readCode()) return;
    S._replacePending = true;
    schedulePush();
  };

  function schedulePush() {
    if (!readCode()) return;
    if (S.status !== "syncing") S.status = "dirty";
    updateUI();
    clearTimeout(S._timer);
    S._timer = setTimeout(() => {
      S.flush();
    }, PUSH_DEBOUNCE_MS);
  }

  S.flush = async ({ keepalive = false, mode = null, silent = true } = {}) => {
    const code = readCode();
    if (!code) return false;
    clearTimeout(S._timer);
    S._timer = null;

    if (S._inFlight && !keepalive) {
      await S._inFlight;
      if (!hasPendingChanges() && !mode) return true;
    }

    const sentOpsCount = S._ops.length;
    const opsSnapshot = S._ops.slice(0, sentOpsCount);
    const fieldsSnapshot = [...S._fields];
    const replaceSnapshot = S._replacePending;
    const effectiveMode = mode || (replaceSnapshot ? "replace" : "auto");
    const baseRev = readRev();

    const body = {
      data: collectLocalData(),
      mode: effectiveMode,
      ...(baseRev > 0 ? { baseRev } : {}),
      ...(opsSnapshot.length ? { ops: opsSnapshot } : {}),
      ...(fieldsSnapshot.length ? { changedFields: fieldsSnapshot } : {}),
    };

    S.status = "syncing";
    S.error = "";
    updateUI();

    const run = (async () => {
      try {
        let res = await apiRequest("PUT", code, body, { keepalive });
        if (res.status === 409 && effectiveMode === "auto") {
          res = await apiRequest("PUT", code, { data: body.data, mode: "merge" }, { keepalive });
        }
        if (!res.ok || !res.json) {
          throw new Error((res.json && res.json.error) || `HTTP ${res.status}`);
        }
        S._ops.splice(0, sentOpsCount);
        for (const f of fieldsSnapshot) S._fields.delete(f);
        if (replaceSnapshot) S._replacePending = false;

        saveRev(Number(res.json.rev) || baseRev + 1);
        saveSyncedAt(Number(res.json.updatedAt) || Date.now());
        S._lastPullAt = Date.now();

        if (res.json.merged && res.json.data && !hasPendingChanges()) {
          applyRemoteData(res.json.data);
        }

        S.status = hasPendingChanges() ? "dirty" : "synced";
        S.error = "";
        updateUI();

        if (hasPendingChanges() && !keepalive) {
          schedulePush();
        }
        return true;
      } catch (err) {
        S.status = "error";
        S.error = err instanceof Error ? err.message : "Network error";
        updateUI();
        if (!silent) PX.toast(`Sync failed: ${S.error}`);
        return false;
      }
    })();

    if (!keepalive) {
      S._inFlight = run;
      try {
        return await run;
      } finally {
        if (S._inFlight === run) S._inFlight = null;
      }
    }
    return run;
  };

  S.pull = async ({ silent = true, forceApply = false } = {}) => {
    const code = readCode();
    if (!code) return false;
    if (S._inFlight) return S._inFlight;

    if (!forceApply && hasPendingChanges()) {
      return S.flush({ silent });
    }

    S.status = "syncing";
    S.error = "";
    updateUI();

    const run = (async () => {
      try {
        const res = await apiRequest("GET", code);
        if (!res.ok || !res.json) {
          throw new Error((res.json && res.json.error) || `HTTP ${res.status}`);
        }
        S._lastPullAt = Date.now();

        if (!res.json.exists) {
          const local = collectLocalData();
          if (countDataStats(local).total > 0) {
            S._inFlight = null;
            return await S.flush({ mode: "replace", silent });
          }
          saveSyncedAt(Date.now());
          S.status = "synced";
          updateUI();
          return true;
        }

        const remoteRev = Number(res.json.rev) || 1;
        const localRev = readRev();
        const shouldApply = forceApply || remoteRev > localRev || localRev === 0;

        if (shouldApply && res.json.data) {
          S._ops = [];
          S._fields.clear();
          S._replacePending = false;
          applyRemoteData(res.json.data);
        }

        saveRev(remoteRev);
        saveSyncedAt(Number(res.json.updatedAt) || Date.now());
        S.status = "synced";
        S.error = "";
        updateUI();
        if (!silent) {
          const stats = countDataStats(collectLocalData());
          PX.toast(`Synced (${stats.caught} caught, ${stats.found} found)`);
        }
        return true;
      } catch (err) {
        S.status = "error";
        S.error = err instanceof Error ? err.message : "Network error";
        updateUI();
        if (!silent) PX.toast(`Sync failed: ${S.error}`);
        return false;
      }
    })();

    S._inFlight = run;
    try {
      return await run;
    } finally {
      if (S._inFlight === run) S._inFlight = null;
    }
  };

  S.connect = async (rawCode) => {
    const code = String(rawCode || "").trim();
    if (code.length < MIN_CODE_LEN) {
      S.error = `Use at least ${MIN_CODE_LEN} characters.`;
      updateUI();
      return false;
    }

    S.status = "syncing";
    S.error = "";
    updateUI();

    try {
      const check = await apiRequest("GET", code);
      if (!check.ok || !check.json) {
        throw new Error((check.json && check.json.error) || `HTTP ${check.status}`);
      }

      saveCode(code);
      S._ops = [];
      S._fields.clear();
      S._replacePending = false;

      const local = collectLocalData();
      const localStats = countDataStats(local);

      if (!check.json.exists) {
        // First device using this sync code: upload current save
        const put = await apiRequest("PUT", code, { data: local, mode: "replace" });
        if (!put.ok || !put.json) {
          throw new Error((put.json && put.json.error) || `HTTP ${put.status}`);
        }
        saveRev(Number(put.json.rev) || 1);
        saveSyncedAt(Number(put.json.updatedAt) || Date.now());
        S._lastPullAt = Date.now();
        S.status = "synced";
        updateUI();
        PX.toast("Cloud save created and synced");
        return true;
      }

      const remoteData = check.json.data;
      if (localStats.total === 0) {
        // Fresh device: pull cloud save directly
        applyRemoteData(remoteData);
        saveRev(Number(check.json.rev) || 1);
        saveSyncedAt(Number(check.json.updatedAt) || Date.now());
        S._lastPullAt = Date.now();
        S.status = "synced";
        updateUI();
        const stats = countDataStats(remoteData);
        PX.toast(`Loaded cloud save (${stats.caught} caught, ${stats.found} found)`);
        return true;
      }

      // Both local and cloud have progress: merge so neither device loses catches!
      const merged = await apiRequest("PUT", code, { data: local, mode: "merge" });
      if (!merged.ok || !merged.json) {
        throw new Error((merged.json && merged.json.error) || `HTTP ${merged.status}`);
      }
      if (merged.json.data) applyRemoteData(merged.json.data);
      saveRev(Number(merged.json.rev) || 1);
      saveSyncedAt(Number(merged.json.updatedAt) || Date.now());
      S._lastPullAt = Date.now();
      S.status = "synced";
      updateUI();
      const stats = countDataStats(merged.json.data || local);
      PX.toast(`Merged local & cloud (${stats.caught} caught, ${stats.found} found)`);
      return true;
    } catch (err) {
      S.status = readCode() ? "error" : "off";
      S.error = err instanceof Error ? err.message : "Could not connect";
      updateUI();
      return false;
    }
  };

  S.disconnect = () => {
    clearTimeout(S._timer);
    S._timer = null;
    S._ops = [];
    S._fields.clear();
    S._replacePending = false;
    saveCode("");
    saveRev(0);
    saveSyncedAt(0);
    S.status = "off";
    S.error = "";
    S._showCode = false;
    updateUI();
    PX.toast("Cloud sync disconnected (local progress kept)");
  };

  function renderModal() {
    const body = $("sync-modal-body");
    if (!body) return;
    const code = readCode();
    const localStats = countDataStats(collectLocalData());
    const busy = S.status === "syncing";

    if (!code) {
      const existingVal = $("sync-code-input")?.value || "";
      body.innerHTML = `
        <p class="sync-desc">Enter the same sync code on your Mac, iPad, or phone to keep your Pokédex, found items, teams, and walkthrough synced automatically.</p>
        <form id="sync-connect-form" class="sync-form">
          <label class="section-label" for="sync-code-input">Sync code</label>
          <div class="sync-input-row">
            <input id="sync-code-input" class="text-input" type="${S._showCode ? "text" : "password"}" placeholder="e.g. eevee-kanto-4829" autocomplete="off" autocapitalize="none" spellcheck="false" minlength="${MIN_CODE_LEN}" maxlength="128" value="${esc(existingVal)}" required />
            <button type="button" id="sync-toggle-vis" class="secondary-btn sync-mini-btn" title="${S._showCode ? "Hide code" : "Show code"}">${S._showCode ? "Hide" : "Show"}</button>
            <button type="button" id="sync-gen-code" class="secondary-btn sync-mini-btn" title="Generate random sync code">Generate</button>
          </div>
          <div class="sync-hint">Minimum ${MIN_CODE_LEN} characters. If both devices already have catches, they will be merged automatically.</div>
          ${S.error ? `<div class="sync-error">${esc(S.error)}</div>` : ""}
          <div class="sync-actions">
            <button type="submit" class="primary-btn" ${busy ? "disabled" : ""}>${busy ? "Connecting…" : "Connect & Sync"}</button>
          </div>
        </form>
        <div class="sync-stats-row">
          <span>This device:</span>
          <b>${localStats.caught} caught · ${localStats.found} found · ${localStats.teams} team${localStats.teams === 1 ? "" : "s"}</b>
        </div>
      `;

      $("sync-toggle-vis")?.addEventListener("click", () => {
        const val = $("sync-code-input")?.value || "";
        S._showCode = !S._showCode;
        renderModal();
        const inp = $("sync-code-input");
        if (inp) {
          inp.value = val;
          inp.focus();
        }
      });
      $("sync-gen-code")?.addEventListener("click", () => {
        S._showCode = true;
        renderModal();
        const inp = $("sync-code-input");
        if (inp) {
          inp.value = generateCode();
          inp.focus();
          inp.select();
        }
      });
      $("sync-connect-form")?.addEventListener("submit", async (e) => {
        e.preventDefault();
        const val = $("sync-code-input")?.value || "";
        await S.connect(val);
      });
      return;
    }

    const masked = "•".repeat(Math.min(14, Math.max(8, code.length)));
    const statusLabel =
      S.status === "syncing" ? "Syncing…" :
      S.status === "dirty" ? "Saving changes…" :
      S.status === "error" ? "Sync error" : "Connected";

    body.innerHTML = `
      <div class="sync-status-card ${S.status === "error" ? "is-error" : "is-ok"}">
        <div class="sync-status-top">
          <span class="sync-pill"><i class="sync-dot"></i>${esc(statusLabel)}</span>
          <span class="sync-meta">Last synced: ${esc(formatRelativeTime(readSyncedAt()))}</span>
        </div>
        <div class="sync-code-box">
          <code id="sync-code-display">${esc(S._showCode ? code : masked)}</code>
          <div class="sync-code-btns">
            <button type="button" id="sync-reveal-btn" class="ghost-btn sync-mini-btn">${S._showCode ? "Hide" : "Show"}</button>
            <button type="button" id="sync-copy-btn" class="ghost-btn sync-mini-btn">Copy</button>
          </div>
        </div>
        <div class="sync-stats-row">
          <span>Synced data (all games):</span>
          <b>${localStats.caught} caught · ${localStats.found} found · ${localStats.teams} team${localStats.teams === 1 ? "" : "s"}</b>
        </div>
        ${S.error ? `<div class="sync-error">${esc(S.error)}</div>` : ""}
      </div>

      <div class="sync-actions">
        <button type="button" id="sync-now-btn" class="primary-btn" ${busy ? "disabled" : ""}>${busy ? "Syncing…" : "Sync now"}</button>
        <button type="button" id="sync-disconnect-btn" class="secondary-btn" ${busy ? "disabled" : ""}>Disconnect</button>
      </div>

      <details class="sync-advanced">
        <summary>Manual override</summary>
        <div class="sync-adv-body">
          <button type="button" id="sync-force-pull" class="secondary-btn" ${busy ? "disabled" : ""}>Pull from cloud (replace this device)</button>
          <button type="button" id="sync-force-push" class="secondary-btn" ${busy ? "disabled" : ""}>Push this device (replace cloud)</button>
        </div>
      </details>
    `;

    $("sync-reveal-btn")?.addEventListener("click", () => {
      S._showCode = !S._showCode;
      renderModal();
    });
    $("sync-copy-btn")?.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(code);
        PX.toast("Sync code copied");
      } catch (_) {
        S._showCode = true;
        renderModal();
        PX.toast("Copy the code shown above");
      }
    });
    $("sync-now-btn")?.addEventListener("click", () => {
      if (hasPendingChanges()) S.flush({ silent: false });
      else S.pull({ silent: false });
    });
    $("sync-disconnect-btn")?.addEventListener("click", () => {
      S.disconnect();
    });
    $("sync-force-pull")?.addEventListener("click", () => {
      if (!confirm("Replace this device's progress with the cloud save?")) return;
      S.pull({ silent: false, forceApply: true });
    });
    $("sync-force-push")?.addEventListener("click", () => {
      if (!confirm("Overwrite the cloud save with this device's current progress?")) return;
      S.flush({ mode: "replace", silent: false });
    });
  }

  S.openModal = () => {
    const modal = $("sync-modal");
    if (!modal) return;
    S.error = "";
    modal.classList.remove("hidden");
    renderModal();
    setTimeout(() => $("sync-code-input")?.focus(), 20);
  };

  S.closeModal = () => {
    const modal = $("sync-modal");
    if (!modal) return;
    modal.classList.add("hidden");
  };

  S.isModalOpen = () => {
    const modal = $("sync-modal");
    return !!(modal && !modal.classList.contains("hidden"));
  };

  S.init = () => {
    $("btn-sync")?.addEventListener("click", S.openModal);
    $("btn-close-sync")?.addEventListener("click", S.closeModal);
    $("sync-modal")?.addEventListener("click", (e) => {
      if (e.target === $("sync-modal")) S.closeModal();
    });

    if (readCode()) {
      S.status = "synced";
      updateUI();
      S.pull({ silent: true });
    } else {
      S.status = "off";
      updateUI();
    }

    document.addEventListener("visibilitychange", () => {
      if (!readCode()) return;
      if (document.visibilityState === "hidden") {
        if (hasPendingChanges()) S.flush({ keepalive: true, silent: true });
      } else if (document.visibilityState === "visible") {
        if (hasPendingChanges()) S.flush({ silent: true });
        else if (Date.now() - S._lastPullAt > FOCUS_PULL_MIN_MS) S.pull({ silent: true });
      }
    });

    window.addEventListener("pagehide", () => {
      if (readCode() && hasPendingChanges()) {
        S.flush({ keepalive: true, silent: true });
      }
    });

    window.addEventListener("online", () => {
      if (!readCode()) return;
      if (hasPendingChanges()) S.flush({ silent: true });
      else S.pull({ silent: true });
    });

    setInterval(() => {
      if (!readCode() || document.visibilityState !== "visible") return;
      if (hasPendingChanges()) S.flush({ silent: true });
      else if (Date.now() - S._lastPullAt >= POLL_INTERVAL_MS) S.pull({ silent: true });
    }, POLL_INTERVAL_MS);
  };
})();
