import { createConversation } from "./database/repositories/chat.repository.js";

const conversation = await createConversation({
  tenantId: "tenant_101",
  userId: "user_101",
  title: "Long Term Memory Test",
});

// console.log("New Conversation:", conversation);

import { runHRAgent } from "./ai-core/src/agents/hr.agent.js";

const response = await runHRAgent({
  message: "which programming language do I prefer?",
  tenantId: "tenant_101",
  userId: "user_101",
  conversationId: "6b0fb9d3468f72f1f2897cf7",
});

console.log("Agent Response:", response);