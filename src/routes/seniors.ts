import express from "express";
import {
  createSenior,
  deleteSenior,
  getAllSeniors,
  updateSenior,
} from "../controllers/seniorsController";
import { requireAdmin, requireAuth } from "../middleware/auth";

const router = express.Router();

router.get("/", getAllSeniors);
router.post("/", requireAuth, requireAdmin, createSenior);
router.patch("/:id", requireAuth, requireAdmin, updateSenior);
router.delete("/:id", requireAuth, requireAdmin, deleteSenior);

export default router;
