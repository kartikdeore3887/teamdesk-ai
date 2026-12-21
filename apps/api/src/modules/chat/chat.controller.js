
import { processMessage } from "./chat.service.js";

export const sendMessage = async (req, res) => {
  const { message, conversationId } = req.body;
  const { userId, tenantId } = req.user;

  // 1. Validate request
  if (!message?.trim() || !conversationId) {
    return res.status(400).json({
      success: false,
      message: "Please send a valid message",
    });
  }

  // 2. Validate tenant
  if (!tenantId) {
    return res.status(403).json({
      success: false,
      message: "Tenant information not found",
    });
  }

  try {
    // 3. Backend AI automatically selects the mode
    const result = await processMessage({
      message: message.trim(),
      tenantId,
      userId,
      conversationId,
    });

    // 4. Send AI response
    return res.status(200).json({
      success: true,
      mode: result.mode,
      reason: result.reason,
      message: result.response,
    });
  } catch (error) {
    console.error("Chat Controller Error:", error);

    return res.status(500).json({
      success: false,
      message: error.message || "Something went wrong",
    });
  }
};
