const express = require("express");
const router = express.Router();

const {
  getProjects,
  addProject,
  deleteProject,
  updateProject   // ✅ ADD THIS
} = require("../controllers/projectController");


// GET ALL PROJECTS
router.get("/", getProjects);

// ADD PROJECT
router.post("/", addProject);

// DELETE PROJECT
router.delete("/:id", deleteProject);

// UPDATE PROJECT
router.put("/:id", updateProject);

module.exports = router;