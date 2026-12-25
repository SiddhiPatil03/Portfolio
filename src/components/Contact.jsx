import React, { useState } from "react";

export default function Contact() {
  const [sent, setSent] = useState(false);

  const submit = (event) => {
    event.preventDefault();
    setSent(true);
  };

  return (
    <section id="contact" className="section alt-section">
      <div className="container contact-grid">
        <div>
          <p className="eyebrow">Get In Touch</p>
          <h2>Let's build something <span>great together.</span></h2>
          <p className="contact-text">
            I am open to internships, fresher opportunities and interesting
            software-development projects.
          </p>

          <div className="contact-info">
            <a href="mailto:your-email@example.com">✉ your-email@example.com</a>
            <a href="https://www.linkedin.com/" target="_blank" rel="noreferrer">in LinkedIn Profile</a>
            <a href="https://github.com/" target="_blank" rel="noreferrer">◈ GitHub Profile</a>
          </div>
        </div>

        <form className="contact-form" onSubmit={submit}>
          <input required placeholder="Your Name" />
          <input required type="email" placeholder="Your Email" />
          <input placeholder="Subject" />
          <textarea required rows="6" placeholder="Your Message"></textarea>
          <button className="primary-btn" type="submit">
            {sent ? "Message Ready ✓" : "Send Message →"}
          </button>
        </form>
      </div>
    </section>
  );
}
