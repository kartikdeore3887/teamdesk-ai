import { ChatOllama } from "@langchain/ollama";

export const llm = new ChatOllama({
  model: "qwen3:4b",
  temperature: 0,
  baseUrl: "http://localhost:11434",
});


