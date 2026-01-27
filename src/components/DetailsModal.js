import { useNavigate } from "react-router-dom";

export default function DetailsModal({ item, onClose, isInMyList, onToggleMyList }) {
  const nav = useNavigate();

  const meta = item?.meta || {};
  const year = meta.year || "2025";
  const rating = meta.rating || "U/A 13+";
  const quality = meta.quality || "HD";

  const genres = meta.genres || "Drama, Romance";
  const audio = meta.audio || "Telugu • English";
  const subtitles = meta.subtitles || "Telugu • English";
  const extraQuality = meta.extraQuality || "1080p / 4K (future)";

  const isInfoCard = item?.id === "__enya_info__";

  // Split overview into clean blocks
  const overviewText = (item?.overview || "Add full description from API later.").trim();

  // Make 3 sections for Enya Info
  const aboutText = isInfoCard
    ? "Enya Media is a curated streaming space built for quality storytelling — Short Films, Movies, and special Re-releases. Designed to feel premium, simple, and distraction-free."
    : overviewText;

  const features = isInfoCard
    ? [
        "Watch inside Enya (no external redirects)",
        "Fresh uploads first (Latest appears on top)",
        "Curated collections + clean Netflix-style browsing",
        "Fast cards, smooth previews, and ‘More Like This’ suggestions",
        "Re-release titles with full details (cast, director, dates, genre)",
      ]
    : null;

  const comingSoon = isInfoCard
    ? [
        "Real video player integration",
        "Search filtering + genres page",
        "My List page with saved titles",
        "Better metadata + posters from API",
        "Trailers & background previews",
      ]
    : null;

  return (
    <div className="modalOverlay" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <div
          className="modalHero"
          style={{ backgroundImage: `url(${item.backdrop || item.thumb})` }}
        >
          <button className="modalClose" onClick={onClose}>
            ✕
          </button>

          <div className="modalHeroContent">
            <h2>{item.title}</h2>

            <div className="meta">
              <span>{year}</span>
              <span className="pill">{rating}</span>
              <span>{quality}</span>
            </div>

            <div className="modalBtns">
              {!isInfoCard && (
                <button className="btnPrimary" onClick={() => nav(`/watch/${item.id}`)}>
                  ▶ Play
                </button>
              )}

              <button className="btnGhost" onClick={onToggleMyList}>
                {isInMyList ? "✓ In My List" : "+ My List"}
              </button>
            </div>
          </div>
        </div>

        <div className="modalBody">
          {/* ===== 3-section layout for Enya Info ===== */}
          {isInfoCard ? (
            <>
              <p className="modalDesc">{aboutText}</p>

              <div className="modalGrid" style={{ marginTop: 16 }}>
                <div>
                  <b>Genres:</b> {genres}
                </div>
                <div>
                  <b>Audio:</b> {audio}
                </div>
                <div>
                  <b>Subtitles:</b> {subtitles}
                </div>
                <div>
                  <b>Quality:</b> {extraQuality}
                </div>
              </div>

              <div style={{ marginTop: 18 }}>
                <p className="modalDesc" style={{ marginBottom: 8 }}>
                  <b>Key Features</b>
                </p>
                <div className="modalGrid">
                  {features.map((f, i) => (
                    <div key={i}>• {f}</div>
                  ))}
                </div>
              </div>

              <div style={{ marginTop: 18 }}>
                <p className="modalDesc" style={{ marginBottom: 8 }}>
                  <b>Coming Soon</b>
                </p>
                <div className="modalGrid">
                  {comingSoon.map((c, i) => (
                    <div key={i}>• {c}</div>
                  ))}
                </div>
              </div>
            </>
          ) : (
            <>
              {/* ===== normal movie modal ===== */}
              <p className="modalDesc">{overviewText}</p>
              <div className="modalGrid">
                <div>
                  <b>Genres:</b> {genres}
                </div>
                <div>
                  <b>Audio:</b> {audio}
                </div>
                <div>
                  <b>Subtitles:</b> {subtitles}
                </div>
                <div>
                  <b>Quality:</b> {extraQuality}
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
