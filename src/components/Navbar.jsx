import React, { useState, useEffect } from 'react';
import { Menu, X, Download, Github, Volume2, VolumeX } from 'lucide-react';
import confetti from 'canvas-confetti';
import { personalInfo } from '../data/portfolioData';
import { useLanguage } from '../context/LanguageContext';
import { soundEngine } from '../utils/audio';

export default function Navbar({ onDownloadCv }) {
  const { language, toggleLanguage, t } = useLanguage();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');
  const [soundActive, setSoundActive] = useState(!soundEngine.isMuted);

  useEffect(() => {
    const unsub = soundEngine.subscribe(({ isMuted }) => {
      setSoundActive(!isMuted);
    });
    return unsub;
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['hero', 'projects', 'skills-matrix', 'guestbook', 'contact'];
      const scrollPosition = window.scrollY + 200;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const triggerDownloadConfetti = (e) => {
    soundEngine.playSuccess();
    confetti({
      particleCount: 50,
      spread: 60,
      origin: { y: 0.1, x: 0.85 }
    });
    if (onDownloadCv) onDownloadCv(e);
  };

  const handleToggleSound = () => {
    const active = soundEngine.toggleSound();
    setSoundActive(active);
  };

  const navLinks = [
    { name: t.nav.about, href: '#hero', id: 'hero' },
    { name: t.nav.projects, href: '#projects', id: 'projects' },
    { name: t.nav.skills, href: '#skills-matrix', id: 'skills-matrix' },
    { name: t.nav.guestbook, href: '#guestbook', id: 'guestbook' },
    { name: t.nav.contact, href: '#contact', id: 'contact' },
  ];

  return (
    <header className="fixed top-3 sm:top-4 left-1/2 -translate-x-1/2 w-[calc(100%-1.5rem)] sm:w-[calc(100%-2.5rem)] max-w-6xl rounded-2xl z-50 transition-all duration-300 bg-[#0a0f1e]/80 backdrop-blur-2xl border border-white/10 shadow-[0_8px_32px_rgba(0,0,0,0.5),inset_0_1px_0_rgba(255,255,255,0.12)]">
      <div className="flex justify-between items-center px-4 sm:px-6 py-2.5 sm:py-3 w-full">
        
        {/* ================= BRAND LOGO (CLEAN & CLICKABLE) ================= */}
        <a 
          href="#hero" 
          onClick={() => soundEngine.playClick()}
          className="flex items-center gap-2.5 group"
          title="Ke Beranda"
        >
          <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-cyan-400 via-indigo-500 to-purple-500 p-[1px] shadow-[0_0_15px_rgba(6,182,212,0.35)] group-hover:scale-105 transition-transform">
            <div className="w-full h-full bg-[#0a0f1e] rounded-[11px] flex items-center justify-center">
              <span className="font-headline font-extrabold text-xs tracking-tight text-white">
                DR<span className="text-cyan-400">.</span>
              </span>
            </div>
          </div>
          <span className="font-headline font-bold text-sm sm:text-base tracking-tight text-white group-hover:text-cyan-300 transition-colors">
            Dika Razan
          </span>
        </a>

        {/* ================= CENTER NAV LINKS (SPACIOUS & CLEAN) ================= */}
        <nav className="hidden md:flex items-center space-x-7 font-body text-xs lg:text-sm font-medium">
          {navLinks.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.id}
                href={link.href}
                onClick={() => soundEngine.playClick()}
                className={`relative py-1 transition-all duration-200 ${
                  isActive 
                    ? 'text-cyan-400 font-semibold drop-shadow-[0_0_8px_rgba(76,215,246,0.5)]' 
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                {link.name}
                {isActive && (
                  <span className="absolute -bottom-1 left-0 w-full h-[2px] bg-gradient-to-r from-cyan-400 to-indigo-500 rounded-full shadow-[0_0_8px_#4cd7f6]" />
                )}
              </a>
            );
          })}
        </nav>

        {/* ================= RIGHT CONTROLS (100% CLICKABLE & FUNCTIONAL) ================= */}
        <div className="flex items-center gap-2 sm:gap-2.5">
          
          {/* Sound Toggle (Ambient Pad & Tactile Click) */}
          <button
            onClick={handleToggleSound}
            className={`w-8 h-8 sm:w-8.5 sm:h-8.5 rounded-xl border flex items-center justify-center transition-all duration-200 active:scale-95 ${
              soundActive
                ? 'bg-cyan-400/20 border-cyan-400/80 text-cyan-300 shadow-[0_0_15px_rgba(6,182,212,0.35)]'
                : 'bg-white/[0.04] border-white/10 text-slate-400 hover:text-slate-200 hover:bg-white/[0.08]'
            }`}
            title={soundActive ? 'Suara Aktif (Klik untuk Mematikan)' : 'Suara Mati (Klik untuk Menyalakan)'}
            aria-label="Toggle Sound"
          >
            {soundActive ? (
              <div className="flex items-center gap-0.5">
                <Volume2 className="w-3.5 h-3.5 text-cyan-400" />
                <span className="w-0.5 h-2 bg-cyan-400 rounded-full animate-pulse"></span>
              </div>
            ) : (
              <VolumeX className="w-3.5 h-3.5" />
            )}
          </button>

          {/* Language Switcher (ID | EN) */}
          <div className="flex items-center bg-white/[0.04] rounded-xl p-0.5 border border-white/10 font-label-code text-xs">
            <button
              onClick={() => {
                if (language !== 'id') {
                  soundEngine.playClick();
                  toggleLanguage();
                }
              }}
              className={`px-2 py-0.5 rounded-lg transition-all ${
                language === 'id'
                  ? 'bg-cyan-400/20 text-cyan-300 font-bold shadow-sm'
                  : 'text-slate-400 hover:text-white'
              }`}
              title="Bahasa Indonesia"
            >
              ID
            </button>
            <span className="text-white/20 px-0.5 text-[10px]">/</span>
            <button
              onClick={() => {
                if (language !== 'en') {
                  soundEngine.playClick();
                  toggleLanguage();
                }
              }}
              className={`px-2 py-0.5 rounded-lg transition-all ${
                language === 'en'
                  ? 'bg-cyan-400/20 text-cyan-300 font-bold shadow-sm'
                  : 'text-slate-400 hover:text-white'
              }`}
              title="English"
            >
              EN
            </button>
          </div>

          {/* GitHub Icon Link */}
          <a
            href={personalInfo.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => soundEngine.playClick()}
            className="w-8 h-8 sm:w-8.5 sm:h-8.5 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 hover:border-cyan-400/40 text-slate-300 hover:text-white transition-all active:scale-95 flex items-center justify-center"
            title="Kunjungi GitHub @dikarazan2-bit"
            aria-label="GitHub Profile"
          >
            <Github className="w-3.5 h-3.5 text-slate-200" />
          </a>

          {/* Single Primary Action: Resume Button (Triggers CV Modal) */}
          <button
            onClick={triggerDownloadConfetti}
            className="inline-flex items-center gap-1.5 font-headline font-semibold text-xs text-white px-3 sm:px-3.5 py-1.5 sm:py-2 rounded-xl bg-gradient-to-r from-indigo-600 to-cyan-600 hover:from-indigo-500 hover:to-cyan-500 shadow-[0_0_15px_rgba(99,102,241,0.35)] hover:shadow-[0_0_22px_rgba(6,182,212,0.5)] border border-cyan-400/30 transition-all duration-200 active:scale-95"
            title="Lihat / Unduh Resume PDF"
          >
            <Download className="w-3.5 h-3.5 text-cyan-200" />
            <span>{t.nav.resume}</span>
          </button>

          {/* Mobile Menu Hamburger Toggle */}
          <button
            onClick={() => {
              soundEngine.playClick();
              setMobileMenuOpen(!mobileMenuOpen);
            }}
            className="md:hidden p-1.5 rounded-xl bg-white/[0.05] border border-white/10 text-slate-300 hover:text-white focus:outline-none"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* ================= MOBILE MENU DROPDOWN ================= */}
      {mobileMenuOpen && (
        <div className="md:hidden px-4 pt-3 pb-4 border-t border-white/10 flex flex-col gap-1.5 animate-fadeIn bg-[#0a0f1e]/95 rounded-b-2xl">
          {navLinks.map((link) => (
            <a
              key={link.id}
              href={link.href}
              onClick={() => {
                soundEngine.playClick();
                setMobileMenuOpen(false);
              }}
              className="py-2 px-3 rounded-xl text-slate-200 hover:text-cyan-400 hover:bg-white/[0.05] font-medium text-xs transition-all"
            >
              {link.name}
            </a>
          ))}
          <div className="pt-2 border-t border-white/10 flex items-center gap-2">
            <a
              href={personalInfo.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 py-2 rounded-xl bg-white/[0.06] border border-white/10 text-xs font-label-code text-slate-200 flex items-center justify-center gap-1.5"
            >
              <Github className="w-3.5 h-3.5 text-white" />
              GitHub
            </a>
            <button
              onClick={(e) => {
                setMobileMenuOpen(false);
                triggerDownloadConfetti(e);
              }}
              className="flex-1 py-2 rounded-xl bg-indigo-600 text-xs font-semibold text-white flex items-center justify-center gap-1 shadow-md"
            >
              <Download className="w-3.5 h-3.5" />
              Resume
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
