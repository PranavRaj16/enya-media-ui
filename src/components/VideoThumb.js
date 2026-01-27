// import React, { useEffect, useState } from "react";

// // simple local cache (fast refresh + avoids regenerating)
// const memCache = new Map();

// function cacheKey(src) {
//   return `thumb:${src}`;
// }

// export default function VideoThumb({
//   src,
//   alt = "",
//   className = "",
//   fallback = "https://picsum.photos/seed/fallback/600/360",
//   seekTo = 0.1, // seconds
// }) {
//   const [img, setImg] = useState("");

//   useEffect(() => {
//     if (!src) {
//       setImg("");
//       return;
//     }

//     // 1) memory cache
//     if (memCache.has(src)) {
//       setImg(memCache.get(src));
//       return;
//     }

//     // 2) localStorage cache
//     const lsKey = cacheKey(src);
//     const saved = localStorage.getItem(lsKey);
//     if (saved) {
//       memCache.set(src, saved);
//       setImg(saved);
//       return;
//     }

//     let cancelled = false;

//     const video = document.createElement("video");
//     video.src = src;
//     video.muted = true;
//     video.playsInline = true;
//     video.preload = "metadata";
//     video.crossOrigin = "anonymous"; // ok for same-origin; harmless otherwise

//     const cleanup = () => {
//       video.removeAttribute("src");
//       video.load();
//     };

//     const capture = () => {
//       try {
//         const canvas = document.createElement("canvas");
//         canvas.width = video.videoWidth || 1280;
//         canvas.height = video.videoHeight || 720;
//         const ctx = canvas.getContext("2d");
//         ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
//         const dataUrl = canvas.toDataURL("image/jpeg", 0.85);

//         if (!cancelled && dataUrl) {
//           memCache.set(src, dataUrl);
//           try {
//             localStorage.setItem(lsKey, dataUrl);
//           } catch {
//             // if storage is full, ignore
//           }
//           setImg(dataUrl);
//         }
//       } catch {
//         // if browser blocks canvas (rare), ignore
//       } finally {
//         cleanup();
//       }
//     };

//     const onLoadedMeta = () => {
//       // seek to first visible frame
//       try {
//         video.currentTime = seekTo;
//       } catch {
//         // if seek fails, try capture immediately
//         capture();
//       }
//     };

//     const onSeeked = () => capture();

//     const onError = () => {
//       cleanup();
//       // no crash; fallback image will show
//     };

//     video.addEventListener("loadedmetadata", onLoadedMeta);
//     video.addEventListener("seeked", onSeeked);
//     video.addEventListener("error", onError);

//     // start loading
//     video.load();

//     return () => {
//       cancelled = true;
//       video.removeEventListener("loadedmetadata", onLoadedMeta);
//       video.removeEventListener("seeked", onSeeked);
//       video.removeEventListener("error", onError);
//       cleanup();
//     };
//   }, [src, seekTo]);

//   return (
//     <img
//       src={img || fallback}
//       alt={alt}
//       className={className}
//       loading="lazy"
//     />
//   );
// }



// import React, { useEffect, useRef, useState } from "react";

// /**
//  * VideoThumb
//  * - Always shows a poster image (fallback) using the video's poster attribute.
//  * - If video fails to load, it still shows the fallback image.
//  * - Keeps your existing functionality: preview video (if you already used it).
//  */
// export default function VideoThumb({
//   src,
//   alt = "",
//   fallback,
//   seekTo = 0.1,
//   className = "",
// }) {
//   const vref = useRef(null);
//   const [videoOk, setVideoOk] = useState(true);

//   // Make sure the video seeks to a frame quickly (if video loads)
//   useEffect(() => {
//     const v = vref.current;
//     if (!v) return;

//     const onLoadedMeta = () => {
//       try {
//         // seek to get a better preview frame
//         v.currentTime = Math.min(seekTo || 0.1, (v.duration || 1) - 0.2);
//       } catch (e) {}
//     };

//     v.addEventListener("loadedmetadata", onLoadedMeta);
//     return () => v.removeEventListener("loadedmetadata", onLoadedMeta);
//   }, [src, seekTo]);

