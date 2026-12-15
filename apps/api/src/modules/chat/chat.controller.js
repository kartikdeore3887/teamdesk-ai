
import { processMessage } from "./chat.service.js";

export const sendMessage = async (req, res) => {
  const { message, conversationId, mode } = req.body;

  const { userId, tenantId } = req.user;

  if (!message?.trim() || !conversationId) {
    return res.status(400).json({
      success: false,
      message: "Please send a valid message",
    });
  }

  if (!tenantId) {
    return res.status(403).json({
      success: false,
      message: "Tenant information not found",
    });
  }

  try {
    const response = await processMessage({
      message,
      tenantId,
      userId,
      conversationId,
      mode
    });

    return res.status(200).json({
      success: true,
      message: response,
    });
  } catch (error) {
    console.error("Chat Controller Error:", error);

    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
