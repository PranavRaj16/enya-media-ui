// import React, { useMemo } from "react";
// import { useNavigate } from "react-router-dom";

// function slugify(title) {
//   return (title || "")
//     .toLowerCase()
//     .replace(/&/g, "and")
//     .replace(/[^a-z0-9]+/g, "-")
//     .replace(/(^-|-$)/g, "");
// }

// export default function Row({ title, items = [] }) {
//   const nav = useNavigate();

//   const sectionKey = useMemo(() => slugify(title), [title]);

//   return (
//     <section className="nx-row">
//       <div className="nx-row__head">
//         <h2 className="nx-row__title">{title}</h2>

//         <button
//           className="nx-row__all"
//           onClick={() => nav(`/view-all/${sectionKey}`)}
//           type="button"
//         >
//           VIEW ALL
//         </button>
//       </div>

//       <div className="nx-row__rail">
//         {items.map((m) => (
//           <button
//             key={m.id}
//             className="nx-card"
//             onClick={() => nav(`/watch/${m.id}`)}
//             type="button"
//           >
//             <img
//               className="nx-card__img"
//               src={m.thumb || "https://picsum.photos/seed/" + m.id + "/600/360"}
//               alt={m.title}
//             />
//             <div className="nx-card__meta">
//               <div className="nx-card__title">{m.title}</div>
//               <div className="nx-card__sub">{m.uploadedAt || ""}</div>
//             </div>
//             <div className="nx-card__dur">{m.duration}</div>
//           </button>
//         ))}
//       </div>
//     </section>
//   );
// }


// import React, { useMemo } from "react";
// import { useNavigate } from "react-router-dom";
// import VideoThumb from "./VideoThumb";

// function slugify(title) {
//   return (title || "")
//     .toLowerCase()
//     .replace(/&/g, "and")
//     .replace(/[^a-z0-9]+/g, "-")
//     .replace(/(^-|-$)/g, "");
// }

// export default function Row({ title, items = [] }) {
//   const nav = useNavigate();
//   const sectionKey = useMemo(() => slugify(title), [title]);

//   return (
//     <section className="nx-row">
//       <div className="nx-row__head">
//         <h2 className="nx-row__title">{title}</h2>

//         <button
//           className="nx-row__all"
//           onClick={() => nav(`/view-all/${sectionKey}`)}
//           type="button"
//         >
//           VIEW ALL
//         </button>
//       </div>

//       <div className="nx-row__rail">
//         {items.map((m) => (
//           <button
//             key={m.id}
//             className="nx-card"
//             onClick={() => nav(`/watch/${m.id}`)}
//             type="button"
//           >
//             <VideoThumb
//               src={m.video}
//               alt={m.title}
//               className="nx-card__img"
//               fallback={m.thumb || `https://picsum.photos/seed/${m.id}/600/360`}
//               seekTo={0.1}
//             />

//             <div className="nx-card__meta">
//               <div className="nx-card__title">{m.title}</div>
//               <div className="nx-card__sub">{m.uploadedAt || ""}</div>
//             </div>

//             <div className="nx-card__dur">{m.duration}</div>
//           </button>
//         ))}
//       </div>
//     </section>
//   );
// }



// src/components/Row.js
// import { useNavigate } from "react-router-dom";
// import MediaCard from "./MediaCard";

// function normalizeKey(k) {
//   return (k || "").toLowerCase().replace(/\s+/g, "-");
// }

// export default function Row({ title, items }) {
//   const nav = useNavigate();
//   const sectionKey = normalizeKey(title);

//   if (!items || items.length === 0) return null;

//   return (
//     <section className="nx-row">
//       <div className="nx-row__head">
//         <h3 className="nx-row__title">{title}</h3>

//         {/* ✅ View All */}
//         <button
//           className="nx-row__all nx-linkLike"
//           onClick={() => nav(`/view-all/${sectionKey}`)}
//         >
//           View All
//         </button>
//       </div>

//       <div className="nx-row__rail">
//         {items.map((m) => (
//           <MediaCard
//             key={m.id}
//             item={m}
//             onOpen={() => nav(`/watch/${m.id}`)}
//             showUploaded={true}
//             enableHoverPreview={true}
//             enableMyList={true}
//             showProgress={false}
//           />
//         ))}
//       </div>
//     </section>
//   );
// }


