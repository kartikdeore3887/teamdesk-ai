
import { OllamaEmbeddings } from "@langchain/ollama";

const embeddings = new OllamaEmbeddings({
  model: "nomic-embed-text",
  baseUrl: "http://localhost:11434",
});

export const generateEmbeddings = async (chunks) => {
  const vectors = await embeddings.embedDocuments(chunks);
  return vectors;
};

export const generateQueryEmbedding = async (query) => {
  const queryEmbedding = await embeddings.embedQuery(query);
  return queryEmbedding;
};
