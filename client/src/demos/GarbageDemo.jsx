import { useEffect, useRef, useState } from "react";

// In-browser version of the Smart Garbage Monitoring System.
// Like the original: 10 bins (dust1…dust10), sensor value 1 = empty, 0 = full,
// and a collection truck comes when 7 bins are full.

const BIN_COUNT = 10;
const TRUCK_AT = 7;
const time = () => new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", second: "2-digit" });

const startBins = () => [20, 55, 100, 10, 70, 35, 100, 0, 45, 85].map((level, i) => ({ id: i + 1, level }));

const startWorkers = [
  { id: 1, name: "Ram Thapa", status: "Free" },
  { id: 2, name: "Sita Gurung", status: "Free" },
  { id: 3, name: "Hari Adhikari", status: "Free" },
];

const startReports = [
  { id: 1, location: "Lakeside, Pokhara", comment: "Overflowing bin near the bus stop", by: "demo", status: "New", worker: null },
  { id: 2, location: "Chipledhunga", comment: "Plastic waste dumped beside the road", by: "sita_k", status: "New", worker: null },
];

function Bins() {
  const [bins, setBins] = useState(startBins);
  const [auto, setAuto] = useState(false);
  const [log, setLog] = useState([{ t: time(), text: "Simulator ready. Click a bin or start auto simulation." }]);
  const [trips, setTrips] = useState(0);
  const [truck, setTruck] = useState(false);
  const binsRef = useRef(bins);
  binsRef.current = bins;

  const addLog = (text) => setLog((l) => [{ t: time(), text }, ...l].slice(0, 7));
  const fullCount = bins.filter((b) => b.level >= 100).length;

  const toggle = (id) => {
    const b = bins.find((x) => x.id === id);
    const nowFull = b.level < 100;
    setBins((list) => list.map((x) => (x.id === id ? { ...x, level: nowFull ? 100 : 0 } : x)));
    addLog(`sensor_api → dust${id}=${nowFull ? 0 : 1} (${nowFull ? "FULL" : "EMPTY"})`);
  };

  // Auto simulation: a random bin fills up a bit every tick.
  useEffect(() => {
    if (!auto) return;
    const t = setInterval(() => {
      const list = binsRef.current;
      const open = list.filter((b) => b.level < 100);
      if (!open.length) return;
      const pick = open[Math.floor(Math.random() * open.length)];
      const level = Math.min(100, pick.level + 15 + Math.floor(Math.random() * 25));
      setBins(list.map((b) => (b.id === pick.id ? { ...b, level } : b)));
      if (level >= 100) addLog(`sensor_api → dust${pick.id}=0 (FULL)`);
    }, 650);
    return () => clearInterval(t);
  }, [auto]);

  // Collection truck.
  useEffect(() => {
    if (fullCount < TRUCK_AT || truck) return;
    setTruck(true);
    addLog(`🚛 ${fullCount} bins full: collection truck dispatched`);
  }, [fullCount, truck]);

  useEffect(() => {
    if (!truck) return;
    const t = setTimeout(() => {
      setBins((list) => list.map((b) => (b.level >= 100 ? { ...b, level: 0 } : b)));
      setTrips((n) => n + 1);
      setTruck(false);
      addLog("✓ Full bins emptied (dust = 1)");
    }, 1800);
    return () => clearTimeout(t);
  }, [truck]);

  return (
    <div className="gb">
      <div className="gb__controls">
        <button className={`btn btn--small ${auto ? "btn--dark" : ""}`} onClick={() => setAuto(!auto)}>
          {auto ? "⏸ Stop auto simulation" : "▶ Start auto simulation"}
        </button>
        <button className="btn btn--small btn--ghost" onClick={() => { setBins(startBins()); setTrips(0); addLog("Reset all bins"); }}>
          Reset
        </button>
        <div className="gb__stats">
          <span><strong>{fullCount}</strong>/{BIN_COUNT} full</span>
          <span><strong>{trips}</strong> truck trips</span>
        </div>
      </div>

      <div className={`gb__truck ${truck ? "is-driving" : ""}`} aria-live="polite">{truck ? "🚛 collecting…" : ""}</div>

      <div className="gb__grid">
        {bins.map((b) => {
          const full = b.level >= 100;
          return (
            <button key={b.id} className={`bin ${full ? "bin--full" : ""}`} onClick={() => toggle(b.id)} aria-label={`Bin ${b.id}, ${full ? "full" : "not full"}. Click to toggle`}>
              <span className="bin__lid" />
              <span className="bin__body">
                <span className="bin__fill" style={{ height: `${b.level}%` }} />
              </span>
              <span className="bin__label">dust{b.id}</span>
              <span className="bin__state">{full ? "FULL · 0" : `${b.level}% · 1`}</span>
            </button>
          );
        })}
      </div>

      <div className="gb__log">
        <p className="eyebrow">Sensor log</p>
        <ul>
          {log.map((l, i) => (
            <li key={i}><span className="muted">{l.t}</span> {l.text}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function Reports() {
  const [reports, setReports] = useState(startReports);
  const [workers, setWorkers] = useState(startWorkers);
  const [form, setForm] = useState({ location: "", comment: "" });
  const [pick, setPick] = useState({});

  const submit = (e) => {
    e.preventDefault();
    if (!form.location.trim()) return;
    setReports((r) => [{ id: Date.now(), location: form.location.trim(), comment: form.comment.trim() || "No comment", by: "you", status: "New", worker: null }, ...r]);
    setForm({ location: "", comment: "" });
  };

  const assign = (rid) => {
    const wid = Number(pick[rid]);
    const w = workers.find((x) => x.id === wid);
    if (!w) return;
    setReports((r) => r.map((x) => (x.id === rid ? { ...x, status: "In work", worker: w.name, workerId: w.id } : x)));
    setWorkers((ws) => ws.map((x) => (x.id === wid ? { ...x, status: "In Work" } : x)));
  };

  const complete = (rid) => {
    const rep = reports.find((x) => x.id === rid);
    setReports((r) => r.map((x) => (x.id === rid ? { ...x, status: "Completed" } : x)));
    setWorkers((ws) => ws.map((x) => (x.id === rep.workerId ? { ...x, status: "Free" } : x)));
  };

  const free = workers.filter((w) => w.status === "Free");

  return (
    <div className="gb-rep">
      <form className="gb-rep__form card" onSubmit={submit}>
        <p className="eyebrow">Citizen: report garbage</p>
        <div className="photo-drop" aria-hidden="true">📷 Photo (camera in the real app)</div>
        <input placeholder="Location, e.g. Mahendrapool" value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })} required />
        <input placeholder="Comment (optional)" value={form.comment} onChange={(e) => setForm({ ...form, comment: e.target.value })} />
        <button className="btn btn--small">Upload report</button>
      </form>

      <div className="gb-rep__list">
        <p className="eyebrow">Admin: uploads</p>
        {reports.map((r) => (
          <div key={r.id} className={`report report--${r.status.replace(" ", "").toLowerCase()}`}>
            <div>
              <strong>{r.location}</strong>
              <p className="small muted">{r.comment} · by {r.by}</p>
              {r.worker && <p className="small">Worker: {r.worker}</p>}
            </div>
            <div className="report__act">
              <span className="tag">{r.status}</span>
              {r.status === "New" && (
                free.length ? (
                  <span className="row">
                    <select value={pick[r.id] || ""} onChange={(e) => setPick({ ...pick, [r.id]: e.target.value })} aria-label="Choose worker">
                      <option value="">Worker…</option>
                      {free.map((w) => <option key={w.id} value={w.id}>{w.name}</option>)}
                    </select>
                    <button className="btn btn--small" onClick={() => assign(r.id)} disabled={!pick[r.id]}>Assign</button>
                  </span>
                ) : <span className="small muted">All workers busy</span>
              )}
              {r.status === "In work" && <button className="btn btn--small btn--ghost" onClick={() => complete(r.id)}>Complete work</button>}
            </div>
          </div>
        ))}
        <div className="workers">
          {workers.map((w) => (
            <span key={w.id} className={`worker ${w.status === "Free" ? "is-free" : ""}`}>{w.name} · {w.status}</span>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function GarbageDemo() {
  const [tab, setTab] = useState("bins");
  return (
    <div>
      <div className="tabs" role="tablist">
        <button role="tab" aria-selected={tab === "bins"} className={tab === "bins" ? "is-on" : ""} onClick={() => setTab("bins")}>Sensor simulator</button>
        <button role="tab" aria-selected={tab === "reports"} className={tab === "reports" ? "is-on" : ""} onClick={() => setTab("reports")}>Citizen reports</button>
      </div>
      {tab === "bins" ? <Bins /> : <Reports />}
    </div>
  );
}
