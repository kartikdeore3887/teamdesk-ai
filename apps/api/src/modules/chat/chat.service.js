
import { runHRAgent } from "../../../../../packages/ai-core/src/agents/hr.agent.js";

import { generateRagChatResponse } from "../../../../../packages/ai-core/src/services/rag-chat.service.js";

import { generateChatResponse } from "../../../../../packages/ai-core/src/chat/chat.service.js";

import { classifyChatMode } from "../../../../../packages/ai-core/src/chat/mode-router.js";

import {
  getConversationMessages,
} from "../../../../../packages/database/repositories/chat.repository.js";

export const processMessage = async ({
  message,
  tenantId,
  userId,
  conversationId,
}) => {
  if (!message?.trim()) {
    throw new Error("Message is required");
  }

  // 1. Get conversation history for AI mode classification
  const history = await getConversationMessages({
    tenantId,
    userId,
    conversationId,
  });

  // 2. Let AI select the appropriate mode
  const routing = await classifyChatMode({
    message,
    conversationHistory: history,
  });

  const { mode, reason } = routing;

  console.log("AI Selected Mode:", mode);
  console.log("AI Routing Reason:", reason);

  // 3. Execute the selected agent
  let response;

  switch (mode) {
    case "general":
      response = await generateChatResponse({
        message,
        tenantId,
        userId,
        conversationId,
      });
      break;

    case "rag":
      response = await generateRagChatResponse({
        tenantId,
        userId,
        conversationId,
        query: message,
      });
      break;

    case "hr":
      response = await runHRAgent({
        message,
        tenantId,
        userId,
        conversationId,
      });
      break;

    default:
      throw new Error("Unsupported AI chat mode");
  }

  return {
    mode,
    reason,
    response:
      typeof response === "string"
        ? response
        : response?.answer ?? response,
  };
};
