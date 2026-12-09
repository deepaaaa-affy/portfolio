import { useEffect, useState } from "react";
import Navbar from "./components/Navbar.jsx";
import Hero from "./components/Hero.jsx";
import About from "./components/About.jsx";
import Skills from "./components/Skills.jsx";
import Projects from "./components/Projects.jsx";
import Experience from "./components/Experience.jsx";
import Contact from "./components/Contact.jsx";
import Footer from "./components/Footer.jsx";
import DemoModal from "./components/DemoModal.jsx";
import { getProjects } from "./api.js";
import fallbackProjects from "./data/projects.js";

function initialTheme() {
  try {
    const saved = localStorage.getItem("theme");
    if (saved) return saved;
  } catch {}
  return window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

export default function App() {
  const [projects, setProjects] = useState(fallbackProjects);
  const [openProject, setOpenProject] = useState(null);
  const [theme, setTheme] = useState(initialTheme);

  useEffect(() => {
    getProjects().then(setProjects);
  }, []);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try {
      localStorage.setItem("theme", theme);
    } catch {}
  }, [theme]);

  return (
    <>
      <Navbar theme={theme} onToggleTheme={() => setTheme(theme === "dark" ? "light" : "dark")} />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects projects={projects} onRun={setOpenProject} />
        <Experience />
        <Contact />
      </main>
      <Footer />
      {openProject && <DemoModal project={openProject} onClose={() => setOpenProject(null)} />}
    </>
  );
}
