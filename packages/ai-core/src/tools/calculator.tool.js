import { tool } from "langchain";
import * as z from "zod";

// Tools

export const calculatorTool = tool(
  async ({ a, b }) => {
    return String(a + b);
  },
  {
    name: "add_numbers",
    description: "Add two numbers together",
    schema: z.object({
      a: z.number().describe("First number"),
      b: z.number().describe("Second number"),
    }),
  },
);

const result = await calculatorTool.invoke({ a: 10, b: 20 });
console.log("Calculator result:", result);
