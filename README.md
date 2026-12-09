# Deepa Wagle · Portfolio (MERN)

A responsive portfolio built with **MongoDB, Express, React (Vite) and Node**.
Each project has a **working demo inside the page** (press "Run live demo"):

| Project | What the demo does |
|---|---|
| PS Car Care | Pick a service → date & time → details → booking confirmed; the booking then shows in the **Admin portal** tab |
| Smart Garbage Monitoring | Sensor simulator with 10 bins (`dust1`…`dust10`, 1 = empty, 0 = full), auto simulation, collection truck at 7 full bins, sensor log; plus citizen reports → assign worker → complete |
| GharKhoj | Phone-style app: search / filter / sort homes, request booking, approve as owner, owner phone revealed after approval |

Other features: light/dark mode, scroll animations, typewriter roles, mobile menu,
resume download, and a contact form that saves messages to MongoDB.

```
deepa-portfolio/
├── client/                React + Vite front end
│   ├── public/Deepa_Wagle_Resume.pdf
│   └── src/
│       ├── data/profile.js    ← all your text (about, skills, experience)
│       ├── data/projects.js   ← fallback copy of the project list
│       ├── components/        Navbar, Hero, About, Skills, Projects, Experience, Contact…
│       └── demos/             CarCareDemo, GarbageDemo, GharKhojDemo
└── server/                Express + Mongoose API
    ├── data/projects.js       ← project list (edit links here)
    ├── models/                Project, Message
    ├── routes/                /api/projects, /api/messages
    └── seed.js                copies projects into MongoDB
```

## 1. Run it on your laptop

Needs Node.js 18 or newer.

```bash
cd deepa-portfolio
npm run install-all

cp server/.env.example server/.env     # Windows: copy server\.env.example server\.env
cp client/.env.example client/.env     # Windows: copy client\.env.example client\.env
```

Open `client/.env` and set your email:

```
VITE_CONTACT_EMAIL=your email here
```

Open `server/.env` and paste your MongoDB Atlas connection string into `MONGO_URI`
(the same kind you used for PS Car Care). Then:

```bash
npm run seed    # once: puts the 3 projects into MongoDB
npm run dev     # API on :5000, site on http://localhost:5173
```

No database yet? Leave `MONGO_URI` empty: the site still works with the built-in
project list, and contact messages are kept in memory until the server restarts.

## 2. Edit your content

- Text, skills, experience, links → `client/src/data/profile.js`
- Projects → `server/data/projects.js` (then `npm run seed` again), and copy the same
  change into `client/src/data/projects.js` (used if the API is down)
- **Add your live links:** fill `liveUrl` (e.g. your PS Car Care Vercel URL) and `repoUrl`
  (GitHub). "Visit site" and "Code" buttons appear automatically when they're set.
- Colours → the variables at the top of `client/src/styles.css`

### Add real screenshots (PS Car Care, GharKhoj)
The Smart Garbage card already shows 3 real screenshots. For the other two:
1. Take 2–4 screenshots (PNG or JPG, ideally 1440×900 for websites; phone-size for GharKhoj).
2. Put them in `client/public/screenshots/carcare/` or `client/public/screenshots/gharkhoj/`.
3. List them under `screenshots` for that project in **both** `client/src/data/projects.js`
   and `server/data/projects.js`:
   ```js
   screenshots: [
     { src: "/screenshots/carcare/home.jpg", caption: "Home page" },
     { src: "/screenshots/carcare/booking.jpg", caption: "Booking flow" },
   ],
   ```
4. Run `npm run seed` again if you use MongoDB.
A card with screenshots shows the gallery; without them it shows the drawn preview.
A `videoUrl` (e.g. an unlisted YouTube screen recording) adds a "Watch video" button.

## 3. Read contact messages

```bash
curl http://localhost:5000/api/messages -H "x-admin-key: <ADMIN_KEY from server/.env>"
```
Or open the `messages` collection in MongoDB Atlas.

## 4. Deploy

**Option A: one service on Render (simplest).**
New Web Service from your GitHub repo →
Build command `npm run build && npm install --prefix server` →
Start command `npm start` →
Environment: `MONGO_URI`, `ADMIN_KEY`, and `VITE_CONTACT_EMAIL`.
Express serves the built React site and the API from one URL.

**Option B: Vercel + Render (like PS Car Care).**
- Render (API): root directory `server`, start `npm start`, env `MONGO_URI`, `ADMIN_KEY`,
  `CLIENT_URL=https://your-portfolio.vercel.app`
- Vercel (site): root directory `client`, framework Vite, env
  `VITE_API_URL=https://your-api.onrender.com` and `VITE_CONTACT_EMAIL`

## API

| Method | Route | Notes |
|---|---|---|
| GET | `/api/health` | server + database status |
| GET | `/api/projects` | all projects |
| GET | `/api/projects/:slug` | one project |
| POST | `/api/messages` | `{ name, email, message }`, validated, rate-limited, honeypot spam check |
| GET | `/api/messages` | needs `x-admin-key` header |
