import express from "express";
import {
  createResource,
  deleteResource,
  getAllResources,
  updateResource,
} from "../controllers/resourcesController";
import { requireAdmin, requireAuth } from "../middleware/auth";

const router = express.Router();

router.get("/", getAllResources);
router.post("/", requireAuth, requireAdmin, createResource);
router.patch("/:id", requireAuth, requireAdmin, updateResource);
router.delete("/:id", requireAuth, requireAdmin, deleteResource);

export default router;
