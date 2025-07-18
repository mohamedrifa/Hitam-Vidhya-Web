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
    <>
      <div className="h-16 w-full bg-white relative z-0" />
      <nav className="fixed top-0 left-0 right-0 bg-white shadow-sm border-b border-gray-200 z-50">
        <div className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <Link to="/" className="flex items-center space-x-2">
              <img
                src="/Hitam Vidhya.png"
                alt="Logo"
                className="h-10 hidden md:block"
              />
              <img
                src="/hitam-view.png"
                alt="Mobile Logo"
                className="h-12 w-auto md:hidden"
              />
            </Link>

            {/* Desktop Navigation */}
            <ul className="hidden md:flex items-center space-x-6 text-sm text-gray-700">
              {navLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.path}
                    onClick={() => setIsOpen(false)}
                    className={`relative group block py-2 ${
                      isActive(link.path)
                        ? "text-green-700 font-medium"
                        : "hover:text-green-700"
                    }`}
                  >
                    {link.name}
                    <span className="absolute left-0 -bottom-1 h-0.5 w-full bg-green-700 origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300"></span>
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  to="/all-course"
                  className="bg-green-700 text-white px-4 py-1 rounded-md hover:bg-green-800"
                >
                  Enquiry
                </Link>
              </li>
            </ul>

            {/* Mobile Menu Button */}
            <div className="flex md:hidden items-center space-x-3">
              <Link
                to="/all-course"
                className="bg-green-700 text-white px-4 py-1 rounded-md text-sm hover:bg-green-800"
              >
                Enquiry
              </Link>
              <button onClick={() => setIsOpen(!isOpen)} aria-label="Toggle menu">
                <img src="/Icon.png" alt="Menu" className="h-6 w-6" />
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Dropdown */}
        {isOpen && (
          <div className="md:hidden bg-white border-t border-gray-100 shadow-sm px-6 py-4">
            <ul className="flex flex-col space-y-4 text-sm text-gray-700">
              {navLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.path}
                    onClick={() => setIsOpen(false)}
                    className={`relative group block ${
                      isActive(link.path)
                        ? "text-green-700 font-medium"
                        : "hover:text-green-700"
                    }`}
                  >
                    {link.name}
                    <span className="absolute left-0 -bottom-1 h-0.5 w-full bg-green-700 origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300"></span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        )}
      </nav>
    </>
  );
};

export default Navbar;
