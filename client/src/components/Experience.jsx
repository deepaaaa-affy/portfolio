import profile from "../data/profile.js";
import Reveal from "./Reveal.jsx";

export default function Experience() {
  return (
    <section className="section section--tint" id="experience">
      <div className="container">
        <Reveal className="section__head">
          <p className="eyebrow">04 · Journey</p>
          <h2>Where I've learned and worked.</h2>
        </Reveal>

        <div className="exp">
          <ol className="timeline">
            {profile.experience.map((e, i) => (
              <Reveal as="li" key={e.title} delay={i * 100} className="timeline__item">
                <span className="timeline__dot" />
                <p className="timeline__period">{e.period}</p>
                <h3>{e.title}</h3>
                <p className="muted">{e.org}</p>
                <ul>
                  {e.points.map((p) => <li key={p}>{p}</li>)}
                </ul>
              </Reveal>
            ))}
          </ol>

          <Reveal className="card certs" delay={150}>
            <h3>Licenses & certificates</h3>
            <ul>
              {profile.certifications.map((c) => (
                <li key={c}><span className="cert-seal">✦</span>{c}</li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
