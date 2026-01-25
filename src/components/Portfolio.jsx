import React, { useState } from 'react';
import projectImage from '../assets/react.svg'; // Placeholder, replace with actual project image

const projects = [
  {
    id: 1,
    title: "E-commerce Platform for XYZ Retail",
    technologies: ['React', 'Node.js', 'MongoDB', 'AWS'],
    image: projectImage,
    description: {
      situation: "XYZ Retail, an established retail company, sought to expand into e-commerce to reach a wider audience and streamline its sales processes. They needed a scalable, user-friendly platform to support both desktop and mobile users with features like product browsing, user reviews, secure checkout, and real-time inventory updates.",
      task: "I was responsible for building the front-end and back-end components of the platform, ensuring seamless integration with the client’s inventory and payment systems. The project goal was to create an efficient, high-performing application with a smooth user experience.",
      action: "Using React for the front-end, I designed a responsive, intuitive UI focused on user engagement and easy navigation. On the back end, I developed RESTful APIs with Node.js and MongoDB for data management. Additionally, I integrated the platform with AWS to optimize loading times and set up a CI/CD pipeline for faster deployment and testing. I worked closely with designers and QA to address usability and accessibility standards.",
      result: "The project was completed on time, leading to a 35% increase in online sales within the first three months. User feedback highlighted the site's speed and ease of use, and the client reported a substantial reduction in manual inventory management tasks.",
    },
    liveLink: "#", // Placeholder
    githubLink: "#", // Placeholder
  },
  // Add more projects here
];

const Portfolio = () => {
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <section id="portfolio" className="py-16 bg-gray-800 text-white p-4">
      <div className="container mx-auto text-center">
        <h2 className="text-4xl font-bold mb-12">Portfolio</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => (
            <div
              key={project.id}
              className="bg-gray-700 rounded-lg shadow-lg overflow-hidden cursor-pointer hover:shadow-xl transition-shadow duration-300"
              onClick={() => setSelectedProject(project)}
            >
              <img src={project.image} alt={project.title} className="w-full h-48 object-cover" />
              <div className="p-6">
                <h3 className="text-2xl font-semibold mb-2">{project.title}</h3>
                <p className="text-blue-300 mb-4">{project.technologies.join(', ')}</p>
                <button
                  className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-full transition duration-300"
                >
                  View Details
                </button>
              </div>
            </div>
          ))}
        </div>

        {selectedProject && (
          <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4">
            <div className="bg-gray-700 rounded-lg max-w-4xl max-h-full overflow-y-auto p-8 relative">
              <button
                onClick={() => setSelectedProject(null)}
                className="absolute top-4 right-4 text-white text-3xl font-bold"
              >
                &times;
              </button>
              <h3 className="text-3xl font-bold mb-4">{selectedProject.title}</h3>
              <p className="text-blue-300 text-lg mb-4">Technologies: {selectedProject.technologies.join(', ')}</p>
              <img src={selectedProject.image} alt={selectedProject.title} className="w-full h-64 object-cover mb-6" />
              <div className="text-left space-y-4">
                <p><strong>Situation:</strong> {selectedProject.description.situation}</p>
                <p><strong>Task:</strong> {selectedProject.description.task}</p>
                <p><strong>Action:</strong> {selectedProject.description.action}</p>
                <p><strong>Result:</strong> {selectedProject.description.result}</p>
              </div>
              <div className="flex justify-center space-x-4 mt-8">
                <a
                  href={selectedProject.liveLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-5 rounded-full transition duration-300"
                >
                  Live Demo
                </a>
                <a
                  href={selectedProject.githubLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-gray-600 hover:bg-gray-500 text-white font-bold py-2 px-5 rounded-full transition duration-300"
                >
                  GitHub Repo
                </a>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default Portfolio;