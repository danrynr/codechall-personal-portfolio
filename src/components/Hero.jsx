import React from "react";
import { FaGithub, FaLinkedin, FaTwitter } from "react-icons/fa";

const Hero = () => {
  return (
    <section
      id="hero"
      className="flex flex-col md:flex-row items-center justify-between min-h-screen"
    >
      <div className="md:w-1/2 text-center md:text-left mb-10 md:mb-0">
        <h1 className="text-5xl md:text-7xl font-bold mb-4">
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-600">
            Daniel Reynard Kurniawan
          </span>
        </h1>
        <h2 className="text-2xl md:text-3xl text-gray-300 mb-6">
          Full-Stack Web Developer
        </h2>
        <p className="text-lg text-gray-400 max-w-xl mx-auto md:mx-0 mb-8">
          I build beautiful and functional websites. Let's work together to
          bring your ideas to life.
        </p>
        <div className="flex justify-center md:justify-start space-x-6">
          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-400 hover:text-accent transition duration-300"
          >
            <FaGithub size={30} />
          </a>
          <a
            href="https://linkedin.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-400 hover:text-accent transition duration-300"
          >
            <FaLinkedin size={30} />
          </a>
          <a
            href="https://twitter.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-400 hover:text-accent transition duration-300"
          >
            <FaTwitter size={30} />
          </a>
        </div>
      </div>
      <div className="md:w-1/2 flex justify-center">
        <img
          src="https://picsum.photos/seed/picsum/400/400"
          alt="Developer's Photo"
          className="rounded-full w-80 h-80 md:w-96 md:h-96 object-cover border-4 border-accent"
        />
      </div>
    </section>
  );
};

export default Hero;
