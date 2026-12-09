const express = require("express");
const mongoose = require("mongoose");
const Message = require("../models/Message");

const router = express.Router();
const dbReady = () => mongoose.connection.readyState === 1;
const memoryMessages = []; // used only when there is no database

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Very small rate limit: 5 messages per IP per 10 minutes.
const hits = new Map();
function rateLimit(req, res, next) {
  const now = Date.now();
  const windowMs = 10 * 60 * 1000;
  const list = (hits.get(req.ip) || []).filter((t) => now - t < windowMs);
  if (list.length >= 5) {
    return res.status(429).json({ error: "Too many messages. Please try again later." });
  }
  list.push(now);
  hits.set(req.ip, list);
  next();
}

// POST /api/messages  → save a contact-form message
router.post("/", rateLimit, async (req, res, next) => {
  try {
    const name = String(req.body.name || "").trim();
    const email = String(req.body.email || "").trim();
    const message = String(req.body.message || "").trim();
    const website = String(req.body.website || ""); // hidden honeypot field

    if (website) return res.status(201).json({ ok: true }); // a bot filled it: pretend success
    if (!name || !email || !message) {
      return res.status(400).json({ error: "Please fill in your name, email and message." });
    }
    if (!EMAIL_RE.test(email)) return res.status(400).json({ error: "Please enter a valid email." });
    if (message.length > 2000) return res.status(400).json({ error: "Message is too long." });

    if (dbReady()) {
      await Message.create({ name, email, message });
    } else {
      memoryMessages.unshift({ name, email, message, createdAt: new Date() });
    }
    res.status(201).json({ ok: true, message: "Thanks! I'll get back to you soon." });
  } catch (err) {
    next(err);
  }
});

// GET /api/messages  → read messages (needs header x-admin-key)
router.get("/", async (req, res, next) => {
  try {
    if (!process.env.ADMIN_KEY || req.get("x-admin-key") !== process.env.ADMIN_KEY) {
      return res.status(401).json({ error: "Unauthorized" });
    }
    const list = dbReady()
      ? await Message.find().sort({ createdAt: -1 }).lean()
      : memoryMessages;
    res.json(list);
  } catch (err) {
    next(err);
  }
});

module.exports = router;
