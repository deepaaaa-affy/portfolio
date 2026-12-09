import { useMemo, useState } from "react";

// In-browser version of the PS Car Care booking flow.
// The real site is MERN (React on Vercel, Express on Render, MongoDB Atlas).

const SERVICES = [
  { id: "polish", name: "Car polish", desc: "Machine polish for deep gloss", icon: "✨", time: "3 hrs", price: "$1,000 – $1,500" },
  { id: "tint", name: "Window tinting", desc: "Heat and UV film, fitted clean", icon: "🕶️", time: "3 hrs", price: "$500 – $1,000" },
  { id: "ppf", name: "Car PPF", desc: "Self-healing paint protection film", icon: "🛡️", time: "1 day", price: "$2,500 – $5,000" },
  { id: "repair", name: "Smart repair", desc: "Fix small scratches, scuffs and dents", icon: "🔧", time: "2 hrs", price: "$200 – $1,000" },
];
const SLOTS = ["9:00", "10:30", "12:00", "1:30", "3:00"];

function nextDays(n) {
  const out = [];
  const d = new Date();
  d.setHours(12, 0, 0, 0); // midday, so the ISO date matches the local date
  while (out.length < n) {
    d.setDate(d.getDate() + 1);
    if (d.getDay() !== 0) out.push(new Date(d)); // closed Sundays (demo)
  }
  return out;
}
const key = (d) => d.toISOString().slice(0, 10);
const nice = (d) => d.toLocaleDateString([], { weekday: "short", day: "numeric", month: "short" });

