
import {
  createConversation,
  saveMessage,
  getConversationMessages,
} from "./repositories/chat.repository.js";

const tenantId = "tenant-test-1";
const userId = "user-test-1";

// 1. Create conversation
const conversation = await createConversation({
  tenantId,
  userId,
  title: "My First AI Chat",
});

console.log("Conversation created:", conversation);

// 2. Save user message
await saveMessage({
  tenantId,
  userId,
  conversationId: conversation.conversationId,
  role: "user",
  content: "Hello, TeamDesk AI!",
});

// 3. Save AI response
await saveMessage({
  tenantId,
  userId,
  conversationId: conversation.conversationId,
  role: "assistant",
  content: "Hello! How can I help you?",
});

// 4. Retrieve chat history
const messages = await getConversationMessages({
  tenantId,
  userId,
  conversationId: conversation.conversationId,
});

console.log("\nConversation History:");
console.log(messages);
