// // // // import React, { useState } from "react";
// // // // import { useNavigate } from "react-router-dom";
// // // // import Navbar from "../components/Navbar";
// // // // import Banner from "../components/Banner";
// // // // import Row from "../components/Row";
// // // // import DetailsModal from "../components/DetailsModal";
// // // // import { sections } from "../data/movies";

// // // // const ENYA_INFO_ITEM = {
// // // //   id: "__enya_info__",
// // // //   title: "Enya Media",
// // // //   overview:
// // // //     "Enya Media is a curated streaming platform focused on meaningful storytelling — short films, movies, and special re-releases. Built with a premium Netflix-style experience.",
// // // //   thumb: sections?.[0]?.items?.[0]?.thumb,
// // // //   backdrop: sections?.[0]?.items?.[0]?.thumb,
// // // //   meta: {
// // // //     year: "2026",
// // // //     rating: "U/A 13+",
// // // //     quality: "HD",
// // // //     genres: "Classic • Clips • Curated",
// // // //     audio: "Telugu • Hindi",
// // // //     subtitles: "English (future)",
// // // //     extraQuality: "1080p (depends on file)",
// // // //   },
// // // // };

// // // // export default function Home() {
// // // //   const nav = useNavigate();
// // // //   const hero = sections?.[0]?.items?.[0];

// // // //   const [infoOpen, setInfoOpen] = useState(false);

// // // //   return (
// // // //     <div className="nx-app" id="home">
// // // //       <Navbar />

// // // //       <Banner
// // // //         hero={hero}
// // // //         onPlay={() => hero && nav(`/watch/${hero.id}`)}
// // // //         onMoreInfo={() => setInfoOpen(true)}
// // // //       />

// // // //       <main className="nx-main">
// // // //         {sections.map((s) => (
// // // //           <Row
// // // //             key={s.title}
// // // //             title={s.title}
// // // //             items={s.items}
// // // //             onPick={(m) => nav(`/watch/${m.id}`)}
// // // //           />
// // // //         ))}
// // // //       </main>

// // // //       {infoOpen && (
// // // //         <DetailsModal
// // // //           item={ENYA_INFO_ITEM}
// // // //           onClose={() => setInfoOpen(false)}
// // // //           isInMyList={false}
// // // //           onToggleMyList={() => {}}
// // // //         />
// // // //       )}
// // // //     </div>
// // // //   );
// // // // }



// // // import { useMemo, useState } from "react";
// // // import Navbar from "../components/Navbar";
// // // import Row from "../components/Row";
// // // import { sections, allMoviesFlat } from "../data/movies";

// // // const HERO_VIDEO = "/videos/background.mp4";

// // // export default function Home() {
// // //   const [query, setQuery] = useState("");

// // //   // If you already handle search in Navbar, keep it there.
// // //   // This is just safe filtering if you want to use query later.
// // //   const filteredSections = useMemo(() => {
// // //     if (!query.trim()) return sections;

// // //     const q = query.toLowerCase();
// // //     return sections
// // //       .map((sec) => ({
// // //         ...sec,
// // //         items: (sec.items || []).filter((m) =>
// // //           (m.title || "").toLowerCase().includes(q)
// // //         ),
// // //       }))
// // //       .filter((sec) => sec.items.length > 0);
// // //   }, [query]);

// // //   // In case sections is empty, this ensures page still works.
// // //   const recommendedFallback = useMemo(() => {
// // //     const all = allMoviesFlat();
// // //     return all.slice(0, 12);
// // //   }, []);

// // //   return (
// // //     <div className="nx-app">
// // //       {/* If your Navbar has search already, you can remove query/setQuery props.
// // //           Keeping it optional: Navbar can ignore these props if not used. */}
// // //       <Navbar query={query} setQuery={setQuery} />

// // //       {/* HERO VIDEO SECTION */}
// // //       <section className="nx-hero">
// // //         <video
// // //           className="nx-hero__video"
// // //           src={HERO_VIDEO}
// // //           autoPlay
// // //           muted
// // //           loop
// // //           playsInline
// // //           preload="metadata"
// // //         />
// // //         <div className="nx-hero__overlay" />

// // //         <div className="nx-hero__content">
// // //           <h1 className="nx-hero__title">Enya Media</h1>
// // //           <p className="nx-hero__tagline">Classic stories. Modern experience.</p>

// // //           <div className="nx-hero__actions">
// // //             <button
// // //               className="nx-hero__btn nx-hero__btn--primary"
// // //               onClick={() => {
// // //                 // Optional: open first playable item
// // //                 const first = allMoviesFlat().find((x) => x.video);
// // //                 if (first) window.location.href = `/watch/${first.id}`;
// // //               }}
// // //             >
// // //               ▶ Play
// // //             </button>

// // //             <button
// // //               className="nx-hero__btn"
// // //               onClick={() => {
// // //                 // Optional: scroll to recommended row
// // //                 const el = document.getElementById("recommended-row");
// // //                 if (el) el.scrollIntoView({ behavior: "smooth" });
// // //               }}
// // //             >
// // //               More Info
// // //             </button>
// // //           </div>
// // //         </div>
// // //       </section>

// // //       {/* BELOW HERO: RECOMMENDED / ROWS */}
// // //       <div className="nx-homeBody">
// // //         {/* If you already have your Row system, keep it */}
// // //         {filteredSections?.length ? (
// // //           filteredSections.map((sec) => (
// // //             <div key={sec.title} id={sec.title === "Recommended" ? "recommended-row" : undefined}>
// // //               <Row title={sec.title} items={sec.items} />
// // //             </div>
// // //           ))
// // //         ) : (
// // //           <div id="recommended-row">
// // //             <Row title="Recommended" items={recommendedFallback} />
// // //           </div>
// // //         )}
// // //       </div>
// // //     </div>
// // //   );
// // // }





// // import { useMemo, useState } from "react";
// // import Navbar from "../components/Navbar";
// // import Banner from "../components/Banner";
// // import Row from "../components/Row";
// // import DetailsModal from "../components/DetailsModal";
// // import { sections } from "../data/movies"; // ✅ use sections (Recommended + Latest)
// // import { getMyListIds, toggleMyList } from "../utils/myList";

// // export default function Home() {
// //   const [query, setQuery] = useState("");
// //   const [activeItem, setActiveItem] = useState(null);
// //   const [myListIds, setMyListIds] = useState(getMyListIds());

// //   // ✅ NEW: Enya Media "More Info" modal state
// //   const [showEnyaInfo, setShowEnyaInfo] = useState(false);

// //   // Keep your existing filtering behavior
// //   const filteredSections = useMemo(() => {
// //     if (!query.trim()) return sections;

// //     const q = query.toLowerCase();
// //     return sections
// //       .map((s) => ({
// //         ...s,
// //         items: (s.items || []).filter((m) =>
// //           `${m.title} ${m.duration} ${m.uploadedAt}`.toLowerCase().includes(q)
// //         ),
// //       }))
// //       .filter((s) => s.items.length > 0);
// //   }, [query]);

// //   const onToggleMyList = (id) => {
// //     const next = toggleMyList(id);
// //     setMyListIds(next);
// //   };

// //   return (
// //     <div className="nx-app">
// //       <Navbar query={query} setQuery={setQuery} />

// //       {/* Banner stays same; just wire More Info */}
// //       <Banner
// //         onPlay={() => {
// //           // optional: you can route to a featured video if you want
// //           // keep your existing behavior if already implemented in Banner
// //         }}
// //         onMoreInfo={() => setShowEnyaInfo(true)} // ✅ NEW
// //       />

// //       <main className="nx-main">
// //         {/* Render ALL sections in order: Recommended then Latest */}
// //         {filteredSections.map((section) => (
// //           <Row
// //             key={section.title}
// //             title={section.title}
// //             items={section.items}
// //             onCardClick={(m) => setActiveItem(m)}
// //             myListIds={myListIds}
// //             onToggleMyList={onToggleMyList}
// //           />
// //         ))}
// //       </main>

// //       {/* Your existing content modal (if you use it) */}
// //       {activeItem && (
// //         <DetailsModal
// //           item={activeItem}
// //           onClose={() => setActiveItem(null)}
// //           inMyList={myListIds.includes(activeItem.id)}
// //           onToggleMyList={() => onToggleMyList(activeItem.id)}
// //         />
// //       )}

// //       {/* ✅ NEW: Enya Media Info Modal */}
// //       {showEnyaInfo && (
// //         <div className="enyaInfoOverlay" onClick={() => setShowEnyaInfo(false)}>
// //           <div className="enyaInfoModal" onClick={(e) => e.stopPropagation()}>
// //             <button className="enyaInfoClose" onClick={() => setShowEnyaInfo(false)}>
// //               ✕
// //             </button>

// //             <div className="enyaInfoHero">
// //               <div className="enyaInfoTitle">Enya Media</div>
// //               <div className="enyaInfoTagline">Classic stories. Modern experience.</div>
// //             </div>

// //             <div className="enyaInfoBody">
// //               <p className="enyaInfoText">
// //                 Enya Media is a curated streaming space for timeless classics, rare clips, and
// //                 restored moments — presented with a clean, Netflix-like experience.
// //               </p>

// //               <div className="enyaInfoGrid">
// //                 <div className="enyaInfoCard">
// //                   <div className="enyaInfoCardTitle">What you’ll find</div>
// //                   <div className="enyaInfoCardText">
// //                     Short films, iconic scenes, old classics, and rare re-releases — organized for
// //                     quick discovery.
// //                   </div>
// //                 </div>

// //                 <div className="enyaInfoCard">
// //                   <div className="enyaInfoCardTitle">Why Enya</div>
// //                   <div className="enyaInfoCardText">
// //                     Minimal distractions, fast browsing, and cinema-first playback — built for a
// //                     premium feel.
// //                   </div>
// //                 </div>

