// import React, { useEffect, useMemo, useRef, useState } from "react";
// import { useNavigate, useParams } from "react-router-dom";
// import Navbar from "../components/Navbar";
// import { allMoviesFlat, findMovieById } from "../data/movies";

// /* Capture first frame as poster */
// function getFirstFramePoster(videoEl) {
//   try {
//     const canvas = document.createElement("canvas");
//     canvas.width = videoEl.videoWidth || 1280;
//     canvas.height = videoEl.videoHeight || 720;
//     const ctx = canvas.getContext("2d");
//     ctx.drawImage(videoEl, 0, 0, canvas.width, canvas.height);
//     return canvas.toDataURL("image/jpeg", 0.9);
//   } catch {
//     return "";
//   }
// }

// export default function Watch() {
//   const { id } = useParams();
//   const nav = useNavigate();

//   const current = findMovieById(id);

//   const suggestions = useMemo(() => {
//     return allMoviesFlat().filter((m) => m.id !== id).slice(0, 12);
//   }, [id]);

//   const videoRef = useRef(null);
//   const [poster, setPoster] = useState("");
//   const [err, setErr] = useState("");

//   useEffect(() => {
//     setPoster("");
//     setErr("");
//   }, [id]);

//   const src = current?.video || "";

//   return (
//     <div className="nx-app">
//       <Navbar />

//       <div className="nx-watch">
//         {/* ================= PLAYER ================= */}
//         <div className="nx-player">
//           <div className="nx-player__top">
//             <button
//               className="nx-btn nx-btn--ghost"
//               onClick={() => nav(-1)}
//             >
//               ← Back
//             </button>

//             <div className="nx-player__title">
//               {current?.title || "Video"}
//             </div>
//           </div>

//           <div className="nx-video">
//             {!src ? (
//               <div className="nx-video__fake">
//                 <div className="nx-video__text">
//                   No video file linked for this title
//                 </div>
//               </div>
//             ) : (
//               <>
//                 {/* 🔥 NETFLIX STYLE FULL-BLEED PLAYER */}
//                 <div className="nx-netflixPlayer">
//                   <video
//                     ref={videoRef}
//                     className="nx-netflixVideo"
//                     controls
//                     playsInline
//                     preload="metadata"
//                     poster={poster}
//                     onLoadedMetadata={() => {
//                       const v = videoRef.current;
//                       if (!v) return;
//                       try {
//                         v.currentTime = 0.1;
//                       } catch {}
//                     }}
//                     onSeeked={() => {
//                       const v = videoRef.current;
//                       if (!v) return;
//                       const p = getFirstFramePoster(v);
//                       if (p) setPoster(p);
//                       try {
//                         v.currentTime = 0;
//                       } catch {}
//                     }}
//                     onError={() => {
//                       const v = videoRef.current;
//                       setErr(
//                         "Video failed to play. Common reasons: wrong path (404) or unsupported codec (H.265 / HEVC)."
//                       );
//                       if (v?.error) {
//                         setErr(
//                           (prev) =>
//                             prev + ` (MediaError code: ${v.error.code})`
//                         );
//                       }
//                     }}
//                   >
//                     <source src={src} type="video/mp4" />
//                   </video>
//                 </div>

//                 {err && (
//                   <div className="nx-playerError">
//                     <b>Player error:</b> {err}
//                     <div style={{ marginTop: 6 }}>
//                       <b>File:</b> {src}
//                     </div>
//                   </div>
//                 )}
//               </>
//             )}
//           </div>
//         </div>

//         {/* ================= SIDE PANEL ================= */}
//         <aside className="nx-side">
//           <div className="nx-side__head">More Like This</div>

//           <div className="nx-side__list">
//             {suggestions.map((m) => (
//               <button
//                 key={m.id}
//                 className="nx-side__item"
//                 onClick={() => nav(`/watch/${m.id}`)}
//               >
//                 <img
//                   src={m.thumb || poster || ""}
//                   alt={m.title}
//                 />
//                 <div className="nx-side__meta">
//                   <div className="nx-side__title">{m.title}</div>
//                   <div className="nx-side__sub">{m.duration}</div>
//                 </div>
//               </button>
//             ))}
//           </div>
//         </aside>
//       </div>
//     </div>
//   );
// }








// import React, { useEffect, useMemo, useRef, useState } from "react";
// import { useNavigate, useParams } from "react-router-dom";
// import Navbar from "../components/Navbar";
// import { allMoviesFlat, findMovieById } from "../data/movies";
// import VideoThumb from "../components/VideoThumb";

// function getFirstFramePoster(videoEl) {
//   try {
//     const canvas = document.createElement("canvas");
//     canvas.width = videoEl.videoWidth || 1280;
//     canvas.height = videoEl.videoHeight || 720;
//     const ctx = canvas.getContext("2d");
//     ctx.drawImage(videoEl, 0, 0, canvas.width, canvas.height);
//     return canvas.toDataURL("image/jpeg", 0.9);
//   } catch {
//     return "";
//   }
// }

// export default function Watch() {
//   const { id } = useParams();
//   const nav = useNavigate();

//   const current = findMovieById(id);
//   const src = current?.video || "";

//   const videoRef = useRef(null);
//   const capturedRef = useRef(false);

//   const [poster, setPoster] = useState("");
//   const [err, setErr] = useState("");

//   useEffect(() => {
//     setPoster("");
//     setErr("");
//     capturedRef.current = false;

//     // force load new video when id changes
//     const v = videoRef.current;
//     if (v) {
//       try {
//         v.pause();
//         v.load();
//       } catch {}
//     }
//   }, [id]);

//   // ✅ Only show suggestions that actually have playable videos
//   const suggestions = useMemo(() => {
//     return allMoviesFlat()
//       .filter((m) => m.id !== id)
//       .filter((m) => typeof m.video === "string" && m.video.trim().length > 0)
//       .slice(0, 12);
//   }, [id]);

