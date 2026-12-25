import React from "react";

export default function Home({ onNavigate }) {
  return (
    <section id="home" className="hero section">
      <div className="container hero-grid">
        <div className="hero-content">
          <div className="status">
            <span className="status-dot"></span>
            Available for opportunities
          </div>

          <p className="eyebrow">Hello, I'm</p>
          <h1>
            Siddhi <span>Patil</span>
          </h1>

          <h2>MERN Stack Developer</h2>

          <p className="hero-text">
            I build modern, scalable and user-focused web applications using
            MongoDB, Express.js, React and Node.js.
          </p>

          <div className="hero-actions">
            <button
              className="primary-btn"
              onClick={() => onNavigate("projects")}
            >
              View My Projects <span>→</span>
            </button>

            <a
  className="secondary-btn"
  href="/Resume%20(24).pdf"
  download="Siddhi_Patil_Resume.pdf"
>
  Download Resume
</a>
          </div>

          <div className="social-row">
            <a
              href="https://github.com/"
              target="_blank"
              rel="noreferrer"
            >
              GitHub ↗
            </a>

            <a
              href="https://www.linkedin.com/"
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn ↗
            </a>

            <a
  href="https://mail.google.com/mail/?view=cm&fs=1&to=sid.p2303@gmail.com"
  target="_blank"
  rel="noreferrer"
>
  Email ↗
</a>
          </div>
        </div>

        {/* RIGHT SIDE - PROFILE PHOTO */}
        <div className="hero-visual">
          <div className="glow"></div>

          <div className="profile-window">
            <img
              src="/profile.jpg"
              alt="Siddhi Patil"
              className="profile-image"
            />
          </div>

          {/* Keep the same floating cards */}
          <div className="floating-card card-one">
            ⚡
            <strong>Clean Code</strong>
            <small>Built to scale</small>
          </div>

          <div className="floating-card card-two">
            ◆
            <strong>MERN Stack</strong>
            <small>Modern web apps</small>
          </div>
        </div>
      </div>
    </section>
  );
}