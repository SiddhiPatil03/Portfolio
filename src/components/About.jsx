import React from "react";

export default function About() {
  return (
    <section id="about" className="section about-section">
      <div className="container about-grid">

        {/* LEFT SIDE */}
        <div className="about-intro">

          <p className="eyebrow">ABOUT ME</p>

          <h2>
            Hi, I’m
            <br />
            <span>Siddhi Patil</span>
          </h2>

          <h3>
            MERN Stack Developer&nbsp; | &nbsp;Data Science&nbsp; | &nbsp;Problem Solver
          </h3>

          <p className="about-description">
            I am a final-year B.Tech student specializing in Computer Science
            and Data Science, with a strong interest in building modern,
            scalable web applications and solving real-world problems through
            technology.
          </p>

          <p className="about-description">
            I enjoy working with JavaScript, React, Node.js, Express.js and
            MongoDB, while also exploring data science, backend development,
            databases and AI-powered technologies.
          </p>

          <div className="about-info">

            <div className="about-info-item">
              <span className="about-info-icon">🎓</span>

              <div>
                <strong>Education</strong>

                <small>
                  B.Tech CSE (Data Science)
                  <br />
                  GPA: 9.3 / 10.0
                </small>
              </div>
            </div>

            <div className="about-info-item">
              <span className="about-info-icon">💻</span>

              <div>
                <strong>Focus</strong>

                <small>
                  MERN Stack
                  <br />
                  Backend & Data
                </small>
              </div>
            </div>

            <div className="about-info-item">
              <span className="about-info-icon">✉</span>

              <div>
                <strong>Email</strong>

                <small>
                  sid.p2303@gmail.com
                </small>
              </div>
            </div>

          </div>

          <div className="about-bottom-text">
            BUILDING SOLUTIONS
            <span>•</span>
            LEARNING EVERYDAY
            <span>•</span>
            GROWING TOGETHER
          </div>

        </div>


        {/* RIGHT SIDE */}
        <div className="about-cards">

          <div className="about-card">
            <div className="about-card-icon">&lt;/&gt;</div>

            <h4>Web Development</h4>

            <p>
              Building responsive and scalable web applications using
              React.js, Vite, Node.js, Express.js and REST APIs.
            </p>
          </div>


          <div className="about-card">
            <div className="about-card-icon">◉</div>

            <h4>Data Science</h4>

            <p>
              Studying Data Science with an interest in databases,
              data-driven solutions and AI-powered technologies.
            </p>
          </div>


          <div className="about-card">
            <div className="about-card-icon">◇</div>

            <h4>Backend Development</h4>

            <p>
              Developing backend services with Node.js and Express.js,
              including RESTful APIs, authentication and secure data handling.
            </p>
          </div>


          <div className="about-card">
            <div className="about-card-icon">▣</div>

            <h4>Database & Performance</h4>

            <p>
              Working with MongoDB, MySQL and Redis for data management,
              caching and efficient application performance.
            </p>
          </div>

        </div>

      </div>
    </section>
  );
}