//   return (
//     <div className="nx-app">
//       <Navbar />

//       <div className="nx-watch">
//         {/* PLAYER */}
//         <div className="nx-player">
//           <div className="nx-player__top">
//             <button className="nx-btn nx-btn--ghost" onClick={() => nav(-1)}>
//               ← Back
//             </button>
//             <div className="nx-player__title">{current?.title || "Video"}</div>
//           </div>

//           <div className="nx-video">
//             {!src ? (
//               <div className="nx-video__fake">
//                 <div className="nx-video__text">
//                   No video linked for this title yet
//                 </div>
//               </div>
//             ) : (
//               <>
//                 <div className="nx-netflixPlayer">
//                   <video
//                     key={id} /* ✅ forces React to rebuild player per video */
//                     ref={videoRef}
//                     className="nx-netflixVideo"
//                     controls
//                     playsInline
//                     preload="metadata"
//                     poster={poster}
//                     onLoadedMetadata={() => {
//                       const v = videoRef.current;
//                       if (!v) return;
//                       if (capturedRef.current) return;
//                       try {
//                         v.currentTime = 0.1;
//                       } catch {}
//                     }}
//                     onSeeked={() => {
//                       const v = videoRef.current;
//                       if (!v) return;
//                       if (capturedRef.current) return;
//                       capturedRef.current = true;
//                       const p = getFirstFramePoster(v);
//                       if (p) setPoster(p);
//                     }}
//                     onPlay={() => {
//                       capturedRef.current = true;
//                     }}
//                     onError={() => {
//                       const v = videoRef.current;
//                       setErr(
//                         "Video failed to play. Check filename/path and ensure the file is accessible."
//                       );
//                       if (v?.error) {
//                         setErr((prev) => prev + ` (MediaError code: ${v.error.code})`);
//                       }
//                     }}
//                   >
//                     <source src={src} type="video/mp4" />
//                   </video>
//                 </div>

//                 {err && (
//                   <div style={{ marginTop: 10, opacity: 0.85, lineHeight: 1.6 }}>
//                     <b>Player error:</b> {err}
//                     <div style={{ marginTop: 6 }}>
//                       <b>File:</b> {src}
//                     </div>
//                   </div>
//                 )}
//               </>
//             )}
//           </div>
//         </div>

//         {/* SIDE PANEL */}
//         <aside className="nx-side">
//           <div className="nx-side__head">More Like This</div>
//           <div className="nx-side__list">
//             {suggestions.map((m) => (
//               <button
//                 key={m.id}
//                 className="nx-side__item"
//                 onClick={() => nav(`/watch/${m.id}`)}
//                 type="button"
//               >
//                 <VideoThumb
//                   src={m.video}
//                   alt={m.title}
//                   className="nx-side__thumb"
//                   fallback={m.thumb || `https://picsum.photos/seed/${m.id}/600/360`}
//                   seekTo={0.1}
//                 />

//                 <div className="nx-side__meta">
//                   <div className="nx-side__title">{m.title}</div>
//                   <div className="nx-side__sub">{m.duration}</div>
//                 </div>
//               </button>
//             ))}
//           </div>
//         </aside>
//       </div>
//     </div>
//   );
// }




// src/pages/Watch.js
// import { useMemo, useEffect, useRef } from "react";
// import { useNavigate, useParams } from "react-router-dom";
// import Navbar from "../components/Navbar";
// import VideoThumb from "../components/VideoThumb";
// import { allMoviesFlat, findMovieById } from "../data/movies";


// export default function Watch() {
//   const { id } = useParams();
//   const nav = useNavigate();
//   const videoRef = useRef(null);

//   const item = useMemo(() => findMovieById(id), [id]);

//   const moreLikeThis = useMemo(() => {
//     const list = allMoviesFlat().filter((x) => x.id !== id);
//     return list.slice(0, 12);
//   }, [id]);

//   // ✅ IMPORTANT: when id changes (clicking right-side list), reload the video properly
//   useEffect(() => {
//     if (videoRef.current) {
//       videoRef.current.pause();
//       videoRef.current.load();
//     }
//   }, [id]);

//   if (!item) {
//     return (
//       <div className="nx-app">
//         <Navbar />
//         <div style={{ paddingTop: 90, paddingLeft: 28 }}>
//           Not found. <button onClick={() => nav("/")}>Go Home</button>
//         </div>
//       </div>
//     );
//   }

//   // ✅ Subtitle file mapping (by id)
//   // Add more lines if you add more .vtt files
//   const subtitleMap = {
//     s1: "/subtitles/s1.vtt",
//     s2: "/subtitles/s2.vtt",
//     s3: "/subtitles/s3.vtt",
//     s4: "/subtitles/s4.vtt",
//     m9: "/subtitles/m9.vtt",
//   };

//   const subtitleSrc = subtitleMap[id] || "";

//   return (
//     <div className="nx-app">
//       <Navbar />

//       <div className="nx-watch">
//         {/* LEFT: Player */}
//         <div className="nx-player">
//           <div className="nx-player__top">
//             <button className="nx-btn2" onClick={() => nav(-1)}>
//               ← Back
//             </button>
//             <div className="nx-player__title">{item.title}</div>
//             <div />
//           </div>

//           <div className="nx-video">
//             <div className="nx-netflixPlayer">
//               <video
//                 key={id}
//                 ref={videoRef}
//                 className="nx-netflixVideo"
//                 controls
//                 playsInline
//                 preload="metadata"
//               >
//                 <source src={item.video} type="video/mp4" />

//                 {/* ✅ SUBTITLES */}
//                 {subtitleSrc && (
//                   <track
//                     label="English"
//                     kind="subtitles"
//                     srcLang="en"
//                     src={subtitleSrc}
//                     default
//                   />
//                 )}
//               </video>
//             </div>
//           </div>
//         </div>

