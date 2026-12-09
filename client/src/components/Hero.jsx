import { useEffect, useState } from "react";
import profile from "../data/profile.js";
import Icon from "./Icon.jsx";

// Types out each role, pauses, deletes, moves to the next one.
function useTypewriter(words, speed = 70, pause = 1400) {
  const [text, setText] = useState("");
  const [i, setI] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const word = words[i % words.length];
    let t;
    if (!deleting && text === word) t = setTimeout(() => setDeleting(true), pause);
    else if (deleting && text === "") {
      setDeleting(false);
      setI((n) => n + 1);
    } else {
      t = setTimeout(
        () => setText(deleting ? word.slice(0, text.length - 1) : word.slice(0, text.length + 1)),
        deleting ? speed / 2 : speed
      );
    }
    return () => clearTimeout(t);
  }, [text, deleting, i, words, speed, pause]);

  return text;
}

export default function Hero() {
  const typed = useTypewriter(profile.roles);
  const stamp = "OPEN TO WORK · FULL STACK · KATHMANDU · ";

  return (
    <section className="hero" id="top">
      <div className="container hero__grid">
        <div className="hero__text">
          {profile.openToWork && (
            <p className="pill pill--live">
              <span className="pulse" /> Available for junior full stack roles
            </p>
          )}
          <h1 className="hero__title">
            Hi, I'm <span className="ink-underline">Deepa</span>.
            <br />I build things for the web.
          </h1>
          <p className="hero__typed" aria-label={profile.roles.join(", ")}>
            <span className="muted">— </span>
            <span>{typed}</span>
            <span className="caret" aria-hidden="true" />
          </p>
          <p className="hero__intro">{profile.intro}</p>

          <div className="hero__actions">
            <a href="#projects" className="btn">
              See my work <Icon name="arrow" />
            </a>
            <a href={profile.resume} className="btn btn--ghost" download>
              <Icon name="download" /> Resume
            </a>
          </div>

          <div className="hero__social">
            <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub"><Icon name="github" size={20} /></a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Icon name="linkedin" size={20} /></a>
            <a href={`mailto:${profile.email}`} aria-label="Email"><Icon name="mail" size={20} /></a>
            <span className="muted small"><Icon name="pin" size={14} /> {profile.location}</span>
          </div>
        </div>

        <div className="hero__art" aria-hidden="true">
          <div className="arch">
            <div className="arch__sun" />
            <div className="arch__hills">
              <span className="hill hill--1" />
              <span className="hill hill--2" />
              <span className="hill hill--3" />
            </div>
            <div className="arch__monogram">DW</div>
          </div>

          <svg className="stamp" viewBox="0 0 200 200">
            <defs>
              <path id="circle" d="M100,100 m-78,0 a78,78 0 1,1 156,0 a78,78 0 1,1 -156,0" />
            </defs>
            <text>
              <textPath href="#circle">{stamp}</textPath>
            </text>
          </svg>
          <div className="stamp__center">✦</div>

          <span className="chip chip--float chip--a">React</span>
          <span className="chip chip--float chip--b">Node + Express</span>
          <span className="chip chip--float chip--c">MongoDB</span>
          <span className="chip chip--float chip--d">Flutter</span>
        </div>
      </div>

      <div className="container">
        <ul className="stats">
          {profile.stats.map((s) => (
            <li key={s.label}>
              <strong>{s.value}</strong>
              <span>{s.label}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
