import React from "react";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div>
          <strong>Siddhi Patil</strong>
          <p>MERN Stack Developer</p>
        </div>
        <p>© {new Date().getFullYear()} Siddhi Patil. Built with React.</p>
      </div>
    </footer>
  );
}
