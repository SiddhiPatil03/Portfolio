import React from "react";

export default function Experience() {
  return (
    <section id="experience" className="section experience-section">
      <div className="container">

        <div className="section-heading">
          <p className="eyebrow">EXPERIENCE & LEARNING</p>

          <h2>
            My <span>Journey</span>
          </h2>

          <p>
            Practical experience, project work and continuous learning that
            have shaped my development journey.
          </p>
        </div>

        <div className="experience-layout">

          {/* EXPERIENCE */}
          <div className="experience-main">

            <div className="experience-card">

              <div className="experience-top">
                <div>
                  <span className="experience-label">
                    EXPERIENCE
                  </span>

                  <h3>Web Development Intern</h3>

                  <p className="experience-company">
                    Web Development
                  </p>
                </div>

                <span className="experience-date">
                  June 2023 — August 2023
                </span>
              </div>

              <div className="experience-divider"></div>

              <p className="experience-intro">
                Gained practical experience in developing responsive web
                applications and integrating frontend interfaces with
                backend services and databases.
              </p>

              <div className="experience-points">

                <div className="experience-point">
                  <span>01</span>
                  <p>
                    Developed responsive web applications using HTML, CSS,
                    JavaScript and React.js.
                  </p>
                </div>

                <div className="experience-point">
                  <span>02</span>
                  <p>
                    Built and integrated REST APIs using Node.js and
                    Express.js for frontend-backend communication.
                  </p>
                </div>

                <div className="experience-point">
                  <span>03</span>
                  <p>
                    Worked with MongoDB for storing, retrieving and managing
                    application data.
                  </p>
                </div>

                <div className="experience-point">
                  <span>04</span>
                  <p>
                    Debugged application issues, tested features and
                    collaborated on implementing new functionality.
                  </p>
                </div>

              </div>

              <div className="experience-tech">
                <span>HTML</span>
                <span>CSS</span>
                <span>JavaScript</span>
                <span>React.js</span>
                <span>Node.js</span>
                <span>Express.js</span>
                <span>MongoDB</span>
              </div>

            </div>

          </div>


          {/* LEARNING */}
          <div className="learning-side">

            <div className="learning-card">

              <div className="learning-header">
                <span className="experience-label">
                  CURRENTLY LEARNING
                </span>

                <span className="learning-symbol">
                  ↗
                </span>
              </div>

              <h3>
                Building Beyond
                <br />
                the Basics
              </h3>

              <p>
                Exploring modern technologies through projects, hands-on
                development and continuous practice.
              </p>

              <div className="learning-list">

                <div className="learning-item">
                  <span>01</span>
                  <div>
                    <strong>Full-Stack Development</strong>
                    <small>
                      MERN applications and REST APIs
                    </small>
                  </div>
                </div>

                <div className="learning-item">
                  <span>02</span>
                  <div>
                    <strong>Backend & Performance</strong>
                    <small>
                      Redis, caching and scalable APIs
                    </small>
                  </div>
                </div>

                <div className="learning-item">
                  <span>03</span>
                  <div>
                    <strong>Data & AI</strong>
                    <small>
                      Vector search and data-driven applications
                    </small>
                  </div>
                </div>

                <div className="learning-item">
                  <span>04</span>
                  <div>
                    <strong>Problem Solving</strong>
                    <small>
                      Java, DSA and coding practice
                    </small>
                  </div>
                </div>

              </div>

            </div>


            <div className="learning-highlight">

              <span className="highlight-number">
                03+
              </span>

              <div>
                <strong>Years of Learning</strong>

                <p>
                  From academic projects and internship experience to
                  full-stack development and personal projects.
                </p>
              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}