//         {/* RIGHT: More Like This */}
//         <div className="nx-side">
//           <div className="nx-side__head">More Like This</div>
//           <div className="nx-side__list">
//             {moreLikeThis.map((m) => (
//               <div
//                 key={m.id}
//                 className="nx-side__item"
//                 onClick={() => nav(`/watch/${m.id}`)}
//               >
//                 <VideoThumb
//                   className="nx-side__thumb"
//                   src={m.video}
//                   alt={m.title}
//                   fallback={m.thumb || `https://picsum.photos/seed/${m.id}/600/360`}
//                   seekTo={0.1}
//                 />
//                 <div>
//                   <div className="nx-side__title">{m.title}</div>
//                   <div className="nx-side__sub">{m.duration || ""}</div>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }



// import { useMemo, useEffect, useRef } from "react";
// import { useNavigate, useParams } from "react-router-dom";
// import Navbar from "../components/Navbar";
// import VideoThumb from "../components/VideoThumb";
// import { allMoviesFlat, findMovieById } from "../data/movies";

// export default function Watch() {
//   const { id } = useParams();
//   const nav = useNavigate();
//   const videoRef = useRef(null);

//   const item = useMemo(() => findMovieById(id), [id]);

//   const moreLikeThis = useMemo(() => {
//     const list = allMoviesFlat().filter((x) => x.id !== id);
//     return list.slice(0, 12);
//   }, [id]);

//   // ✅ Subtitle mapping (by item id)
//   // Add more if you create more .vtt files
//   const subtitleMap = {
//     s1: "/subtitles/s1.vtt",
//     s2: "/subtitles/s2.vtt",
//     s3: "/subtitles/s3.vtt",
//     s4: "/subtitles/s4.vtt",
//     m9: "/subtitles/m9.vtt",
//     m10: "/subtitles/m10.vtt",
//     m11: "/subtitles/m11.vtt",
//     m12: "/subtitles/m12.vtt",
//     m13: "/subtitles/m13.vtt",
//   };

//   const subtitleSrc = item?.id ? subtitleMap[item.id] || "" : "";

//   // ✅ When route id changes: hard reload video + autoplay
//   useEffect(() => {
//     const v = videoRef.current;
//     if (!v) return;

//     try {
//       v.pause();
//       v.currentTime = 0;
//       v.load();

//       // Try autoplay after switching (works best with user interaction already happened)
//       const tryPlay = () => {
//         const p = v.play();
//         if (p && typeof p.catch === "function") p.catch(() => {});
//       };

//       // Wait a moment so browser finishes attaching source/track
//       const t = setTimeout(tryPlay, 120);
//       return () => clearTimeout(t);
//     } catch (e) {
//       // ignore
//     }
//   }, [id]);

//   // ✅ Optional: scroll to top on change (feels better)
//   useEffect(() => {
//     window.scrollTo({ top: 0, behavior: "smooth" });
//   }, [id]);

//   if (!item) {
//     return (
//       <div className="nx-app">
//         <Navbar />
//         <div style={{ paddingTop: 90, paddingLeft: 28 }}>
//           Not found. <button onClick={() => nav("/")}>Go Home</button>
//         </div>
//       </div>
//     );
//   }

//   // ✅ Poster before play (fallback if you don’t have thumb)
//   const posterUrl =
//     item.thumb ||
//     `https://picsum.photos/seed/${encodeURIComponent(item.id)}/1200/700`;

//   return (
//     <div className="nx-app">
//       <Navbar />

//       <div className="nx-watch">
//         {/* LEFT: Player */}
//         <div className="nx-player">
//           <div className="nx-player__top">
//             <button className="nx-btn2" onClick={() => nav(-1)}>
//               ← Back
//             </button>
//             <div className="nx-player__title">{item.title}</div>
//             <div />
//           </div>

//           <div className="nx-video">
//             <div className="nx-netflixPlayer">
//               <video
//                 key={id}
//                 ref={videoRef}
//                 className="nx-netflixVideo"
//                 controls
//                 playsInline
//                 preload="metadata"
//                 poster={posterUrl}
//               >
//                 <source src={item.video} type="video/mp4" />

//                 {/* ✅ SUBTITLES */}
//                 {subtitleSrc && (
//                   <track
//                     label="English"
//                     kind="subtitles"
//                     srcLang="en"
//                     src={subtitleSrc}
//                     default
//                   />
//                 )}
//               </video>
//             </div>
//           </div>
//         </div>

//         {/* RIGHT: More Like This */}
//         <div className="nx-side">
//           <div className="nx-side__head">More Like This</div>
//           <div className="nx-side__list">
//             {moreLikeThis.map((m) => (
//               <div
//                 key={m.id}
//                 className="nx-side__item"
//                 onClick={() => nav(`/watch/${m.id}`)}
//               >
//                 <VideoThumb
//                   className="nx-side__thumb"
//                   src={m.video}
//                   alt={m.title}
//                   fallback={m.thumb || `https://picsum.photos/seed/${m.id}/600/360`}
//                   seekTo={0.1}
//                 />
//                 <div>
//                   <div className="nx-side__title">{m.title}</div>
//                   <div className="nx-side__sub">{m.duration || ""}</div>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }




// import { useMemo, useEffect, useRef } from "react";
// import { useNavigate, useParams } from "react-router-dom";
// import Navbar from "../components/Navbar";
// import VideoThumb from "../components/VideoThumb";
// import { allMoviesFlat, findMovieById } from "../data/movies";

// export default function Watch() {
//   const { id } = useParams();
//   const nav = useNavigate();
//   const videoRef = useRef(null);

//   const item = useMemo(() => findMovieById(id), [id]);

//   const moreLikeThis = useMemo(() => {
//     const list = allMoviesFlat().filter((x) => x.id !== id);
//     return list.slice(0, 12);
//   }, [id]);

//   useEffect(() => {
//     if (videoRef.current) {
//       videoRef.current.pause();
//       videoRef.current.load();
//     }
//   }, [id]);

