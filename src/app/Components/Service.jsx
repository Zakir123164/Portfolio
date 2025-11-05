import React from "react";
import { FaReact, FaGithub } from "react-icons/fa";
import { FaHtml5, FaDatabase } from "react-icons/fa6";
import { SiNextdotjs, SiExpress, SiMongodb } from "react-icons/si";
import { RiNodejsLine, RiTailwindCssFill } from "react-icons/ri";

const Service = () => {
  const services = [
    {
      icon: <FaHtml5 className="text-5xl text-amber-600 pb-8" />,
      title: "HTML & CSS",
      desc: "Core building blocks of modern web design with responsive layouts.",
    },
    {
      icon: <FaReact className="text-5xl text-blue-400 pb-8" />,
      title: "React.js",
      desc: "Building fast and dynamic user interfaces using React components and hooks.",
    },
    {
      icon: <SiNextdotjs className="text-5xl text-white pb-8" />,
      title: "Next.js",
      desc: "Creating SEO-friendly and high-performance web apps with Next.js framework.",
    },
    {
      icon: <RiNodejsLine className="text-5xl text-green-600 pb-8" />,
      title: "Node.js",
      desc: "Server-side JavaScript development for scalable applications and APIs.",
    },
    {
      icon: <SiExpress className="text-5xl text-amber-400 pb-8" />,
      title: "Express.js",
      desc: "Minimal and flexible Node.js framework for backend REST APIs.",
    },
    {
      icon: <SiMongodb className="text-5xl text-green-600 pb-8" />,
      title: "MongoDB",
      desc: "NoSQL database for managing and storing data efficiently.",
    },
    {
      icon: <RiTailwindCssFill className="text-5xl text-blue-400 pb-8" />,
      title: "Tailwind CSS",
      desc: "Modern utility-first CSS framework for responsive UI design.",
    },
    {
      icon: <FaDatabase className="text-5xl text-green-300 pb-8" />,
      title: "REST APIs",
      desc: "Designing structured and secure API endpoints for client-server communication.",
    },
    {
      icon: <FaGithub className="text-5xl text-white pb-8" />,
      title: "Git & GitHub",
      desc: "Version control and collaborative development using Git workflow.",
    },
  ];

  return (
    <section id="Service" className="container mx-auto px-4 py-20">
      <h2 className="text-4xl font-bold text-center mb-16 font-sans text-white">
        Services
      </h2>

      {/* Responsive grid layout */}
      <div className="grid gap-10 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
        {services.map((service, index) => (
          <div
            key={index}
            className="bg-gray-950 rounded-xl p-8 flex flex-col justify-center items-start hover:-translate-y-2 hover:shadow-xl transition-all duration-300"
          >
            {service.icon}
            <h2 className="text-2xl font-bold pb-3 text-amber-600 font-sans">
              {service.title}
            </h2>
            <p className="text-lg font-sans font-medium text-[#575757] leading-relaxed">
              {service.desc}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Service;