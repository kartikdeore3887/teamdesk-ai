
import {
  runHRAgent,
  runHRAgentStream,
} from "../../../../../packages/ai-core/src/agents/hr.agent.js";

import {
  generateRagChatResponse,
  generateRagChatResponseStream,
} from "../../../../../packages/ai-core/src/services/rag-chat.service.js";

import {
  generateChatResponse,
  generateChatResponseStream,
} from "../../../../../packages/ai-core/src/chat/chat.service.js";

import { classifyChatMode } from "../../../../../packages/ai-core/src/chat/mode-router.js";

import {
  getConversationMessages,
} from "../../../../../packages/database/repositories/chat.repository.js";

import {
  extractAndSaveMemories,
} from "../../../../../packages/ai-core/src/memory/memory.service.js";

// --------------------------------------------------
// Shared Validation
// --------------------------------------------------

const validateMessage = (message) => {
  if (!message?.trim()) {
    throw new Error("Message is required");
  }
};

// --------------------------------------------------
// Background Memory Extraction
// --------------------------------------------------

const scheduleMemoryExtraction = ({
  message,
  tenantId,
  userId,
}) => {
  void extractAndSaveMemories({
    message,
    tenantId,
    userId,
  }).catch((error) => {
    // Never allow memory extraction to break chat.
    console.error(
      "Background memory extraction failed:",
      error.message,
    );
  });
};

// --------------------------------------------------
// Dynamic Mode Classification
// --------------------------------------------------

const classifyMessage = async ({
  message,
  tenantId,
  userId,
  conversationId,
}) => {
  const history = await getConversationMessages({
    tenantId,
    userId,
    conversationId,
  });

  const routing = await classifyChatMode({
    message,
    conversationHistory: history,
  });

  const { mode, reason } = routing;

  console.log("AI Selected Mode:", mode);
  console.log("AI Routing Reason:", reason);

  return { mode, reason };
};

// --------------------------------------------------
// Non-Streaming Flow
// --------------------------------------------------

export const processMessage = async ({
  message,
  tenantId,
  userId,
  conversationId,
}) => {
  validateMessage(message);

  const { mode, reason } = await classifyMessage({
    message,
    tenantId,
    userId,
    conversationId,
  });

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

  // Start memory extraction after answer generation.
  scheduleMemoryExtraction({
    message,
    tenantId,
    userId,
  });

  const answer =
    typeof response === "string"
      ? response
      : response?.answer ?? response?.content ?? "";

  const sources = Array.isArray(response?.sources)
    ? response.sources
    : [];

  return {
    mode,
    reason,
    response: {
      answer,
      sources,
    },
  };
};

// --------------------------------------------------
// Streaming Flow
// --------------------------------------------------

export const processMessageStream = async ({
  message,
  tenantId,
  userId,
  conversationId,
  onToken,
  onMetadata,
  onSources,
}) => {
  validateMessage(message);

  const { mode, reason } = await classifyMessage({
    message,
    tenantId,
    userId,
    conversationId,
  });

  onMetadata?.({
    mode,
    reason,
  });

  let response;

  switch (mode) {
    case "general":
      response = await generateChatResponseStream({
        message,
        tenantId,
        userId,
        conversationId,
        onToken,
      });
      break;

    case "rag":
      response = await generateRagChatResponseStream({
        tenantId,
        userId,
        conversationId,
        query: message,
        onToken,
        onSources,
      });
      break;

    case "hr":
      response = await runHRAgentStream({
        message,
        tenantId,
        userId,
        conversationId,
        onToken,
      });
      break;

    default:
      throw new Error("Unsupported AI chat mode");
  }

  // Stream has completed. Start memory extraction
  // without waiting for the extraction LLM call.
  scheduleMemoryExtraction({
    message,
    tenantId,
    userId,
  });

  const answer =
    typeof response === "string"
      ? response
      : response?.answer ?? response?.content ?? "";

  const sources = Array.isArray(response?.sources)
    ? response.sources
    : [];

  if (sources.length) {
    onSources?.(sources);
  }

  console.log("Selected Mode:", mode);

  return {
    mode,
    reason,
    response: {
      answer,
      sources,
    },
  };
};