export default function CarCareDemo() {
  const days = useMemo(() => nextDays(6), []);
  const [view, setView] = useState("customer");
  const [step, setStep] = useState(1);
  const [service, setService] = useState(null);
  const [day, setDay] = useState(key(days[0]));
  const [slot, setSlot] = useState(null);
  const [form, setForm] = useState({ name: "", phone: "", car: "" });
  const [bookings, setBookings] = useState(() => [
    { ref: "PSC-1042", name: "Jack M.", car: "Toyota Corolla", service: "Window tinting", day: key(days[0]), slot: "10:30", status: "Confirmed" },
    { ref: "PSC-1043", name: "Priya S.", car: "Mazda CX-5", service: "Car polish", day: key(days[1]), slot: "12:00", status: "Confirmed" },
  ]);
  const [last, setLast] = useState(null);

  const taken = (d, s) => bookings.some((b) => b.day === d && b.slot === s && b.status !== "Cancelled");
  const svc = SERVICES.find((s) => s.id === service);

  const confirm = (e) => {
    e.preventDefault();
    const ref = "PSC-" + (1044 + bookings.length - 2);
    const b = { ref, name: form.name.trim(), car: form.car.trim(), service: svc.name, day, slot, status: "Confirmed" };
    setBookings((list) => [...list, b]);
    setLast(b);
    setStep(4);
  };

  const restart = () => {
    setStep(1); setService(null); setSlot(null); setForm({ name: "", phone: "", car: "" });
  };

  return (
    <div className="cc">
      <div className="tabs" role="tablist">
        <button role="tab" aria-selected={view === "customer"} className={view === "customer" ? "is-on" : ""} onClick={() => setView("customer")}>Customer: book</button>
        <button role="tab" aria-selected={view === "admin"} className={view === "admin" ? "is-on" : ""} onClick={() => setView("admin")}>
          Admin portal <span className="count">{bookings.filter((b) => b.status === "Confirmed").length}</span>
        </button>
      </div>

      {view === "customer" && (
        <div className="cc__panel">
          <div className="cc__brand">
            <strong>PS Car Care</strong>
            <span className="small muted">Albury, NSW · Drive clean. Drive confident.</span>
          </div>

          <ol className="steps" aria-label="Booking steps">
            {["Service", "Date & time", "Your details", "Done"].map((s, i) => (
              <li key={s} className={step === i + 1 ? "is-now" : step > i + 1 ? "is-done" : ""}>
                <span>{step > i + 1 ? "✓" : i + 1}</span>{s}
              </li>
            ))}
          </ol>

          {step === 1 && (
            <div className="cc__services">
              {SERVICES.map((s) => (
                <button key={s.id} className={`svc ${service === s.id ? "is-on" : ""}`} onClick={() => setService(s.id)}>
                  <span className="svc__icon">{s.icon}</span>
                  <strong>{s.name}</strong>
                  <span className="small muted">{s.desc}</span>
                  <span className="small"><strong>{s.price}</strong> · {s.time}</span>
                </button>
              ))}
              <div className="cc__nav">
                <span />
                <button className="btn btn--small" disabled={!service} onClick={() => setStep(2)}>Next →</button>
              </div>
            </div>
          )}

          {step === 2 && (
            <div>
              <div className="days">
                {days.map((d) => (
                  <button key={key(d)} className={day === key(d) ? "is-on" : ""} onClick={() => { setDay(key(d)); setSlot(null); }}>
                    {nice(d)}
                  </button>
                ))}
              </div>
              <div className="slots">
                {SLOTS.map((s) => {
                  const busy = taken(day, s);
                  return (
                    <button key={s} disabled={busy} className={slot === s ? "is-on" : ""} onClick={() => setSlot(s)}>
                      {s}{busy && <small> booked</small>}
                    </button>
                  );
                })}
              </div>
              <div className="cc__nav">
                <button className="btn btn--small btn--ghost" onClick={() => setStep(1)}>← Back</button>
                <button className="btn btn--small" disabled={!slot} onClick={() => setStep(3)}>Next →</button>
              </div>
            </div>
          )}

          {step === 3 && (
            <form onSubmit={confirm} className="cc__form">
              <p className="small summary">{svc.icon} {svc.name} · {nice(new Date(day + "T00:00"))} at {slot}</p>
              <label>Name<input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Your name" /></label>
              <label>Phone<input required value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} placeholder="04xx xxx xxx" /></label>
              <label>Car<input required value={form.car} onChange={(e) => setForm({ ...form, car: e.target.value })} placeholder="Make and model" /></label>
              <div className="cc__nav">
                <button type="button" className="btn btn--small btn--ghost" onClick={() => setStep(2)}>← Back</button>
                <button className="btn btn--small">Confirm booking</button>
              </div>
            </form>
          )}

          {step === 4 && last && (
            <div className="cc__done">
              <div className="cc__tick">✓</div>
              <h4>Booking confirmed</h4>
              <p className="small">Reference <strong>{last.ref}</strong> · {last.service}<br />{nice(new Date(last.day + "T00:00"))} at {last.slot}<br />Estimate {svc ? svc.price : ""}, final price confirmed after seeing the car</p>
              <p className="small muted">Open the <strong>Admin portal</strong> tab to see it arrive on the staff side.</p>
              <button className="btn btn--small btn--ghost" onClick={restart}>Book another</button>
            </div>
          )}
        </div>
      )}

      {view === "admin" && (
        <div className="cc__panel">
          <p className="small muted">Staff-only portal (role-based login in the real site).</p>
          <div className="table-wrap">
            <table className="table">
              <thead>
                <tr><th>Ref</th><th>Customer</th><th>Service</th><th>When</th><th>Status</th><th /></tr>
              </thead>
              <tbody>
                {bookings.map((b) => (
                  <tr key={b.ref} className={last && last.ref === b.ref ? "is-new" : ""}>
                    <td>{b.ref}</td>
                    <td>{b.name}<br /><span className="muted small">{b.car}</span></td>
                    <td>{b.service}</td>
                    <td>{nice(new Date(b.day + "T00:00"))}<br /><span className="muted small">{b.slot}</span></td>
                    <td><span className={`tag tag--${b.status.toLowerCase()}`}>{b.status}</span></td>
                    <td>
                      {b.status === "Confirmed" && (
                        <span className="row">
                          <button className="btn btn--small" onClick={() => setBookings((l) => l.map((x) => (x.ref === b.ref ? { ...x, status: "Completed" } : x)))}>Done</button>
                          <button className="btn btn--small btn--ghost" onClick={() => setBookings((l) => l.map((x) => (x.ref === b.ref ? { ...x, status: "Cancelled" } : x)))}>Cancel</button>
                        </span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
