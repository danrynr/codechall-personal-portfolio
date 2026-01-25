import React from 'react';

const projects = [
  {
    id: 1,
    title: "E-commerce Platform",
    category: "Web Development",
    image: "https://picsum.photos/seed/project1/400/300",
    description: "Developed a full-stack e-commerce solution with user authentication and payment gateway integration.",
    liveLink: "#",
    githubLink: "#",
  },
  {
    id: 2,
    title: "Mobile Game",
    category: "Game Development",
    image: "https://picsum.photos/seed/project2/400/300",
    description: "Created a 2D mobile game with intuitive controls and engaging gameplay.",
    liveLink: "#",
    githubLink: "#",
  },
  {
    id: 3,
    title: "AI Chatbot",
    category: "Artificial Intelligence",
    image: "https://picsum.photos/seed/project3/400/300",
    description: "Implemented an AI-powered chatbot for customer support with natural language processing.",
    liveLink: "#",
    githubLink: "#",
  },
  {
    id: 4,
    title: "Portfolio Website",
    category: "Web Design",
    image: "https://picsum.photos/seed/project4/400/300",
    description: "Designed and developed a personal portfolio website to showcase projects and skills.",
    liveLink: "#",
    githubLink: "#",
  },
  {
    id: 5,
    title: "Data Visualization Dashboard",
    category: "Data Science",
    image: "https://picsum.photos/seed/project5/400/300",
    description: "Built an interactive dashboard to visualize complex datasets and extract insights.",
    liveLink: "#",
    githubLink: "#",
  },
  {
    id: 6,
    title: "Blockchain Application",
    category: "Blockchain",
    image: "https://picsum.photos/seed/project6/400/300",
    description: "Developed a decentralized application using blockchain technology for secure transactions.",
    liveLink: "#",
    githubLink: "#",
  },
];

const Portfolio = () => {
  return (
    <section id="portfolio" className="py-16">
      <div className="container mx-auto text-center">
        <h2 className="text-4xl font-bold mb-12">My Portfolio</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => (
            <div
              key={project.id}
              className="relative rounded-lg shadow-lg overflow-hidden group"
            >
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-60 object-cover transform group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-black bg-opacity-70 flex flex-col items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <h3 className="text-2xl font-semibold text-white mb-2">
                  {project.title}
                </h3>
                <p className="text-gray-300 text-center px-4 mb-4">
                  {project.description}
                </p>
                <div className="flex space-x-4">
                  <a
                    href={project.liveLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-accent hover:bg-purple-700 text-white font-bold py-2 px-4 rounded-full transition duration-300"
                  >
                    Live Demo
                  </a>
                  <a
                    href={project.githubLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-gray-600 hover:bg-gray-500 text-white font-bold py-2 px-4 rounded-full transition duration-300"
                  >
                    GitHub
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Portfolio;