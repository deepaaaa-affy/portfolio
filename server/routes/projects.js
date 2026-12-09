const express = require("express");
const mongoose = require("mongoose");
const Project = require("../models/Project");
const fallbackProjects = require("../data/projects");

const router = express.Router();
const dbReady = () => mongoose.connection.readyState === 1;

// GET /api/projects  → all projects, sorted
router.get("/", async (req, res, next) => {
  try {
    if (!dbReady()) return res.json(fallbackProjects);
    const projects = await Project.find().sort({ order: 1 }).lean();
    // Empty database (not seeded yet)? Show the built-in list instead of nothing.
    res.json(projects.length ? projects : fallbackProjects);
  } catch (err) {
    next(err);
  }
});

// GET /api/projects/:slug  → one project
router.get("/:slug", async (req, res, next) => {
  try {
    const project = dbReady()
      ? await Project.findOne({ slug: req.params.slug }).lean()
      : fallbackProjects.find((p) => p.slug === req.params.slug);
    if (!project) return res.status(404).json({ error: "Project not found" });
    res.json(project);
  } catch (err) {
    next(err);
  }
});

module.exports = router;
