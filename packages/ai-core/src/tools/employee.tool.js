import { tool } from "@langchain/core/tools";
import { z } from "zod";

import { connectDB } from "../../../database/mongodb.js";

export const getEmployeeByDepartment = tool(
  async ({ department,   }) => {
    try {
      const db = await connectDB();

      const employees = await db
        .collection("employee")
        .find({
          department: department,
        })
        .toArray();

      if (employees.length === 0) {
        return `No employees found in ${department} department.`;
      }

      return JSON.stringify(employees, null, 2);
    } catch (error) {
      return `Database error: ${error.message}`;
    }
  },
  {
    name: "get_employee_by_department",
    description:
      "Fetch all employees from MongoDB by department name. Use this tool when the user asks for employees in a specific department.",
    schema: z.object({
      department: z
        .string()
        .min(1)
        .describe("Department name, such as IT, HR, or Finance."),
    }),
  },
);
