import { useState } from "react";
import profile from "../data/profile.js";
import { sendMessage } from "../api.js";
import Reveal from "./Reveal.jsx";
import Icon from "./Icon.jsx";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "", website: "" });
  const [state, setState] = useState({ status: "idle", text: "" });

  const update = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    setState({ status: "sending", text: "" });
    try {
      const res = await sendMessage(form);
      setState({ status: "ok", text: res.message || "Thanks! I'll get back to you soon." });
      setForm({ name: "", email: "", message: "", website: "" });
    } catch (err) {
      if (err.message === "OFFLINE") {
        // API not reachable (e.g. static hosting): open the visitor's email app instead.
        const body = encodeURIComponent(`${form.message}\n\n— ${form.name} (${form.email})`);
        window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent("Hello from your portfolio")}&body=${body}`;
        setState({ status: "ok", text: "Opening your email app…" });
      } else {
        setState({ status: "error", text: err.message });
      }
    }
  };

  return (
    <section className="section" id="contact">
      <div className="container contact">
        <Reveal className="contact__intro">
          <p className="eyebrow">05 · Contact</p>
          <h2>Let's build something together.</h2>
          <p className="muted">
            Hiring a junior full stack developer, or have a small project in mind? Send a message and I'll reply within a day.
          </p>
          <ul className="contact__list">
            <li><Icon name="mail" /><a href={`mailto:${profile.email}`}>{profile.email}</a></li>
            <li><Icon name="phone" /><a href={`tel:${profile.phone.replace(/\s/g, "")}`}>{profile.phone}</a></li>
            <li><Icon name="linkedin" /><a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a></li>
            <li><Icon name="github" /><a href={profile.github} target="_blank" rel="noreferrer">GitHub</a></li>
          </ul>
        </Reveal>

        <Reveal as="form" className="card contact__form" delay={120} onSubmit={submit}>
          <label>
            Your name
            <input name="name" value={form.name} onChange={update} required maxLength={80} autoComplete="name" />
          </label>
          <label>
            Email
            <input name="email" type="email" value={form.email} onChange={update} required maxLength={120} autoComplete="email" />
          </label>
          <label>
            Message
            <textarea name="message" rows={5} value={form.message} onChange={update} required maxLength={2000} />
          </label>
          {/* honeypot: hidden from people, bots fill it */}
          <input className="hp" name="website" tabIndex={-1} autoComplete="off" value={form.website} onChange={update} aria-hidden="true" />
          <button className="btn btn--block" disabled={state.status === "sending"}>
            {state.status === "sending" ? "Sending…" : "Send message"} <Icon name="arrow" />
          </button>
          {state.text && (
            <p className={`form-note ${state.status === "error" ? "is-error" : "is-ok"}`} role="status">{state.text}</p>
          )}
        </Reveal>
      </div>
    </section>
  );
}
