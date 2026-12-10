
import { createConversation } from "../../../database/repositories/chat.repository.js";
import { runHRAgent } from "./hr.agent.js";

const tenantId = "tenant_101";
const userId = "user_101";

// Create a new conversation
const conversation = await createConversation({
  tenantId,
  userId,
  title: "MongoDB History Test",
});

const conversationId = conversation.conversationId;

console.log("Conversation Created:", conversationId);

// First message
const response1 = await runHRAgent({
  message: "My project name is Project Phoenix.",
  tenantId,
  userId,
  conversationId,
});

console.log("First Response:", response1);

// Second message - same conversation
const response2 = await runHRAgent({
  message: "What is my project name?",
  tenantId,
  userId,
  conversationId,
});

console.log("Second Response:", response2);


// Create a completely new conversation
const newConversation = await createConversation({
  tenantId,
  userId,
  title: "New Conversation Isolation Test",
});

const response3 = await runHRAgent({
  message: "What is my project name?",
  tenantId,
  userId,
  conversationId: newConversation.conversationId,
});

console.log("New Conversation Response:", response3);