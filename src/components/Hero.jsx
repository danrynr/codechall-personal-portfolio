import React from 'react';
import profilePic from '../assets/react.svg'; // Placeholder, replace with actual image

const Hero = () => {
  return (
    <section id="hero" className="flex flex-col items-center justify-center min-h-screen bg-gray-900 text-white p-4">
      <img
        src={profilePic}
        alt="Developer's Photo"
        className="w-32 h-32 rounded-full mb-6 border-4 border-blue-500"
      />
      <h1 className="text-5xl font-bold mb-3">John Doe</h1>
      <h2 className="text-2xl text-blue-300 mb-4">Full-Stack Web Developer</h2>
      <p className="text-lg text-center max-w-2xl mb-8">
        Building scalable and high-performance web solutions for your business needs, with a focus on user experience and robust architecture.
      </p>
      <div className="flex space-x-4">
        <a
          href="#portfolio"
          className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-6 rounded-full transition duration-300"
        >
          View Portfolio
        </a>
        <a
          href="#contact"
          className="bg-gray-700 hover:bg-gray-600 text-white font-bold py-3 px-6 rounded-full transition duration-300"
        >
          Contact Me
        </a>
      </div>
    </section>
  );
};

export default Hero;