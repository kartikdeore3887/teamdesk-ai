
import { retrieveRelevantChunks } from "./retrieval.service.js";

import {
  generateAnswer,
  generateAnswerStream,
} from "./answer-generation.service.js";

import {
  getConversationById,
  getConversationMessages,
  saveMessage,
} from "../../../database/repositories/chat.repository.js";

import {
  retrieveMemoryContext,
} from "../memory/memory-retrieval.service.js";

// --------------------------------------------------
// Build Contextual Query
// --------------------------------------------------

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

// --------------------------------------------------
// Shared RAG Preparation
// --------------------------------------------------

const prepareRagContext = async ({
  tenantId,
  query,
  userId,
  conversationId,
}) => {
  if (
    !tenantId?.trim() ||
    !userId?.trim() ||
    !conversationId?.trim() ||
    !query?.trim()
  ) {
    throw new Error(
      "Invalid tenant ID, user ID, conversation ID or query"
    );
  }

  const safeTenantId = tenantId.trim();
  const safeUserId = userId.trim();
  const safeConversationId = conversationId.trim();
  const safeQuery = query.trim();

  const conversation = await getConversationById({
    tenantId: safeTenantId,
    userId: safeUserId,
    conversationId: safeConversationId,
  });

  if (!conversation) {
    throw new Error("Conversation not found or access denied");
  }

  const history = await getConversationMessages({
    tenantId: safeTenantId,
    userId: safeUserId,
    conversationId: safeConversationId,
  });

  const contextualQuery = buildContextualQuery(
    history,
    safeQuery
  );

  console.log("RAG Original Query:", safeQuery);

  // Retrieve relevant long-term memories.
  const { context: memoryContext } = await retrieveMemoryContext({
    tenantId: safeTenantId,
    userId: safeUserId,
    query: contextualQuery,
    limit: 5,
    includeOrganization: false,
  });

  await saveMessage({
    tenantId: safeTenantId,
    userId: safeUserId,
    conversationId: safeConversationId,
    role: "user",
    content: safeQuery,
  });

  // Document retrieval remains independent from memory retrieval.
  const chunks = await retrieveRelevantChunks({
    tenantId: safeTenantId,
    query: contextualQuery,
  });

  return {
    tenantId: safeTenantId,
    userId: safeUserId,
    conversationId: safeConversationId,
    query: safeQuery,
    chunks,
    memoryContext,
  };
};

// --------------------------------------------------
// Save Assistant Response
// --------------------------------------------------

const saveAssistantResponse = async ({
  tenantId,
  userId,
  conversationId,
  answer,
}) => {
  await saveMessage({
    tenantId,
    userId,
    conversationId,
    role: "assistant",
    content: answer,
  });
};

// --------------------------------------------------
// Non-Streaming RAG
// --------------------------------------------------

export const generateRagChatResponse = async ({
  tenantId,
  query,
  userId,
  conversationId,
}) => {
  const context = await prepareRagContext({
    tenantId,
    query,
    userId,
    conversationId,
  });

  const result = await generateAnswer({
    query: context.query,
    relevantChunks: context.chunks,
    memoryContext: context.memoryContext,
  });

  if (!result || typeof result.answer !== "string") {
    throw new Error("Invalid AI response");
  }

  await saveAssistantResponse({
    tenantId: context.tenantId,
    userId: context.userId,
    conversationId: context.conversationId,
    answer: result.answer,
  });

  return {
    answer: result.answer,
    sources: result.sources ?? [],
  };
};

// --------------------------------------------------
// Streaming RAG
// --------------------------------------------------

export const generateRagChatResponseStream = async ({
  tenantId,
  query,
  userId,
  conversationId,
  onToken,
  onSources,
}) => {
  const context = await prepareRagContext({
    tenantId,
    query,
    userId,
    conversationId,
  });

  let answer = "";

  const result = await generateAnswerStream({
    query: context.query,
    relevantChunks: context.chunks,
    memoryContext: context.memoryContext,

    onToken: (token) => {
      if (typeof token !== "string" || !token) {
        return;
      }

      answer += token;
      onToken?.(token);
    },
  });

  if (!result || typeof result.answer !== "string") {
    throw new Error("Invalid AI response");
  }

  answer = result.answer;

  const sources = Array.isArray(result.sources)
    ? result.sources
    : [];

  onSources?.(sources);

  await saveAssistantResponse({
    tenantId: context.tenantId,
    userId: context.userId,
    conversationId: context.conversationId,
    answer,
  });

  return {
    answer,
    sources,
  };
};
