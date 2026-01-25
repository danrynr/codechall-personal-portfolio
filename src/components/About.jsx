import React from "react";

const About = () => {
  return (
    <section id="about" className="py-16 bg-gray-800 text-white p-4">
      <div className="container mx-auto text-center">
        <h2 className="text-4xl font-bold mb-8">About Me</h2>
        <div className="max-w-3xl mx-auto leading-relaxed">
          <p className="mb-6">
            I am a passionate Full-Stack Web Developer with 5+ years of
            experience in building dynamic and responsive web applications. My
            journey in web development started with a fascination for how
            technology can solve real-world problems and create engaging user
            experiences. I have a strong background in both front-end and
            back-end technologies, allowing me to tackle projects holistically
            from conception to deployment.
          </p>
          <h3 className="text-2xl font-semibold mb-4">Core Skills</h3>
          <p className="mb-6">
            JavaScript, React, Node.js, Express, Postgresql, Python, Django,
            SQL, RESTful APIs, Git, Docker.
          </p>
          <h3 className="text-2xl font-semibold mb-4">Key Values</h3>
          <p className="mb-6">
            My work is driven by a commitment to timeliness, ensuring projects
            are delivered on schedule without compromising quality. I pay
            meticulous attention to detail, crafting clean, efficient, and
            maintainable code. Clear and open communication is at the heart of
            my collaborative process, ensuring all stakeholders are aligned and
            informed throughout the development lifecycle.
          </p>
        </div>
      </div>
    </section>
  );
};

export default About;
