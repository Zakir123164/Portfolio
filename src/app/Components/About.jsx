import React from 'react'
import aboutp from '../Images/WhatsApp Image 2025-10-30 at 10.36.01 AM.jpeg'
import Image from 'next/image'

const About = () => {
  return (
    <>
      <section className="about bg-black py-16 px-6 md:px-10 lg:px-20">
        <div className="container mx-auto">
          {/* Heading */}
          <div className="AboutHead">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-center mb-2 font-sans text-white">
              About Me
            </h2>
            <p className="text-sm sm:text-base md:text-lg font-normal font-serif text-gray-400 text-center pt-3 mb-10">
              User Interface and User Experience and Also Web Development.
            </p>
          </div>

          {/* Content */}
          <div className="aboutContent flex flex-col lg:flex-row justify-between items-center gap-10">
            {/* Image section */}
            <div className="img-part flex justify-center w-full lg:w-1/2">
              <div className="relative w-60 h-60 sm:w-72 sm:h-72 md:w-96 md:h-96 lg:w-[400px] lg:h-[450px]">
                <Image
                  className="rounded-full object-cover"
                  src={aboutp}
                  alt="About Image"
                  fill
                  priority
                />
              </div>
            </div>

            {/* Text section */}
            <div className="aboutPera text-gray-400 font-main text-base sm:text-lg md:text-xl leading-relaxed lg:w-1/2">
              <p>
                A software engineer, the modern-day architect of digital realms,
                navigates the ethereal landscapes of code, sculpting intangible
                structures that shape our technological world. With fingers
                poised over keyboards like virtuoso pianists, they compose
                symphonies of logic, their minds a labyrinth of algorithms and
                solutions.
              </p>
              <p className="mt-4">
                Their canvas is a screen, a vast expanse where lines of code
                dance in intricate patterns, weaving the fabric of programs and
                applications. Each keystroke is a brushstroke, crafting intricate
                architectures and breathing life into innovative designs.
              </p>
              <p className="mt-4">
                In this digital atelier, they don the mantle of problem solvers,
                confronting bugs and glitches like valiant knights in an
                ever-evolving quest for perfection. Debugging becomes a noble
                pursuit, unraveling the mysteries hidden within the tangled webs
                of code.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

export default About
