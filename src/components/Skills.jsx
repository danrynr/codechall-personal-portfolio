import React from 'react';

const Skills = () => {
  const frontEndSkills = ['HTML', 'CSS', 'JavaScript', 'React', 'Angular', 'Vue.js', 'TypeScript', 'Redux', 'Bootstrap', 'Tailwind CSS'];
  const backEndSkills = ['Node.js', 'Express.js', 'Python', 'Django', 'Flask', 'Ruby on Rails', 'MongoDB', 'PostgreSQL', 'MySQL', 'RESTful APIs', 'GraphQL'];
  const devOpsTools = ['Git', 'Docker', 'Kubernetes', 'AWS', 'Azure', 'Google Cloud Platform', 'Jenkins', 'CircleCI', 'Jira', 'VS Code'];

  const SkillCategory = ({ title, skills }) => (
    <div className="w-full md:w-1/3 p-4">
      <h3 className="text-2xl font-semibold mb-4 text-blue-300">{title}</h3>
      <ul className="list-disc list-inside space-y-2">
        {skills.map((skill, index) => (
          <li key={index} className="text-lg">
            {skill}
          </li>
        ))}
      </ul>
    </div>
  );

  return (
    <section id="skills" className="py-16 bg-gray-900 text-white p-4">
      <div className="container mx-auto text-center">
        <h2 className="text-4xl font-bold mb-12">Skills</h2>
        <div className="flex flex-wrap justify-center">
          <SkillCategory title="Front-End" skills={frontEndSkills} />
          <SkillCategory title="Back-End" skills={backEndSkills} />
          <SkillCategory title="DevOps & Tools" skills={devOpsTools} />
        </div>
      </div>
    </section>
  );
};

export default Skills;