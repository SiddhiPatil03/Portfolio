import React from "react";

const skillGroups = [
  {
    number: "01",
    title: "Programming Languages",
    icon: "</>",
    description:
      "Strong foundation in programming languages used for application development, scripting and database queries.",
    skills: ["Java", "JavaScript", "SQL", "Python"],
  },
  {
    number: "02",
    title: "Frontend Development",
    icon: "◈",
    description:
      "Building responsive and component-based user interfaces for modern web applications.",
    skills: ["HTML", "CSS", "ReactJS", "Vite"],
  },
  {
    number: "03",
    title: "Backend Development",
    icon: "⌘",
    description:
      "Developing backend services and RESTful APIs for secure and scalable web applications.",
    skills: [
      "Node.js",
      "Express.js",
      "RESTful API Development",
      "Redis",
    ],
  },
  {
    number: "04",
    title: "Databases",
    icon: "◉",
    description:
      "Managing application data using relational and NoSQL database technologies.",
    skills: ["MySQL", "MongoDB"],
  },
  {
    number: "05",
    title: "Developer Tools",
    icon: "⚙",
    description:
      "Using modern development tools for coding, version control, API testing and deployment workflows.",
    skills: [
      "Git",
      "GitHub",
      "VS Code",
      "Postman",
      "Jupyter",
      "Docker",
    ],
  },
  {
    number: "06",
    title: "Core Concepts",
    icon: "◇",
    description:
      "Applying fundamental software engineering and modern backend concepts in projects.",
    skills: [
      "OOP",
      "DBMS",
      "DSA",
      "MongoDB Vector Search",
      "Authentication",
      "Authorization",
    ],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="section skills-section">
      <div className="container">

        <div className="section-heading skills-heading">
          <p className="eyebrow">TECHNICAL SKILLS</p>

          <h2>
            My <span>Tech Stack</span>
          </h2>

          <p>
            Technologies and concepts I use to build modern web applications,
            backend systems and data-driven solutions.
          </p>
        </div>

        <div className="skills-grid">
          {skillGroups.map((group) => (
            <div className="skill-card" key={group.number}>

              <div className="skill-card-header">
                <span className="skill-number">
                  {group.number}
                </span>

                <span className="skill-arrow">
                  ↗
                </span>
              </div>

              <div className="skill-icon">
                {group.icon}
              </div>

              <h3>{group.title}</h3>

              <p className="skill-description">
                {group.description}
              </p>

              <div className="skill-list">
                {group.skills.map((skill) => (
                  <div className="skill-item" key={skill}>
                    <span className="skill-bullet">•</span>
                    <span>{skill}</span>
                  </div>
                ))}
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}