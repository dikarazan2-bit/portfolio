import React, { useState, useRef } from 'react';
import { Verified, Github, Linkedin, Mail, MessageSquare, Sparkles, MapPin } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';
import { useLanguage } from '../context/LanguageContext';
import { soundEngine } from '../utils/audio';

export default function HolographicCard() {
  const { t } = useLanguage();
  const cardRef = useRef(null);
  const [rotate, setRotate] = useState({ x: 0, y: 0 });
  const [glare, setGlare] = useState({ x: 50, y: 50, opacity: 0 });

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateX = ((y - centerY) / centerY) * -12; // tilt max 12 deg
    const rotateY = ((x - centerX) / centerX) * 12;

    const glareX = (x / rect.width) * 100;
    const glareY = (y / rect.height) * 100;

    setRotate({ x: rotateX, y: rotateY });
    setGlare({ x: glareX, y: glareY, opacity: 0.6 });
  };

  const handleMouseLeave = () => {
    setRotate({ x: 0, y: 0 });
    setGlare({ x: 50, y: 50, opacity: 0 });
  };

  return (
    <div 
      className="perspective-1000 w-full"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <div 
        ref={cardRef}
        style={{
          transform: `rotateX(${rotate.x}deg) rotateY(${rotate.y}deg)`,
          transition: 'transform 0.15s ease-out',
        }}
        className="transform-style-preserve-3d relative w-full liquid-glass rounded-2xl p-6 sm:p-7 flex flex-col items-center text-center justify-between overflow-hidden group select-none"
      >
        {/* Iridescent Specular Glare Layer */}
        <div 
          className="absolute inset-0 pointer-events-none transition-opacity duration-300 rounded-2xl z-20"
          style={{
            opacity: glare.opacity,
            background: `radial-gradient(circle at ${glare.x}% ${glare.y}%, rgba(255, 255, 255, 0.22) 0%, rgba(76, 215, 246, 0.12) 35%, transparent 70%)`
          }}
        />

        {/* Ambient Chromatic Backdrop */}
        <div className="absolute inset-0 bg-gradient-to-b from-cyan-500/10 via-transparent to-indigo-500/10 pointer-events-none rounded-2xl"></div>

        {/* Top Identification Bar */}
        <div className="w-full flex items-center justify-between font-label-code text-xs text-slate-400 z-10 mb-4 pb-3 border-b border-white/10">
          <span className="flex items-center gap-1.5 text-cyan-400 font-semibold tracking-wide">
            <span className="w-2 h-2 rounded-full bg-cyan-400 shadow-[0_0_8px_#06b6d4] animate-pulse"></span>
            {t.bentoProfile.tag}
          </span>
          <span className="px-2.5 py-0.5 rounded-full bg-white/[0.04] border border-white/10 text-slate-300 flex items-center gap-1 text-[11px]">
            <MapPin className="w-3 h-3 text-cyan-400" />
            {t.bentoProfile.location}
          </span>
        </div>

        {/* 3D Holographic Portrait Display */}
        <div className="relative my-3 group/avatar">
          <div className="w-32 h-32 sm:w-36 sm:h-36 rounded-2xl bg-gradient-to-tr from-cyan-400 via-indigo-500 to-purple-500 p-[2px] shadow-[0_0_35px_rgba(6,182,212,0.35)] group-hover/avatar:shadow-[0_0_45px_rgba(99,102,241,0.5)] transition-shadow duration-500">
            <div className="w-full h-full rounded-2xl bg-[#0a0f1e] relative overflow-hidden flex items-center justify-center">
              <img 
                src="/profile.jpg" 
                alt="Dika Razan Al Ihkam" 
                className="w-full h-full object-cover object-top filter brightness-105 contrast-105 group-hover/avatar:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0a0f1e]/80 via-transparent to-transparent pointer-events-none"></div>
            </div>
          </div>
          {/* Verified Badge */}
          <div 
            className="absolute -bottom-2 -right-2 w-9 h-9 rounded-xl bg-slate-900/90 border border-cyan-400/60 flex items-center justify-center shadow-lg text-cyan-400 backdrop-blur-md"
            title="Verified SIA Specialist"
          >
            <Verified className="w-5 h-5 fill-cyan-400/20 text-cyan-400" />
          </div>
        </div>

        {/* Identity Details */}
        <div className="z-10 w-full mt-2">
          <h3 className="font-headline text-xl sm:text-2xl font-bold text-white tracking-tight">
            {personalInfo.name}
          </h3>
          <p className="font-label-code text-xs sm:text-sm text-cyan-300 mt-0.5 font-medium flex items-center justify-center gap-1.5">
            <Sparkles className="w-3 h-3 text-cyan-400" />
            <span>{t.bentoProfile.handle}</span>
          </p>

          {/* Accreditation Matrix */}
          <div className="grid grid-cols-2 gap-2.5 my-4">
            <div className="p-2.5 rounded-xl bg-white/[0.03] border border-white/10 text-left hover:border-cyan-400/40 transition-colors">
              <p className="font-label-caps text-[10px] text-slate-400 uppercase tracking-wider">{t.bentoProfile.accreditationTitle}</p>
              <p className="font-headline text-xs sm:text-sm text-white font-semibold mt-0.5 flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-cyan-400"></span>
                {t.bentoProfile.accreditationVal}
              </p>
            </div>
            <div className="p-2.5 rounded-xl bg-white/[0.03] border border-white/10 text-left hover:border-indigo-400/40 transition-colors">
              <p className="font-label-caps text-[10px] text-slate-400 uppercase tracking-wider">{t.bentoProfile.expertiseTitle}</p>
              <p className="font-headline text-xs sm:text-sm text-white font-semibold mt-0.5 flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-indigo-400"></span>
                {t.bentoProfile.expertiseVal}
              </p>
            </div>
          </div>

          {/* Social Quick Launch Cluster */}
          <div className="flex items-center justify-center gap-2.5 pt-2 border-t border-white/10">
            <a 
              href={personalInfo.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => soundEngine.playClick()}
              className="w-9 h-9 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 hover:border-cyan-400/50 flex items-center justify-center text-slate-300 hover:text-white transition-all active:scale-95 shadow-sm"
              title="GitHub Profile"
            >
              <Github className="w-4 h-4" />
            </a>
            <a 
              href={personalInfo.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => soundEngine.playClick()}
              className="w-9 h-9 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 hover:border-cyan-400/50 flex items-center justify-center text-slate-300 hover:text-white transition-all active:scale-95 shadow-sm"
              title="LinkedIn"
            >
              <Linkedin className="w-4 h-4" />
            </a>
            <a 
              href={`mailto:${personalInfo.email}`}
              onClick={() => soundEngine.playClick()}
              className="w-9 h-9 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 hover:border-cyan-400/50 flex items-center justify-center text-slate-300 hover:text-white transition-all active:scale-95 shadow-sm"
              title="Email Dika Razan"
            >
              <Mail className="w-4 h-4" />
            </a>
            <a 
              href="#guestbook"
              onClick={() => soundEngine.playClick()}
              className="w-9 h-9 rounded-xl bg-cyan-400/10 hover:bg-cyan-400/20 border border-cyan-400/30 hover:border-cyan-400/60 flex items-center justify-center text-cyan-300 hover:text-white transition-all active:scale-95 shadow-sm"
              title="Leave Message in Guestbook"
            >
              <MessageSquare className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