// src/components/Row.js




// import { useMemo, useState } from "react";
// import { useNavigate } from "react-router-dom";
// import VideoThumb from "./VideoThumb";
// import { clearProgress, getProgress } from "../utils/progress";

// export default function Row({ title, items = [] }) {
//   const nav = useNavigate();
//   const [hoverId, setHoverId] = useState(null);

//   const sectionKey = useMemo(
//     () => (title || "").toLowerCase().replace(/\s+/g, "-"),
//     [title]
//   );

//   const openViewAll = () => nav(`/view-all/${sectionKey}`);
//   const openWatch = (id) => nav(`/watch/${id}`);

//   return (
//     <section className="nx-row">
//       <div className="nx-row__head">
//         <h2 className="nx-row__title">{title}</h2>
//         <button className="nx-row__all" onClick={openViewAll}>
//           View All
//         </button>
//       </div>

//       <div className="nx-row__rail">
//         {items.map((m) => {
//           const prog = getProgress(m.id);
//           const pct =
//             prog && prog.d > 0 ? Math.max(0, Math.min(100, (prog.t / prog.d) * 100)) : 0;
//           const hasResume = pct > 2 && pct < 98;

//           return (
//             <div
//               key={m.id}
//               className="nx-card"
//               onClick={() => openWatch(m.id)}
//               onMouseEnter={() => setHoverId(m.id)}
//               onMouseLeave={() => setHoverId(null)}
//             >
//               <VideoThumb
//                 className="nx-card__img"
//                 src={m.video}
//                 alt={m.title}
//                 fallback={m.thumb || `https://picsum.photos/seed/${m.id}/600/360`}
//                 seekTo={0.1}
//               />

//               {/* progress bar on ALL cards */}
//               {pct > 1 && (
//                 <div className="nx-prog">
//                   <div className="nx-prog__in" style={{ width: `${pct}%` }} />
//                 </div>
//               )}

//               {/* hover overlay */}
//               {hoverId === m.id && (
//                 <div className="nx-hover">
//                   <button
//                     className="nx-hbtn"
//                     onClick={(e) => {
//                       e.stopPropagation();
//                       openWatch(m.id);
//                     }}
//                   >
//                     ▶ Play
//                   </button>

//                   {hasResume && (
//                     <button
//                       className="nx-hbtn nx-hbtn--ghost"
//                       onClick={(e) => {
//                         e.stopPropagation();
//                         // just open watch (player resumes via saved progress)
//                         openWatch(m.id);
//                       }}
//                     >
//                       ⏵ Resume
//                     </button>
//                   )}

//                   <button
//                     className="nx-hbtn nx-hbtn--ghost"
//                     onClick={(e) => {
//                       e.stopPropagation();
//                       clearProgress(m.id);
//                       openWatch(m.id);
//                     }}
//                   >
//                     ↺ Restart
//                   </button>
//                 </div>
//               )}

//               <div className="nx-card__meta">
//                 <div className="nx-card__title">{m.title}</div>
//                 <div className="nx-card__sub">
//                   {m.uploadedAt ? `Uploaded: ${m.uploadedAt}` : m.duration || ""}
//                 </div>
//               </div>

//               {m.duration ? <div className="nx-card__dur">{m.duration}</div> : null}
//             </div>
//           );
//         })}
//       </div>
//     </section>
//   );
// }




// import { useNavigate } from "react-router-dom";
// import VideoThumb from "./VideoThumb";

// export default function Row({ title, items = [] }) {
//   const nav = useNavigate();

//   // ✅ REMOVE "Collection:" PREFIX CLEANLY
//   const cleanTitle = title.replace(/^collection:\s*/i, "");

//   return (
//     <section className="nx-row">
//       {/* Header */}
//       <div className="nx-row__head">
//         <h3 className="nx-row__title">{cleanTitle}</h3>

//         {/* VIEW ALL */}
//         <button
//           className="nx-row__all"
//           onClick={() => nav(`/view/${cleanTitle.toLowerCase().replace(/\s+/g, "-")}`)}
//         >
//           VIEW ALL
//         </button>
//       </div>

