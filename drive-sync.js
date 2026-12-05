/**
 * =========================================================================
 * LIVE GOOGLE DRIVE MEDIA SYNC ENGINE
 * =========================================================================
 * Dynamically scans a public Google Drive folder by folder ID for files
 * named "cover.png" and "dp.png" (case-insensitive), resolves their exact
 * live File IDs and freshly signed Google CDN revision URLs, and applies
 * them directly to the portfolio with zero stale caching.
 *
 * Works immediately when a file is replaced in-place OR deleted and
 * re-uploaded with the same filename (new File ID).
 * =========================================================================
 */

(function (global) {
  "use strict";

  const CACHE_KEY = "drive_media_sync_last_known_v1";
  const RELAY_TIMEOUT_MS = 9500;
  const VISIBILITY_THROTTLE_MS = 15000;

  let lastSyncStartedAt = 0;
  let activeScanPromise = null;
  let appliedUrls = { dp: "", cover: "" };
  let appliedIds = { dp: "", cover: "" };
  let preloadedMedia = { dp: null, cover: null };

  // -----------------------------------------------------------------------
  // 1. Read Configuration from PORTFOLIO_DATA (with safe defaults)
  // -----------------------------------------------------------------------
  function getConfig() {
    const profile = (global.PORTFOLIO_DATA && global.PORTFOLIO_DATA.profile) || {};
    const sync = profile.googleDriveSync || {};

    return {
      folderId: sync.folderId || "1FuAj4eRImQEsglTggJXU5qlPPM1onbFq",
      dpFileName: (sync.dpFileName || "dp.png").trim(),
      coverFileName: (sync.coverFileName || "cover.png").trim(),
      appsScriptUrl: (sync.appsScriptUrl || "").trim(),
      fallbackDpFileId: sync.fallbackDpFileId || "1DYxZKf7hYfr3I9fi7aSPmyNVzwmD6u-j",
      fallbackCoverFileId: sync.fallbackCoverFileId || "1Dk0RN3GHEtjhmo3mSIWDaxehFmhE5TpN",
      localAvatarFallback: profile.localAvatarFallback || "images/profile.jpg",
      localCoverFallback: profile.localCoverFallback || "images/cover.jpg"
    };
  }

  // -----------------------------------------------------------------------
  // 2. Parsers for Drive Embedded Folder HTML, Jina Markdown, and JSON
  // -----------------------------------------------------------------------
  function parseEmbeddedHtml(html) {
    if (!html || typeof html !== "string") return [];
    const entries = [];

    // Primary: Native browser DOMParser
    if (typeof DOMParser !== "undefined") {
      try {
        const doc = new DOMParser().parseFromString(html, "text/html");
        const nodes = doc.querySelectorAll(".flip-entry");
        nodes.forEach((node) => {
          let id = (node.getAttribute("id") || "").replace(/^entry-/, "").trim();
          const link = node.querySelector("a[href*='/file/d/']");
          if (!id && link) {
            const m = (link.getAttribute("href") || "").match(/\/file\/d\/([a-zA-Z0-9_-]{10,})/);
            if (m) id = m[1];
          }
          const titleNode = node.querySelector(".flip-entry-title");
          const name = titleNode ? titleNode.textContent.trim() : "";
          const thumbImg = node.querySelector(".flip-entry-thumb img");
          const thumbUrl = thumbImg ? (thumbImg.getAttribute("src") || "").trim() : "";
          const modNode = node.querySelector(".flip-entry-last-modified");
          const lastModified = modNode ? modNode.textContent.trim() : "";

          if (id && name) {
            entries.push({ id, name, thumbUrl, lastModified });
          }
        });
      } catch (_) {
        // Fall through to regex parser below
      }
    }

    if (entries.length > 0) return entries;

    // Fallback regex parser (works in non-DOM environments & malformed markup)
    const entryRegex = /id="entry-([a-zA-Z0-9_-]{10,})"[\s\S]*?(?:src="(https:\/\/lh3\.googleusercontent\.com\/drive-storage\/[^"]+)"[\s\S]*?)?flip-entry-title">([^<]+)<[\s\S]*?flip-entry-last-modified"><div>([^<]*)</gi;
    let match;
    while ((match = entryRegex.exec(html)) !== null) {
      entries.push({
        id: match[1].trim(),
        thumbUrl: (match[2] || "").trim(),
        name: decodeHtmlEntities(match[3]).trim(),
        lastModified: decodeHtmlEntities(match[4] || "").trim()
      });
    }

    return entries;
  }

  function decodeHtmlEntities(str) {
    return String(str)
      .replace(/&amp;/g, "&")
      .replace(/&lt;/g, "<")
      .replace(/&gt;/g, ">")
      .replace(/&quot;/g, '"')
      .replace(/&#39;/g, "'");
  }

  function parseJinaMarkdown(markdown) {
    if (!markdown || typeof markdown !== "string") return [];
    const entries = [];
    const lines = markdown.split(/\r?\n/);
    const linkLineRegex = /^\[(.+)\]\((https:\/\/drive\.google\.com\/file\/d\/([a-zA-Z0-9_-]{10,})\/[^)]*)\)\s*$/;

    for (let i = 0; i < lines.length; i++) {
      const line = lines[i].trim();
      const match = line.match(linkLineRegex);
      if (!match) continue;

      const linkText = match[1];
      const id = match[3];
      const thumbMatch = linkText.match(/https:\/\/lh3\.googleusercontent\.com\/drive-storage\/[^\s)"']+/);
      const thumbUrl = thumbMatch ? thumbMatch[0] : "";

      const lastParen = linkText.lastIndexOf(")");
      const name = (lastParen >= 0 ? linkText.slice(lastParen + 1) : linkText).trim();

      let lastModified = "";
      for (let j = i + 1; j < Math.min(i + 4, lines.length); j++) {
        const next = lines[j].trim();
        if (!next) continue;
        if (next.startsWith("[")) break;
        lastModified = next;
        break;
      }

      if (id && name) {
        entries.push({ id, name, thumbUrl, lastModified });
      }
    }

    return entries;
  }

  function parseAppsScriptJson(payload) {
    if (!payload) return [];
    const rawList = Array.isArray(payload)
      ? payload
      : Array.isArray(payload.files)
        ? payload.files
        : [];

    const entries = rawList
      .filter((item) => item && (item.id || item.directUrl) && item.name)
      .map((item) => ({
        id: String(item.id || "").trim(),
        name: String(item.name || "").trim(),
        thumbUrl: String(item.thumbUrl || "").trim(),
        directUrl: String(item.directUrl || "").trim(),
        lastModified: String(item.updated || item.lastModified || "").trim()
      }));

    if (entries.length === 0 && (payload.dp || payload.cover)) {
      if (payload.dp && payload.dp.id) {
        entries.push({
          id: String(payload.dp.id),
          name: String(payload.dp.name || "dp.png"),
          thumbUrl: String(payload.dp.thumbUrl || ""),
          directUrl: String(payload.dp.directUrl || ""),
          lastModified: String(payload.dp.updated || payload.dp.lastModified || "")
        });
      }
      if (payload.cover && payload.cover.id) {
        entries.push({
          id: String(payload.cover.id),
          name: String(payload.cover.name || "cover.png"),
          thumbUrl: String(payload.cover.thumbUrl || ""),
          directUrl: String(payload.cover.directUrl || ""),
          lastModified: String(payload.cover.updated || payload.cover.lastModified || "")
        });
      }
    }

    return entries;
  }

  // -----------------------------------------------------------------------
  // 3. Case-Insensitive Filename Matching + Recency Tie-Breaker
  // -----------------------------------------------------------------------
  const MONTH_MAP = {
    jan: 1, feb: 2, mar: 3, apr: 4, may: 5, jun: 6,
    jul: 7, aug: 8, sep: 9, oct: 10, nov: 11, dec: 12
  };

  function scoreLastModified(text) {
    if (!text) return 0;
    const cleaned = String(text).replace(/\u202f|\u00a0/g, " ").trim();

    // ISO date or epoch timestamp (e.g., from Apps Script)
    if (/^\d{10,13}$/.test(cleaned)) {
      return 4000000000 + Math.floor(Number(cleaned) / 1000);
    }
    const isoTs = Date.parse(cleaned);
    if (!Number.isNaN(isoTs) && /\d{4}-\d{2}-\d{2}/.test(cleaned)) {
      return 4000000000 + Math.floor(isoTs / 1000);
    }

    // Today's time (e.g., "8:08 am", "2:45 PM", "14:22")
    const timeMatch = cleaned.match(/^(\d{1,2}):(\d{2})\s*(am|pm)?$/i);
    if (timeMatch) {
      let hours = parseInt(timeMatch[1], 10);
      const mins = parseInt(timeMatch[2], 10);
      const meridiem = (timeMatch[3] || "").toLowerCase();
      if (meridiem === "pm" && hours < 12) hours += 12;
      if (meridiem === "am" && hours === 12) hours = 0;
      return 3000000000 + hours * 60 + mins;
    }

    // Month + Day (current year, e.g., "Dec 5", "Nov 10")
    const mdMatch = cleaned.match(/^([a-z]{3})\s+(\d{1,2})$/i);
    if (mdMatch) {
      const m = MONTH_MAP[mdMatch[1].toLowerCase()] || 0;
      const d = parseInt(mdMatch[2], 10) || 0;
      return 2000000000 + m * 40 + d;
    }

    // Month + Day + Year (e.g., "Nov 10, 2025")
    const mdyMatch = cleaned.match(/^([a-z]{3})\s+(\d{1,2}),?\s+(\d{4})$/i);
    if (mdyMatch) {
      const m = MONTH_MAP[mdyMatch[1].toLowerCase()] || 0;
      const d = parseInt(mdyMatch[2], 10) || 0;
      const y = parseInt(mdyMatch[3], 10) || 0;
      return 1000000000 + y * 500 + m * 40 + d;
    }

    return 1;
  }

  function findFileEntry(entries, targetFileName) {
    if (!Array.isArray(entries) || entries.length === 0) return null;
    const targetLower = targetFileName.trim().toLowerCase();

    // 1. Exact case-insensitive filename match (e.g. dp.png / DP.png / cover.png / Cover.png)
    let matches = entries.filter((e) => e.name.trim().toLowerCase() === targetLower);

    // 2. Resilient fallback: same stem with another image extension (e.g. dp.jpg, cover.webp)
    if (matches.length === 0) {
      const stem = targetLower.replace(/\.[^.]+$/, "");
      const stemRegex = new RegExp("^" + stem.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "\\.(png|jpe?g|webp|gif)$", "i");
      matches = entries.filter((e) => stemRegex.test(e.name.trim()));
    }

    if (matches.length === 0) return null;
    if (matches.length === 1) return matches[0];

    // If duplicates share the same name, select the most recently modified file
    return matches.slice().sort((a, b) => scoreLastModified(b.lastModified) - scoreLastModified(a.lastModified))[0];
  }

  // -----------------------------------------------------------------------
  // 4. Image URL Builder & Resilient Preloader
  // -----------------------------------------------------------------------
  function normalizeDriveStorageUrl(thumbUrl, sizeSpec) {
    if (!thumbUrl || !thumbUrl.includes("lh3.googleusercontent.com/drive-storage/")) {
      return "";
    }
    if (/=[sw]\d+[^\s"']*$/i.test(thumbUrl)) {
      return thumbUrl.replace(/=[sw]\d+[^\s"']*$/i, "=" + sizeSpec);
    }
    return thumbUrl + "=" + sizeSpec;
  }

  function buildImageCandidates(entry, sizeSpec, fallbackLocal, cacheBust) {
    const candidates = [];
    const numericSize = String(sizeSpec).replace(/\D/g, "") || "1200";

    if (entry && entry.directUrl) {
      candidates.push(entry.directUrl);
    }

    if (entry && entry.thumbUrl) {
      const highResStorage = normalizeDriveStorageUrl(entry.thumbUrl, sizeSpec);
      if (highResStorage) candidates.push(highResStorage);
    }

    if (entry && entry.id) {
      candidates.push(`https://lh3.googleusercontent.com/d/${entry.id}=${sizeSpec}?v=${cacheBust}`);
      candidates.push(`https://drive.google.com/thumbnail?id=${entry.id}&sz=w${numericSize}&v=${cacheBust}`);
    }

    if (fallbackLocal) {
      candidates.push(fallbackLocal);
    }

    // Remove duplicates while preserving priority order
    return Array.from(new Set(candidates.filter(Boolean)));
  }

  function preloadFirstWorkingImage(candidates) {
    return new Promise((resolve, reject) => {
      let index = 0;

      function tryNext() {
        if (index >= candidates.length) {
          reject(new Error("All image candidates failed to load"));
          return;
        }

        const url = candidates[index++];
        const img = new Image();
        img.referrerPolicy = "no-referrer";
        img.decoding = "async";

        let settled = false;
        const timer = setTimeout(() => {
          if (settled) return;
          settled = true;
          img.onload = null;
          img.onerror = null;
          tryNext();
        }, 8000);

        img.onload = () => {
          if (settled) return;
          settled = true;
          clearTimeout(timer);
          if (img.naturalWidth > 0) {
            resolve(url);
          } else {
            tryNext();
          }
        };

        img.onerror = () => {
          if (settled) return;
          settled = true;
          clearTimeout(timer);
          tryNext();
        };

        img.src = url;
      }

      tryNext();
    });
  }

  // -----------------------------------------------------------------------
  // 5. Concurrent Multi-Relay Live Folder Scanner
  // -----------------------------------------------------------------------
  function firstFulfilled(promises) {
    return new Promise((resolve, reject) => {
      if (!promises.length) {
        reject(new Error("No relays configured"));
        return;
      }
      let rejectedCount = 0;
      const errors = [];

      promises.forEach((p, idx) => {
        Promise.resolve(p).then(
          (val) => resolve(val),
          (err) => {
            errors[idx] = err;
            rejectedCount += 1;
            if (rejectedCount === promises.length) {
              reject(errors);
            }
          }
        );
      });
    });
  }

  async function fetchTextWithTimeout(url, controller, timeoutMs) {
    const timer = setTimeout(() => {
      try { controller.abort(); } catch (_) {}
    }, timeoutMs);

    try {
      const response = await fetch(url, {
        method: "GET",
        mode: "cors",
        cache: "no-store",
        credentials: "omit",
        signal: controller.signal
      });
      if (!response.ok) {
        throw new Error("HTTP " + response.status);
      }
      return await response.text();
    } finally {
      clearTimeout(timer);
    }
  }

  async function scanDriveFolder(cfg) {
    const cacheBust = Date.now() + "_" + Math.random().toString(36).slice(2, 7);
    const targetUrl =
      "https://drive.google.com/embeddedfolderview?id=" +
      encodeURIComponent(cfg.folderId) +
      "&_=" +
      cacheBust;

    function resolveFromEntries(entries, sourceName) {
      const dp = findFileEntry(entries, cfg.dpFileName);
      const cover = findFileEntry(entries, cfg.coverFileName);
      if (!dp && !cover) {
        throw new Error(sourceName + ": no matching dp/cover entries found");
      }
      return { dp, cover, source: sourceName, cacheBust };
    }

    // Priority 0: Optional direct Google Apps Script Web App (if user configures one)
    if (cfg.appsScriptUrl) {
      const ctrl = new AbortController();
      try {
        const sep = cfg.appsScriptUrl.includes("?") ? "&" : "?";
        const scriptEndpoint =
          cfg.appsScriptUrl +
          sep +
          "folderId=" +
          encodeURIComponent(cfg.folderId) +
          "&_=" +
          cacheBust;
        const raw = await fetchTextWithTimeout(scriptEndpoint, ctrl, 6500);
        const parsed = parseAppsScriptJson(JSON.parse(raw));
        return resolveFromEntries(parsed, "apps-script");
      } catch (_) {
        // Fall back seamlessly to live public folder relays
      }
    }

    // Parallel race across independent CORS-enabled relays
    const controllers = [];
    const relayDefs = [
      {
        name: "corsproxy-app",
        url: "https://corsproxy.app/?" + encodeURIComponent(targetUrl),
        parse: (text) => parseEmbeddedHtml(text)
      },
      {
        name: "jina-reader",
        url: "https://r.jina.ai/" + targetUrl,
        parse: (text) => parseJinaMarkdown(text)
      },
      {
        name: "allorigins",
        url: "https://api.allorigins.win/get?url=" + encodeURIComponent(targetUrl),
        parse: (text) => {
          const json = JSON.parse(text);
          return parseEmbeddedHtml(json && json.contents ? json.contents : "");
        }
      },
      {
        name: "codetabs",
        url: "https://api.codetabs.com/v1/proxy?quest=" + encodeURIComponent(targetUrl),
        parse: (text) => parseEmbeddedHtml(text)
      }
    ];

    const relayPromises = relayDefs.map((relay) => {
      const controller = new AbortController();
      controllers.push(controller);

      return fetchTextWithTimeout(relay.url, controller, RELAY_TIMEOUT_MS).then((text) => {
        const entries = relay.parse(text);
        return resolveFromEntries(entries, relay.name);
      });
    });

    try {
      const winner = await firstFulfilled(relayPromises);
      // Cancel all slower in-flight relay requests immediately
      controllers.forEach((c) => {
        try { c.abort(); } catch (_) {}
      });
      return winner;
    } catch (err) {
      controllers.forEach((c) => {
        try { c.abort(); } catch (_) {}
      });
      throw err;
    }
  }

  // -----------------------------------------------------------------------
  // 6. DOM Application & Offline Fallback Persistence
  // -----------------------------------------------------------------------
  function saveLastKnownIds(dpId, coverId) {
    try {
      const prev = loadLastKnownIds();
      localStorage.setItem(
        CACHE_KEY,
        JSON.stringify({
          dpId: dpId || prev.dpId || "",
          coverId: coverId || prev.coverId || "",
          updatedAt: Date.now()
        })
      );
    } catch (_) {}
  }

  function loadLastKnownIds() {
    try {
      const raw = localStorage.getItem(CACHE_KEY);
      return raw ? JSON.parse(raw) : {};
    } catch (_) {
      return {};
    }
  }

  function setDomImage(role, url, entryId) {
    preloadedMedia[role] = { url, entryId };

    const selector = role === "dp" ? ".hero-avatar-img" : ".hero-cover-img";
    const wrapSelector = role === "dp" ? ".hero-avatar-frame" : ".hero-cover-wrap";
    const imgEl = typeof document !== "undefined" ? document.querySelector(selector) : null;
    const wrapEl = typeof document !== "undefined" ? document.querySelector(wrapSelector) : null;

    if (!imgEl) return false;

    if (appliedUrls[role] !== url) {
      imgEl.referrerPolicy = "no-referrer";
      imgEl.src = url;
      appliedUrls[role] = url;
      if (entryId) appliedIds[role] = entryId;
    }

    imgEl.classList.add("is-loaded");
    if (wrapEl) wrapEl.classList.remove("is-loading");
    return true;
  }

  function flushPreloadedToDom() {
    if (preloadedMedia.cover) {
      setDomImage("cover", preloadedMedia.cover.url, preloadedMedia.cover.entryId);
    }
    if (preloadedMedia.dp) {
      setDomImage("dp", preloadedMedia.dp.url, preloadedMedia.dp.entryId);
    }
  }

  async function applySlot(role, entry, sizeSpec, fallbackLocal, cacheBust) {
    const candidates = buildImageCandidates(entry, sizeSpec, fallbackLocal, cacheBust);
    try {
      const workingUrl = await preloadFirstWorkingImage(candidates);
      setDomImage(role, workingUrl, entry ? entry.id : "");
      return workingUrl;
    } catch (_) {
      if (fallbackLocal) {
        setDomImage(role, fallbackLocal, "");
      }
      return fallbackLocal;
    }
  }

  // -----------------------------------------------------------------------
  // 7. Public Sync Orchestrator
  // -----------------------------------------------------------------------
  async function syncMedia(force) {
    const now = Date.now();
    if (!force && activeScanPromise) {
      return activeScanPromise;
    }
    lastSyncStartedAt = now;

    const cfg = getConfig();
    const run = (async () => {
      try {
        const result = await scanDriveFolder(cfg);
        saveLastKnownIds(
          result.dp ? result.dp.id : "",
          result.cover ? result.cover.id : ""
        );

        const lastKnown = loadLastKnownIds();
        const dpEntry = result.dp || (lastKnown.dpId ? { id: lastKnown.dpId } : { id: cfg.fallbackDpFileId });
        const coverEntry = result.cover || (lastKnown.coverId ? { id: lastKnown.coverId } : { id: cfg.fallbackCoverFileId });

        await Promise.all([
          applySlot("cover", coverEntry, "w1920", cfg.localCoverFallback, result.cacheBust),
          applySlot("dp", dpEntry, "s900", cfg.localAvatarFallback, result.cacheBust)
        ]);

        return result;
      } catch (_) {
        // Offline / all relays failed: try last-known Drive IDs, then local bundled fallbacks
        const lastKnown = loadLastKnownIds();
        const cb = String(Date.now());
        const dpFallback = { id: lastKnown.dpId || cfg.fallbackDpFileId };
        const coverFallback = { id: lastKnown.coverId || cfg.fallbackCoverFileId };

        await Promise.all([
          applySlot("cover", coverFallback, "w1920", cfg.localCoverFallback, cb),
          applySlot("dp", dpFallback, "s900", cfg.localAvatarFallback, cb)
        ]);
        return null;
      } finally {
        activeScanPromise = null;
      }
    })();

    activeScanPromise = run;
    return run;
  }

  // Export for debugging, manual refresh, and unit testing
  const api = {
    sync: syncMedia,
    refresh: () => syncMedia(true),
    getAppliedIds: () => ({ ...appliedIds }),
    _parsers: {
      parseEmbeddedHtml,
      parseJinaMarkdown,
      parseAppsScriptJson,
      findFileEntry,
      normalizeDriveStorageUrl,
      scoreLastModified
    }
  };

  if (typeof module !== "undefined" && module.exports) {
    module.exports = api;
  }

  if (typeof window !== "undefined") {
    window.DriveMediaSync = api;

    // Kick off live folder scan IMMEDIATELY (runs in parallel with CSS/fonts/DOM parsing!)
    syncMedia(true);

    // Flush preloaded images the instant DOM elements become available
    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", flushPreloadedToDom);
    } else {
      flushPreloadedToDom();
    }

    // Re-sync automatically when returning to this tab after updating Google Drive
    document.addEventListener("visibilitychange", () => {
      if (document.visibilityState === "visible" && Date.now() - lastSyncStartedAt >= VISIBILITY_THROTTLE_MS) {
        syncMedia(true);
      }
    });
  }
})(typeof window !== "undefined" ? window : globalThis);
