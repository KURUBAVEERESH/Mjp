// MainNavbar.jsx
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  FiUser,
  FiLogOut,
  FiChevronDown,
  FiMenu,
  FiX,
  FiInfo,
  FiHome,
  FiPhone,
} from "react-icons/fi";

function MainNavbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <nav className="bg-green-600 text-white shadow-md">
      <div className="max-w-7xl mx-auto px-6 py-3 flex justify-between items-center">
        {/* Logo */}
        <Link to="/">
          <div className="font-bold text-lg flex items-center">
            🌍 Eco Avatar
          </div>
        </Link>
        {/* Desktop Links */}
        <div className="hidden md:flex space-x-6 items-center">
          <Link
            to="/new"
            className="flex items-center space-x-1 transition transform hover:text-yellow-300 hover:scale-105"
          >
            <FiInfo size={18} />
            
            <span>About</span>
          </Link>
          <Link
            to="/operation"
            className="flex items-center space-x-1 transition transform hover:text-yellow-300 hover:scale-105"
          >
            <FiInfo size={18} />
            <span>Operations</span>
          </Link>

          <Link
            to="/dashboard"
            className="flex items-center space-x-1 transition transform hover:text-yellow-300 hover:scale-105"
          >
            <FiHome size={18} />
            <span>Dashboard</span>
          </Link>

          <Link
            to="/contact"
            className="flex items-center space-x-1 transition transform hover:text-yellow-300 hover:scale-105"
          >
            <FiPhone size={18} />
            <span>Contact</span>
          </Link>

          {/* Profile Dropdown */}
          <div className="relative">
            <button
              onClick={() => setProfileOpen(!profileOpen)}
              className="flex items-center space-x-1 transition transform hover:text-yellow-300 hover:scale-105 focus:outline-none"
            >
              <FiUser size={18} />
              <span>Profile</span>
              <FiChevronDown size={16} />
            </button>

            {profileOpen && (
              <div className="absolute right-0 mt-2 w-44 bg-white text-black rounded shadow-lg">
                <Link
                  to="/profile"
                  className="flex items-center px-4 py-2 hover:bg-gray-100 transition"
                  onClick={() => setProfileOpen(false)}
                >
                  <FiUser className="mr-2" /> View Profile
                </Link>
                <button
                  onClick={() => {
                    setProfileOpen(false);
                    handleLogout();
                  }}
                  className="flex items-center w-full text-left px-4 py-2 hover:bg-gray-100 transition"
                >
                  <FiLogOut className="mr-2" /> Logout
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Mobile Hamburger */}
        <button className="md:hidden" onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? <FiX size={26} /> : <FiMenu size={26} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden bg-green-700 px-6 py-4 space-y-4">
          <Link
            to="/new"
            className="flex items-center space-x-2 transition hover:text-yellow-300"
            onClick={() => setMenuOpen(false)}
          >
            <FiInfo /> <span>About</span>
          </Link>

          <Link
            to="/dashboard"
            className="flex items-center space-x-2 transition hover:text-yellow-300"
            onClick={() => setMenuOpen(false)}
          >
            <FiHome /> <span>Dashboard</span>
          </Link>

          <Link
            to="/contact"
            className="flex items-center space-x-2 transition hover:text-yellow-300"
            onClick={() => setMenuOpen(false)}
          >
            <FiPhone /> <span>Contact</span>
          </Link>

          {/* Profile inside mobile menu */}
          <div className="border-t border-green-500 pt-3">
            <Link
              to="/profile"
              className="flex items-center space-x-2 transition hover:text-yellow-300 mb-2"
              onClick={() => setMenuOpen(false)}
            >
              <FiUser /> <span>View Profile</span>
            </Link>
            <button
              onClick={() => {
                setMenuOpen(false);
                handleLogout();
              }}
              className="flex items-center space-x-2 transition hover:text-yellow-300"
            >
              <FiLogOut /> <span>Logout</span>
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}

export default MainNavbar;
