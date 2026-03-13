import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { GiHamburgerMenu } from "react-icons/gi";
import Sidebar from "./Sidebar";

const Navbar = ({ setOpenSideBar }) => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("user");
    navigate("/");
  };

  return (
    <>
      <div className="fixed w-full bg-blue-400 h-20 z-99 flex flex-shrink-0 justify-between items-center px-4 md:px-10 lg:px-20">
        <h1>Task-Hub</h1>
        <div className="hidden flex gap-10 lg:flex ">
          <button
            onClick={() => {
              console.log("clicke profile");
              navigate("/profile");
            }}
          >
            Profile
          </button>
          <span>|</span>
          <button onClick={handleLogout} className="cursor-pointer">
            Logout
          </button>
        </div>
        <GiHamburgerMenu
          className="lg:hidden"
          onClick={() => setOpenSideBar(true)}
        />
      </div>
    </>
  );
};

export default Navbar;
