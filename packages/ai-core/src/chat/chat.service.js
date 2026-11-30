import { llm } from "../llm/llm.service.js";

export const generateChatResponse = async (message) => {
  const trimmedMessage = message?.trim();

  if (!trimmedMessage) {
    throw new Error("Message is required");
  }

  // Send user to the LLM
  const response = await llm.invoke(trimmedMessage);

  // Convert LLM response into plain text
  const content = response.content;

  if (typeof content === "string") {
    return content;
  }

  if (Array.isArray(content)) {
    return content
      .map((part) => (typeof part === "string" ? part : (part.text ?? "")))
      .join("");
  }
};
