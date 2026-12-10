
import { runHRAgent } from "../../../../../packages/ai-core/src/agents/hr.agent.js";

export const processMessage = async ({
  message,
  tenantId,
  userId,
  conversationId,
}) => {
  const aiResponse = await runHRAgent({
    message,
    tenantId,
    userId,
    conversationId,
  });

  return aiResponse;
};
