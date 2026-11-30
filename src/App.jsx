import { useState } from "react";
import "./App.css";
import AboutSection from "./components/AboutSection.jsx";
import CertificatesSection from "./components/CertificatesSection.jsx";
import ContactSection from "./components/ContactSection.jsx";
import Footer from "./components/Footer.jsx";
import Navbar from "./components/Navbar.jsx";
import HeroSection from "./components/HeroSection.jsx";
import ProjectsSection from "./components/ProjectsSection.jsx";
import SkillsSection from "./components/SkillsSection.jsx";
import { projectsData } from "./data/projects.js";
import { LanguageProvider } from "./i18n/LanguageContext.jsx";
import useScrollReveal from "./hooks/useScrollReveal.js";
import usePointerSpotlight from "./hooks/usePointerSpotlight.js";

function PortfolioApp() {
  const [activeTab, setActiveTab] = useState("all");
  useScrollReveal();
  usePointerSpotlight();
  const filteredProjects = activeTab === "all"
    ? projectsData
    : projectsData.filter((project) => project.category === activeTab);

  return (
    <div className="portfolio-app text-[#0b1f3a] antialiased selection:bg-[#2563eb] selection:text-white min-h-screen">
      <Navbar />

      <main className="portfolio-main w-full">
        <HeroSection />
        <AboutSection />
        <SkillsSection />
        <ProjectsSection
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          projects={filteredProjects}
        />
        <CertificatesSection />
        <ContactSection />
      </main>

      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <PortfolioApp />
    </LanguageProvider>
  );
}