// //                 <div className="enyaInfoCard">
// //                   <div className="enyaInfoCardTitle">Coming next</div>
// //                   <div className="enyaInfoCardText">
// //                     Better search, smarter recommendations, watch history, and collections.
// //                   </div>
// //                 </div>

// //                 <div className="enyaInfoCard">
// //                   <div className="enyaInfoCardTitle">Made for</div>
// //                   <div className="enyaInfoCardText">
// //                     People who love vintage cinema, music videos, and short-format classics.
// //                   </div>
// //                 </div>
// //               </div>

// //               <div className="enyaInfoActions">
// //                 <button className="nx-btn nx-btn--primary" onClick={() => setShowEnyaInfo(false)}>
// //                   Okay
// //                 </button>
// //                 <button className="nx-btn nx-btn--ghost" onClick={() => setShowEnyaInfo(false)}>
// //                   Close
// //                 </button>
// //               </div>
// //             </div>
// //           </div>
// //         </div>
// //       )}
// //     </div>
// //   );
// // }




// import { useMemo, useState } from "react";
// import Navbar from "../components/Navbar";
// import Banner from "../components/Banner";
// import Row from "../components/Row";
// import { sections } from "../data/movies";

// export default function Home() {
//   const [query, setQuery] = useState("");
//   const [showEnyaInfo, setShowEnyaInfo] = useState(false);

//   const filteredSections = useMemo(() => {
//     if (!query.trim()) return sections;

//     const q = query.toLowerCase();
//     return sections
//       .map((s) => ({
//         ...s,
//         items: (s.items || []).filter((m) =>
//           `${m.title} ${m.duration} ${m.uploadedAt}`.toLowerCase().includes(q)
//         ),
//       }))
//       .filter((s) => s.items.length > 0);
//   }, [query]);

//   return (
//     <div className="nx-app">
//       {/* Navbar with search */}
//       <Navbar query={query} setQuery={setQuery} />

//       {/* Banner with More Info */}
//       <Banner
//         onPlay={() => {}}
//         onMoreInfo={() => setShowEnyaInfo(true)}
//       />

//       {/* Rows: Recommended then Latest */}
//       <main className="nx-main">
//         {filteredSections.map((section) => (
//           <Row key={section.title} title={section.title} items={section.items} />
//         ))}
//       </main>

//       {/* ✅ Enya Media Info Modal */}
//       {showEnyaInfo && (
//         <div className="enyaInfoOverlay" onClick={() => setShowEnyaInfo(false)}>
//           <div className="enyaInfoModal" onClick={(e) => e.stopPropagation()}>
//             <button className="enyaInfoClose" onClick={() => setShowEnyaInfo(false)}>
//               ✕
//             </button>

//             <div className="enyaInfoHero">
//               <div className="enyaInfoTitle">Enya Media</div>
//               <div className="enyaInfoTagline">Classic stories. Modern experience.</div>
//             </div>

//             <div className="enyaInfoBody">
//               <p className="enyaInfoText">
//                 Enya Media is a curated streaming space for timeless classics, rare clips, and
//                 restored moments — presented with a clean, Netflix-like experience.
//               </p>

//               <div className="enyaInfoGrid">
//                 <div className="enyaInfoCard">
//                   <div className="enyaInfoCardTitle">What you’ll find</div>
//                   <div className="enyaInfoCardText">
//                     Short films, iconic scenes, music clips, and rare re-releases — organized for
//                     quick discovery.
//                   </div>
//                 </div>

//                 <div className="enyaInfoCard">
//                   <div className="enyaInfoCardTitle">Why Enya</div>
//                   <div className="enyaInfoCardText">
//                     Minimal distractions, fast browsing, and cinema-first playback — built for a
//                     premium feel.
//                   </div>
//                 </div>

//                 <div className="enyaInfoCard">
//                   <div className="enyaInfoCardTitle">Coming next</div>
//                   <div className="enyaInfoCardText">
//                     Better search, smarter recommendations, watch history, and collections.
//                   </div>
//                 </div>

//                 <div className="enyaInfoCard">
//                   <div className="enyaInfoCardTitle">Made for</div>
//                   <div className="enyaInfoCardText">
//                     People who love vintage cinema, Telugu classics, and short-format stories.
//                   </div>
//                 </div>
//               </div>

//               <div className="enyaInfoActions">
//                 <button className="nx-btn nx-btn--primary" onClick={() => setShowEnyaInfo(false)}>
//                   Okay
//                 </button>
//                 <button className="nx-btn nx-btn--ghost" onClick={() => setShowEnyaInfo(false)}>
//                   Close
//                 </button>
//               </div>
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }




// import { useMemo, useState } from "react";
// import { useNavigate } from "react-router-dom";
// import Navbar from "../components/Navbar";
// import Banner from "../components/Banner";
// import Row from "../components/Row";
// import { sections } from "../data/movies";

// export default function Home() {
//   const navigate = useNavigate();
//   const [query, setQuery] = useState("");
//   const [showEnyaInfo, setShowEnyaInfo] = useState(false);

//   // 🔹 Filter sections based on search
//   const filteredSections = useMemo(() => {
//     if (!query.trim()) return sections;

//     const q = query.toLowerCase();
//     return sections
//       .map((s) => ({
//         ...s,
//         items: s.items.filter((m) =>
//           `${m.title} ${m.duration}`.toLowerCase().includes(q)
//         ),
//       }))
//       .filter((s) => s.items.length > 0);
//   }, [query]);

//   // 🔹 Play first recommended video (Netflix-style)
//   const handlePlay = () => {
//     const firstVideo = sections[0]?.items?.[0];
//     if (firstVideo) {
//       navigate(`/watch/${firstVideo.id}`);
//     }
//   };

//   return (
//     <div className="nx-app">
//       <Navbar query={query} setQuery={setQuery} />

//       {/* Banner */}
//       <Banner
//         onPlay={handlePlay}
//         onMoreInfo={() => setShowEnyaInfo(true)}
//       />

//       {/* MAIN CONTENT */}
//       <main className="nx-main">
//         {filteredSections.map((section) => (
//           <Row
//             key={section.title}
//             title={section.title}
//             items={section.items}
//             sectionKey={section.title.toLowerCase()}
//           />
//         ))}
//       </main>

//       {/* 🔹 Enya Media Info Modal */}
//       {showEnyaInfo && (
//         <div className="enyaInfoOverlay" onClick={() => setShowEnyaInfo(false)}>
//           <div className="enyaInfoModal" onClick={(e) => e.stopPropagation()}>
//             <button
//               className="enyaInfoClose"
//               onClick={() => setShowEnyaInfo(false)}
//             >
//               ✕
//             </button>

//             <div className="enyaInfoHero">
//               <div className="enyaInfoTitle">Enya Media</div>
//               <div className="enyaInfoTagline">
//                 Classic stories. Modern experience.
//               </div>
//             </div>

//             <div className="enyaInfoBody">
//               <p className="enyaInfoText">
//                 Enya Media is a curated streaming platform focused on timeless
//                 classics, iconic scenes, and short-format cinema — delivered
//                 with a clean, premium experience.
//               </p>

//               <div className="enyaInfoGrid">
//                 <div className="enyaInfoCard">
//                   <div className="enyaInfoCardTitle">Content</div>
//                   <div className="enyaInfoCardText">
//                     Short films, classic clips, music videos, and re-releases.
//                   </div>
//                 </div>

//                 <div className="enyaInfoCard">
//                   <div className="enyaInfoCardTitle">Experience</div>
//                   <div className="enyaInfoCardText">
//                     Netflix-style browsing with cinema-first playback.
//                   </div>
//                 </div>

//                 <div className="enyaInfoCard">
//                   <div className="enyaInfoCardTitle">Vision</div>
//                   <div className="enyaInfoCardText">
//                     Preserve classics while delivering a modern interface.
//                   </div>
//                 </div>

//                 <div className="enyaInfoCard">
//                   <div className="enyaInfoCardTitle">Coming Soon</div>
//                   <div className="enyaInfoCardText">
//                     Smart recommendations, collections, and watch history.
//                   </div>
//                 </div>
//               </div>

//               <div className="enyaInfoActions">
//                 <button
//                   className="nx-btn nx-btn--primary"
//                   onClick={() => setShowEnyaInfo(false)}
//                 >
//                   Got it
//                 </button>
//                 <button
//                   className="nx-btn nx-btn--ghost"
//                   onClick={() => setShowEnyaInfo(false)}
//                 >
//                   Close
//                 </button>
//               </div>
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }




// import { useMemo, useState } from "react";
// import { useNavigate } from "react-router-dom";
// import Navbar from "../components/Navbar";
// import Banner from "../components/Banner";
// import Row from "../components/Row";
// import { sections } from "../data/movies";

// export default function Home() {
//   const navigate = useNavigate();
//   const [query, setQuery] = useState("");
//   const [showEnyaInfo, setShowEnyaInfo] = useState(false);

//   // ✅ Pick a featured video: prefer Latest[0], else Recommended[0]
//   const featured = useMemo(() => {
//     const latestSection =
//       sections.find((s) => (s.title || "").toLowerCase() === "latest") || null;
//     const recommendedSection =
//       sections.find((s) => (s.title || "").toLowerCase() === "recommended") ||
//       sections[0] ||
//       null;

//     const latestItem = latestSection?.items?.[0];
//     const recItem = recommendedSection?.items?.[0];

//     return latestItem || recItem || null;
//   }, []);

//   // Filter rows by search
//   const filteredSections = useMemo(() => {
//     if (!query.trim()) return sections;

//     const q = query.toLowerCase();
//     return sections
//       .map((s) => ({
//         ...s,
//         items: (s.items || []).filter((m) =>
//           `${m.title} ${m.duration} ${m.uploadedAt}`.toLowerCase().includes(q)
//         ),
//       }))
//       .filter((s) => (s.items || []).length > 0);
//   }, [query]);

