import express from "express";
import {
  createOpportunity,
  deleteOpportunity,
  getAllOpportunities,
  updateOpportunity,
} from "../controllers/opportunitiesController";
import { requireAdmin, requireAuth } from "../middleware/auth";

const router = express.Router();

router.get("/", getAllOpportunities);
router.post("/", requireAuth, requireAdmin, createOpportunity);
router.patch("/:id", requireAuth, requireAdmin, updateOpportunity);
router.delete("/:id", requireAuth, requireAdmin, deleteOpportunity);

export default router;
