// Copies data/projects.js into MongoDB. Run: npm run seed
const dns = require("dns");
dns.setServers(["8.8.8.8", "1.1.1.1"]);
require("dotenv").config();
const mongoose = require("mongoose");
const Project = require("./models/Project");
const projects = require("./data/projects");

(async () => {
  if (!process.env.MONGO_URI) {
    console.error("Set MONGO_URI in server/.env first.");
    process.exit(1);
  }
  await mongoose.connect(process.env.MONGO_URI);
  for (const p of projects) {
    await Project.findOneAndUpdate({ slug: p.slug }, p, { upsert: true, new: true });
    console.log("✓", p.title);
  }
  console.log(`Seeded ${projects.length} projects.`);
  await mongoose.disconnect();
})().catch((err) => {
  console.error(err);
  process.exit(1);
});