//   // ✅ Play featured video
//   const handlePlay = () => {
//     if (featured?.id) navigate(`/watch/${featured.id}`);
//   };

//   return (
//     <div className="nx-app">
//       <Navbar query={query} setQuery={setQuery} />

//       {/* ✅ Banner now uses featured content */}
//       <Banner
//         title={featured?.title || "Enya Media"}
//         desc={"Classic stories. Modern experience."}
//         bgImage={featured?.hero || featured?.thumb || ""} // optional (works even if empty)
//         onPlay={handlePlay}
//         onMoreInfo={() => setShowEnyaInfo(true)}
//       />

//       {/* Rows: Recommended + Latest */}
//       <main className="nx-main">
//         {filteredSections.map((section) => (
//           <Row key={section.title} title={section.title} items={section.items} />
//         ))}
//       </main>

//       {/* ✅ Enya Media Info Modal */}
//       {showEnyaInfo && (
//         <div className="enyaInfoOverlay" onClick={() => setShowEnyaInfo(false)}>
//           <div className="enyaInfoModal" onClick={(e) => e.stopPropagation()}>
//             <button className="enyaInfoClose" onClick={() => setShowEnyaInfo(false)}>
//               ✕
//             </button>

//             <div className="enyaInfoHero">
//               <div className="enyaInfoTitle">Enya Media</div>
//               <div className="enyaInfoTagline">Classic stories. Modern experience.</div>
//             </div>

//             <div className="enyaInfoBody">
//               <p className="enyaInfoText">
//                 Enya Media is a curated streaming space for timeless classics, rare clips, and
//                 restored moments — presented with a clean, Netflix-like experience.
//               </p>

//               <div className="enyaInfoGrid">
//                 <div className="enyaInfoCard">
//                   <div className="enyaInfoCardTitle">What you’ll find</div>
//                   <div className="enyaInfoCardText">
//                     Short films, iconic scenes, music clips, and rare re-releases — organized for
//                     quick discovery.
//                   </div>
//                 </div>

//                 <div className="enyaInfoCard">
//                   <div className="enyaInfoCardTitle">Why Enya</div>
//                   <div className="enyaInfoCardText">
//                     Minimal distractions, fast browsing, and cinema-first playback — built for a
//                     premium feel.
//                   </div>
//                 </div>

//                 <div className="enyaInfoCard">
//                   <div className="enyaInfoCardTitle">Coming next</div>
//                   <div className="enyaInfoCardText">
//                     Better search, smarter recommendations, watch history, and collections.
//                   </div>
//                 </div>

//                 <div className="enyaInfoCard">
//                   <div className="enyaInfoCardTitle">Made for</div>
//                   <div className="enyaInfoCardText">
//                     People who love vintage cinema, Telugu classics, and short-format stories.
//                   </div>
//                 </div>
//               </div>

//               <div className="enyaInfoActions">
//                 <button className="nx-btn nx-btn--primary" onClick={() => setShowEnyaInfo(false)}>
//                   Okay
//                 </button>
//                 <button className="nx-btn nx-btn--ghost" onClick={() => setShowEnyaInfo(false)}>
//                   Close
//                 </button>
//               </div>
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }





// import { useMemo, useState } from "react";
// import { useNavigate } from "react-router-dom";
// import Navbar from "../components/Navbar";
// import Banner from "../components/Banner";
// import Row from "../components/Row";
// import { sections } from "../data/movies";

// export default function Home() {
//   const navigate = useNavigate();
//   const [query, setQuery] = useState("");
//   const [showEnyaInfo, setShowEnyaInfo] = useState(false);

//   // ✅ Play target: prefer Latest[0], else Recommended[0]
//   const playTarget = useMemo(() => {
//     const latestSection =
//       sections.find((s) => (s.title || "").toLowerCase() === "latest") || null;
//     const recommendedSection =
//       sections.find((s) => (s.title || "").toLowerCase() === "recommended") ||
//       sections[0] ||
//       null;

//     const latestItem = latestSection?.items?.[0];
//     const recItem = recommendedSection?.items?.[0];

//     return latestItem || recItem || null;
//   }, []);

//   // ✅ Filter rows by search (keeps Recommended + Latest visible when not searching)
//   const filteredSections = useMemo(() => {
//     if (!query.trim()) return sections;

//     const q = query.toLowerCase();
//     return sections
//       .map((s) => ({
//         ...s,
//         items: (s.items || []).filter((m) =>
//           `${m.title} ${m.duration} ${m.uploadedAt}`.toLowerCase().includes(q)
//         ),
//       }))
//       .filter((s) => (s.items || []).length > 0);
//   }, [query]);

//   // ✅ Play button opens the playTarget video
//   const handlePlay = () => {
//     if (playTarget?.id) navigate(`/watch/${playTarget.id}`);
//   };

//   return (
//     <div className="nx-app">
//       <Navbar query={query} setQuery={setQuery} />

//       {/* ✅ Banner title stays Enya Media (NOT video title) */}
//       <Banner
//         title="Enya Media"
//         desc="Classic stories. Modern experience."
//         // keep bgImage as your existing default (don’t force video thumb)
//         onPlay={handlePlay}
//         onMoreInfo={() => setShowEnyaInfo(true)}
//       />

//       {/* ✅ Rows: should show Recommended then Latest */}
//       <main className="nx-main">
//         {filteredSections.map((section) => (
//           <Row key={section.title} title={section.title} items={section.items} />
//         ))}
//       </main>

//       {/* ✅ Enya Media Info Modal */}
//       {showEnyaInfo && (
//         <div className="enyaInfoOverlay" onClick={() => setShowEnyaInfo(false)}>
//           <div className="enyaInfoModal" onClick={(e) => e.stopPropagation()}>
//             <button className="enyaInfoClose" onClick={() => setShowEnyaInfo(false)}>
//               ✕
//             </button>

//             <div className="enyaInfoHero">
//               <div className="enyaInfoTitle">Enya Media</div>
//               <div className="enyaInfoTagline">Classic stories. Modern experience.</div>
//             </div>

//             <div className="enyaInfoBody">
//               <p className="enyaInfoText">
//                 Enya Media is a curated streaming space for timeless classics, rare clips, and
//                 restored moments — presented with a clean, Netflix-like experience.
//               </p>

//               <div className="enyaInfoGrid">
//                 <div className="enyaInfoCard">
//                   <div className="enyaInfoCardTitle">What you’ll find</div>
//                   <div className="enyaInfoCardText">
//                     Short films, iconic scenes, music clips, and rare re-releases — organized for
//                     quick discovery.
//                   </div>
//                 </div>

//                 <div className="enyaInfoCard">
//                   <div className="enyaInfoCardTitle">Why Enya</div>
//                   <div className="enyaInfoCardText">
//                     Minimal distractions, fast browsing, and cinema-first playback — built for a
//                     premium feel.
//                   </div>
//                 </div>

//                 <div className="enyaInfoCard">
//                   <div className="enyaInfoCardTitle">Coming next</div>
//                   <div className="enyaInfoCardText">
//                     Better search, smarter recommendations, watch history, and collections.
//                   </div>
//                 </div>

//                 <div className="enyaInfoCard">
//                   <div className="enyaInfoCardTitle">Made for</div>
//                   <div className="enyaInfoCardText">
//                     People who love vintage cinema, Telugu classics, and short-format stories.
//                   </div>
//                 </div>
//               </div>

//               <div className="enyaInfoActions">
//                 <button className="nx-btn nx-btn--primary" onClick={() => setShowEnyaInfo(false)}>
//                   Okay
//                 </button>
//                 <button className="nx-btn nx-btn--ghost" onClick={() => setShowEnyaInfo(false)}>
//                   Close
//                 </button>
//               </div>
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }




// import { useMemo, useState } from "react";
// import { useNavigate } from "react-router-dom";
// import Navbar from "../components/Navbar";
// import Banner from "../components/Banner";
// import Row from "../components/Row";
// import { sections } from "../data/movies";

// export default function Home() {
//   const navigate = useNavigate();
//   const [query, setQuery] = useState("");
//   const [showEnyaInfo, setShowEnyaInfo] = useState(false);

//   // ✅ Play target: prefer Latest[0], else Recommended[0]
//   const playTarget = useMemo(() => {
//     const latestSection =
//       sections.find((s) => (s.title || "").toLowerCase() === "latest") || null;
//     const recommendedSection =
//       sections.find((s) => (s.title || "").toLowerCase() === "recommended") ||
//       sections[0] ||
//       null;

//     const latestItem = latestSection?.items?.[0];
//     const recItem = recommendedSection?.items?.[0];

//     return latestItem || recItem || null;
//   }, []);

//   // ✅ Filter rows by search
//   const filteredSections = useMemo(() => {
//     if (!query.trim()) return sections;

//     const q = query.toLowerCase();
//     return sections
//       .map((s) => ({
//         ...s,
//         items: (s.items || []).filter((m) =>
//           `${m.title} ${m.duration} ${m.uploadedAt}`.toLowerCase().includes(q)
//         ),
//       }))
//       .filter((s) => (s.items || []).length > 0);
//   }, [query]);

//   // ✅ Play button opens selected video
//   const handlePlay = () => {
//     if (playTarget?.id) navigate(`/watch/${playTarget.id}`);
//   };

//   return (
//     <div className="nx-app">
//       <Navbar query={query} setQuery={setQuery} />

//       {/* ✅ UPDATED Banner (background video enabled) */}
//       <Banner
//         title="Enya Media"
//         desc="Classic stories. Modern experience."
//         bgVideo={playTarget?.video || ""}
//         onPlay={handlePlay}
//         onMoreInfo={() => setShowEnyaInfo(true)}
//       />

//       {/* ✅ Rows */}
//       <main className="nx-main">
//         {filteredSections.map((section) => (
//           <Row
//             key={section.title}
//             title={section.title}
//             items={section.items}
//           />
//         ))}
//       </main>

