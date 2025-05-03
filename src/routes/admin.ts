import express from "express";
import { getAdminStats } from "../controllers/adminController";
import { requireAdmin, requireAuth } from "../middleware/auth";

const router = express.Router();

router.get("/stats", requireAuth, requireAdmin, getAdminStats);

export default router;
