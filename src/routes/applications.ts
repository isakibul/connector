import express from "express";
import {
  deleteApplication,
  getAllApplications,
  submitApplication,
  updateApplicationStatus,
} from "../controllers/applicationsController";
import { requireAdmin, requireAuth } from "../middleware/auth";

const router = express.Router();

router.post("/", submitApplication);
router.get("/", requireAuth, requireAdmin, getAllApplications);
router.patch("/:id/status", requireAuth, requireAdmin, updateApplicationStatus);
router.delete("/:id", requireAuth, requireAdmin, deleteApplication);

export default router;
