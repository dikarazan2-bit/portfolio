import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowUpRight, Download, Github, Volume2, VolumeX, Sparkles } from 'lucide-react';
import confetti from 'canvas-confetti';
import { personalInfo } from '../data/portfolioData';
import { useLanguage } from '../context/LanguageContext';
import { soundEngine } from '../utils/audio';

export default function Navbar({ onDownloadCv }) {
  const { language, toggleLanguage, t } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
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
      setScrolled(window.scrollY > 40);

      const sections = ['hero', 'academic', 'skills-matrix', 'projects', 'experience', 'guestbook'];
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
    { name: t.nav.profile, href: '#hero', id: 'hero' },
    { name: t.nav.academic, href: '#academic', id: 'academic' },
    { name: t.nav.skills, href: '#skills-matrix', id: 'skills-matrix' },
    { name: t.nav.projects, href: '#projects', id: 'projects' },
    { name: t.nav.experience, href: '#experience', id: 'experience' },
    { name: t.nav.guestbook, href: '#guestbook', id: 'guestbook' },
  ];

  return (
    <header className="fixed top-3 sm:top-4 left-1/2 -translate-x-1/2 w-[calc(100%-1.25rem)] sm:w-[calc(100%-2rem)] max-w-7xl rounded-2xl z-50 transition-all duration-300 bg-[#0a0f1e]/75 backdrop-blur-2xl border border-white/10 shadow-[0_8px_32px_rgba(0,0,0,0.5),inset_0_1px_0_rgba(255,255,255,0.14)]">
      <div className="flex justify-between items-center px-4 sm:px-6 py-2.5 sm:py-3 w-full">
        
        {/* Brand Logo Anchor */}
        <a 
          href="#hero" 
          onClick={() => soundEngine.playClick()}
          className="flex items-center gap-2.5 group"
        >
          <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-gradient-to-br from-indigo-500 via-cyan-400 to-purple-500 p-[1px] shadow-[0_0_15px_rgba(6,182,212,0.4)] group-hover:scale-105 transition-transform">
            <div className="w-full h-full bg-[#0a0f1e] rounded-[11px] flex items-center justify-center">
              <span className="font-headline font-extrabold text-xs sm:text-sm tracking-tighter text-white">
                DR<span className="text-cyan-400">.</span>
              </span>
            </div>
          </div>
          <div className="flex flex-col">
            <div className="flex items-center gap-1.5">
              <span className="font-headline font-bold text-sm sm:text-base tracking-tight text-white group-hover:text-cyan-300 transition-colors">
                DIKA RAZAN
              </span>
              <span className="hidden sm:inline-block w-1.5 h-1.5 rounded-full bg-cyan-400 shadow-[0_0_8px_#4cd7f6] animate-pulse"></span>
            </div>
            <span className="hidden sm:inline-block font-label-code text-[10px] tracking-widest text-slate-400 uppercase -mt-0.5">
              ATELIER // SIA-2025
            </span>
          </div>
        </a>

        {/* Center Desktop Navigation Links */}
        <nav className="hidden md:flex items-center space-x-6 lg:space-x-8 font-body text-xs lg:text-sm font-medium">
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

        {/* Right Trailing Controls */}
        <div className="flex items-center gap-2 sm:gap-2.5">
          
          {/* Live Status Pill */}
          <div className="hidden xl:flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.04] border border-white/10">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500 shadow-[0_0_8px_#10b981]"></span>
            </span>
            <span className="font-label-code text-[11px] text-slate-300">
              {t.nav.status}
            </span>
          </div>

          {/* Sound SFX Ambient Switcher */}
          <button
            onClick={handleToggleSound}
            className={`w-8 h-8 sm:w-9 sm:h-9 rounded-xl border flex items-center justify-center transition-all duration-200 active:scale-95 ${
              soundActive
                ? 'bg-cyan-400/20 border-cyan-400/80 text-cyan-300 shadow-[0_0_15px_rgba(6,182,212,0.4)]'
                : 'bg-white/[0.04] border-white/10 text-slate-400 hover:text-slate-200 hover:bg-white/[0.08]'
            }`}
            title={soundActive ? 'Matikan Suara Ambience & SFX' : 'Nyalakan Suara Ambience & SFX'}
          >
            {soundActive ? (
              <div className="flex items-center gap-0.5">
                <Volume2 className="w-4 h-4 text-cyan-400" />
                <span className="w-1 h-2.5 bg-cyan-400 rounded-full animate-pulse"></span>
              </div>
            ) : (
              <VolumeX className="w-4 h-4" />
            )}
          </button>

          {/* Language Switcher (ID / EN) */}
          <div className="flex items-center bg-white/[0.04] rounded-xl p-0.5 border border-white/10 font-label-code text-xs">
            <button
              onClick={() => {
                if (language !== 'id') {
                  soundEngine.playClick();
                  toggleLanguage();
                }
              }}
              className={`px-2 py-1 rounded-lg transition-all ${
                language === 'id'
                  ? 'bg-cyan-400/20 text-cyan-300 font-bold shadow-sm'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              ID
            </button>
            <span className="text-white/20 px-0.5">/</span>
            <button
              onClick={() => {
                if (language !== 'en') {
                  soundEngine.playClick();
                  toggleLanguage();
                }
              }}
              className={`px-2 py-1 rounded-lg transition-all ${
                language === 'en'
                  ? 'bg-cyan-400/20 text-cyan-300 font-bold shadow-sm'
                  : 'text-slate-400 hover:text-white'
              }`}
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
            className="p-2 sm:px-2.5 sm:py-2 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 text-slate-300 hover:text-white transition-all active:scale-95 flex items-center gap-1.5"
            title="GitHub dikarazan2-bit"
          >
            <Github className="w-4 h-4 text-slate-200" />
            <span className="hidden lg:inline text-xs font-label-code">GitHub</span>
          </a>

          {/* Download Resume Button */}
          <button
            onClick={triggerDownloadConfetti}
            className="hidden sm:inline-flex items-center gap-1.5 font-label-code text-xs text-slate-300 hover:text-white px-3 py-2 rounded-xl bg-white/[0.04] border border-white/10 hover:bg-white/[0.08] hover:border-cyan-400/40 transition-all duration-200 active:scale-95"
            title="Unduh Curriculum Vitae (PDF)"
          >
            <Download className="w-3.5 h-3.5 text-cyan-400" />
            <span>CV</span>
          </button>

          {/* Contact / Guestbook CTA */}
          <a
            href="#guestbook"
            onClick={() => soundEngine.playClick()}
            className="hidden sm:inline-flex items-center gap-1.5 border border-indigo-500/50 hover:border-indigo-400 text-white font-headline font-semibold text-xs px-3.5 py-2 rounded-xl bg-gradient-to-r from-indigo-600/90 to-indigo-700 hover:shadow-[0_0_20px_rgba(99,102,241,0.5)] transition-all duration-300 active:scale-95 group"
          >
            <span>{t.nav.letsTalk}</span>
            <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </a>

          {/* Mobile Menu Hamburger Toggle */}
          <button
            onClick={() => {
              soundEngine.playClick();
              setMobileMenuOpen(!mobileMenuOpen);
            }}
            className="md:hidden p-2 rounded-xl bg-white/[0.05] border border-white/10 text-slate-300 hover:text-white focus:outline-none"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden px-5 pt-3 pb-5 border-t border-white/10 flex flex-col gap-2 animate-fadeIn bg-[#0a0f1e]/95 rounded-b-2xl">
          {navLinks.map((link) => (
            <a
              key={link.id}
              href={link.href}
              onClick={() => {
                soundEngine.playClick();
                setMobileMenuOpen(false);
              }}
              className="py-2 px-3 rounded-xl text-slate-200 hover:text-cyan-400 hover:bg-white/[0.05] font-medium text-sm transition-all"
            >
              {link.name}
            </a>
          ))}
          <div className="pt-3 border-t border-white/10 flex items-center gap-2">
            <a
              href={personalInfo.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 py-2.5 rounded-xl bg-white/[0.06] border border-white/10 text-xs font-label-code text-slate-200 flex items-center justify-center gap-1.5"
            >
              <Github className="w-3.5 h-3.5 text-white" />
              GitHub
            </a>
            <button
              onClick={(e) => {
                setMobileMenuOpen(false);
                triggerDownloadConfetti(e);
              }}
              className="flex-1 py-2.5 rounded-xl bg-white/[0.06] border border-white/10 text-xs font-label-code text-slate-200 flex items-center justify-center gap-1.5"
            >
              <Download className="w-3.5 h-3.5 text-cyan-400" />
              CV (PDF)
            </button>
            <a
              href="#guestbook"
              onClick={() => {
                soundEngine.playClick();
                setMobileMenuOpen(false);
              }}
              className="flex-1 py-2.5 rounded-xl bg-indigo-600 text-xs font-semibold text-white flex items-center justify-center gap-1 shadow-lg shadow-indigo-600/30"
            >
              Buku Tamu
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
