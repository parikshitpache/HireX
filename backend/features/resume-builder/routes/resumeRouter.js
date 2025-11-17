import express from "express";
import { isAuthenticated } from "../../../middlewares/auth.js";
import {
  createResume,
  getMyResumes,
  getResumeById,
  updateResume,
  deleteResume,
  enhanceResume,
  generateAISummary,
  improveDescription,
} from "../controllers/resumeController.js";

const router = express.Router();

// Test endpoint - no auth required
router.get("/test", (req, res) => {
  res.json({ success: true, message: "Resume API is working" });
});

// AI Enhancement endpoints - require authentication
router.post("/enhance", isAuthenticated, enhanceResume);
router.post("/enhanceWithAI", isAuthenticated, enhanceResume);
router.post("/generate-summary", isAuthenticated, generateAISummary);
router.post("/generateSummary", isAuthenticated, generateAISummary);
router.post("/improve-description", isAuthenticated, improveDescription);
router.post("/improveText", isAuthenticated, improveDescription);

// CRUD routes - require authentication  
router.post("/create", isAuthenticated, createResume);
router.get("/my-resumes", isAuthenticated, getMyResumes);
router.put("/:id", isAuthenticated, updateResume);
router.delete("/:id", isAuthenticated, deleteResume);
router.get("/:id", isAuthenticated, getResumeById);

export default router;