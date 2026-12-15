
import express from "express";
import { sendMessage } from "./chat.controller.js";
import { authenticate } from "../../middleware/auth.middleware.js";
import { validateChat } from "./chat.validation.js"

const router = express.Router();

router.post("/", authenticate, validateChat, sendMessage);

export default router;
