
import { retrieveRelevantChunks } from "./retrieval.service.js";
import { generateAnswer } from "./answer-generation.service.js";

import {
  getConversationById,
  getConversationMessages,
  saveMessage,
} from "../../../database/repositories/chat.repository.js";

// Build contextual query using recent conversation history
const buildContextualQuery = (history, currentQuery) => {
  const recentHistory = history.slice(-6);

  if (recentHistory.length === 0) {
    return currentQuery;
  }

  const conversationContext = recentHistory
    .map((item) => {
      const role =
        item.role === "assistant" ? "Assistant" : "User";

      return `${role}: ${item.content}`;
    })
    .join("\n");

  return `
Previous conversation:
${conversationContext}

Current user question:
${currentQuery}
`.trim();
};

export const generateRagChatResponse = async ({
  tenantId,
  query,
  userId,
  conversationId,
}) => {
  if (
    !tenantId ||
    typeof tenantId !== "string" ||
    !tenantId.trim() ||
    !userId ||
    typeof userId !== "string" ||
    !userId.trim() ||
    !conversationId ||
    typeof conversationId !== "string" ||
    !conversationId.trim() ||
    !query ||
    typeof query !== "string" ||
    !query.trim()
  ) {
    throw new Error("Invalid tenant ID, user ID, conversation ID or query");
  }

  const conversation = await getConversationById({
    tenantId: tenantId.trim(),
    userId: userId.trim(),
    conversationId: conversationId.trim(),
  });

  if (!conversation) {
    throw new Error("Conversation not found or access denied");
  }

  // 1. Fetch previous conversation history before saving current message
  const history = await getConversationMessages({
    tenantId: tenantId.trim(),
    userId: userId.trim(),
    conversationId: conversationId.trim(),
  });

  // 2. Build contextual retrieval query
  const contextualQuery = buildContextualQuery(
    history,
    query.trim()
  );

  console.log("RAG Original Query:", query.trim());
  console.log("RAG Contextual Query:", contextualQuery);

  // 3. Save current user message
  await saveMessage({
    tenantId: tenantId.trim(),
    userId: userId.trim(),
    conversationId: conversationId.trim(),
    role: "user",
    content: query.trim(),
  });

  // 4. Retrieve document chunks using conversation context
  const chunks = await retrieveRelevantChunks({
    tenantId: tenantId.trim(),
    query: contextualQuery,
  });

  // 5. Generate answer using original question and retrieved chunks
  const result = await generateAnswer({
    query: query.trim(),
    relevantChunks: chunks,
  });

  if (!result || typeof result.answer !== "string") {
    throw new Error("Invalid AI response");
  }

  // 6. Save assistant response
  await saveMessage({
    tenantId: tenantId.trim(),
    userId: userId.trim(),
    conversationId: conversationId.trim(),
    role: "assistant",
    content: result.answer,
  });

  return result;
};
