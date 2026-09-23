import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Contact from './components/Contact';
import Footer from './components/Footer';
import CvModal from './components/CvModal';

export default function App() {
  const [cvModalOpen, setCvModalOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#0a0f1e] text-[#dee1f7] relative overflow-x-hidden selection:bg-indigo-600 selection:text-white">
      
      {/* ================= AMBIENT ATMOSPHERIC BACKGROUND ORBS ================= */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        {/* Top-Right Indigo Glow Orb */}
        <div className="absolute -top-[10%] -right-[10%] w-[650px] h-[650px] rounded-full bg-[#6366f1] opacity-20 blur-[130px] animate-pulse-glow"></div>
        
        {/* Mid-Left Cyan Glow Orb */}
        <div className="absolute top-[35%] -left-[10%] w-[600px] h-[600px] rounded-full bg-[#06b6d4] opacity-15 blur-[140px]"></div>
        
        {/* Bottom-Right Violet Glow Orb */}
        <div className="absolute -bottom-[10%] right-[15%] w-[600px] h-[600px] rounded-full bg-[#8b5cf6] opacity-15 blur-[150px]"></div>
        
        {/* Architectural Radial Dot Grid Overlay */}
        <div className="absolute inset-0 grid-dots-pattern opacity-60"></div>
      </div>

      {/* ================= APP CONTENT ================= */}
      <div className="relative z-10">
        <Navbar onDownloadCv={() => setCvModalOpen(true)} />
        
        <main>
          <Hero onDownloadCv={() => setCvModalOpen(true)} />
          <About />
          <Projects />
          <Skills />
          <Contact onDownloadCv={() => setCvModalOpen(true)} />
        </main>

        <Footer />
      </div>

      {/* ================= CV MODAL ================= */}
      <CvModal isOpen={cvModalOpen} onClose={() => setCvModalOpen(false)} />
    </div>
  );
}
