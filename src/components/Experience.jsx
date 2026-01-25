import React from 'react';
import { FaBriefcase } from 'react-icons/fa'; // Using a briefcase icon as an example

const experiences = [
  {
    id: 1,
    title: "Senior Full-Stack Developer",
    company: "Tech Innovations Inc.",
    timeline: "Jan 2022 - Present",
    description:
      "Led the development of scalable web applications using React, Node.js, and PostgreSQL. Implemented robust RESTful APIs, integrated third-party services, mentored junior developers, and contributed to architectural decisions and system design.",
  },
  {
    id: 2,
    title: "Full-Stack Developer",
    company: "Web Solutions Co.",
    timeline: "Mar 2019 - Dec 2021",
    description:
      "Developed and maintained client-side applications with Angular and server-side logic with Python/Django. Designed and managed database schemas for new features, and collaborated with UI/UX designers to translate wireframes into interactive web experiences.",
  },
  {
    id: 3,
    title: "Junior Web Developer",
    company: "Startup Hub",
    timeline: "Sep 2017 - Feb 2019",
    description:
      "Assisted in the development of front-end components using HTML, CSS, and JavaScript. Supported back-end development tasks and database management, and debugged and resolved issues across various web platforms.",
  },
];

const Experience = () => {
  return (
    <section id="experience" className="py-16">
      <div className="container mx-auto text-center">
        <h2 className="text-4xl font-bold mb-12">Experience</h2>
        <div className="relative timeline">
          {experiences.map((exp, index) => (
            <div
              key={exp.id}
              className={`mb-8 flex justify-between items-center w-full ${
                index % 2 === 0 ? 'flex-row-reverse' : 'flex-row'
              }`}
            >
              <div className="order-1 w-5/12"></div>
              <div className="z-10 flex items-center order-1 bg-accent shadow-xl w-8 h-8 rounded-full">
                <h1 className="mx-auto font-semibold text-lg text-white">
                  <FaBriefcase />
                </h1>
              </div>
              <div className="order-1 bg-gray-800 rounded-lg shadow-lg w-5/12 px-6 py-4">
                <h3 className="mb-3 font-bold text-accent text-xl">
                  {exp.title}
                </h3>
                <p className="text-sm leading-snug tracking-wide text-gray-300 text-opacity-100">
                  {exp.company} | {exp.timeline}
                </p>
                <p className="text-base leading-snug tracking-wide text-gray-400 text-opacity-100 mt-3">
                  {exp.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;