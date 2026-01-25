import React from 'react';
import { FaLinkedin, FaGithub, FaEnvelope } from 'react-icons/fa'; // Assuming react-icons is installed, will add installation later

const Contact = () => {
  return (
    <section id="contact" className="py-16 bg-gray-900 text-white p-4">
      <div className="container mx-auto text-center">
        <h2 className="text-4xl font-bold mb-12">Contact Me</h2>
        <div className="max-w-xl mx-auto bg-gray-800 p-8 rounded-lg shadow-lg">
          <p className="text-lg mb-6">Have a question or want to work together? Send me a message!</p>
          <form className="space-y-4">
            <div>
              <input
                type="text"
                placeholder="Your Name"
                className="w-full p-3 rounded bg-gray-700 border border-gray-600 text-white focus:outline-none focus:border-blue-500"
              />
            </div>
            <div>
              <input
                type="email"
                placeholder="Your Email"
                className="w-full p-3 rounded bg-gray-700 border border-gray-600 text-white focus:outline-none focus:border-blue-500"
              />
            </div>
            <div>
              <textarea
                placeholder="Your Message"
                rows="5"
                className="w-full p-3 rounded bg-gray-700 border border-gray-600 text-white focus:outline-none focus:border-blue-500"
              ></textarea>
            </div>
            <button
              type="submit"
              className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-6 rounded-full transition duration-300"
            >
              Send Message
            </button>
          </form>

          <div className="mt-10">
            <p className="text-xl mb-4">Or connect with me:</p>
            <div className="flex justify-center space-x-6">
              <a href="mailto:your.email@example.com" className="text-blue-400 hover:text-blue-300 text-4xl">
                <FaEnvelope />
              </a>
              <a href="https://linkedin.com/in/yourprofile" target="_blank" rel="noopener noreferrer" className="text-blue-400 hover:text-blue-300 text-4xl">
                <FaLinkedin />
              </a>
              <a href="https://github.com/yourusername" target="_blank" rel="noopener noreferrer" className="text-blue-400 hover:text-blue-300 text-4xl">
                <FaGithub />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;