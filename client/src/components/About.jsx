import profile from "../data/profile.js";
import Reveal from "./Reveal.jsx";
import Icon from "./Icon.jsx";

export default function About() {
  return (
    <section className="section" id="about">
      <div className="container about">
        <Reveal className="section__head">
          <p className="eyebrow">01 · About</p>
          <h2>Engineer by degree, teacher by habit, builder by choice.</h2>
        </Reveal>

        <div className="about__grid">
          <Reveal className="about__text" delay={80}>
            {profile.about.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </Reveal>

          <Reveal className="card about__card" delay={160}>
            <h3>Quick facts</h3>
            <ul className="facts">
              <li><span>Based in</span><strong>{profile.location}</strong></li>
              <li><span>Degree</span><strong>B.E. IT, Pokhara University</strong></li>
              <li><span>License</span><strong>Nepal Engineering Council</strong></li>
              <li><span>Focus</span><strong>MERN · Flutter</strong></li>
              <li><span>Languages</span><strong>{profile.languages.join(", ")}</strong></li>
            </ul>
            <a className="btn btn--ghost btn--block" href={profile.resume} download>
              <Icon name="download" /> Download resume (PDF)
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