//       {/* ✅ Enya Media Info Modal */}
//       {showEnyaInfo && (
//         <div
//           className="enyaInfoOverlay"
//           onClick={() => setShowEnyaInfo(false)}
//         >
//           <div
//             className="enyaInfoModal"
//             onClick={(e) => e.stopPropagation()}
//           >
//             <button
//               className="enyaInfoClose"
//               onClick={() => setShowEnyaInfo(false)}
//             >
//               ✕
//             </button>

//             <div className="enyaInfoHero">
//               <div className="enyaInfoTitle">Enya Media</div>
//               <div className="enyaInfoTagline">
//                 Classic stories. Modern experience.
//               </div>
//             </div>

//             <div className="enyaInfoBody">
//               <p className="enyaInfoText">
//                 Enya Media is a curated streaming space for timeless classics,
//                 rare clips, and restored moments — presented with a clean,
//                 Netflix-like experience.
//               </p>

//               <div className="enyaInfoGrid">
//                 <div className="enyaInfoCard">
//                   <div className="enyaInfoCardTitle">What you’ll find</div>
//                   <div className="enyaInfoCardText">
//                     Short films, iconic scenes, music clips, and rare
//                     re-releases — organized for quick discovery.
//                   </div>
//                 </div>

//                 <div className="enyaInfoCard">
//                   <div className="enyaInfoCardTitle">Why Enya</div>
//                   <div className="enyaInfoCardText">
//                     Minimal distractions, fast browsing, and cinema-first
//                     playback — built for a premium feel.
//                   </div>
//                 </div>

//                 <div className="enyaInfoCard">
//                   <div className="enyaInfoCardTitle">Coming next</div>
//                   <div className="enyaInfoCardText">
//                     Better search, smarter recommendations, watch history, and
//                     collections.
//                   </div>
//                 </div>

//                 <div className="enyaInfoCard">
//                   <div className="enyaInfoCardTitle">Made for</div>
//                   <div className="enyaInfoCardText">
//                     People who love vintage cinema, Telugu classics, and
//                     short-format stories.
//                   </div>
//                 </div>
//               </div>

//               <div className="enyaInfoActions">
//                 <button
//                   className="nx-btn nx-btn--primary"
//                   onClick={() => setShowEnyaInfo(false)}
//                 >
//                   Okay
//                 </button>
//                 <button
//                   className="nx-btn nx-btn--ghost"
//                   onClick={() => setShowEnyaInfo(false)}
//                 >
//                   Close
//                 </button>
//               </div>
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }



// import { useMemo, useState } from "react";
// import { useNavigate } from "react-router-dom";
// import Navbar from "../components/Navbar";
// import Banner from "../components/Banner";
// import Row from "../components/Row";
// import { sections, movies, rereleases } from "../data/movies";

// export default function Home() {
//   const navigate = useNavigate();
//   const [query, setQuery] = useState("");
//   const [showEnyaInfo, setShowEnyaInfo] = useState(false);

//   // ✅ Play target: prefer Latest[0], else Recommended[0]
//   const playTarget = useMemo(() => {
//     const latestSection =
//       sections.find((s) => (s.title || "").toLowerCase() === "latest") || null;
//     const recommendedSection =
//       sections.find((s) => (s.title || "").toLowerCase() === "recommended") ||
//       sections[0] ||
//       null;

//     const latestItem = latestSection?.items?.[0];
//     const recItem = recommendedSection?.items?.[0];

//     return latestItem || recItem || null;
//   }, []);

//   // ✅ Build ALL rows: Recommended + Latest + Movies + Re-releases
//   const allRows = useMemo(() => {
//     return [
//       ...sections,
//       { title: "Movies", items: movies || [] },
//       { title: "Re-releases", items: rereleases || [] },
//     ];
//   }, []);

//   // ✅ Filter rows by search
//   const filteredRows = useMemo(() => {
//     if (!query.trim()) return allRows;

//     const q = query.toLowerCase();
//     return allRows
//       .map((s) => ({
//         ...s,
//         items: (s.items || []).filter((m) =>
//           `${m.title} ${m.duration} ${m.uploadedAt || ""}`.toLowerCase().includes(q)
//         ),
//       }))
//       .filter((s) => (s.items || []).length > 0);
//   }, [query, allRows]);

//   // ✅ Play button opens the playTarget video
//   const handlePlay = () => {
//     if (playTarget?.id) navigate(`/watch/${playTarget.id}`);
//   };

//   return (
//     <div className="nx-app">
//       <Navbar query={query} setQuery={setQuery} />

//       <Banner
//         title="Enya Media"
//         desc="Classic stories. Modern experience."
//         bgVideo={playTarget?.video || ""}
//         onPlay={handlePlay}
//         onMoreInfo={() => setShowEnyaInfo(true)}
//       />

//       {/* ✅ Rows: Recommended, Latest, Movies, Re-releases */}
//       <main className="nx-main">
//         {filteredRows.map((section) => (
//           <Row key={section.title} title={section.title} items={section.items} />
//         ))}
//       </main>

//       {/* ✅ Enya Media Info Modal */}
//       {showEnyaInfo && (
//         <div className="enyaInfoOverlay" onClick={() => setShowEnyaInfo(false)}>
//           <div className="enyaInfoModal" onClick={(e) => e.stopPropagation()}>
//             <button className="enyaInfoClose" onClick={() => setShowEnyaInfo(false)}>
//               ✕
//             </button>

//             <div className="enyaInfoHero">
//               <div className="enyaInfoTitle">Enya Media</div>
//               <div className="enyaInfoTagline">Classic stories. Modern experience.</div>
//             </div>

//             <div className="enyaInfoBody">
//               <p className="enyaInfoText">
//                 Enya Media is a curated streaming space for timeless classics, rare clips, and
//                 restored moments — presented with a clean, Netflix-like experience.
//               </p>

//               <div className="enyaInfoGrid">
//                 <div className="enyaInfoCard">
//                   <div className="enyaInfoCardTitle">What you’ll find</div>
//                   <div className="enyaInfoCardText">
//                     Short films, iconic scenes, music clips, and rare re-releases — organized for
//                     quick discovery.
//                   </div>
//                 </div>

//                 <div className="enyaInfoCard">
//                   <div className="enyaInfoCardTitle">Why Enya</div>
//                   <div className="enyaInfoCardText">
//                     Minimal distractions, fast browsing, and cinema-first playback — built for a
//                     premium feel.
//                   </div>
//                 </div>

//                 <div className="enyaInfoCard">
//                   <div className="enyaInfoCardTitle">Coming next</div>
//                   <div className="enyaInfoCardText">
//                     Better search, smarter recommendations, watch history, and collections.
//                   </div>
//                 </div>

//                 <div className="enyaInfoCard">
//                   <div className="enyaInfoCardTitle">Made for</div>
//                   <div className="enyaInfoCardText">
//                     People who love vintage cinema, Telugu classics, and short-format stories.
//                   </div>
//                 </div>
//               </div>

//               <div className="enyaInfoActions">
//                 <button className="nx-btn nx-btn--primary" onClick={() => setShowEnyaInfo(false)}>
//                   Okay
//                 </button>
//                 <button className="nx-btn nx-btn--ghost" onClick={() => setShowEnyaInfo(false)}>
//                   Close
//                 </button>
//               </div>
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }




// import { useMemo, useState } from "react";
// import { useNavigate } from "react-router-dom";
// import Navbar from "../components/Navbar";
// import Banner from "../components/Banner";
// import Row from "../components/Row";
// import { sections } from "../data/movies";

// export default function Home() {
//   const navigate = useNavigate();
//   const [query, setQuery] = useState("");
//   const [showEnyaInfo, setShowEnyaInfo] = useState(false);

//   // ✅ Play target: prefer Latest[0], else Recommended[0]
//   const playTarget = useMemo(() => {
//     const latestSection =
//       sections.find((s) => (s.title || "").toLowerCase() === "latest") || null;
//     const recommendedSection =
//       sections.find((s) => (s.title || "").toLowerCase() === "recommended") ||
//       sections[0] ||
//       null;

//     const latestItem = latestSection?.items?.[0];
//     const recItem = recommendedSection?.items?.[0];

//     return latestItem || recItem || null;
//   }, []);

//   // ✅ Filter ONLY sections (Recommended + Latest)
//   const filteredSections = useMemo(() => {
//     if (!query.trim()) return sections;

//     const q = query.toLowerCase();
//     return sections
//       .map((s) => ({
//         ...s,
//         items: (s.items || []).filter((m) =>
//           `${m.title} ${m.duration} ${m.uploadedAt || ""}`.toLowerCase().includes(q)
//         ),
//       }))
//       .filter((s) => (s.items || []).length > 0);
//   }, [query]);

//   const handlePlay = () => {
//     if (playTarget?.id) navigate(`/watch/${playTarget.id}`);
//   };

//   return (
//     <div className="nx-app">
//       <Navbar query={query} setQuery={setQuery} />

//    <Banner
//   title="Enya Media"
//   desc="Classic stories. Modern experience."
//   bgVideo={`${process.env.PUBLIC_URL}/videos/background.mp4`}
//   onPlay={handlePlay}
//   onMoreInfo={() => setShowEnyaInfo(true)}
// />


//       {/* ✅ ONLY Recommended + Latest */}
//       <main className="nx-main">
//         {filteredSections.map((section) => (
//           <Row key={section.title} title={section.title} items={section.items} />
//         ))}
//       </main>

//       {/* ✅ Enya Media Info Modal */}
//       {showEnyaInfo && (
//         <div className="enyaInfoOverlay" onClick={() => setShowEnyaInfo(false)}>
//           <div className="enyaInfoModal" onClick={(e) => e.stopPropagation()}>
//             <button className="enyaInfoClose" onClick={() => setShowEnyaInfo(false)}>
//               ✕
//             </button>

