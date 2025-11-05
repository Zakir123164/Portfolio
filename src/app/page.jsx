import React from "react";
import Navbar from "./Components/Navbar";
import Banner from "./Components/Banner";
import Service from "./Components/Service";
import Footer from "./Components/Footer";
import Contact from "./Components/Contact";
import About from "./Components/About";

const page = () => {
  return (
    <>
      <Navbar />
      <Banner />
      <Service />
      <About/>
      <Contact />
      <Footer />
    </>
  );
};

export default page;
