require("dotenv").config();
const path = require("path");
const fs = require("fs");
const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const connectDB = require("./config/db");

const app = express();
const PORT = process.env.PORT || 5000;

// ---------- middleware ----------
const allowed = (process.env.CLIENT_URL || "")
  .split(",")
  .map((s) => s.trim())
  .filter(Boolean);
app.use(cors(allowed.length ? { origin: allowed } : {}));
app.use(express.json({ limit: "20kb" }));
app.set("trust proxy", 1); // correct client IP behind Render/Vercel proxies

// ---------- API routes ----------
app.get("/api/health", (req, res) =>
  res.json({ ok: true, database: mongoose.connection.readyState === 1 ? "connected" : "not connected" })
);
app.use("/api/projects", require("./routes/projects"));
app.use("/api/messages", require("./routes/messages"));
app.use("/api", (req, res) => res.status(404).json({ error: "Not found" }));

// ---------- serve the built React app (one-server deploy) ----------
const clientDist = path.join(__dirname, "..", "client", "dist");
if (fs.existsSync(clientDist)) {
  app.use(express.static(clientDist));
  app.get("*", (req, res) => res.sendFile(path.join(clientDist, "index.html")));
}

// ---------- errors ----------
// eslint-disable-next-line no-unused-vars
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ error: "Something went wrong on the server." });
});

connectDB().then(() => {
  app.listen(PORT, () => console.log(`✓ API running on http://localhost:${PORT}`));
});
