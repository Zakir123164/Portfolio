"use client";
import React, { useState } from "react";
import { FaBars, FaTimes } from "react-icons/fa";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const toggleMenu = () => setMenuOpen(!menuOpen);

  return (
    <header id="navbar" className="fixed top-0 left-0 w-full z-50 bg-gray-950 border-b border-gray-800">
      <nav className="container mx-auto px-6 py-5 flex justify-between items-center">
        {/* Logo */}
        <h1 className="text-2xl md:text-3xl font-semibold text-white hover:text-amber-500 transition-all duration-500">
          ZAKIR HOSSAIN
        </h1>

        {/* Desktop Menu */}
        <div className="hidden lg:flex gap-8 text-white">
          <a href="#home" className="hover:text-amber-500 transition">Home</a>
          <a href="#services" className="hover:text-amber-500 transition">Service</a>
          <a href="#about" className="hover:text-amber-500 transition">About</a>
          <a href="#portfolio" className="hover:text-amber-500 transition">Portfolio</a>
          <a href="#contact" className="hover:text-amber-500 transition">Contact Me</a>
        </div>

        {/* Hire Me Button (Desktop only) */}
        <a
          href="#hire"
          className="hidden lg:block bg-amber-600 text-white px-5 py-2 rounded-sm font-semibold hover:bg-amber-500 transition"
        >
          Hire Me
        </a>

        {/* Mobile Menu Button */}
        <button
          onClick={toggleMenu}
          className="lg:hidden text-white text-2xl focus:outline-none"
        >
          {menuOpen ? <FaTimes /> : <FaBars />}
        </button>
      </nav>

      {/* Mobile Menu Dropdown */}
      {menuOpen && (
        <div className="lg:hidden bg-gray-950 border-t border-gray-800 flex flex-col items-center space-y-6 py-8 text-white animate-fadeIn">
          <a onClick={toggleMenu} href="#home" className="hover:text-amber-500 transition">Home</a>
          <a onClick={toggleMenu} href="#services" className="hover:text-amber-500 transition">Service</a>
          <a onClick={toggleMenu} href="#about" className="hover:text-amber-500 transition">About</a>
          <a onClick={toggleMenu} href="#portfolio" className="hover:text-amber-500 transition">Portfolio</a>
          <a onClick={toggleMenu} href="#contact" className="hover:text-amber-500 transition">Contact Me</a>
          <a
            onClick={toggleMenu}
            href="#hire"
            className="bg-amber-600 text-white px-6 py-2 rounded-sm font-semibold hover:bg-amber-500 transition"
          >
            Hire Me
          </a>
        </div>
      )}
    </header>
  );
};

export default Navbar;