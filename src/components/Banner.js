// import React from "react";

// export default function Banner({ hero, onPlay, onMoreInfo }) {
//   return (
//     <header className="nx-hero">
//       <div
//         className="nx-hero__bg"
//         style={{ backgroundImage: `url(${hero?.thumb})` }}
//       />
//       <div className="nx-hero__shade" />

//       <div className="nx-hero__content">
//         <div className="nx-hero__title">Enya Media</div>
//         <div className="nx-hero__desc">Classic stories. Modern experience.</div>

//         <div className="nx-hero__actions">
//           <button
//             className="nx-btn nx-btn--primary"
//             onClick={onPlay}
//             disabled={!hero}
//           >
//             ▶ Play
//           </button>

//           <button
//             className="nx-btn nx-btn--muted"
//             onClick={onMoreInfo}
//             disabled={!hero}
//           >
//             More Info
//           </button>
//         </div>
//       </div>

//       <div className="nx-hero__fade" />
//     </header>
//   );
// }







// 



// import React from "react";

// export default function Banner({ title, desc, bgImage, onPlay, onMoreInfo }) {
//   const bg =
//     bgImage && bgImage.trim()
//       ? bgImage
//       : "https://images.unsplash.com/photo-1524985069026-dd778a71c7b4?auto=format&fit=crop&w=1600&q=80";

//   return (
//     <header className="nx-hero">
//       <div className="nx-hero__bg" style={{ backgroundImage: `url(${bg})` }} />
//       <div className="nx-hero__shade" />

//       <div className="nx-hero__content">
//         <div className="nx-hero__title">{title || "Enya Media"}</div>
//         <div className="nx-hero__desc">{desc || "Classic stories. Modern experience."}</div>

//         <div className="nx-hero__actions">
//           <button className="nx-btn nx-btn--primary" onClick={onPlay}>
//             ▶ Play
//           </button>
//           <button className="nx-btn nx-btn--muted" onClick={onMoreInfo}>
//             More Info
//           </button>
//         </div>
//       </div>

//       <div className="nx-hero__fade" />
//     </header>
//   );
// }



// import React, { useEffect, useRef, useState } from "react";

// export default function Banner({
//   title = "Enya Media",
//   desc = "Classic stories. Modern experience.",
//   bgImage = "",
//   bgVideo = "", // ✅ new (optional)
//   onPlay,
//   onMoreInfo,
// }) {
//   const videoRef = useRef(null);
//   const [videoOk, setVideoOk] = useState(false);

//   const fallbackImg =
//     bgImage && bgImage.trim()
//       ? bgImage
//       : "https://images.unsplash.com/photo-1524985069026-dd778a71c7b4?auto=format&fit=crop&w=1600&q=80";

//   useEffect(() => {
//     setVideoOk(false);
//   }, [bgVideo]);

//   return (
//     <header className="nx-hero">
//       {/* ✅ Background image (always present) */}
//       <div className="nx-hero__bg" style={{ backgroundImage: `url(${fallbackImg})` }} />

//       {/* ✅ Autoplay background video (Netflix style) */}
//       {bgVideo ? (
//         <video
//           ref={videoRef}
//           className={`nx-hero__video ${videoOk ? "is-on" : ""}`}
//           src={bgVideo}
//           autoPlay
//           muted
//           loop
//           playsInline
//           preload="metadata"
//           onCanPlay={() => setVideoOk(true)}
//           onError={() => setVideoOk(false)}
//         />
//       ) : null}

//       {/* Shade + content */}
//       <div className="nx-hero__shade" />

//       <div className="nx-hero__content">
//         <div className="nx-hero__title">{title}</div>
//         <div className="nx-hero__desc">{desc}</div>

//         <div className="nx-hero__actions">
//           <button className="nx-btn nx-btn--primary" onClick={onPlay}>
//             ▶ Play
//           </button>
//           <button className="nx-btn nx-btn--muted" onClick={onMoreInfo}>
//             More Info
//           </button>
//         </div>
//       </div>

//       <div className="nx-hero__fade" />
//     </header>
//   );
// }




