
import { tool } from "@langchain/core/tools";
import { z } from "zod";

export const calculatorTool = tool(
  async ({ numbers }) => {
    const total = numbers.reduce((sum, salary) => sum + salary, 0);

    return String(total);
  },
  {
    name: "calculate_total_salary",
    description:
      "Calculate the total by adding all salary values provided in the numbers array.",
    schema: z.object({
      numbers: z
        .array(z.number())
        .describe("Array of employee salary amounts"),
    }),
  },
);