//   if (!item) {
//     return (
//       <div className="nx-app">
//         <Navbar />
//         <div style={{ paddingTop: 90, paddingLeft: 28 }}>
//           Not found. <button onClick={() => nav("/")}>Go Home</button>
//         </div>
//       </div>
//     );
//   }

//   // ✅ subtitle mapping by VIDEO ID
//   const subtitleMap = {
//     s1: "/subtitles/s1.vtt",
//     s2: "/subtitles/s2.vtt",
//     s3: "/subtitles/s3.vtt",
//     s4: "/subtitles/s4.vtt",
//     m9: "/subtitles/m9.vtt",
//     m10: "/subtitles/m10.vtt",
//     m11: "/subtitles/m11.vtt",
//     m12: "/subtitles/m12.vtt",
//     m13: "/subtitles/m13.vtt",
//   };

//   const subtitleSrc = subtitleMap[item.id] || "";

//   return (
//     <div className="nx-app">
//       <Navbar />

//       <div className="nx-watch">
//         {/* LEFT: Player */}
//         <div className="nx-player">
//           <div className="nx-player__top">
//             <button className="nx-btn2" onClick={() => nav(-1)}>
//               ← Back
//             </button>
//             <div className="nx-player__title">{item.title}</div>
//             <div />
//           </div>

//           <div className="nx-video">
//             <div className="nx-netflixPlayer">
//               <video
//                 key={id}
//                 ref={videoRef}
//                 className="nx-netflixVideo"
//                 controls
//                 playsInline
//                 preload="metadata"
//               >
//                 <source src={item.video} type="video/mp4" />

//                 {/* ✅ SUBTITLES */}
//                 {subtitleSrc && (
//                   <track
//                     label="English"
//                     kind="subtitles"
//                     srcLang="en"
//                     src={subtitleSrc}
//                     default
//                   />
//                 )}
//               </video>
//             </div>
//           </div>
//         </div>

//         {/* RIGHT: More Like This */}
//         <div className="nx-side">
//           <div className="nx-side__head">More Like This</div>
//           <div className="nx-side__list">
//             {moreLikeThis.map((m) => (
//               <div
//                 key={m.id}
//                 className="nx-side__item"
//                 onClick={() => nav(`/watch/${m.id}`)}
//               >
//                 <VideoThumb
//                   className="nx-side__thumb"
//                   src={m.video}
//                   alt={m.title}
//                   fallback={m.thumb || `https://picsum.photos/seed/${m.id}/600/360`}
//                   seekTo={0.1}
//                 />
//                 <div>
//                   <div className="nx-side__title">{m.title}</div>
//                   <div className="nx-side__sub">{m.duration || ""}</div>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }



// src/pages/Watch.js
// import { useMemo, useEffect, useRef, useState } from "react";
// import { useNavigate, useParams } from "react-router-dom";
// import Navbar from "../components/Navbar";
// import VideoThumb from "../components/VideoThumb";
// import { allMoviesFlat, findMovieById } from "../data/movies";
// import { setProgress } from "../utils/progress";

// export default function Watch() {
//   const { id } = useParams();
//   const nav = useNavigate();
//   const videoRef = useRef(null);

//   const [speed, setSpeed] = useState(1);
//   const [subsOn, setSubsOn] = useState(true);

//   const item = useMemo(() => findMovieById(id), [id]);

//   const moreLikeThis = useMemo(() => {
//     const list = allMoviesFlat().filter((x) => x.id !== id);
//     return list.slice(0, 12);
//   }, [id]);

//   // ✅ reload video correctly when switching items
//   useEffect(() => {
//     if (videoRef.current) {
//       videoRef.current.pause();
//       videoRef.current.load();
//       videoRef.current.playbackRate = speed;
//     }
//     // eslint-disable-next-line react-hooks/exhaustive-deps
//   }, [id]);

//   // ✅ apply speed
//   useEffect(() => {
//     if (videoRef.current) videoRef.current.playbackRate = speed;
//   }, [speed]);

//   // ✅ save progress often
//   useEffect(() => {
//     const v = videoRef.current;
//     if (!v || !id) return;

//     const onTime = () => setProgress(id, v.currentTime, v.duration);
//     const onPause = () => setProgress(id, v.currentTime, v.duration);
//     const onEnded = () => setProgress(id, v.currentTime, v.duration);

//     v.addEventListener("timeupdate", onTime);
//     v.addEventListener("pause", onPause);
//     v.addEventListener("ended", onEnded);

//     return () => {
//       v.removeEventListener("timeupdate", onTime);
//       v.removeEventListener("pause", onPause);
//       v.removeEventListener("ended", onEnded);
//     };
//   }, [id]);

//   if (!item) {
//     return (
//       <div className="nx-app">
//         <Navbar />
//         <div style={{ paddingTop: 90, paddingLeft: 28 }}>
//           Not found. <button onClick={() => nav("/")}>Go Home</button>
//         </div>
//       </div>
//     );
//   }

//   // ✅ Subtitle file mapping
//   const subtitleMap = {
//     s1: "/subtitles/s1.vtt",
//     s2: "/subtitles/s2.vtt",
//     s3: "/subtitles/s3.vtt",
//     s4: "/subtitles/s4.vtt",
//     m9: "/subtitles/m9.vtt",
//   };

//   const subtitleSrc = subtitleMap[id] || "";

//   const jump = (sec) => {
//     const v = videoRef.current;
//     if (!v) return;
//     v.currentTime = Math.max(0, v.currentTime + sec);
//     v.play().catch(() => {});
//   };

//   const cycleSpeed = () => {
//     const next = speed === 1 ? 1.25 : speed === 1.25 ? 1.5 : speed === 1.5 ? 2 : 1;
//     setSpeed(next);
//   };

//   const toggleSubs = () => {
//     const v = videoRef.current;
//     if (!v) return;

