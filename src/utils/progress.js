// // src/utils/progress.js
// const KEY = "enya_progress_v1"; // { [id]: { t, d, updatedAt } }

// function read() {
//   try {
//     const raw = localStorage.getItem(KEY);
//     const obj = raw ? JSON.parse(raw) : {};
//     return obj && typeof obj === "object" ? obj : {};
//   } catch {
//     return {};
//   }
// }

// function write(obj) {
//   localStorage.setItem(KEY, JSON.stringify(obj));
// }

// /** Save progress (seconds) */
// export function setProgress(id, currentTime, duration) {
//   if (!id) return;
//   const t = Math.max(0, Number(currentTime) || 0);
//   const d = Math.max(0, Number(duration) || 0);

//   // ignore tiny times
//   if (t < 3) return;

//   // if near the end, clear
//   if (d > 0 && t / d > 0.97) {
//     clearProgress(id);
//     return;
//   }

//   const db = read();
//   db[id] = { t, d, updatedAt: Date.now() };
//   write(db);
// }

// export function getProgress(id) {
//   const db = read();
//   return db[id] || null;
// }

// export function clearProgress(id) {
//   const db = read();
//   if (db[id]) {
//     delete db[id];
//     write(db);
//   }
// }

// export function getContinueWatchingItems(allItems, limit = 12) {
//   const db = read();
//   const scored = Object.entries(db)
//     .map(([id, v]) => ({
//       id,
//       updatedAt: v.updatedAt || 0,
//       t: v.t || 0,
//       d: v.d || 0,
//     }))
//     .sort((a, b) => b.updatedAt - a.updatedAt);

//   const byId = new Map(allItems.map((x) => [x.id, x]));
//   const out = [];

//   for (const s of scored) {
//     const item = byId.get(s.id);
//     if (!item) continue;
//     out.push({
//       ...item,
//       _progress: { t: s.t, d: s.d },
//     });
//     if (out.length >= limit) break;
//   }
//   return out;
// }




// src/utils/progress.js

// const KEY = "enya_progress_v1";

// function readStore() {
//   try {
//     return JSON.parse(localStorage.getItem(KEY) || "{}");
//   } catch {
//     return {};
//   }
// }

// function writeStore(obj) {
//   localStorage.setItem(KEY, JSON.stringify(obj));
// }

// export function getProgress(id) {
//   const s = readStore();
//   return s[id] || null; // { t, d, updatedAt }
// }

// export function setProgress(id, t, d) {
//   if (!id) return;
//   const s = readStore();
//   s[id] = { t: Math.max(0, t || 0), d: Math.max(0, d || 0), updatedAt: Date.now() };
//   writeStore(s);
// }

// export function clearProgress(id) {
//   const s = readStore();
//   delete s[id];
//   writeStore(s);
// }

// export function getContinueWatchingList(allItems, limit = 12) {
//   const s = readStore();
//   const items = Object.entries(s)
//     .map(([id, v]) => ({ id, ...v }))
//     .filter((x) => x.d > 0 && x.t > 3 && x.t < x.d - 3)
//     .sort((a, b) => (b.updatedAt || 0) - (a.updatedAt || 0))
//     .slice(0, limit);

//   const map = new Map(allItems.map((m) => [m.id, m]));
//   return items
//     .map((p) => {
//       const m = map.get(p.id);
//       if (!m) return null;
//       return { ...m, _progress: p };
//     })
//     .filter(Boolean);
// }

// export function formatTime(sec) {
//   const s = Math.max(0, Math.floor(sec || 0));
//   const h = Math.floor(s / 3600);
//   const m = Math.floor((s % 3600) / 60);
//   const ss = s % 60;
//   if (h > 0) return `${h}:${String(m).padStart(2, "0")}:${String(ss).padStart(2, "0")}`;
//   return `${m}:${String(ss).padStart(2, "0")}`;
// }



