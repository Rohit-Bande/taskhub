import { createSlice } from "@reduxjs/toolkit";

const employee = [
  {
    id: 1,
    name: "Rahul",
    email: "rahul@gmail.com",
    password: "Rahul@123",
    role: "employee",
  },
  {
    id: 2,
    name: "Amit",
    email: "amit@gmail.com",
    password: "Amit@123",
    role: "employee",
  },
  {
    id: 3,
    name: "Neha",
    email: "neha@gmail.com",
    password: "Neha@123",
    role: "employee",
  },
  {
    id: 4,
    name: "Rohit",
    email: "rohit@gmail.com",
    password: "Rohit@123",
    role: "employee",
  },
];

const employeeSlice = createSlice({
  name: "employee",
  initialState: employee,
});

export default employeeSlice.reducer;