//   // ✅ If no src or video failed, show image fallback only
//   if (!src || !videoOk) {
//     return (
//       <img
//         className={className}
//         src={fallback}
//         alt={alt}
//         onError={(e) => {
//           // last-resort fallback
//           e.currentTarget.src = `https://picsum.photos/seed/${alt || "enya"}/600/360.jpg`;
//         }}
//         style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
//       />
//     );
//   }

//   // ✅ Show video with poster (this is the KEY fix)
//   return (
//     <video
//       ref={vref}
//       className={className}
//       src={src}
//       poster={fallback}             // ✅ THIS makes poster show before play
//       muted
//       playsInline
//       preload="metadata"
//       onError={() => setVideoOk(false)} // ✅ if video errors, fallback to image
//       style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
//     />
//   );
// }



// import { useRef } from "react";

// export default function VideoThumb({
//   src,
//   alt,
//   fallback,
//   seekTo = 0,
//   onPlay,
//   onRestart,
//   onAdd,
// }) {
//   const videoRef = useRef(null);

//   return (
//     <div className="nx-videoThumb">
//       <video
//         ref={videoRef}
//         src={src}
//         poster={fallback}
//         muted
//         preload="metadata"
//         onMouseEnter={() => {
//           if (videoRef.current) {
//             videoRef.current.currentTime = seekTo;
//             videoRef.current.play().catch(() => {});
//           }
//         }}
//         onMouseLeave={() => {
//           if (videoRef.current) {
//             videoRef.current.pause();
//             videoRef.current.currentTime = 0;
//           }
//         }}
//       />

//       {/* ACTION BAR */}
//       <div className="nx-thumbActions">
//         <button onClick={onPlay}>▶</button>
//         <button onClick={onRestart}>🔁</button>
//         <button onClick={onAdd}>＋</button>
//       </div>
//     </div>
//   );
// }



// import React, { useEffect, useRef, useState } from "react";

// export default function VideoThumb({
//   src,
//   alt = "",
//   fallback = "",
//   seekTo = 0.1,
//   className = "",
// }) {
//   const videoRef = useRef(null);
//   const canvasRef = useRef(null);

//   const [thumb, setThumb] = useState(fallback || "");
//   const [ready, setReady] = useState(false);

//   // ✅ IMPORTANT: reset immediately when src changes (prevents showing other thumbnails)
//   useEffect(() => {
//     setThumb(fallback || "");
//     setReady(false);
//   }, [src, fallback]);

//   useEffect(() => {
//     let cancelled = false;

//     async function makeThumb() {
//       try {
//         const v = videoRef.current;
//         const c = canvasRef.current;
//         if (!v || !c || !src) return;

//         // Reload source
//         v.src = src;
//         v.muted = true;

//         const onLoaded = () => {
//           try {
//             v.currentTime = Math.min(Math.max(seekTo, 0), (v.duration || 1) - 0.1);
//           } catch {}
//         };

//         const onSeeked = () => {
//           try {
//             const w = 640;
//             const h = 360;
//             c.width = w;
//             c.height = h;

//             const ctx = c.getContext("2d");
//             ctx.drawImage(v, 0, 0, w, h);

//             const data = c.toDataURL("image/jpeg", 0.82);
//             if (!cancelled) {
//               setThumb(data);
//               setReady(true);
//             }
//           } catch {
//             // keep fallback
//           }
//         };

//         v.addEventListener("loadedmetadata", onLoaded);
//         v.addEventListener("seeked", onSeeked);

//         // Trigger load
//         v.load();

//         return () => {
//           v.removeEventListener("loadedmetadata", onLoaded);
//           v.removeEventListener("seeked", onSeeked);
//         };
//       } catch {
//         // keep fallback
//       }
//     }

//     const cleanupPromise = makeThumb();

//     return () => {
//       cancelled = true;
//       if (typeof cleanupPromise === "function") cleanupPromise();
//     };
//   }, [src, seekTo]);

//   return (
//     <>
//       {/* Visible thumbnail */}
//       <img
//         className={className}
//         src={thumb || fallback}
//         alt={alt}
//         style={{ width: "100%", height: "100%", objectFit: "cover" }}
//       />

//       {/* Hidden generators */}
//       <video ref={videoRef} style={{ display: "none" }} playsInline />
//       <canvas ref={canvasRef} style={{ display: "none" }} />
//     </>
//   );
// }