// src/utils/progress.js
// Stores:
// - Progress per video id (seconds watched + duration)
// - Views per video id (for Trending)
// All stored in localStorage (no backend needed)









// const PROGRESS_KEY = "nx_progress_v1";
// const VIEWS_KEY = "nx_views_v1";

// function readJSON(key, fallback) {
//   try {
//     const raw = localStorage.getItem(key);
//     return raw ? JSON.parse(raw) : fallback;
//   } catch {
//     return fallback;
//   }
// }

// function writeJSON(key, value) {
//   try {
//     localStorage.setItem(key, JSON.stringify(value));
//   } catch {}
// }

// /* ---------------------------
//    Progress (Continue Watching)
// ---------------------------- */

// export function getProgress() {
//   return readJSON(PROGRESS_KEY, {});
// }

// // timeSec: currentTime (seconds), durationSec: total duration (seconds)
// export function setProgress(id, timeSec, durationSec) {
//   if (!id) return;

//   const t = Number(timeSec || 0);
//   const d = Number(durationSec || 0);

//   // ignore nonsense
//   if (!Number.isFinite(t) || !Number.isFinite(d) || d <= 0) return;

//   const progress = getProgress();
//   progress[id] = {
//     time: Math.max(0, Math.min(t, d)),
//     duration: d,
//     updatedAt: Date.now(),
//   };

//   writeJSON(PROGRESS_KEY, progress);
// }

// export function clearProgress(id) {
//   const progress = getProgress();
//   if (id) delete progress[id];
//   else writeJSON(PROGRESS_KEY, {});
//   writeJSON(PROGRESS_KEY, progress);
// }

// // returns list of items from your catalog that have meaningful progress
// export function getContinueWatchingList(allItems, { limit = 12 } = {}) {
//   const progress = getProgress();
//   if (!Array.isArray(allItems)) return [];

//   const items = allItems
//     .map((m) => {
//       const p = progress[m.id];
//       if (!p) return null;

//       const pct = p.duration > 0 ? p.time / p.duration : 0;

//       // show only if started and not basically finished
//       if (p.time < 5) return null;            // ignore tiny accidental plays
//       if (pct > 0.97) return null;            // nearly finished

//       return {
//         ...m,
//         _progressTime: p.time,
//         _progressDuration: p.duration,
//         _progressPct: pct,
//         _progressUpdatedAt: p.updatedAt || 0,
//       };
//     })
//     .filter(Boolean)
//     .sort((a, b) => (b._progressUpdatedAt || 0) - (a._progressUpdatedAt || 0))
//     .slice(0, limit);

//   return items;
// }

// /* ---------------------------
//    Views (Trending)
// ---------------------------- */

// export function getViews() {
//   return readJSON(VIEWS_KEY, {});
// }

// export function incrementView(id) {
//   if (!id) return;

//   const views = getViews();
//   views[id] = (views[id] || 0) + 1;
//   views[`${id}__last`] = Date.now(); // optional recency signal

//   writeJSON(VIEWS_KEY, views);
// }

// // Trending = highest views first (tie-breaker: more recent)
// export function getTrendingList(allItems, { limit = 12 } = {}) {
//   const views = getViews();
//   if (!Array.isArray(allItems)) return [];

//   const withViews = allItems
//     .map((m) => {
//       const v = Number(views[m.id] || 0);
//       const last = Number(views[`${m.id}__last`] || 0);
//       return { ...m, _views: v, _viewsLast: last };
//     })
//     // show only items that were watched at least once
//     .filter((m) => (m._views || 0) > 0)
//     .sort((a, b) => {
//       if ((b._views || 0) !== (a._views || 0)) return (b._views || 0) - (a._views || 0);
//       return (b._viewsLast || 0) - (a._viewsLast || 0);
//     })
//     .slice(0, limit);

//   return withViews;
// }

// /* ---------------------------
//    Helpers
// ---------------------------- */

