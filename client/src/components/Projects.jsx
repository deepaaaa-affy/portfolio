import Reveal from "./Reveal.jsx";
import Icon from "./Icon.jsx";
import Gallery from "./Gallery.jsx";

// Small decorative preview drawn with CSS, one per project.
function Preview({ demo }) {
  if (demo === "garbage") {
    const levels = [90, 35, 100, 60, 15, 100, 45, 80];
    return (
      <div className="preview preview--garbage">
        <div className="preview__bar"><i /><i /><i /><span>bins · live</span></div>
        <div className="mini-bins">
          {levels.map((l, i) => (
            <div key={i} className={`mini-bin ${l === 100 ? "is-full" : ""}`}>
              <span style={{ height: `${l}%`, animationDelay: `${i * 120}ms` }} />
            </div>
          ))}
        </div>
      </div>
    );
  }
  if (demo === "gharkhoj") {
    return (
      <div className="preview preview--ghar">
        <div className="mini-phone">
          <div className="mini-phone__top">GharKhoj</div>
          {[1, 2, 3].map((n) => (
            <div key={n} className="mini-listing">
              <span className="mini-listing__img" />
              <span className="mini-listing__lines"><i /><i /></span>
              <span className="mini-listing__tick">✓</span>
            </div>
          ))}
        </div>
      </div>
    );
  }
  return (
    <div className="preview preview--car">
      <div className="preview__bar"><i /><i /><i /><span>ps car care</span></div>
      <div className="mini-book">
        <div className="mini-book__title">Book a service</div>
        <div className="mini-book__grid">
          {["Polish", "Tinting", "PPF", "Repair"].map((s, i) => (
            <span key={s} className={i === 1 ? "is-on" : ""}>{s}</span>
          ))}
        </div>
        <div className="mini-book__cal">
          {Array.from({ length: 14 }).map((_, i) => (
            <span key={i} className={i === 9 ? "is-on" : ""} />
          ))}
        </div>
      </div>
    </div>
  );
}

export default function Projects({ projects, onRun }) {
  return (
    <section className="section" id="projects">
      <div className="container">
        <Reveal className="section__head">
          <p className="eyebrow">03 · Projects</p>
          <h2>Things I've built, and you can try them right here.</h2>
          <p className="muted">Each project shows the real work, plus an <strong>interactive preview</strong>: a simplified version of its main flow that runs right in this page.</p>
        </Reveal>

        <div className="projects">
          {projects.map((p, i) => (
            <Reveal key={p.slug} as="article" className={`project ${i % 2 ? "project--flip" : ""}`} style={{ "--accent": p.accent }}>
              {p.screenshots && p.screenshots.length ? (
                <Gallery shots={p.screenshots} title={p.title} />
              ) : (
                <button className="project__visual" onClick={() => onRun(p)} aria-label={`Try the ${p.title} interactive preview`}>
                  <Preview demo={p.demo} />
                  <span className="project__play"><Icon name="play" size={16} /> Try preview</span>
                </button>
              )}

              <div className="project__body">
                <p className="project__meta">
                  <span>{p.category}</span>
                  <span>{p.year}</span>
                </p>
                <h3>{p.title}</h3>
                <p className="project__sub">{p.subtitle}</p>
                <p>{p.description}</p>
                <ul className="ticks">
                  {p.highlights.map((h) => (
                    <li key={h}><Icon name="check" size={16} /> {h}</li>
                  ))}
                </ul>
                <ul className="chips chips--small">
                  {p.tech.map((t) => <li key={t} className="chip">{t}</li>)}
                </ul>
                <div className="project__actions">
                  <button className="btn" onClick={() => onRun(p)}>
                    <Icon name="play" /> Try interactive preview
                  </button>
                  {p.videoUrl && (
                    <a className="btn btn--ghost" href={p.videoUrl} target="_blank" rel="noreferrer">
                      Watch video <Icon name="external" />
                    </a>
                  )}
                  {p.liveUrl && (
                    <a className="btn btn--ghost" href={p.liveUrl} target="_blank" rel="noreferrer">
                      Visit site <Icon name="external" />
                    </a>
                  )}
                  {p.repoUrl && (
                    <a className="btn btn--ghost" href={p.repoUrl} target="_blank" rel="noreferrer">
                      <Icon name="github" /> Code
                    </a>
                  )}
                </div>
                <p className="project__note small muted">
                  The preview is a simplified version I built for this portfolio, so you can try the main flow
                  {p.liveUrl || p.videoUrl ? "; the links show the real project." : (p.screenshots && p.screenshots.length ? "; the screenshots show the real app." : ".")}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
