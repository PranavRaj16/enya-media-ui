// import React, { useMemo } from "react";
// import { useNavigate } from "react-router-dom";
// import Navbar from "../components/Navbar";
// import Row from "../components/Row";
// import { shortFilms } from "../data/movies";

// function sortByLatest(list) {
//   return [...list].sort((a, b) => (b.uploadedAt || "").localeCompare(a.uploadedAt || ""));
// }

// export default function ShortFilms() {
//   const nav = useNavigate();
//   const latestFirst = useMemo(() => sortByLatest(shortFilms), []);

//   return (
//     <div className="nx-app">
//       <Navbar />
//       <main className="nx-main" style={{ paddingTop: 80 }}>
//         <Row
//           title="Short Films"
//           items={latestFirst}
//           onPick={(m) => nav(`/watch/${m.id}`)}
//         />
//       </main>
//     </div>
//   );
// }





// import { useMemo, useState } from "react";


// import { useNavigate } from "react-router-dom";
// import Navbar from "../components/Navbar";
// import VideoThumb from "../components/VideoThumb";
// import { shortFilms } from "../data/movies";

// export default function ShortFilms() {
//   const nav = useNavigate();
//   const [query, setQuery] = useState("");

//   const filtered = useMemo(() => {
//     if (!query.trim()) return shortFilms;
//     const q = query.toLowerCase();
//     return shortFilms.filter((m) =>
//       `${m.title} ${m.duration} ${m.uploadedAt || ""}`.toLowerCase().includes(q)
//     );
//   }, [query]);

//   return (
//     <div className="nx-app">
//       <Navbar query={query} setQuery={setQuery} />

//       <div className="nx-page">
//         <div className="nx-page__top">
//           <div className="nx-page__left">
//             <button className="nx-btn2" onClick={() => nav(-1)}>
//               ← Back
//             </button>
//             <div className="nx-page__title">Short Films</div>
//           </div>

//           <button className="nx-viewallBtn" onClick={() => nav("/view-all/short-films")}>
//             VIEW ALL
//           </button>
//         </div>

//         <div className="nx-viewall__grid">
//           {filtered.map((m) => (
//             <button
//               key={m.id}
//               className="nx-gridCard"
//               onClick={() => nav(`/watch/${m.id}`)}
//             >
//               <div className="nx-gridCard__thumb">
//                 <VideoThumb
//                   id={m.id}
//                   src={m.video}
//                   alt={m.title}
//                   fallback={m.thumb || `https://picsum.photos/seed/${m.id}/600/360.jpg`}
//                   seekTo={0.1}
//                 />
//                 <div className="nx-gridCard__dur">{m.duration}</div>
//               </div>

//               <div className="nx-gridCard__meta">
//                 <div className="nx-gridCard__title">{m.title}</div>
//                 <div className="nx-gridCard__sub">{m.uploadedAt || ""}</div>
//               </div>
//             </button>
//           ))}
//         </div>

//         {filtered.length === 0 && (
//           <div className="nx-viewall__empty">No results found.</div>
//         )}
//       </div>
//     </div>
//   );
// }


// import React, { useMemo, useState } from "react";
// import { useNavigate } from "react-router-dom";
// import Navbar from "../components/Navbar";
// import VideoThumb from "../components/VideoThumb";
// import { shortFilms } from "../data/movies";

// export default function ShortFilms() {
//   const nav = useNavigate();
//   const [query, setQuery] = useState("");

//   const filtered = useMemo(() => {
//     const q = query.trim().toLowerCase();
//     if (!q) return shortFilms;

//     return shortFilms.filter((m) =>
//       `${m.title} ${m.duration} ${m.uploadedAt || ""}`.toLowerCase().includes(q)
//     );
//   }, [query]);

//   return (
//     <div className="nx-app">
//       <Navbar query={query} setQuery={setQuery} />

//       <div className="nx-page">
//         <div className="nx-page__top">
//           <div className="nx-page__left">
//             <button className="nx-btn2" onClick={() => nav(-1)}>
//               ← Back
//             </button>
//             <div className="nx-page__title">Short Films</div>
//           </div>

//           <button
//             className="nx-viewallBtn"
//             onClick={() => nav("/view-all/short-films")}
//           >
//             VIEW ALL
//           </button>
//         </div>

//         <div className="nx-viewall__grid">
//           {filtered.map((m) => (
//             <button
//               key={m.id}
//               type="button"
//               className="nx-gridCard"
//               onClick={() => nav(`/watch/${m.id}`)}
//             >
//               <div className="nx-gridCard__thumb">
//                 <VideoThumb
//                   id={m.id}
//                   src={m.video}
//                   alt={m.title}
//                   fallback={
//                     m.thumb || `https://picsum.photos/seed/${m.id}/600/360.jpg`
//                   }
//                   seekTo={0.1}
//                 />
//                 <div className="nx-gridCard__dur">{m.duration}</div>
//               </div>

//               <div className="nx-gridCard__meta">
//                 <div className="nx-gridCard__title">{m.title}</div>
//                 <div className="nx-gridCard__sub">{m.uploadedAt || ""}</div>
//               </div>
//             </button>
//           ))}
//         </div>

//         {filtered.length === 0 && (
//           <div className="nx-viewall__empty">No results found.</div>
//         )}
//       </div>
//     </div>
//   );
// }



import React, { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import VideoThumb from "../components/VideoThumb";
import { shortFilms } from "../data/movies";

export default function ShortFilms() {
  const nav = useNavigate();
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return shortFilms;

    return shortFilms.filter((m) =>
      `${m.title} ${m.duration} ${m.uploadedAt || ""}`.toLowerCase().includes(q)
    );
  }, [query]);

  return (
    <div className="nx-app">
      <Navbar query={query} setQuery={setQuery} />

      <div className="nx-page">
        <div className="nx-page__top">
          <div className="nx-page__left">
            <button className="nx-btn2" onClick={() => nav(-1)}>
              ← Back
            </button>
            <div className="nx-page__title">Short Films</div>
          </div>

          <button
            className="nx-viewallBtn"
            onClick={() => nav("/view-all/short-films")}
          >
            VIEW ALL
          </button>
        </div>

        <div className="nx-viewall__grid">
          {filtered.map((m) => (
            <button
              key={m.id}
              type="button"
              className="nx-gridCard"
              onClick={() => nav(`/watch/${m.id}`)}
            >
              <div className="nx-gridCard__thumb">
                <VideoThumb
                  id={m.id}
                  src={m.video}
                  alt={m.title}
                  fallback={
                    m.thumb || `https://picsum.photos/seed/${m.id}/600/360.jpg`
                  }
                  seekTo={0.1}
                />
                <div className="nx-gridCard__dur">{m.duration}</div>
              </div>

              <div className="nx-gridCard__meta">
                <div className="nx-gridCard__title">{m.title}</div>
                <div className="nx-gridCard__sub">{m.uploadedAt || ""}</div>
              </div>
            </button>
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="nx-viewall__empty">No results found.</div>
        )}
      </div>
    </div>
  );
}
