import { runHRAgent } from "../../../../../packages/ai-core/src/agents/hr.agent.js";
import { generateRagChatResponse } from "../../../../../packages/ai-core/src/services/rag-chat.service.js";
import { generateChatResponse } from "../../../../../packages/ai-core/src/chat/chat.service.js";

export const processMessage = async ({
  message,
  tenantId,
  userId,
  conversationId,
  mode = "hr",
}) => {
 if (mode === "general") {
  return await generateChatResponse({
    message,
    tenantId,
    userId,
    conversationId,
  });
}
  if (mode === "rag") {
    return await generateRagChatResponse({
      tenantId,
      userId,
      conversationId,
      query: message,
    });
  } else {
    return await runHRAgent({
      message,
      tenantId,
      userId,
      conversationId,
    });
  }
};
