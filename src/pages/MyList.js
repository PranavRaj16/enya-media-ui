// import React, { useMemo } from "react";
// import { useNavigate } from "react-router-dom";
// import Navbar from "../components/Navbar";
// import VideoThumb from "../components/VideoThumb";
// import { allMoviesFlat } from "../data/movies";

// const MYLIST_KEY = "enya_mylist_ids";

// function getMyListIds() {
//   try {
//     const raw = localStorage.getItem(MYLIST_KEY);
//     const arr = raw ? JSON.parse(raw) : [];
//     return Array.isArray(arr) ? arr : [];
//   } catch {
//     return [];
//   }
// }

// export default function MyList() {
//   const nav = useNavigate();

//   const items = useMemo(() => {
//     const ids = getMyListIds();
//     const map = new Map(allMoviesFlat().map((x) => [x.id, x]));
//     return ids.map((id) => map.get(id)).filter(Boolean);
//   }, []);

//   return (
//     <div className="nx-app">
//       <Navbar />

//       <div className="nx-viewall">
//         <div className="nx-viewall__top">
//           <button className="nx-btn2" onClick={() => nav(-1)}>
//             ← Back
//           </button>
//           <div className="nx-viewall__title">My List</div>
//         </div>

//         {items.length === 0 ? (
//           <div className="nx-viewall__empty">
//             Your list is empty. Add videos using “+ Add to My List”.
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
//                     fallback={m.thumb || `https://picsum.photos/seed/${m.id}/600/360.jpg`}
//                     seekTo={0.1}
//                   />
//                   <div className="nx-gridCard__dur">{m.duration || ""}</div>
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
// import { useNavigate } from "react-router-dom";
// import Navbar from "../components/Navbar";
// import VideoThumb from "../components/VideoThumb";
// import { allMoviesFlat } from "../data/movies";

// const MYLIST_KEY = "enya_mylist_ids";

// function getMyListIdsUnique() {
//   try {
//     const raw = localStorage.getItem(MYLIST_KEY);
//     const arr = raw ? JSON.parse(raw) : [];
//     if (!Array.isArray(arr)) return [];
//     // ✅ unique + keep order
//     const seen = new Set();
//     const unique = [];
//     for (const id of arr) {
//       if (!seen.has(id)) {
//         seen.add(id);
//         unique.push(id);
//       }
//     }
//     return unique;
//   } catch {
//     return [];
//   }
// }

// export default function MyList() {
//   const nav = useNavigate();

//   const items = useMemo(() => {
//     const ids = getMyListIdsUnique();
//     const map = new Map(allMoviesFlat().map((x) => [x.id, x]));
//     return ids.map((id) => map.get(id)).filter(Boolean);
//   }, []);

//   return (
//     <div className="nx-app">
//       <Navbar />

//       <div className="nx-viewall">
//         <div className="nx-viewall__top">
//           <button className="nx-btn2" onClick={() => nav(-1)}>
//             ← Back
//           </button>
//           <div className="nx-viewall__title">My List</div>
//         </div>

//         {items.length === 0 ? (
//           <div className="nx-viewall__empty">
//             Your list is empty. Add videos using “+ Add to My List”.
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
//                     // ✅ fallback must be an IMAGE, never a video
//                     fallback={m.thumb || `https://picsum.photos/seed/${m.id}/600/360.jpg`}
//                     seekTo={0.1}
//                   />
//                   <div className="nx-gridCard__dur">{m.duration || ""}</div>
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
// import { useNavigate } from "react-router-dom";
// import Navbar from "../components/Navbar";
// import VideoThumb from "../components/VideoThumb";
// import { allMoviesFlat } from "../data/movies";
// import { getMyListIds, toggleMyList } from "../utils/myList";

// export default function MyList() {
//   const nav = useNavigate();

//   const items = useMemo(() => {
//     const ids = new Set(getMyListIds());
//     const all = allMoviesFlat();
//     return all.filter((x) => ids.has(String(x.id)));
//   }, []);

