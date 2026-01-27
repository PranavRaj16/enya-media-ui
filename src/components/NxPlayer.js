// // src/components/NxPlayer.js
// import { useEffect, useRef, useState } from "react";

// export default function NxPlayer({ src, title, subtitleSrc = "" }) {
//   const videoRef = useRef(null);
//   const hideTimer = useRef(null);

//   const [ready, setReady] = useState(false);
//   const [showUI, setShowUI] = useState(true);
//   const [playing, setPlaying] = useState(false);
//   const [t, setT] = useState(0);
//   const [dur, setDur] = useState(0);

//   useEffect(() => {
//     const v = videoRef.current;
//     if (!v) return;

//     const onLoaded = () => {
//       setDur(v.duration || 0);
//       setReady(true);
//     };
//     const onTime = () => setT(v.currentTime || 0);
//     const onPlay = () => setPlaying(true);
//     const onPause = () => setPlaying(false);

//     v.addEventListener("loadedmetadata", onLoaded);
//     v.addEventListener("timeupdate", onTime);
//     v.addEventListener("play", onPlay);
//     v.addEventListener("pause", onPause);

//     return () => {
//       v.removeEventListener("loadedmetadata", onLoaded);
//       v.removeEventListener("timeupdate", onTime);
//       v.removeEventListener("play", onPlay);
//       v.removeEventListener("pause", onPause);
//     };
//   }, [src]);

//   useEffect(() => {
//     // when src changes, reload properly
//     const v = videoRef.current;
//     if (!v) return;
//     setReady(false);
//     setPlaying(false);
//     v.pause();
//     v.load();
//   }, [src]);

//   const fmt = (s) => {
//     if (!s || Number.isNaN(s)) return "0:00";
//     const m = Math.floor(s / 60);
//     const ss = Math.floor(s % 60).toString().padStart(2, "0");
//     return `${m}:${ss}`;
//   };

//   const toggle = () => {
//     const v = videoRef.current;
//     if (!v) return;
//     if (v.paused) v.play();
//     else v.pause();
//   };

//   const seek = (val) => {
//     const v = videoRef.current;
//     if (!v) return;
//     v.currentTime = Number(val);
//   };

//   const toggleMute = () => {
//     const v = videoRef.current;
//     if (!v) return;
//     v.muted = !v.muted;
//     setShowUI(true);
//   };

//   const full = () => {
//     const el = videoRef.current?.parentElement;
//     if (!el) return;
//     if (document.fullscreenElement) document.exitFullscreen();
//     else el.requestFullscreen?.();
//   };

//   const showThenHide = () => {
//     setShowUI(true);
//     clearTimeout(hideTimer.current);
//     hideTimer.current = setTimeout(() => setShowUI(false), 1800);
//   };

//   return (
//     <div className="nx-netflixPlayer" onMouseMove={showThenHide} onClick={showThenHide}>
//       <video
//         ref={videoRef}
//         className="nx-netflixVideo"
//         playsInline
//         preload="metadata"
//       >
//         <source src={src} type="video/mp4" />

//         {subtitleSrc && (
//           <track
//             label="English"
//             kind="subtitles"
//             srcLang="en"
//             src={subtitleSrc}
//             default
//           />
//         )}
//       </video>

//       <div className={`nx-ctrl ${showUI ? "show" : "hide"}`}>
//         <div className="nx-ctrlTop">{title || ""}</div>

//         <div className="nx-ctrlCenter">
//           <button className="nx-bigPlay" onClick={(e) => (e.stopPropagation(), toggle())}>
//             {playing ? "❚❚" : "▶"}
//           </button>
//         </div>

//         <div className="nx-ctrlBottom" onClick={(e) => e.stopPropagation()}>
//           <input
//             className="nx-seek"
//             type="range"
//             min="0"
//             max={dur || 0}
//             step="0.05"
//             value={t}
//             onChange={(e) => seek(e.target.value)}
//           />

//           <div className="nx-row">
//             <div className="nx-left">
//               <button className="nx-btn2" onClick={toggle}>
//                 {playing ? "Pause" : "Play"}
//               </button>
//               <button className="nx-btn2" onClick={toggleMute}>
//                 Mute
//               </button>
//               <div className="nx-time">
//                 {fmt(t)} / {fmt(dur)}
//               </div>
//             </div>

//             <button className="nx-btn2" onClick={full}>
//               Fullscreen
//             </button>
//           </div>
//         </div>
//       </div>

//       {!ready && <div style={{ position: "absolute", inset: 0 }} />}
//     </div>
//   );
// }



// src/components/NxPlayer.js
import { useEffect, useMemo, useRef, useState } from "react";
import { formatTime, setProgress } from "../utils/progress";
import { getChapters } from "../data/chapters";

