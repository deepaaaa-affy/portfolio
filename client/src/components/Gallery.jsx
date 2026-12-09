import { useEffect, useState } from "react";
import Icon from "./Icon.jsx";

// Real screenshots of a project: big image + thumbnails, click to enlarge.
export default function Gallery({ shots, title }) {
  const [i, setI] = useState(0);
  const [zoom, setZoom] = useState(false);
  const shot = shots[i];

  useEffect(() => {
    if (!zoom) return;
    const onKey = (e) => {
      if (e.key === "Escape") setZoom(false);
      if (e.key === "ArrowRight") setI((n) => (n + 1) % shots.length);
      if (e.key === "ArrowLeft") setI((n) => (n - 1 + shots.length) % shots.length);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [zoom, shots.length]);

  return (
    <div className="gallery">
      <button className="gallery__main" onClick={() => setZoom(true)} aria-label={`Enlarge screenshot: ${shot.caption}`}>
        <span className="gallery__bar"><i /><i /><i /><span>{title}</span></span>
        <img key={shot.src} src={shot.src} alt={`${title}: ${shot.caption}`} loading="lazy" />
        <span className="gallery__tag">Real screenshot</span>
      </button>
      <p className="gallery__caption small muted">{shot.caption}</p>
      {shots.length > 1 && (
        <div className="gallery__thumbs">
          {shots.map((s, n) => (
            <button key={s.src} className={n === i ? "is-on" : ""} onClick={() => setI(n)} aria-label={`Show screenshot: ${s.caption}`}>
              <img src={s.src} alt="" loading="lazy" />
            </button>
          ))}
        </div>
      )}

      {zoom && (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label="Screenshot" onMouseDown={(e) => e.target === e.currentTarget && setZoom(false)}>
          <button className="icon-btn lightbox__close" onClick={() => setZoom(false)} aria-label="Close"><Icon name="close" /></button>
          <figure>
            <img src={shot.src} alt={`${title}: ${shot.caption}`} />
            <figcaption>{shot.caption} · {i + 1}/{shots.length}</figcaption>
          </figure>
          {shots.length > 1 && (
            <div className="lightbox__nav">
              <button className="btn btn--small btn--ghost" onClick={() => setI((i - 1 + shots.length) % shots.length)}>← Prev</button>
              <button className="btn btn--small btn--ghost" onClick={() => setI((i + 1) % shots.length)}>Next →</button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
