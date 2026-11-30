import express from "express";
import cors from "cors";

import { generateChatResponse } from "../../../packages/ai-core/src/chat/chat.service.js";
import { success } from "zod";

const app = express();
const PORT = 5000;

app.use(
  cors({
    origin: "http://localhost:5173",
  }),
);

app.use(express.json({ limit: "1mb" }));

app.get("/api/health", (req, res) => {
  res.json({
    success: true,
    message: "TeamDesk AI API is running",
  });
});

app.post("/api/chat", async (req, res) => {
  try {
    const { message } = req.body;

    if (!message) {
      return res.status(400).json({
        success: false,
        message: "Please provide a valid message",
      });
    }

    const aiResponse = await generateChatResponse(message);
    return res.status(200).json({
      success: true,
      message: "Response generated successfully !",
      data: {
        userMessage: message,
        aiResponse,
      },
    });
  } catch (error) {
    console.error(`TeamDesk AI error:`, error.message);
    return res.status(500).json({
      success: false,
      message: "Failed to generate AI response",
    });
  }
});

app.listen(PORT, () => {
  console.log(`TeamDesk AI running on http://localhost:${PORT}`);
});
