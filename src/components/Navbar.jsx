import React, { useState } from "react";

export default function Navbar({ onNavigate }) {
  const [open, setOpen] = useState(false);

  const links = [
    ["Home", "home"],
    ["About", "about"],
    ["Skills", "skills"],
    ["Projects", "projects"],
    ["Experience", "experience"],
   
    ["Contact", "contact"]
  ];

  const navigate = (id) => {
    setOpen(false);
    onNavigate(id);
  };

  return (
    <header className="navbar">
      <div className="nav-inner">
        <button className="brand" onClick={() => navigate("home")}>
          <span className="brand-box">SP</span>
          <span>Siddhi Patil</span>
        </button>

        <button className="menu-button" onClick={() => setOpen(!open)} aria-label="Menu">
          ☰
        </button>

        <nav className={open ? "nav-links open" : "nav-links"}>
          {links.map(([label, id]) => (
            <button key={id} onClick={() => navigate(id)}>
              {label}
            </button>
          ))}
        </nav>

        <button className="nav-cta" onClick={() => navigate("contact")}>
          Let's Talk
        </button>
      </div>
    </header>
  );
}
