import React from 'react';
import { X, Download, Printer, ExternalLink, CheckCircle2, GraduationCap, Briefcase, Award } from 'lucide-react';
import { personalInfo, workExperience, education, certifications, skillCategories } from '../data/portfolioData';

export default function CvModal({ isOpen, onClose }) {
  if (!isOpen) return null;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-fadeIn">
      <div className="relative w-full max-w-4xl bg-[#0f172a] border border-white/20 rounded-3xl shadow-2xl overflow-hidden max-h-[92vh] flex flex-col">
        
        {/* Top Action Bar */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-white/10 bg-black/40">
          <div className="flex items-center gap-2">
            <span className="font-label-code text-xs text-cyan-400 font-bold tracking-wider uppercase">
              DOCUMENT // CURRICULUM VITAE
            </span>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={handlePrint}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/[0.08] hover:bg-white/[0.15] text-xs font-label-code text-slate-200 transition-all"
            >
              <Printer className="w-3.5 h-3.5 text-cyan-400" />
              <span>Print / Save PDF</span>
            </button>
            <button
              onClick={onClose}
              className="p-1.5 rounded-xl bg-white/[0.08] hover:bg-white/[0.15] text-slate-300 hover:text-white transition-all"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Printable & Scrollable CV Document Body */}
        <div className="flex-1 overflow-y-auto p-6 sm:p-10 space-y-8 bg-[#0b1120] text-slate-200">
          
          {/* Header CV */}
          <div className="border-b border-white/10 pb-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
            <div>
              <h1 className="font-headline text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
                {personalInfo.name}
              </h1>
              <p className="font-body text-sm sm:text-base text-cyan-400 font-semibold mt-1">
                {personalInfo.title}
              </p>
              <div className="flex flex-wrap items-center gap-3 font-label-code text-xs text-slate-400 mt-2">
                <span>{personalInfo.phone}</span>
                <span>•</span>
                <span>{personalInfo.email}</span>
                <span>•</span>
                <span>{personalInfo.location}</span>
              </div>
            </div>
            <div className="w-24 h-24 rounded-2xl overflow-hidden border-2 border-cyan-400/40 shadow-xl flex-shrink-0">
              <img src="/profile.jpg" alt="Profile" className="w-full h-full object-cover object-top" />
            </div>
          </div>

          {/* Profil Singkat */}
          <div>
            <h3 className="font-label-code text-xs font-bold text-cyan-400 uppercase tracking-wider mb-2">
              PROFIL RINGKAS
            </h3>
            <p className="font-body text-xs sm:text-sm text-slate-300 leading-relaxed">
              Lulusan D3 Sistem Informasi Akuntansi Universitas Telkom yang memiliki minat berkarier di bidang akuntansi dan keuangan serta perancangan sistem informasi modern. Berpengalaman sebagai intern di bagian Account Receivable dengan menangani administrasi keuangan, verifikasi dokumen transaksi, dan pengelolaan data piutang. Terbiasa menggunakan Microsoft Excel, SAP, Accurate, dan Zahir, serta memiliki pengalaman praktis sebagai Asisten Praktikum UI/UX Design dan Web Programming.
            </p>
          </div>

          {/* Pendidikan */}
          <div>
            <h3 className="font-label-code text-xs font-bold text-cyan-400 uppercase tracking-wider mb-3 flex items-center gap-2">
              <GraduationCap className="w-4 h-4 text-cyan-400" />
              PENDIDIKAN
            </h3>
            <div className="p-4 rounded-xl bg-white/[0.03] border border-white/10 flex justify-between items-start gap-4">
              <div>
                <h4 className="font-headline font-bold text-white text-sm sm:text-base">
                  {education.degree}
                </h4>
                <p className="text-xs text-indigo-300">{education.institution} • GPA {education.gpa}</p>
              </div>
              <span className="font-label-code text-xs text-slate-400 whitespace-nowrap">
                {education.period}
              </span>
            </div>
          </div>

          {/* Pengalaman Kerja */}
          <div>
            <h3 className="font-label-code text-xs font-bold text-cyan-400 uppercase tracking-wider mb-3 flex items-center gap-2">
              <Briefcase className="w-4 h-4 text-cyan-400" />
              PENGALAMAN KERJA &amp; ASISTENSI
            </h3>
            <div className="space-y-3">
              {workExperience.map((w, idx) => (
                <div key={idx} className="p-4 rounded-xl bg-white/[0.03] border border-white/10">
                  <div className="flex justify-between items-start mb-1">
                    <div>
                      <h4 className="font-headline font-semibold text-white text-sm">
                        {w.role}
                      </h4>
                      <p className="text-xs text-cyan-300 font-medium">{w.company}</p>
                    </div>
                    <span className="font-label-code text-[11px] text-slate-400">
                      {w.period}
                    </span>
                  </div>
                  <ul className="list-disc list-inside space-y-1 text-xs text-slate-300 mt-2">
                    {w.bullets.map((b, bI) => (
                      <li key={bI}>{b}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Hard & Soft Skill */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <h3 className="font-label-code text-xs font-bold text-cyan-400 uppercase tracking-wider mb-2">
                HARD SKILL
              </h3>
              <div className="flex flex-wrap gap-1.5">
                {[
                  "SAP AC010 / SAP01",
                  "Microsoft Excel",
                  "Accurate Accounting",
                  "Accounts Receivable (AR)",
                  "Financial Accounting",
                  "Data Verification",
                  "React / TypeScript",
                  "PHP / Laravel / MySQL",
                  "UI/UX Design (Figma)",
                  "Google IT Support"
                ].map((s, idx) => (
                  <span key={idx} className="font-label-code text-[11px] px-2.5 py-1 rounded bg-black/40 text-slate-300 border border-white/10">
                    {s}
                  </span>
                ))}
              </div>
            </div>
            <div>
              <h3 className="font-label-code text-xs font-bold text-purple-400 uppercase tracking-wider mb-2">
                SERTIFIKASI RESMI
              </h3>
              <div className="space-y-1.5 font-label-code text-xs text-slate-300">
                {certifications.map((c, idx) => (
                  <div key={idx} className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-purple-400"></span>
                    <span>{c.name}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

        </div>

        {/* Modal Footer */}
        <div className="p-4 border-t border-white/10 bg-black/40 flex justify-end gap-3">
          <button
            onClick={onClose}
            className="px-5 py-2 rounded-xl bg-white/[0.08] hover:bg-white/[0.12] text-xs font-label-code text-white transition-all"
          >
            Tutup
          </button>
        </div>

      </div>
    </div>
  );
}
