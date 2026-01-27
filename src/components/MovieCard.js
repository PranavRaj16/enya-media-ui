import React, { useEffect, useRef, useState } from "react";

const FALLBACK_THUMB =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(`
  <svg xmlns="http://www.w3.org/2000/svg" width="500" height="280">
    <defs>
      <linearGradient id="g" x1="0" x2="1">
        <stop offset="0" stop-color="#1a1a1a"/>
        <stop offset="1" stop-color="#0b0b0b"/>
      </linearGradient>
    </defs>
    <rect width="100%" height="100%" fill="url(#g)"/>
    <text x="50%" y="50%" fill="#ffffff99" font-family="Arial" font-size="20" text-anchor="middle">
      Loading thumbnail…
    </text>
  </svg>
`);

function captureFrame(videoEl) {
  try {
    const w = videoEl.videoWidth || 640;
    const h = videoEl.videoHeight || 360;
    if (!w || !h) return "";

    const canvas = document.createElement("canvas");
    canvas.width = w;
    canvas.height = h;

    const ctx = canvas.getContext("2d");
    ctx.drawImage(videoEl, 0, 0, w, h);

    return canvas.toDataURL("image/jpeg", 0.88);
  } catch {
    return "";
  }
}

export default function MovieCard({ item, onClick }) {
  const src = item?.video || "";
  const [poster, setPoster] = useState(item?.thumb || FALLBACK_THUMB);
  const [canDecode, setCanDecode] = useState(true);

  const vref = useRef(null);

  useEffect(() => {
    setPoster(item?.thumb || FALLBACK_THUMB);
    setCanDecode(true);

    const v = vref.current;
    if (!v || !src) return;

    let cancelled = false;

    const onError = () => {
      if (!cancelled) setCanDecode(false);
      // keep fallback thumb
    };

    const onLoaded = async () => {
      try {
        // go to first frame
        v.currentTime = 0.05;
      } catch {
        const img = captureFrame(v);
        if (!cancelled && img) setPoster(img);
      }
    };

    const onSeeked = () => {
      const img = captureFrame(v);
      if (!cancelled && img) setPoster(img);
      try {
        v.currentTime = 0;
      } catch {}
    };

    v.addEventListener("error", onError);
    v.addEventListener("loadeddata", onLoaded);
    v.addEventListener("seeked", onSeeked);

    // important: make browser actually load metadata
    v.load();

    return () => {
      cancelled = true;
      v.removeEventListener("error", onError);
      v.removeEventListener("loadeddata", onLoaded);
      v.removeEventListener("seeked", onSeeked);
    };
  }, [src, item?.thumb]);

  return (
    <button className="nx-card" onClick={onClick} aria-label={item?.title || "Video"}>
      {/* Hidden video used ONLY to extract first frame */}
      <video
        ref={vref}
        preload="metadata"
        muted
        playsInline
        crossOrigin="anonymous"
        style={{
          position: "absolute",
          width: 1,
          height: 1,
          opacity: 0,
          pointerEvents: "none",
        }}
      >
        <source src={src} type="video/mp4" />
      </video>

      <img className="nx-card__img" src={poster} alt={item?.title || ""} />

      <div className="nx-card__meta">
        <div className="nx-card__title">{item?.title}</div>
        <div className="nx-card__sub">
          {item?.duration}
          {!canDecode ? " • (Unsupported video codec)" : ""}
        </div>
      </div>

      <div className="nx-card__dur">{item?.duration}</div>
    </button>
  );
}
