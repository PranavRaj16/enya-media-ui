// import React, { useMemo } from "react";
// import { useNavigate, useParams } from "react-router-dom";
// import Navbar from "../components/Navbar";
// import { sections } from "../data/movies";

// function slugify(title) {
//   return (title || "")
//     .toLowerCase()
//     .replace(/&/g, "and")
//     .replace(/[^a-z0-9]+/g, "-")
//     .replace(/(^-|-$)/g, "");
// }

// export default function ViewAll() {
//   const { sectionKey } = useParams();
//   const nav = useNavigate();

//   const section = useMemo(() => {
//     // match by slug(title) OR by exact title if you ever pass title directly
//     return (
//       sections.find((s) => slugify(s.title) === sectionKey) ||
//       sections.find((s) => s.title === sectionKey) ||
//       null
//     );
//   }, [sectionKey]);

//   const items = section?.items || [];

//   return (
//     <div className="nx-app">
//       <Navbar />

//       <div style={{ paddingTop: 74, paddingLeft: 28, paddingRight: 28, paddingBottom: 28 }}>
//         <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 14 }}>
//           <button className="nx-btn nx-btn--ghost" onClick={() => nav(-1)}>
//             ← Back
//           </button>
//           <div style={{ fontWeight: 900, fontSize: 18 }}>
//             {section?.title || "View All"}
//           </div>
//         </div>

//         {!section ? (
//           <div style={{ opacity: 0.8, lineHeight: 1.6 }}>
//             Section not found.
//             <div style={{ marginTop: 6, opacity: 0.75 }}>
//               Tip: make sure your View All link matches the section title.
//             </div>
//           </div>
//         ) : (
//           <div className="nx-viewallGrid">
//             {items.map((m) => (
//               <button
//                 key={m.id}
//                 className="nx-viewallCard"
//                 onClick={() => nav(`/watch/${m.id}`)}
//               >
//                 <div className="nx-viewallThumb">
//                   <img
//                     src={m.thumb || "https://picsum.photos/seed/" + m.id + "/600/360"}
//                     alt={m.title}
//                   />
//                   <div className="nx-viewallDur">{m.duration}</div>
//                 </div>

//                 <div className="nx-viewallMeta">
//                   <div className="nx-viewallTitle">{m.title}</div>
//                   <div className="nx-viewallSub">{m.uploadedAt || ""}</div>
//                 </div>
//               </button>
//             ))}
//           </div>
//         )}
//       </div>
//     </div>
//   );
// }


// import React, { useMemo } from "react";
// import { useNavigate, useParams } from "react-router-dom";
// import Navbar from "../components/Navbar";
// import { sections } from "../data/movies";
// import VideoThumb from "../components/VideoThumb";

// /* convert section title → URL safe key */
// function slugify(title) {
//   return (title || "")
//     .toLowerCase()
//     .replace(/&/g, "and")
//     .replace(/[^a-z0-9]+/g, "-")
//     .replace(/(^-|-$)/g, "");
// }

// export default function ViewAll() {
//   const { sectionKey } = useParams();
//   const nav = useNavigate();

//   const section = useMemo(() => {
//     return (
//       sections.find((s) => slugify(s.title) === sectionKey) || null
//     );
//   }, [sectionKey]);

//   const items = section?.items || [];

//   return (
//     <div className="nx-app">
//       <Navbar />

//       <div
//         style={{
//           paddingTop: 74,
//           paddingLeft: 28,
//           paddingRight: 28,
//           paddingBottom: 28,
//         }}
//       >
//         {/* Header */}
//         <div
//           style={{
//             display: "flex",
//             alignItems: "center",
//             gap: 12,
//             marginBottom: 16,
//           }}
//         >
//           <button
//             className="nx-btn nx-btn--ghost"
//             onClick={() => nav(-1)}
//           >
//             ← Back
//           </button>

//           <div style={{ fontWeight: 900, fontSize: 18 }}>
//             {section?.title || "View All"}
//           </div>
//         </div>

