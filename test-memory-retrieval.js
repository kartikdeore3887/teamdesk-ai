import { retrieveMemoryContext } from "./packages/ai-core/src/memory/memory-retrieval.service.js";

const result = await retrieveMemoryContext({
  tenantId: "6b1d0d3b36c4018252966828",
  userId: "6b1d0d3b36c4018252966827",
  query: "How should you explain code examples to me?",
});

console.log("\nRETRIEVED MEMORIES:");
console.log(JSON.stringify(result.memories, null, 2));

console.log("\nFORMATTED MEMORY CONTEXT:");
console.log(result.context || "No relevant memory found.");

process.exit(0);
