import { createAgent } from "langchain";
import { llm } from "../llm/llm.service.js";
import { calculatorTool } from "../tools/calculator.tool.js";
import { getEmployeeByDepartment } from "../tools/employee.tool.js";
import dotenv from "dotenv";
dotenv.config();

const hrAgent = createAgent({
  model: llm,
  tools: [getEmployeeByDepartment, calculatorTool],
  systemPrompt: ` You are TeamDesk AI HR Assistant.

     Your responsibilities:
    - Help users with employee-related queries.
    - Fetch employees by department using the available tool.
    - Use calculator tool for mathematical calculations.
    - Never invent employee information.
    - Use only the data returned by the tools.
    - Present responses in a clear format.`,
});

const response = await hrAgent.invoke({
  messages: [
    {
      role: "user",
      content: "Show IT department employees and calculate their total salary.",
    },
  ],
});

console.log(
  "HR Agent Response:",
  response.messages[response.messages.length - 1].content,
);