//             <div className="enyaInfoHero">
//               <div className="enyaInfoTitle">Enya Media</div>
//               <div className="enyaInfoTagline">Classic stories. Modern experience.</div>
//             </div>

//             <div className="enyaInfoBody">
//               <p className="enyaInfoText">
//                 Enya Media is a curated streaming space for timeless classics, rare clips, and
//                 restored moments — presented with a clean, Netflix-like experience.
//               </p>

//               <div className="enyaInfoGrid">
//                 <div className="enyaInfoCard">
//                   <div className="enyaInfoCardTitle">What you’ll find</div>
//                   <div className="enyaInfoCardText">
//                     Short films, iconic scenes, music clips, and rare re-releases — organized for
//                     quick discovery.
//                   </div>
//                 </div>

//                 <div className="enyaInfoCard">
//                   <div className="enyaInfoCardTitle">Why Enya</div>
//                   <div className="enyaInfoCardText">
//                     Minimal distractions, fast browsing, and cinema-first playback — built for a
//                     premium feel.
//                   </div>
//                 </div>

//                 <div className="enyaInfoCard">
//                   <div className="enyaInfoCardTitle">Coming next</div>
//                   <div className="enyaInfoCardText">
//                     Better search, smarter recommendations, watch history, and collections.
//                   </div>
//                 </div>

//                 <div className="enyaInfoCard">
//                   <div className="enyaInfoCardTitle">Made for</div>
//                   <div className="enyaInfoCardText">
//                     People who love vintage cinema, Telugu classics, and short-format stories.
//                   </div>
//                 </div>
//               </div>

//               <div className="enyaInfoActions">
//                 <button className="nx-btn nx-btn--primary" onClick={() => setShowEnyaInfo(false)}>
//                   Okay
//                 </button>
//                 <button className="nx-btn nx-btn--ghost" onClick={() => setShowEnyaInfo(false)}>
//                   Close
//                 </button>
//               </div>
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }



// src/pages/Home.js
// import { useMemo, useState } from "react";
// import { useNavigate } from "react-router-dom";
// import Navbar from "../components/Navbar";
// import Banner from "../components/Banner";
// import Row from "../components/Row";
// import MediaCard from "../components/MediaCard";
// import { sections, allMoviesFlat } from "../data/movies";
// import { getMyListIds } from "../utils/myList";
// import { getContinueWatchingItems } from "../utils/progress";

// export default function Home() {
//   const navigate = useNavigate();
//   const [query, setQuery] = useState("");
//   const [showEnyaInfo, setShowEnyaInfo] = useState(false);

//   // ✅ Play target: prefer Latest[0], else Recommended[0]
//   const playTarget = useMemo(() => {
//     const latestSection =
//       sections.find((s) => (s.title || "").toLowerCase() === "latest") || null;
//     const recommendedSection =
//       sections.find((s) => (s.title || "").toLowerCase() === "recommended") ||
//       sections[0] ||
//       null;

//     const latestItem = latestSection?.items?.[0];
//     const recItem = recommendedSection?.items?.[0];

//     return latestItem || recItem || null;
//   }, []);

//   // ✅ Smart search (title + duration + uploadedAt + hero/genre/director fields)
//   const filteredSections = useMemo(() => {
//     if (!query.trim()) return sections;

//     const q = query.toLowerCase();
//     return sections
//       .map((s) => ({
//         ...s,
//         items: (s.items || []).filter((m) =>
//           `${m.title} ${m.duration} ${m.uploadedAt || ""} ${m.hero || ""} ${m.heroine || ""} ${
//             m.director || ""
//           } ${m.genre || ""}`
//             .toLowerCase()
//             .includes(q)
//         ),
//       }))
//       .filter((s) => (s.items || []).length > 0);
//   }, [query]);

//   // ✅ Continue Watching + My List (derived from all content)
//   const allItems = useMemo(() => allMoviesFlat(), []);
//   const continueWatching = useMemo(
//     () => getContinueWatchingItems(allItems, 12),
//     [allItems]
//   );

//   const myListItems = useMemo(() => {
//     const ids = getMyListIds();
//     const map = new Map(allItems.map((x) => [x.id, x]));
//     return ids.map((id) => map.get(id)).filter(Boolean).slice(0, 12);
//   }, [allItems]);

//   const handlePlay = () => {
//     if (playTarget?.id) navigate(`/watch/${playTarget.id}`);
//   };

//   return (
//     <div className="nx-app">
//       <Navbar query={query} setQuery={setQuery} />

//       <Banner
//         title="Enya Media"
//         desc="Classic stories. Modern experience."
//         bgVideo="/videos/background.mp4"   // ✅ your confirmed working URL
//         onPlay={handlePlay}
//         onMoreInfo={() => setShowEnyaInfo(true)}
//       />

//       <main className="nx-main">
//         {/* ✅ Continue Watching (only if there are items) */}
//         {continueWatching.length > 0 && (
//           <section className="nx-row">
//             <div className="nx-row__head">
//               <h3 className="nx-row__title">Continue Watching</h3>
//             </div>

//             <div className="nx-row__rail">
//               {continueWatching.map((m) => (
//                 <MediaCard
//                   key={m.id}
//                   item={m}
//                   onOpen={() => navigate(`/watch/${m.id}`)}
//                   showUploaded={false}
//                   enableHoverPreview={true}
//                   enableMyList={true}
//                   showProgress={true}
//                 />
//               ))}
//             </div>
//           </section>
//         )}

//         {/* ✅ My List */}
//         {myListItems.length > 0 && (
//           <section className="nx-row">
//             <div className="nx-row__head">
//               <h3 className="nx-row__title">My List</h3>
//             </div>

//             <div className="nx-row__rail">
//               {myListItems.map((m) => (
//                 <MediaCard
//                   key={m.id}
//                   item={m}
//                   onOpen={() => navigate(`/watch/${m.id}`)}
//                   showUploaded={true}
//                   enableHoverPreview={true}
//                   enableMyList={true}
//                   showProgress={false}
//                 />
//               ))}
//             </div>
//           </section>
//         )}

//         {/* ✅ Your existing sections (Recommended + Latest) */}
//         {filteredSections.map((section) => (
//           <Row key={section.title} title={section.title} items={section.items} />
//         ))}
//       </main>

//       {/* ✅ Enya Media Info Modal (unchanged) */}
//       {showEnyaInfo && (
//         <div className="enyaInfoOverlay" onClick={() => setShowEnyaInfo(false)}>
//           <div className="enyaInfoModal" onClick={(e) => e.stopPropagation()}>
//             <button className="enyaInfoClose" onClick={() => setShowEnyaInfo(false)}>
//               ✕
//             </button>

//             <div className="enyaInfoHero">
//               <div className="enyaInfoTitle">Enya Media</div>
//               <div className="enyaInfoTagline">Classic stories. Modern experience.</div>
//             </div>

//             <div className="enyaInfoBody">
//               <p className="enyaInfoText">
//                 Enya Media is a curated streaming space for timeless classics, rare clips, and
//                 restored moments — presented with a clean, Netflix-like experience.
//               </p>

//               <div className="enyaInfoGrid">
//                 <div className="enyaInfoCard">
//                   <div className="enyaInfoCardTitle">What you’ll find</div>
//                   <div className="enyaInfoCardText">
//                     Short films, iconic scenes, music clips, and rare re-releases — organized for
//                     quick discovery.
//                   </div>
//                 </div>

//                 <div className="enyaInfoCard">
//                   <div className="enyaInfoCardTitle">Why Enya</div>
//                   <div className="enyaInfoCardText">
//                     Minimal distractions, fast browsing, and cinema-first playback — built for a
//                     premium feel.
//                   </div>
//                 </div>

//                 <div className="enyaInfoCard">
//                   <div className="enyaInfoCardTitle">Coming next</div>
//                   <div className="enyaInfoCardText">
//                     Better search, smarter recommendations, watch history, and collections.
//                   </div>
//                 </div>

//                 <div className="enyaInfoCard">
//                   <div className="enyaInfoCardTitle">Made for</div>
//                   <div className="enyaInfoCardText">
//                     People who love vintage cinema, Telugu classics, and short-format stories.
//                   </div>
//                 </div>
//               </div>

//               <div className="enyaInfoActions">
//                 <button className="nx-btn nx-btn--primary" onClick={() => setShowEnyaInfo(false)}>
//                   Okay
//                 </button>
//                 <button className="nx-btn nx-btn--ghost" onClick={() => setShowEnyaInfo(false)}>
//                   Close
//                 </button>
//               </div>
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }


// src/pages/Home.js


// import { useMemo, useState } from "react";
// import { useNavigate } from "react-router-dom";
// import Navbar from "../components/Navbar";
// import Banner from "../components/Banner";
// import Row from "../components/Row";
// import { sections, allMoviesFlat } from "../data/movies";
// import { getContinueWatchingList } from "../utils/progress";

// function buildCollections(all) {
//   // simple tags: if item.tags exists -> build. If not, we auto-tag by title keywords.
//   const tagOf = (m) => {
//     if (Array.isArray(m.tags) && m.tags.length) return m.tags;
//     const t = (m.title || "").toLowerCase();
//     const tags = [];
//     if (t.includes("clip")) tags.push("Clips");
//     if (t.includes("movie")) tags.push("Movies");
//     if (t.includes("re-release") || t.includes("rerelease")) tags.push("Re-releases");
//     if (tags.length === 0) tags.push("Collection");
//     return tags;
//   };

//   const map = new Map();
//   all.forEach((m) => {
//     tagOf(m).forEach((tag) => {
//       if (!map.has(tag)) map.set(tag, []);
//       map.get(tag).push(m);
//     });
//   });

