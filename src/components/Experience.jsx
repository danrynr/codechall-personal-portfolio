import React from 'react';

const experiences = [
  {
    id: 1,
    title: "Senior Full-Stack Developer",
    company: "Tech Innovations Inc.",
    timeline: "Jan 2022 - Present",
    responsibilities: [
      "Led the development of scalable web applications using React, Node.js, and PostgreSQL.",
      "Implemented robust RESTful APIs and integrated third-party services.",
      "Mentored junior developers and conducted code reviews to ensure code quality.",
      "Contributed to architectural decisions and system design.",
    ],
  },
  {
    id: 2,
    title: "Full-Stack Developer",
    company: "Web Solutions Co.",
    timeline: "Mar 2019 - Dec 2021",
    responsibilities: [
      "Developed and maintained client-side applications with Angular and server-side logic with Python/Django.",
      "Designed and managed database schemas for new features.",
      "Collaborated with UI/UX designers to translate wireframes into interactive web experiences.",
    ],
  },
  {
    id: 3,
    title: "Junior Web Developer",
    company: "Startup Hub",
    timeline: "Sep 2017 - Feb 2019",
    responsibilities: [
      "Assisted in the development of front-end components using HTML, CSS, and JavaScript.",
      "Supported back-end development tasks and database management.",
      "Debugged and resolved issues across various web platforms.",
    ],
  },
];

const Experience = () => {
  return (
    <section id="experience" className="py-16 bg-gray-900 text-white p-4">
      <div className="container mx-auto text-center">
        <h2 className="text-4xl font-bold mb-12">Experience</h2>
        <div className="space-y-10">
          {experiences.map((exp) => (
            <div key={exp.id} className="bg-gray-800 p-8 rounded-lg shadow-lg max-w-3xl mx-auto text-left">
              <h3 className="text-3xl font-semibold text-blue-300 mb-2">{exp.title}</h3>
              <p className="text-xl font-medium mb-2">{exp.company}</p>
              <p className="text-gray-400 mb-4">{exp.timeline}</p>
              <ul className="list-disc list-inside space-y-2">
                {exp.responsibilities.map((res, index) => (
                  <li key={index} className="text-lg">
                    {res}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;