import { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Projects from './components/Projects';
import Resume from './components/Resume';
import Reflections from './components/Reflections';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  const handleScrollView = (elementId: string) => {
    const element = document.getElementById(elementId);
    if (element) {
      const topOffset = element.getBoundingClientRect().top + window.scrollY - 70;
      window.scrollTo({ top: topOffset, behavior: 'smooth' });
    }
  };

  return (
    <div className="relative min-h-screen bg-slate-950 overflow-x-hidden selection:bg-brand-cyan/20 selection:text-brand-cyan text-slate-100">
      
      {/* Translucent overlay grids to give a premium feel */}
      <div className="fixed inset-0 bg-[radial-gradient(#082f49_1px,transparent_1px)] [background-size:32px_32px] opacity-15 pointer-events-none z-0" />

      {/* Primary Floating Navigation */}
      <Navbar onViewResume={() => handleScrollView('resume')} />

      {/* Content Stream with premium fade layout */}
      <main className="relative z-10 font-sans">
        
        {/* Section 1: Home / Introduction */}
        <Hero 
          onViewProjects={() => handleScrollView('projects')}
          onViewResume={() => handleScrollView('resume')}
          onContactMe={() => handleScrollView('contact')}
        />

        {/* Section 2: About Me (incorporates B.S., Objectives, Chronologies) */}
        {/* Section 3: Skills (incorporates Technical & Soft Skills Matrices) */}
        <About />

        {/* Section 4: Internship Projects (Simplified Names & Github Repository Links) */}
        <Projects />

        {/* Section 9: Visual ATS Resume & Print */}
        {/* Section 10: Task Repositories Connection Links */}
        <Resume />

        {/* Section 11: Learning Reflection Logs */}
        <Reflections />

        {/* Section 12: Direct Contacts Coordinates Form */}
        <Contact />

      </main>

      {/* Footer copyright segment */}
      <Footer />

    </div>
  );
}
