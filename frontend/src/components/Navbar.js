// src/components/Navbar.js
import React from "react";
import { Link, useNavigate } from "react-router-dom";

const Navbar = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    // Clear token or auth info
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <nav className="bg-blue-600 text-white p-4 flex justify-between items-center">
      <div className="text-xl font-bold">
        <Link to="/dashboard">CRM Dashboard</Link>
      </div>
      <ul className="flex space-x-4">
        <li>
          <Link to="/dashboard" className="hover:text-gray-200">
            Dashboard
          </Link>
        </li>
        <li>
          <Link to="/customers" className="hover:text-gray-200">
            Customers
          </Link>
        </li>
        <li>
          <button
            onClick={handleLogout}
            className="hover:text-gray-200 focus:outline-none"
          >
            Logout
          </button>
        </li>
      </ul>
    </nav>
  );
};

export default Navbar;
