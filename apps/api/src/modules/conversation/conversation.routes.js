
import express from "express";

import {
  createNewConversation,
} from "./conversation.controller.js";

import {
  authenticate,
} from "../../middleware/auth.middleware.js";

const router = express.Router();

router.post("/", authenticate, createNewConversation);

export default router;
