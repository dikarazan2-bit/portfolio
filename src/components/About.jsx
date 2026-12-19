import React, { useState } from 'react';
import { 
  Briefcase, 
  GraduationCap, 
  Layers, 
  Sparkles,
  BarChart3,
  Code2,
  Palette,
  Terminal,
  ArrowRight
} from 'lucide-react';
import { tripleIntersection, workExperience, education } from '../data/portfolioData';

export default function About() {
  const [activeCircle, setActiveCircle] = useState('center'); // 'finance', 'design', 'systems', 'center'

  const activeData = {
    center: {
      title: "Where I Live // Tri-Axis Synthesis",
      subtitle: "The Sweet Spot: Finance + UI/UX + Web Engineering",
      color: "#ffffff",
      desc: "Kombinasi langka ini memungkinkan saya memahami batasan teknis (code & latency), logika proses bisnis (ledger & cash flow), serta pengalaman pengguna (ergonomi & alur visual) secara bersamaan tanpa 'lost in translation'.",
      tags: ["Holistic Problem Solver", "Business Logic to UI", "Bridging Teams", "Full Alignment"]
    },
    finance: {
      title: "Finance & Accounting Systems",
      subtitle: "Enterprise Ledger Logic & Reconciliation",
      color: "#4cd7f6",
      desc: "Menguasai siklus transaksi keuangan, pencatatan Accounts Receivable (AR), verifikasi dokumen transaksi, serta pelaporan menggunakan SAP, Accurate, dan Microsoft Excel dengan ketelitian tinggi.",
      tags: ["SAP AC010 / SAP01", "Accounts Receivable", "Accurate & Excel", "Data Validation"]
    },
    design: {
      title: "UI/UX & Product Ergonomics",
      subtitle: "Human-Centric Interface Architecture",
      color: "#8b5cf6",
      desc: "Tersertifikasi Google UX Design Professional dan berpengalaman mendampingi mahasiswa praktikum dalam perancangan user journey, wireframing interaktif, serta implementasi design system di Figma.",
      tags: ["Google UX Certified", "Figma Design System", "User Research", "Wireframing"]
    },
    systems: {
      title: "Web Programming & IT Operations",
      subtitle: "Full Dynamic Web Infrastructure",
      color: "#6366f1",
      desc: "Sebagai Asisten Praktikum Web Programming, mendampingi mahasiswa dalam sintaks modern web, manajemen state, struktur DOM, hingga integrasi database aplikasi web bisnis responsif.",
      tags: ["HTML5 / CSS3 / Tailwind", "Modern JavaScript / React", "Web Info Systems", "Pedagogy"]
    }
  }[activeCircle];

  return (
    <section id="about" className="relative py-20 sm:py-32 z-10 max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
      
      {/* Editorial Eyebrow & Architectural Divider */}
      <div className="mb-10 sm:mb-14 pb-4 sm:pb-5 border-b border-white/10 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <span className="font-label-caps text-xs tracking-widest text-primary uppercase font-bold">
            ABOUT // 02
          </span>
          <span className="w-1.5 h-1.5 rounded-full bg-secondary shadow-[0_0_8px_#4cd7f6]"></span>
          <span className="font-label-code text-xs text-slate-400">
            IDENTITY &amp; OPERATIONAL PEDIGREE
          </span>
        </div>
        <div className="flex items-center gap-2 font-label-code text-xs text-slate-400">
          <span>TELKOM UNIVERSITY ALUMNI</span>
          <span className="text-white/20">/</span>
          <span>SISTEM INFORMASI AKUNTANSI</span>
        </div>
      </div>

      {/* Asymmetrical Split Layout: 55% Left, 45% Right */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start mb-20 sm:mb-24">
        
        {/* Left Column: Editorial Headline & Venn Synthesis */}
        <div className="lg:col-span-7 flex flex-col gap-6 sm:gap-8">
          <div>
            <h2 className="font-headline text-3xl sm:text-5xl lg:text-[52px] tracking-tight text-white leading-[1.1] mb-5 sm:mb-6 font-bold">
              Not just a designer.<br />
              <span className="bg-gradient-to-r from-primary via-secondary to-[#a078ff] bg-clip-text text-transparent">
                Not just tech support.
              </span>
            </h2>
            <div className="space-y-4 font-body text-sm sm:text-lg text-slate-300/85 leading-relaxed">
              <p>
                Latar belakang pendidikan di <strong className="text-white font-semibold">D3 Sistem Informasi Akuntansi Telkom University</strong> memberi saya fondasi ganda yang jarang ditemui: disiplin verifikasi angka dan kepatuhan sistem keuangan enterprise, yang dipadukan dengan gairah merancang produk digital yang ramah pengguna.
              </p>
              <p className="text-slate-400 text-xs sm:text-base">
                Ketika berhadapan dengan aplikasi bisnis atau dashboard analitik, saya tidak hanya melihat warna dan tombol, melainkan memahami siklus data di baliknya — dari ledger jurnal umum hingga kebutuhan efisiensi alur kerja operator di lapangan.
              </p>
            </div>
          </div>

          {/* ========================================================================= */}
          {/* MOBILE VIEW: Stacked Refractive Convergence Cards (from Stitch Mobile Screen 07) */}
          {/* ========================================================================= */}
          <div className="block sm:hidden p-5 rounded-2xl bg-white/[0.04] backdrop-blur-xl border border-white/10 shadow-[0_8px_32px_rgba(0,0,0,0.4)] relative overflow-hidden">
            <div className="flex items-center justify-between pb-3 mb-4 border-b border-white/10">
              <span className="font-label-code text-xs text-cyan-300 font-bold uppercase tracking-wider flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
                Tri-Axis Convergence
              </span>
              <span className="font-label-code text-[10px] text-slate-400">V3.4 SYNTHESIS</span>
            </div>

            <div className="space-y-2 relative z-10">
              {/* Node 1: IT & Systems */}
              <div 
                onClick={() => setActiveCircle('systems')}
                className={`flex items-center justify-between p-3 rounded-xl border transition-all cursor-pointer ${
                  activeCircle === 'systems' 
                    ? 'bg-[#6366f1]/25 border-[#6366f1] shadow-[0_0_20px_rgba(99,102,241,0.3)]' 
                    : 'bg-black/30 border-[#6366f1]/30 hover:border-[#6366f1]/60'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-[#6366f1]/20 flex items-center justify-center text-indigo-300">
                    <Code2 className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="font-headline text-xs font-bold text-white">IT &amp; Web Systems</h4>
                    <p className="font-label-code text-[10px] text-slate-400">React · DOM · System Logic</p>
                  </div>
                </div>
                <span className="font-label-code text-[11px] text-[#c0c1ff] font-semibold">SYS.01</span>
              </div>

              {/* Pip */}
              <div className="flex justify-center -my-1">
                <div className="w-0.5 h-3 bg-white/20"></div>
              </div>

              {/* Node 2: Finance & Accounting */}
              <div 
                onClick={() => setActiveCircle('finance')}
                className={`flex items-center justify-between p-3 rounded-xl border transition-all cursor-pointer ${
                  activeCircle === 'finance' 
                    ? 'bg-[#06b6d4]/25 border-[#06b6d4] shadow-[0_0_20px_rgba(6,182,212,0.3)]' 
                    : 'bg-black/30 border-[#06b6d4]/30 hover:border-[#06b6d4]/60'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-[#06b6d4]/20 flex items-center justify-center text-cyan-300">
                    <BarChart3 className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="font-headline text-xs font-bold text-white">Finance &amp; Data ERP</h4>
                    <p className="font-label-code text-[10px] text-slate-400">SAP · Excel · AR Ledger</p>
                  </div>
                </div>
                <span className="font-label-code text-[11px] text-[#4cd7f6] font-semibold">FIN.02</span>
              </div>

              {/* Pip */}
              <div className="flex justify-center -my-1">
                <div className="w-0.5 h-3 bg-white/20"></div>
              </div>

              {/* Node 3: Design & UX */}
              <div 
                onClick={() => setActiveCircle('design')}
                className={`flex items-center justify-between p-3 rounded-xl border transition-all cursor-pointer ${
                  activeCircle === 'design' 
                    ? 'bg-[#8b5cf6]/25 border-[#8b5cf6] shadow-[0_0_20px_rgba(139,92,246,0.3)]' 
                    : 'bg-black/30 border-[#8b5cf6]/30 hover:border-[#8b5cf6]/60'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-[#8b5cf6]/20 flex items-center justify-center text-purple-300">
                    <Palette className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="font-headline text-xs font-bold text-white">Design &amp; Interaction UX</h4>
                    <p className="font-label-code text-[10px] text-slate-400">Figma · Google UX · Flows</p>
                  </div>
                </div>
                <span className="font-label-code text-[11px] text-[#d0bcff] font-semibold">DES.03</span>
              </div>
            </div>

            {/* Mobile Convergence Core Badge */}
            <button
              onClick={() => setActiveCircle('center')}
              className={`w-full mt-4 pt-3 border-t border-white/10 flex items-center justify-between transition-all ${
                activeCircle === 'center' ? 'opacity-100' : 'opacity-80'
              }`}
            >
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse"></span>
                <span className="font-label-code text-xs text-white font-semibold">Center Convergence</span>
              </div>
              <span className="px-3 py-1 rounded-full bg-cyan-400/20 text-cyan-300 border border-cyan-400/30 font-label-code text-[10px] uppercase font-bold tracking-wider">
                Where I Live
              </span>
            </button>

            {/* Mobile Detail Snippet */}
            <div className="mt-3 p-3 rounded-xl bg-black/40 border border-white/10 text-xs">
              <h5 className="font-headline font-bold text-white mb-1 flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: activeData.color }}></span>
                {activeData.title}
              </h5>
              <p className="text-[11px] text-slate-300 leading-relaxed">
                {activeData.desc}
              </p>
            </div>
          </div>

          {/* ========================================================================= */}
          {/* DESKTOP VIEW: Full Interactive SVG / Circle Venn Diagram                 */}
          {/* ========================================================================= */}
          <div className="hidden sm:block p-6 sm:p-8 rounded-2xl bg-white/[0.04] backdrop-blur-xl border border-white/10 shadow-[0_8px_32px_rgba(0,0,0,0.4)] relative overflow-hidden">
            <div className="flex items-center justify-between mb-4">
              <span className="font-label-code text-xs text-primary uppercase tracking-wider font-semibold flex items-center gap-2">
                <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
                Intersection Protocol // Tri-Axis
              </span>
              <span className="font-label-code text-[11px] text-slate-400">
                CLICK CIRCLE TO INSPECT
              </span>
            </div>

            {/* Venn Visual Stage */}
            <div className="relative w-full h-[360px] flex items-center justify-center my-2 select-none">
              
              {/* IT & Systems Circle (Top Left) */}
              <button
                type="button"
                onClick={() => setActiveCircle('systems')}
                className={`absolute -translate-x-24 -translate-y-10 w-48 h-48 sm:w-56 sm:h-56 rounded-full border backdrop-blur-md flex flex-col items-center justify-start pt-6 sm:pt-8 pr-6 text-center transition-all duration-300 ${
                  activeCircle === 'systems'
                    ? 'bg-[#6366f1]/35 border-[#6366f1] shadow-[0_0_35px_rgba(99,102,241,0.5)] scale-105 z-10'
                    : 'bg-[#6366f1]/15 border-[#6366f1]/40 hover:bg-[#6366f1]/25 hover:border-[#6366f1]/70'
                }`}
              >
                <Code2 className="w-5 h-5 text-indigo-400 mb-1" />
                <span className="font-label-code text-xs sm:text-sm font-bold text-primary tracking-wide uppercase">
                  IT &amp; Systems
                </span>
                <span className="font-body text-[11px] text-slate-300 mt-1 px-4">
                  Web Dev, DOM, Logic
                </span>
              </button>

              {/* Finance & Data Circle (Top Right) */}
              <button
                type="button"
                onClick={() => setActiveCircle('finance')}
                className={`absolute translate-x-24 -translate-y-10 w-48 h-48 sm:w-56 sm:h-56 rounded-full border backdrop-blur-md flex flex-col items-center justify-start pt-6 sm:pt-8 pl-6 text-center transition-all duration-300 ${
                  activeCircle === 'finance'
                    ? 'bg-[#06b6d4]/35 border-[#06b6d4] shadow-[0_0_35px_rgba(6,182,212,0.5)] scale-105 z-10'
                    : 'bg-[#06b6d4]/15 border-[#06b6d4]/40 hover:bg-[#06b6d4]/25 hover:border-[#06b6d4]/70'
                }`}
              >
                <BarChart3 className="w-5 h-5 text-cyan-400 mb-1" />
                <span className="font-label-code text-xs sm:text-sm font-bold text-secondary tracking-wide uppercase">
                  Finance &amp; Data
                </span>
                <span className="font-body text-[11px] text-slate-300 mt-1 px-4">
                  SAP, Excel, AR, Ledger
                </span>
              </button>

              {/* Design & UX Circle (Bottom Center) */}
              <button
                type="button"
                onClick={() => setActiveCircle('design')}
                className={`absolute translate-y-20 w-48 h-48 sm:w-56 sm:h-56 rounded-full border backdrop-blur-md flex flex-col items-center justify-end pb-6 sm:pb-8 text-center transition-all duration-300 ${
                  activeCircle === 'design'
                    ? 'bg-[#8b5cf6]/35 border-[#8b5cf6] shadow-[0_0_35px_rgba(139,92,246,0.5)] scale-105 z-10'
                    : 'bg-[#8b5cf6]/15 border-[#8b5cf6]/40 hover:bg-[#8b5cf6]/25 hover:border-[#8b5cf6]/70'
                }`}
              >
                <span className="font-body text-[11px] text-slate-300 mb-1 px-4">
                  Figma, Google UX, Flows
                </span>
                <span className="font-label-code text-xs sm:text-sm font-bold text-purple-300 tracking-wide uppercase">
                  Design &amp; UX
                </span>
              </button>

              {/* Absolute Core Overlap: "WHERE I LIVE" */}
              <button
                type="button"
                onClick={() => setActiveCircle('center')}
                className={`absolute z-20 flex flex-col items-center transform translate-y-1 transition-transform hover:scale-110 ${
                  activeCircle === 'center' ? 'scale-110' : ''
                }`}
              >
                <div className="relative flex items-center justify-center">
                  <span className="w-5 h-5 rounded-full bg-white shadow-[0_0_20px_#ffffff] animate-ping opacity-50"></span>
                  <span className="absolute w-3 h-3 rounded-full bg-white shadow-[0_0_12px_#ffffff]"></span>
                </div>
                <div className="mt-2 px-3 py-1 rounded-full bg-slate-950/90 border border-cyan-400/50 backdrop-blur-md shadow-2xl flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse"></span>
                  <span className="font-label-code text-[10px] font-bold text-white tracking-widest uppercase">
                    WHERE I LIVE
                  </span>
                </div>
              </button>

            </div>

            {/* Dynamic Interactive Detail Card based on active circle */}
            <div className="mt-4 p-4 rounded-xl bg-black/40 border border-white/10 transition-all duration-300">
              <div className="flex items-center justify-between mb-2">
                <h4 className="font-headline font-bold text-white text-sm sm:text-base flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full" style={{ backgroundColor: activeData.color }}></span>
                  {activeData.title}
                </h4>
                <span className="font-label-code text-[11px] text-cyan-300">
                  {activeData.subtitle}
                </span>
              </div>
              <p className="font-body text-xs sm:text-sm text-slate-300 leading-relaxed mb-3">
                {activeData.desc}
              </p>
              <div className="flex flex-wrap gap-2">
                {activeData.tags.map((tag, i) => (
                  <span 
                    key={i} 
                    className="font-label-code text-[10px] sm:text-[11px] px-2.5 py-0.5 rounded-md bg-white/[0.06] border border-white/10 text-slate-300"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

          </div>

        </div>

        {/* Right Column: Experience Timeline & Academic Milestones (45% -> 5 Cols) */}
        <div id="experience" className="lg:col-span-5 flex flex-col gap-6">
          <div className="flex items-center justify-between">
            <h3 className="font-headline text-xl sm:text-2xl font-bold text-white flex items-center gap-2">
              <Briefcase className="w-5 h-5 text-cyan-400" />
              Career &amp; Leadership
            </h3>
            <span className="font-label-code text-xs text-slate-400">
              TIMELINE VIEW
            </span>
          </div>

          {/* Education Milestone Card */}
          <div className="p-5 rounded-2xl bg-gradient-to-br from-indigo-950/40 via-surface-container/60 to-surface-container-low/60 border border-indigo-500/30 backdrop-blur-xl shadow-lg relative overflow-hidden group hover:border-indigo-400 transition-colors">
            <div className="flex items-start justify-between gap-4 mb-2">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-indigo-500/20 border border-indigo-500/40 flex items-center justify-center text-indigo-300">
                  <GraduationCap className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-headline font-bold text-white text-sm sm:text-base">
                    {education.institution}
                  </h4>
                  <p className="font-body text-xs text-indigo-300 font-medium">
                    {education.degree}
                  </p>
                </div>
              </div>
              <span className="font-label-code text-[11px] px-2.5 py-1 rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 whitespace-nowrap">
                {education.period}
              </span>
            </div>
            <p className="font-body text-xs text-slate-300/80 leading-relaxed mt-2 pl-1">
              {education.focus}
            </p>
          </div>

          {/* Work Experience Stream */}
          <div className="space-y-4">
            {workExperience.map((item, idx) => (
              <div 
                key={idx}
                className="p-5 rounded-2xl bg-white/[0.03] hover:bg-white/[0.06] border border-white/10 hover:border-cyan-400/40 backdrop-blur-xl transition-all duration-300 group shadow-md"
              >
                <div className="flex items-start justify-between gap-2 mb-2">
                  <div>
                    <h4 className="font-headline font-semibold text-white text-sm sm:text-base group-hover:text-cyan-300 transition-colors">
                      {item.role}
                    </h4>
                    <p className="font-body text-xs text-cyan-400 font-medium flex items-center gap-1.5 mt-0.5">
                      <span>{item.company}</span>
                      <span className="text-white/30">•</span>
                      <span className="text-slate-400">{item.location}</span>
                    </p>
                  </div>
                  <span className="font-label-code text-[10px] px-2.5 py-1 rounded-full bg-white/[0.05] text-slate-300 border border-white/10 whitespace-nowrap">
                    {item.period}
                  </span>
                </div>

                {/* Bullets */}
                <ul className="space-y-1.5 my-3 pl-1">
                  {item.bullets.map((b, bIdx) => (
                    <li key={bIdx} className="font-body text-xs text-slate-300/85 leading-relaxed flex items-start gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-cyan-400/70 mt-1.5 flex-shrink-0"></span>
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>

                {/* Tech Chips */}
                <div className="flex flex-wrap gap-1.5 pt-2 border-t border-white/5">
                  {item.tech.map((t, tIdx) => (
                    <span 
                      key={tIdx}
                      className="font-label-code text-[10px] px-2 py-0.5 rounded bg-black/40 text-slate-400 border border-white/5"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>

        </div>

      </div>

    </section>
  );
}
