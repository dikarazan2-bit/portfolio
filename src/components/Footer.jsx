import React from 'react';
import { ArrowUp, Heart, Code, Sparkles, MapPin } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative z-10 border-t border-white/10 bg-black/40 backdrop-blur-xl py-12 px-6 sm:px-8 lg:px-12">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        
        {/* Left: Brand & Tagline */}
        <div className="flex flex-col items-center md:items-start text-center md:text-left">
          <div className="flex items-center gap-2">
            <span className="font-headline font-bold text-white tracking-tight">
              {personalInfo.name}
            </span>
            <span className="text-cyan-400 font-bold">•</span>
            <span className="font-label-code text-xs text-slate-400">
              ATELIER // 2026
            </span>
          </div>
          <p className="font-body text-xs text-slate-400 mt-1">
            Financial Systems, UI/UX Ergonomics &amp; Web Engineering
          </p>
        </div>

        {/* Center: System tokens note */}
        <div className="font-label-code text-[11px] text-slate-400 flex items-center gap-2 text-center">
          <span className="inline-block w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
          <span>Engineered with React + Vite + Tailwind CSS</span>
        </div>

        {/* Right: Back to Top */}
        <div className="flex items-center gap-4">
          <button
            onClick={scrollToTop}
            className="p-3 rounded-xl bg-white/[0.05] hover:bg-white/[0.1] border border-white/10 text-slate-300 hover:text-white transition-all active:scale-95 group flex items-center gap-2 text-xs font-label-code"
            title="Back to Top"
          >
            <span>Top</span>
            <ArrowUp className="w-3.5 h-3.5 group-hover:-translate-y-0.5 transition-transform" />
          </button>
        </div>

      </div>
    </footer>
  );
}