//     const tracks = v.textTracks;
//     if (!tracks || tracks.length === 0) {
//       setSubsOn(false);
//       return;
//     }

//     const nextOn = !subsOn;
//     for (let i = 0; i < tracks.length; i++) {
//       tracks[i].mode = nextOn ? "showing" : "disabled";
//     }
//     setSubsOn(nextOn);
//   };

//   return (
//     <div className="nx-app">
//       <Navbar />

//       <div className="nx-watch">
//         {/* LEFT: Player */}
//         <div className="nx-player">
//           <div className="nx-player__top">
//             <button className="nx-btn2" onClick={() => nav(-1)}>
//               ← Back
//             </button>
//             <div className="nx-player__title">{item.title}</div>
//             <div style={{ width: 64 }} />
//           </div>

//           <div className="nx-video">
//             <div className="nx-netflixPlayer">
//               <video
//                 key={id}
//                 ref={videoRef}
//                 className="nx-netflixVideo"
//                 controls
//                 playsInline
//                 preload="metadata"
//               >
//                 <source src={item.video} type="video/mp4" />

//                 {/* ✅ SUBTITLES */}
//                 {subtitleSrc && (
//                   <track
//                     label="English"
//                     kind="subtitles"
//                     srcLang="en"
//                     src={subtitleSrc}
//                     default
//                   />
//                 )}
//               </video>

//               {/* ✅ extra controls overlay (does NOT break your current controls) */}
//               <div className="nx-floatControls">
//                 <button className="nx-fbtn" onClick={() => jump(-10)}>⟲ 10</button>
//                 <button className="nx-fbtn" onClick={() => jump(10)}>10 ⟳</button>
//                 <button className="nx-fbtn" onClick={cycleSpeed}>{speed}x</button>
//                 <button className="nx-fbtn" onClick={toggleSubs}>
//                   {subsOn ? "CC ON" : "CC OFF"}
//                 </button>
//               </div>
//             </div>
//           </div>
//         </div>

//         {/* RIGHT: More Like This */}
//         <div className="nx-side">
//           <div className="nx-side__head">More Like This</div>
//           <div className="nx-side__list">
//             {moreLikeThis.map((m) => (
//               <div
//                 key={m.id}
//                 className="nx-side__item"
//                 onClick={() => nav(`/watch/${m.id}`)}
//               >
//                 <VideoThumb
//                   className="nx-side__thumb"
//                   src={m.video}
//                   alt={m.title}
//                   fallback={m.thumb || `https://picsum.photos/seed/${m.id}/600/360`}
//                   seekTo={0.1}
//                 />
//                 <div>
//                   <div className="nx-side__title">{m.title}</div>
//                   <div className="nx-side__sub">{m.duration || ""}</div>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }



// src/pages/Watch.js


// import { useMemo } from "react";
// import { useNavigate, useParams } from "react-router-dom";
// import Navbar from "../components/Navbar";
// import VideoThumb from "../components/VideoThumb";
// import { allMoviesFlat, findMovieById } from "../data/movies";
// import NxPlayer from "../components/NxPlayer";

// export default function Watch() {
//   const { id } = useParams();
//   const nav = useNavigate();

//   const item = useMemo(() => findMovieById(id), [id]);

//   const all = useMemo(() => allMoviesFlat(), []);
//   const idx = useMemo(() => all.findIndex((x) => x.id === id), [all, id]);

//   const moreLikeThis = useMemo(() => {
//     const list = all.filter((x) => x.id !== id);
//     return list.slice(0, 12);
//   }, [all, id]);

//   if (!item) {
//     return (
//       <div className="nx-app">
//         <Navbar />
//         <div style={{ paddingTop: 90, paddingLeft: 28 }}>
//           Not found. <button onClick={() => nav("/")}>Go Home</button>
//         </div>
//       </div>
//     );
//   }

//   // ✅ Subtitle mapping (put your .vtt files in public/subtitles/)
//   const subtitleMap = {
//     s1: "/subtitles/s1.vtt",
//     s2: "/subtitles/s2.vtt",
//     s3: "/subtitles/s3.vtt",
//     s4: "/subtitles/s4.vtt",
//     m9: "/subtitles/m9.vtt",
//   };
//   const subtitleSrc = subtitleMap[id] || "";

//   // ✅ Play Next (global order)
//   const playNext = () => {
//     if (idx < 0) return;
//     const next = all[(idx + 1) % all.length];
//     if (next?.id) nav(`/watch/${next.id}`);
//   };

//   return (
//     <div className="nx-app">
//       <Navbar />

//       <div className="nx-watch">
//         {/* LEFT: Player */}
//         <div className="nx-player">
//           <div className="nx-player__top">
//             <button className="nx-btn2" onClick={() => nav(-1)}>
//               ← Back
//             </button>
//             <div className="nx-player__title">{item.title}</div>
//             <div />
//           </div>

//           <div className="nx-video">
//             <NxPlayer
//               id={id}
//               src={item.video}
//               title={item.title}
//               poster={item.thumb || ""}
//               subtitleSrc={subtitleSrc}
//               onEndedNext={playNext}
//             />
//           </div>
//         </div>

//         {/* RIGHT: More Like This */}
//         <div className="nx-side">
//           <div className="nx-side__head">More Like This</div>
//           <div className="nx-side__list">
//             {moreLikeThis.map((m) => (
//               <div
//                 key={m.id}
//                 className="nx-side__item"
//                 onClick={() => nav(`/watch/${m.id}`)}
//               >
//                 <VideoThumb
//                   className="nx-side__thumb"
//                   src={m.video}
//                   alt={m.title}
//                   fallback={m.thumb || `https://picsum.photos/seed/${m.id}/600/360`}
//                   seekTo={0.1}
//                 />
//                 <div>
//                   <div className="nx-side__title">{m.title}</div>
//                   <div className="nx-side__sub">{m.duration || ""}</div>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }



