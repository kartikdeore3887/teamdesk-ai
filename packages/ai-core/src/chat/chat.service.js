
import { llm } from "../llm/llm.service.js";
import { SystemMessage, HumanMessage, AIMessage } from "@langchain/core/messages";
import {
  getConversationById,
  getConversationMessages,
  saveMessage,
} from "../../../database/repositories/chat.repository.js";


const convertToLangChainMessages = (history) => {
  return history.map((message) => {
    if (message.role === "user") {
      return new HumanMessage(message.content);
    }

    if (message.role === "assistant") {
      return new AIMessage(message.content);
    }

    throw new Error(`Unknown message role: ${message.role}`);
  });
};

export const generateChatResponse = async ({
  message,
  tenantId,
  userId,
  conversationId,
}) => {
  const trimmedMessage = message?.trim();

  if (!trimmedMessage) {
    throw new Error("Message is required");
  }

  // 1. Verify conversation ownership
  const conversation = await getConversationById({
    tenantId,
    userId,
    conversationId,
  });

  if (!conversation) {
    throw new Error("Conversation not found or access denied.");
  }

  // 2. Get previous conversation messages
  const history = await getConversationMessages({
    tenantId,
    userId,
    conversationId,
  });

  // 3. Convert history
  const previousMessages = convertToLangChainMessages(history);

  // 4. Invoke LLM with conversation context
const response = await llm.invoke([
  new SystemMessage(`
You are TeamDesk AI, a helpful general assistant.

Rules:
- Use conversation history to understand context.
- Do not claim the user explicitly said something unless it appears in a user message.
- Do not invent personal information.
- If you are unsure, clearly say you don't know.
`),
  ...previousMessages,
  new HumanMessage(trimmedMessage),
]);

  // 5. Extract AI response
  const content = response.content;

  const aiResponse =
    typeof content === "string"
      ? content
      : Array.isArray(content)
        ? content
            .map((part) =>
              typeof part === "string" ? part : (part.text ?? "")
            )
            .join("")
        : "";

  // 6. Save user message
  await saveMessage({
    tenantId,
    userId,
    conversationId,
    role: "user",
    content: trimmedMessage,
  });

  // 7. Save AI response
  await saveMessage({
    tenantId,
    userId,
    conversationId,
    role: "assistant",
    content: aiResponse,
  });

  return aiResponse;
};
