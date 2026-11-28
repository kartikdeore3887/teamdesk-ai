import { llm } from "./packages/ai-core/src/llm/llm.service.js";

import { ChatPromptTemplate } from "@langchain/core/prompts";
import { StringOutputParser } from "@langchain/core/output_parsers";



// Prompt
const prompts = ChatPromptTemplate.fromMessages([
  [
    "system",
    `You are TeamDesk AI Assistant.

     Project information:
     TeamDesk AI is an AI-powered enterprise knowledge
     management and workflow automation SaaS platform.

     Explain clearly. Do not invent information.`,
  ],
  ["human", "{question}"],
]);



const parser = new StringOutputParser();
const chain = prompts.pipe(llm).pipe(parser);

const response = await chain.invoke({ question: "What is TeamDesk AI ?" });
console.log("TeamDesk AI Response:", response);
