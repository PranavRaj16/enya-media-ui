// import React from "react";
// import { useNavigate } from "react-router-dom";
// import Navbar from "../components/Navbar";
// import { rereleases } from "../data/movies";

// export default function Rerelease() {
//   const nav = useNavigate();

//   return (
//     <div className="nx-app">
//       <Navbar />

//       <main className="nx-main" style={{ paddingTop: 90 }}>
//         <div className="nx-row">
//           <div className="nx-row__head">
//             <h2 className="nx-row__title">Re-releases</h2>
//           </div>

//           <div
//             style={{
//               display: "grid",
//               gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))",
//               gap: 18,
//               marginTop: 12,
//             }}
//           >
//             {rereleases.map((r) => (
//               <div key={r.id}>
//                 <button
//                   className="nx-card"
//                   style={{ width: "100%", minWidth: "unset" }}
//                   onClick={() => nav(`/watch/${r.id}`)}
//                 >
//                   <img
//                     className="nx-card__img"
//                     src={r.thumb}
//                     alt={r.title}
//                     style={{ height: 360 }}
//                   />
//                   <div className="nx-card__meta">
//                     <div className="nx-card__title">{r.title}</div>
//                     <div className="nx-card__sub">{r.genre}</div>
//                   </div>
//                 </button>

//                 <div style={{ marginTop: 10, opacity: 0.9, lineHeight: 1.6 }}>
//                   <div><b>Movie:</b> {r.title}</div>
//                   <div><b>Hero:</b> {r.hero}</div>
//                   <div><b>Heroine:</b> {r.heroine}</div>
//                   <div><b>Director:</b> {r.director}</div>
//                   <div><b>Original Release:</b> {r.originalReleaseDate}</div>
//                   <div><b>Re-release:</b> {r.rereleaseDate}</div>
//                   <div><b>Genre:</b> {r.genre}</div>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>
//       </main>
//     </div>
//   );
// }



// import { useNavigate } from "react-router-dom";
// import Navbar from "../components/Navbar";
// import VideoThumb from "../components/VideoThumb";
// import { rereleases } from "../data/movies";

// export default function ReReleases() {
//   const nav = useNavigate();

//   return (
//     <div className="nx-app">
//       <Navbar />

//       <div className="nx-viewall">
//         {/* Header */}
//         <div className="nx-viewall__top">
//           <button className="nx-btn2" onClick={() => nav(-1)}>
//             ← Back
//           </button>

//           <div className="nx-viewall__head">
//             <div className="nx-viewall__title">Re-releases</div>
//             <button className="nx-viewall__all" onClick={() => nav("/re-releases")}>
//               VIEW ALL
//             </button>
//           </div>
//         </div>

//         {/* Grid */}
//         <div className="nx-viewall__grid">
//           {rereleases.map((m) => (
//             <div
//               key={m.id}
//               className="nx-gridCard"
//               onClick={() => nav(`/watch/${m.id}`)}
//             >
//               <div className="nx-gridCard__thumb">
//                 <VideoThumb
//                   src={m.video}
//                   alt={m.title}
//                   fallback={m.thumb}
//                   seekTo={0.1}
//                 />
//                 <div className="nx-gridCard__dur">{m.duration}</div>
//               </div>

//               <div className="nx-gridCard__meta">
//                 <div className="nx-gridCard__title">{m.title}</div>

//                 {/* Metadata */}
//                 <div className="nx-rmeta">
//                   <div className="nx-rmeta__line">
//                     <b>Hero:</b> {m.hero}
//                   </div>
//                   <div className="nx-rmeta__line">
//                     <b>Heroine:</b> {m.heroine}
//                   </div>
//                   <div className="nx-rmeta__line">
//                     <b>Director:</b> {m.director}
//                   </div>
//                   <div className="nx-rmeta__line">
//                     <b>Original:</b> {m.originalReleaseDate}
//                   </div>
//                   <div className="nx-rmeta__line">
//                     <b>Re-release:</b> {m.rereleaseDate}
//                   </div>
//                   <div className="nx-rmeta__line">
//                     <b>Genre:</b> {m.genre}
//                   </div>
//                 </div>
//               </div>
//             </div>
//           ))}
//         </div>
//       </div>
//     </div>
//   );
// }


// import { useNavigate } from "react-router-dom";
// import Navbar from "../components/Navbar";
// import VideoThumb from "../components/VideoThumb";
// import { rereleases } from "../data/movies";

// export default function ReReleases() {
//   const nav = useNavigate();

//   return (
//     <div className="nx-app">
//       <Navbar />

//       <div className="nx-viewall">
//         {/* Header */}
//         <div className="nx-viewall__top" style={{ justifyContent: "space-between" }}>
//           <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
//             <button className="nx-btn2" onClick={() => nav(-1)}>
//               ← Back
//             </button>
//             <div className="nx-viewall__title">Re-releases</div>
//           </div>

//           {/* ✅ VIEW ALL (same feel) */}
//           <button
//             className="nx-viewallBtn"
//             onClick={() => nav("/view-all/re-releases")}
//           >
//             VIEW ALL
//           </button>
//         </div>

//         {/* Grid */}
//         <div className="nx-viewall__grid">
//           {rereleases.map((m) => (
//             <div
//               key={m.id}
//               className="nx-gridCard"
//               onClick={() => nav(`/watch/${m.id}`)}
//             >
//               <div className="nx-gridCard__thumb">
//                 <VideoThumb
//                   src={m.video}
//                   alt={m.title}
//                   fallback={m.thumb}
//                   seekTo={0.1}
//                 />
//                 <div className="nx-gridCard__dur">{m.duration}</div>
//               </div>

