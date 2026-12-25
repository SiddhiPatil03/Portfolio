import React from "react";
import { projects } from "../data/projects";

export default function Projects({ onOpenProject }) {
  return (
    <section id="projects" className="section">
      <div className="container">
        <div className="section-heading">
          <p className="eyebrow">Featured Work</p>
          <h2>Projects that <span>solve problems.</span></h2>
          <p>Selected projects built with modern technologies and real-world use cases.</p>
        </div>

        <div className="projects-grid">
          {projects.map((project, index) => (
            <article className="project-card" key={project.id}>
              <div className="project-top">
                <span className="project-index">0{index + 1}</span>
                <span className="project-category">{project.category}</span>
              </div>
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <div className="project-tags">
  {project.tech.map((tech) => (
    <span key={tech}>{tech}</span>
  ))}
</div>
              <button className="project-link" onClick={() => onOpenProject(project)}>
                View Project Details <span>→</span>
              </button>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