//         {/* Grid */}
//         {!section ? (
//           <div style={{ opacity: 0.75 }}>
//             Section not found
//           </div>
//         ) : (
//           <div className="nx-viewallGrid">
//             {items.map((m) => (
//               <button
//                 key={m.id}
//                 className="nx-viewallCard"
//                 onClick={() => nav(`/watch/${m.id}`)}
//                 type="button"
//               >
//                 {/* 🔥 FIRST FRAME THUMBNAIL */}
//                 <div className="nx-viewallThumb">
//                   <VideoThumb
//                     src={m.video}
//                     alt={m.title}
//                     fallback={
//                       m.thumb ||
//                       `https://picsum.photos/seed/${m.id}/600/360`
//                     }
//                     seekTo={0.1}
//                   />
//                   <div className="nx-viewallDur">{m.duration}</div>
//                 </div>

//                 <div className="nx-viewallMeta">
//                   <div className="nx-viewallTitle">{m.title}</div>
//                   <div className="nx-viewallSub">
//                     {m.uploadedAt || ""}
//                   </div>
//                 </div>
//               </button>
//             ))}
//           </div>
//         )}
//       </div>
//     </div>
//   );
// }



// import React, { useMemo } from "react";
// import { useNavigate, useParams } from "react-router-dom";
// import Navbar from "../components/Navbar";
// import VideoThumb from "../components/VideoThumb";
// import { sections, shortFilms, movies, rereleases } from "../data/movies";

// function normalizeKey(k) {
//   return (k || "").toLowerCase().replace(/\s+/g, "-");
// }

// export default function ViewAll() {
//   const nav = useNavigate();
//   const { sectionKey } = useParams();

//   const { title, items } = useMemo(() => {
//     const key = normalizeKey(sectionKey);

//     // ✅ match sections: recommended/latest
//     const sec = sections.find((s) => normalizeKey(s.title) === key);
//     if (sec) return { title: sec.title, items: sec.items || [] };

//     // ✅ match arrays
//     if (key === "short-films" || key === "shortfilms")
//       return { title: "Short Films", items: shortFilms || [] };

//     if (key === "movies") return { title: "Movies", items: movies || [] };

//     if (key === "rereleases" || key === "re-releases" || key === "releases")
//       return { title: "Re-releases", items: rereleases || [] };

//     // fallback
//     return { title: "Videos", items: [] };
//   }, [sectionKey]);

//   return (
//     <div className="nx-app">
//       <Navbar />

//       <div className="nx-viewall">
//         <div className="nx-viewall__top">
//           <button className="nx-btn nx-btn--ghost" onClick={() => nav(-1)}>
//             ← Back
//           </button>
//           <div className="nx-viewall__title">{title}</div>
//         </div>

//         {items.length === 0 ? (
//           <div className="nx-viewall__empty">
//             No videos found in this section.
//           </div>
//         ) : (
//           <div className="nx-viewall__grid">
//             {items.map((m) => (
//               <button
//                 key={m.id}
//                 className="nx-gridCard"
//                 onClick={() => nav(`/watch/${m.id}`)}
//               >
//                 <div className="nx-gridCard__thumb">
//                   <VideoThumb
//                     src={m.video}
//                     alt={m.title}
//                     fallback={
//                       m.thumb ||
//                       `https://picsum.photos/seed/${m.id}/600/360.jpg`
//                     }
//                     seekTo={0.1}
//                   />
//                   <div className="nx-gridCard__dur">{m.duration}</div>
//                 </div>

//                 <div className="nx-gridCard__meta">
//                   <div className="nx-gridCard__title">{m.title}</div>
//                   <div className="nx-gridCard__sub">
//                     {m.uploadedAt ? `Uploaded: ${m.uploadedAt}` : ""}
//                   </div>
//                 </div>
//               </button>
//             ))}
//           </div>
//         )}
//       </div>
//     </div>
//   );
// }


// import React, { useMemo } from "react";
// import { useNavigate, useParams } from "react-router-dom";
// import Navbar from "../components/Navbar";
// import VideoThumb from "../components/VideoThumb";
// import { sections, shortFilms, movies, rereleases } from "../data/movies";

// function normalizeKey(k) {
//   return (k || "").toLowerCase().trim().replace(/\s+/g, "-");
// }

