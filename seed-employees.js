import { connectDB } from "./packages/database/mongodb.js";

const employees = [
  {
    employeeId: 101,
    name: "Kartik",
    email: "kartik@teamdesk.ai",
    department: "IT",
    designation: "Software Developer",
    salary: 35000,
  },
  {
    employeeId: 102,
    name: "Rahul",
    email: "rahul@teamdesk.ai",
    department: "IT",
    designation: "Backend Developer",
    salary: 45000,
  },
  {
    employeeId: 103,
    name: "Priya",
    email: "priya@teamdesk.ai",
    department: "IT",
    designation: "Frontend Developer",
    salary: 40000,
  },
  {
    employeeId: 104,
    name: "Amit",
    email: "amit@teamdesk.ai",
    department: "HR",
    designation: "HR Manager",
    salary: 50000,
  },
  {
    employeeId: 105,
    name: "Sneha",
    email: "sneha@teamdesk.ai",
    department: "Finance",
    designation: "Accountant",
    salary: 30000,
  },
];

const seedEmployee = async () => {
  try {
    const db = await connectDB();
    const collection = db.collection("employee");
    await collection.insertMany(employees);
    console.log("Employee data inserted successfully !");

    const totalEmpoloyees = await collection.countDocuments();
    console.log("Total Employees:", totalEmpoloyees);
  } catch (error) {
    console.error("Error:", error.message);
  } finally {
    process.exit(0);
  }
};

// seedEmployee();