//       {/* Rail */}
//       <div className="nx-row__rail">
//         {items.map((m) => (
//           <div
//             key={m.id}
//             className="nx-card"
//             onClick={() => nav(`/watch/${m.id}`)}
//           >
//             <VideoThumb
//               className="nx-card__img"
//               src={m.video}
//               alt={m.title}
//               fallback={m.thumb}
//               seekTo={0.1}
//             />

//             <div className="nx-card__meta">
//               <div className="nx-card__title">{m.title}</div>
//               <div className="nx-card__sub">
//                 {m.uploadedAt || m.duration || ""}
//               </div>
//             </div>

//             {m.duration && (
//               <div className="nx-card__dur">{m.duration}</div>
//             )}
//           </div>
//         ))}
//       </div>
//     </section>
//   );
// }



// import React from "react";
// import { useNavigate } from "react-router-dom";
// import VideoThumb from "./VideoThumb";

// function toKey(title) {
//   return (title || "")
//     .toLowerCase()
//     .trim()
//     .replace(/&/g, "and")
//     .replace(/[^\w\s-]/g, "")
//     .replace(/\s+/g, "-");
// }

// export default function Row({ title, items = [] }) {
//   const nav = useNavigate();
//   const sectionKey = toKey(title);

//   const onViewAll = () => {
//     nav(`/view-all/${sectionKey}`);
//   };

//   return (
//     <section className="nx-row">
//       <div className="nx-row__head">
//         <h3 className="nx-row__title">{title}</h3>

//         {/* ✅ View All */}
//         <button type="button" className="nx-row__all" onClick={onViewAll}>
//           VIEW ALL
//         </button>
//       </div>

//       <div className="nx-row__rail">
//         {items.map((m) => (
//           <div
//             key={m.id}
//             className="nx-card"
//             onClick={() => nav(`/watch/${m.id}`)}
//             role="button"
//             tabIndex={0}
//             onKeyDown={(e) => {
//               if (e.key === "Enter") nav(`/watch/${m.id}`);
//             }}
//           >
//             <VideoThumb
//               className="nx-card__img"
//               src={m.video}
//               alt={m.title}
//               fallback={m.thumb || `https://picsum.photos/seed/${m.id}/600/360`}
//               seekTo={0.1}
//             />

//             <div className="nx-card__meta">
//               <div className="nx-card__title">{m.title}</div>
//               <div className="nx-card__sub">
//                 {m.uploadedAt ? `Uploaded: ${m.uploadedAt}` : ""}
//               </div>
//             </div>

//             <div className="nx-card__dur">{m.duration}</div>
//           </div>
//         ))}
//       </div>
//     </section>
//   );
// }



import React from "react";
import { useNavigate } from "react-router-dom";
import VideoThumb from "./VideoThumb";

function toKey(title) {
  return (title || "")
    .toLowerCase()
    .trim()
    .replace(/&/g, "and")
    .replace(/[^\w\s-]/g, "")
    .replace(/\s+/g, "-");
}

export default function Row({ title, items = [] }) {
  const nav = useNavigate();
  const sectionKey = toKey(title);

  const onViewAll = () => {
    nav(`/view-all/${sectionKey}`);
  };

  return (
    <section className="nx-row">
      <div className="nx-row__head">
        <h3 className="nx-row__title">{title}</h3>

        {/* ✅ View All */}
        <button type="button" className="nx-row__all" onClick={onViewAll}>
          VIEW ALL
        </button>
      </div>

      <div className="nx-row__rail">
        {items.map((m) => (
          <div
            key={m.id}
            className="nx-card"
            onClick={() => nav(`/watch/${m.id}`)}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === "Enter") nav(`/watch/${m.id}`);
            }}
          >
            <VideoThumb
              id={m.id}
              className="nx-card__img"
              src={m.video}
              alt={m.title}
              fallback={m.thumb || `https://picsum.photos/seed/${m.id}/600/360.jpg`}
              seekTo={0.1}
            />

            <div className="nx-card__meta">
              <div className="nx-card__title">{m.title}</div>
              <div className="nx-card__sub">
                {m.uploadedAt ? `Uploaded: ${m.uploadedAt}` : ""}
              </div>
            </div>

            <div className="nx-card__dur">{m.duration}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