// import React, { useEffect, useRef, useState } from "react";

// export default function Banner({
//   title = "Enya Media",
//   desc = "",
//   bgImage = "",
//   bgVideo = "",
//   onPlay,
//   onMoreInfo,
// }) {
//   const vidRef = useRef(null);
//   const [videoReady, setVideoReady] = useState(false);

//   // Try to play whenever bgVideo changes (autoplay policies require muted)
//   useEffect(() => {
//     const v = vidRef.current;
//     if (!v) return;

//     setVideoReady(false);

//     // Reset & load
//     try {
//       v.pause();
//       v.currentTime = 0;
//       v.load();

//       const p = v.play();
//       if (p && typeof p.catch === "function") {
//         p.catch(() => {
//           // Autoplay can be blocked if not muted (we set muted=true),
//           // but some browsers still require a user gesture.
//         });
//       }
//     } catch (e) {}
//   }, [bgVideo]);

//   return (
//     <header className="nx-hero">
//       {/* Background VIDEO (preferred) */}
//       {bgVideo ? (
//         <video
//           ref={vidRef}
//           className="nx-hero__video"
//           src={bgVideo}
//           autoPlay
//           muted
//           loop
//           playsInline
//           preload="auto"
//           onCanPlay={() => setVideoReady(true)}
//         />
//       ) : null}

//       {/* Fallback BG image (if video missing / not ready) */}
//       <div
//         className="nx-hero__bg"
//         style={{
//           backgroundImage: bgImage ? `url(${bgImage})` : "none",
//           opacity: bgVideo ? (videoReady ? 0 : 1) : 1,
//         }}
//       />

//       {/* Shades */}
//       <div className="nx-hero__shade" />
//       <div className="nx-hero__fade" />

//       {/* Content */}
//       <div className="nx-hero__content">
//         <div className="nx-hero__title">{title}</div>
//         {desc ? <div className="nx-hero__desc">{desc}</div> : null}

//         <div className="nx-hero__actions">
//           <button className="nx-btn nx-btn--primary" onClick={onPlay}>
//             ▶ Play
//           </button>
//           <button className="nx-btn nx-btn--muted" onClick={onMoreInfo}>
//             More Info
//           </button>
//         </div>
//       </div>
//     </header>
//   );
// }



// import React, { useEffect, useRef, useState } from "react";

// export default function Banner({
//   title = "Enya Media",
//   desc = "",
//   bgImage = "",
//   bgVideo = "",
//   onPlay,
//   onMoreInfo,
// }) {
//   const vidRef = useRef(null);
//   const [videoReady, setVideoReady] = useState(false);

//   // Try to play whenever bgVideo changes (autoplay policies require muted)
//   useEffect(() => {
//     const v = vidRef.current;
//     if (!v) return;

//     setVideoReady(false);

//     // Reset & load
//     try {
//       v.pause();
//       v.currentTime = 0;
//       v.load();

//       const p = v.play();
//       if (p && typeof p.catch === "function") {
//         p.catch(() => {
//           // Autoplay can be blocked if not muted (we set muted=true),
//           // but some browsers still require a user gesture.
//         });
//       }
//     } catch (e) {}
//   }, [bgVideo]);

//   return (
//     <header className="nx-hero">
//       {/* Background VIDEO (preferred) */}
//       {bgVideo ? (
//         <video
//           ref={vidRef}
//           className="nx-hero__video"
//           src={bgVideo}
//           autoPlay
//           muted
//           loop
//           playsInline
//           preload="auto"
//           onCanPlay={() => setVideoReady(true)}
//         />
//       ) : null}

//       {/* Fallback BG image (if video missing / not ready) */}
//       <div
//         className="nx-hero__bg"
//         style={{
//           backgroundImage: bgImage ? `url(${bgImage})` : "none",
//           opacity: bgVideo ? (videoReady ? 0 : 1) : 1,
//         }}
//       />

//       {/* Shades */}
//       <div className="nx-hero__shade" />
//       <div className="nx-hero__fade" />

