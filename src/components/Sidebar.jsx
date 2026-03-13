import React from "react";
import { IoCloseSharp } from "react-icons/io5";
import { useNavigate } from "react-router-dom";

const Sidebar = ({ openSideBar, closeSidebar }) => {
  const user = JSON.parse(localStorage.getItem("user"));
  const navigate = useNavigate();

  const handleDashboard = () => {
    if (user.role === "admin") {
      navigate("/admin/dashboard");
    } else {
      navigate("/employee/dashboard");
    }
  };

  const handleProfile = () => {
    navigate("/profile");
  };

  const handleLogout = () => {
    localStorage.removeItem("user");
    navigate("/");
  };

  return (
    <>
      <div
        className={`fixed inset-0 bg-black/40 lg:hidden transition-opacity duration-300 ${
          openSideBar ? "opacity-100 visible" : "opacity-0 invisible"
        }`}
        onClick={() => closeSidebar(false)}
      />
      <div
        className={`
      fixed lg:translate-x-0
      top-19 left-0
      h-full w-72
      bg-yellow-400
      flex flex-col justify-between
        transform transition-transform duration-300 ease-in-out
      z-50
      ${openSideBar ? "translate-x-0" : "-translate-x-full"}
      lg:translate-x-0
      `}
      >
        <div className="hidden flex sm:flex md:hidden justify-end pr-5 pt-5">
          <IoCloseSharp onClick={() => closeSidebar(false)} />
        </div>

        <div
          className={`${openSideBar ? "flex" : "hidden"} lg:flex md:flex h-full bg-yellow-400 w-72 flex flex-col justify-between overflow-y-auto`}
        >
          <ul className="flex flex-col ml-10 pt-7 gap-5">
            {user.role === "admin" && (
              <li
                className="bg-blue-500 text-white px-3 py-1 rounded w-23 cursor-pointer"
                onClick={() => navigate("/create")}
              >
                Create +
              </li>
            )}
            <li className="cursor-pointer" onClick={handleDashboard}>
              Dashboard
            </li>
            <li onClick={() => navigate("/employeetask")}>Task</li>
            <li className="cursor-pointer" onClick={handleProfile}>
              Profile
            </li>
            <li>About</li>
          </ul>

          {openSideBar && (
            <div className="flex gap-10 ml-10 mb-30 ">
              <button
                className="cursor-pointer bg-red-500 text-white px-3 py-1 rounded"
                onClick={handleLogout}
              >
                Logout
              </button>
            </div>
          )}
        </div>
      </div>
    </>
  );
};
export default Sidebar;
