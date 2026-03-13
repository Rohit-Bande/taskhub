import { configureStore } from "@reduxjs/toolkit";
import taskReducers from "../features/taskSlice";
import employeeReducers from "../features/employeeSlice";

export const store = configureStore({
  reducer: {
    taskhub: taskReducers,
    employee: employeeReducers,
  },
});