//   // pick best 3 collections
//   const collections = Array.from(map.entries())
//     .map(([tag, items]) => ({ title: `Collection: ${tag}`, items: items.slice(0, 12) }))
//     .filter((c) => c.items.length > 0)
//     .slice(0, 3);

//   return collections;
// }

// export default function Home() {
//   const navigate = useNavigate();
//   const [query, setQuery] = useState("");
//   const [showEnyaInfo, setShowEnyaInfo] = useState(false);

//   // Play target: prefer Latest[0], else Recommended[0]
//   const playTarget = useMemo(() => {
//     const latestSection =
//       sections.find((s) => (s.title || "").toLowerCase() === "latest") || null;
//     const recommendedSection =
//       sections.find((s) => (s.title || "").toLowerCase() === "recommended") ||
//       sections[0] ||
//       null;

//     const latestItem = latestSection?.items?.[0];
//     const recItem = recommendedSection?.items?.[0];

//     return latestItem || recItem || null;
//   }, []);

//   const filteredSections = useMemo(() => {
//     if (!query.trim()) return sections;
//     const q = query.toLowerCase();
//     return sections
//       .map((s) => ({
//         ...s,
//         items: (s.items || []).filter((m) =>
//           `${m.title} ${m.duration} ${m.uploadedAt || ""}`.toLowerCase().includes(q)
//         ),
//       }))
//       .filter((s) => (s.items || []).length > 0);
//   }, [query]);

//   const handlePlay = () => {
//     if (playTarget?.id) navigate(`/watch/${playTarget.id}`);
//   };

//   const all = useMemo(() => allMoviesFlat(), []);
//   const continueList = useMemo(() => getContinueWatchingList(all, 12), [all]);
//   const collections = useMemo(() => buildCollections(all), [all]);

//   return (
//     <div className="nx-app">
//       <Navbar query={query} setQuery={setQuery} />

//       <Banner
//         title="Enya Media"
//         desc="Classic stories. Modern experience."
//         bgVideo="/videos/background.mp4"
//         onPlay={handlePlay}
//         onMoreInfo={() => setShowEnyaInfo(true)}
//       />

//       <main className="nx-main">
//         {/* Keep your original sections first */}
//         {filteredSections.map((section) => (
//           <Row key={section.title} title={section.title} items={section.items} />
//         ))}

//         {/* NEW: Continue Watching */}
//         {continueList.length > 0 && (
//           <Row title="Continue Watching" items={continueList} />
//         )}

//         {/* NEW: Collections */}
//         {collections.map((c) => (
//           <Row key={c.title} title={c.title} items={c.items} />
//         ))}
//       </main>

//       {/* Enya Media Info Modal (your existing modal stays) */}
//       {showEnyaInfo && (
//         <div className="enyaInfoOverlay" onClick={() => setShowEnyaInfo(false)}>
//           <div className="enyaInfoModal" onClick={(e) => e.stopPropagation()}>
//             <button className="enyaInfoClose" onClick={() => setShowEnyaInfo(false)}>
//               ✕
//             </button>

//             <div className="enyaInfoHero">
//               <div className="enyaInfoTitle">Enya Media</div>
//               <div className="enyaInfoTagline">Classic stories. Modern experience.</div>
//             </div>

//             <div className="enyaInfoBody">
//               <p className="enyaInfoText">
//                 Enya Media is a curated streaming space for timeless classics, rare clips, and
//                 restored moments — presented with a clean, Netflix-like experience.
//               </p>

//               <div className="enyaInfoGrid">
//                 <div className="enyaInfoCard">
//                   <div className="enyaInfoCardTitle">What you’ll find</div>
//                   <div className="enyaInfoCardText">
//                     Short films, iconic scenes, music clips, and rare re-releases — organized for
//                     quick discovery.
//                   </div>
//                 </div>

//                 <div className="enyaInfoCard">
//                   <div className="enyaInfoCardTitle">Why Enya</div>
//                   <div className="enyaInfoCardText">
//                     Minimal distractions, fast browsing, and cinema-first playback — built for a
//                     premium feel.
//                   </div>
//                 </div>

//                 <div className="enyaInfoCard">
//                   <div className="enyaInfoCardTitle">Coming next</div>
//                   <div className="enyaInfoCardText">
//                     Better search, smarter recommendations, watch history, and collections.
//                   </div>
//                 </div>

//                 <div className="enyaInfoCard">
//                   <div className="enyaInfoCardTitle">Made for</div>
//                   <div className="enyaInfoCardText">
//                     People who love vintage cinema, Telugu classics, and short-format stories.
//                   </div>
//                 </div>
//               </div>

//               <div className="enyaInfoActions">
//                 <button className="nx-btn nx-btn--primary" onClick={() => setShowEnyaInfo(false)}>
//                   Okay
//                 </button>
//                 <button className="nx-btn nx-btn--ghost" onClick={() => setShowEnyaInfo(false)}>
//                   Close
//                 </button>
//               </div>
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }



// import { useMemo, useState } from "react";
// import { useNavigate } from "react-router-dom";
// import Navbar from "../components/Navbar";
// import Banner from "../components/Banner";
// import Row from "../components/Row";
// import { sections } from "../data/movies";

// export default function Home() {
//   const navigate = useNavigate();
//   const [query, setQuery] = useState("");
//   const [showEnyaInfo, setShowEnyaInfo] = useState(false);

//   // ✅ Filter OUT Clips, Movies, Re-releases ONLY on HOME
//   const homeSections = useMemo(() => {
//     return sections.filter((s) => {
//       const t = (s.title || "").toLowerCase();
//       return (
//         !t.includes("clips") &&
//         !t.includes("movies") &&
//         !t.includes("re-releases") &&
//         !t.includes("rereleases")
//       );
//     });
//   }, []);

//   // ✅ Optional search filter (kept intact)
//   const filteredSections = useMemo(() => {
//     if (!query.trim()) return homeSections;

//     const q = query.toLowerCase();
//     return homeSections
//       .map((s) => ({
//         ...s,
//         items: (s.items || []).filter((m) =>
//           `${m.title} ${m.duration} ${m.uploadedAt || ""}`
//             .toLowerCase()
//             .includes(q)
//         ),
//       }))
//       .filter((s) => s.items.length > 0);
//   }, [query, homeSections]);

//   const handlePlay = () => {
//     if (filteredSections[0]?.items?.[0]?.id) {
//       navigate(`/watch/${filteredSections[0].items[0].id}`);
//     }
//   };

//   return (
//     <div className="nx-app">
//       <Navbar query={query} setQuery={setQuery} />

//       <Banner
//         title="Enya Media"
//         desc="Classic stories. Modern experience."
//         bgVideo="/videos/background.mp4"
//         onPlay={handlePlay}
//         onMoreInfo={() => setShowEnyaInfo(true)}
//       />

//       {/* ✅ HOME PAGE ROWS ONLY */}
//       <main className="nx-main">
//         {filteredSections.map((section) => (
//           <Row
//             key={section.title}
//             title={section.title}
//             items={section.items}
//           />
//         ))}
//       </main>

//       {/* Enya Info Modal (unchanged) */}
//       {showEnyaInfo && (
//         <div className="enyaInfoOverlay" onClick={() => setShowEnyaInfo(false)}>
//           <div
//             className="enyaInfoModal"
//             onClick={(e) => e.stopPropagation()}
//           >
//             <button
//               className="enyaInfoClose"
//               onClick={() => setShowEnyaInfo(false)}
//             >
//               ✕
//             </button>

//             <div className="enyaInfoHero">
//               <div className="enyaInfoTitle">Enya Media</div>
//               <div className="enyaInfoTagline">
//                 Classic stories. Modern experience.
//               </div>
//             </div>

//             <div className="enyaInfoBody">
//               <p className="enyaInfoText">
//                 Enya Media is a curated streaming space for timeless classics,
//                 rare clips, and restored cinema — presented with a premium,
//                 distraction-free experience.
//               </p>

//               <div className="enyaInfoActions">
//                 <button
//                   className="nx-btn nx-btn--primary"
//                   onClick={() => setShowEnyaInfo(false)}
//                 >
//                   Okay
//                 </button>
//                 <button
//                   className="nx-btn nx-btn--ghost"
//                   onClick={() => setShowEnyaInfo(false)}
//                 >
//                   Close
//                 </button>
//               </div>
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }



// import { useMemo, useState } from "react";
// import { useNavigate } from "react-router-dom";
// import Navbar from "../components/Navbar";
// import Banner from "../components/Banner";
// import Row from "../components/Row";
// import { sections, allMoviesFlat } from "../data/movies";
// import { getContinueWatchingList, getTrendingList } from "../utils/progress";

// export default function Home() {
//   const navigate = useNavigate();
//   const [query, setQuery] = useState("");
//   const [showEnyaInfo, setShowEnyaInfo] = useState(false);

//   // ✅ Keep your curated HOME sections (remove Clips/Movies/Re-releases rows on Home)
//   const homeSections = useMemo(() => {
//     return sections.filter((s) => {
//       const t = (s.title || "").toLowerCase();
//       return (
//         !t.includes("clips") &&
//         !t.includes("movies") &&
//         !t.includes("re-releases") &&
//         !t.includes("rereleases")
//       );
//     });
//   }, []);

//   // ✅ Build Continue Watching + Trending from your entire library
//   const library = useMemo(() => allMoviesFlat(), []);

//   const continueItems = useMemo(() => {
//     return getContinueWatchingList(library, { limit: 12 });
//   }, [library]);

//   const trendingItems = useMemo(() => {
//     return getTrendingList(library, { limit: 12 });
//   }, [library]);

//   // ✅ Combine in order (continue + trending + existing)
//   const combinedSections = useMemo(() => {
//     const list = [];

//     if (continueItems.length > 0) {
//       list.push({ title: "Continue Watching", items: continueItems });
//     }

//     if (trendingItems.length > 0) {
//       list.push({ title: "Trending Now", items: trendingItems });
//     }

