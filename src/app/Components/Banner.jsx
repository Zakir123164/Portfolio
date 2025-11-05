"use client";
import React from "react";
import { motion } from "framer-motion";
import { FaInstagram } from "react-icons/fa";
import { CiLinkedin } from "react-icons/ci";
import { FaFacebookF } from "react-icons/fa";
import banner from "../Images/WhatsApp Image 2025-10-30 at 10.36.01 AM.jpeg";
import Image from "next/image";
import CountUp from "react-countup";

const Banner = () => {
  return (
    <>
      <section id="home" className="bg-black text-white py-16 px-6 md:px-10 lg:px-20 overflow-hidden">
        <div className="container mx-auto flex flex-col-reverse lg:flex-row justify-between items-center gap-10">
          {/* ---- Left Side ---- */}
          <motion.div
            className="flex flex-col w-full lg:w-1/2 text-center lg:text-left"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
            viewport={{ once: true }}
          >
            <p className="text-base md:text-lg font-semibold text-[#707070] mb-2">
              Hi, I am
            </p>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#959595] mb-3">
              Zakir Hossain
            </h1>
            <span className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold bg-gradient-to-r from-[#984300] via-[#FD6F00] to-[#CA5900] bg-clip-text text-transparent mb-3">
              Web Developer
            </span>
            <p className="text-gray-400 max-w-xl mx-auto lg:mx-0 leading-relaxed text-sm sm:text-base md:text-lg">
              I’m a passionate web developer who loves creating modern,
              responsive, and user-friendly web experiences. Let’s build
              something amazing!
            </p>

            {/* ---- Social Links ---- */}
            <motion.div
              className="flex justify-center lg:justify-start gap-5 sm:gap-6 mb-8 pt-6 md:mb-12"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.8 }}
              viewport={{ once: true }}
            >
              <a
                href="https://www.instagram.com/jkrhossain8/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-white text-2xl p-2 border border-gray-600 rounded-full transition-colors duration-300"
              >
                <FaInstagram />
              </a>
              <a
                href="https://www.linkedin.com/in/zakir-hossain-b14648177/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-white text-2xl p-2 border border-gray-600 rounded-full transition-colors duration-300"
              >
                <CiLinkedin />
              </a>
              <a
                href="https://www.facebook.com/zakir.hossain.582461/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-white text-2xl p-2 border border-gray-600 rounded-full transition-colors duration-300"
              >
                <FaFacebookF />
              </a>
            </motion.div>

            {/* ---- Buttons ---- */}
            <motion.div
              className="button-part flex flex-col sm:flex-row justify-center lg:justify-start gap-5"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.8 }}
              viewport={{ once: true }}
            >
              <a
                href="#"
                className="hover:bg-amber-600 text-white border-2 border-gray-500 px-6 py-2 rounded-lg font-semibold transition"
              >
                Hire Me
              </a>
              <a
                href="#"
                className="hover:bg-amber-600 text-white border-2 border-gray-500 px-6 py-2 rounded-lg font-semibold transition"
              >
                Download CV
              </a>
            </motion.div>

            {/* ---- Counter Section ---- */}
            <motion.div
              className="counter-part bg-gray-900 mt-12 sm:mt-16 rounded-2xl py-6 px-4 sm:px-6 md:px-8"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7, duration: 1 }}
              viewport={{ once: true }}
            >
              <div className="allCounter grid grid-cols-3 gap-4 sm:gap-6 text-center">
                <div>
                  <h2 className="text-2xl sm:text-3xl font-bold text-amber-500 mb-1">
                    <CountUp end={5} />+
                  </h2>
                  <p className="text-sm sm:text-base">Experiences</p>
                </div>
                <div className="border-l border-gray-700 pl-3">
                  <h2 className="text-2xl sm:text-3xl font-bold text-amber-500 mb-1">
                    <CountUp end={12} />+
                  </h2>
                  <p className="text-sm sm:text-base">Projects Done</p>
                </div>
                <div className="border-l border-gray-700 pl-3">
                  <h2 className="text-2xl sm:text-3xl font-bold text-amber-500 mb-1">
                    <CountUp end={25} />+
                  </h2>
                  <p className="text-sm sm:text-base">Happy Clients</p>
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* ---- Right Side (Image) ---- */}
          <motion.div
            className="img-part flex justify-center w-full lg:w-1/2"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
            viewport={{ once: true }}
          >
            <div className="relative w-60 h-60 sm:w-80 sm:h-80 md:w-[400px] md:h-[450px] lg:w-[500px] lg:h-[550px]">
              <Image
                className="rounded-2xl object-cover shadow-lg shadow-amber-800/30"
                src={banner}
                alt="Zakir Banner"
                fill
                priority
              />
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
};

export default Banner;