// import { useMemo, useEffect, useRef } from "react";
// import { useNavigate, useParams } from "react-router-dom";
// import Navbar from "../components/Navbar";
// import VideoThumb from "../components/VideoThumb";
// import { allMoviesFlat, findMovieById } from "../data/movies";
// import { setProgress, clearProgress, incrementView } from "../utils/progress";
// import { highlights } from "../data/highlights";


// export default function Watch() {
//   const { id } = useParams();
//   const nav = useNavigate();
//   const videoRef = useRef(null);
//   const moments = highlights[id] || [];



//   // prevents counting multiple views in one play session
//   const viewCountedRef = useRef(false);

//   const item = useMemo(() => findMovieById(id), [id]);

//   const moreLikeThis = useMemo(() => {
//     const list = allMoviesFlat().filter((x) => x.id !== id);
//     return list.slice(0, 12);
//   }, [id]);

//   useEffect(() => {
//     // reset when switching videos
//     viewCountedRef.current = false;

//     if (videoRef.current) {
//       videoRef.current.pause();
//       videoRef.current.load();
//     }
//   }, [id]);

//   if (!item) {
//     return (
//       <div className="nx-app">
//         <Navbar />
//         <div style={{ paddingTop: 90, paddingLeft: 28 }}>
//           Not found. <button onClick={() => nav("/")}>Go Home</button>
//         </div>
//       </div>
//     );
//   }

//   // Subtitle file mapping (by id)
//   const subtitleMap = {
//     s1: "/subtitles/s1.vtt",
//     s2: "/subtitles/s2.vtt",
//     s3: "/subtitles/s3.vtt",
//     s4: "/subtitles/s4.vtt",
//     m9: "/subtitles/m9.vtt",
//   };
//   const subtitleSrc = subtitleMap[id] || "";

//   const handleTimeUpdate = () => {
//     const v = videoRef.current;
//     if (!v) return;
//     setProgress(id, v.currentTime, v.duration);
//   };

//   const handleLoadedMetadata = () => {
//     const v = videoRef.current;
//     if (!v) return;
//     // store initial duration (time 0)
//     setProgress(id, v.currentTime || 0, v.duration || 0);
//   };

//   const handleEnded = () => {
//     clearProgress(id); // remove from continue watching after finished
//   };

//   const handlePlay = () => {
//     // count 1 view per watch session
//     if (!viewCountedRef.current) {
//       incrementView(id);
//       viewCountedRef.current = true;
//     }
//   };

//   return (
//     <div className="nx-app">
//       <Navbar />

//       <div className="nx-watch">
//         {/* LEFT: Player */}
//         <div className="nx-player">
//           <div className="nx-player__top">
//             <button className="nx-btn2" onClick={() => nav(-1)}>
//               ← Back
//             </button>
//             <div className="nx-player__title">{item.title}</div>
//             <div />
//           </div>

//           <div className="nx-video">
//             <div className="nx-netflixPlayer">
//               <video
//                 key={id}
//                 ref={videoRef}
//                 className="nx-netflixVideo"
//                 controls
//                 playsInline
//                 preload="metadata"
//                 onTimeUpdate={handleTimeUpdate}
//                 onLoadedMetadata={handleLoadedMetadata}
//                 onEnded={handleEnded}
//                 onPlay={handlePlay}
//               >
//                 <source src={item.video} type="video/mp4" />

//                 {/* ✅ SUBTITLES */}
//                 {subtitleSrc && (
//                   <track
//                     label="English"
//                     kind="subtitles"
//                     srcLang="en"
//                     src={subtitleSrc}
//                     default
//                   />
//                 )}
//               </video>
//             </div>
//           </div>
//         </div>

//         {/* RIGHT: More Like This */}
//         <div className="nx-side">
//           <div className="nx-side__head">More Like This</div>
//           <div className="nx-side__list">
//             {moreLikeThis.map((m) => (
//               <div
//                 key={m.id}
//                 className="nx-side__item"
//                 onClick={() => nav(`/watch/${m.id}`)}
//               >
//                 <VideoThumb
//                   className="nx-side__thumb"
//                   src={m.video}
//                   alt={m.title}
//                   fallback={m.thumb || `https://picsum.photos/seed/${m.id}/600/360`}
//                   seekTo={0.1}
//                 />
//                 <div>
//                   <div className="nx-side__title">{m.title}</div>
//                   <div className="nx-side__sub">{m.duration || ""}</div>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }



// import { useMemo, useEffect, useRef } from "react";
// import { useNavigate, useParams } from "react-router-dom";
// import Navbar from "../components/Navbar";
// import VideoThumb from "../components/VideoThumb";
// import { allMoviesFlat, findMovieById } from "../data/movies";
// import { setProgress, clearProgress, incrementView } from "../utils/progress";
// import { highlights } from "../data/highlights";

// export default function Watch() {
//   const { id } = useParams();
//   const nav = useNavigate();
//   const videoRef = useRef(null);

//   const moments = useMemo(() => {
//   // try by id first
//   if (highlights[id]) return highlights[id];

//   // then try by slug from title
//   const slug = (item?.title || "")
//     .toLowerCase()
//     .replace(/[^a-z0-9]+/g, "-")
//     .replace(/(^-|-$)/g, "");

//   return highlights[slug] || [];
// }, [id, item]);


//   // prevents counting multiple views in one play session
//   const viewCountedRef = useRef(false);

//   const item = useMemo(() => findMovieById(id), [id]);

//   const moreLikeThis = useMemo(() => {
//     const list = allMoviesFlat().filter((x) => x.id !== id);
//     return list.slice(0, 12);
//   }, [id]);

//   useEffect(() => {
//     viewCountedRef.current = false;

//     if (videoRef.current) {
//       videoRef.current.pause();
//       videoRef.current.load();
//     }
//   }, [id]);

