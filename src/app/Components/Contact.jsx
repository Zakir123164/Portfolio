import React from 'react';

const Contact = () => {
  return (
    <section
      id="Contact"
      className="bg-black min-h-screen flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8"
    >
      <div className="w-full max-w-4xl">
        {/* Header */}
        <div className="text-center mb-10">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-2 font-sans">
            Contact Me
          </h2>
          <p className="text-sm sm:text-base md:text-lg font-serif text-gray-400">
            Cultivating Connections: Reach Out and Connect with Me.
          </p>
        </div>

        {/* Form Container */}
        <div className="bg-gray-900/40 backdrop-blur-sm p-6 sm:p-8 rounded-2xl shadow-lg">
          <form className="space-y-6">
            {/* Row 1: Name + Email */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
              <input
                type="text"
                id="name"
                name="name"
                placeholder="Name"
                className="w-full border border-gray-700 rounded-md py-3 px-4 text-white bg-transparent placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
              <input
                type="email"
                id="email"
                name="email"
                placeholder="Email"
                className="w-full border border-gray-700 rounded-md py-3 px-4 text-white bg-transparent placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>

            {/* Row 2: Phone + Service */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
              <input
                type="tel"
                id="phone"
                name="phone"
                placeholder="Phone Number"
                className="w-full border border-gray-700 rounded-md py-3 px-4 text-white bg-transparent placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
              <div className="relative">
                <select
                  id="service"
                  name="service"
                  className="w-full bg-transparent border border-gray-700 rounded-md py-3 px-4 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 appearance-none pr-8"
                >
                  <option value="">Service Of Interest</option>
                  <option value="web-development">Web Development</option>
                  <option value="ui-ux-design">UI/UX Design</option>
                  <option value="consulting">Consulting</option>
                  <option value="other">Other</option>
                </select>
                <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-400">
                  <svg
                    className="fill-current h-4 w-4"
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 20 20"
                  >
                    <path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z" />
                  </svg>
                </div>
              </div>
            </div>

            {/* Row 3: Timeline + Project Details */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
              <input
                type="text"
                id="timeline"
                name="timeline"
                placeholder="Timeline"
                className="w-full border border-gray-700 rounded-md py-3 px-4 text-white bg-transparent placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
              <textarea
                id="project-details"
                name="project-details"
                rows="4"
                placeholder="Project Details..."
                className="w-full border border-gray-700 rounded-md py-3 px-4 text-white bg-transparent placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 resize-none"
              ></textarea>
            </div>

            {/* Submit Button */}
            <div className="flex justify-center sm:justify-end">
              <button
                type="submit"
                className="w-full sm:w-auto py-3 px-10 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-md shadow-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:ring-offset-black transition duration-300 ease-in-out"
              >
                Send
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;