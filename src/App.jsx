import { useState } from 'react';
import { Routes, Route } from 'react-router-dom';

import Navbar from './components/Navbar';
import Footer from './components/Footer';
import CursorGlow from './components/CursorGlow';
import ScrollToTop from './components/ScrollToTop';
import ScrollRestoration from './components/ScrollRestoration';
import Loader from './components/Loader';

import HeroSection from './sections/HeroSection';
import AboutSection from './sections/AboutSection';
import SkillsSection from './sections/SkillsSection';
import ProjectsSection from './sections/ProjectsSection';
import ExperienceSection from './sections/ExperienceSection';
import ContactSection from './sections/ContactSection';
import CreativePage from './pages/CreativePage';
import ProjectPage from './pages/ProjectPage';

function MainPage({ heroStart }) {
  return (
    <div className="relative bg-[#0A0A0A] min-h-screen noise-overlay">
      <CursorGlow />
      <Navbar />
      <main>
        <HeroSection start={heroStart} />
        <Divider opacity="20" />
        <AboutSection />
        <Divider />
        <SkillsSection />
        <Divider />
        <ProjectsSection />
        <Divider />
        <ExperienceSection />
        <Divider />
        <ContactSection />
      </main>
      <Footer />
      <ScrollToTop />
    </div>
  );
}

function Divider({ opacity = '10' }) {
  return (
    <div className="section-container">
      <div className={`h-px bg-gradient-to-r from-transparent via-[#76B900]/${opacity} to-transparent`} />
    </div>
  );
}

export default function App() {
  const [revealed, setRevealed] = useState(false); // hero becomes visible
  const [loaderDone, setLoaderDone] = useState(false); // loader removed from DOM

  return (
    <>
      {!loaderDone && (
        <Loader
          onReveal={() => setRevealed(true)}
          onComplete={() => setLoaderDone(true)}
        />
      )}
      <div style={{ visibility: revealed ? 'visible' : 'hidden' }}>
        <ScrollRestoration />
        <Routes>
          <Route path="/" element={<MainPage heroStart={revealed} />} />
          <Route path="/creative" element={<CreativePage />} />
          <Route path="/projects/:slug" element={<ProjectPage />} />
        </Routes>
      </div>
    </>
  );
}