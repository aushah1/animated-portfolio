import React, { useState } from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Marquee from "./components/Marquee";
import About from "./components/About";
import SelectedWork from "./components/SelectedWork";
import Skills from "./components/Skills";
import Achievements from "./components/Achievements";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import ProjectPage from "./components/ProjectPage";
import GrainyBg from "./components/GrainyBg";
import { projects } from "./data/projects.js";

function App() {
  const [activeProject, setActiveProject] = useState(null);

  const getNextProject = (current) => {
    const idx = projects.findIndex((p) => p.id === current.id);
    return projects[(idx + 1) % projects.length];
  };

  const handleSelectProject = (project) => {
    window.scrollTo(0, 0);
    setActiveProject(project);
  };

  const handleBack = () => setActiveProject(null);

  if (activeProject) {
    return (
      <div className="site-shell min-h-screen bg-brand-black text-brand-white">
        <GrainyBg
          className="grainient-background"
          timeSpeed={0.18}
          grainAmount={0.08}
          color1="#515050"
          color2="#3c3c3c"
          color3="#242424"
          lightMode={false}
        />
        <div className="relative z-10">
          <Header />
          <main>
            <ProjectPage
              project={activeProject}
              nextProject={getNextProject(activeProject)}
              onSelectProject={handleSelectProject}
              onBack={handleBack}
            />
          </main>
          <Footer />
        </div>
      </div>
    );
  }

  return (
    <div className="site-shell min-h-screen bg-brand-black text-brand-white">
      <GrainyBg
        className="grainient-background"
        timeSpeed={0.18}
        grainAmount={0.08}
        color1="#515050"
        color2="#3c3c3c"
        color3="#242424"
        lightMode={false}
      />
      <div className="relative z-10">
        <Header />
        <main>
          <Hero />
          <Marquee />
          <About />
          <Skills />
          <SelectedWork onSelectProject={handleSelectProject} />
          <Achievements />
          <Contact />
        </main>
        <Footer />
      </div>
    </div>
  );
}

export default App;