//   return (
//     <div className="nx-app">
//       <Navbar />

//       <div className="nx-viewall">
//         <div className="nx-viewall__top">
//           <button className="nx-btn2" onClick={() => nav(-1)}>
//             ← Back
//           </button>
//           <div className="nx-viewall__title">My List</div>
//         </div>

//         {items.length === 0 ? (
//           <div className="nx-viewall__empty">Your list is empty.</div>
//         ) : (
//           <div className="nx-viewall__grid">
//             {items.map((m) => (
//              console.log(m),
//               <div key={m.id} className="nx-gridCard">
//                 <div
//                   className="nx-gridCard__thumb"
//                   onClick={() => nav(`/watch/${m.id}`)}
//                 >
//                   <VideoThumb
//                     id={m.id}
//                     src={m.video}
//                     alt={m.title}
//                     fallback={m.thumb || `https://picsum.photos/seed/${m.id}/600/360.jpg` }
                    
//                     seekTo={0.1}
//                   />
                  
//                   <div className="nx-gridCard__dur">{m.duration}</div>
//                 </div>

//                 <div className="nx-gridCard__meta">
//                   <div className="nx-gridCard__title">{m.title}</div>
//                   <div className="nx-gridCard__sub">
//                     {m.uploadedAt ? `Uploaded: ${m.uploadedAt}` : ""}
//                   </div>

//                   <button
//                     className="nx-btn nx-btn--ghost"
//                     style={{ marginTop: 10 }}
//                     onClick={() => {
//                       toggleMyList(m.id);
//                       window.location.reload(); // simple refresh without changing UI logic
//                     }}
//                   >
//                     Remove from My List
//                   </button>
//                 </div>
//               </div>
//             ))}
//           </div>
//         )}
//       </div>
//     </div>
//   );
// }



import React, { useMemo } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import VideoThumb from "../components/VideoThumb";
import { allMoviesFlat } from "../data/movies";
import { getMyListIds, toggleMyList } from "../utils/myList";

export default function MyList() {
  const nav = useNavigate();

  const items = useMemo(() => {
    const ids = new Set(getMyListIds());
    const all = allMoviesFlat();
    return all.filter((x) => ids.has(String(x.id)));
  }, []);

  return (
    <div className="nx-app">
      <Navbar />

      <div className="nx-viewall">
        <div className="nx-viewall__top">
          <button className="nx-btn2" onClick={() => nav(-1)}>
            ← Back
          </button>
          <div className="nx-viewall__title">My List</div>
        </div>

        {items.length === 0 ? (
          <div className="nx-viewall__empty">Your list is empty.</div>
        ) : (
          <div className="nx-viewall__grid">
            {items.map((m) => {
              // console.log(m); // ✅ safe here if you want logs
              return (
                <div key={m.id} className="nx-gridCard">
                  <div
                    className="nx-gridCard__thumb"
                    onClick={() => nav(`/watch/${m.id}`)}
                  >
                    <VideoThumb
                      id={m.id}
                      src={m.video}
                      alt={m.title}
                      fallback={
                        m.thumb ||
                        `https://picsum.photos/seed/${m.id}/600/360.jpg`
                      }
                      seekTo={0.1}
                    />

                    <div className="nx-gridCard__dur">{m.duration}</div>
                  </div>

                  <div className="nx-gridCard__meta">
                    <div className="nx-gridCard__title">{m.title}</div>
                    <div className="nx-gridCard__sub">
                      {m.uploadedAt ? `Uploaded: ${m.uploadedAt}` : ""}
                    </div>

                    <button
                      className="nx-btn nx-btn--ghost"
                      style={{ marginTop: 10 }}
                      onClick={() => {
                        toggleMyList(m.id);
                        window.location.reload(); // keep your current simple refresh logic
                      }}
                    >
                      Remove from My List
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