//       {/* Content */}
//       <div className="nx-hero__content">
//         <div className="nx-hero__title">{title}</div>
//         {desc ? <div className="nx-hero__desc">{desc}</div> : null}

//         <div className="nx-hero__actions">
//           <button className="nx-btn nx-btn--primary" onClick={onPlay}>
//             ▶ Play
//           </button>
//           <button className="nx-btn nx-btn--muted" onClick={onMoreInfo}>
//             More Info
//           </button>
//         </div>
//       </div>
//     </header>
//   );
// }



// import React, { useEffect, useRef, useState } from "react";

// export default function Banner({
//   title = "Enya Media",
//   desc = "",
//   bgVideo = "",
//   bgImage = "",
//   onPlay,
//   onMoreInfo,
// }) {
//   const vidRef = useRef(null);
//   const [err, setErr] = useState("");

//   useEffect(() => {
//     const v = vidRef.current;
//     if (!v) return;
//     setErr("");

//     // Reload video every time bgVideo changes
//     try {
//       v.pause();
//       v.currentTime = 0;
//       v.load();

//       const p = v.play();
//       if (p?.catch) p.catch(() => {});
//     } catch (e) {}
//   }, [bgVideo]);

//   return (
//     <header className="nx-hero">
//       {/* VIDEO LAYER */}
//       {bgVideo ? (
//         <video
//           key={bgVideo}
//           ref={vidRef}
//           className="nx-hero__video"
//           src={bgVideo}
//           autoPlay
//           muted
//           loop
//           playsInline
//           preload="auto"
//           onError={() => setErr("Video failed to load (check Console + Network).")}
//         />
//       ) : null}

//       {/* FALLBACK IMAGE (if video missing) */}
//       <div
//         className="nx-hero__bg"
//         style={{
//           backgroundImage: bgImage ? `url(${bgImage})` : "none",
//           opacity: bgVideo ? 0 : 1,
//         }}
//       />

//       {/* SHADES */}
//       <div className="nx-hero__shade" />
//       <div className="nx-hero__fade" />

//       {/* CONTENT */}
//       <div className="nx-hero__content">
//         <div className="nx-hero__title">{title}</div>
//         <div className="nx-hero__desc">{desc}</div>

//         <div className="nx-hero__actions">
//           <button className="nx-btn nx-btn--primary" onClick={onPlay}>
//             ▶ Play
//           </button>
//           <button className="nx-btn nx-btn--muted" onClick={onMoreInfo}>
//             More Info
//           </button>
//         </div>

//         {/* DEBUG MESSAGE (only shows if error happens) */}
//         {err ? (
//           <div style={{ marginTop: 12, opacity: 0.9, color: "#fff" }}>
//             {err}
//           </div>
//         ) : null}
//       </div>
//     </header>
//   );
// }



import React, { useEffect, useRef } from "react";

export default function Banner({
  title,
  desc,
  bgVideo,
  onPlay,
  onMoreInfo,
}) {
  const videoRef = useRef(null);

  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;

    v.muted = true;
    v.playsInline = true;
    v.loop = true;

    const p = v.play();
    if (p && p.catch) p.catch(() => {});
  }, [bgVideo]);

  return (
    <header className="nx-hero">
      {/* ✅ BACKGROUND VIDEO */}
      <video
        ref={videoRef}
        className="nx-hero__video"
        src={bgVideo}
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        onCanPlay={() => videoRef.current?.classList.add("is-on")}
      />

      {/* OVERLAY */}
      <div className="nx-hero__shade" />
      <div className="nx-hero__fade" />

      {/* CONTENT */}
      <div className="nx-hero__content">
        <h1 className="nx-hero__title">{title}</h1>
        <p className="nx-hero__desc">{desc}</p>

        <div className="nx-hero__actions">
          <button className="nx-btn nx-btn--primary" onClick={onPlay}>
            ▶ Play
          </button>
          <button className="nx-btn nx-btn--muted" onClick={onMoreInfo}>
            More Info
          </button>
        </div>
      </div>
    </header>
  );
}