// function getViewData(sectionKey) {
//   const key = normalizeKey(sectionKey);

//   // match sections: recommended/latest (from sections array)
//   const sec = sections.find((s) => normalizeKey(s.title) === key);
//   if (sec) return { title: sec.title, items: sec.items || [], isRerelease: false };

//   // short films
//   if (key === "short-films" || key === "shortfilms")
//     return { title: "Short Films", items: shortFilms || [], isRerelease: false };

//   // movies
//   if (key === "movies")
//     return { title: "Movies", items: movies || [], isRerelease: false };

//   // re-releases
//   if (
//     key === "rereleases" ||
//     key === "re-releases" ||
//     key === "releases" ||
//     key === "re-release" ||
//     key === "rerelease"
//   )
//     return { title: "Re-releases", items: rereleases || [], isRerelease: true };

//   return { title: "Videos", items: [], isRerelease: false };
// }

// export default function ViewAll() {
//   const nav = useNavigate();
//   const { sectionKey } = useParams();

//   const { title, items, isRerelease } = useMemo(
//     () => getViewData(sectionKey),
//     [sectionKey]
//   );

//   return (
//     <div className="nx-app">
//       <Navbar />

//       <div className="nx-viewall">
//         <div className="nx-viewall__top">
//           <button className="nx-btn2" onClick={() => nav(-1)}>
//             ← Back
//           </button>
//           <div className="nx-viewall__title">{title}</div>
//         </div>

//         {items.length === 0 ? (
//           <div className="nx-viewall__empty">No videos found in this section.</div>
//         ) : (
//           <div className="nx-viewall__grid">
//             {items.map((m) => (
//               <button
//                 key={m.id}
//                 className="nx-gridCard"
//                 onClick={() => nav(`/watch/${m.id}`)}
//               >
//                 <div className="nx-gridCard__thumb">
//                   <VideoThumb
//                     src={m.video}
//                     alt={m.title}
//                     fallback={
//                       m.thumb || `https://picsum.photos/seed/${m.id}/600/360.jpg`
//                     }
//                     seekTo={0.1}
//                   />
//                   <div className="nx-gridCard__dur">{m.duration}</div>
//                 </div>

//                 <div className="nx-gridCard__meta">
//                   <div className="nx-gridCard__title">{m.title}</div>

//                   {/* normal sections */}
//                   {!isRerelease && (
//                     <div className="nx-gridCard__sub">
//                       {m.uploadedAt ? `Uploaded: ${m.uploadedAt}` : ""}
//                     </div>
//                   )}

//                   {/* rerelease extra info */}
//                   {isRerelease && (
//                     <div className="nx-rmeta">
//                       <div className="nx-rmeta__line">
//                         <b>Hero:</b> {m.hero || "-"}
//                       </div>
//                       <div className="nx-rmeta__line">
//                         <b>Heroine:</b> {m.heroine || "-"}
//                       </div>
//                       <div className="nx-rmeta__line">
//                         <b>Director:</b> {m.director || "-"}
//                       </div>
//                       <div className="nx-rmeta__line">
//                         <b>Original:</b> {m.originalReleaseDate || "-"}
//                       </div>
//                       <div className="nx-rmeta__line">
//                         <b>Re-release:</b> {m.rereleaseDate || "-"}
//                       </div>
//                       <div className="nx-rmeta__line">
//                         <b>Genre:</b> {m.genre || "-"}
//                       </div>
//                     </div>
//                   )}
//                 </div>
//               </button>
//             ))}
//           </div>
//         )}
//       </div>
//     </div>
//   );
// }



// import React, { useMemo } from "react";
// import { useNavigate, useParams } from "react-router-dom";
// import Navbar from "../components/Navbar";
// import VideoThumb from "../components/VideoThumb";
// import { sections, shortFilms, movies, rereleases, allMoviesFlat } from "../data/movies";
// import { getContinueWatchingList, getTrendingList } from "../utils/progress";

// function normalizeKey(k) {
//   return (k || "").toLowerCase().replace(/\s+/g, "-");
// }

// function getViewData(sectionKey) {
//   const key = normalizeKey(sectionKey);

