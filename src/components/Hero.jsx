import React, { useState } from 'react';
import { ArrowRight, Download, CheckCircle2, Terminal, Sparkles, MapPin, Briefcase, Award, Github } from 'lucide-react';
import confetti from 'canvas-confetti';
import { personalInfo } from '../data/portfolioData';

export default function Hero({ onDownloadCv }) {
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(personalInfo.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  const handleCvClick = (e) => {
    confetti({
      particleCount: 70,
      spread: 70,
      origin: { y: 0.7 }
    });
    if (onDownloadCv) onDownloadCv(e);
  };

  return (
    <section id="hero" className="relative min-h-screen pt-28 sm:pt-36 pb-16 sm:pb-20 flex items-center justify-center overflow-hidden">
      <div className="w-full max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 my-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-10 items-center">
          
          {/* LEFT COLUMN: Editorial Typography & Intent (7 Cols ~ 60%) */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            
            {/* Status Pill Badge */}
            <div className="inline-flex items-center self-start gap-2 bg-white/[0.04] border border-white/10 px-3.5 py-1.5 rounded-full text-xs font-label-code text-slate-300 tracking-wider shadow-sm backdrop-blur-md mb-6 sm:mb-8 hover:border-emerald-500/40 transition-colors">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500 shadow-[0_0_8px_#10b981]"></span>
              </span>
              <span className="text-emerald-300 font-medium">{personalInfo.status}</span>
              <span className="text-white/20">|</span>
              <span className="text-slate-400 flex items-center gap-1">
                <MapPin className="w-3 h-3 text-cyan-400" />
                {personalInfo.location}
              </span>
            </div>

            {/* Main Headline */}
            <h1 className="font-headline text-3xl sm:text-5xl lg:text-[72px] leading-[1.08] tracking-tight font-extrabold text-slate-100 mb-5 sm:mb-6">
              <span className="block">I bridge the gap</span>
              <span className="block text-slate-300/90 font-semibold">between systems,</span>
              <span className="block bg-gradient-to-r from-slate-100 via-secondary to-[#a078ff] bg-clip-text text-transparent">
                people &amp; pixels.
              </span>
            </h1>

            {/* Editorial Subheadline */}
            <p className="font-body text-sm sm:text-lg text-slate-300/80 max-w-2xl leading-relaxed mb-8 sm:mb-10">
              Spesialis <span className="text-cyan-400 font-medium">Sistem Informasi Akuntansi</span>, pola pikir keuangan yang presisi (<span className="text-slate-200">SAP &amp; Excel</span>), serta kepekaan <span className="text-indigo-400 font-medium">UI/UX &amp; Web Programming</span>. Merancang teknologi yang andal, efisien, dan disukai penggunanya.
            </p>

            {/* Action Buttons Cluster */}
            <div className="flex flex-wrap items-center gap-3 sm:gap-4 mb-8 sm:mb-12">
              <a
                href="#projects"
                className="inline-flex items-center justify-center gap-2 bg-gradient-to-r from-indigo-600 to-indigo-700 hover:from-indigo-500 hover:to-indigo-600 text-white font-medium text-xs sm:text-base px-5 sm:px-7 py-3 sm:py-3.5 rounded-xl shadow-[0_0_25px_rgba(99,102,241,0.45)] hover:shadow-[0_0_35px_rgba(99,102,241,0.65)] hover:scale-[1.02] active:scale-95 transition-all duration-300 group"
              >
                <span>View Selected Work</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>

              {/* GitHub Button */}
              <a
                href={personalInfo.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-white/[0.05] hover:bg-white/[0.1] border border-white/15 text-slate-200 hover:text-white px-4 sm:px-5 py-3 sm:py-3.5 rounded-xl backdrop-blur-md active:scale-95 transition-all duration-200"
                title="View GitHub Profile"
              >
                <Github className="w-4 h-4 text-white" />
                <span className="text-xs sm:text-base font-medium">GitHub</span>
              </a>

              <button
                onClick={handleCvClick}
                className="inline-flex items-center justify-center gap-2 bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 text-slate-300 hover:text-white px-4 sm:px-5 py-3 sm:py-3.5 rounded-xl backdrop-blur-md active:scale-95 transition-all duration-200"
              >
                <Download className="w-4 h-4 text-cyan-400" />
                <span className="text-xs sm:text-base font-medium">CV (PDF)</span>
              </button>

              <button
                onClick={handleCopyEmail}
                className="inline-flex items-center justify-center gap-1.5 px-3.5 py-3 sm:py-3.5 rounded-xl bg-white/[0.02] hover:bg-white/[0.06] border border-white/10 text-xs font-label-code text-slate-400 hover:text-slate-200 transition-all active:scale-95"
                title="Copy email address"
              >
                {copiedEmail ? (
                  <>
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                    <span className="text-emerald-300">Copied!</span>
                  </>
                ) : (
                  <>
                    <span>dikarazan2@gmail.com</span>
                  </>
                )}
              </button>
            </div>

            {/* MOBILE COMPACT METRICS RIBBON (from Mobile Screen 07) */}
            <div className="grid grid-cols-3 gap-2 w-full sm:hidden pt-2 pb-4">
              <div className="p-3 rounded-xl bg-white/[0.03] backdrop-blur-md border border-white/10 border-l-2 border-l-[#6366f1] text-center">
                <span className="block font-headline text-base font-extrabold text-white">99.9%</span>
                <span className="block font-label-code text-[9px] text-slate-400 mt-0.5 uppercase">Audit SLA</span>
              </div>
              <div className="p-3 rounded-xl bg-white/[0.03] backdrop-blur-md border border-white/10 border-l-2 border-l-[#06b6d4] text-center">
                <span className="block font-headline text-base font-extrabold text-cyan-300">{personalInfo.projectsCompleted}</span>
                <span className="block font-label-code text-[9px] text-slate-400 mt-0.5 uppercase">Delivered</span>
              </div>
              <div className="p-3 rounded-xl bg-white/[0.03] backdrop-blur-md border border-white/10 border-l-2 border-l-[#8b5cf6] text-center">
                <span className="block font-headline text-base font-extrabold text-purple-300">{personalInfo.experienceYears}</span>
                <span className="block font-label-code text-[9px] text-slate-400 mt-0.5 uppercase">Years Exp</span>
              </div>
            </div>

            {/* DESKTOP Quantitative Editorial Metrics Bar */}
            <div className="hidden sm:flex pt-8 border-t border-white/10 flex-wrap items-center gap-8 sm:gap-12">
              <div className="flex flex-col">
                <span className="font-label-code text-3xl sm:text-4xl font-extrabold text-indigo-400 tracking-tight">
                  {personalInfo.experienceYears}
                </span>
                <span className="font-label-code text-[11px] uppercase tracking-wider text-slate-400 mt-1">
                  Years Academic &amp; Work
                </span>
              </div>
              <div className="h-10 w-[1px] bg-white/10 hidden sm:block"></div>
              <div className="flex flex-col">
                <span className="font-label-code text-3xl sm:text-4xl font-extrabold text-secondary tracking-tight">
                  {personalInfo.projectsCompleted}
                </span>
                <span className="font-label-code text-[11px] uppercase tracking-wider text-slate-400 mt-1">
                  Projects &amp; Lab Modules
                </span>
              </div>
              <div className="h-10 w-[1px] bg-white/10 hidden sm:block"></div>
              <div className="flex flex-col">
                <span className="font-label-code text-3xl sm:text-4xl font-extrabold text-emerald-400 tracking-tight">
                  {personalInfo.accuracyRate}
                </span>
                <span className="font-label-code text-[11px] uppercase tracking-wider text-slate-400 mt-1">
                  Audit Precision Rate
                </span>
              </div>
            </div>

          </div>

          {/* RIGHT COLUMN: 3D Floating Glass Profile Artifact (5 Cols ~ 40%) */}
          <div className="lg:col-span-5 relative flex items-center justify-center py-4 lg:py-0">
            {/* Ambient Back-Orb Lighting Core */}
            <div className="absolute w-72 sm:w-80 h-72 sm:h-80 rounded-full bg-gradient-to-tr from-indigo-500/25 via-cyan-400/20 to-purple-500/20 blur-3xl pointer-events-none"></div>

            {/* Main Floating Glass Panel */}
            <div className="relative w-full max-w-md bg-white/[0.06] backdrop-blur-2xl border border-white/15 rounded-3xl p-5 sm:p-7 shadow-[0_20px_50px_rgba(0,0,0,0.5),inset_0_1px_0_rgba(255,255,255,0.15)] animate-float-gentle transition-all duration-500 hover:border-cyan-400/30">
              
              {/* Window Bar / Header Status */}
              <div className="flex items-center justify-between pb-4 sm:pb-5 border-b border-white/10 mb-5 sm:mb-6">
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-full bg-rose-500/80"></div>
                  <div className="w-2.5 h-2.5 rounded-full bg-amber-500/80"></div>
                  <div className="w-2.5 h-2.5 rounded-full bg-emerald-500/80"></div>
                  <span className="font-label-code text-[10px] sm:text-[11px] text-slate-400 ml-2 tracking-wide">
                    PROFILE // DIKA RAZAN
                  </span>
                </div>
                <div className="flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-cyan-400/10 border border-cyan-400/20">
                  <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 shadow-[0_0_6px_#06b6d4]"></span>
                  <span className="font-label-code text-[9px] sm:text-[10px] text-cyan-300 font-semibold tracking-wider uppercase">VERIFIED</span>
                </div>
              </div>

              {/* Photo & Identity Hero Block */}
              <div className="flex flex-col items-center text-center mb-5 sm:mb-6">
                <div className="relative mb-3 sm:mb-4 group cursor-pointer">
                  {/* Photo Glow Ring */}
                  <div className="absolute -inset-1 rounded-full bg-gradient-to-r from-indigo-500 via-cyan-400 to-purple-500 opacity-70 blur-sm group-hover:opacity-100 transition-opacity"></div>
                  <div className="relative w-24 h-24 sm:w-32 sm:h-32 rounded-full overflow-hidden border-2 border-white/30 shadow-2xl bg-slate-900">
                    <img 
                      src="/profile.jpg" 
                      alt="Dika Razan Al Ihkam" 
                      className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <span className="absolute bottom-1 right-1 sm:right-2 w-4 sm:w-5 h-4 sm:h-5 rounded-full bg-emerald-500 border-2 border-[#0e1322] flex items-center justify-center text-[9px] sm:text-[10px] text-white shadow-md" title="Active">
                    ✓
                  </span>
                </div>

                <h3 className="font-headline text-lg sm:text-xl font-bold text-white tracking-tight">
                  {personalInfo.name}
                </h3>
                <p className="font-body text-xs sm:text-sm text-cyan-300 font-medium mt-0.5">
                  {personalInfo.title}
                </p>
                <p className="font-label-code text-[10px] sm:text-[11px] text-slate-400 mt-1">
                  Telkom University Alumni (2025)
                </p>
              </div>

              {/* Core Attributes Terminal Display */}
              <div className="p-3.5 sm:p-4 rounded-xl bg-black/40 border border-white/10 font-label-code text-xs text-slate-300 space-y-2 sm:space-y-2.5 mb-5 sm:mb-6">
                <div className="flex items-center justify-between text-[10px] sm:text-[11px]">
                  <span className="text-slate-400 flex items-center gap-1.5">
                    <Briefcase className="w-3.5 h-3.5 text-indigo-400" />
                    Current Role:
                  </span>
                  <span className="text-emerald-400 font-medium">Admin Gudang — Arra Niaga</span>
                </div>
                <div className="flex items-center justify-between text-[10px] sm:text-[11px]">
                  <span className="text-slate-400 flex items-center gap-1.5">
                    <Award className="w-3.5 h-3.5 text-cyan-400" />
                    Key Mastery:
                  </span>
                  <span className="text-cyan-300 font-medium">SAP AC010, UI/UX, Web Dev</span>
                </div>
                <div className="flex items-center justify-between text-[10px] sm:text-[11px]">
                  <span className="text-slate-400 flex items-center gap-1.5">
                    <Terminal className="w-3.5 h-3.5 text-purple-400" />
                    Specialization:
                  </span>
                  <span className="text-purple-300 font-medium">Fin-Tech &amp; Ergonomics</span>
                </div>
              </div>

              {/* Technology Tags Cluster */}
              <div className="flex flex-wrap gap-1.5 sm:gap-2 justify-center">
                {["SAP ERP", "Advanced Excel", "UI/UX Design", "React.js", "Accurate", "Zahir"].map((item, idx) => (
                  <span 
                    key={idx}
                    className="font-label-code text-[10px] sm:text-[11px] px-2.5 sm:px-3 py-1 rounded-lg bg-white/[0.04] border border-white/10 text-slate-300 hover:text-white hover:border-cyan-400/50 hover:bg-white/[0.08] transition-all cursor-default"
                  >
                    {item}
                  </span>
                ))}
              </div>

            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