//     list.push(...homeSections);
//     return list;
//   }, [continueItems, trendingItems, homeSections]);

//   // ✅ Search filter (keeps your existing behavior)
//   const filteredSections = useMemo(() => {
//     if (!query.trim()) return combinedSections;

//     const q = query.toLowerCase();
//     return combinedSections
//       .map((s) => ({
//         ...s,
//         items: (s.items || []).filter((m) =>
//           `${m.title} ${m.duration} ${m.uploadedAt || ""}`
//             .toLowerCase()
//             .includes(q)
//         ),
//       }))
//       .filter((s) => (s.items || []).length > 0);
//   }, [query, combinedSections]);

//   // ✅ Play target: same behavior
//   const playTarget = useMemo(() => {
//     const latestSection =
//       combinedSections.find((s) => (s.title || "").toLowerCase() === "latest") || null;
//     const recommendedSection =
//       combinedSections.find((s) => (s.title || "").toLowerCase() === "recommended") ||
//       combinedSections[0] ||
//       null;

//     const latestItem = latestSection?.items?.[0];
//     const recItem = recommendedSection?.items?.[0];

//     return latestItem || recItem || null;
//   }, [combinedSections]);

//   const handlePlay = () => {
//     if (playTarget?.id) navigate(`/watch/${playTarget.id}`);
//   };

//   return (
//     <div className="nx-app">
//       <Navbar query={query} setQuery={setQuery} />

//       <Banner
//         title="Enya Media"
//         desc="Classic stories. Modern experience."
//         bgVideo="/videos/background.mp4"
//         onPlay={handlePlay}
//         onMoreInfo={() => setShowEnyaInfo(true)}
//       />

//       <main className="nx-main">
//         {filteredSections.map((section) => (
//           <Row key={section.title} title={section.title} items={section.items} />
//         ))}
//       </main>

//       {showEnyaInfo && (
//         <div className="enyaInfoOverlay" onClick={() => setShowEnyaInfo(false)}>
//           <div className="enyaInfoModal" onClick={(e) => e.stopPropagation()}>
//             <button className="enyaInfoClose" onClick={() => setShowEnyaInfo(false)}>
//               ✕
//             </button>

//             <div className="enyaInfoHero">
//               <div className="enyaInfoTitle">Enya Media</div>
//               <div className="enyaInfoTagline">Classic stories. Modern experience.</div>
//             </div>

//             <div className="enyaInfoBody">
//               <p className="enyaInfoText">
//                 Enya Media is a curated streaming space for timeless classics, rare clips, and
//                 restored moments — presented with a clean, Netflix-like experience.
//               </p>

//               <div className="enyaInfoActions">
//                 <button className="nx-btn nx-btn--primary" onClick={() => setShowEnyaInfo(false)}>
//                   Okay
//                 </button>
//                 <button className="nx-btn nx-btn--ghost" onClick={() => setShowEnyaInfo(false)}>
//                   Close
//                 </button>
//               </div>
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }



// import { useMemo, useState, useEffect } from "react";
// import { useNavigate } from "react-router-dom";
// import Navbar from "../components/Navbar";
// import Banner from "../components/Banner";
// import Row from "../components/Row";
// import { sections, allMoviesFlat } from "../data/movies";
// import { getContinueWatchingList, getTrendingList } from "../utils/progress";

// export default function Home() {
//   const navigate = useNavigate();
//   const [query, setQuery] = useState("");
//   const [showEnyaInfo, setShowEnyaInfo] = useState(false);

//   // ✅ forces Home to re-read progress/views when they change
//   const [refreshKey, setRefreshKey] = useState(0);

//   useEffect(() => {
//     const onProgress = () => setRefreshKey((k) => k + 1);
//     const onViews = () => setRefreshKey((k) => k + 1);

//     window.addEventListener("nx_progress_updated", onProgress);
//     window.addEventListener("nx_views_updated", onViews);

//     // also refresh when you come back to tab
//     const onVis = () => {
//       if (!document.hidden) setRefreshKey((k) => k + 1);
//     };
//     document.addEventListener("visibilitychange", onVis);

//     return () => {
//       window.removeEventListener("nx_progress_updated", onProgress);
//       window.removeEventListener("nx_views_updated", onViews);
//       document.removeEventListener("visibilitychange", onVis);
//     };
//   }, []);

//   // ✅ Keep your curated HOME sections (remove clips/movies/rereleases rows if you want)
//   const homeSections = useMemo(() => {
//     return sections.filter((s) => {
//       const t = (s.title || "").toLowerCase();
//       return (
//         !t.includes("clips") &&
//         !t.includes("movies") &&
//         !t.includes("re-releases") &&
//         !t.includes("rereleases")
//       );
//     });
//   }, []);

//   const library = useMemo(() => allMoviesFlat(), []);

//   // ✅ IMPORTANT: refreshKey makes these recompute
//   const continueItems = useMemo(() => {
//     return getContinueWatchingList(library, { limit: 12 });
//   }, [library, refreshKey]);

//   const trendingItems = useMemo(() => {
//     return getTrendingList(library, { limit: 12 });
//   }, [library, refreshKey]);

//   const combinedSections = useMemo(() => {
//     const list = [];

//     if (continueItems.length > 0) list.push({ title: "Continue Watching", items: continueItems });
//     if (trendingItems.length > 0) list.push({ title: "Trending Now", items: trendingItems });

//     list.push(...homeSections);
//     return list;
//   }, [continueItems, trendingItems, homeSections]);

//   const filteredSections = useMemo(() => {
//     if (!query.trim()) return combinedSections;
//     const q = query.toLowerCase();
//     return combinedSections
//       .map((s) => ({
//         ...s,
//         items: (s.items || []).filter((m) =>
//           `${m.title} ${m.duration} ${m.uploadedAt || ""}`.toLowerCase().includes(q)
//         ),
//       }))
//       .filter((s) => (s.items || []).length > 0);
//   }, [query, combinedSections]);

//   const playTarget = useMemo(() => {
//     const latestSection =
//       combinedSections.find((s) => (s.title || "").toLowerCase() === "latest") || null;
//     const recommendedSection =
//       combinedSections.find((s) => (s.title || "").toLowerCase() === "recommended") ||
//       combinedSections[0] ||
//       null;

//     return latestSection?.items?.[0] || recommendedSection?.items?.[0] || null;
//   }, [combinedSections]);

//   const handlePlay = () => {
//     if (playTarget?.id) navigate(`/watch/${playTarget.id}`);
//   };

//   return (
//     <div className="nx-app">
//       <Navbar query={query} setQuery={setQuery} />

//       <Banner
//         title="Enya Media"
//         desc="Classic stories. Modern experience."
//         bgVideo="/videos/background.mp4"
//         onPlay={handlePlay}
//         onMoreInfo={() => setShowEnyaInfo(true)}
//       />

//       <main className="nx-main">
//         {filteredSections.map((section) => (
//           <Row key={section.title} title={section.title} items={section.items} />
//         ))}
//       </main>

//       {showEnyaInfo && (
//         <div className="enyaInfoOverlay" onClick={() => setShowEnyaInfo(false)}>
//           <div className="enyaInfoModal" onClick={(e) => e.stopPropagation()}>
//             <button className="enyaInfoClose" onClick={() => setShowEnyaInfo(false)}>
//               ✕
//             </button>

//             <div className="enyaInfoHero">
//               <div className="enyaInfoTitle">Enya Media</div>
//               <div className="enyaInfoTagline">Classic stories. Modern experience.</div>
//             </div>

//             <div className="enyaInfoBody">
//               <p className="enyaInfoText">
//                 Enya Media is a curated streaming space for timeless classics, rare clips, and
//                 restored moments — presented with a clean, Netflix-like experience.
//               </p>

//               <div className="enyaInfoActions">
//                 <button className="nx-btn nx-btn--primary" onClick={() => setShowEnyaInfo(false)}>
//                   Okay
//                 </button>
//                 <button className="nx-btn nx-btn--ghost" onClick={() => setShowEnyaInfo(false)}>
//                   Close
//                 </button>
//               </div>
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }



// import { useMemo, useState, useEffect } from "react";
// import { useNavigate } from "react-router-dom";
// import Navbar from "../components/Navbar";
// import Banner from "../components/Banner";
// import Row from "../components/Row";
// import { sections, allMoviesFlat } from "../data/movies";
// import { getContinueWatchingList, getTrendingList } from "../utils/progress";

// export default function Home() {
//   const navigate = useNavigate();
//   const [query, setQuery] = useState("");
//   const [showEnyaInfo, setShowEnyaInfo] = useState(false);

//   // ✅ forces Home to re-read progress/views when they change
//   const [refreshKey, setRefreshKey] = useState(0);

//   useEffect(() => {
//     const onProgress = () => setRefreshKey((k) => k + 1);
//     const onViews = () => setRefreshKey((k) => k + 1);

//     window.addEventListener("nx_progress_updated", onProgress);
//     window.addEventListener("nx_views_updated", onViews);

//     const onVis = () => {
//       if (!document.hidden) setRefreshKey((k) => k + 1);
//     };
//     document.addEventListener("visibilitychange", onVis);

//     return () => {
//       window.removeEventListener("nx_progress_updated", onProgress);
//       window.removeEventListener("nx_views_updated", onViews);
//       document.removeEventListener("visibilitychange", onVis);
//     };
//   }, []);

//   // ✅ Keep your curated HOME sections (we will pick Recommended + Latest from here)
//   const homeSections = useMemo(() => sections, []);

//   const library = useMemo(() => allMoviesFlat(), []);

//   const continueItems = useMemo(() => {
//     return getContinueWatchingList(library, { limit: 12 });
//   }, [library, refreshKey]);

//   const trendingItems = useMemo(() => {
//     return getTrendingList(library, { limit: 12 });
//   }, [library, refreshKey]);