export default function NxPlayer({
  id,
  src,
  title = "",
  poster = "",
  subtitleSrc = "",
  onEndedNext, // function()
}) {
  const videoRef = useRef(null);
  const wrapRef = useRef(null);

  const [ready, setReady] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(false);
  const [vol, setVol] = useState(1);
  const [t, setT] = useState(0);
  const [d, setD] = useState(0);
  const [showUI, setShowUI] = useState(true);

  // mini player
  const [mini, setMini] = useState(false);
  const [miniPos, setMiniPos] = useState({ x: 24, y: 24 });
  const drag = useRef({ on: false, sx: 0, sy: 0, ox: 0, oy: 0 });

  const chapters = useMemo(() => getChapters(id), [id]);

  // keep progress saved (and allow Resume on cards)
  useEffect(() => {
    if (!id) return;
    const iv = setInterval(() => {
      const v = videoRef.current;
      if (!v) return;
      if (v.duration && !Number.isNaN(v.duration)) {
        setProgress(id, v.currentTime || 0, v.duration || 0);
      }
    }, 800);
    return () => clearInterval(iv);
  }, [id]);

  // collapse to mini when scrolling down (Watch page)
  useEffect(() => {
    const onScroll = () => {
      if (!wrapRef.current) return;
      const rect = wrapRef.current.getBoundingClientRect();
      // if player top goes above navbar and video is playing, mini mode
      const shouldMini = rect.top < -220 && playing;
      setMini(shouldMini);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [playing]);

  // hide UI after inactivity
  useEffect(() => {
    if (!playing) return;
    const timer = setTimeout(() => setShowUI(false), 1800);
    return () => clearTimeout(timer);
  }, [t, playing]);

  const togglePlay = async () => {
    const v = videoRef.current;
    if (!v) return;
    try {
      if (v.paused) {
        await v.play();
      } else {
        v.pause();
      }
    } catch (e) {
      // ignore autoplay restrictions
    }
  };

  const seekBy = (delta) => {
    const v = videoRef.current;
    if (!v) return;
    v.currentTime = Math.max(0, Math.min(v.duration || 0, (v.currentTime || 0) + delta));
  };

  const onTime = () => {
    const v = videoRef.current;
    if (!v) return;
    setT(v.currentTime || 0);
    setD(v.duration || 0);
  };

  const onLoaded = () => {
    const v = videoRef.current;
    if (!v) return;
    setReady(true);
    setD(v.duration || 0);
  };

  const onPlay = () => setPlaying(true);
  const onPause = () => setPlaying(false);

  const changeVol = (val) => {
    const v = videoRef.current;
    if (!v) return;
    const nv = Math.max(0, Math.min(1, val));
    v.volume = nv;
    setVol(nv);
    if (nv === 0) {
      v.muted = true;
      setMuted(true);
    } else {
      v.muted = false;
      setMuted(false);
    }
  };

  const toggleMute = () => {
    const v = videoRef.current;
    if (!v) return;
    v.muted = !v.muted;
    setMuted(v.muted);
    if (!v.muted && v.volume === 0) {
      v.volume = 0.8;
      setVol(0.8);
    }
  };

  // keyboard shortcuts
  useEffect(() => {
    const onKey = (e) => {
      const tag = (e.target?.tagName || "").toLowerCase();
      if (tag === "input" || tag === "textarea") return;

      if (e.code === "Space") {
        e.preventDefault();
        togglePlay();
      }
      if (e.key === "ArrowRight") seekBy(10);
      if (e.key === "ArrowLeft") seekBy(-10);
      if (e.key.toLowerCase() === "m") toggleMute();
      if (e.key.toLowerCase() === "f") {
        const el = wrapRef.current;
        if (!el) return;
        if (document.fullscreenElement) document.exitFullscreen();
        else el.requestFullscreen?.();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  // draggable mini
  const onMiniDown = (e) => {
    drag.current.on = true;
    drag.current.sx = e.clientX;
    drag.current.sy = e.clientY;
    drag.current.ox = miniPos.x;
    drag.current.oy = miniPos.y;
  };
  const onMiniMove = (e) => {
    if (!drag.current.on) return;
    const dx = e.clientX - drag.current.sx;
    const dy = e.clientY - drag.current.sy;
    setMiniPos({ x: Math.max(10, drag.current.ox + dx), y: Math.max(10, drag.current.oy + dy) });
  };
  const onMiniUp = () => (drag.current.on = false);

  useEffect(() => {
    window.addEventListener("mousemove", onMiniMove);
    window.addEventListener("mouseup", onMiniUp);
    return () => {
      window.removeEventListener("mousemove", onMiniMove);
      window.removeEventListener("mouseup", onMiniUp);
    };
  }, [miniPos]);

  // auto next countdown overlay
  const [nextIn, setNextIn] = useState(null); // seconds
  useEffect(() => {
    if (nextIn == null) return;
    if (nextIn <= 0) {
      setNextIn(null);
      onEndedNext?.();
      return;
    }
    const to = setTimeout(() => setNextIn((x) => (x == null ? null : x - 1)), 1000);
    return () => clearTimeout(to);
  }, [nextIn, onEndedNext]);

  const handleEnded = () => {
    // show next overlay, but only if handler exists
    if (onEndedNext) setNextIn(7);
  };

  const seekTo = (sec) => {
    const v = videoRef.current;
    if (!v) return;
    v.currentTime = Math.max(0, Math.min(v.duration || 0, sec));
  };

  return (
    <div
      ref={wrapRef}
      className={`nx-netflixPlayer ${mini ? "nx-miniOn" : ""}`}
      onMouseMove={() => setShowUI(true)}
      style={
        mini
          ? {
              position: "fixed",
              right: miniPos.x,
              bottom: miniPos.y,
              width: 380,
              height: 214,
              zIndex: 999,
              borderRadius: 14,
              overflow: "hidden",
              cursor: "grab",
            }
          : undefined
      }
      onMouseDown={mini ? onMiniDown : undefined}
      title={mini ? "Drag me" : ""}
    >
      <video
        key={id}
        ref={videoRef}
        className="nx-netflixVideo"
        src={src}
        poster={poster}
        playsInline
        preload="metadata"
        onTimeUpdate={onTime}
        onLoadedMetadata={onLoaded}
        onPlay={onPlay}
        onPause={onPause}
        onEnded={handleEnded}
      >
        {subtitleSrc ? (
          <track label="Subtitles" kind="subtitles" srcLang="en" src={subtitleSrc} default />
        ) : null}
      </video>

      {/* UI Overlay */}
      <div className={`nx-pui ${showUI ? "show" : "hide"}`}>
        <div className="nx-puiTop">
          <div className="nx-puiTitle">{title}</div>
          <div className="nx-puiRight">
            <button className="nx-pbtn" onClick={() => seekBy(-10)} title="Back 10s (←)">
              ⏪ 10
            </button>
            <button className="nx-pbtn" onClick={() => seekBy(10)} title="Forward 10s (→)">
              10 ⏩
            </button>
            <button className="nx-pbtn" onClick={toggleMute} title="Mute (M)">
              {muted ? "🔇" : "🔊"}
            </button>
            <button
              className="nx-pbtn"
              onClick={() => {
                const el = wrapRef.current;
                if (!el) return;
                if (document.fullscreenElement) document.exitFullscreen();
                else el.requestFullscreen?.();
              }}
              title="Fullscreen (F)"
            >
              ⛶
            </button>
          </div>
        </div>

        <div className="nx-puiCenter">
          <button className="nx-bigPlay" onClick={togglePlay} title="Play/Pause (Space)">
            {playing ? "❚❚" : "▶"}
          </button>
        </div>

        <div className="nx-puiBottom">
          <input
            className="nx-seek"
            type="range"
            min="0"
            max={Math.max(1, d || 1)}
            value={Math.min(d || 0, t || 0)}
            onChange={(e) => seekTo(Number(e.target.value))}
          />

          {/* Chapters markers */}
          {chapters.length > 0 && d > 0 && (
            <div className="nx-chapters">
              {chapters.map((c) => {
                const left = (c.time / d) * 100;
                return (
                  <button
                    key={`${c.time}-${c.label}`}
                    className="nx-chMarker"
                    style={{ left: `${left}%` }}
                    onClick={() => seekTo(c.time)}
                    title={`${c.label} • ${formatTime(c.time)}`}
                  />
                );
              })}
            </div>
          )}

          <div className="nx-puiRow">
            <div className="nx-time">
              {formatTime(t)} / {formatTime(d)}
            </div>

            <div className="nx-vol">
              <input
                type="range"
                min="0"
                max="1"
                step="0.01"
                value={muted ? 0 : vol}
                onChange={(e) => changeVol(Number(e.target.value))}
              />
            </div>
          </div>

          {chapters.length > 0 && (
            <div className="nx-chList">
              {chapters.map((c) => (
                <button key={c.time} className="nx-chItem" onClick={() => seekTo(c.time)}>
                  <span className="nx-chT">{formatTime(c.time)}</span>
                  <span className="nx-chL">{c.label}</span>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Next overlay */}
      {nextIn != null && (
        <div className="nx-nextOverlay">
          <div className="nx-nextCard">
            <div className="nx-nextTitle">Playing next in {nextIn}s</div>
            <div className="nx-nextBtns">
              <button className="nx-btn2" onClick={() => setNextIn(null)}>
                Cancel
              </button>
              <button className="nx-btn2" onClick={() => { setNextIn(null); onEndedNext?.(); }}>
                Play Next
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Click to show UI */}
      {!showUI && ready && (
        <button className="nx-tapToShow" onClick={() => setShowUI(true)} aria-label="Show controls" />
      )}
    </div>
  );
}