//               <div className="nx-gridCard__meta">
//                 <div className="nx-gridCard__title">{m.title}</div>

//                 {/* Metadata */}
//                 <div className="nx-rmeta">
//                   <div className="nx-rmeta__line">
//                     <b>Hero:</b> {m.Hero}
//                   </div>
//                   <div className="nx-rmeta__line">
//                     <b>Heroine:</b> {m.Heroine}
//                   </div>
//                   <div className="nx-rmeta__line">
//                     <b>Director:</b> {m.director}
//                   </div>
//                   <div className="nx-rmeta__line">
//                     <b>Original:</b> {m.originalReleaseDate}
//                   </div>
//                   <div className="nx-rmeta__line">
//                     <b>Re-release:</b> {m.rereleaseDate}
//                   </div>
//                   <div className="nx-rmeta__line">
//                     <b>Genre:</b> {m.genre}
//                   </div>
//                 </div>
//               </div>
//             </div>
//           ))}
//         </div>
//       </div>
//     </div>
//   );
// }



// import { useNavigate } from "react-router-dom";
// import Navbar from "../components/Navbar";
// import VideoThumb from "../components/VideoThumb";
// import { rereleases } from "../data/movies";

// export default function ReReleases() {
//   const nav = useNavigate();

//   return (
//     <div className="nx-app">
//       <Navbar />

//       <div className="nx-viewall">
//         {/* Header */}
//         <div className="nx-viewall__top" style={{ justifyContent: "space-between" }}>
//           <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
//             <button className="nx-btn2" onClick={() => nav(-1)}>
//               ← Back
//             </button>
//             <div className="nx-viewall__title">Re-releases</div>
//           </div>

//           {/* ✅ VIEW ALL (same feel) */}
//           <button
//             className="nx-viewallBtn"
//             onClick={() => nav("/view-all/re-releases")}
//           >
//             VIEW ALL
//           </button>
//         </div>

//         {/* Grid */}
//         <div className="nx-viewall__grid">
//           {rereleases.map((m) => {
//             // ✅ FIX: always provide a valid fallback poster
//             const safeFallback =
//               m.thumb && String(m.thumb).trim()
//                 ? m.thumb
//                 : `https://picsum.photos/seed/rerelease-${m.id}/600/360.jpg`;

//             return (
//               <div
//                 key={m.id}
//                 className="nx-gridCard"
//                 onClick={() => nav(`/watch/${m.id}`)}
//               >
//                 <div className="nx-gridCard__thumb">
//                   <VideoThumb
//   src={m.video}
//   fallback={m.thumb}
//   onPlay={() => nav(`/watch/${m.id}`)}
//   onRestart={() => nav(`/watch/${m.id}?t=0`)}
//   onAdd={() => addToWatchlist(m)}
// />

//                   <div className="nx-gridCard__dur">{m.duration}</div>
//                 </div>

//                 <div className="nx-gridCard__meta">
//                   <div className="nx-gridCard__title">{m.title}</div>

//                   {/* Metadata */}
//                   <div className="nx-rmeta">
//                     <div className="nx-rmeta__line">
//                       <b>Actor:</b> {m.actor || m.Hero || m.hero || "-"}
//                     </div>
//                     <div className="nx-rmeta__line">
//                       <b>Actress:</b> {m.actress || m.Heroine || m.heroine || "-"}
//                     </div>
//                     <div className="nx-rmeta__line">
//                       <b>Director:</b> {m.director || "-"}
//                     </div>
//                     <div className="nx-rmeta__line">
//                       <b>Original:</b> {m.originalReleaseDate || "-"}
//                     </div>
//                     <div className="nx-rmeta__line">
//                       <b>Re-release:</b> {m.rereleaseDate || "-"}
//                     </div>
//                     <div className="nx-rmeta__line">
//                       <b>Genre:</b> {m.genre || "-"}
//                     </div>
//                   </div>
//                 </div>
//               </div>
//             );
//           })}
//         </div>
//       </div>
//     </div>
//   );
// }


import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import VideoThumb from "../components/VideoThumb";
import { rereleases } from "../data/movies";

export default function ReReleases() {
  const nav = useNavigate();

  return (
    <div className="nx-app">
      <Navbar />

      <div className="nx-viewall">
        <div className="nx-viewall__top" style={{ justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <button className="nx-btn2" onClick={() => nav(-1)}>
              ← Back
            </button>
            <div className="nx-viewall__title">Re-releases</div>
          </div>

          <button className="nx-viewallBtn" onClick={() => nav("/view-all/re-releases")}>
            VIEW ALL
          </button>
        </div>

        <div className="nx-viewall__grid">
          {rereleases.map((m) => {
            const safeFallback =
              m.thumb && String(m.thumb).trim()
                ? m.thumb
                : `https://picsum.photos/seed/rerelease-${m.id}/600/360.jpg`;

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

                  <div className="nx-rmeta">
                    <div className="nx-rmeta__line">
                      <b>Actor:</b> {m.actor || m.Hero || m.hero || "-"}
                    </div>
                    <div className="nx-rmeta__line">
                      <b>Actress:</b> {m.actress || m.Heroine || m.heroine || "-"}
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
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
