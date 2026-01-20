import React, { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faStethoscope,
  faBars,
  faTimes,
} from "@fortawesome/free-solid-svg-icons";
import { Link } from "react-router-dom";

function HeaderBar() {
  const [isOpen, setIsOpen] = useState(false);

  const toggleSidebar = () => {
    setIsOpen(!isOpen);
  };

  return (
    <>
      <header className="relative z-30 bg-white shadow-md p-4">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          {/* Left side: Logo */}
          <div className="flex-shrink-0 text-2xl sm:text-3xl md:text-4xl flex items-center space-x-2 cursor-default">
            <span>YourPhysio</span>
            <FontAwesomeIcon
              icon={faStethoscope}
              className="text-purple-600 text-xl sm:text-2xl md:text-3xl"
            />
          </div>

          {/* Center: Navigation */}
          <ul className="hidden md:flex flex-grow justify-center space-x-8 sm:text-lg md:text-lg font-light">
            <li className="relative group cursor-pointer transition">
              <Link to="/" className="hover:text-purple-900">
                Home
              </Link>
              <span className="absolute left-0 -bottom-1 h-[2px] w-full bg-purple-800 opacity-0 group-hover:opacity-100 transition-all transform group-hover:translate-y-1"></span>
            </li>
            <li className="relative group cursor-pointer transition">
              <Link to="/contact-us" className="hover:text-purple-900">
                Contact Us
              </Link>
              <span className="absolute left-0 -bottom-1 h-[2px] w-full bg-purple-800 opacity-0 group-hover:opacity-100 transition-all transform group-hover:translate-y-1"></span>
            </li>
            <li className="relative group cursor-pointer transition">
              <Link to="/about-us" className="hover:text-purple-900">
                About
              </Link>
              <span className="absolute left-0 -bottom-1 h-[2px] w-full bg-purple-800 opacity-0 group-hover:opacity-100 transition-all transform group-hover:translate-y-1"></span>
            </li>
            <li className="relative group cursor-pointer transition">
              <span className="hover:text-purple-900">Services</span>
              <span className="absolute left-0 -bottom-1 h-[2px] w-full bg-purple-800 opacity-0 group-hover:opacity-100 transition-all transform group-hover:translate-y-1"></span>
            </li>
          </ul>

          {/* Right side: CTA Button */}
          <div className="hidden md:block">
            <Link to="/book-appointment">
              <button className="bg-gradient-to-r from-purple-600 to-blue-400 text-white px-10 py-2 rounded-full hover:bg-purple-600 transition ">
                Book Appointment
              </button>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={toggleSidebar}
            className="md:hidden text-black text-2xl"
          >
            <FontAwesomeIcon icon={faBars} />
          </button>
        </div>

        {/* Sidebar for mobile */}
        {isOpen && (
          <div className="absolute top-0 right-0 w-1/2 h-screen bg-black bg-opacity-80 z-40 flex flex-col items-center pl-10 pt-20">
            <button
              onClick={toggleSidebar}
              className="absolute text-xl top-5 right-5 text-white"
            >
              <FontAwesomeIcon icon={faTimes} size="lg" />
            </button>
            <ul className="flex flex-col space-y-6 text-white text-xl ">
              <li className="hover:underline">
                <Link to="/" onClick={toggleSidebar}>
                  Home
                </Link>
              </li>
              <li className="hover:underline">
                <Link to="/contact-us" onClick={toggleSidebar}>
                  Contact Us
                </Link>
              </li>
              <li className="hover:underline">
                <Link to="/about-us" onClick={toggleSidebar}>
                  About
                </Link>
              </li>
              <li className="hover:underline">Services</li>
            </ul>
          </div>
        )}
      </header>
    </>
  );
}

export default HeaderBar;