//   // ✅ special sections from localStorage
//   if (key === "continue-watching") {
//     const items = getContinueWatchingList(allMoviesFlat(), { limit: 200 });
//     return { title: "Continue Watching", items, isRerelease: false };
//   }

//   if (key === "trending-now" || key === "trending") {
//     const items = getTrendingList(allMoviesFlat(), { limit: 200 });
//     return { title: "Trending Now", items, isRerelease: false };
//   }

//   // match sections: recommended/latest
//   const sec = sections.find((s) => normalizeKey(s.title) === key);
//   if (sec) return { title: sec.title, items: sec.items || [], isRerelease: false };

//   if (key === "short-films" || key === "shortfilms")
//     return { title: "Short Films", items: shortFilms || [], isRerelease: false };

//   if (key === "movies") return { title: "Movies", items: movies || [], isRerelease: false };

//   if (key === "rereleases" || key === "re-releases" || key === "releases")
//     return { title: "Re-releases", items: rereleases || [], isRerelease: true };

//   return { title: "Videos", items: [], isRerelease: false };
// }

// export default function ViewAll() {
//   const nav = useNavigate();
//   const { sectionKey } = useParams();

//   const { title, items, isRerelease } = useMemo(
//     () => getViewData(sectionKey),
//     [sectionKey]
//   );

//   return (
//     <div className="nx-app">
//       <Navbar />

//       <div className="nx-viewall">
//         <div className="nx-viewall__top">
//           <button className="nx-btn nx-btn--ghost" onClick={() => nav(-1)}>
//             ← Back
//           </button>
//           <div className="nx-viewall__title">{title}</div>
//         </div>

//         {items.length === 0 ? (
//           <div className="nx-viewall__empty">No videos found in this section.</div>
//         ) : (
//           <div className="nx-viewall__grid">
//             {items.map((m) => (
//               <button
//                 key={m.id}
//                 className="nx-gridCard"
//                 onClick={() => nav(`/watch/${m.id}`)}
//               >
//                 <div className="nx-gridCard__thumb">
//                   <VideoThumb
//                     src={m.video}
//                     alt={m.title}
//                     fallback={m.thumb || `https://picsum.photos/seed/${m.id}/600/360.jpg`}
//                     seekTo={0.1}
//                   />
//                   <div className="nx-gridCard__dur">{m.duration}</div>
//                 </div>

//                 <div className="nx-gridCard__meta">
//                   <div className="nx-gridCard__title">{m.title}</div>

//                   {!isRerelease && (
//                     <div className="nx-gridCard__sub">
//                       {m.uploadedAt ? `Uploaded: ${m.uploadedAt}` : ""}
//                     </div>
//                   )}

//                   {isRerelease && (
//                     <div className="nx-rmeta">
//                       <div className="nx-rmeta__line">
//                         <b>Hero:</b> {m.hero || "-"}
//                       </div>
//                       <div className="nx-rmeta__line">
//                         <b>Heroine:</b> {m.heroine || "-"}
//                       </div>
//                       <div className="nx-rmeta__line">
//                         <b>Director:</b> {m.director || "-"}
//                       </div>
//                       <div className="nx-rmeta__line">
//                         <b>Original:</b> {m.originalReleaseDate || "-"}
//                       </div>
//                       <div className="nx-rmeta__line">
//                         <b>Re-release:</b> {m.rereleaseDate || "-"}
//                       </div>
//                       <div className="nx-rmeta__line">
//                         <b>Genre:</b> {m.genre || "-"}
//                       </div>
//                     </div>
//                   )}
//                 </div>
//               </button>
//             ))}
//           </div>
//         )}
//       </div>
//     </div>
//   );
// }


// import React, { useMemo } from "react";
// import { useNavigate, useParams } from "react-router-dom";
// import Navbar from "../components/Navbar";
// import VideoThumb from "../components/VideoThumb";
// import { sections, shortFilms, movies, rereleases } from "../data/movies";

// function normalizeKey(k) {
//   return (k || "").toLowerCase().replace(/\s+/g, "-");
// }

