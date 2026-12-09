import { useMemo, useState } from "react";

// In-browser version of GharKhoj (the real app is Flutter + Firebase).
// Tenant: search, filter, sort, request a booking. Owner: approve or reject.
// Like the real app, the owner's phone appears only after approval.

const PROPERTIES = [
  { id: 1, title: "Sunny 2BHK flat", location: "Baneshwor, Kathmandu", price: 22000, type: "Flat", owner: "Sharmila K.", phone: "98XXXXXX01 (demo)", hue: 18 },
  { id: 2, title: "Single room near college", location: "Kirtipur", price: 6500, type: "Room", owner: "Bikash S.", phone: "98XXXXXX02 (demo)", hue: 140 },
  { id: 3, title: "Family house with garden", location: "Bhaisepati, Lalitpur", price: 38000, type: "House", owner: "Anita R.", phone: "98XXXXXX03 (demo)", hue: 260 },
  { id: 4, title: "1BHK with balcony", location: "Lakeside, Pokhara", price: 15000, type: "Flat", owner: "Gopal T.", phone: "98XXXXXX04 (demo)", hue: 200 },
  { id: 5, title: "Two rooms + kitchen", location: "Damauli, Tanahun", price: 9000, type: "Room", owner: "Sunita P.", phone: "98XXXXXX05 (demo)", hue: 40 },
];

const rs = (n) => "Rs " + n.toLocaleString("en-IN");

function House({ hue }) {
  return (
    <div className="gk-img" style={{ "--h": hue }}>
      <svg viewBox="0 0 120 70" aria-hidden="true">
        <rect x="0" y="52" width="120" height="18" fill="hsl(var(--h) 30% 78%)" />
        <rect x="34" y="28" width="52" height="30" rx="2" fill="#fff" opacity=".92" />
        <path d="M28 30 60 10l32 20z" fill="hsl(var(--h) 45% 45%)" />
        <rect x="54" y="40" width="12" height="18" fill="hsl(var(--h) 40% 40%)" />
        <rect x="40" y="35" width="9" height="8" fill="hsl(var(--h) 60% 85%)" />
        <rect x="71" y="35" width="9" height="8" fill="hsl(var(--h) 60% 85%)" />
        <circle cx="100" cy="16" r="7" fill="#ffd27a" />
      </svg>
    </div>
  );
}

