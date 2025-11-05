import React from 'react'
import aboutp from '../Images/WhatsApp Image 2025-10-30 at 10.36.01 AM.jpeg'
import Image from 'next/image'


const About = () => {
  return (
    <>
       <section className="about">
        <div className="container">
            <div className="AboutHead">
             <h2 className="text-4xl md:text-5xl font-bold text-center mb-2 font-sans text-white">
             About me
            </h2>
            <p className='text-base md:text-lg font-normal font-serif text-gray-400 text-center pt-3 mb-10'>
             User Interface and User Experience and Also Web Development .
            </p>         
       </div>
       <div className="aboutContent flex justify-between items-center">
        <div className="img-part w-[500px] h-[600px]">
        <Image className='rounded-full' src={aboutp} alt='img' />
         </div>
         <div className="aboutPera font-medium font-main text-[20px] text-[#959595] w-[631px]">
        <p>A software engineer, the modern-day architect of digital realms, navigates the ethereal landscapes of code, 
        sculpting intangible structures that shape our technological world. With fingers poised over keyboards like virtuoso pianists,
        they compose symphonies of logic, their minds a labyrinth of algorithms and solutions.Their canvas is a screen,
         a vast expanse where lines of code dance in intricate patterns, weaving the fabric of programs and applications.
         Each keystroke is a brushstroke, crafting intricate architectures and breathing life into innovative designs.
         In this digital atelier, they don the mantle of problem solvers, confronting bugs and glitches like valiant knights in an ever-evolving quest for perfection.
         Debugging becomes a noble pursuit, unraveling the mysteries hidden within the tangled webs of code. designs.In this digital atelier.</p>
         </div>
       </div>
        </div>
       </section>
    </>
  )
}

export default About