//   if (!item) {
//     return (
//       <div className="nx-app">
//         <Navbar />
//         <div style={{ paddingTop: 90, paddingLeft: 28 }}>
//           Not found. <button onClick={() => nav("/")}>Go Home</button>
//         </div>
//       </div>
//     );
//   }

//   // Subtitle file mapping (by id)
//   const subtitleMap = {
//     s1: "/subtitles/s1.vtt",
//     s2: "/subtitles/s2.vtt",
//     s3: "/subtitles/s3.vtt",
//     s4: "/subtitles/s4.vtt",
//     m9: "/subtitles/m9.vtt",
//   };
//   const subtitleSrc = subtitleMap[id] || "";

//   const handleTimeUpdate = () => {
//     const v = videoRef.current;
//     if (!v) return;
//     setProgress(id, v.currentTime, v.duration);
//   };

//   const handleLoadedMetadata = () => {
//     const v = videoRef.current;
//     if (!v) return;
//     setProgress(id, v.currentTime || 0, v.duration || 0);
//   };

//   const handleEnded = () => {
//     clearProgress(id);
//   };

//   const handlePlay = () => {
//     if (!viewCountedRef.current) {
//       incrementView(id);
//       viewCountedRef.current = true;
//     }
//   };

//   // ✅ +10 / -10 seconds controls (no UI redesign)
//   const jump = (sec) => {
//     const v = videoRef.current;
//     if (!v) return;
//     const next = Math.min(Math.max(0, v.currentTime + sec), v.duration || Infinity);
//     v.currentTime = next;
//     v.play().catch(() => {});
//   };

//   // ✅ click highlight → jump & play
//   const jumpToMoment = (t) => {
//     const v = videoRef.current;
//     if (!v) return;
//     v.currentTime = Math.max(0, t);
//     v.play().catch(() => {});
//   };

//   return (
//     <div className="nx-app">
//       <Navbar />

//       <div className="nx-watch">
//         {/* LEFT: Player */}
//         <div className="nx-player">
//           <div className="nx-player__top">
//             <button className="nx-btn2" onClick={() => nav(-1)}>
//               ← Back
//             </button>

//             <div className="nx-player__title">{item.title}</div>

//             {/* ✅ keep UI minimal, but add jump buttons */}
//             <div style={{ display: "flex", gap: 8 }}>
//               <button className="nx-btn2" onClick={() => jump(-10)}>
//                 ⟲ 10s
//               </button>
//               <button className="nx-btn2" onClick={() => jump(10)}>
//                 10s ⟳
//               </button>
//             </div>
//           </div>

//           <div className="nx-video">
//             <div className="nx-netflixPlayer">
//               <video
//                 key={id}
//                 ref={videoRef}
//                 className="nx-netflixVideo"
//                 controls
//                 playsInline
//                 preload="metadata"
//                 onTimeUpdate={handleTimeUpdate}
//                 onLoadedMetadata={handleLoadedMetadata}
//                 onEnded={handleEnded}
//                 onPlay={handlePlay}
//               >
//                 <source src={item.video} type="video/mp4" />

//                 {/* ✅ SUBTITLES */}
//                 {subtitleSrc && (
//                   <track
//                     label="English"
//                     kind="subtitles"
//                     srcLang="en"
//                     src={subtitleSrc}
//                     default
//                   />
//                 )}
//               </video>
//             </div>

//             {/* ✅ BEST MOMENTS / HIGHLIGHTS (you wanted this back) */}
//             {moments.length > 0 && (
//               <div style={{ marginTop: 14 }}>
//                 <div style={{ fontWeight: 900, marginBottom: 8, opacity: 0.95 }}>
//                   Best Moments
//                 </div>

//                 <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
//                   {moments.map((m, idx) => (
//                     <button
//                       key={idx}
//                       className="nx-btn2"
//                       onClick={() => jumpToMoment(m.time)}
//                       style={{ padding: "7px 10px" }}
//                       title={`Jump to ${m.time}s`}
//                     >
//                       ⏱ {m.label}
//                     </button>
//                   ))}
//                 </div>
//               </div>
//             )}
//           </div>
//         </div>

//         {/* RIGHT: More Like This */}
//         <div className="nx-side">
//           <div className="nx-side__head">More Like This</div>
//           <div className="nx-side__list">
//             {moreLikeThis.map((m) => (
//               <div
//                 key={m.id}
//                 className="nx-side__item"
//                 onClick={() => nav(`/watch/${m.id}`)}
//               >
//                 <VideoThumb
//                   className="nx-side__thumb"
//                   src={m.video}
//                   alt={m.title}
//                   fallback={m.thumb || `https://picsum.photos/seed/${m.id}/600/360`}
//                   seekTo={0.1}
//                 />
//                 <div>
//                   <div className="nx-side__title">{m.title}</div>
//                   <div className="nx-side__sub">{m.duration || ""}</div>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }


