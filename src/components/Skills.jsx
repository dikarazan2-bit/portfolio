import React, { useState } from 'react';
import { 
  Award, 
  Sparkles, 
  CheckCircle2, 
  Layers, 
  BookOpen, 
  ShieldCheck, 
  ExternalLink 
} from 'lucide-react';
import { skillCategories, certifications } from '../data/portfolioData';

export default function Skills() {
  const [activeTab, setActiveTab] = useState('finance');

  const tabs = [
    { id: 'finance', label: 'Finance & ERP', icon: 'account_balance', color: '#4cd7f6' },
    { id: 'design', label: 'UI/UX & Design', icon: 'palette', color: '#8b5cf6' },
    { id: 'tech', label: 'Web & Engineering', icon: 'code', color: '#6366f1' },
    { id: 'soft', label: 'Core Strengths', icon: 'verified_user', color: '#acedff' }
  ];

  const currentCategory = skillCategories[activeTab];

  return (
    <section id="skills" className="relative py-24 sm:py-32 z-10 max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
      
      {/* SECTION HEADER */}
      <div className="mb-14 pb-6 border-b border-white/10 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <span className="font-label-caps text-xs tracking-widest text-primary uppercase font-bold">
            SKILLS &amp; EXPERTISE // 04
          </span>
          <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 shadow-[0_0_8px_#06b6d4]"></span>
          <span className="font-label-code text-xs text-slate-400">
            CROSS-DISCIPLINARY TOOLKIT
          </span>
        </div>
        <div className="font-label-code text-xs text-cyan-300">
          ENTERPRISE COMPLIANCE &amp; MODERN WEB
        </div>
      </div>

      {/* Main Title & Subtitle */}
      <div className="mb-12 max-w-3xl">
        <h2 className="font-headline text-3xl sm:text-5xl font-bold text-white tracking-tight leading-[1.15] mb-4">
          Rigorous systems,{' '}
          <span className="bg-gradient-to-r from-secondary via-primary to-purple-400 bg-clip-text text-transparent">
            human ergonomics.
          </span>
        </h2>
        <p className="font-body text-base sm:text-lg text-slate-300/80 leading-relaxed">
          Keahlian teknis yang telah diuji dalam operasional nyata: dari verifikasi transaksi piutang berskala pelabuhan, asistensi laboratorium komputer kampus, hingga sertifikasi internasional SAP &amp; Google UX.
        </p>
      </div>

      {/* TWO-COLUMN LAYOUT: Interactive Skill Categories & Certified Accreditations */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        
        {/* LEFT (7 COLS): Interactive Skill Assessment Module */}
        <div className="lg:col-span-7 flex flex-col gap-6">
          
          {/* Category Tabs Switcher */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 p-1.5 rounded-2xl bg-white/[0.03] border border-white/10 backdrop-blur-xl">
            {tabs.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`py-2.5 px-3 rounded-xl font-label-code text-xs transition-all duration-200 flex items-center justify-center gap-2 ${
                    isActive
                      ? 'bg-gradient-to-r from-indigo-600 to-indigo-700 text-white font-semibold shadow-[0_0_15px_rgba(99,102,241,0.35)]'
                      : 'text-slate-400 hover:text-white hover:bg-white/[0.05]'
                  }`}
                >
                  <span 
                    className="w-2 h-2 rounded-full"
                    style={{ backgroundColor: tab.color }}
                  ></span>
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>

          {/* Skill List Container (matching Stitch Screen 05 style) */}
          <div className="p-6 sm:p-8 rounded-3xl bg-white/[0.04] border border-white/10 backdrop-blur-2xl shadow-[0_8px_32px_rgba(0,0,0,0.4)]">
            <div className="flex items-center justify-between pb-4 mb-6 border-b border-white/10">
              <h3 className="font-headline text-lg sm:text-xl font-bold text-white flex items-center gap-2.5">
                <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: currentCategory.color }}></span>
                {currentCategory.name}
              </h3>
              <span className="font-label-code text-xs text-slate-400">
                AUDITED PROFICIENCY
              </span>
            </div>

            <div className="space-y-5">
              {currentCategory.skills.map((skill, sIdx) => {
                const filledDots = Math.round(skill.level / 20); // 1-5 scale dots
                return (
                  <div key={sIdx} className="group">
                    <div className="flex items-center justify-between text-xs sm:text-sm mb-1.5">
                      <span className="font-body text-slate-200 font-medium group-hover:text-white transition-colors">
                        {skill.name}
                      </span>
                      {/* Dots Rating (Matching Stitch screen 05) */}
                      <div className="flex items-center gap-1.5">
                        {[1, 2, 3, 4, 5].map((dot) => (
                          <span
                            key={dot}
                            className={`w-2 h-2 rounded-full transition-all duration-300 ${
                              dot <= filledDots
                                ? 'bg-cyan-400 shadow-[0_0_6px_#4cd7f6]'
                                : 'bg-white/10'
                            }`}
                          ></span>
                        ))}
                      </div>
                    </div>
                    {/* Subtitle / note */}
                    <div className="flex items-center justify-between text-[11px] font-label-code text-slate-400">
                      <span>{skill.note}</span>
                      <span className="text-cyan-300/80">{skill.level}%</span>
                    </div>
                    {/* Animated Progress Bar */}
                    <div className="w-full h-1.5 rounded-full bg-white/[0.06] mt-2 overflow-hidden">
                      <div
                        className="h-full rounded-full transition-all duration-700 ease-out"
                        style={{
                          width: `${skill.level}%`,
                          backgroundColor: currentCategory.color
                        }}
                      ></div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

        </div>

        {/* RIGHT (5 COLS): Official Professional Certifications Grid */}
        <div className="lg:col-span-5 flex flex-col gap-6">
          <div className="flex items-center justify-between">
            <h3 className="font-headline text-xl sm:text-2xl font-bold text-white flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-emerald-400" />
              Verified Credentials
            </h3>
            <span className="font-label-code text-xs text-slate-400">
              {certifications.length} VERIFIED
            </span>
          </div>

          <div className="space-y-4">
            {certifications.map((cert, cIdx) => (
              <div
                key={cIdx}
                className="group relative p-5 rounded-2xl bg-white/[0.04] hover:bg-white/[0.07] border border-white/10 hover:border-cyan-400/40 backdrop-blur-xl transition-all duration-300 shadow-md hover:-translate-y-0.5"
              >
                {/* Glow accent */}
                <div 
                  className="absolute top-0 left-6 right-6 h-[1.5px] rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                  style={{ backgroundColor: cert.color }}
                ></div>

                <div className="flex items-start justify-between gap-3 mb-2">
                  <div className="flex items-center gap-2">
                    <span 
                      className="font-label-code text-[10px] px-2.5 py-0.5 rounded-md font-semibold uppercase tracking-wider"
                      style={{ 
                        backgroundColor: `${cert.color}20`, 
                        color: cert.color,
                        border: `1px solid ${cert.color}40`
                      }}
                    >
                      {cert.category}
                    </span>
                    <span className="font-label-code text-[11px] text-slate-400">
                      {cert.issuer}
                    </span>
                  </div>
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                </div>

                <h4 className="font-headline font-bold text-white text-base group-hover:text-cyan-300 transition-colors">
                  {cert.name}
                </h4>

                <p className="font-body text-xs text-slate-300/80 leading-relaxed mt-2 pl-0.5">
                  {cert.details}
                </p>

                {(cert.date || cert.credentialId || cert.verifyUrl) && (
                  <div className="mt-3 pt-2.5 border-t border-white/10 flex flex-wrap items-center justify-between gap-2 font-label-code text-[11px] text-slate-400">
                    <span>
                      {cert.date}{cert.credentialId ? ` • ID: ${cert.credentialId}` : ''}
                    </span>
                    {cert.verifyUrl && (
                      <a
                        href={cert.verifyUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-cyan-300 hover:text-cyan-200 transition-colors"
                      >
                        <span>Verify</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    )}
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Soft Skills & Working Ethics Pill Box */}
          <div className="p-6 rounded-2xl bg-gradient-to-br from-white/[0.03] to-white/[0.01] border border-white/10 backdrop-blur-xl">
            <h4 className="font-headline font-bold text-sm text-slate-200 uppercase tracking-wider mb-3 flex items-center gap-2">
              <Award className="w-4 h-4 text-indigo-400" />
              Workplace Tenets &amp; Soft Skills
            </h4>
            <div className="flex flex-wrap gap-2">
              {[
                "Ketelitian Ekstrem",
                "Analisis Data Kritis",
                "Komunikasi Lintas Divisi",
                "Manajemen Waktu Ketat",
                "Pemecahan Masalah Sistemik",
                "Orientasi Kerapian & Akurasi"
              ].map((tenet, idx) => (
                <span
                  key={idx}
                  className="font-label-code text-[11px] px-3 py-1 rounded-lg bg-black/40 text-slate-300 border border-white/10"
                >
                  {tenet}
                </span>
              ))}
            </div>
          </div>

        </div>

      </div>

    </section>
  );
}
