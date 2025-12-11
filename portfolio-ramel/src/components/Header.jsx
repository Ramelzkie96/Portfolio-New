import React, { useState } from "react";
import { SunIcon, MoonIcon } from "@heroicons/react/24/outline";

const Header = () => {
  const [darkMode, setDarkMode] = useState(false);

  const handleDarkModeToggle = () => {
    setDarkMode(!darkMode);
    if (!darkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  };

  return (
    <header className="bg-[#ff885e] dark:bg-gray-900 text-white shadow-md fixed w-full z-50">
      <div className="container mx-auto flex justify-between items-center py-4 px-6">
        
        <h1 className="text-2xl font-bold">My Portfolio</h1>

        {/* NAVIGATION */}
        <nav className="hidden md:flex space-x-6 font-medium">

          <a href="#home" className="relative group">
            Home
            <span className="absolute left-0 -bottom-1 h-[2px] w-0 bg-white transition-all duration-300 group-hover:w-full"></span>
          </a>

          <a href="#about" className="relative group">
            About
            <span className="absolute left-0 -bottom-1 h-[2px] w-0 bg-white transition-all duration-300 group-hover:w-full"></span>
          </a>

          <a href="#projects" className="relative group">
            Projects
            <span className="absolute left-0 -bottom-1 h-[2px] w-0 bg-white transition-all duration-300 group-hover:w-full"></span>
          </a>

          <a href="#skills" className="relative group">
            Skills & Certificates
            <span className="absolute left-0 -bottom-1 h-[2px] w-0 bg-white transition-all duration-300 group-hover:w-full"></span>
          </a>

          <a href="#education" className="relative group">
            Education
            <span className="absolute left-0 -bottom-1 h-[2px] w-0 bg-white transition-all duration-300 group-hover:w-full"></span>
          </a>

          <a href="#contact" className="relative group">
            Contact
            <span className="absolute left-0 -bottom-1 h-[2px] w-0 bg-white transition-all duration-300 group-hover:w-full"></span>
          </a>

        </nav>

        {/* RIGHT SECTION */}
        <div className="flex items-center space-x-4">

          {/* Dark/Light toggle */}
            <button
            onClick={handleDarkModeToggle}
            className="relative w-20 h-8 bg-white/20 rounded-full flex items-center px-1 transition-all overflow-hidden cursor-pointer"
            >
            <span
                className={`absolute text-xs font-semibold transition-all duration-300 
                ${darkMode ? "left-2" : "left-10"}`}
            >
                {darkMode ? "Light" : "Dark"}
            </span>

            <div
                className={`w-6 h-6 bg-white rounded-full shadow-md transition-all duration-300  cursor-pointer
                ${darkMode ? "translate-x-12" : "translate-x-0"}`}
            ></div>
            </button>



          {/* Mobile menu (not functional yet) */}
          <div className="md:hidden">
            <button className="p-2 rounded-md hover:bg-white/20 transition">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>

        </div>
      </div>
    </header>
  );
};

export default Header;