// export function formatTime(sec) {
//   const s = Math.max(0, Math.floor(sec || 0));
//   const hh = Math.floor(s / 3600);
//   const mm = Math.floor((s % 3600) / 60);
//   const ss = s % 60;

//   const pad = (n) => String(n).padStart(2, "0");
//   return hh > 0 ? `${hh}:${pad(mm)}:${pad(ss)}` : `${mm}:${pad(ss)}`;
// }




// src/utils/progress.js
const PROGRESS_KEY = "nx_progress_v1";
const VIEWS_KEY = "nx_views_v1";

function readJSON(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function writeJSON(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {}
}

function emit(name) {
  try {
    window.dispatchEvent(new Event(name));
  } catch {}
}

/* ---------------------------
   Progress (Continue Watching)
---------------------------- */

export function getProgress() {
  return readJSON(PROGRESS_KEY, {});
}

export function setProgress(id, timeSec, durationSec) {
  if (!id) return;

  const t = Number(timeSec || 0);
  const d = Number(durationSec || 0);
  if (!Number.isFinite(t) || !Number.isFinite(d) || d <= 0) return;

  const progress = getProgress();
  progress[id] = {
    time: Math.max(0, Math.min(t, d)),
    duration: d,
    updatedAt: Date.now(),
  };

  writeJSON(PROGRESS_KEY, progress);
  emit("nx_progress_updated"); // ✅ important
}

export function clearProgress(id) {
  const progress = getProgress();
  if (id) delete progress[id];
  writeJSON(PROGRESS_KEY, progress);
  emit("nx_progress_updated"); // ✅ important
}

export function getContinueWatchingList(allItems, { limit = 12 } = {}) {
  const progress = getProgress();
  if (!Array.isArray(allItems)) return [];

  const items = allItems
    .map((m) => {
      const p = progress[m.id];
      if (!p) return null;

      const pct = p.duration > 0 ? p.time / p.duration : 0;

      // ✅ show quickly (1 second)
      if (p.time < 1) return null;

      // ✅ hide if basically finished
      if (pct > 0.97) return null;

      return {
        ...m,
        _progressTime: p.time,
        _progressDuration: p.duration,
        _progressPct: pct,
        _progressUpdatedAt: p.updatedAt || 0,
      };
    })
    .filter(Boolean)
    .sort((a, b) => (b._progressUpdatedAt || 0) - (a._progressUpdatedAt || 0))
    .slice(0, limit);

  return items;
}

/* ---------------------------
   Views (Trending)
---------------------------- */

export function getViews() {
  return readJSON(VIEWS_KEY, {});
}

export function incrementView(id) {
  if (!id) return;
  const views = getViews();
  views[id] = (views[id] || 0) + 1;
  views[`${id}__last`] = Date.now();
  writeJSON(VIEWS_KEY, views);
  emit("nx_views_updated"); // ✅ important
}

export function getTrendingList(allItems, { limit = 12 } = {}) {
  const views = getViews();
  if (!Array.isArray(allItems)) return [];

  return allItems
    .map((m) => {
      const v = Number(views[m.id] || 0);
      const last = Number(views[`${m.id}__last`] || 0);
      return { ...m, _views: v, _viewsLast: last };
    })
    .filter((m) => (m._views || 0) > 0)
    .sort((a, b) => {
      if ((b._views || 0) !== (a._views || 0)) return (b._views || 0) - (a._views || 0);
      return (b._viewsLast || 0) - (a._viewsLast || 0);
    })
    .slice(0, limit);
}

export function formatTime(sec) {
  const s = Math.max(0, Math.floor(sec || 0));
  const hh = Math.floor(s / 3600);
  const mm = Math.floor((s % 3600) / 60);
  const ss = s % 60;

  const pad = (n) => String(n).padStart(2, "0");
  return hh > 0 ? `${hh}:${pad(mm)}:${pad(ss)}` : `${mm}:${pad(ss)}`;
}