// import React, { useEffect, useMemo, useRef, useState } from "react";

// /**
//  * VideoThumb
//  * - Always renders ONE <img> (never double thumbnails)
//  * - Shows fallback immediately
//  * - Generates a frame thumbnail from the video AFTER src changes
//  * - Cancels old work to avoid "random other thumbnails" flashing
//  *
//  * NOTE:
//  * - fallback should be an IMAGE url (thumb). If you pass a video url as fallback,
//  *   you'll see "weird" results. We'll fix that in MyList/Home.
//  */
// export default function VideoThumb({
//   src,
//   alt = "",
//   fallback = "",
//   seekTo = 0.1,
//   className = "",
// }) {
//   const videoRef = useRef(null);
//   const canvasRef = useRef(null);

//   // ✅ keep a stable fallback string
//   const safeFallback = useMemo(() => (fallback ? String(fallback) : ""), [fallback]);

//   const [imgSrc, setImgSrc] = useState(safeFallback);
//   const jobIdRef = useRef(0);

//   // ✅ On src change: instantly show fallback, then generate new thumb
//   useEffect(() => {
//     jobIdRef.current += 1;
//     const jobId = jobIdRef.current;

//     // show fallback immediately (prevents flash)
//     setImgSrc(safeFallback || "");

//     // if no src, nothing to do
//     if (!src) return;

//     const v = videoRef.current;
//     const c = canvasRef.current;
//     if (!v || !c) return;

//     // --- Clean previous listeners/source
//     const cleanupListeners = () => {
//       v.onloadedmetadata = null;
//       v.onseeked = null;
//       v.onerror = null;
//       v.onabort = null;
//     };
//     cleanupListeners();

//     // --- Configure video element for thumbnail capture
//     v.muted = true;
//     v.playsInline = true;
//     v.preload = "metadata";
//     v.crossOrigin = "anonymous";

//     // Important: force reload
//     v.src = src;
//     try {
//       v.load();
//     } catch {}

//     v.onloadedmetadata = () => {
//       // If another job started, ignore
//       if (jobId !== jobIdRef.current) return;

//       const dur = Number.isFinite(v.duration) ? v.duration : 0;
//       let target = seekTo;

//       // clamp target time
//       if (dur > 0) {
//         target = Math.max(0, Math.min(seekTo, Math.max(0, dur - 0.12)));
//       } else {
//         target = 0;
//       }

//       try {
//         v.currentTime = target;
//       } catch {
//         // if seek fails, stay fallback
//       }
//     };

//     v.onseeked = () => {
//       if (jobId !== jobIdRef.current) return;

//       try {
//         const w = 640;
//         const h = 360;
//         c.width = w;
//         c.height = h;

//         const ctx = c.getContext("2d");
//         if (!ctx) return;

//         ctx.drawImage(v, 0, 0, w, h);

//         const data = c.toDataURL("image/jpeg", 0.82);

//         // Only set if still latest job
//         if (jobId === jobIdRef.current) {
//           setImgSrc(data || safeFallback || "");
//         }
//       } catch {
//         // keep fallback
//       }
//     };

//     // If video can't load (CORS/local path), keep fallback
//     v.onerror = () => {
//       if (jobId !== jobIdRef.current) return;
//       setImgSrc(safeFallback || "");
//     };
//     v.onabort = () => {
//       if (jobId !== jobIdRef.current) return;
//       setImgSrc(safeFallback || "");
//     };

//     // cleanup when src changes/unmounts
//     return () => {
//       cleanupListeners();
//       // invalidate this job so results never land after unmount
//       if (jobId === jobIdRef.current) {
//         // keep as-is
//       }
//     };
//   }, [src, seekTo, safeFallback]);

//   return (
//     <>
//       {/* ✅ ONLY ONE visible image */}
//       <img
//         className={className}
//         src={imgSrc || safeFallback || ""}
//         alt={alt}
//         loading="lazy"
//         draggable="false"
//         style={{ width: "100%", height: "100%", objectFit: "cover" }}
//       />

//       {/* Hidden elements used for generating thumbnail */}
//       <video ref={videoRef} style={{ display: "none" }} />
//       <canvas ref={canvasRef} style={{ display: "none" }} />
//     </>
//   );
// }



