import React from 'react';
import { CiLinkedin } from "react-icons/ci";
import { FaFacebookF, FaInstagram, FaEnvelope, FaPhoneAlt } from "react-icons/fa";

const Footer = () => {
  return (
    <section id="footer" className="bg-[#121212] py-10 md:py-16 mt-20">
      <footer className="container mx-auto px-4 text-center">
        {/* Logo Section */}
        <div className="mb-8 md:mb-12">
          <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#FD6F00] tracking-wide">
            ZAKIR HOSSAIN
          </h3>
        </div>

        {/* Navigation Links */}
        <nav className="mb-8 md:mb-12 flex flex-wrap justify-center gap-x-6 gap-y-3 text-base sm:text-lg md:text-xl font-medium">
          <a href="#home" className="text-gray-400 hover:text-white transition duration-300">Home</a>
          <a href="#services" className="text-gray-400 hover:text-white transition duration-300">Services</a>
          <a href="#about" className="text-gray-400 hover:text-white transition duration-300">About Me</a>
          <a href="#portfolio" className="text-gray-400 hover:text-white transition duration-300">Portfolio</a>
          <a href="#Contact" className="text-gray-400 hover:text-white transition duration-300">Contact</a>
        </nav>

        {/* Social Icons */}
        <div className="flex justify-center gap-4 sm:gap-6 mb-8 md:mb-12 flex-wrap">
          <a
            href="https://www.instagram.com/jkrhossain8/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-400 hover:text-white text-xl sm:text-2xl p-2 border border-gray-600 rounded-full transition-all duration-300 hover:scale-110"
          >
            <FaInstagram />
          </a>
          <a
            href="https://www.linkedin.com/in/zakir-hossain-b14648177/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-400 hover:text-white text-xl sm:text-2xl p-2 border border-gray-600 rounded-full transition-all duration-300 hover:scale-110"
          >
            <CiLinkedin />
          </a>
          <a
            href="https://www.facebook.com/zakir.hossain.582461/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-400 hover:text-white text-xl sm:text-2xl p-2 border border-gray-600 rounded-full transition-all duration-300 hover:scale-110"
          >
            <FaFacebookF />
          </a>
        </div>

        {/* Contact Info */}
        <div className="flex flex-col sm:flex-row justify-center items-center gap-3 sm:gap-6 md:gap-8 mb-8 md:mb-12 text-gray-400 text-sm sm:text-base md:text-lg">
          <div className="flex items-center gap-2">
            <FaEnvelope className="text-base sm:text-lg" />
            <span className="truncate">jkrhossain8@gmail.com</span>
          </div>
          <div className="flex items-center gap-2">
            <FaPhoneAlt className="text-base sm:text-lg" />
            <span>+880 1836 896 907</span>
          </div>
        </div>

        {/* Divider */}
        <hr className="border-gray-700 w-full max-w-lg mx-auto mb-6 md:mb-8" />

        {/* Copyright */}
        <div className="text-gray-500 text-xs sm:text-sm md:text-base">
          <p>© {new Date().getFullYear()} Designed by <span className="text-[#FD6F00]">Zakir</span> — UI/UX Designer</p>
        </div>
      </footer>
    </section>
  );
};

export default Footer ;




