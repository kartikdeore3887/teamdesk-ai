import express from "express";
import {
  getMemories,
  updateMemoryController,
  deleteMemoryController,
} from "./memory.controller.js";
import { authenticate } from "../../middleware/auth.middleware.js";

const router = express.Router();

// GET /memories
router.get("/", authenticate, getMemories);
router.patch("/:id", authenticate, updateMemoryController);
router.delete("/:id", authenticate, deleteMemoryController);

export default router;