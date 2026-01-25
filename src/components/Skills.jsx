import React from 'react';
import {
  FaHtml5,
  FaCss3Alt,
  FaJsSquare,
  FaReact,
  FaNodeJs,
  FaPython,
  FaGitAlt,
  FaDocker,
  FaAws,
  FaWordpress,
} from 'react-icons/fa';
import {
  SiTailwindcss,
  SiMongodb,
  SiPostgresql,
  SiTypescript,
} from 'react-icons/si';

const skills = [
  { name: 'HTML5', icon: <FaHtml5 size={50} className="text-orange-500" /> },
  { name: 'CSS3', icon: <FaCss3Alt size={50} className="text-blue-500" /> },
  { name: 'JavaScript', icon: <FaJsSquare size={50} className="text-yellow-500" /> },
  { name: 'TypeScript', icon: <SiTypescript size={50} className="text-blue-400" /> },
  { name: 'React', icon: <FaReact size={50} className="text-blue-300" /> },
  { name: 'Node.js', icon: <FaNodeJs size={50} className="text-green-500" /> },
  { name: 'Python', icon: <FaPython size={50} className="text-blue-600" /> },
  { name: 'Tailwind CSS', icon: <SiTailwindcss size={50} className="text-cyan-400" /> },
  { name: 'MongoDB', icon: <SiMongodb size={50} className="text-green-600" /> },
  { name: 'PostgreSQL', icon: <SiPostgresql size={50} className="text-blue-700" /> },
  { name: 'Git', icon: <FaGitAlt size={50} className="text-orange-600" /> },
  { name: 'Docker', icon: <FaDocker size={50} className="text-blue-700" /> },
  { name: 'AWS', icon: <FaAws size={50} className="text-orange-400" /> },
  { name: 'WordPress', icon: <FaWordpress size={50} className="text-blue-500" /> },
];

const Skills = () => {
  return (
    <section id="skills" className="py-16">
      <div className="container mx-auto text-center">
        <h2 className="text-4xl font-bold mb-12">My Skills</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
          {skills.map((skill, index) => (
            <div
              key={index}
              className="flex flex-col items-center p-6 bg-gray-800 rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300"
            >
              {skill.icon}
              <p className="mt-4 text-xl font-semibold text-gray-200">
                {skill.name}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;