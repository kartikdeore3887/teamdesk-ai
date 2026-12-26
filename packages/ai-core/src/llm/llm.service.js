import dotenv from "dotenv";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { ChatOpenAI } from "@langchain/openai";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

dotenv.config({
  path: path.resolve(__dirname, "../../../../.env"),
});

const apiKey = process.env.OPENROUTER_API_KEY;
const model = process.env.OPENROUTER_MODEL;

if (!apiKey) {
  throw new Error("OPENROUTER_API_KEY is missing in environment variables");
}

if (!model) {
  throw new Error("OPENROUTER_MODEL is missing in environment variables");
}

export const llm = new ChatOpenAI({
  apiKey,
  model,
  temperature: 0,
  configuration: {
    baseURL: "https://openrouter.ai/api/v1",
  },
});