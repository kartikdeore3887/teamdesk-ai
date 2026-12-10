
import express from "express";

import authRoutes from "./auth.routes.js";
import conversationRoutes from "../modules/conversation/conversation.routes.js";
import chatRoutes from "../modules/chat/chat.routes.js";

const router = express.Router();

router.get("/health", (req, res) => {
  res.json({
    success: true,
    message: "TeamDesk AI API is running",
  });
});

router.use("/auth", authRoutes);
router.use("/conversations", conversationRoutes);
router.use("/chat", chatRoutes);

export default router;
