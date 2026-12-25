import React, { useState } from "react";
import Navbar from "./components/Navbar";
import Home from "./components/Home";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Experience from "./components/Experience";

import Contact from "./components/Contact";
import Footer from "./components/Footer";
import ProjectDetails from "./components/ProjectDetails";

export default function App() {
  const [selectedProject, setSelectedProject] = useState(null);

  const goToSection = (id) => {
    setSelectedProject(null);
    setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    }, 0);
  };

  if (selectedProject) {
    return (
      <>
        <Navbar onNavigate={goToSection} />
        <ProjectDetails
          project={selectedProject}
          onBack={() => setSelectedProject(null)}
        />
      </>
    );
  }

  return (
    <>
      <Navbar onNavigate={goToSection} />
      <main>
        <Home onNavigate={goToSection} />
        <About />
        <Skills />
        <Projects onOpenProject={setSelectedProject} />
        <Experience />
       
        <Contact />
      </main>
      <Footer />
    </>
  );
}
