import React, { useState } from 'react';
import { LanguageProvider } from './context/LanguageContext';
import Navbar from './components/Navbar';
import HeroBento from './components/HeroBento';
import About from './components/About';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Guestbook from './components/Guestbook';
import Contact from './components/Contact';
import Footer from './components/Footer';
import CvModal from './components/CvModal';

export default function App() {
  const [cvModalOpen, setCvModalOpen] = useState(false);

  return (
    <LanguageProvider>
      <div className="min-h-screen bg-[#0a0f1e] text-[#dee1f7] relative overflow-x-hidden selection:bg-cyan-500/30 selection:text-white">
        
        {/* ================= ATMOSPHERIC OPTICAL LIGHT NODES ================= */}
        <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
          {/* Top-Right Electric Indigo Glow Node */}
          <div className="absolute -top-[12%] -right-[10%] w-[680px] h-[680px] rounded-full bg-[#6366f1] opacity-20 blur-[140px] animate-pulse-glow"></div>
          
          {/* Mid-Left Cool Cyan Glow Node */}
          <div className="absolute top-[30%] -left-[12%] w-[620px] h-[620px] rounded-full bg-[#06b6d4] opacity-15 blur-[150px]"></div>
          
          {/* Bottom-Right Soft Violet Glow Node */}
          <div className="absolute -bottom-[8%] right-[10%] w-[650px] h-[650px] rounded-full bg-[#8b5cf6] opacity-15 blur-[160px]"></div>
          
          {/* Subtle Noise / Grid Dots Pattern Layer */}
          <div className="absolute inset-0 grid-dots-pattern opacity-60"></div>
        </div>

        {/* ================= APP CONTENT ================= */}
        <div className="relative z-10">
          <Navbar onDownloadCv={() => setCvModalOpen(true)} />
          
          <main className="space-y-6 sm:space-y-12">
            <HeroBento onDownloadCv={() => setCvModalOpen(true)} />
            <About />
            <Projects />
            <Skills />
            <Guestbook />
            <Contact onDownloadCv={() => setCvModalOpen(true)} />
          </main>

          <Footer />
        </div>

        {/* ================= CV MODAL ================= */}
        <CvModal isOpen={cvModalOpen} onClose={() => setCvModalOpen(false)} />
      </div>
    </LanguageProvider>
  );
}
