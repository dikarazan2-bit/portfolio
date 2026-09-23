import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowUpRight, Download, Github } from 'lucide-react';
import confetti from 'canvas-confetti';
import { personalInfo } from '../data/portfolioData';

export default function Navbar({ onDownloadCv }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);

      const sections = ['hero', 'about', 'experience', 'projects', 'skills', 'contact'];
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
    confetti({
      particleCount: 50,
      spread: 60,
      origin: { y: 0.1, x: 0.85 }
    });
    if (onDownloadCv) onDownloadCv(e);
  };

  const navLinks = [
    { name: 'About', href: '#about', id: 'about' },
    { name: 'Experience', href: '#experience', id: 'experience' },
    { name: 'Projects', href: '#projects', id: 'projects' },
    { name: 'Skills', href: '#skills', id: 'skills' },
    { name: 'Contact', href: '#contact', id: 'contact' },
  ];

  return (
    <header className="fixed top-3 sm:top-4 left-1/2 -translate-x-1/2 w-[calc(100%-1.5rem)] sm:w-[calc(100%-2rem)] max-w-7xl rounded-2xl z-50 transition-all duration-300 bg-surface-container-low/70 backdrop-blur-xl border border-white/10 shadow-[0_8px_32px_rgba(0,0,0,0.45)]">
      <div className="flex justify-between items-center px-4 sm:px-7 py-2.5 sm:py-3 w-full">
        {/* Brand Logo Anchor */}
        <a 
          href="#hero" 
          className="flex items-center gap-2.5 group"
        >
          <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-gradient-to-br from-indigo-500 to-cyan-400 p-[1px] shadow-[0_0_15px_rgba(99,102,241,0.4)] group-hover:scale-105 transition-transform">
            <div className="w-full h-full bg-[#0a0f1e] rounded-[11px] flex items-center justify-center">
              <span className="font-headline font-extrabold text-xs sm:text-sm tracking-tighter text-white">
                DR<span className="text-cyan-400">.</span>
              </span>
            </div>
          </div>
          <div className="flex flex-col">
            <div className="flex items-center gap-2">
              <span className="font-headline font-bold text-sm sm:text-base tracking-tight text-white group-hover:text-primary transition-colors">
                DIKA RAZAN
              </span>
              {/* Compact Mobile Open Badge */}
              <span className="sm:hidden px-2 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-[9px] font-label-code text-emerald-400 font-bold uppercase">
                OPEN
              </span>
            </div>
            <span className="hidden sm:inline-block font-label-code text-[10px] tracking-widest text-slate-400 uppercase -mt-0.5">
              ATELIER // SYSTEMS &amp; PIXELS
            </span>
          </div>
        </a>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center space-x-7 font-body text-sm font-medium">
          {navLinks.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.id}
                href={link.href}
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

        {/* Trailing CTAs */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* GitHub Icon Link */}
          <a
            href={personalInfo.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 sm:px-3 sm:py-2 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 text-slate-300 hover:text-white transition-all active:scale-95 flex items-center gap-1.5"
            title="GitHub Profile"
          >
            <Github className="w-4 h-4 text-slate-200" />
            <span className="hidden lg:inline text-xs font-label-code">GitHub</span>
          </a>

          <button
            onClick={triggerDownloadConfetti}
            className="hidden sm:inline-flex items-center gap-1.5 font-label-code text-xs text-slate-300 hover:text-white px-3.5 py-2 rounded-xl bg-white/[0.04] border border-white/10 hover:bg-white/[0.08] hover:border-white/20 transition-all duration-200 active:scale-95"
            title="Download Curriculum Vitae (PDF)"
          >
            <Download className="w-3.5 h-3.5 text-cyan-400" />
            <span>CV</span>
          </button>

          <a
            href="#contact"
            className="hidden sm:inline-flex items-center gap-1.5 justify-center border border-indigo-500/50 hover:border-indigo-400 text-white font-medium text-xs px-4 py-2 rounded-xl bg-gradient-to-r from-indigo-600/90 to-indigo-700 hover:shadow-[0_0_20px_rgba(99,102,241,0.5)] transition-all duration-300 active:scale-95 group"
          >
            <span>Let's Talk</span>
            <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </a>

          {/* Mobile Hamburger Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded-xl bg-white/[0.05] border border-white/10 text-slate-300 hover:text-white focus:outline-none"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden px-5 pt-2 pb-5 border-t border-white/10 flex flex-col gap-2.5 animate-fadeIn">
          {navLinks.map((link) => (
            <a
              key={link.id}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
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
              href="#contact"
              onClick={() => setMobileMenuOpen(false)}
              className="flex-1 py-2.5 rounded-xl bg-indigo-600 text-xs font-semibold text-white flex items-center justify-center gap-1 shadow-lg shadow-indigo-600/30"
            >
              Contact
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