import { useMemo, useEffect, useRef, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import Navbar from "../components/Navbar";
import VideoThumb from "../components/VideoThumb";
import { allMoviesFlat, findMovieById } from "../data/movies";
import { setProgress, clearProgress, incrementView } from "../utils/progress";
import { highlights } from "../data/highlights";

const MYLIST_KEY = "enya_mylist_ids";

function getMyListIds() {
  try {
    const raw = localStorage.getItem(MYLIST_KEY);
    const arr = raw ? JSON.parse(raw) : [];
    return Array.isArray(arr) ? arr : [];
  } catch {
    return [];
  }
}

function toggleMyListId(id) {
  const ids = getMyListIds();
  const exists = ids.includes(id);
  const next = exists ? ids.filter((x) => x !== id) : [...ids, id];
  localStorage.setItem(MYLIST_KEY, JSON.stringify(next));
  return next;
}

export default function Watch() {
  const { id } = useParams();
  const nav = useNavigate();

  const videoRef = useRef(null);
  const viewCountedRef = useRef(false);

  const item = useMemo(() => findMovieById(id), [id]);

  // ✅ Highlights (works with either id keys OR title slug keys)
  const moments = useMemo(() => {
    if (!item) return [];
    if (highlights[id]) return highlights[id];

    const slug = (item.title || "")
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "");

    return highlights[slug] || [];
  }, [id, item]);

  const [myListIds, setMyListIds] = useState(() => getMyListIds());

  const isInMyList = useMemo(() => myListIds.includes(id), [myListIds, id]);

  const moreLikeThis = useMemo(() => {
    const list = allMoviesFlat().filter((x) => x.id !== id);
    return list.slice(0, 12);
  }, [id]);

  useEffect(() => {
    // reset view counter when switching videos
    viewCountedRef.current = false;

    // reload video when id changes
    const v = videoRef.current;
    if (v) {
      v.pause();
      v.load();
    }
  }, [id]);

  if (!item) {
    return (
      <div className="nx-app">
        <Navbar />
        <div style={{ paddingTop: 90, paddingLeft: 28 }}>
          Not found. <button onClick={() => nav("/")}>Go Home</button>
        </div>
      </div>
    );
  }

  // ✅ Subtitle file mapping (by id)
  const subtitleMap = {
    s1: "/subtitles/s1.vtt",
    s2: "/subtitles/s2.vtt",
    s3: "/subtitles/s3.vtt",
    s4: "/subtitles/s4.vtt",
    m9: "/subtitles/m9.vtt",
  };
  const subtitleSrc = subtitleMap[id] || "";

  // ===== Buttons (WORKING) =====
  const restartVideo = () => {
    const v = videoRef.current;
    if (!v) return;
    v.currentTime = 0;
    v.play?.();
  };

  const seekBy = (delta) => {
    const v = videoRef.current;
    if (!v) return;
    const next = Math.min(
      Math.max(0, (v.currentTime || 0) + delta),
      Math.max(0, (v.duration || 0) - 0.1)
    );
    v.currentTime = next;
    v.play?.();
  };

  const jumpTo = (t) => {
    const v = videoRef.current;
    if (!v) return;
    v.currentTime = Math.min(Math.max(0, t), Math.max(0, (v.duration || 0) - 0.1));
    v.play?.();
  };

  const onToggleMyList = () => {
    const next = toggleMyListId(id);
    setMyListIds(next);
  };

  // ===== Progress + Views (your existing logic) =====
  const handleTimeUpdate = () => {
    const v = videoRef.current;
    if (!v) return;
    setProgress(id, v.currentTime, v.duration);
  };

  const handleLoadedMetadata = () => {
    const v = videoRef.current;
    if (!v) return;
    setProgress(id, v.currentTime || 0, v.duration || 0);
  };

  const handleEnded = () => {
    clearProgress(id);
  };

  const handlePlay = () => {
    if (!viewCountedRef.current) {
      incrementView(id);
      viewCountedRef.current = true;
    }
  };

  return (
    <div className="nx-app">
      <Navbar />

      <div className="nx-watch">
        {/* LEFT: Player */}
        <div className="nx-player">
          <div className="nx-player__top">
            <button className="nx-btn2" onClick={() => nav(-1)} type="button">
              ← Back
            </button>
            <div className="nx-player__title">{item.title}</div>
            <div />
          </div>

          <div className="nx-video">
            <div className="nx-netflixPlayer">
              <video
                key={id}
                ref={videoRef}
                className="nx-netflixVideo"
                controls
                playsInline
                preload="metadata"
                onTimeUpdate={handleTimeUpdate}
                onLoadedMetadata={handleLoadedMetadata}
                onEnded={handleEnded}
                onPlay={handlePlay}
              >
                <source src={item.video} type="video/mp4" />

                {/* ✅ SUBTITLES */}
                {subtitleSrc && (
                  <track
                    label="English"
                    kind="subtitles"
                    srcLang="en"
                    src={subtitleSrc}
                    default
                  />
                )}
              </video>
            </div>

            {/* ✅ ACTION BUTTONS (working) */}
            <div style={{ display: "flex", gap: 10, marginTop: 12, flexWrap: "wrap" }}>
              <button className="nx-btn2" type="button" onClick={() => seekBy(-10)}>
                ⏪ -10s
              </button>
              <button className="nx-btn2" type="button" onClick={restartVideo}>
                ⟲ Restart
              </button>
              <button className="nx-btn2" type="button" onClick={() => seekBy(10)}>
                +10s ⏩
              </button>
              <button className="nx-btn2" type="button" onClick={onToggleMyList}>
                {isInMyList ? "✓ In My List" : "+ Add to My List"}
              </button>
            </div>

            {/* ✅ BEST MOMENTS (working) */}
            {moments.length > 0 && (
              <div style={{ marginTop: 14 }}>
                <div style={{ fontWeight: 900, marginBottom: 8, opacity: 0.9 }}>
                  Best Moments
                </div>
                <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
                  {moments.map((m) => (
                    <button
                      key={`${m.time}-${m.label}`}
                      className="nx-btn2"
                      type="button"
                      onClick={() => jumpTo(m.time)}
                      title={`Jump to ${m.time}s`}
                    >
                      {m.label}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* RIGHT: More Like This */}
        <div className="nx-side">
          <div className="nx-side__head">More Like This</div>
          <div className="nx-side__list">
            {moreLikeThis.map((m) => (
              <div
                key={m.id}
                className="nx-side__item"
                onClick={() => nav(`/watch/${m.id}`)}
              >
                <VideoThumb
  id={m.id}
  className="nx-side__thumb"
  src={m.video}
  alt={m.title}
  fallback={m.thumb || `https://picsum.photos/seed/${m.id}/600/360.jpg`}
  seekTo={0.1}
/>

                <div>
                  <div className="nx-side__title">{m.title}</div>
                  <div className="nx-side__sub">{m.duration || ""}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
