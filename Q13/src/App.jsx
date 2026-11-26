import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import SelectedWork from './components/SelectedWork';
import OverviewShowcase from './components/OverviewShowcase';
import AboutSkillsEducation from './components/AboutSkillsEducation';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ResumeModal from './components/ResumeModal';
import { portfolioData } from './data/portfolioData';

const SECTION_IDS = ['home', 'work', 'overview', 'skills', 'about', 'contact'];

export default function App() {
  const [activeSection, setActiveSection] = useState('home');
  const [activeHighlightId, setActiveHighlightId] = useState(
    portfolioData.highlights[0].id
  );
  const [resumeOpen, setResumeOpen] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length > 0) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-25% 0px -45% 0px',
        threshold: [0.1, 0.3, 0.6],
      }
    );

    SECTION_IDS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar
        activeSection={activeSection}
        onOpenResume={() => setResumeOpen(true)}
        onSelectHighlight={setActiveHighlightId}
      />

      <main className="flex-1">
        <Hero
          activeSection={activeSection}
          onOpenResume={() => setResumeOpen(true)}
        />
        <SelectedWork
          activeHighlightId={activeHighlightId}
          onSelectHighlight={setActiveHighlightId}
        />
        <OverviewShowcase
          activeHighlightId={activeHighlightId}
          onSelectHighlight={setActiveHighlightId}
        />
        <AboutSkillsEducation />
        <Contact onOpenResume={() => setResumeOpen(true)} />
      </main>

      <Footer />

      <ResumeModal isOpen={resumeOpen} onClose={() => setResumeOpen(false)} />
    </div>
  );
}
