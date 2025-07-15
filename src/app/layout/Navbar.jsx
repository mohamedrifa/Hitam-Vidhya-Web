import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Courses", path: "/all-course" },
    { name: "Blog", path: "/blog" },
    { name: "About us", path: "/about-us" },
  ];

  const isActive = (path) => location.pathname === path;

  return (
    <nav className="border-b border-gray-200 bg-white shadow-xl fixed w-full z-30">
      <div className="max-w-screen-xl mx-auto px-6 py-4 flex justify-between items-center">
        {/* Logo */}
        <Link to="/">
          <img src="/Hitam Vidhya.png" alt="Logo" className="h-10 hidden md:block" />
          <img src="/hitam-view.png" alt="Mobile Logo" className="h-14 w-auto md:hidden" />
        </Link>

        {/* Enquiry Button & Hamburger */}
        <div className="flex items-center md:hidden space-x-4">
          <Link
            to="/all-course"
            className="bg-green-700 text-white px-5 py-2 rounded-lg text-sm font-medium hover:bg-green-800"
          >
            Enquiry
          </Link>
          <button onClick={() => setIsOpen(!isOpen)} aria-label="Toggle menu">
            <img src="/Icon.png" alt="Menu" className="h-6 w-6 object-contain" />
          </button>
        </div>

        {/* Navigation Links */}
        <ul
          className={`flex-col md:flex md:flex-row md:items-center md:space-x-6 text-base text-gray-500 absolute md:static bg-white md:bg-transparent w-full md:w-auto left-0 px-6 md:px-0 transition-all duration-300 ease-in-out ${
            isOpen ? "top-20 pb-4" : "top-[-490px]"
          }`}
        >
          {navLinks.map((link) => (
            <li key={link.name}>
              <Link
                to={link.path}
                className={`relative group block py-2 md:py-0 ${
                  isActive(link.path) ? "text-green-700 font-medium" : "hover:text-green-700"
                }`}
                onClick={() => setIsOpen(false)}
              >
                {link.name}
                <span
                  className="absolute left-0 -bottom-1 h-0.5 w-full bg-green-700 origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300"
                ></span>
              </Link>
            </li>
          ))}
          <div className="hidden md:block h-4 border-l border-gray-300 mx-2"></div>
          <li className="hidden md:block">
            <Link
              to="/all-course"
              className="bg-green-700 text-white px-4 py-1 rounded hover:bg-green-800"
            >
              Enquiry
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
