/* Map view: Leaflet-based tiled map with sprite markers */
(() => {
  "use strict";
  const PX = window.PX;
  const { $, esc } = PX;

  const MV = (PX.mapView = {
    map: null,
    layerId: null,
    baseLayer: null,
    markerLayer: null,
    zoneLayer: null,
    labelLayer: null,
    canvasRenderer: null,
    leafletMarkers: {},
    activeMarkers: [],
    activeLabels: [],
    activeZones: [],
    mountedLabels: new Map(),
    hoveredZoneId: null,
    hoverZoneRect: null,
    safeBounds: null,
    mountedZoomMode: null,
    history: [],
    selectedId: null,
    _dragging: false,
    _wheelZooming: false,
    _longPressedId: null,
    _suppressClickUntil: 0,
    _expandedCats: new Set(),
    _filterSearch: "",
    _filterPopoverOpen: false,
  });

  let CRS = null;
  let FastTileLayer = null;

  const TOUCH = matchMedia("(hover: none), (pointer: coarse)").matches || navigator.maxTouchPoints > 1;
  MV.TOUCH = TOUCH;

  function ll(x, y) {
    return L.latLng(y, x);
  }

  function boundsRect(b, pad = 0) {
    const w = b.getWest(), e = b.getEast(), s = b.getSouth(), n = b.getNorth();
    const x0 = Math.min(w, e), x1 = Math.max(w, e);
    const y0 = Math.min(s, n), y1 = Math.max(s, n);
    const px = (x1 - x0) * pad, py = (y1 - y0) * pad;
    return { x0: x0 - px, x1: x1 + px, y0: y0 - py, y1: y1 + py };
  }

  function inRect(x, y, r) {
    return x >= r.x0 && x <= r.x1 && y >= r.y0 && y <= r.y1;
  }

  MV.init = () => {
    if (MV.map) return;
    if (!CRS) CRS = L.extend({}, L.CRS.Simple, { transformation: new L.Transformation(1, 0, 1, 0) });
    if (!FastTileLayer) {
      FastTileLayer = L.TileLayer.extend({
        createTile(coords, done) {
          const tile = L.TileLayer.prototype.createTile.call(this, coords, done);
          tile.decoding = "async";
          return tile;
        },
        // Smooth-scaled tiles show hairline gaps at fractional zooms: let them overlap by a pixel.
        _initTile(tile) {
          L.TileLayer.prototype._initTile.call(this, tile);
          if (!this.options.overlap) return;
          const s = this.getTileSize();
          tile.style.width = `${s.x + 1}px`;
          tile.style.height = `${s.y + 1}px`;
          tile.style.mixBlendMode = "normal";
        },
      });
    }
    MV.canvasRenderer = L.canvas({ padding: 0.5, tolerance: TOUCH ? 18 : 10 });
    MV.map = L.map("leaflet-map", {
      crs: CRS,
      minZoom: -5,
      maxZoom: 3,
      zoomSnap: 0.25,
      zoomDelta: 0.5,
      scrollWheelZoom: false,
      touchZoom: true,
      tapTolerance: 15,
      bounceAtZoomLimits: false,
      inertia: true,
      fadeAnimation: false,
      attributionControl: false,
      zoomControl: false,
      preferCanvas: true,
      renderer: MV.canvasRenderer,
      maxBoundsViscosity: 0.6,
    });
    if (MV.map.dragging && MV.map.dragging._draggable) {
      MV.map.dragging._draggable.options.clickTolerance = TOUCH ? 14 : 8;
    }
    MV.map.setView([0, 0], 0); // mark loaded so invalidateSize works while hidden
    L.control.zoom({ position: "bottomright" }).addTo(MV.map);
    const Fit = L.Control.extend({
      options: { position: "bottomright" },
      onAdd() {
        const b = L.DomUtil.create("a", "leaflet-bar leaflet-control fit-btn");
        b.href = "#";
        b.title = "Fit map";
        b.innerHTML = "⤢";
        L.DomEvent.on(b, "click", (e) => {
          L.DomEvent.preventDefault(e);
          L.DomEvent.stopPropagation(e);
          MV.fit();
        });
        return b;
      },
    });
    MV.map.addControl(new Fit());
    MV.zoneLayer = L.layerGroup().addTo(MV.map);
    MV.linkLayer = L.layerGroup().addTo(MV.map);
    MV.labelLayer = L.layerGroup().addTo(MV.map);
    MV.markerLayer = L.layerGroup().addTo(MV.map);
    MV.map.on("dragstart", () => {
      MV._dragging = true;
      clearZoneHover();
    });
    MV.map.on("dragend", () => {
      MV._dragging = false;
    });
    MV.map.on("zoomstart", clearZoneHover);
    MV.map.on("mouseout", clearZoneHover);
    let moveRaf = 0;
    MV.map.on("move", () => {
      if (MV._wheelZooming) return;
      if (!MV.safeBounds || !MV.layerId) return;
      const v = boundsRect(MV.map.getBounds(), 0);
      const s = MV.safeBounds;
      if (v.x0 >= s.x0 && v.x1 <= s.x1 && v.y0 >= s.y0 && v.y1 <= s.y1) return;
      if (moveRaf) return;
      moveRaf = requestAnimationFrame(() => {
        moveRaf = 0;
        MV.syncViewport(false);
      });
    });
    MV.map.on("moveend", () => MV.syncViewport(false));
    MV.map.on("zoomend", () => {
      updateZoomClass();
      MV.syncViewport(false);
    });
    let lastCoord = "";
    MV.map.on("mousemove", (e) => {
      if (MV._dragging) return;
      const x = Math.floor(e.latlng.lng / 16),
        y = Math.floor(e.latlng.lat / 16);
      const str = `${x}, ${y}`;
      if (str !== lastCoord) {
        lastCoord = str;
        $("hud-coords").textContent = str;
      }
      if (!TOUCH && PX.state.showZones) updateZoneHover(e.latlng.lng, e.latlng.lat);
    });
    MV.map.on("click", (e) => {
      if (Date.now() < MV._suppressClickUntil) return;
      if (e.containerPoint) {
        const hitId = findMarkerAtPoint(e.containerPoint.x, e.containerPoint.y, hitRadius(false));
        if (hitId) {
          MV.selectMarker(hitId);
          return;
        }
      }
      const x = e.latlng.lng,
        y = e.latlng.lat;
      if (PX.state.showZones) {
        const z = hitZone(x, y);
        if (z) {
          MV.openZone(z.id);
          return;
        }
      }
      MV.showLinksAt(x, y);
    });
    bindTouchInteraction();
    bindSmoothWheelZoom();
    if (window.ResizeObserver) {
      let resizeRaf = 0;
      new ResizeObserver(() => {
        if (resizeRaf) return;
        resizeRaf = requestAnimationFrame(() => {
          resizeRaf = 0;
          if (!MV.map || PX.state.view !== "map") return;
          const el = MV.map.getContainer();
          if (!el.clientWidth || !el.clientHeight) return;
          MV.map.invalidateSize({ animate: false, pan: false });
          MV.updateMinZoom(true);
          MV.syncViewport(false);
          positionFilterPopover();
        });
      }).observe($("map-wrap"));
    }
    bindSidebar();
  };

  function hitRadius(isTouch) {
    const far = MV.map && MV.map.getZoom() < -2.6;
    if (isTouch) return far ? 24 : 28;
    return far ? 15 : 22;
  }

  function findMarkerAtPoint(px, py, maxDist, directId = null) {
    if (!MV.map) return null;
    let bestId = null;
    let bestDist = maxDist;
    let directDist = Infinity;

    for (const id of Object.keys(MV.leafletMarkers)) {
      const lm = MV.leafletMarkers[id];
      const m = lm && lm._m;
      if (!m) continue;
      const pt = MV.map.latLngToContainerPoint(lm.getLatLng());
      const d = Math.hypot(pt.x - px, pt.y - py);
      if (id === directId) directDist = d;
      if (d < bestDist) {
        bestDist = d;
        bestId = id;
      }
    }

    if (directId && directDist <= maxDist && directDist <= bestDist + 4) {
      return directId;
    }
    return bestId;
  }

  function findMarkerAtClient(clientX, clientY, maxDist, directId = null) {
    if (!MV.map) return null;
    const rect = MV.map.getContainer().getBoundingClientRect();
    return findMarkerAtPoint(clientX - rect.left, clientY - rect.top, maxDist, directId);
  }

  function bindTouchInteraction() {
    const container = $("leaflet-map");
    const TAP_SLOP = 14;
    let active = false;
    let multiTouch = false;
    let moved = false;
    let longPressed = false;
    let timer = 0;
    let sx = 0,
      sy = 0,
      lx = 0,
      ly = 0;
    let startTime = 0;
    let startMid = null;
    let pressedEl = null;

    const clearTimer = () => {
      if (timer) {
        clearTimeout(timer);
        timer = 0;
      }
    };

    const clearPressed = () => {
      if (pressedEl) {
        pressedEl.classList.remove("pressed");
        pressedEl = null;
      }
    };

    const cancelGesture = () => {
      clearTimer();
      clearPressed();
      moved = true;
    };

    const reset = () => {
      clearTimer();
      clearPressed();
      active = false;
      multiTouch = false;
      moved = false;
      longPressed = false;
      startMid = null;
    };

    MV.map.on("dragstart", cancelGesture);
    MV.map.on("zoomstart", cancelGesture);

    container.addEventListener("touchstart", (ev) => {
      clearTimer();
      clearPressed();
      const targetEl = ev.target && ev.target.closest ? ev.target : null;
      if ((targetEl && targetEl.closest(".leaflet-control")) || document.body.classList.contains("sidebar-open")) {
        active = false;
        return;
      }
      if (ev.touches.length !== 1) {
        multiTouch = true;
        return;
      }
      const t0 = ev.touches[0];
      active = true;
      multiTouch = false;
      moved = false;
      longPressed = false;
      sx = lx = t0.clientX;
      sy = ly = t0.clientY;
      startTime = Date.now();

      const directEl = targetEl ? targetEl.closest(".mk[data-mid], .mk-wrap") : null;
      const directMid = directEl ? directEl.dataset.mid || directEl.querySelector(".mk[data-mid]")?.dataset.mid || null : null;
      startMid = findMarkerAtClient(sx, sy, hitRadius(true), directMid);

      if (startMid) {
        const lm = MV.leafletMarkers[startMid];
        const mkEl = lm && lm._icon ? lm._icon.querySelector(".mk") : null;
        if (mkEl) {
          pressedEl = mkEl;
          mkEl.classList.add("pressed");
        }
        const m = PX.state.data && PX.state.data.markersById[startMid];
        if (m && PX.CATEGORIES[m.category]?.count) {
          const mid = startMid;
          timer = setTimeout(() => {
            timer = 0;
            clearPressed();
            longPressed = true;
            PX.toggleFound(mid);
            refreshMarker(mid);
            MV._longPressedId = mid;
            MV._suppressClickUntil = Date.now() + 700;
            setTimeout(() => {
              if (MV._longPressedId === mid) MV._longPressedId = null;
            }, 700);
            navigator.vibrate && navigator.vibrate(15);
            PX.toast(PX.isFound(mid) ? "Marked as found" : "Unmarked");
          }, 550);
        }
      }
    }, { passive: true });

    container.addEventListener("touchmove", (ev) => {
      if (!active) return;
      if (ev.touches.length !== 1) {
        multiTouch = true;
        cancelGesture();
        return;
      }
      const t0 = ev.touches[0];
      lx = t0.clientX;
      ly = t0.clientY;
      if (!moved && Math.hypot(lx - sx, ly - sy) > TAP_SLOP) {
        cancelGesture();
      }
    }, { passive: true });

    container.addEventListener("touchend", (ev) => {
      clearTimer();
      clearPressed();
      if (!active) return;
      if (ev.touches.length > 0) return;

      const wasTap = !multiTouch && !moved && !longPressed && Date.now() - startTime < 550;
      const savedStartMid = startMid;
      const endTouch = ev.changedTouches && ev.changedTouches[0];
      const ex = endTouch ? endTouch.clientX : lx;
      const ey = endTouch ? endTouch.clientY : ly;
      reset();

      if (!wasTap) return;

      const directEl = ev.target && ev.target.closest ? ev.target.closest(".mk[data-mid], .mk-wrap") : null;
      const directMid = directEl ? directEl.dataset.mid || directEl.querySelector(".mk[data-mid]")?.dataset.mid || null : null;
      const mid = findMarkerAtClient(ex, ey, hitRadius(true), directMid) || savedStartMid;
      if (mid) {
        if (ev.cancelable) ev.preventDefault();
        MV._suppressClickUntil = Date.now() + 650;
        MV.selectMarker(mid);
      }
    }, { passive: false });

    container.addEventListener("touchcancel", reset, { passive: true });
  }

  // Smooth, non-blocking wheel & macOS trackpad zoom (replaces Leaflet's ScrollWheelZoom,
  // which divides macOS deltas by 3*dpr and drops events during its 250ms CSS zoom lock).
  // Leaves Leaflet's TouchZoom untouched for iPad/touchscreen pinch-zoom.
  function bindSmoothWheelZoom() {
    const map = MV.map;
    const container = map.getContainer();
    let zooming = false;
    let gActive = false;
    let rafId = 0;
    let settleTimer = 0;
    let lastFrameTime = 0;
    let targetZoom = 0;
    let curZoom = 0;
    let curCenter = null;
    let mousePos = null;
    let lastPointerPos = null;

    const clampZoom = (z) => Math.max(map.getMinZoom(), Math.min(map.getMaxZoom(), z));

    const finish = () => {
      if (settleTimer) {
        clearTimeout(settleTimer);
        settleTimer = 0;
      }
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
      if (!zooming) return;
      zooming = false;
      MV._wheelZooming = false;
      const finalZoom = clampZoom(curZoom);
      const finalCenter = map._limitCenter(curCenter || map.getCenter(), finalZoom, map.options.maxBounds);
      map._move(finalCenter, finalZoom);
      map._moveEnd(true);
    };

    const abort = () => {
      if (settleTimer) {
        clearTimeout(settleTimer);
        settleTimer = 0;
      }
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
      zooming = false;
      gActive = false;
      MV._wheelZooming = false;
    };

    const scheduleSettle = () => {
      if (settleTimer) clearTimeout(settleTimer);
      settleTimer = setTimeout(() => {
        settleTimer = 0;
        if (zooming && Math.abs(targetZoom - curZoom) < 0.004) finish();
      }, 90);
    };

    const zoomAroundPoint = (nextZoom, point) => {
      const viewHalf = map.getSize().divideBy(2);
      const offset = point ? point.subtract(viewHalf) : L.point(0, 0);
      const anchor = map.unproject(map.project(curCenter, curZoom).add(offset), curZoom);
      curCenter = map._limitCenter(
        map.unproject(map.project(anchor, nextZoom).subtract(offset), nextZoom),
        nextZoom,
        map.options.maxBounds
      );
      curZoom = nextZoom;
      map._move(curCenter, curZoom, { pinch: true, round: false });
    };

    const step = (now) => {
      rafId = 0;
      if (!zooming) return;
      const dt = Math.min(50, Math.max(1, now - lastFrameTime));
      lastFrameTime = now;
      const diff = targetZoom - curZoom;
      const nextZoom = Math.abs(diff) < 0.002 ? targetZoom : curZoom + diff * (1 - Math.exp(-dt / 32));
      if (nextZoom !== curZoom) zoomAroundPoint(nextZoom, mousePos);
      if (Math.abs(targetZoom - curZoom) >= 0.002) {
        rafId = requestAnimationFrame(step);
      } else if (!settleTimer) {
        finish();
      }
    };

    const applyZoomDelta = (deltaZoom, point) => {
      if (!deltaZoom) return;
      if (map._animatingZoom && map._onZoomTransitionEnd) map._onZoomTransitionEnd();
      if (!zooming) {
        curZoom = map.getZoom();
        curCenter = map.getCenter();
        targetZoom = clampZoom(curZoom + deltaZoom);
        if (targetZoom === curZoom) return;
        zooming = true;
        MV._wheelZooming = true;
        map._stop();
        map._moveStart(true, false);
      } else {
        targetZoom = clampZoom(targetZoom + deltaZoom);
      }
      mousePos = point;
      scheduleSettle();
      if (!rafId) {
        lastFrameTime = performance.now();
        rafId = requestAnimationFrame(step);
      }
    };

    container.addEventListener("mousemove", (e) => {
      lastPointerPos = map.mouseEventToContainerPoint(e);
    }, { passive: true });

    container.addEventListener("mousedown", () => {
      if (zooming) finish();
    }, { passive: true });

    map.on("viewprereset", abort);
    map.on("zoomanim", abort);
    map.on("dragstart", () => {
      if (zooming) {
        abort();
        map.fire("zoomend");
      }
    });

    container.addEventListener("wheel", (e) => {
      e.preventDefault();
      e.stopPropagation();
      if (gActive) return;
      let dy = e.deltaY;
      if (!dy) return;
      if (e.deltaMode === 1) dy *= 32;
      else if (e.deltaMode === 2) dy *= 320;
      const pxPerZoom = e.ctrlKey ? 65 : 150;
      const deltaZoom = Math.max(-1.5, Math.min(1.5, -dy / pxPerZoom));
      const pt = map.mouseEventToContainerPoint(e);
      lastPointerPos = pt;
      applyZoomDelta(deltaZoom, pt);
    }, { passive: false });

    // macOS Safari trackpad pinch emits GestureEvents instead of ctrl+wheel.
    // Skip on touch devices so iPad Safari's native 2-finger TouchZoom is never double-handled.
    if (!TOUCH) {
      let gStartZoom = 0;
      let gStartScale = 1;

      const gesturePoint = (e) =>
        e.clientX || e.clientY ? map.mouseEventToContainerPoint(e) : lastPointerPos || map.getSize().divideBy(2);

      container.addEventListener("gesturestart", (e) => {
        e.preventDefault();
        if (map._animatingZoom && map._onZoomTransitionEnd) map._onZoomTransitionEnd();
        if (zooming) finish();
        gActive = true;
        gStartScale = e.scale || 1;
        gStartZoom = map.getZoom();
        curZoom = gStartZoom;
        curCenter = map.getCenter();
        targetZoom = gStartZoom;
        mousePos = gesturePoint(e);
        zooming = true;
        MV._wheelZooming = true;
        map._stop();
        map._moveStart(true, false);
      }, { passive: false });

      container.addEventListener("gesturechange", (e) => {
        e.preventDefault();
        if (!gActive || !zooming) return;
        const scale = (e.scale || 1) / gStartScale;
        if (!(scale > 0)) return;
        const nextZoom = clampZoom(gStartZoom + Math.log2(scale));
        const pt = gesturePoint(e);
        mousePos = pt;
        if (nextZoom !== curZoom) {
          targetZoom = nextZoom;
          zoomAroundPoint(nextZoom, pt);
        }
      }, { passive: false });

      container.addEventListener("gestureend", (e) => {
        e.preventDefault();
        if (!gActive) return;
        gActive = false;
        finish();
      }, { passive: false });
    }
  }

  // Below this zoom, markers are drawn as canvas dots. A layer with thousands of markers sets its own.
  function farZoom() {
    return (MV.layerId && MV.layer().farZoom) ?? -2.6;
  }

  function updateZoomClass() {
    const z = MV.map.getZoom();
    const el = $("leaflet-map");
    const farZ = farZoom();
    el.classList.toggle("z-far", z < farZ);
    el.classList.toggle("z-mid", z >= farZ && z < -1.2);
    el.classList.toggle("z-near", z >= -1.2);
    const scale = TOUCH
      ? z < -2.6
        ? 0.72
        : z < -1.6
        ? 0.8
        : z < -0.6
        ? 0.92
        : 1.06
      : z < -2.6
      ? 0.58
      : z < -1.6
      ? 0.74
      : z < -0.6
      ? 0.88
      : 1;
    el.style.setProperty("--mk", scale);
  }

  function data() {
    return PX.state.data.map;
  }
  MV.layer = (id = MV.layerId) => data().layers.find((l) => l.id === id) || data().layers[0];

  // ---------------- Filter helpers ----------------
  function hiddenCats() {
    const g = PX.state.game;
    return PX.state.hiddenCats[g] || (PX.state.hiddenCats[g] = new Set());
  }
  function hiddenSubs() {
    const g = PX.state.game;
    return PX.state.hiddenSubs[g] || (PX.state.hiddenSubs[g] = new Set());
  }
  function mapQuery() {
    return String((PX.state.mapFilterQuery && PX.state.mapFilterQuery[PX.state.game]) || "").trim();
  }
  function setMapQuery(q) {
    PX.state.mapFilterQuery = PX.state.mapFilterQuery || {};
    PX.state.mapFilterQuery[PX.state.game] = String(q || "").trim();
  }
  function presentCategories() {
    const cs = (data() && data().catSubs) || {};
    return Object.keys(PX.CATEGORIES).filter((k) => cs[k] && cs[k].length);
  }
  function subList(cat) {
    return ((data() && data().catSubs) || {})[cat] || [];
  }
  function catState(cat) {
    if (hiddenCats().has(cat)) return "off";
    const subs = subList(cat);
    if (subs.length <= 1) return "on";
    const hs = hiddenSubs();
    let hid = 0;
    for (const s of subs) if (hs.has(s.id)) hid++;
    if (hid === 0) return "on";
    if (hid >= subs.length) return "off";
    return "partial";
  }
  function isSubOn(cat, subKey) {
    return !hiddenCats().has(cat) && !hiddenSubs().has(PX.subKeyId(cat, subKey));
  }
  function isCatSoloed(cat) {
    if (mapQuery()) return false;
    if (catState(cat) !== "on") return false;
    const hc = hiddenCats();
    return presentCategories().every((c) => c === cat || hc.has(c));
  }
  function isSubSoloed(cat, subKey) {
    if (mapQuery()) return false;
    const hc = hiddenCats();
    const hs = hiddenSubs();
    if (hc.has(cat)) return false;
    if (!presentCategories().every((c) => c === cat || hc.has(c))) return false;
    const subs = subList(cat);
    if (subs.length <= 1) return true;
    return subs.every((s) => (s.key === subKey ? !hs.has(s.id) : hs.has(s.id)));
  }
  function hasMarkerFilter() {
    const hc = hiddenCats();
    const hs = hiddenSubs();
    return hc.size > 0 || hs.size > 0 || !!mapQuery();
  }
  function isAnyFilterActive() {
    return hasMarkerFilter() || !!PX.state.hideFound;
  }

  function clearSearchInputs() {
    MV._filterSearch = "";
    const a = $("mfp-search");
    const b = $("sidebar-filter-search");
    if (a && a.value) a.value = "";
    if (b && b.value) b.value = "";
    $("mfp-search-clear")?.classList.add("hidden");
  }

  function syncToggleCheckboxes() {
    if ($("chk-hide-found")) $("chk-hide-found").checked = !!PX.state.hideFound;
    if ($("mfp-hide-found")) $("mfp-hide-found").checked = !!PX.state.hideFound;
    if ($("chk-show-labels")) $("chk-show-labels").checked = !!PX.state.showLabels;
    if ($("mfp-show-labels")) $("mfp-show-labels").checked = !!PX.state.showLabels;
    if ($("chk-zones")) $("chk-zones").checked = !!PX.state.showZones;
    if ($("mfp-zones")) $("mfp-zones").checked = !!PX.state.showZones;
  }

  function applyFilterChange() {
    renderMarkers();
    renderFilterUI();
  }

  function toggleCat(cat) {
    const hc = hiddenCats();
    const hs = hiddenSubs();
    const subs = subList(cat);
    if (catState(cat) === "on") {
      hc.add(cat);
      for (const s of subs) hs.delete(s.id);
    } else {
      hc.delete(cat);
      for (const s of subs) hs.delete(s.id);
    }
    PX.savePrefs();
    applyFilterChange();
  }

  function toggleSub(cat, subKey) {
    const hc = hiddenCats();
    const hs = hiddenSubs();
    const subs = subList(cat);
    if (hc.has(cat)) {
      hc.delete(cat);
      for (const s of subs) {
        if (s.key === subKey) hs.delete(s.id);
        else hs.add(s.id);
      }
    } else {
      const sid = PX.subKeyId(cat, subKey);
      if (hs.has(sid)) hs.delete(sid);
      else hs.add(sid);
      if (subs.length && subs.every((s) => hs.has(s.id))) {
        hc.add(cat);
        for (const s of subs) hs.delete(s.id);
      }
    }
    PX.savePrefs();
    applyFilterChange();
  }

  function soloCat(cat, force = false) {
    const g = PX.state.game;
    if (!force && isCatSoloed(cat)) {
      MV.resetFilters(false);
      return;
    }
    PX.state.hiddenCats[g] = new Set(presentCategories().filter((c) => c !== cat));
    PX.state.hiddenSubs[g] = new Set();
    setMapQuery("");
    clearSearchInputs();
    PX.savePrefs();
    applyFilterChange();
  }

  MV.soloSub = (cat, subKey, opts = {}) => {
    const g = PX.state.game;
    if (!opts.force && isSubSoloed(cat, subKey)) {
      MV.resetFilters(false);
      return;
    }
    const subs = subList(cat);
    PX.state.hiddenCats[g] = new Set(presentCategories().filter((c) => c !== cat));
    PX.state.hiddenSubs[g] = new Set(subs.filter((s) => s.key !== subKey).map((s) => s.id));
    setMapQuery("");
    clearSearchInputs();
    MV._expandedCats.add(cat);
    PX.savePrefs();
    applyFilterChange();
    if (opts.autoSwitchLayer) ensureMatchesVisibleOnLayer(opts.fitMatches);
  };

  MV.resetFilters = (alsoHideFound = false) => {
    const g = PX.state.game;
    PX.state.hiddenCats[g] = new Set();
    PX.state.hiddenSubs[g] = new Set();
    setMapQuery("");
    clearSearchInputs();
    if (alsoHideFound && PX.state.hideFound) {
      PX.state.hideFound = false;
      syncToggleCheckboxes();
    }
    PX.savePrefs();
    applyFilterChange();
  };

  function hideAllCats() {
    const g = PX.state.game;
    PX.state.hiddenCats[g] = new Set(presentCategories());
    PX.state.hiddenSubs[g] = new Set();
    PX.savePrefs();
    applyFilterChange();
  }

  function findExactSubMatch(q) {
    const nq = PX.norm(q);
    if (!nq) return null;
    const allSubs = (data() && data().allSubs) || [];
    const exact = allSubs.filter((s) => {
      const nl = PX.norm(s.label);
      return nl === nq || nl + "s" === nq || nq + "s" === nl;
    });
    return exact.length === 1 ? exact[0] : null;
  }

  function ensureMatchesVisibleOnLayer(fitMatches = false) {
    const curMatches = data().markers.filter((m) => m.layer === MV.layerId && passesFilters(m));
    if (!curMatches.length) {
      const counts = {};
      for (const m of data().markers) {
        if (passesFilters(m)) counts[m.layer] = (counts[m.layer] || 0) + 1;
      }
      const best = Object.entries(counts).sort((a, b) => b[1] - a[1])[0];
      if (best && best[0] !== MV.layerId) {
        pushHistory();
        MV.loadLayer(best[0], true);
      }
      return;
    }
    if (fitMatches && curMatches.length && curMatches.length <= 60 && MV.map) {
      if (curMatches.length === 1) {
        MV.flyTo(MV.layerId, curMatches[0].x, curMatches[0].y, Math.max(MV.map.getZoom(), -0.5));
      } else {
        const b = L.latLngBounds(curMatches.map((m) => ll(m.x, m.y)));
        MV.map.fitBounds(b, { maxZoom: 0, padding: [50, 50], animate: true });
      }
    }
  }

  MV.applyTextFilter = (q, opts = {}) => {
    const clean = String(q || "").trim();
    if (!clean) {
      setMapQuery("");
      applyFilterChange();
      return;
    }
    if (opts.matchExactSub) {
      const sub = findExactSubMatch(clean);
      if (sub) {
        MV.soloSub(sub.cat, sub.key, { force: true, autoSwitchLayer: opts.autoSwitchLayer, fitMatches: opts.fitMatches });
        return;
      }
    }
    if (opts.clearCats) {
      const g = PX.state.game;
      PX.state.hiddenCats[g] = new Set();
      PX.state.hiddenSubs[g] = new Set();
      PX.savePrefs();
    }
    setMapQuery(clean);
    clearSearchInputs();
    applyFilterChange();
    if (opts.autoSwitchLayer) ensureMatchesVisibleOnLayer(opts.fitMatches);
  };

  function positionFilterPopover() {
    const pop = $("map-filter-popover");
    const hud = document.querySelector(".map-hud-tl");
    const wrap = $("map-wrap");
    if (!pop || !hud || !wrap || pop.classList.contains("hidden")) return;
    const hr = hud.getBoundingClientRect();
    const wr = wrap.getBoundingClientRect();
    const top = Math.max(54, Math.round(hr.bottom - wr.top + 8));
    pop.style.top = `${top}px`;
    pop.style.maxHeight = `min(72vh, calc(100% - ${top + 16}px))`;
  }

  MV.isFilterPopoverOpen = () => !!MV._filterPopoverOpen;

  MV.closeFilterPopover = () => {
    if (!MV._filterPopoverOpen) return;
    MV._filterPopoverOpen = false;
    $("map-filter-popover")?.classList.add("hidden");
    const btn = $("btn-map-filters");
    if (btn) {
      btn.setAttribute("aria-expanded", "false");
      btn.classList.remove("open");
    }
  };

  MV.toggleFilterPopover = (forceOpen) => {
    const next = forceOpen !== undefined ? !!forceOpen : !MV._filterPopoverOpen;
    if (!next) {
      MV.closeFilterPopover();
      return;
    }
    MV._filterPopoverOpen = true;
    const pop = $("map-filter-popover");
    const btn = $("btn-map-filters");
    if (pop) {
      pop.classList.remove("hidden");
      renderFilterUI();
      positionFilterPopover();
    }
    if (btn) {
      btn.setAttribute("aria-expanded", "true");
      btn.classList.add("open");
    }
    if (!TOUCH) {
      const inp = $("mfp-search");
      if (inp) setTimeout(() => inp.focus(), 10);
    }
  };

  // ---------------- Sidebar & Map Filter Controls ----------------
  function bindSidebar() {
    const onLayerPick = (e) => {
      pushHistory();
      MV.loadLayer(e.target.value, true);
    };
    $("layer-select").addEventListener("change", onLayerPick);
    $("map-layer-select")?.addEventListener("change", onLayerPick);
    $("version-section").addEventListener("click", (e) => {
      const b = e.target.closest(".ver-btn");
      if (!b) return;
      PX.state.ver = b.dataset.ver;
      PX.savePrefs();
      renderVersion();
      if (MV._zoneOpen) MV.openZone(MV._zoneOpen);
    });
    const onHideFound = (e) => {
      PX.state.hideFound = e.target.checked;
      syncToggleCheckboxes();
      PX.savePrefs();
      applyFilterChange();
    };
    const onShowLabels = (e) => {
      PX.state.showLabels = e.target.checked;
      syncToggleCheckboxes();
      PX.savePrefs();
      renderLabels();
    };
    const onShowZones = (e) => {
      PX.state.showZones = e.target.checked;
      syncToggleCheckboxes();
      PX.savePrefs();
      renderZones();
    };
    $("chk-hide-found").addEventListener("change", onHideFound);
    $("mfp-hide-found")?.addEventListener("change", onHideFound);
    $("chk-show-labels").addEventListener("change", onShowLabels);
    $("mfp-show-labels")?.addEventListener("change", onShowLabels);
    $("chk-zones").addEventListener("change", onShowZones);
    $("mfp-zones")?.addEventListener("change", onShowZones);

    $("btn-show-all").addEventListener("click", () => MV.resetFilters(false));
    $("btn-hide-all").addEventListener("click", hideAllCats);
    $("mfp-show-all")?.addEventListener("click", () => MV.resetFilters(false));
    $("mfp-hide-all")?.addEventListener("click", hideAllCats);
    $("mfp-reset")?.addEventListener("click", () => MV.resetFilters(true));
    $("mfp-close")?.addEventListener("click", MV.closeFilterPopover);
    $("btn-map-filters")?.addEventListener("click", () => MV.toggleFilterPopover());

    // Close popover when clicking outside on map/page
    document.addEventListener("pointerdown", (e) => {
      if (!MV._filterPopoverOpen) return;
      if (e.target.closest("#map-filter-popover") || e.target.closest("#btn-map-filters")) return;
      MV.closeFilterPopover();
    }, true);

    const onFilterSearchInput = (e) => {
      MV._filterSearch = e.target.value;
      const other = e.target.id === "mfp-search" ? $("sidebar-filter-search") : $("mfp-search");
      if (other && other.value !== MV._filterSearch) other.value = MV._filterSearch;
      $("mfp-search-clear")?.classList.toggle("hidden", !MV._filterSearch);
      renderFilterUI();
    };
    const onFilterSearchKeydown = (e) => {
      if (e.key === "Escape") {
        e.stopPropagation();
        if (MV._filterSearch) {
          clearSearchInputs();
          renderFilterUI();
        } else if (e.target.id === "mfp-search") {
          MV.closeFilterPopover();
        } else {
          e.target.blur();
        }
        return;
      }
      if (e.key === "Enter") {
        const q = MV._filterSearch.trim();
        if (!q) return;
        e.preventDefault();
        // Check exact subtype or single matching subtype in filtered list
        const exact = findExactSubMatch(q);
        if (exact) {
          MV.soloSub(exact.cat, exact.key, { force: true, autoSwitchLayer: false });
          return;
        }
        const nq = PX.norm(q);
        const matchedSubs = ((data() && data().allSubs) || []).filter((s) => PX.norm(s.label).includes(nq));
        if (matchedSubs.length === 1) {
          MV.soloSub(matchedSubs[0].cat, matchedSubs[0].key, { force: true, autoSwitchLayer: false });
          return;
        }
        MV.applyTextFilter(q, { clearCats: true, autoSwitchLayer: false });
      }
    };
    $("mfp-search")?.addEventListener("input", onFilterSearchInput);
    $("mfp-search")?.addEventListener("keydown", onFilterSearchKeydown);
    $("sidebar-filter-search")?.addEventListener("input", onFilterSearchInput);
    $("sidebar-filter-search")?.addEventListener("keydown", onFilterSearchKeydown);
    $("mfp-search-clear")?.addEventListener("click", () => {
      clearSearchInputs();
      renderFilterUI();
      $("mfp-search")?.focus();
    });

    const onTreeClick = (e) => {
      const expBtn = e.target.closest("[data-exp-cat]");
      if (expBtn) {
        const cat = expBtn.dataset.expCat;
        if (MV._expandedCats.has(cat)) MV._expandedCats.delete(cat);
        else MV._expandedCats.add(cat);
        renderFilterTrees();
        return;
      }
      const onlySub = e.target.closest("[data-only-sub]");
      if (onlySub) {
        MV.soloSub(onlySub.dataset.cat, onlySub.dataset.onlySub);
        return;
      }
      const onlyCat = e.target.closest("[data-only-cat]");
      if (onlyCat) {
        soloCat(onlyCat.dataset.onlyCat);
        return;
      }
      const subBtn = e.target.closest("[data-toggle-sub]");
      if (subBtn) {
        if (e.altKey || e.metaKey) MV.soloSub(subBtn.dataset.cat, subBtn.dataset.toggleSub);
        else toggleSub(subBtn.dataset.cat, subBtn.dataset.toggleSub);
        return;
      }
      const catBtn = e.target.closest("[data-toggle-cat]");
      if (catBtn) {
        if (e.altKey || e.metaKey) soloCat(catBtn.dataset.toggleCat);
        else toggleCat(catBtn.dataset.toggleCat);
      }
    };
    $("mfp-tree")?.addEventListener("click", onTreeClick);
    $("category-list")?.addEventListener("click", onTreeClick);

    const onTextActionClick = (e) => {
      const applyBtn = e.target.closest("[data-apply-text-filter]");
      if (applyBtn) {
        MV.applyTextFilter(applyBtn.dataset.applyTextFilter, { clearCats: true, autoSwitchLayer: false });
        return;
      }
      if (e.target.closest("[data-clear-text-filter]")) {
        setMapQuery("");
        applyFilterChange();
      }
    };
    $("mfp-text-action")?.addEventListener("click", onTextActionClick);
    $("sidebar-text-action")?.addEventListener("click", onTextActionClick);

    $("mfp-other-layers")?.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-jump-layer]");
      if (!btn) return;
      pushHistory();
      MV.loadLayer(btn.dataset.jumpLayer, true);
    });

    $("map-active-filters")?.addEventListener("click", (e) => {
      const jump = e.target.closest("[data-jump-layer]");
      if (jump) {
        pushHistory();
        MV.loadLayer(jump.dataset.jumpLayer, true);
        return;
      }
      if (e.target.closest("[data-reset-all]")) {
        MV.resetFilters(true);
        return;
      }
      if (e.target.closest("[data-clear-query]")) {
        setMapQuery("");
        applyFilterChange();
        return;
      }
      if (e.target.closest("[data-clear-hide-found]")) {
        PX.state.hideFound = false;
        syncToggleCheckboxes();
        PX.savePrefs();
        applyFilterChange();
        return;
      }
      const rmSub = e.target.closest("[data-rm-sub]");
      if (rmSub) {
        if (isSubSoloed(rmSub.dataset.cat, rmSub.dataset.rmSub)) MV.resetFilters(false);
        else toggleSub(rmSub.dataset.cat, rmSub.dataset.rmSub);
        return;
      }
      const rmCat = e.target.closest("[data-rm-cat]");
      if (rmCat) {
        if (isCatSoloed(rmCat.dataset.rmCat)) MV.resetFilters(false);
        else toggleCat(rmCat.dataset.rmCat);
      }
    });

    $("btn-back-camera").addEventListener("click", popHistory);
    $("btn-export-progress").addEventListener("click", () => {
      const blob = new Blob([JSON.stringify({ game: PX.state.game, found: [...PX.found()], caught: [...PX.caught()] }, null, 1)], { type: "application/json" });
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = `pokeatlas-${PX.state.game}-progress.json`;
      a.click();
      setTimeout(() => URL.revokeObjectURL(a.href), 1000);
    });
    $("btn-import-progress").addEventListener("click", () => $("import-file-input").click());
    $("import-file-input").addEventListener("change", async (e) => {
      const f = e.target.files[0];
      if (!f) return;
      try {
        const obj = JSON.parse(await f.text());
        const arr = Array.isArray(obj) ? obj : obj && obj.found;
        const caughtArr = !Array.isArray(obj) && obj && Array.isArray(obj.caught) ? obj.caught : null;
        const game = (obj && obj.game) || PX.state.game; // older files are a bare list for the open game
        if (!Array.isArray(arr) || !arr.every((x) => typeof x === "string") || !Object.hasOwn(PX.GAMES, game))
          throw new Error("not a progress file");
        if (caughtArr && !caughtArr.every((x) => typeof x === "string"))
          throw new Error("invalid caught list");
        PX.state.progress[game] = new Set(arr);
        PX.saveProgress();
        if (caughtArr) {
          PX.state.caught[game] = new Set(caughtArr.map(PX.norm).filter(Boolean));
          PX.saveCaught();
          document.dispatchEvent(new CustomEvent("px:caught", { detail: { all: true } }));
        }
        renderMarkers();
        updateProgress();
        PX.guideView && PX.guideView.syncFound();
        const extra = caughtArr ? ` and ${caughtArr.length} caught Pokémon` : "";
        PX.toast(`Imported ${arr.length} found markers${extra} for ${PX.GAMES[game].label}`);
      } catch (err) {
        PX.toast("Could not read that file");
      }
      e.target.value = "";
    });
    $("btn-reset-progress").addEventListener("click", () => {
      if (!confirm(`Reset all found markers for ${PX.GAMES[PX.state.game].label}?`)) return;
      PX.state.progress[PX.state.game] = new Set();
      PX.saveProgress();
      renderMarkers();
      updateProgress();
      PX.guideView && PX.guideView.syncFound();
    });
    document.addEventListener("px:progress", (e) => {
      updateProgress();
      renderFilterUI();
      if (e.detail && e.detail.id) refreshMarker(e.detail.id);
      else if (e.detail && e.detail.all) renderMarkers();
    });
    document.addEventListener("px:sync", () => {
      if (!PX.state.data) return;
      document.querySelectorAll(".ver-btn").forEach((b) => b.classList.toggle("active", b.dataset.ver === PX.state.ver));
      renderMarkers();
      updateProgress();
      renderFilterUI();
    });
    document.addEventListener("px:caught", (e) => {
      syncZoneCaughtCount();
      if (MV._zoneOpen && PX.state.data && PX.state.data.zonesById) {
        const z = PX.state.data.zonesById[MV._zoneOpen];
        if (z && (PX.state.encHideCaught || PX.state.encSort === "uncaught")) {
          renderZoneEncounters(z);
        }
        if (PX.state.encHideCaught && e.detail && e.detail.on && e.detail.name) {
          const sp = e.detail.name;
          PX.toast(`Caught ${sp}`, { label: "Undo", onClick: () => PX.toggleCaught(sp, false) });
        }
      } else if (MV.selectedId && PX.state.data && PX.state.data.markersById) {
        const m = PX.state.data.markersById[MV.selectedId];
        if (m && m.den && $("den-mount") && (PX.state.encHideCaught || PX.state.encSort === "uncaught")) {
          renderDenMount(m.den);
        }
      }
    });
    document.addEventListener("px:drawerclose", () => {
      MV.selectedId = null;
      MV._zoneOpen = null;
      MV._zoneMethod = "all";
      clearHighlight();
      syncForced();
    });
    bindDrawerControls();
  }

  function renderVersion() {
    const vers = data().meta.versions || ["E"];
    const sec = $("version-section");
    sec.style.display = vers.length > 1 ? "" : "none";
    if (vers.length <= 1) return;
    if (PX.state.ver !== "BOTH" && !vers.includes(PX.state.ver)) PX.state.ver = "BOTH";
    const grp = sec.querySelector(".version-toggle");
    grp.innerHTML = ["BOTH", ...vers]
      .map((v) => {
        const cls = v === "BOTH" ? "" : v.toLowerCase();
        const label = v === "BOTH" ? "Both" : (PX.VER_LABELS && PX.VER_LABELS[v]) || v;
        return `<button class="ver-btn ${cls} ${PX.state.ver === v ? "active" : ""}" data-ver="${v}">${esc(label)}</button>`;
      })
      .join("");
  }

  function populateLayerSelect() {
    const sel = $("layer-select");
    const hudSel = $("map-layer-select");
    const groups = {};
    for (const L of data().layers) (groups[L.group || "Maps"] = groups[L.group || "Maps"] || []).push(L);
    const optionsHtml = Object.entries(groups)
      .map(([g, ls]) => {
        const sorted = g === "Overworld" ? ls : [...ls].sort((a, b) => a.name.localeCompare(b.name));
        return `<optgroup label="${esc(g)}">${sorted
          .map((L) => {
            const n = data().markers.filter((m) => m.layer === L.id && PX.CATEGORIES[m.category]?.count).length;
            return `<option value="${L.id}">${esc(L.name)}${n ? ` (${n})` : ""}</option>`;
          })
          .join("")}</optgroup>`;
      })
      .join("");
    sel.innerHTML = optionsHtml;
    if (hudSel) {
      const hudOpts = Object.entries(groups)
        .map(([g, ls]) => {
          const sorted = g === "Overworld" ? ls : [...ls].sort((a, b) => a.name.localeCompare(b.name));
          const inner = sorted.map((L) => `<option value="${L.id}">${esc(L.name)}</option>`).join("");
          return Object.keys(groups).length > 1 ? `<optgroup label="${esc(g)}">${inner}</optgroup>` : inner;
        })
        .join("");
      hudSel.innerHTML = hudOpts;
      hudSel.closest(".map-layer-hud")?.classList.toggle("hidden", data().layers.length <= 1);
    }
    // quick jumps
    const qj = data().quickJumps || [];
    $("quick-jumps").innerHTML = qj.length
      ? `<details><summary>Quick jump (${qj.length})</summary><div class="qj-list">${qj
          .map((q, i) => `<button class="qj-btn" data-i="${i}">${esc(q.name)}</button>`)
          .join("")}</div></details>`
      : "";
    $("quick-jumps").querySelectorAll(".qj-btn").forEach((b) =>
      b.addEventListener("click", () => {
        const q = qj[+b.dataset.i];
        pushHistory();
        MV.flyTo(q.layer, q.x, q.y, 0);
      })
    );
  }

  function renderTextActionBox(el) {
    if (!el || !PX.state.data) return;
    const sq = MV._filterSearch.trim();
    const activeQ = mapQuery();
    if (sq) {
      const allMatches = data().markers.filter((m) => PX.markerMatchesQuery(m, sq));
      const hereMatches = allMatches.filter((m) => m.layer === MV.layerId);
      const multiLayer = data().layers.length > 1;
      const cntTxt = multiLayer ? `${hereMatches.length} here · ${allMatches.length} total` : `${allMatches.length} markers`;
      el.innerHTML = `<button type="button" class="mfp-text-apply" data-apply-text-filter="${esc(sq)}">
        <span>Filter map to “${esc(sq)}”</span>
        <span class="cnt">${esc(cntTxt)}</span>
      </button>`;
      el.classList.remove("hidden");
    } else if (activeQ) {
      const hereMatches = data().markers.filter((m) => m.layer === MV.layerId && passesFilters(m)).length;
      el.innerHTML = `<div class="mfp-active-q">
        <span>Keyword: “${esc(activeQ)}” (${hereMatches} shown)</span>
        <button type="button" class="link-btn" data-clear-text-filter="1">Clear</button>
      </div>`;
      el.classList.remove("hidden");
    } else {
      el.innerHTML = "";
      el.classList.add("hidden");
    }
  }

  function buildFilterTreeHtml(scope) {
    const ms = data().markers;
    const found = PX.found();
    const sq = MV._filterSearch.trim();
    const nq = PX.norm(sq);
    const layerId = MV.layerId;
    const multiLayer = data().layers.length > 1;

    // Precompute per-category counts for current scope
    const catTotals = {};
    const catFound = {};
    const catHere = {};
    for (const m of ms) {
      catTotals[m.category] = (catTotals[m.category] || 0) + 1;
      if (m.layer === layerId) catHere[m.category] = (catHere[m.category] || 0) + 1;
      if (found.has(m.id)) catFound[m.category] = (catFound[m.category] || 0) + 1;
    }

    let html = "";
    for (const k of presentCategories()) {
      const c = PX.CATEGORIES[k];
      const label = PX.catLabel(k);
      const subs = subList(k);
      const hasSubs = subs.length > 1;
      const catMatches = !nq || PX.norm(label).includes(nq) || PX.norm(k).includes(nq);
      const matchedSubs = hasSubs
        ? nq
          ? subs.filter((s) => PX.norm(s.label).includes(nq))
          : subs
        : [];
      if (nq && !catMatches && !matchedSubs.length) continue;

      const st = catState(k);
      const soloed = isCatSoloed(k);
      const expanded = hasSubs && ((nq && matchedSubs.length > 0) || MV._expandedCats.has(k) || st === "partial");
      const subsToShow = nq && !catMatches ? matchedSubs : subs;

      const total = catTotals[k] || 0;
      const here = catHere[k] || 0;
      const f = catFound[k] || 0;
      const countText =
        scope === "layer" && multiLayer
          ? here === total
            ? String(here)
            : `${here} / ${total}`
          : c.count
          ? `${f}/${total}`
          : String(total);
      const countTitle =
        scope === "layer" && multiLayer
          ? `${here} on this map, ${total} across ${PX.GAMES[PX.state.game].short}`
          : c.count
          ? `${f} of ${total} found`
          : `${total} markers`;

      const chkChar = st === "on" ? "✓" : st === "partial" ? "−" : "";
      html += `<div class="cat-group ${st === "off" ? "off" : ""} ${expanded ? "expanded" : ""}" style="--cc:${c.color}">
        <div class="cat-row">
          <button type="button" class="cat-main-btn" data-toggle-cat="${esc(k)}" title="Toggle ${esc(label)}">
            <span class="cat-chk ${st}">${chkChar}</span>
            <span class="cat-icon">${c.icon}</span>
            <span class="cat-name">${esc(label)}</span>
            <span class="cat-count" title="${esc(countTitle)}">${esc(countText)}</span>
          </button>
          <button type="button" class="cat-only-btn ${soloed ? "soloed" : ""}" data-only-cat="${esc(k)}" title="${soloed ? "Show all markers" : `Show only ${label}`}">${soloed ? "Only ✓" : "Only"}</button>
          ${hasSubs ? `<button type="button" class="cat-exp-btn" data-exp-cat="${esc(k)}" aria-expanded="${expanded}" title="${expanded ? "Collapse" : "Show"} subtypes">${PX.svg("chevron", 14)}</button>` : ""}
        </div>`;

      if (hasSubs && expanded) {
        html += `<div class="cat-subs">`;
        for (const s of subsToShow) {
          const on = isSubOn(k, s.key);
          const sSolo = isSubSoloed(k, s.key);
          const sHere = s.byLayer[layerId] || 0;
          const sCount =
            scope === "layer" && multiLayer
              ? sHere === s.count
                ? String(sHere)
                : `${sHere} / ${s.count}`
              : String(s.count);
          const sZero = scope === "layer" && multiLayer && sHere === 0;
          const sTitle = multiLayer ? `${sHere} on this map, ${s.count} total` : `${s.count} markers`;
          html += `<div class="sub-row ${on ? "" : "off"} ${sZero ? "zero" : ""}">
            <button type="button" class="sub-main-btn" data-toggle-sub="${esc(s.key)}" data-cat="${esc(k)}" title="Toggle ${esc(s.label)}">
              <span class="cat-chk ${on ? "on" : "off"}">${on ? "✓" : ""}</span>
              <span class="sub-icon">${s.icon}</span>
              <span class="sub-name">${esc(s.label)}</span>
              <span class="sub-count" title="${esc(sTitle)}">${esc(sCount)}</span>
            </button>
            <button type="button" class="cat-only-btn ${sSolo ? "soloed" : ""}" data-only-sub="${esc(s.key)}" data-cat="${esc(k)}" title="${sSolo ? "Show all markers" : `Show only ${s.label}`}">${sSolo ? "Only ✓" : "Only"}</button>
          </div>`;
        }
        html += `</div>`;
      }
      html += `</div>`;
    }
    if (!html) {
      html = `<div class="mfp-empty">No matching category or type. Use “Filter map to ‘${esc(sq)}’” above to match marker names directly.</div>`;
    }
    return html;
  }

  function renderFilterTrees() {
    if (!PX.state.data || !MV.layerId) return;
    renderTextActionBox($("mfp-text-action"));
    renderTextActionBox($("sidebar-text-action"));
    const sideEl = $("category-list");
    if (sideEl) sideEl.innerHTML = buildFilterTreeHtml("game");
    const popEl = $("mfp-tree");
    if (popEl && MV._filterPopoverOpen) popEl.innerHTML = buildFilterTreeHtml("layer");
  }

  function renderActiveFilterHud() {
    if (!PX.state.data || !MV.layerId) return;
    const ms = data().markers;
    const layerAll = ms.filter((m) => m.layer === MV.layerId);
    const layerShown = layerAll.filter(passesFilters);
    const filtered = isAnyFilterActive();
    const mFiltered = hasMarkerFilter();
    const q = mapQuery();

    // Other-layer match counts (when filtered)
    const otherLayerCounts = [];
    if (mFiltered && data().layers.length > 1) {
      const byL = {};
      for (const m of ms) {
        if (m.layer !== MV.layerId && passesFilters(m)) byL[m.layer] = (byL[m.layer] || 0) + 1;
      }
      for (const L of data().layers) {
        if (byL[L.id]) otherLayerCounts.push({ id: L.id, name: L.name, count: byL[L.id] });
      }
      otherLayerCounts.sort((a, b) => b.count - a.count);
    }

    // Popover header summary & reset button & other-layers footer
    const sumEl = $("mfp-summary");
    if (sumEl) {
      sumEl.textContent = filtered ? `${layerShown.length} / ${layerAll.length} shown` : `${layerAll.length} on map`;
    }
    $("mfp-reset")?.classList.toggle("hidden", !filtered);
    const otherEl = $("mfp-other-layers");
    if (otherEl) {
      if (otherLayerCounts.length) {
        otherEl.innerHTML = `<span>${layerShown.length ? "Also on:" : "Found on:"}</span>${otherLayerCounts
          .map((x) => `<button type="button" class="mfp-layer-jump" data-jump-layer="${esc(x.id)}">${esc(x.name)} (${x.count})</button>`)
          .join("")}`;
        otherEl.classList.remove("hidden");
      } else {
        otherEl.innerHTML = "";
        otherEl.classList.add("hidden");
      }
    }

    // HUD button state & active filter chips
    const btn = $("btn-map-filters");
    const badge = $("map-filter-badge");
    const chipsEl = $("map-active-filters");
    if (btn) btn.classList.toggle("active", filtered);

    if (!filtered) {
      badge?.classList.add("hidden");
      if (chipsEl) {
        chipsEl.innerHTML = "";
        chipsEl.classList.add("hidden");
      }
      positionFilterPopover();
      return;
    }

    // Collect enabled & disabled items to decide concise chips
    const cats = presentCategories();
    const enabledItems = [];
    let hiddenCount = 0;
    for (const cat of cats) {
      const st = catState(cat);
      const c = PX.CATEGORIES[cat];
      if (st === "on") {
        enabledItems.push({ kind: "cat", cat, label: PX.catLabel(cat), icon: c.icon, color: c.color });
      } else if (st === "off") {
        hiddenCount++;
      } else {
        for (const s of subList(cat)) {
          if (isSubOn(cat, s.key)) {
            enabledItems.push({ kind: "sub", cat, sub: s.key, label: s.label, icon: s.icon, color: c.color });
          } else {
            hiddenCount++;
          }
        }
      }
    }

    const chips = [];
    if (q) {
      chips.push(
        `<span class="maf-chip" style="--cc:var(--accent)"><span>🔍 “${esc(q)}”</span><span class="maf-chip-cnt">${layerShown.length}</span><button type="button" class="maf-chip-x" data-clear-query="1" aria-label="Clear keyword filter" title="Clear keyword filter">✕</button></span>`
      );
    }

    const catsFiltered = hiddenCats().size > 0 || hiddenSubs().size > 0;
    if (catsFiltered) {
      if (enabledItems.length === 0) {
        chips.push(`<button type="button" class="maf-reset" data-reset-all="1">All markers hidden · Show all</button>`);
      } else if (enabledItems.length <= 2) {
        for (const it of enabledItems) {
          const itemHere = layerShown.filter((m) => m.category === it.cat && (it.kind === "cat" || (m.sub || "") === it.sub)).length;
          const attr = it.kind === "sub" ? `data-rm-sub="${esc(it.sub)}" data-cat="${esc(it.cat)}"` : `data-rm-cat="${esc(it.cat)}"`;
          chips.push(
            `<span class="maf-chip" style="--cc:${it.color}"><span>${it.icon} ${esc(it.label)}</span><span class="maf-chip-cnt">${itemHere}</span><button type="button" class="maf-chip-x" ${attr} aria-label="Remove ${esc(it.label)} filter" title="Remove filter">✕</button></span>`
          );
        }
      } else if (enabledItems.length <= 3 && !q) {
        for (const it of enabledItems) {
          const itemHere = layerShown.filter((m) => m.category === it.cat && (it.kind === "cat" || (m.sub || "") === it.sub)).length;
          const attr = it.kind === "sub" ? `data-rm-sub="${esc(it.sub)}" data-cat="${esc(it.cat)}"` : `data-rm-cat="${esc(it.cat)}"`;
          chips.push(
            `<span class="maf-chip" style="--cc:${it.color}"><span>${it.icon} ${esc(it.label)}</span><span class="maf-chip-cnt">${itemHere}</span><button type="button" class="maf-chip-x" ${attr} aria-label="Remove ${esc(it.label)} filter" title="Remove filter">✕</button></span>`
          );
        }
      }
    }

    if (PX.state.hideFound) {
      chips.push(
        `<span class="maf-chip" style="--cc:var(--good)"><span>Hide found</span><button type="button" class="maf-chip-x" data-clear-hide-found="1" aria-label="Show found markers" title="Show found markers">✕</button></span>`
      );
    }

    if (layerShown.length === 0 && otherLayerCounts.length) {
      const top = otherLayerCounts[0];
      chips.push(
        `<button type="button" class="maf-jump-chip" data-jump-layer="${esc(top.id)}" title="Switch to ${esc(top.name)}">0 here · ${esc(top.name)} (${top.count}) →</button>`
      );
    }

    if (chips.length > 1 || (catsFiltered && enabledItems.length > 3)) {
      chips.push(`<button type="button" class="maf-reset" data-reset-all="1">Reset</button>`);
    }

    if (badge) {
      const badgeVal =
        q && !catsFiltered ? "1" : catsFiltered && enabledItems.length <= 3 ? String(enabledItems.length + (q ? 1 : 0)) : hiddenCount ? `${hiddenCount} off` : "1";
      badge.textContent = badgeVal;
      badge.classList.remove("hidden");
    }

    if (chipsEl) {
      chipsEl.innerHTML = chips.join("");
      chipsEl.classList.toggle("hidden", !chips.length);
    }
    positionFilterPopover();
  }

  function renderFilterUI() {
    renderFilterTrees();
    renderActiveFilterHud();
  }

  function renderCategories() {
    renderFilterUI();
  }

  function updateProgress() {
    const ms = data().markers.filter((m) => PX.CATEGORIES[m.category]?.count);
    const f = ms.filter((m) => PX.isFound(m.id)).length;
    $("progress-text").textContent = `${f} / ${ms.length} (${ms.length ? ((f / ms.length) * 100).toFixed(1) : 0}%)`;
    $("progress-bar-fill").style.width = `${ms.length ? (f / ms.length) * 100 : 0}%`;
  }

  // ---------------- Layers ----------------
  MV.onGameLoaded = () => {
    MV.init();
    MV.layerId = null;
    MV.history = [];
    MV._expandedCats = new Set();
    clearSearchInputs();
    MV.closeFilterPopover();
    updateHistoryBtn();
    populateLayerSelect();
    renderVersion();
    syncToggleCheckboxes();
    updateProgress();
    MV.loadLayer(data().layers[0].id, true);
  };

  MV.loadLayer = (id, fit) => {
    const L_ = MV.layer(id);
    MV.layerId = L_.id;
    if (MV._defMaxZoom == null) MV._defMaxZoom = MV.map.getMaxZoom();
    MV.map.setMaxZoom(L_.maxZoom ?? MV._defMaxZoom);
    $("layer-select").value = L_.id;
    if ($("map-layer-select")) $("map-layer-select").value = L_.id;
    if (MV.baseLayer) MV.map.removeLayer(MV.baseLayer);
    const bounds = L.latLngBounds(ll(0, 0), ll(L_.width, L_.height));
    const dv = PX.GAMES[PX.state.game]?.dataVer;
    if (L_.tiles) {
      const tileUrl = dv ? `${L_.tiles.url}?v=${dv}` : L_.tiles.url;
      MV.baseLayer = new FastTileLayer(tileUrl, {
        tileSize: L_.tiles.size,
        minNativeZoom: L_.tiles.minNativeZoom,
        maxNativeZoom: L_.tiles.maxNativeZoom,
        minZoom: -6,
        maxZoom: 4,
        noWrap: true,
        bounds,
        keepBuffer: TOUCH ? 1 : 2,
        updateWhenIdle: false,
        updateWhenZooming: false,
        updateInterval: TOUCH ? 280 : 150,
        className: "pixel-tiles",
        overlap: /^(sv|sword)$/.test(PX.state.game),
      });
    } else {
      const imgUrl = dv ? `${L_.image}?v=${dv}` : L_.image;
      MV.baseLayer = L.imageOverlay(imgUrl, bounds, { className: "pixel-tiles" });
    }
    $("leaflet-map").style.background = L_.bg || "";
    MV.baseLayer.addTo(MV.map);
    MV.map.setMaxBounds(bounds.pad(0.35));
    MV.updateMinZoom();
    renderZones();
    renderConnectors();
    renderLabels(true);
    renderMarkers(true);
    renderFilterUI();
    if (fit) MV.fit();
    updateZoomClass();
    MV.syncViewport(true);
  };

  MV.updateMinZoom = (skipInvalidate = false) => {
    if (!PX.state.data || !MV.layerId) return;
    const L_ = MV.layer();
    const el = MV.map.getContainer();
    if (!el.clientWidth || !el.clientHeight) return;
    if (!skipInvalidate) MV.map.invalidateSize();
    const fitZoom = MV.map.getBoundsZoom(L.latLngBounds(ll(0, 0), ll(L_.width, L_.height)), false);
    MV.map.setMinZoom(Math.min(fitZoom - 0.5, -1));
  };

  MV.onShown = () => {
    MV.map.invalidateSize();
    MV.updateMinZoom(true);
    if (MV.needsFit) MV.fit();
    updateZoomClass();
    MV.syncViewport(true);
  };

  MV.fit = () => {
    const L_ = MV.layer();
    const el = MV.map.getContainer();
    if (!el.clientWidth || !el.clientHeight) {
      MV.needsFit = true;
      return;
    }
    MV.needsFit = false;
    MV.map.invalidateSize();
    MV.map.fitBounds(L.latLngBounds(ll(0, 0), ll(L_.width, L_.height)), { animate: false, padding: [10, 10] });
  };

  MV.flyTo = (layerId, x, y, zoom = 0.5) => {
    if (layerId !== MV.layerId) MV.loadLayer(layerId, false);
    MV.map.setView(ll(x, y), zoom, { animate: true });
  };

  // ---------------- Zones / labels ----------------
  // A zone is its rectangle, or its outline when it has one (even-odd over all rings).
  const inZone = PX.inZone;

  function hitZone(x, y) {
    for (let i = MV.activeZones.length - 1; i >= 0; i--) if (inZone(MV.activeZones[i], x, y)) return MV.activeZones[i];
    return null;
  }

  function clearZoneHover() {
    if (!MV.hoveredZoneId) return;
    MV.hoveredZoneId = null;
    if (MV.hoverZoneRect) {
      MV.zoneLayer.removeLayer(MV.hoverZoneRect);
      MV.hoverZoneRect = null;
    }
    $("hud-zone-pill").classList.add("hidden");
    $("leaflet-map").classList.remove("zone-hover");
  }

  function updateZoneHover(x, y) {
    const z = hitZone(x, y);
    const id = z ? z.id : null;
    if (id === MV.hoveredZoneId) return;
    clearZoneHover();
    if (!z) return;
    MV.hoveredZoneId = id;
    const shape = z.poly ? L.polygon(z.poly.map((r) => [r.map(([px, py]) => ll(px, py))]), { smoothFactor: 1 }) : L.rectangle([ll(z.x, z.y), ll(z.x + z.w, z.y + z.h)]);
    MV.hoverZoneRect = shape.setStyle({
      color: "rgba(56, 189, 248, 0.7)",
      fillColor: "rgba(56, 189, 248, 0.1)",
      fillOpacity: 1,
      weight: 1,
    });
    Object.assign(shape.options, { interactive: false, renderer: MV.canvasRenderer });
    shape.addTo(MV.zoneLayer);
    $("hud-zone-name").textContent = z.name;
    $("hud-zone-pill").classList.remove("hidden");
    $("leaflet-map").classList.add("zone-hover");
  }

  function renderZones() {
    clearZoneHover();
    MV.zoneLayer.clearLayers();
    MV.activeZones = PX.state.showZones ? (MV.layer().zones || []).filter((z) => z.hasEncounters) : [];
  }

  // Dashed leader lines from an entrance to the inset area drawn next to it.
  // Hidden until you tap/click inside an inset area, on its entrance, or select a marker there.
  function renderConnectors() {
    MV.linkLayer.clearLayers();
  }

  MV.showLinksAt = (x, y) => {
    MV.linkLayer.clearLayers();
    const L_ = MV.layer();
    const near = 28 * Math.pow(2, -Math.min(MV.map.getZoom(), 0)); // ~28 screen px around a door
    const hits = (L_.connectors || []).filter((c) => {
      const [bx, by, bw, bh] = c.box;
      const inBox = x >= bx - 4 && x <= bx + bw + 4 && y >= by - 4 && y <= by + bh + 4;
      return inBox || Math.hypot(x - c.from[0], y - c.from[1]) <= near;
    });
    for (const c of hits) {
      const pts = [ll(c.from[0], c.from[1]), ll(c.to[0], c.to[1])];
      const [bx, by, bw, bh] = c.box;
      MV.linkLayer
        .addLayer(L.rectangle([ll(bx - 3, by - 3), ll(bx + bw + 3, by + bh + 3)], { color: "#fbbf24", weight: 2, fill: false, interactive: false, dashArray: "4 4" }))
        .addLayer(L.polyline(pts, { color: "#020617", weight: 6, opacity: 0.6, interactive: false }))
        .addLayer(L.polyline(pts, { color: "#fbbf24", weight: 3, opacity: 1, dashArray: "8 6", interactive: false, className: "conn-line" }))
        .addLayer(L.circleMarker(pts[0], { radius: 6, color: "#020617", weight: 2, fillColor: "#fbbf24", fillOpacity: 1, interactive: false }));
    }
    return hits.length;
  };

  function renderLabels(defer = false) {
    MV.labelLayer.clearLayers();
    MV.mountedLabels.clear();
    MV.activeLabels = [];
    if (!PX.state.showLabels) return;
    const L_ = MV.layer();
    // Layers with the game's own place names use those, not one label per encounter area.
    for (const p of L_.places || []) {
      const html = `<div class="zone-label ${p.small ? "sub" : "main"}">${esc(p.name)}</div>`;
      MV.activeLabels.push({ x: p.x, y: p.y, pos: ll(p.x, p.y), isSub: !!p.small, town: p.town, html, under: true });
    }
    const seen = new Set();
    for (const z of (L_.places ? [] : L_.zones) || []) {
      if (z.noLabel) continue; // shares its spot with another area's label
      // overworld: label route/city once; interiors: label each map at its top-left
      const name = z.name;
      const tl = L_.labels || z.inset;
      if (seen.has(name) && !tl) continue;
      seen.add(name);
      const x = tl ? z.x + 4 : z.x + z.w / 2;
      const y = tl ? z.y - 2 : z.y + z.h / 2;
      const isSub = !!(z.inset || / — |\b(B?\d+F|Roof|Room|Underwater)\b|Interior|Exterior|House|Gym$/.test(name));
      const html = `<div class="zone-label ${tl ? "tl" : ""} ${z.inset ? "sub inset" : isSub ? "sub" : "main"}">${esc(name)}</div>`;
      MV.activeLabels.push({ x, y, pos: ll(x, y), isSub, html });
    }
    if (!defer) MV.syncViewport(true);
  }

  // ---------------- Markers ----------------
  const SUB_ICONS = PX.SUB_ICONS;

  // Raid tables: [species, lowest star, highest star, best odds in %, 1 if Gigantamax]
  function denHtml(den) {
    const hideCaught = !!PX.state.encHideCaught;
    const showMatchups = !!PX.state.encShowMatchups;
    const sortKey = MV._denSort || "stars";
    const sortRows = (rows) => {
      const arr = [...rows];
      arr.sort((a, b) => {
        if (sortKey === "odds") return b[3] - a[3] || a[1] - b[1] || a[0].localeCompare(b[0]);
        if (sortKey === "uncaught") {
          const ca = PX.isCaught(a[0]) ? 1 : 0;
          const cb = PX.isCaught(b[0]) ? 1 : 0;
          return ca - cb || a[1] - b[1] || b[3] - a[3];
        }
        if (sortKey === "name") return a[0].localeCompare(b[0]);
        return a[1] - b[1] || a[2] - b[2] || b[3] - a[3];
      });
      return arr;
    };
    const row = ([sp, lo, hi, odds, gm]) => {
      const caught = PX.isCaught(sp);
      const weakBlock = PX.weakOf(sp, { tag: "div" });
      return `<div class="enc-card${caught ? " is-caught" : ""}${showMatchups ? " show-matchups" : ""}" data-caught-row="${esc(PX.norm(sp))}">
        <div class="enc-card-main">
          ${PX.caughtCheckHtml(sp)}
          <a href="#" class="enc-sprite-box dex-link" data-species="${esc(sp)}" tabindex="-1" aria-hidden="true">${PX.pokeIcon(sp)}</a>
          <div class="enc-info">
            <div class="enc-line1">
              <a href="#" class="enc-sp dex-link" data-species="${esc(sp)}">${esc(sp)}</a>
              <span class="enc-types">${PX.typeBadges(sp)}</span>
              ${gm ? `<span class="enc-badge rare">Gigantamax</span>` : ""}
            </div>
            <div class="enc-line2"><span class="enc-lv">up to ${odds}% odds</span></div>
          </div>
          <div class="enc-right">
            <span class="enc-rate">${lo === hi ? lo : `${lo}–${hi}`}★</span>
            <span class="enc-bar"><span class="enc-bar-fill" style="width:${Math.min(100, Math.max(8, odds))}%"></span></span>
          </div>
          ${weakBlock ? `<button type="button" class="enc-exp-btn" aria-expanded="${showMatchups}" title="Toggle type matchups">${PX.svg("chevron", 14)}</button>` : ""}
        </div>
        ${weakBlock ? `<div class="enc-matchup-pane">${weakBlock}</div>` : ""}
      </div>`;
    };
    const toolbar = `<div class="enc-toolbar">
      <div class="enc-tool-left">
        <button type="button" class="enc-tool-btn${hideCaught ? " active" : ""}" id="btn-enc-hide-caught" aria-pressed="${hideCaught}">${PX.svg("eyeOff", 13)}<span>Hide caught</span></button>
        <button type="button" class="enc-tool-btn${showMatchups ? " active" : ""}" id="btn-enc-matchups" aria-pressed="${showMatchups}">${PX.svg("shield", 13)}<span>Matchups</span></button>
      </div>
      <label class="enc-sort-wrap" title="Sort raid Pokémon">
        ${PX.svg("sort", 13)}
        <select id="sel-den-sort" class="enc-sort-select" aria-label="Sort raid Pokémon">
          <option value="stars"${sortKey === "stars" ? " selected" : ""}>Stars: Low-High</option>
          <option value="odds"${sortKey === "odds" ? " selected" : ""}>Best odds</option>
          <option value="uncaught"${sortKey === "uncaught" ? " selected" : ""}>Uncaught first</option>
          <option value="name"${sortKey === "name" ? " selected" : ""}>Name (A-Z)</option>
        </select>
      </label>
    </div>`;
    const groups = ["Common raids (red beam)", "Rare raids (purple beam)"]
      .map((t, i) => {
        const rows = den[i] == null ? null : PX.state.data.map.dens[den[i]];
        if (!rows) return "";
        const filtered = hideCaught ? rows.filter((r) => !PX.isCaught(r[0])) : rows;
        const list = sortRows(filtered);
        if (!list.length) return "";
        return `<div class="enc-group"><div class="enc-group-head"><span>${t}</span><span class="enc-group-count">${list.length}</span></div><div class="enc-list">${list.map(row).join("")}</div></div>`;
      })
      .join("");
    const body = groups || `<div class="enc-empty-state"><div class="enc-empty-ico">${PX.svg("check", 18)}</div><p>All Pokémon in this den are caught.</p><div class="enc-empty-actions"><button type="button" class="enc-empty-btn" data-enc-reset="caught">Show caught</button></div></div>`;
    return `<div id="den-mount" class="enc-explorer">${toolbar}<div class="enc-results">${body}</div></div>`;
  }

  function renderDenMount(den) {
    const mount = $("den-mount");
    if (!mount) return;
    const body = $("drawer-body");
    const st = body ? body.scrollTop : 0;
    mount.outerHTML = denHtml(den);
    if (body) body.scrollTop = st;
  }

  function markerVisual(m) {
    const c = PX.CATEGORIES[m.category] || { color: "#64748b", icon: "•" };
    let img = "";
    if (m.category === "item" || m.category === "tm" || m.category === "hidden_item") {
      img = m.icon || PX.itemIconUrl(m.title);
    } else if (m.category === "pokemon") {
      img = m.icon || PX.iconUrl(m.species || PX.speciesFromTitle(m.title));
    } else if (m.category === "master") {
      img = (m.party && m.party[0] && PX.iconUrl(m.party[0].species)) || m.sprite || "";
    } else if (m.trade && m.trade.receive) {
      img = PX.iconUrl(m.trade.receive) || m.sprite || "";
    } else if (m.giftNpc) {
      img = m.icon || PX.itemIconUrl(m.title);
    } else if (m.sprite) {
      img = m.sprite;
    }
    const fallbackIcon = (m.sub && SUB_ICONS[m.sub]) || c.icon;
    return { c: { ...c, icon: fallbackIcon }, img: PX.assetUrl(img) };
  }

  function isPortalMarker(m) {
    return m.category === "location" && m.targetPoint && m.targetPoint.layer && m.targetPoint.layer !== m.layer;
  }

  function isExitPortal(m) {
    return isPortalMarker(m) && (m.sub === "Exit" || /^Exit\b/i.test(m.title));
  }

  function isStoryBattle(m) {
    return m.category === "trainer" && /^(Story|Post-game|Isle of Armor|Crown Tundra)$/.test(m.sub || "");
  }

  function makeIcon(m) {
    const { c, img } = markerVisual(m);
    const found = PX.isFound(m.id);
    if (isPortalMarker(m)) {
      const isExit = isExitPortal(m);
      const rawName = (m.targetPoint && m.targetPoint.name) || m.title.replace(/^(Entrance:\s*|Exit to\s*)/i, "");
      const shortName = rawName.replace(/\s*\([^)]*\)$/, "").replace(/ City Gym$/, " Gym").replace(/ Island Gym$/, " Gym");
      const iconChar = isExit ? "↩" : /Cave|Moon|Tunnel|Victory|Seafoam/i.test(rawName) ? "⛰️" : /Forest/i.test(rawName) ? "🌲" : /Gym|Dojo|Stadium/i.test(rawName) ? "🏛️" : "🚪";
      return L.divIcon({
        className: "mk-wrap mk-portal-wrap",
        html: `<div class="mk cat-location portal ${isExit ? "portal-exit" : ""}" data-mid="${esc(m.id)}" style="--cc:#38bdf8"><span class="mk-emoji">${iconChar}</span><span class="portal-lbl">${esc(shortName)}</span></div>`,
        iconSize: [0, 0],
        iconAnchor: [0, 0],
      });
    }
    const hit = TOUCH ? 44 : 36;
    const inner = img
      ? `<img src="${esc(img)}" alt="" draggable="false" decoding="async" onerror="this.replaceWith(Object.assign(document.createElement('span'),{className:'mk-emoji',textContent:'${c.icon}'}))" />`
      : `<span class="mk-emoji">${c.icon}</span>`;
    const extraCls = [
      found ? "found" : "",
      m.category === "hidden_item" ? "hidden-item" : "",
      m.trade ? "has-trade" : "",
      isStoryBattle(m) ? "story-battle" : "",
      m.double ? "is-double" : "",
    ].filter(Boolean).join(" ");
    return L.divIcon({
      className: "mk-wrap",
      html: `<div class="mk cat-${m.category} ${extraCls}" data-mid="${esc(m.id)}" style="--cc:${c.color}">${inner}</div>`,
      iconSize: [hit, hit],
      iconAnchor: [hit / 2, hit / 2],
    });
  }

  function circleStyle(m, selected) {
    const c = PX.CATEGORIES[m.category] || { color: "#64748b" };
    const found = PX.isFound(m.id);
    // Layers with thousands of markers get small dots in the overview, or they would cover the map.
    const dense = MV.layer().farZoom != null && MV.map.getZoom() < -2.6;
    const story = isStoryBattle(m);
    return {
      radius: selected ? (TOUCH ? 8.5 : 7.5) : dense ? (story ? 3.2 : 2.2) : TOUCH ? 6 : 5,
      color: selected ? "#ffffff" : "#000000",
      weight: selected ? 2.5 : dense ? 0.5 : 1.5,
      fillColor: found ? "#64748b" : story ? "#f97316" : c.color,
      fillOpacity: found ? 0.55 : 0.95,
    };
  }

  function bindMarkerEvents(lm, m) {
    if (!TOUCH) {
      const tipTitle = m.spawns && m.spawns.length > 1 ? `${m.title} (+${m.spawns.length - 1} more)` : m.title;
      lm.bindTooltip(
        `<b>${esc(tipTitle)}</b><br><span>${esc(PX.catLabel(m.category))}${m.double ? " · Double Battle" : ""} · ${esc(m.map || "")}</span>`,
        { direction: "top", offset: [0, lm._isCanvas ? -6 : -14], className: "mk-tip", opacity: 1 }
      );
    }
    lm.on("click", (e) => {
      if (Date.now() < MV._suppressClickUntil) return;
      if (MV._longPressedId === m.id) {
        MV._longPressedId = null;
        return;
      }
      const hitVisible = !lm._isCanvas && e?.originalEvent?.target?.closest?.(".mk[data-mid]");
      const isMouse = e?.originalEvent?.pointerType === "mouse" || !TOUCH;
      if (e && e.containerPoint && (!hitVisible || !isMouse)) {
        const bestId = findMarkerAtPoint(e.containerPoint.x, e.containerPoint.y, hitRadius(!isMouse), hitVisible ? m.id : null);
        if (bestId) {
          MV.selectMarker(bestId);
          return;
        }
      }
      MV.selectMarker(m.id);
    });
    lm.on("contextmenu", (e) => {
      L.DomEvent.preventDefault(e);
      if (PX.CATEGORIES[m.category]?.count) {
        PX.toggleFound(m.id);
        refreshMarker(m.id);
      }
    });
  }

  const baseZIndex = (m) => (isPortalMarker(m) ? 300 : m.category === "gym" ? 200 : isStoryBattle(m) ? 120 : m.category === "master" ? 100 : 0);

  function createDomMarker(m) {
    const lm = L.marker(ll(m.x, m.y), { icon: makeIcon(m), riseOnHover: !TOUCH, keyboard: false, zIndexOffset: baseZIndex(m) });
    lm._m = m;
    lm._isCanvas = false;
    bindMarkerEvents(lm, m);
    return lm;
  }

  function createCanvasMarker(m) {
    const lm = L.circleMarker(ll(m.x, m.y), {
      ...circleStyle(m, m.id === MV.selectedId),
      renderer: MV.canvasRenderer,
      interactive: true,
      bubblingMouseEvents: false,
    });
    lm._m = m;
    lm._isCanvas = true;
    bindMarkerEvents(lm, m);
    return lm;
  }

  function passesFilters(m) {
    const g = PX.state.game;
    if (PX.state.hiddenCats[g]?.has(m.category)) return false;
    if (PX.state.hiddenSubs[g]?.has(PX.subKeyId(m.category, m.sub || ""))) return false;
    if (PX.state.hideFound && PX.isFound(m.id)) return false;
    const q = mapQuery();
    if (q && !PX.markerMatchesQuery(m, q)) return false;
    return true;
  }

  // the open marker stays on the map even when its category or "Hide found" would filter it out
  function syncForced() {
    const drop = MV._forcedId;
    if (drop && drop !== MV.selectedId) {
      MV._forcedId = null;
      const m = PX.state.data.markersById[drop];
      if (!m || !passesFilters(m)) dropMarker(drop);
    }
    const sel = MV.selectedId && PX.state.data.markersById[MV.selectedId];
    if (!sel || sel.layer !== MV.layerId || MV.activeMarkers.includes(sel)) return;
    MV._forcedId = sel.id;
    MV.activeMarkers.push(sel);
    MV.syncViewport();
  }
  function dropMarker(id) {
    MV.activeMarkers = MV.activeMarkers.filter((x) => x.id !== id);
    const lm = MV.leafletMarkers[id];
    if (lm) {
      MV.markerLayer.removeLayer(lm);
      delete MV.leafletMarkers[id];
    }
  }

  function renderMarkers(defer = false) {
    MV.markerLayer.clearLayers();
    MV.leafletMarkers = {};
    MV.mountedZoomMode = null;
    const filtered = hasMarkerFilter();
    MV.activeMarkers = data().markers.filter((m) => m.layer === MV.layerId && (passesFilters(m) || m.id === MV._forcedId));
    const el = $("leaflet-map");
    if (el) {
      el.classList.toggle("is-filtered", filtered);
      el.classList.toggle("is-filtered-dom", filtered && MV.activeMarkers.length <= 80);
    }
    if (!defer) MV.syncViewport(true);
  }

  MV.syncViewport = (force = false) => {
    const el = MV.map && MV.map.getContainer();
    if (!el || !el.clientWidth || !el.clientHeight || !MV.layerId) return;
    const b = MV.map.getBounds();
    const z = MV.map.getZoom();
    const far = z < farZoom();
    const hideSub = z < -1.2;
    const addRect = boundsRect(b, TOUCH ? 0.3 : 0.45);
    const keepRect = boundsRect(b, TOUCH ? 0.55 : 0.75);
    MV.safeBounds = boundsRect(b, TOUCH ? 0.15 : 0.25);

    // 1. Markers (far zoom renders non-gym dots on single canvas; mid/near culls DOM markers to viewport)
    // When actively filtered to a small set, show full DOM markers and keep location markers visible at far zoom.
    const filtered = hasMarkerFilter();
    const forceDom = filtered && MV.activeMarkers.length <= 80;
    const useCanvas = far && !forceDom;
    // Entrance pills would cover a layer of small, separate areas, so it can hide them until you zoom in.
    const pills = z >= (MV.layer().pillZoom ?? -Infinity);
    const mode =
      (!useCanvas ? "near" : MV.layer().farZoom != null && z < -2.6 ? "dense" : "far") +
      (pills ? "" : " nopills") +
      (filtered ? " flt" : "");
    let needHighlight = false;
    if (force || MV.mountedZoomMode !== mode) {
      MV.markerLayer.clearLayers();
      MV.leafletMarkers = {};
      MV.mountedZoomMode = mode;
      MV._highlightedId = null;
      needHighlight = true;
    } else {
      for (const id of Object.keys(MV.leafletMarkers)) {
        const lm = MV.leafletMarkers[id];
        const m = lm._m;
        const hideFarLoc = useCanvas && !filtered && m && m.category === "location" && (!isPortalMarker(m) || isExitPortal(m));
        if (!m || hideFarLoc || (id !== MV.selectedId && !inRect(m.x, m.y, keepRect))) {
          MV.markerLayer.removeLayer(lm);
          delete MV.leafletMarkers[id];
        }
      }
    }
    for (const m of MV.activeMarkers) {
      const keepPortalFar = pills && isPortalMarker(m) && !isExitPortal(m);
      if (useCanvas && !filtered && m.category === "location" && !keepPortalFar) continue;
      if (MV.leafletMarkers[m.id]) continue;
      if (m.id !== MV.selectedId && !inRect(m.x, m.y, addRect)) continue;
      const lm = useCanvas && m.category !== "gym" && !keepPortalFar ? createCanvasMarker(m) : createDomMarker(m);
      lm.addTo(MV.markerLayer);
      MV.leafletMarkers[m.id] = lm;
      if (m.id === MV.selectedId) needHighlight = true;
    }
    if (MV.selectedId && (needHighlight || MV._highlightedId !== MV.selectedId)) highlight(MV.selectedId);

    // 2. Labels (cull to padded viewport and skip hidden sub-labels when zoomed out)
    for (const [idx, lm] of MV.mountedLabels) {
      const lb = MV.activeLabels[idx];
      if (!lb || (hideSub && lb.isSub) || (z < -2.6 && lb.town) || !inRect(lb.x, lb.y, keepRect)) {
        MV.labelLayer.removeLayer(lm);
        MV.mountedLabels.delete(idx);
      }
    }
    for (let i = 0; i < MV.activeLabels.length; i++) {
      const lb = MV.activeLabels[i];
      if (hideSub && lb.isSub) continue;
      if (z < -2.6 && lb.town) continue;
      if (MV.mountedLabels.has(i)) continue;
      if (!inRect(lb.x, lb.y, addRect)) continue;
      const icon = L.divIcon({ className: "zone-label-wrap", html: lb.html, iconSize: null });
      const lm = L.marker(lb.pos, { icon, interactive: false, keyboard: false, zIndexOffset: lb.under ? -100000 : 0 }).addTo(MV.labelLayer);
      MV.mountedLabels.set(i, lm);
    }
  };

  function refreshMarker(id) {
    const lm = MV.leafletMarkers[id];
    const m = PX.state.data.markersById[id];
    if (!m) return;
    if (PX.state.hideFound && PX.isFound(id)) {
      if (MV._forcedId === id) MV._forcedId = null;
      dropMarker(id);
      return;
    }
    if (!lm) {
      // unmarked while "Hide found" is on: put it back
      if (m.layer === MV.layerId && !MV.activeMarkers.includes(m) && (passesFilters(m) || id === MV.selectedId)) {
        if (!passesFilters(m)) MV._forcedId = id;
        MV.activeMarkers.push(m);
        MV.syncViewport();
      }
      return;
    }
    if (lm._isCanvas) lm.setStyle(circleStyle(m, MV.selectedId === id));
    else lm.setIcon(makeIcon(m));
    if (MV.selectedId === id) highlight(id);
  }

  function clearHighlight() {
    document.querySelectorAll(".mk.selected").forEach((e) => e.classList.remove("selected"));
    if (MV._highlightedId) {
      const prev = MV.leafletMarkers[MV._highlightedId];
      if (prev) {
        if (prev._isCanvas && prev._m) prev.setStyle(circleStyle(prev._m, false));
        else if (prev.setZIndexOffset) prev.setZIndexOffset(baseZIndex(prev._m));
      }
      MV._highlightedId = null;
    }
  }

  function highlight(id) {
    clearHighlight();
    const lm = MV.leafletMarkers[id];
    if (!lm) return;
    MV._highlightedId = id;
    if (lm._isCanvas && lm._m) {
      lm.setStyle(circleStyle(lm._m, true));
      lm.bringToFront();
    } else if (lm._icon) {
      lm._icon.querySelector(".mk")?.classList.add("selected");
      if (lm.setZIndexOffset) lm.setZIndexOffset(1000);
    }
  }

  // ---------------- History ----------------
  function pushHistory() {
    if (!MV.map || !MV.layerId) return;
    MV.history.push({ layer: MV.layerId, center: MV.map.getCenter(), zoom: MV.map.getZoom() });
    if (MV.history.length > 30) MV.history.shift();
    updateHistoryBtn();
  }
  MV.pushHistory = pushHistory;
  function popHistory() {
    const h = MV.history.pop();
    if (!h) return;
    if (h.layer !== MV.layerId) MV.loadLayer(h.layer, false);
    MV.map.setView(h.center, h.zoom);
    updateHistoryBtn();
  }
  function updateHistoryBtn() {
    $("btn-back-camera").classList.toggle("hidden", !MV.history.length);
  }

  function markerPokemonChoices(m) {
    if (m.category !== "pokemon") return [];
    if (m.spawns && m.spawns.length) {
      return m.spawns.map((s) =>
        typeof s === "string" ? { species: s, level: m.level ?? null } : { species: s.species, level: s.level ?? m.level ?? null }
      );
    }
    if (m.gives && m.gives.length > 1) {
      return m.gives.map((sp) => ({ species: sp, level: m.level ?? null }));
    }
    const sp = m.species || PX.speciesFromTitle(m.title);
    return sp ? [{ species: sp, level: m.level ?? null }] : [];
  }

  function monDetailHtml(sp) {
    const p = PX.species(sp);
    if (!p) return "";
    return `<div class="drawer-section mon-card">
      <img class="front-sprite" src="${esc(PX.frontUrl(p.name))}" alt="" />
      <div><div class="mon-card-head"><a href="#" class="dex-link big" data-species="${esc(p.name)}">#${p.nat} ${esc(p.name)} →</a>${PX.caughtCheckHtml(p.name)}</div>
      <div>${p.types.map((t) => PX.typeBadge(t)).join("")}</div>
      <div class="muted small">BST ${p.bst} · ${esc(p.abilities.join(" / "))}</div></div></div>
      <div class="drawer-section">${PX.matchupHtml(p.types)}</div>`;
  }

  // ---------------- Detail drawer ----------------
  MV.selectMarker = (id, fly = false, pickSpecies = null) => {
    const m = PX.state.data.markersById[id];
    if (!m) return;
    MV.selectedId = id;
    MV._zoneOpen = null;
    if (m.layer === MV.layerId || fly) setTimeout(() => MV.showLinksAt(m.x, m.y), fly ? 50 : 0);
    if (fly) {
      pushHistory();
      MV.flyTo(m.layer, m.x, m.y, Math.max(MV.map.getZoom(), 0));
      syncForced();
      setTimeout(() => highlight(id), 50);
    } else {
      syncForced();
      highlight(id);
    }
    const c = PX.CATEGORIES[m.category] || { label: m.category, color: "#64748b", icon: "•" };
    const { img } = markerVisual(m);
    const choices = markerPokemonChoices(m);
    const hasPicker = choices.length > 1;
    let activeIdx = 0;
    if (hasPicker) {
      const targetNorm = pickSpecies ? PX.norm(pickSpecies) : PX.norm(m.species || "");
      const foundIdx = targetNorm ? choices.findIndex((ch) => PX.norm(ch.species) === targetNorm) : -1;
      if (foundIdx >= 0) activeIdx = foundIdx;
    }
    const activeChoice = choices[activeIdx] || null;
    const isOverworldMulti = !!(m.spawns && m.spawns.length > 1);
    const heroImg =
      m.trade && m.sprite
        ? PX.assetUrl(m.sprite)
        : hasPicker && activeChoice
        ? PX.assetUrl(PX.iconUrl(activeChoice.species)) || img
        : img;
    const heroTitle =
      isOverworldMulti && activeChoice
        ? `${activeChoice.species}${activeChoice.level != null ? ` (Lv. ${activeChoice.level})` : ""}`
        : m.title;
    const heroLevel = hasPicker && activeChoice && activeChoice.level != null ? activeChoice.level : m.level;
    let html = `<div class="drawer-hero">
      ${m.trainerPic ? `<img class="trainer-pic" src="${esc(m.trainerPic)}" alt="" onerror="this.remove()"/>` : heroImg ? `<img class="hero-icon" id="drawer-hero-icon" src="${esc(heroImg)}" alt="" onerror="this.remove()"/>` : ""}
      <div><div class="drawer-title" id="drawer-hero-title">${esc(heroTitle)}</div>
      <div class="drawer-meta"><a href="#" class="zone-jump" data-layer="${esc(m.layer)}">📍 ${esc(m.map || "")}</a>${m.sub ? ` <span class="pill">${esc(m.sub)}</span>` : ""}${heroLevel != null ? ` <span class="pill" id="drawer-hero-level">Lv. ${esc(heroLevel)}</span>` : ""}${m.tera ? ` <span class="tera-pill">Tera ${PX.typeBadge(m.tera, true)}</span>` : ""}${m.badge ? ` <span class="pill">${esc(m.badge)}</span>` : ""}${m.double ? ` <span class="pill warn">Double Battle</span>` : ""}</div></div></div>`;

    if (m.details) {
      const detailsText =
        isOverworldMulti && /^Seen here in the overworld: .+, depending on your progress\.$/.test(m.details)
          ? "One of these Pokémon can appear here in the overworld, depending on weather and progress."
          : m.details;
      html += `<p class="drawer-details">${esc(detailsText)}</p>`;
    }
    if (m.items && m.items.length && m.party) html += `<div class="drawer-sub">Uses items: ${m.items.map(esc).join(", ")}</div>`;

    if (m.trade || (m.trades && m.trades.length)) {
      const trList = m.trades && m.trades.length ? m.trades : [m.trade];
      const renderSide = (spName, subLabel) => {
        const p = PX.species(spName);
        if (!p) return `<div class="trade-side"><span class="trade-any">✨</span><div class="trade-sp">${esc(spName)}</div>${subLabel ? `<div class="muted small">${esc(subLabel)}</div>` : ""}</div>`;
        return `<div class="trade-side">
          ${PX.pokeIcon(p.name, "poke-icon lg")}
          <div class="trade-sp"><a href="#" class="dex-link" data-species="${esc(p.name)}">${esc(p.name)}</a></div>
          ${subLabel ? `<div class="muted small">${esc(subLabel)}</div>` : ""}
          <div class="pm-types">${p.types.map((t) => PX.typeBadge(t, true)).join("")}</div>
        </div>`;
      };
      html += `<div class="drawer-section"><div class="section-label">In-Game Pokémon Trade</div>`;
      for (const tr of trList) {
        const verTag = tr.ver ? `<span class="ver-pill ${tr.ver.toLowerCase()} on">${esc(tr.ver)}</span>` : "";
        const giveSub = tr.giveNote || "";
        const recvSub = tr.nickname ? `"${tr.nickname}"` : "";
        const metaPills = [];
        if (tr.item) metaPills.push(`<span class="trade-pill">${PX.img(PX.itemIconUrl(tr.item), "item-icon")}<span>Holds ${esc(tr.item)}</span></span>`);
        if (tr.nature) metaPills.push(`<span class="pill">${esc(tr.nature)} nature</span>`);
        if (tr.ot) metaPills.push(`<span class="pill">OT: ${esc(tr.ot)}</span>`);
        if (tr.note) metaPills.push(`<span class="pill unlock">${esc(tr.note)}</span>`);
        const recvP = PX.species(tr.receive);
        html += `<div class="trade-card">
          ${verTag ? `<div class="trade-ver">${verTag}</div>` : ""}
          <div class="trade-row">
            ${renderSide(tr.give, giveSub ? `Give · ${giveSub}` : "You give")}
            <div class="trade-arrow" aria-hidden="true">⇄</div>
            ${renderSide(tr.receive, recvSub ? `Receive · ${recvSub}` : "You receive")}
          </div>
          ${metaPills.length ? `<div class="trade-meta">${metaPills.join("")}</div>` : ""}
          ${recvP ? PX.weakHtml(recvP.types) : ""}
        </div>`;
      }
      html += `</div>`;
    }

    if (m.tutorMoves && m.tutorMoves.length) {
      html += `<div class="drawer-section"><div class="section-label">Moves taught (${m.tutorMoves.length})</div><div class="tutor-list">${m.tutorMoves
        .map((tm) => {
          const mvName = typeof tm === "string" ? tm : tm.move;
          const cost = typeof tm === "string" ? "" : tm.cost;
          const mv = PX.move(mvName);
          const tc = mv ? PX.TYPE_COLORS[mv.type] : "#475569";
          const tip = mv ? `${mv.type} · ${mv.cat}${mv.power ? " · " + mv.power + " pow" : ""}${mv.acc ? " · " + mv.acc + "%" : ""}` : "";
          return `<div class="tutor-row"><span class="move-chip" style="--tc:${tc}" title="${esc(tip)}">${esc(mvName)}</span>${mv ? `<span class="muted small">${esc(mv.type)}${mv.power ? ` · ${mv.power}` : ""}</span>` : ""}${cost ? `<span class="tutor-cost">${esc(cost)}</span>` : ""}</div>`;
        })
        .join("")}</div></div>`;
    }

    if (m.party && m.party.length) {
      html += PX.teamTabsHtml(m);
      // quick weakness summary of the team
      const types = {};
      for (const mon of m.party) {
        const p = PX.species(mon.species);
        if (!p) continue;
        const d = PX.defensive(p.types);
        for (const t of PX.activeTypes()) if (d[t] > 1) types[t] = (types[t] || 0) + 1;
      }
      const top = Object.entries(types).sort((a, b) => b[1] - a[1]).slice(0, 5);
      if (top.length)
        html += `<div class="drawer-section"><div class="section-label">Hits most of this team super-effectively</div><div class="matchup-types">${top
          .map(([t, n]) => `${PX.typeBadge(t, true)}<small class="muted">×${n}</small>`)
          .join(" ")}</div></div>`;
    }

    if (m.den) html += denHtml(m.den);
    if (m.shop && m.shop.length) {
      const shopTitle = m.sub === "Prize Exchange" ? "Prize exchange" : "Shop inventory";
      html += `<div class="drawer-section"><div class="section-label">${shopTitle}</div><div class="shop-list">${m.shop
        .map((s) => {
          const iconUrl = s.icon || (s.species ? PX.iconUrl(s.species) : PX.itemIconUrl(s.name));
          const labelHtml = s.species
            ? `<a href="#" class="dex-link" data-species="${esc(s.species)}">${PX.shopName(s.name)}</a>`
            : `<span>${PX.shopName(s.name)}${s.note ? ` <small class="shop-tag">${esc(s.note)}</small>` : ""}</span>`;
          const priceHtml = s.priceText ? esc(s.priceText) : `₽${s.price}`;
          return `<div class="shop-row">${PX.img(iconUrl, s.species ? "poke-icon sm" : "item-icon")}${labelHtml}<span class="price">${priceHtml}</span></div>`;
        })
        .join("")}</div></div>`;
    }

    if (m.category === "pokemon") {
      if (hasPicker) {
        const pickerLabel = isOverworldMulti ? `Possible Pokémon (${choices.length})` : `Choose Pokémon (${choices.length})`;
        html += `<div class="drawer-section mon-picker" id="mon-picker">
          <div class="mon-picker-head">
            <span class="section-label">${esc(pickerLabel)}</span>
            <span class="mon-picker-hint">Select to inspect</span>
          </div>
          <div class="mon-pick-grid" role="tablist" aria-label="Possible Pokémon">
            ${choices
              .map((ch, i) => {
                const caught = PX.isCaught(ch.species);
                const k = PX.norm(ch.species);
                return `<button type="button" class="mon-pick-btn${i === activeIdx ? " active" : ""}${caught ? " is-caught" : ""}" role="tab" aria-selected="${i === activeIdx}" data-pick-idx="${i}" data-caught-row="${esc(k)}">
                  ${PX.pokeIcon(ch.species, "poke-icon sm")}
                  <span class="mon-pick-text">
                    <span class="mon-pick-name">${esc(ch.species)}</span>
                    ${ch.level != null ? `<span class="mon-pick-lv">Lv. ${esc(ch.level)}</span>` : ""}
                  </span>
                  <span class="mon-pick-caught" title="Caught" aria-hidden="true">✓</span>
                </button>`;
              })
              .join("")}
          </div>
        </div>
        <div id="mon-detail-mount">${monDetailHtml(activeChoice.species)}</div>`;
      } else if (activeChoice) {
        html += monDetailHtml(activeChoice.species);
      }
    }

    const tgt = m.target || m.targetPoint;
    if (tgt) {
      html += `<button class="primary-btn" id="btn-go-target">Go to ${esc(tgt.name || m.title)} →</button>`;
    }
    if (PX.CATEGORIES[m.category]?.count) {
      const f = PX.isFound(m.id);
      html += `<button class="found-btn ${f ? "is-found" : ""}" id="btn-found">${f ? "✓ Found — click to unmark" : "Mark as found"}</button>
        <div class="muted small center">Tip: ${TOUCH ? "long-press" : "right-click"} a marker to toggle found</div>`;
    }
    html += `<button class="ghost-btn" id="btn-copy-link">🔗 Copy link to this marker</button>`;

    PX.openDrawer(`${c.icon} ${esc(PX.catLabel(m.category))}`, html, c.color);
    const body = $("drawer-body");
    const bf = $("btn-found");
    if (bf)
      bf.addEventListener("click", () => {
        const on = PX.toggleFound(m.id);
        bf.classList.toggle("is-found", on);
        bf.textContent = on ? "✓ Found — click to unmark" : "Mark as found";
        refreshMarker(m.id);
      });
    const bt = $("btn-go-target");
    if (bt && tgt)
      bt.addEventListener("click", () => {
        pushHistory();
        MV.flyTo(tgt.layer, tgt.x, tgt.y, 0.5);
        PX.closeDrawer();
      });
    let selectedIdx = activeIdx;
    const picker = $("mon-picker");
    if (picker && hasPicker) {
      picker.addEventListener("click", (e) => {
        const btn = e.target.closest(".mon-pick-btn");
        if (!btn) return;
        const idx = +btn.dataset.pickIdx;
        const ch = choices[idx];
        if (!ch || idx === selectedIdx) return;
        selectedIdx = idx;
        picker.querySelectorAll(".mon-pick-btn").forEach((b) => {
          const on = b === btn;
          b.classList.toggle("active", on);
          b.setAttribute("aria-selected", String(on));
        });
        const mount = $("mon-detail-mount");
        if (mount) mount.innerHTML = monDetailHtml(ch.species);
        const hIcon = $("drawer-hero-icon");
        if (hIcon) {
          const nextUrl = PX.assetUrl(PX.iconUrl(ch.species));
          if (nextUrl) hIcon.src = nextUrl;
        }
        if (isOverworldMulti) {
          const hTitle = $("drawer-hero-title");
          if (hTitle) hTitle.textContent = `${ch.species}${ch.level != null ? ` (Lv. ${ch.level})` : ""}`;
        }
        const hLv = $("drawer-hero-level");
        if (hLv && ch.level != null) hLv.textContent = `Lv. ${ch.level}`;
      });
    }
    $("btn-copy-link").addEventListener("click", () => {
      const spParam = hasPicker && choices[selectedIdx] && selectedIdx !== 0 ? `&sp=${encodeURIComponent(choices[selectedIdx].species)}` : "";
      const url = `${location.origin}${location.pathname}#/${PX.state.game}/map?m=${encodeURIComponent(m.id)}${spParam}`;
      const copied = navigator.clipboard ? navigator.clipboard.writeText(url) : Promise.reject(new Error("no clipboard"));
      copied.then(
        () => PX.toast("Link copied"),
        () => PX.toast("Could not copy the link")
      );
    });
    body.querySelector(".zone-jump")?.addEventListener("click", (e) => {
      e.preventDefault();
      MV.flyTo(m.layer, m.x, m.y, Math.max(MV.map.getZoom(), 0));
    });
  };

  function bindDrawerControls() {
    const body = $("drawer-body");
    if (!body || body._encBound) return;
    body._encBound = true;

    const rerenderActive = () => {
      if (MV._zoneOpen && PX.state.data && PX.state.data.zonesById) {
        const z = PX.state.data.zonesById[MV._zoneOpen];
        if (z) renderZoneEncounters(z);
      } else if (MV.selectedId && PX.state.data && PX.state.data.markersById) {
        const m = PX.state.data.markersById[MV.selectedId];
        if (m && m.den) renderDenMount(m.den);
      }
    };

    body.addEventListener("click", (e) => {
      const expBtn = e.target.closest(".enc-exp-btn");
      if (expBtn) {
        e.preventDefault();
        e.stopPropagation();
        const card = expBtn.closest(".enc-card");
        if (card) {
          const open = card.classList.toggle("show-matchups");
          expBtn.setAttribute("aria-expanded", String(open));
        }
        return;
      }

      const wBtn = e.target.closest("[data-enc-weather], [data-pick-weather]");
      if (wBtn) {
        e.preventDefault();
        e.stopPropagation();
        const val = wBtn.dataset.encWeather !== undefined ? wBtn.dataset.encWeather : wBtn.dataset.pickWeather;
        const g = PX.state.game;
        PX.state.encWeather = PX.state.encWeather || {};
        PX.state.encWeather[g] = val || "";
        PX.savePrefs();
        rerenderActive();
        return;
      }

      const mBtn = e.target.closest("[data-enc-method]");
      if (mBtn) {
        e.preventDefault();
        MV._zoneMethod = mBtn.dataset.encMethod || "all";
        rerenderActive();
        return;
      }

      const hideBtn = e.target.closest("#btn-enc-hide-caught");
      if (hideBtn) {
        e.preventDefault();
        PX.state.encHideCaught = !PX.state.encHideCaught;
        PX.savePrefs();
        rerenderActive();
        return;
      }

      const muBtn = e.target.closest("#btn-enc-matchups");
      if (muBtn) {
        e.preventDefault();
        PX.state.encShowMatchups = !PX.state.encShowMatchups;
        PX.savePrefs();
        muBtn.classList.toggle("active", PX.state.encShowMatchups);
        muBtn.setAttribute("aria-pressed", String(PX.state.encShowMatchups));
        body.querySelectorAll(".enc-card").forEach((c) => {
          c.classList.toggle("show-matchups", PX.state.encShowMatchups);
          const b = c.querySelector(".enc-exp-btn");
          if (b) b.setAttribute("aria-expanded", String(PX.state.encShowMatchups));
        });
        return;
      }

      const lockBtn = e.target.closest("#btn-enc-hide-locked");
      if (lockBtn) {
        e.preventDefault();
        PX.state.encHideLocked = !PX.state.encHideLocked;
        PX.savePrefs();
        rerenderActive();
        return;
      }

      const resetBtn = e.target.closest("[data-enc-reset]");
      if (resetBtn) {
        e.preventDefault();
        const what = resetBtn.dataset.encReset;
        if (what === "caught") {
          PX.state.encHideCaught = false;
          PX.savePrefs();
        } else if (what === "weather") {
          PX.state.encWeather = PX.state.encWeather || {};
          PX.state.encWeather[PX.state.game] = "";
          PX.savePrefs();
        } else if (what === "method") {
          MV._zoneMethod = "all";
        }
        rerenderActive();
      }
    });

    body.addEventListener("change", (e) => {
      if (e.target.id === "sel-enc-sort") {
        PX.state.encSort = e.target.value;
        PX.savePrefs();
        rerenderActive();
      } else if (e.target.id === "sel-den-sort") {
        MV._denSort = e.target.value;
        rerenderActive();
      }
    });
  }

  function syncZoneCaughtCount() {
    const el = $("zone-caught-count");
    const fill = $("zone-caught-fill");
    const remEl = $("zone-rem-count");
    if (!el || !MV._zoneOpen || !PX.state.data) return;
    const z = PX.state.data.zonesById && PX.state.data.zonesById[MV._zoneOpen];
    if (!z) return;
    const keys = PX.zoneEncounterSpecies(z, PX.state.ver);
    if (!keys.length) {
      el.textContent = "";
      el.classList.remove("all-caught");
      if (fill) fill.style.width = "0%";
      if (remEl) remEl.textContent = "";
      return;
    }
    const caughtSet = PX.caught();
    const got = keys.filter((k) => caughtSet.has(k)).length;
    const pct = Math.round((got / keys.length) * 100);
    el.textContent = `${got} / ${keys.length} caught`;
    el.classList.toggle("all-caught", got === keys.length);
    if (fill) fill.style.width = `${pct}%`;
    if (remEl) remEl.textContent = got === keys.length ? "Complete" : `${keys.length - got} remaining`;
  }

  function renderZoneEncounters(z) {
    const mount = $("zone-enc-mount");
    if (!mount) return;
    const body = $("drawer-body");
    const st = body ? body.scrollTop : 0;
    const prevOtherOpen = !!mount.querySelector(".enc-unavail-det[open]");
    mount.innerHTML = PX.encounterHtml(z, PX.state.ver, { method: MV._zoneMethod || "all" });
    if (prevOtherOpen) {
      const det = mount.querySelector(".enc-unavail-det");
      if (det) det.open = true;
    }
    syncZoneCaughtCount();
    if (body) body.scrollTop = st;
  }

  MV.openZone = (zoneId, fly = false) => {
    const d = PX.state.data;
    let z = null,
      L_ = null;
    for (const l of d.map.layers) {
      const f = (l.zones || []).find((zz) => zz.id === zoneId);
      if (f) {
        z = f;
        L_ = l;
        break;
      }
    }
    if (!z) return;
    if (fly) {
      pushHistory();
      if (L_.id !== MV.layerId) MV.loadLayer(L_.id, false);
      MV.map.fitBounds(L.latLngBounds(ll(z.x, z.y), ll(z.x + z.w, z.y + z.h)), { maxZoom: 0.5, padding: [40, 40] });
    }
    if (MV._zoneOpen !== zoneId) MV._zoneMethod = "all";
    MV._zoneOpen = zoneId;
    MV.selectedId = null;
    syncForced();
    const zm = d.map.markers.filter((m) => m.layer === L_.id && inZone(z, m.x, m.y) && PX.CATEGORIES[m.category]?.count);
    const zNpcs = d.map.markers.filter((m) => m.layer === L_.id && inZone(z, m.x, m.y) && m.category === "npc");
    const vers = d.map.meta.versions || [];
    const encKeys = PX.zoneEncounterSpecies(z, PX.state.ver);
    const encCaught = encKeys.filter((k) => PX.caught().has(k)).length;
    const encPct = encKeys.length ? Math.round((encCaught / encKeys.length) * 100) : 0;

    let html = `<div class="zone-head-block">
      <h2 class="zone-title">${esc(z.name)}</h2>`;
    if (encKeys.length) {
      html += `<div class="zone-prog">
        <div class="zone-prog-row">
          <span id="zone-caught-count" class="zone-prog-main${encCaught === encKeys.length ? " all-caught" : ""}">${encCaught} / ${encKeys.length} caught</span>
          <span id="zone-rem-count" class="zone-prog-rem">${encCaught === encKeys.length ? "Complete" : `${encKeys.length - encCaught} remaining`}</span>
        </div>
        <div class="zone-prog-track"><div id="zone-caught-fill" class="zone-prog-fill" style="width:${encPct}%"></div></div>
      </div>`;
    }
    if (vers.length > 1) {
      html += `<div class="version-toggle mini">${["BOTH", ...vers]
        .map((v) => `<button class="ver-btn-z ${PX.state.ver === v ? "active" : ""} ${v.toLowerCase()}" data-ver="${v}">${v === "BOTH" ? "Both" : v}</button>`)
        .join("")}</div>`;
    }
    html += `</div>`;

    html += `<div id="zone-enc-mount">${PX.encounterHtml(z, PX.state.ver, { method: MV._zoneMethod || "all" })}</div>`;

    if (zNpcs.length) {
      html += `<div class="drawer-section"><div class="section-label">People, trades &amp; shops (${zNpcs.length})</div><div class="zone-markers">${zNpcs
        .map((m) => {
          const { img, c } = markerVisual(m);
          return `<a href="#" class="zone-mk" data-id="${esc(m.id)}">${img ? PX.img(img, "item-icon") : `<span>${c.icon}</span>`}<span>${esc(m.title)}</span></a>`;
        })
        .join("")}</div></div>`;
    }
    if (zm.length) {
      const f = zm.filter((m) => PX.isFound(m.id)).length;
      html += `<div class="drawer-section"><div class="section-label">Items &amp; trainers · ${f}/${zm.length} found</div><div class="zone-markers">${zm
        .map((m) => {
          const { img, c } = markerVisual(m);
          return `<a href="#" class="zone-mk ${PX.isFound(m.id) ? "found" : ""}" data-id="${esc(m.id)}">${img ? PX.img(img, "item-icon") : `<span>${c.icon}</span>`}<span>${esc(m.title)}</span></a>`;
        })
        .join("")}</div></div>`;
    }
    PX.openDrawer(`${PX.svg("pin", 14)}<span>Area</span>`, html, "#38bdf8");
    bindDrawerControls();
    const body = $("drawer-body");
    body.querySelectorAll(".ver-btn-z").forEach((b) =>
      b.addEventListener("click", () => {
        PX.state.ver = b.dataset.ver;
        PX.savePrefs();
        renderVersion();
        MV.openZone(zoneId);
      })
    );
    body.querySelectorAll(".zone-mk").forEach((a) =>
      a.addEventListener("click", (e) => {
        e.preventDefault();
        MV.selectMarker(a.dataset.id, true);
      })
    );
  };

  MV.refreshAll = () => {
    renderMarkers();
    renderCategories();
    updateProgress();
  };
})();
