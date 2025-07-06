import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  return (
    <nav className="border-b border-gray-200 bg-white shadow-xl">
      <div className="max-w-screen-xl mx-auto px-6 py-4 flex justify-between items-center">
        {/* Logo */}
        <div>
          <Link to="/">
            <img src="/Hitam Vidhya.png" alt="Logo" className="h-10 hidden md:block" />
          </Link>
          <Link to="/">
            <img src="/hitam-view.png" alt="Mobile Logo" className="h-14 w-auto md:hidden" />
          </Link>
        </div>

        {/* Desktop Navigation */}
        <ul className="hidden md:flex items-center space-x-6 text-sm text-gray-500">
          <li>
            <Link to="/" className={isActive("/") ? "text-green-700 font-medium" : "hover:text-green-700"}>
              Home
            </Link>
          </li>
          <li>
            <Link to="/all-course" className={isActive("/all-course") ? "text-green-700 font-medium" : "hover:text-green-700"}>
              Courses
            </Link>
          </li>
          <li>
            <Link to="/blog" className={isActive("/blog") ? "text-green-700 font-medium" : "hover:text-green-700"}>
              Blog
            </Link>
          </li>
          <li>
            <Link to="/about-us" className={isActive("/about-us") ? "text-green-700 font-medium" : "hover:text-green-700"}>
              About us
            </Link>
          </li>
          <div className="h-4 border-l border-gray-300 mx-2"></div>
          <li>
            <Link to="/all-course" className="bg-green-700 text-white px-4 py-1 rounded hover:bg-green-800">
              Enquiry
            </Link>
          </li>
        </ul>

        {/* Mobile Enquiry + Hamburger */}
        <div className="flex items-center space-x-4 md:hidden">
          <Link to="/all-course" className="bg-green-700 text-white px-5 py-2 rounded-lg text-sm font-medium hover:bg-green-800">
            Enquiry
          </Link>
          <button onClick={() => setIsOpen(!isOpen)} aria-label="Toggle menu">
            <img src="/Icon.png" alt="Menu" className="h-6 w-6 object-contain" />
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isOpen && (
        <div className="md:hidden bg-white px-6 pb-4">
          <ul className="flex flex-col space-y-4 text-sm text-gray-700">
            <li>
              <Link to="/" className={isActive("/") ? "text-green-700 font-medium" : "hover:text-green-700"}>
                Home
              </Link>
            </li>
            <li>
              <Link to="/all-course" className={isActive("/all-course") ? "text-green-700 font-medium" : "hover:text-green-700"}>
                Courses
              </Link>
            </li>
            <li>
              <Link to="/blog" className={isActive("/blog") ? "text-green-700 font-medium" : "hover:text-green-700"}>
                Blog
              </Link>
            </li>
            <li>
              <Link to="/about-us" className={isActive("/about-us") ? "text-green-700 font-medium" : "hover:text-green-700"}>
                About us
              </Link>
            </li>
          </ul>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
