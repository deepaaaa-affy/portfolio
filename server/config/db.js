const dns = require("dns");
dns.setServers(["8.8.8.8", "1.1.1.1"]);
const mongoose = require("mongoose");

// Returns true when connected, false when running without a database.
async function connectDB() {
  const uri = process.env.MONGO_URI;
  if (!uri) {
    console.warn(
      "⚠  MONGO_URI not set: running with built-in data (messages kept in memory).",
    );
    return false;
  }
  try {
    await mongoose.connect(uri);
    console.log("✓ MongoDB connected");
    return true;
  } catch (err) {
    console.error("✗ MongoDB connection failed:", err.message);
    console.warn("⚠  Continuing with built-in data.");
    return false;
  }
}

module.exports = connectDB;
