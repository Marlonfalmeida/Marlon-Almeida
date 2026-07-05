/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import AboutMe from './components/AboutMe';
import Services from './components/Services';
import Projects from './components/Projects';
import Contact from './components/Contact';
import Footer from './components/Footer';
import AdminPortal from './components/AdminPortal';
import CookieConsent from './components/CookieConsent';
import WhatsAppButton from './components/WhatsAppButton';
import { PROJECTS } from './data';
import { Project } from './types';

export default function App() {
  const [activeSection, setActiveSection] = useState('home');
  const [isAdminOpen, setIsAdminOpen] = useState(false);
  const [cookieTrigger, setCookieTrigger] = useState(0);
  const [projects, setProjects] = useState<Project[]>(() => {
    const saved = localStorage.getItem('marlon_portfolio_projects');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error('Failed to parse portfolio projects', e);
      }
    }
    return PROJECTS;
  });

  const handleUpdateProjects = (updated: Project[]) => {
    setProjects(updated);
    localStorage.setItem('marlon_portfolio_projects', JSON.stringify(updated));
  };

  const handleResetProjects = () => {
    setProjects(PROJECTS);
    localStorage.removeItem('marlon_portfolio_projects');
  };

  // Set up highly robust scroll spy to detect active section dynamically on scroll
  useEffect(() => {
    const sections = ['home', 'about', 'services', 'projects', 'contact'];
    
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 200; // offset to match navbar height and visual focal area

      // If we've reached near the bottom of the page, force 'contact' to be active
      const isBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 80;
      if (isBottom) {
        setActiveSection('contact');
        return;
      }

      // Check sections from last to first
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i]);
        if (el) {
          const top = el.offsetTop;
          if (scrollPosition >= top) {
            setActiveSection(sections[i]);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    // Run once on mount to establish the initial active section
    handleScroll();

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavigate = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      const navbarOffset = 72; // Adjusted offset for fixed navbar
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.scrollY - navbarOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });
      setActiveSection(sectionId);
    }
  };

  return (
    <div id="portfolio-app-root" className="min-h-screen bg-neutral-950 text-white selection:bg-orange-500 selection:text-white antialiased">
      {/* Background radial overlays */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-orange-600/5 rounded-full blur-[150px]"></div>
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-amber-500/5 rounded-full blur-[150px]"></div>
      </div>

      <div className="relative z-10 flex flex-col min-h-screen">
        {/* Navigation bar */}
        <Navbar activeSection={activeSection} onNavigate={handleNavigate} />

        {/* Sections */}
        <main className="flex-grow">
          <Hero onNavigate={handleNavigate} />
          <AboutMe />
          <Services />
          <Projects projects={projects} />
          <Contact />
        </main>

        {/* Footer */}
        <Footer
          onAdminClick={() => setIsAdminOpen(true)}
          onCookieSettingsClick={() => setCookieTrigger((prev) => prev + 1)}
        />

        {/* Admin Portal Modal */}
        <AdminPortal
          isOpen={isAdminOpen}
          onClose={() => setIsAdminOpen(false)}
          projects={projects}
          onUpdateProjects={handleUpdateProjects}
          onResetProjects={handleResetProjects}
        />

        {/* Cookie Consent Banner */}
        <CookieConsent forceOpenTrigger={cookieTrigger} />

        {/* WhatsApp Floating Button */}
        <WhatsAppButton />
      </div>
    </div>
  );
}