export default function GharKhojDemo() {
  const [tab, setTab] = useState("explore");
  const [q, setQ] = useState("");
  const [max, setMax] = useState(40000);
  const [sort, setSort] = useState("low");
  const [open, setOpen] = useState(null);
  const [bookings, setBookings] = useState([]); // {id, propertyId, status}
  const [sold, setSold] = useState([]);
  const [toast, setToast] = useState("");

  const flash = (m) => {
    setToast(m);
    setTimeout(() => setToast(""), 1800);
  };

  const list = useMemo(() => {
    const term = q.trim().toLowerCase();
    return PROPERTIES.filter((p) => !sold.includes(p.id))
      .filter((p) => p.price <= max)
      .filter((p) => !term || p.title.toLowerCase().includes(term) || p.location.toLowerCase().includes(term))
      .sort((a, b) => (sort === "low" ? a.price - b.price : b.price - a.price));
  }, [q, max, sort, sold]);

  const bookingFor = (pid) => bookings.find((b) => b.propertyId === pid);
  const request = (pid) => {
    setBookings((b) => [...b, { id: Date.now(), propertyId: pid, status: "Pending" }]);
    flash("Booking request sent");
  };
  const setStatus = (id, status) => {
    setBookings((b) => b.map((x) => (x.id === id ? { ...x, status } : x)));
    flash(`Request ${status.toLowerCase()}`);
  };

  const pending = bookings.filter((b) => b.status === "Pending").length;
  const prop = open && PROPERTIES.find((p) => p.id === open);

  return (
    <div className="gk-wrap">
      <div className="gk-side">
        <p className="eyebrow">Try this</p>
        <ol className="small">
          <li>Search or filter homes in <strong>Explore</strong>.</li>
          <li>Open one and press <strong>Request booking</strong>.</li>
          <li>Switch to the <strong>Owner</strong> tab and approve it.</li>
          <li>Back in <strong>Bookings</strong>, the owner's phone is now visible.</li>
        </ol>
        <p className="small muted">Real app: Flutter, Firebase Auth, Cloud Firestore, three roles (tenant, owner, admin).</p>
      </div>

      <div className="phone">
        <div className="phone__notch" />
        <div className="phone__screen">
          <header className="gk-head">
            {prop && tab === "explore" ? (
              <button className="gk-back" onClick={() => setOpen(null)} aria-label="Back">←</button>
            ) : null}
            <span>{tab === "owner" ? "Owner dashboard" : tab === "bookings" ? "My bookings" : prop ? "Details" : "GharKhoj"}</span>
          </header>

          <div className="gk-body">
            {tab === "explore" && !prop && (
              <>
                <input className="gk-input" placeholder="Search title or location" value={q} onChange={(e) => setQ(e.target.value)} />
                <div className="gk-filters">
                  <label className="small">
                    Max {rs(max)}
                    <input type="range" min="5000" max="40000" step="1000" value={max} onChange={(e) => setMax(Number(e.target.value))} />
                  </label>
                  <select value={sort} onChange={(e) => setSort(e.target.value)} aria-label="Sort">
                    <option value="low">Price ↑</option>
                    <option value="high">Price ↓</option>
                  </select>
                </div>
                {list.length === 0 && <p className="small muted gk-empty">No homes match. Try a higher price.</p>}
                {list.map((p) => (
                  <button key={p.id} className="gk-card" onClick={() => setOpen(p.id)}>
                    <House hue={p.hue} />
                    <span className="gk-card__info">
                      <strong>{p.title}</strong>
                      <span className="small muted">{p.location}</span>
                      <span className="gk-row">
                        <span className="gk-price">{rs(p.price)}<small>/mo</small></span>
                        <span className="gk-verified">✓ Verified owner</span>
                      </span>
                    </span>
                  </button>
                ))}
              </>
            )}

            {tab === "explore" && prop && (
              <div className="gk-detail">
                <House hue={prop.hue} />
                <h4>{prop.title}</h4>
                <p className="small muted">{prop.location} · {prop.type}</p>
                <p className="gk-price gk-price--big">{rs(prop.price)}<small>/month</small></p>
                <p className="small">Owner: {prop.owner} <span className="gk-verified">✓ Verified</span></p>
                <p className="small muted">No broker, no commission. Talk to the owner directly once they accept.</p>
                {bookingFor(prop.id) ? (
                  <p className={`gk-status gk-status--${bookingFor(prop.id).status.toLowerCase()}`}>Request {bookingFor(prop.id).status.toLowerCase()}</p>
                ) : (
                  <button className="gk-btn" onClick={() => request(prop.id)}>Request booking</button>
                )}
              </div>
            )}

            {tab === "bookings" && (
              <>
                {bookings.length === 0 && <p className="small muted gk-empty">No bookings yet. Request one from Explore.</p>}
                {bookings.map((b) => {
                  const p = PROPERTIES.find((x) => x.id === b.propertyId);
                  return (
                    <div key={b.id} className="gk-book">
                      <strong>{p.title}</strong>
                      <span className="small muted">{p.location}</span>
                      <span className={`gk-status gk-status--${b.status.toLowerCase()}`}>{b.status}</span>
                      {b.status === "Approved" ? (
                        <span className="small">📞 Owner: {p.owner}, {p.phone}</span>
                      ) : (
                        <span className="small muted">🔒 Phone shown after approval</span>
                      )}
                    </div>
                  );
                })}
              </>
            )}

            {tab === "owner" && (
              <>
                <div className="gk-statsrow">
                  <span><strong>{PROPERTIES.length - sold.length}</strong>listed</span>
                  <span><strong>{pending}</strong>pending</span>
                  <span><strong>{bookings.filter((b) => b.status === "Approved").length}</strong>approved</span>
                </div>
                {bookings.length === 0 && <p className="small muted gk-empty">No requests yet. Request a booking as a tenant first.</p>}
                {bookings.map((b) => {
                  const p = PROPERTIES.find((x) => x.id === b.propertyId);
                  return (
                    <div key={b.id} className="gk-book">
                      <strong>{p.title}</strong>
                      <span className="small muted">Request from a tenant</span>
                      {b.status === "Pending" ? (
                        <span className="gk-row">
                          <button className="gk-btn gk-btn--sm" onClick={() => setStatus(b.id, "Approved")}>Approve</button>
                          <button className="gk-btn gk-btn--sm gk-btn--ghost" onClick={() => setStatus(b.id, "Rejected")}>Reject</button>
                        </span>
                      ) : (
                        <span className="gk-row">
                          <span className={`gk-status gk-status--${b.status.toLowerCase()}`}>{b.status}</span>
                          {b.status === "Approved" && !sold.includes(p.id) && (
                            <button className="gk-btn gk-btn--sm gk-btn--ghost" onClick={() => { setSold((s) => [...s, p.id]); flash("Marked as sold"); }}>Mark sold</button>
                          )}
                        </span>
                      )}
                    </div>
                  );
                })}
              </>
            )}
          </div>

          {toast && <div className="gk-toast">{toast}</div>}

          <nav className="gk-nav">
            {[
              ["explore", "🏠", "Explore"],
              ["bookings", "📋", "Bookings"],
              ["owner", "🔑", "Owner"],
            ].map(([id, ico, label]) => (
              <button key={id} className={tab === id ? "is-on" : ""} onClick={() => { setTab(id); if (id !== "explore") setOpen(null); }}>
                <span>{ico}</span>
                {label}
                {id === "owner" && pending > 0 && <i className="gk-badge">{pending}</i>}
              </button>
            ))}
          </nav>
        </div>
      </div>
    </div>
  );
}