//   // ✅ Build sections in the exact order:
//   // Trending Now → Recommended → Latest → Continue Watching
//   const combinedSections = useMemo(() => {
//     const list = [];

//     // 1) Trending Now (only if has items)
//     if (trendingItems.length > 0) {
//       list.push({ title: "Trending Now", items: trendingItems });
//     }

//     // 2) Recommended (from your existing sections)
//     const recommended =
//       homeSections.find((s) => (s.title || "").toLowerCase() === "recommended") || null;
//     if (recommended?.items?.length) list.push(recommended);

//     // 3) Latest (from your existing sections)
//     const latest =
//       homeSections.find((s) => (s.title || "").toLowerCase() === "latest") || null;
//     if (latest?.items?.length) list.push(latest);

//     // 4) Continue Watching (only if has items)
//     if (continueItems.length > 0) {
//       list.push({ title: "Continue Watching", items: continueItems });
//     }

//     // ✅ OPTIONAL: if you have other extra sections and still want them below, add them here
//     // (but you earlier wanted to remove Clips/Movies/Re-releases from Home rows)
//     const extras = homeSections.filter((s) => {
//       const t = (s.title || "").toLowerCase();
//       return t !== "recommended" && t !== "latest" &&
//         !t.includes("clips") && !t.includes("movies") &&
//         !t.includes("re-releases") && !t.includes("rereleases");
//     });

//     list.push(...extras);

//     return list;
//   }, [trendingItems, continueItems, homeSections]);

//   const filteredSections = useMemo(() => {
//     if (!query.trim()) return combinedSections;
//     const q = query.toLowerCase();
//     return combinedSections
//       .map((s) => ({
//         ...s,
//         items: (s.items || []).filter((m) =>
//           `${m.title} ${m.duration} ${m.uploadedAt || ""}`.toLowerCase().includes(q)
//         ),
//       }))
//       .filter((s) => (s.items || []).length > 0);
//   }, [query, combinedSections]);

//   // hero play target stays the same (prefer Latest then Recommended)
//   const playTarget = useMemo(() => {
//     const latestSection =
//       combinedSections.find((s) => (s.title || "").toLowerCase() === "latest") || null;
//     const recommendedSection =
//       combinedSections.find((s) => (s.title || "").toLowerCase() === "recommended") ||
//       combinedSections[0] ||
//       null;

//     return latestSection?.items?.[0] || recommendedSection?.items?.[0] || null;
//   }, [combinedSections]);

//   const handlePlay = () => {
//     if (playTarget?.id) navigate(`/watch/${playTarget.id}`);
//   };

//   return (
//     <div className="nx-app">
//       <Navbar query={query} setQuery={setQuery} />

//       <Banner
//         title="Enya Media"
//         desc="Classic stories. Modern experience."
//         bgVideo="/videos/background.mp4"
//         onPlay={handlePlay}
//         onMoreInfo={() => setShowEnyaInfo(true)}
//       />

//       <main className="nx-main">
//         {filteredSections.map((section) => (
//           <Row key={section.title} title={section.title} items={section.items} />
//         ))}
//       </main>

//       {showEnyaInfo && (
//         <div className="enyaInfoOverlay" onClick={() => setShowEnyaInfo(false)}>
//           <div className="enyaInfoModal" onClick={(e) => e.stopPropagation()}>
//             <button className="enyaInfoClose" onClick={() => setShowEnyaInfo(false)}>
//               ✕
//             </button>

//             <div className="enyaInfoHero">
//               <div className="enyaInfoTitle">Enya Media</div>
//               <div className="enyaInfoTagline">Classic stories. Modern experience.</div>
//             </div>

//             <div className="enyaInfoBody">
//               <p className="enyaInfoText">
//                 Enya Media is a curated streaming space for timeless classics, rare clips, and
//                 restored moments — presented with a clean, Netflix-like experience.
//               </p>

//               <div className="enyaInfoActions">
//                 <button className="nx-btn nx-btn--primary" onClick={() => setShowEnyaInfo(false)}>
//                   Okay
//                 </button>
//                 <button className="nx-btn nx-btn--ghost" onClick={() => setShowEnyaInfo(false)}>
//                   Close
//                 </button>
//               </div>
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }



import { useMemo, useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import Banner from "../components/Banner";
import Row from "../components/Row";
import { sections, allMoviesFlat } from "../data/movies";
import { getContinueWatchingList, getTrendingList } from "../utils/progress";

export default function Home() {
  const navigate = useNavigate();
  const [query, setQuery] = useState("");
  const [showEnyaInfo, setShowEnyaInfo] = useState(false);

  // ✅ forces Home to re-read progress/views when they change
  const [refreshKey, setRefreshKey] = useState(0);

  useEffect(() => {
    const onProgress = () => setRefreshKey((k) => k + 1);
    const onViews = () => setRefreshKey((k) => k + 1);

    window.addEventListener("nx_progress_updated", onProgress);
    window.addEventListener("nx_views_updated", onViews);

    const onVis = () => {
      if (!document.hidden) setRefreshKey((k) => k + 1);
    };
    document.addEventListener("visibilitychange", onVis);

    return () => {
      window.removeEventListener("nx_progress_updated", onProgress);
      window.removeEventListener("nx_views_updated", onViews);
      document.removeEventListener("visibilitychange", onVis);
    };
  }, []);

  // ✅ Keep your curated HOME sections (we will pick Recommended + Latest from here)
  const homeSections = useMemo(() => sections, []);

  const library = useMemo(() => allMoviesFlat(), []);

  const continueItems = useMemo(() => {
    // ✅ explicitly use refreshKey so eslint is happy + it recomputes on refreshKey change
    void refreshKey;
    return getContinueWatchingList(library, { limit: 12 });
  }, [library, refreshKey]);

  const trendingItems = useMemo(() => {
    // ✅ explicitly use refreshKey so eslint is happy + it recomputes on refreshKey change
    void refreshKey;
    return getTrendingList(library, { limit: 12 });
  }, [library, refreshKey]);

  // ✅ Build sections in the exact order:
  // Trending Now → Recommended → Latest → Continue Watching
  const combinedSections = useMemo(() => {
    const list = [];

    // 1) Trending Now (only if has items)
    if (trendingItems.length > 0) {
      list.push({ title: "Trending Now", items: trendingItems });
    }

    // 2) Recommended (from your existing sections)
    const recommended =
      homeSections.find((s) => (s.title || "").toLowerCase() === "recommended") ||
      null;
    if (recommended?.items?.length) list.push(recommended);

    // 3) Latest (from your existing sections)
    const latest =
      homeSections.find((s) => (s.title || "").toLowerCase() === "latest") || null;
    if (latest?.items?.length) list.push(latest);

    // 4) Continue Watching (only if has items)
    if (continueItems.length > 0) {
      list.push({ title: "Continue Watching", items: continueItems });
    }

    // ✅ OPTIONAL: keep other extra sections (excluding clips/movies/re-releases)
    const extras = homeSections.filter((s) => {
      const t = (s.title || "").toLowerCase();
      return (
        t !== "recommended" &&
        t !== "latest" &&
        !t.includes("clips") &&
        !t.includes("movies") &&
        !t.includes("re-releases") &&
        !t.includes("rereleases")
      );
    });

    list.push(...extras);

    return list;
  }, [trendingItems, continueItems, homeSections]);

  const filteredSections = useMemo(() => {
    if (!query.trim()) return combinedSections;
    const q = query.toLowerCase();
    return combinedSections
      .map((s) => ({
        ...s,
        items: (s.items || []).filter((m) =>
          `${m.title} ${m.duration} ${m.uploadedAt || ""}`.toLowerCase().includes(q)
        ),
      }))
      .filter((s) => (s.items || []).length > 0);
  }, [query, combinedSections]);

  // hero play target stays the same (prefer Latest then Recommended)
  const playTarget = useMemo(() => {
    const latestSection =
      combinedSections.find((s) => (s.title || "").toLowerCase() === "latest") ||
      null;
    const recommendedSection =
      combinedSections.find((s) => (s.title || "").toLowerCase() === "recommended") ||
      combinedSections[0] ||
      null;

    return latestSection?.items?.[0] || recommendedSection?.items?.[0] || null;
  }, [combinedSections]);

  const handlePlay = () => {
    if (playTarget?.id) navigate(`/watch/${playTarget.id}`);
  };

  return (
    <div className="nx-app">
      <Navbar query={query} setQuery={setQuery} />

      <Banner
        title="Enya Media"
        desc="Classic stories. Modern experience."
        bgVideo="/videos/background.mp4"
        onPlay={handlePlay}
        onMoreInfo={() => setShowEnyaInfo(true)}
      />

      <main className="nx-main">
        {filteredSections.map((section) => (
          <Row key={section.title} title={section.title} items={section.items} />
        ))}
      </main>

      {showEnyaInfo && (
        <div className="enyaInfoOverlay" onClick={() => setShowEnyaInfo(false)}>
          <div className="enyaInfoModal" onClick={(e) => e.stopPropagation()}>
            <button
              className="enyaInfoClose"
              onClick={() => setShowEnyaInfo(false)}
            >
              ✕
            </button>

            <div className="enyaInfoHero">
              <div className="enyaInfoTitle">Enya Media</div>
              <div className="enyaInfoTagline">
                Classic stories. Modern experience.
              </div>
            </div>

            <div className="enyaInfoBody">
              <p className="enyaInfoText">
                Enya Media is a curated streaming space for timeless classics, rare
                clips, and restored moments — presented with a clean, Netflix-like
                experience.
              </p>

              <div className="enyaInfoActions">
                <button
                  className="nx-btn nx-btn--primary"
                  onClick={() => setShowEnyaInfo(false)}
                >
                  Okay
                </button>
                <button
                  className="nx-btn nx-btn--ghost"
                  onClick={() => setShowEnyaInfo(false)}
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
