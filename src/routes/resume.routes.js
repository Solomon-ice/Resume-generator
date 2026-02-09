import express from "express";
import {
  createResume,
  getUserResumes,
  getResumeById,
  updateResume,
  deleteResume,
} from "../controllers/resume.controller.js";

import protect from "../middlewares/auth.middleware.js";

const router = express.Router();

// All routes below require authentication
router.use(protect);

// Create a new resume
router.post("/", createResume);

// Get all resumes for logged-in user
router.get("/", getUserResumes);

// Get a single resume by ID
router.get("/:id", getResumeById);

// Update a resume
router.put("/:id", updateResume);

// Delete a resume
router.delete("/:id", deleteResume);

export default router;
