import { createBrowserRouter, RouterProvider } from "react-router-dom";
import "./App.css";
import LoginPage from "./pages/LoginPage";
import AboutPage from "./pages/AboutPage";
import UnautherizedPage from "./pages/UnautherizedPage";
import ProtectedRoute from "./route/ProtectedRoute";
import AdminDashboard from "./pages/admin/AdminDashboard";
import EmployeeDashboard from "./pages/users/EmployeeDashboard";
import { ToastContainer } from "react-toastify";
import Profile from "./pages/Profile";
import CreateTask from "./pages/CreateTask";
import ModelPopup from "./pages/users/ModelPopup";
import EmployeeTask from "./pages/EmployeeTask";

function App() {
  const router = createBrowserRouter([
    { path: "/", element: <LoginPage /> },
    { path: "/about", element: <AboutPage /> },
    { path: "/unauthorized", element: <UnautherizedPage /> },

    {
      element: <ProtectedRoute allowedRole="admin" />,
      children: [
        { path: "/admin/dashboard", element: <AdminDashboard /> },
        { path: "/create", element: <CreateTask /> },
      ],
    },
    {
      element: <ProtectedRoute allowedRole="employee" />,
      children: [
        { path: "/employee/dashboard", element: <EmployeeDashboard /> },
      ],
    },
    {
      element: <ProtectedRoute allowedRole={["admin", "employee"]} />,
      children: [
        { path: "/profile", element: <Profile /> },
        { path: "employeetask", element: <EmployeeTask /> },
        { path: "/modelPopup", element: <ModelPopup /> },
      ],
    },

    { path: "*", element: <p>404 Error page</p> },
  ]);

  return (
    <>
      <RouterProvider router={router} />
      <ToastContainer />
    </>
  );
}

export default App;