// function getViewData(sectionKey) {
//   const key = normalizeKey(sectionKey);

//   // match sections: recommended/latest/etc
//   const sec = sections.find((s) => normalizeKey(s.title) === key);
//   if (sec) return { title: sec.title, items: sec.items || [], isRerelease: false };

//   if (key === "short-films" || key === "shortfilms")
//     return { title: "Short Films", items: shortFilms || [], isRerelease: false };

//   if (key === "movies") return { title: "Movies", items: movies || [], isRerelease: false };

//   if (key === "rereleases" || key === "re-releases" || key === "releases")
//     return { title: "Re-releases", items: rereleases || [], isRerelease: true };

//   return { title: "Videos", items: [], isRerelease: false };
// }

// export default function ViewAll() {
//   const nav = useNavigate();
//   const { sectionKey } = useParams();

//   const { title, items, isRerelease } = useMemo(
//     () => getViewData(sectionKey),
//     [sectionKey]
//   );

//   const keyNorm = normalizeKey(sectionKey);

//   // ✅ "VIEW ALL" button for this page (kept for your requirement)
//   const handleViewAll = () => {
//     // you are already on view-all, so this is mainly for UI consistency
//     // scroll to top to feel like "View All"
//     window.scrollTo({ top: 0, behavior: "smooth" });
//   };

//   return (
//     <div className="nx-app">
//       <Navbar />

//       <div className="nx-viewall">
//         <div className="nx-viewall__top" style={{ justifyContent: "space-between" }}>
//           <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
//             <button className="nx-btn nx-btn--ghost" onClick={() => nav(-1)}>
//               ← Back
//             </button>
//             <div className="nx-viewall__title">{title}</div>
//           </div>

//           {/* ✅ VIEW ALL button visible on ALL ViewAll pages */}
//           <button className="nx-row__all" onClick={handleViewAll}>
//             VIEW ALL
//           </button>
//         </div>

//         {items.length === 0 ? (
//           <div className="nx-viewall__empty">No videos found in this section.</div>
//         ) : (
//           <div className="nx-viewall__grid">
//             {items.map((m) => (
//               <button
//                 key={m.id}
//                 className="nx-gridCard"
//                 onClick={() => nav(`/watch/${m.id}`)}
//               >
//                 <div className="nx-gridCard__thumb">
//                   <VideoThumb
//                     src={m.video}
//                     alt={m.title}
//                     fallback={m.thumb || `https://picsum.photos/seed/${m.id}/600/360.jpg`}
//                     seekTo={0.1}
//                   />
//                   <div className="nx-gridCard__dur">{m.duration}</div>
//                 </div>

//                 <div className="nx-gridCard__meta">
//                   <div className="nx-gridCard__title">{m.title}</div>

//                   {/* normal sections */}
//                   {!isRerelease && (
//                     <div className="nx-gridCard__sub">
//                       {m.uploadedAt ? `Uploaded: ${m.uploadedAt}` : ""}
//                     </div>
//                   )}

//                   {/* ✅ rerelease extra info */}
//                   {isRerelease && (
//                     <div className="nx-rmeta">
//                       <div className="nx-rmeta__line">
//                         <b>Actor:</b> {m.actor || m.hero || "-"}
//                       </div>
//                       <div className="nx-rmeta__line">
//                         <b>Actress:</b> {m.actress || m.heroine || "-"}
//                       </div>
//                       <div className="nx-rmeta__line">
//                         <b>Director:</b> {m.director || "-"}
//                       </div>
//                       <div className="nx-rmeta__line">
//                         <b>Original:</b> {m.originalReleaseDate || "-"}
//                       </div>
//                       <div className="nx-rmeta__line">
//                         <b>Re-release:</b> {m.rereleaseDate || "-"}
//                       </div>
//                       <div className="nx-rmeta__line">
//                         <b>Genre:</b> {m.genre || "-"}
//                       </div>
//                     </div>
//                   )}
//                 </div>
//               </button>
//             ))}
//           </div>
//         )}
//       </div>
//     </div>
//   );
// }


