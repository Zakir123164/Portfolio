"use client";
import React from "react";
import { FaInstagram } from "react-icons/fa";
import { CiLinkedin } from "react-icons/ci";
import { FaFacebookF } from "react-icons/fa";
import banner from "../Images/WhatsApp Image 2025-10-30 at 10.36.01 AM.jpeg";
import Image from "next/image";
import CountUp from 'react-countup';
const Banner = () => { 
  return (
    <>
      <section id="home" className="container ">
        <div className="both flex justify-between items-center py-15">
          <div className="flex flex-col  bg-black  px-6 ">
            <p className="text-6 font-semibold text-[#707070] mb-2">Hi, I am</p>
            <h1 className="text-[28px] font-bold text-[#959595] mb-3">
               Zakir Hossain
            </h1>
            <span className="text-5xl  font-bold bg-gradient-to-r  from-[#984300] via-[#FD6F00] to-[#CA5900] bg-clip-text text-transparent mb-3">Web Developer</span>
            <p className="text-gray-400 max-w-xl">
              I’m a passionate web developer who loves creating modern,
              responsive, and user-friendly web experiences. Let’s build
              something amazing!
            </p>

            <div className="flex gap-6 mb-8 pt-5 md:mb-12">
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
              {/* You can add more icons like LinkedIn, Twitter, etc. */}
            </div>
            <div className="button-part flex gap-7">
              <a
                href="#"
                className="hover:bg-amber-600  text-white border-2 border-gray-500  px-5 py-2 rounded-lg font-semibold  transition"
              >
                Hire Me
              </a>
              <a
                href="#"
                className="hover:bg-amber-600 text-white border-2 border-gray-500  px-5 py-2 rounded-lg font-semibold  transition"
              >
                Download CV
              </a>
            </div>

            {/* ----------counter part----- */}
            <div className="counter-part  py-7 px-6 bg-gray-900 mt-20 rounded-2xl">
              <div className="allCounter flex justify-between items-center ">
                <div className="partOne">
                  <h2 className="text-3xl  font-bold text-amber-500 mb-2">
                    <CountUp end={5} />+
                  </h2>
                  <p>Experiences</p>
                </div>
                <div className="partOne border-l-3 border-gray-600 pl-3 ">
                  <h2 className="text-3xl font-bold text-amber-500 mb-2">
                    <CountUp end={12} />+
                  </h2>
                  <p>Project done</p>
                </div>
                <div className="partOne border-l-3 border-gray-600 pl-3  ">
                  <h2 className="text-3xl font-bold text-amber-500 mb-2">
                    <CountUp end={25} />+
                  </h2>
                  <p>Happy Clients</p>
                </div>
              </div>
            </div>
          </div>
          <div className="img-part  ">
            <Image
              className=" rounded-4xl"
              src={banner}
              width={500}
              height={600}
            />
          </div>
        </div>
      </section>
    </>
  );
};

export default Banner;
