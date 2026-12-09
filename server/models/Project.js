const mongoose = require("mongoose");

const projectSchema = new mongoose.Schema(
  {
    slug: { type: String, required: true, unique: true },
    title: { type: String, required: true },
    subtitle: String,
    year: String,
    category: String,
    description: String,
    highlights: [String],
    tech: [String],
    demo: String, // which in-browser demo to open: carcare | garbage | gharkhoj
    liveUrl: String,
    videoUrl: String,
    screenshots: [{ src: String, caption: String }],
    repoUrl: String,
    accent: String,
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Project", projectSchema);