// import React, { useMemo } from "react";
// import { useNavigate, useParams } from "react-router-dom";
// import Navbar from "../components/Navbar";
// import VideoThumb from "../components/VideoThumb";
// import { sections, shortFilms, movies, rereleases } from "../data/movies";

// function normalizeKey(k) {
//   return (k || "").toLowerCase().replace(/\s+/g, "-");
// }

// function getViewData(sectionKey) {
//   const key = normalizeKey(sectionKey);

//   // match sections: recommended/latest/etc
//   const sec = sections.find((s) => normalizeKey(s.title) === key);
//   if (sec) return { title: sec.title, items: sec.items || [], isRerelease: false };

//   if (key === "short-films" || key === "shortfilms")
//     return { title: "Short Films", items: shortFilms || [], isRerelease: false };

//   if (key === "movies")
//     return { title: "Movies", items: movies || [], isRerelease: false };

//   if (key === "rereleases" || key === "re-releases" || key === "releases")
//     return { title: "Re-releases", items: rereleases || [], isRerelease: true };

//   return { title: "Videos", items: [], isRerelease: false };
// }

// export default function ViewAll() {
//   const nav = useNavigate();
//   const { sectionKey } = useParams();

//   const { title, items, isRerelease } = useMemo(
//     () => getViewData(sectionKey),
//     [sectionKey]
//   );

//   // ✅ keep your "VIEW ALL" button (same behavior as you already have)
//   const handleViewAll = () => {
//     window.scrollTo({ top: 0, behavior: "smooth" });
//   };

//   return (
//     <div className="nx-app">
//       <Navbar />

//       <div className="nx-viewall">
//         <div className="nx-viewall__top" style={{ justifyContent: "space-between" }}>
//           <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
//             <button className="nx-btn nx-btn--ghost" onClick={() => nav(-1)}>
//               ← Back
//             </button>
//             <div className="nx-viewall__title">{title}</div>
//           </div>

//           <button className="nx-row__all" onClick={handleViewAll}>
//             VIEW ALL
//           </button>
//         </div>

//         {items.length === 0 ? (
//           <div className="nx-viewall__empty">No videos found in this section.</div>
//         ) : (
//           <div className="nx-viewall__grid">
//             {items.map((m) => {
//               // ✅ FIX: always give a valid poster even when m.thumb is missing
//               const safeFallback = m.thumb
//                 ? m.thumb
//                 : isRerelease
//                 ? `https://picsum.photos/seed/rerelease-${m.id}/600/360.jpg`
//                 : `https://picsum.photos/seed/${m.id}/600/360.jpg`;

//               return (
//                 <button
//                   key={m.id}
//                   className="nx-gridCard"
//                   onClick={() => nav(`/watch/${m.id}`)}
//                 >
//                   <div className="nx-gridCard__thumb">
//                     <VideoThumb
//   src={m.video}
//   fallback={m.thumb}
//   onPlay={() => nav(`/watch/${m.id}`)}
//   onRestart={() => nav(`/watch/${m.id}?t=0`)}
//   onAdd={() => addToWatchlist(m)}
// />

//                     <div className="nx-gridCard__dur">{m.duration}</div>
//                   </div>

//                   <div className="nx-gridCard__meta">
//                     <div className="nx-gridCard__title">{m.title}</div>

//                     {!isRerelease && (
//                       <div className="nx-gridCard__sub">
//                         {m.uploadedAt ? `Uploaded: ${m.uploadedAt}` : ""}
//                       </div>
//                     )}

//                     {isRerelease && (
//                       <div className="nx-rmeta">
//                         <div className="nx-rmeta__line">
//                           <b>Actor:</b> {m.actor || m.hero || "-"}
//                         </div>
//                         <div className="nx-rmeta__line">
//                           <b>Actress:</b> {m.actress || m.heroine || "-"}
//                         </div>
//                         <div className="nx-rmeta__line">
//                           <b>Director:</b> {m.director || "-"}
//                         </div>
//                         <div className="nx-rmeta__line">
//                           <b>Original:</b> {m.originalReleaseDate || "-"}
//                         </div>
//                         <div className="nx-rmeta__line">
//                           <b>Re-release:</b> {m.rereleaseDate || "-"}
//                         </div>
//                         <div className="nx-rmeta__line">
//                           <b>Genre:</b> {m.genre || "-"}
//                         </div>
//                       </div>
//                     )}
//                   </div>
//                 </button>
//               );
//             })}
//           </div>
//         )}
//       </div>
//     </div>
//   );
// }


