
import React from "react";

export default function ProjectDetails({ project, onBack }) {
  return (
    <main className="project-details section">
      <div className="container narrow">

        <button className="back-button" onClick={onBack}>
          ← Back to Portfolio
        </button>

        <div className="detail-header">
          <p className="eyebrow">{project.category}</p>
          <h1>{project.title}</h1>
          <p>{project.description}</p>
        </div>

        <div className="detail-layout">

          <div className="detail-main">

            <div className="detail-card">
              <h2>Project Overview</h2>
              <p>{project.details}</p>
            </div>

            <div className="detail-card">
              <h2>Key Features</h2>
              <ul className="feature-list">
                <li>Responsive and user-friendly interface</li>
                <li>Structured frontend and backend architecture</li>
                <li>Secure API and database integration</li>
                <li>Designed with scalability in mind</li>
              </ul>
            </div>

          </div>

          <aside className="detail-side">

            {/* Technology Stack */}
            <div className="detail-card">
              <h3>Technology Stack</h3>

              <div className="tech-stack-text">
                {project.tech.join(", ")}
              </div>
            </div>

            {/* Project Links */}
            <div className="detail-card">
              <h3>Project Links</h3>

              <a
                className="outline-btn full"
                href={project.github}
                target="_blank"
                rel="noreferrer"
              >
                GitHub ↗
              </a>

              <a
                className="outline-btn full"
                href={project.live}
                target="_blank"
                rel="noreferrer"
              >
                Live Demo ↗
              </a>
            </div>

          </aside>

        </div>
      </div>
    </main>
  );
}
