import { getEmployeeByDepartment } from "./packages/ai-core/src/tools/employee.tool.js";

const result = await getEmployeeByDepartment.invoke({ department: "IT" });

console.log("IT Department Employees:");
console.log(result);