import React, { useMemo } from "react";
import { useNavigate, useParams } from "react-router-dom";
import Navbar from "../components/Navbar";
import VideoThumb from "../components/VideoThumb";
import { sections, shortFilms, movies, rereleases } from "../data/movies";

function normalizeKey(k) {
  return (k || "").toLowerCase().replace(/\s+/g, "-");
}

function getViewData(sectionKey) {
  const key = normalizeKey(sectionKey);

  // match sections: recommended/latest/etc
  const sec = sections.find((s) => normalizeKey(s.title) === key);
  if (sec) return { title: sec.title, items: sec.items || [], isRerelease: false };

  if (key === "short-films" || key === "shortfilms")
    return { title: "Short Films", items: shortFilms || [], isRerelease: false };

  if (key === "movies") return { title: "Movies", items: movies || [], isRerelease: false };

  if (key === "rereleases" || key === "re-releases" || key === "releases")
    return { title: "Re-releases", items: rereleases || [], isRerelease: true };

  return { title: "Videos", items: [], isRerelease: false };
}

export default function ViewAll() {
  const nav = useNavigate();
  const { sectionKey } = useParams();

  const { title, items, isRerelease } = useMemo(
    () => getViewData(sectionKey),
    [sectionKey]
  );

  // keep your "VIEW ALL" button behavior (scroll top)
  const handleViewAll = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="nx-app">
      <Navbar />

      <div className="nx-viewall">
        <div className="nx-viewall__top" style={{ justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <button className="nx-btn nx-btn--ghost" onClick={() => nav(-1)}>
              ← Back
            </button>
            <div className="nx-viewall__title">{title}</div>
          </div>

          <button className="nx-row__all" onClick={handleViewAll}>
            VIEW ALL
          </button>
        </div>

        {items.length === 0 ? (
          <div className="nx-viewall__empty">No videos found in this section.</div>
        ) : (
          <div className="nx-viewall__grid">
            {items.map((m) => {
              const safeFallback =
                m.thumb && String(m.thumb).trim()
                  ? m.thumb
                  : isRerelease
                  ? `https://picsum.photos/seed/rerelease-${m.id}/600/360.jpg`
                  : `https://picsum.photos/seed/${m.id}/600/360.jpg`;

              return (
                <button
                  key={m.id}
                  className="nx-gridCard"
                  onClick={() => nav(`/watch/${m.id}`)}
                >
                  <div className="nx-gridCard__thumb">
                    <VideoThumb
                      id={m.id}
                      src={m.video}
                      alt={m.title}
                      fallback={safeFallback}
                      seekTo={0.1}
                    />
                    <div className="nx-gridCard__dur">{m.duration}</div>
                  </div>

                  <div className="nx-gridCard__meta">
                    <div className="nx-gridCard__title">{m.title}</div>

                    {!isRerelease && (
                      <div className="nx-gridCard__sub">
                        {m.uploadedAt ? `Uploaded: ${m.uploadedAt}` : ""}
                      </div>
                    )}

                    {isRerelease && (
                      <div className="nx-rmeta">
                        <div className="nx-rmeta__line">
                          <b>Actor:</b> {m.actor || m.hero || "-"}
                        </div>
                        <div className="nx-rmeta__line">
                          <b>Actress:</b> {m.actress || m.heroine || "-"}
                        </div>
                        <div className="nx-rmeta__line">
                          <b>Director:</b> {m.director || "-"}
                        </div>
                        <div className="nx-rmeta__line">
                          <b>Original:</b> {m.originalReleaseDate || "-"}
                        </div>
                        <div className="nx-rmeta__line">
                          <b>Re-release:</b> {m.rereleaseDate || "-"}
                        </div>
                        <div className="nx-rmeta__line">
                          <b>Genre:</b> {m.genre || "-"}
                        </div>
                      </div>
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
