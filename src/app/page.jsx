import React from "react";
import Navbar from "./Components/Navbar";
import Banner from "./Components/Banner";
import Service from "./Components/Service";
import Contact from "./Components/Contact";
import About from "./Components/About";
import Footer from "./Components/Footer"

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
