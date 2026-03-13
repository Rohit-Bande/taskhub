import React, { useState } from "react";
import { Navigate, Outlet } from "react-router-dom";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";

const ProtectedRoute = ({ allowedRole }) => {
  const user = JSON.parse(localStorage.getItem("user"));
  const token = localStorage.getItem("login-Token");
  const [openSideBar, setOpenSideBar] = useState(false);

  if (!user || !token) {
    alert("Invalid cradientials");
    return <Navigate to="/" replace />;
  }

  const isAllowed = Array.isArray(allowedRole)
    ? allowedRole.includes(user.role)
    : allowedRole === user.role;

  if (!isAllowed) {
    return <Navigate to="/unauthorized" />;
  }

  return (
    <>
      <div className="flex flex-col h-screen">
        <Navbar setOpenSideBar={setOpenSideBar} />

        <div className="flex flex-1">
          <div className="hidden lg:block w-72">
            <Sidebar />
          </div>

          <Sidebar openSideBar={openSideBar} closeSidebar={setOpenSideBar} />

          <div className="flex-1 overflow-y-auto bg-gray-100 p-5">
            <Outlet />
          </div>
        </div>
      </div>
    </>
  );
};

export default ProtectedRoute;
