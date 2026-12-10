
import {
  createConversation,
} from "../../../../../packages/database/repositories/chat.repository.js";

export const createNewConversation = async (req, res) => {
  try {
    const { userId, tenantId } = req.user;
    const { title } = req.body || {};

    if (!userId || !tenantId) {
      return res.status(403).json({
        success: false,
        message: "User or tenant information not found",
      });
    }

    const conversation = await createConversation({
      tenantId,
      userId,
      title: title?.trim() || "New Conversation",
    });

    return res.status(201).json({
      success: true,
      message: "Conversation created successfully",
      conversation,
    });
  } catch (error) {
    console.error("Create Conversation Error:", error);

    return res.status(500).json({
      success: false,
      message: error.message || "Unable to create conversation",
    });
  }
};
