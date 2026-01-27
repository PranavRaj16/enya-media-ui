// import React, { useMemo } from "react";
// import { useNavigate } from "react-router-dom";
// import Navbar from "../components/Navbar";
// import Row from "../components/Row";
// import { movies } from "../data/movies";

// function sortByLatest(list) {
//   return [...list].sort((a, b) => (b.uploadedAt || "").localeCompare(a.uploadedAt || ""));
// }

// export default function Movies() {
//   const nav = useNavigate();
//   const latestFirst = useMemo(() => sortByLatest(movies), []);

//   return (
//     <div className="nx-app">
//       <Navbar />
//       <main className="nx-main" style={{ paddingTop: 80 }}>
//         <Row title="Movies" items={latestFirst} onPick={(m) => nav(`/watch/${m.id}`)} />
//       </main>
//     </div>
//   );
// }




// import { useNavigate } from "react-router-dom";
// import Navbar from "../components/Navbar";
// import VideoThumb from "../components/VideoThumb";
// import { movies } from "../data/movies";

// export default function Movies() {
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
//             <div className="nx-viewall__title">Movies</div>
//             <button className="nx-viewall__all" onClick={() => nav("/movies")}>
//               VIEW ALL
//             </button>
//           </div>
//         </div>

//         {/* Grid */}
//         <div className="nx-viewall__grid">
//           {movies.map((m) => (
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
//                 <div className="nx-gridCard__sub">Uploaded: {m.uploadedAt}</div>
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
// import { movies } from "../data/movies";

// export default function Movies() {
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
//             <div className="nx-viewall__title">Movies</div>
//           </div>

//           {/* ✅ VIEW ALL (same feel) */}
//           <button className="nx-viewallBtn" onClick={() => nav("/view-all/movies")}>
//             VIEW ALL
//           </button>
//         </div>

//         {/* Grid */}
//         <div className="nx-viewall__grid">
//           {movies.map((m) => (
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
//                 <div className="nx-gridCard__sub">Uploaded: {m.uploadedAt}</div>
//               </div>
//             </div>
//           ))}
//         </div>
//       </div>
//     </div>
//   );
// }


import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import VideoThumb from "../components/VideoThumb";
import { movies } from "../data/movies";

export default function Movies() {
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
            <div className="nx-viewall__title">Movies</div>
          </div>

          <button className="nx-viewallBtn" onClick={() => nav("/view-all/movies")}>
            VIEW ALL
          </button>
        </div>

        <div className="nx-viewall__grid">
          {movies.map((m) => {
            const safeFallback =
              m.thumb && String(m.thumb).trim()
                ? m.thumb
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
                  <div className="nx-gridCard__sub">Uploaded: {m.uploadedAt}</div>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
