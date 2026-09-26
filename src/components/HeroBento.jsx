import React, { useState, useEffect } from 'react';
import { 
  ArrowRight, 
  Download, 
  CheckCircle2, 
  Sparkles, 
  MapPin, 
  School, 
  Layers, 
  Code2, 
  BarChart3, 
  Clock, 
  Wifi, 
  Copy,
  ExternalLink
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { personalInfo } from '../data/portfolioData';
import { useLanguage } from '../context/LanguageContext';
import { soundEngine } from '../utils/audio';
import HolographicCard from './HolographicCard';

export default function HeroBento({ onDownloadCv }) {
  const { t } = useLanguage();
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [currentTime, setCurrentTime] = useState('');
  const [activeChip, setActiveChip] = useState(null);

  // Live WIB Clock
  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const timeStr = now.toLocaleTimeString('id-ID', {
        timeZone: 'Asia/Jakarta',
        hour12: false,
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit'
      });
      setCurrentTime(`${timeStr} WIB`);
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const handleCopyEmail = () => {
    soundEngine.playClick();
    navigator.clipboard.writeText(personalInfo.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  const handleDownloadCvClick = (e) => {
    soundEngine.playSuccess();
    confetti({
      particleCount: 70,
      spread: 70,
      origin: { y: 0.6 }
    });
    if (onDownloadCv) onDownloadCv(e);
  };

  const handleChipClick = (name) => {
    soundEngine.playChime(700 + Math.random() * 300, 0.15);
    setActiveChip(activeChip === name ? null : name);
  };

  return (
    <section id="hero" className="relative pt-24 sm:pt-28 pb-12 sm:pb-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Top Architecture Breadcrumb Ribbon */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-6 sm:mb-8 pb-3 border-b border-white/10 font-label-code text-xs">
        <div className="flex items-center gap-2">
          <span className="px-2.5 py-1 rounded-md bg-white/[0.05] border border-white/10 text-cyan-400 font-semibold tracking-wider">
            {t.hero.archTag}
          </span>
          <span className="text-white/20">/</span>
          <span className="text-slate-400 font-medium">DIKA RAZAN AL IHKAM</span>
        </div>
        <div className="flex items-center gap-2 text-slate-400">
          <span className="w-2 h-2 rounded-full bg-cyan-400 shadow-[0_0_8px_#4cd7f6] animate-pulse"></span>
          <span className="uppercase tracking-wider text-[11px]">{t.hero.alumnusTag}</span>
        </div>
      </div>

      {/* ================= BENTO GRID CONTAINER (5 ASYMMETRIC BOXES) ================= */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-5 sm:gap-6">
        
        {/* ================= BENTO BOX 1: VALUE PROPOSITION (Span 7) ================= */}
        <div className="lg:col-span-7 liquid-glass rounded-2xl p-6 sm:p-8 relative flex flex-col justify-between overflow-hidden group">
          {/* Subtle Ambient Refractive Corner Glow */}
          <div className="absolute -top-16 -right-16 w-60 h-60 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none group-hover:bg-cyan-500/15 transition-all duration-700"></div>

          <div>
            {/* Architectural Tags */}
            <div className="flex flex-wrap items-center gap-2 mb-4">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/[0.05] border border-cyan-400/30 text-cyan-300 font-label-code text-xs">
                <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
                {t.hero.badge}
              </span>
              <span className="px-2.5 py-1 rounded-full bg-white/[0.03] border border-white/10 text-slate-400 font-label-caps text-[10px] tracking-wider uppercase">
                {t.hero.badgeRigor}
              </span>
            </div>

            {/* Main Greeting Headline */}
            <h1 className="font-headline text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-[1.15] mb-3">
              {t.hero.greetingPre}{' '}
              <span className="bg-gradient-to-r from-cyan-400 via-indigo-300 to-purple-400 bg-clip-text text-transparent">
                {personalInfo.shortName}
              </span>
            </h1>

            {/* Sub-role */}
            <h2 className="font-headline text-base sm:text-lg text-cyan-300 font-semibold mb-4 leading-snug">
              {t.hero.role}
            </h2>

            {/* Editorial Bio */}
            <p className="font-body text-sm sm:text-base text-slate-300/85 leading-relaxed max-w-2xl mb-6">
              {t.hero.bio}
            </p>
          </div>

          {/* Action Button Cluster */}
          <div className="pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-3">
              <button
                onClick={handleDownloadCvClick}
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-indigo-600 to-indigo-700 hover:from-indigo-500 hover:to-indigo-600 text-white font-headline text-xs sm:text-sm font-semibold shadow-[0_10px_25px_rgba(99,102,241,0.35)] hover:shadow-[0_12px_32px_rgba(99,102,241,0.5)] active:scale-95 transition-all duration-200"
              >
                <Download className="w-4 h-4 text-cyan-300" />
                <span>{t.hero.downloadCv}</span>
              </button>

              <a
                href="#projects"
                onClick={() => soundEngine.playClick()}
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] text-white font-headline text-xs sm:text-sm font-medium border border-white/15 hover:border-cyan-400/40 active:scale-95 transition-all duration-200"
              >
                <span>{t.hero.viewProjects}</span>
                <ArrowRight className="w-3.5 h-3.5 text-cyan-400" />
              </a>
            </div>

            {/* Copy Email Button */}
            <button
              onClick={handleCopyEmail}
              className="inline-flex items-center gap-1.5 text-slate-400 hover:text-white font-label-code text-xs px-3 py-1.5 rounded-lg bg-white/[0.02] hover:bg-white/[0.06] border border-white/10 transition-colors"
              title="Copy Email Address"
            >
              {copiedEmail ? (
                <>
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                  <span className="text-emerald-300 font-medium">{t.hero.copied}</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5 text-slate-400" />
                  <span>{personalInfo.email}</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* ================= BENTO BOX 2: 3D HOLOGRAPHIC PROFILE CARD (Span 5) ================= */}
        <div className="lg:col-span-5 flex items-center justify-center">
          <HolographicCard />
        </div>

        {/* ================= BENTO BOX 3: ACADEMIC EXCELLENCE (Span 4) ================= */}
        <div id="academic" className="lg:col-span-4 liquid-glass rounded-2xl p-6 sm:p-7 relative flex flex-col justify-between group">
          <div>
            <div className="flex items-center justify-between mb-4">
              <span className="font-label-caps text-[11px] text-cyan-400 uppercase tracking-widest font-bold">
                {t.bentoAcademic.eyebrow}
              </span>
              <div className="w-8 h-8 rounded-xl bg-cyan-400/10 border border-cyan-400/30 flex items-center justify-center text-cyan-300">
                <School className="w-4 h-4" />
              </div>
            </div>

            <h3 className="font-headline text-lg sm:text-xl font-bold text-white mb-0.5">
              {t.bentoAcademic.institution}
            </h3>
            <p className="font-label-code text-xs text-slate-400 mb-4">
              {t.bentoAcademic.location}
            </p>

            {/* GPA Score Metric Banner */}
            <div className="p-4 rounded-xl bg-black/40 border border-white/10 mb-4 flex items-baseline justify-between group-hover:border-cyan-400/30 transition-colors">
              <div>
                <p className="font-label-caps text-[10px] text-slate-400 tracking-wider">
                  {t.bentoAcademic.gpaLabel}
                </p>
                <div className="font-headline text-3xl sm:text-4xl font-extrabold text-cyan-400 tracking-tight mt-0.5">
                  {t.bentoAcademic.gpa}{' '}
                  <span className="font-body text-xs text-slate-400 font-normal">
                    {t.bentoAcademic.gpaMax}
                  </span>
                </div>
              </div>
              <span className="px-2.5 py-1 rounded-full bg-cyan-400/15 text-cyan-300 border border-cyan-400/30 font-label-code text-xs font-bold uppercase tracking-wider">
                {t.bentoAcademic.cumlaude}
              </span>
            </div>

            <p className="font-body text-xs sm:text-sm text-slate-300/80 leading-relaxed mb-4">
              {t.bentoAcademic.desc}
            </p>
          </div>

          <div className="pt-3 border-t border-white/10 flex items-center gap-2 font-label-code text-xs text-slate-400">
            <span className="w-2 h-2 rounded-full bg-cyan-400"></span>
            <span>{t.bentoAcademic.honor}</span>
          </div>
        </div>

        {/* ================= BENTO BOX 4: COMPETENCY MATRIX (Span 5) ================= */}
        <div id="skills-matrix" className="lg:col-span-5 liquid-glass rounded-2xl p-6 sm:p-7 relative flex flex-col justify-between group">
          <div>
            <div className="flex items-center justify-between mb-4">
              <span className="font-label-caps text-[11px] text-cyan-400 uppercase tracking-widest font-bold">
                {t.bentoStack.eyebrow}
              </span>
              <div className="w-8 h-8 rounded-xl bg-indigo-500/10 border border-indigo-500/30 flex items-center justify-center text-indigo-300">
                <Code2 className="w-4 h-4" />
              </div>
            </div>

            <h3 className="font-headline text-lg sm:text-xl font-bold text-white mb-4">
              {t.bentoStack.title}
            </h3>

            {/* Category 1: Finance ERP */}
            <div className="mb-4">
              <p className="font-label-code text-xs text-cyan-400 font-semibold mb-2 flex items-center gap-1.5">
                <BarChart3 className="w-3.5 h-3.5" />
                {t.bentoStack.catFinance}
              </p>
              <div className="flex flex-wrap gap-1.5">
                {["SAP01 Fundamentals", "SAP AC010 Financial", "Zahir Accounting", "Excel Advanced & Macros"].map((chip) => (
                  <button
                    key={chip}
                    onClick={() => handleChipClick(chip)}
                    className={`font-label-code text-xs px-2.5 py-1 rounded-lg border transition-all ${
                      activeChip === chip
                        ? 'bg-cyan-400/20 text-cyan-300 border-cyan-400 shadow-[0_0_12px_rgba(6,182,212,0.4)]'
                        : 'bg-white/[0.03] text-slate-300 border-white/10 hover:border-cyan-400/50 hover:bg-white/[0.06]'
                    }`}
                  >
                    {chip}
                  </button>
                ))}
              </div>
            </div>

            {/* Category 2: Full-Stack Dev */}
            <div className="mb-4">
              <p className="font-label-code text-xs text-indigo-400 font-semibold mb-2 flex items-center gap-1.5">
                <Code2 className="w-3.5 h-3.5" />
                {t.bentoStack.catDev}
              </p>
              <div className="flex flex-wrap gap-1.5">
                {["React 18", "Laravel 11/12", "TypeScript", "MySQL", "Tailwind CSS", "REST API"].map((chip) => (
                  <button
                    key={chip}
                    onClick={() => handleChipClick(chip)}
                    className={`font-label-code text-xs px-2.5 py-1 rounded-lg border transition-all ${
                      activeChip === chip
                        ? 'bg-indigo-500/20 text-indigo-300 border-indigo-400 shadow-[0_0_12px_rgba(99,102,241,0.4)]'
                        : 'bg-white/[0.03] text-slate-300 border-white/10 hover:border-indigo-400/50 hover:bg-white/[0.06]'
                    }`}
                  >
                    {chip}
                  </button>
                ))}
              </div>
            </div>

            {/* Category 3: System Audit & Design */}
            <div>
              <p className="font-label-code text-xs text-purple-400 font-semibold mb-2 flex items-center gap-1.5">
                <Layers className="w-3.5 h-3.5" />
                {t.bentoStack.catDesign}
              </p>
              <div className="flex flex-wrap gap-1.5">
                {["Figma Design System", "Internal Controls (COSO)", "Postman", "Git CI/CD"].map((chip) => (
                  <button
                    key={chip}
                    onClick={() => handleChipClick(chip)}
                    className={`font-label-code text-xs px-2.5 py-1 rounded-lg border transition-all ${
                      activeChip === chip
                        ? 'bg-purple-500/20 text-purple-300 border-purple-400 shadow-[0_0_12px_rgba(139,92,246,0.4)]'
                        : 'bg-white/[0.03] text-slate-300 border-white/10 hover:border-purple-400/50 hover:bg-white/[0.06]'
                    }`}
                  >
                    {chip}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="pt-3 mt-4 border-t border-white/10 flex items-center justify-between font-label-code text-xs text-slate-400">
            <span>{t.bentoStack.footerTools}</span>
            <span className="text-cyan-400 font-medium">{t.bentoStack.footerCode}</span>
          </div>
        </div>

        {/* ================= BENTO BOX 5: LIVE TELEMETRY & SYSTEM RIBBON (Span 3) ================= */}
        <div className="lg:col-span-3 liquid-glass rounded-2xl p-6 sm:p-7 relative flex flex-col justify-between group">
          <div>
            <div className="flex items-center justify-between mb-4">
              <span className="font-label-caps text-[11px] text-cyan-400 uppercase tracking-widest font-bold">
                {t.bentoTelemetry.eyebrow}
              </span>
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 shadow-[0_0_10px_#10b981] animate-pulse"></span>
            </div>

            <div className="space-y-3">
              {/* Availability */}
              <div className="p-3 rounded-xl bg-white/[0.03] border border-white/10">
                <span className="font-label-caps text-[10px] text-slate-400 uppercase tracking-wider block mb-1">
                  {t.bentoTelemetry.availLabel}
                </span>
                <p className="font-headline text-xs sm:text-sm text-white font-semibold flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
                  {t.bentoTelemetry.availVal}
                </p>
              </div>

              {/* Location */}
              <div className="p-3 rounded-xl bg-white/[0.03] border border-white/10">
                <span className="font-label-caps text-[10px] text-slate-400 uppercase tracking-wider block mb-1">
                  {t.bentoTelemetry.locLabel}
                </span>
                <p className="font-headline text-xs sm:text-sm text-white font-semibold flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-cyan-400" />
                  {t.bentoTelemetry.locVal}
                </p>
              </div>

              {/* Latency */}
              <div className="p-3 rounded-xl bg-white/[0.03] border border-white/10">
                <span className="font-label-caps text-[10px] text-slate-400 uppercase tracking-wider block mb-1">
                  {t.bentoTelemetry.latencyLabel}
                </span>
                <div className="flex items-center justify-between">
                  <span className="font-headline text-xs sm:text-sm text-cyan-400 font-semibold flex items-center gap-1.5">
                    <Wifi className="w-3.5 h-3.5 text-cyan-400" />
                    {t.bentoTelemetry.latencyVal}
                  </span>
                  <span className="font-label-code text-[11px] text-slate-400">{t.bentoTelemetry.protocol}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Real-time System Clock */}
          <div className="pt-3 mt-3 border-t border-white/10 text-center font-label-code text-xs text-slate-400">
            <span>{t.bentoTelemetry.systemTime} </span>
            <span className="text-cyan-400 font-bold font-mono tracking-wider">
              {currentTime || '00:00:00 WIB'}
            </span>
          </div>
        </div>

      </div>
    </section>
  );
}
