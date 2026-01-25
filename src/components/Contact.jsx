import React from 'react';
import { FaLinkedin, FaGithub, FaEnvelope } from 'react-icons/fa';

const Contact = () => {
  return (
    <section id="contact" className="py-16">
      <div className="container mx-auto text-center">
        <h2 className="text-4xl font-bold mb-12">Get in Touch</h2>
        <div className="max-w-2xl mx-auto bg-gray-800 p-8 rounded-lg shadow-lg">
          <p className="text-lg mb-6 text-gray-300">
            I'm always open to discussing new projects, creative ideas, or
            opportunities to be part of your visions.
          </p>
          <form className="space-y-6">
            <div>
              <input
                type="text"
                placeholder="Your Name"
                className="w-full p-3 rounded bg-gray-700 border border-gray-600 text-white focus:outline-none focus:border-accent"
              />
            </div>
            <div>
              <input
                type="email"
                placeholder="Your Email"
                className="w-full p-3 rounded bg-gray-700 border border-gray-600 text-white focus:outline-none focus:border-accent"
              />
            </div>
            <div>
              <input
                type="text"
                placeholder="Subject"
                className="w-full p-3 rounded bg-gray-700 border border-gray-600 text-white focus:outline-none focus:border-accent"
              />
            </div>
            <div>
              <textarea
                placeholder="Your Message"
                rows="5"
                className="w-full p-3 rounded bg-gray-700 border border-gray-600 text-white focus:outline-none focus:border-accent"
              ></textarea>
            </div>
            <button
              type="submit"
              className="bg-accent hover:bg-purple-700 text-white font-bold py-3 px-8 rounded-full transition duration-300"
            >
              Send Message
            </button>
          </form>

          <div className="mt-10">
            <p className="text-xl mb-4 text-gray-300">Find me on:</p>
            <div className="flex justify-center space-x-6">
              <a
                href="mailto:your.email@example.com"
                className="text-gray-400 hover:text-accent transition duration-300"
              >
                <FaEnvelope size={30} />
              </a>
              <a
                href="https://linkedin.com/in/yourprofile"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-accent transition duration-300"
              >
                <FaLinkedin size={30} />
              </a>
              <a
                href="https://github.com/yourusername"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-accent transition duration-300"
              >
                <FaGithub size={30} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;