// src/components/MediaCard.js
import { useEffect, useMemo, useRef, useState } from "react";
import VideoThumb from "./VideoThumb";
import { toggleMyList, getMyListIds } from "../utils/myList";

function isNew(uploadedAt) {
  if (!uploadedAt) return false;
  const d = new Date(uploadedAt);
  if (Number.isNaN(d.getTime())) return false;
  const days = (Date.now() - d.getTime()) / (1000 * 60 * 60 * 24);
  return days <= 7;
}

export default function MediaCard({
  item,
  onOpen,
  showUploaded = true,
  showRereleaseMeta = false,
  enableHoverPreview = true,
  enableMyList = true,
  showProgress = false,
}) {
  const [hover, setHover] = useState(false);
  const [myListIds, setMyListIds] = useState(() => getMyListIds());
  const videoRef = useRef(null);

  const newBadge = useMemo(() => isNew(item.uploadedAt), [item.uploadedAt]);

  const progressPct = useMemo(() => {
    if (!showProgress) return 0;
    const t = item?._progress?.t || 0;
    const d = item?._progress?.d || 0;
    if (!d) return 0;
    return Math.max(0, Math.min(100, (t / d) * 100));
  }, [item, showProgress]);

  useEffect(() => {
    if (!enableHoverPreview) return;

    // stop preview when not hovering
    if (!hover && videoRef.current) {
      try {
        videoRef.current.pause();
        videoRef.current.currentTime = 0;
      } catch {}
    }
  }, [hover, enableHoverPreview]);

  const inMyList = myListIds.includes(item.id);

  const handleToggleMyList = (e) => {
    e.stopPropagation();
    const next = toggleMyList(item.id);
    setMyListIds(next);
  };

  return (
    <div
      className="nx-card nx-card--pro"
      onClick={() => onOpen?.(item)}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      role="button"
      tabIndex={0}
    >
      <div className="nx-card__media">
        {/* Base thumb (first frame via your VideoThumb) */}
        <VideoThumb
          className="nx-card__img"
          src={item.video}
          alt={item.title}
          fallback={item.thumb || `https://picsum.photos/seed/${item.id}/600/360`}
          seekTo={0.1}
        />

        {/* Hover preview (ONLY this card) */}
        {enableHoverPreview && hover && (
          <video
            ref={videoRef}
            className="nx-card__preview"
            src={item.video}
            muted
            playsInline
            autoPlay
            loop
            preload="metadata"
            onLoadedMetadata={(e) => {
              try {
                e.currentTarget.currentTime = 0.2;
                e.currentTarget.play().catch(() => {});
              } catch {}
            }}
          />
        )}

        {newBadge && <div className="nx-badge nx-badge--new">NEW</div>}

        {item.duration && <div className="nx-card__dur">{item.duration}</div>}

        {showProgress && progressPct > 0 && (
          <div className="nx-progress">
            <div className="nx-progress__bar" style={{ width: `${progressPct}%` }} />
          </div>
        )}
      </div>

      <div className="nx-card__meta">
        <div className="nx-card__title">{item.title}</div>

        {showUploaded && (
          <div className="nx-card__sub">
            {item.uploadedAt ? `Uploaded: ${item.uploadedAt}` : ""}
          </div>
        )}

        {showRereleaseMeta && (
          <div className="nx-rmeta">
            <div className="nx-rmeta__line"><b>Hero:</b> {item.hero || "-"}</div>
            <div className="nx-rmeta__line"><b>Heroine:</b> {item.heroine || "-"}</div>
            <div className="nx-rmeta__line"><b>Director:</b> {item.director || "-"}</div>
            <div className="nx-rmeta__line"><b>Original:</b> {item.originalReleaseDate || "-"}</div>
            <div className="nx-rmeta__line"><b>Re-release:</b> {item.rereleaseDate || "-"}</div>
            <div className="nx-rmeta__line"><b>Genre:</b> {item.genre || "-"}</div>
          </div>
        )}

        {enableMyList && (
          <div className="nx-card__actions">
            <button className="nx-chip" onClick={handleToggleMyList}>
              {inMyList ? "✓ My List" : "+ My List"}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
