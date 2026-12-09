import profile from "../data/profile.js";
import Reveal from "./Reveal.jsx";

export default function Skills() {
  return (
    <section className="section section--tint" id="skills">
      <div className="container">
        <Reveal className="section__head">
          <p className="eyebrow">02 · Skills</p>
          <h2>The toolbox I reach for.</h2>
        </Reveal>

        <div className="skills">
          {profile.skills.map((g, i) => (
            <Reveal key={g.group} className="card skill-card" delay={i * 90}>
              <span className="skill-card__num">0{i + 1}</span>
              <h3>{g.group}</h3>
              <ul className="chips">
                {g.items.map((s) => (
                  <li key={s} className="chip">{s}</li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>

        <Reveal className="marquee" aria-hidden="true">
          <div className="marquee__track">
            {[0, 1].map((k) => (
              <span key={k}>
                React ✦ Node.js ✦ Express ✦ MongoDB ✦ Flutter ✦ Firebase ✦ PHP ✦ MySQL ✦ REST APIs ✦ Git ✦ AWS ✦&nbsp;
              </span>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