import React, { useEffect, useMemo, useRef, useState } from "react";

const CACHE_KEY = "enya_thumb_cache_v1";
const MAX_CACHE = 80;

function readCache() {
  try {
    const raw = localStorage.getItem(CACHE_KEY);
    const obj = raw ? JSON.parse(raw) : {};
    return obj && typeof obj === "object" ? obj : {};
  } catch {
    return {};
  }
}

function writeCache(next) {
  try {
    localStorage.setItem(CACHE_KEY, JSON.stringify(next));
  } catch {}
}

function cacheGet(id) {
  if (!id) return "";
  const c = readCache();
  return c[id]?.data || "";
}

function cacheSet(id, data) {
  if (!id || !data) return;

  const c = readCache();
  const keys = Object.keys(c);

  // simple eviction (oldest)
  if (!c[id] && keys.length >= MAX_CACHE) {
    let oldestKey = keys[0];
    let oldestTs = c[oldestKey]?.ts ?? Infinity;
    for (const k of keys) {
      const ts = c[k]?.ts ?? Infinity;
      if (ts < oldestTs) {
        oldestTs = ts;
        oldestKey = k;
      }
    }
    delete c[oldestKey];
  }

  c[id] = { data, ts: Date.now() };
  writeCache(c);
}

export default function VideoThumb({
  id,                 // ✅ IMPORTANT
  src,
  alt = "",
  fallback = "",
  seekTo = 0.1,
  className = "",
}) {
  const videoRef = useRef(null);
  const canvasRef = useRef(null);

  const safeFallback = useMemo(() => (fallback ? String(fallback) : ""), [fallback]);

  // ✅ show cached thumb instantly on refresh (prevents flash)
  const [imgSrc, setImgSrc] = useState(() => {
    const cached = cacheGet(id);
    return cached || safeFallback || "";
  });

  const jobIdRef = useRef(0);

  useEffect(() => {
    jobIdRef.current += 1;
    const jobId = jobIdRef.current;

    // ✅ always prefer cached first
    const cached = cacheGet(id);
    setImgSrc(cached || safeFallback || "");

    if (!src) return;

    const v = videoRef.current;
    const c = canvasRef.current;
    if (!v || !c) return;

    // cleanup
    v.onloadedmetadata = null;
    v.onseeked = null;
    v.onerror = null;
    v.onabort = null;

    v.muted = true;
    v.playsInline = true;
    v.preload = "metadata";
    v.crossOrigin = "anonymous";

    v.src = src;
    try { v.load(); } catch {}

    v.onloadedmetadata = () => {
      if (jobId !== jobIdRef.current) return;

      const dur = Number.isFinite(v.duration) ? v.duration : 0;
      let target = seekTo;

      if (dur > 0) target = Math.max(0, Math.min(seekTo, dur - 0.12));
      else target = 0;

      try { v.currentTime = target; } catch {}
    };

    v.onseeked = () => {
      if (jobId !== jobIdRef.current) return;

      try {
        const w = 640;
        const h = 360;
        c.width = w;
        c.height = h;

        const ctx = c.getContext("2d");
        if (!ctx) return;

        ctx.drawImage(v, 0, 0, w, h);
        const data = c.toDataURL("image/jpeg", 0.85);

        if (data) {
          cacheSet(id, data);
          setImgSrc(data);
        } else {
          setImgSrc(cacheGet(id) || safeFallback || "");
        }
      } catch {
        setImgSrc(cacheGet(id) || safeFallback || "");
      }
    };

    v.onerror = () => {
      if (jobId !== jobIdRef.current) return;
      setImgSrc(cacheGet(id) || safeFallback || "");
    };

    v.onabort = () => {
      if (jobId !== jobIdRef.current) return;
      setImgSrc(cacheGet(id) || safeFallback || "");
    };
  }, [id, src, seekTo, safeFallback]);

  return (
    <>
      <img
        className={className}
        src={imgSrc || safeFallback || ""}
        alt={alt}
        loading="lazy"
        draggable="false"
        style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
      />

      <video ref={videoRef} style={{ display: "none" }} />
      <canvas ref={canvasRef} style={{ display: "none" }} />
    </>
  );
}
