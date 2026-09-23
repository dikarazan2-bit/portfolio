import React, { useState } from 'react';
import { 
  Mail, 
  Phone, 
  MessageSquare, 
  Copy, 
  Check, 
  Send, 
  Briefcase, 
  Sparkles, 
  ArrowUpRight, 
  Github,
  Code
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { personalInfo } from '../data/portfolioData';

export default function Contact({ onDownloadCv }) {
  const [copiedType, setCopiedType] = useState(null);
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    roleOrProject: 'Full-time Opportunity',
    message: ''
  });

  const handleCopy = (text, type) => {
    navigator.clipboard.writeText(text);
    setCopiedType(type);
    setTimeout(() => setCopiedType(null), 2000);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    confetti({
      particleCount: 100,
      spread: 80,
      origin: { y: 0.6 }
    });
    setFormSubmitted(true);
    const subject = encodeURIComponent(`[Portfolio Inquiry] ${formData.roleOrProject} - ${formData.name}`);
    const body = encodeURIComponent(`Halo Dika,\n\nNama: ${formData.name}\nEmail: ${formData.email}\nKebutuhan: ${formData.roleOrProject}\n\nPesan:\n${formData.message}`);
    window.open(`mailto:${personalInfo.email}?subject=${subject}&body=${body}`, '_blank');
  };

  return (
    <section id="contact" className="relative py-24 sm:py-36 z-10 max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 overflow-hidden">
      
      {/* Gigantic Outlined Watermark Background Text (from Stitch Screen 06) */}
      <div className="absolute left-1/2 top-4 -translate-x-1/2 pointer-events-none select-none w-full text-center whitespace-nowrap z-0 overflow-hidden opacity-5">
        <span className="font-headline text-[80px] sm:text-[150px] lg:text-[210px] font-black tracking-tighter leading-none block text-white">
          LET'S WORK
        </span>
      </div>

      <div className="relative z-10">
        
        {/* TOP AREA: Editorial Emotional Headline */}
        <div className="text-center max-w-3xl mx-auto mb-14 sm:mb-20">
          <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white/[0.04] border border-white/10 backdrop-blur-md mb-5 sm:mb-6">
            <span className="w-2 h-2 rounded-full bg-[#06b6d4] shadow-[0_0_8px_#06b6d4]"></span>
            <span className="font-label-code text-xs text-slate-300 uppercase tracking-widest font-semibold">
              COLLABORATION // 05
            </span>
          </div>

          <h2 className="font-headline text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-tight">
            Ready to build something that{' '}
            <span className="bg-gradient-to-r from-indigo-400 via-cyan-400 to-purple-400 bg-clip-text text-transparent italic">
              actually works?
            </span>
          </h2>

          <p className="mt-5 sm:mt-6 font-body text-sm sm:text-lg text-slate-300/80 leading-relaxed max-w-2xl mx-auto">
            Apakah Anda membutuhkan tenaga profesional di bidang akuntansi &amp; ERP, manajemen inventori yang rapi, atau perancangan antarmuka web yang disukai pengguna — saya siap berkontribusi.
          </p>
        </div>

        {/* MIDDLE AREA: Engagement Cards Grid (Full-time, WhatsApp, and GitHub) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 mb-14 sm:mb-16 max-w-6xl mx-auto">
          
          {/* Card 1: For Full-time Roles */}
          <div className="group relative rounded-3xl bg-white/[0.04] hover:bg-white/[0.07] border border-white/10 hover:border-indigo-400/50 backdrop-blur-2xl p-6 sm:p-8 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 shadow-[0_20px_50px_rgba(0,0,0,0.4)]">
            <div className="absolute top-0 left-8 right-8 h-[2px] bg-gradient-to-r from-transparent via-indigo-500 to-transparent shadow-[0_0_12px_#6366f1] rounded-full"></div>

            <div>
              <div className="flex items-center justify-between gap-3 mb-5">
                <span className="font-label-code text-xs text-indigo-400 tracking-widest uppercase font-bold">
                  PERMANENT TENURE
                </span>
                <div className="px-2.5 py-0.5 rounded-full flex items-center gap-1.5 border border-emerald-500/30 bg-emerald-950/30">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 shadow-[0_0_6px_#34d399] animate-pulse"></span>
                  <span className="font-label-code text-[10px] text-emerald-300 font-medium">Open</span>
                </div>
              </div>

              <div className="w-11 h-11 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center mb-4 text-indigo-300">
                <Briefcase className="w-5 h-5" />
              </div>

              <h3 className="font-headline text-xl font-bold text-white mb-2 group-hover:text-primary transition-colors">
                Rekrut Tim Anda
              </h3>

              <p className="font-body text-xs text-slate-300/80 leading-relaxed mb-6">
                Terbuka untuk posisi purna waktu di bidang Keuangan, ERP (SAP/Accurate), Inventory Control, maupun UI/UX &amp; Web Development.
              </p>
            </div>

            <div className="space-y-2.5 pt-4 border-t border-white/10">
              <a
                href={`mailto:${personalInfo.email}?subject=Tawaran%20Kerjasama%20Karir%20-%20Dika%20Razan`}
                className="w-full py-2.5 px-3 rounded-xl bg-gradient-to-r from-indigo-600 to-indigo-700 hover:from-indigo-500 hover:to-indigo-600 text-white font-medium text-xs flex items-center justify-center gap-2 transition-all shadow-lg shadow-indigo-600/30"
              >
                <Mail className="w-3.5 h-3.5" />
                <span>Kirim Email Penawaran</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>

              <button
                onClick={() => handleCopy(personalInfo.email, 'email')}
                className="w-full py-2 px-3 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 text-xs font-label-code text-slate-300 hover:text-white flex items-center justify-center gap-1.5 transition-all"
              >
                {copiedType === 'email' ? (
                  <>
                    <Check className="w-3 h-3 text-emerald-400" />
                    <span className="text-emerald-300">Email Tersalin!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3 h-3 text-slate-400" />
                    <span>Salin Email</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Card 2: WhatsApp & Direct Chat */}
          <div className="group relative rounded-3xl bg-white/[0.04] hover:bg-white/[0.07] border border-white/10 hover:border-cyan-400/50 backdrop-blur-2xl p-6 sm:p-8 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 shadow-[0_20px_50px_rgba(0,0,0,0.4)]">
            <div className="absolute top-0 left-8 right-8 h-[2px] bg-gradient-to-r from-transparent via-cyan-400 to-transparent shadow-[0_0_12px_#06b6d4] rounded-full"></div>

            <div>
              <div className="flex items-center justify-between gap-3 mb-5">
                <span className="font-label-code text-xs text-cyan-400 tracking-widest uppercase font-bold">
                  DIRECT CHAT
                </span>
                <div className="px-2.5 py-0.5 rounded-full flex items-center gap-1.5 border border-cyan-500/30 bg-cyan-950/30">
                  <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 shadow-[0_0_6px_#06b6d4] animate-pulse"></span>
                  <span className="font-label-code text-[10px] text-cyan-300 font-medium">Fast</span>
                </div>
              </div>

              <div className="w-11 h-11 rounded-2xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center mb-4 text-cyan-300">
                <Phone className="w-5 h-5" />
              </div>

              <h3 className="font-headline text-xl font-bold text-white mb-2 group-hover:text-cyan-300 transition-colors">
                WhatsApp Langsung
              </h3>

              <p className="font-body text-xs text-slate-300/80 leading-relaxed mb-6">
                Diskusi cepat mengenai proyek sistem informasi, konsultasi perancangan UI/UX, atau pertanyaan kualifikasi via WhatsApp.
              </p>
            </div>

            <div className="space-y-2.5 pt-4 border-t border-white/10">
              <a
                href={personalInfo.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-2.5 px-3 rounded-xl bg-gradient-to-r from-emerald-600 to-emerald-700 hover:from-emerald-500 hover:to-emerald-600 text-white font-medium text-xs flex items-center justify-center gap-2 transition-all shadow-lg shadow-emerald-600/30"
              >
                <MessageSquare className="w-3.5 h-3.5" />
                <span>Chat di WhatsApp</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>

              <button
                onClick={() => handleCopy(personalInfo.phone, 'phone')}
                className="w-full py-2 px-3 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 text-xs font-label-code text-slate-300 hover:text-white flex items-center justify-center gap-1.5 transition-all"
              >
                {copiedType === 'phone' ? (
                  <>
                    <Check className="w-3 h-3 text-emerald-400" />
                    <span className="text-emerald-300">No. HP Tersalin!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3 h-3 text-slate-400" />
                    <span>Salin No. HP</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Card 3: GitHub & Code Repositories */}
          <div className="group relative rounded-3xl bg-white/[0.04] hover:bg-white/[0.07] border border-white/10 hover:border-purple-400/50 backdrop-blur-2xl p-6 sm:p-8 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 shadow-[0_20px_50px_rgba(0,0,0,0.4)]">
            <div className="absolute top-0 left-8 right-8 h-[2px] bg-gradient-to-r from-transparent via-purple-400 to-transparent shadow-[0_0_12px_#a855f7] rounded-full"></div>

            <div>
              <div className="flex items-center justify-between gap-3 mb-5">
                <span className="font-label-code text-xs text-purple-400 tracking-widest uppercase font-bold">
                  OPEN SOURCE &amp; CODE
                </span>
                <div className="px-2.5 py-0.5 rounded-full flex items-center gap-1.5 border border-purple-500/30 bg-purple-950/30">
                  <span className="w-1.5 h-1.5 rounded-full bg-purple-400 shadow-[0_0_6px_#a855f7]"></span>
                  <span className="font-label-code text-[10px] text-purple-300 font-medium">Active Repos</span>
                </div>
              </div>

              <div className="w-11 h-11 rounded-2xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center mb-4 text-purple-300">
                <Github className="w-5 h-5 text-white" />
              </div>

              <h3 className="font-headline text-xl font-bold text-white mb-2 group-hover:text-purple-300 transition-colors">
                GitHub Repositories
              </h3>

              <p className="font-body text-xs text-slate-300/80 leading-relaxed mb-6">
                Eksplorasi kode sumber, template akuntansi, modul praktikum web, serta arsitektur antarmuka digital di profil GitHub saya.
              </p>
            </div>

            <div className="space-y-2.5 pt-4 border-t border-white/10">
              <a
                href={personalInfo.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-2.5 px-3 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white font-medium text-xs flex items-center justify-center gap-2 transition-all shadow-lg shadow-purple-600/30"
              >
                <Github className="w-3.5 h-3.5" />
                <span>Buka Profil GitHub</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>

              <button
                onClick={() => handleCopy(personalInfo.githubUrl, 'github')}
                className="w-full py-2 px-3 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 text-xs font-label-code text-slate-300 hover:text-white flex items-center justify-center gap-1.5 transition-all"
              >
                {copiedType === 'github' ? (
                  <>
                    <Check className="w-3 h-3 text-emerald-400" />
                    <span className="text-emerald-300">Link GitHub Tersalin!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3 h-3 text-slate-400" />
                    <span>Salin Link GitHub</span>
                  </>
                )}
              </button>
            </div>
          </div>

        </div>

        {/* BOTTOM: Quick Message Form */}
        <div className="max-w-3xl mx-auto p-6 sm:p-10 rounded-3xl bg-white/[0.03] border border-white/10 backdrop-blur-2xl shadow-2xl">
          <div className="mb-6">
            <h3 className="font-headline text-xl sm:text-2xl font-bold text-white flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-cyan-400" />
              Kirim Pesan Cepat
            </h3>
            <p className="font-body text-xs sm:text-sm text-slate-400 mt-1">
              Formulir ini akan otomatis menyiapkan draft email langsung ke kotak masuk saya.
            </p>
          </div>

          {formSubmitted ? (
            <div className="p-6 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-center animate-fadeIn">
              <div className="w-12 h-12 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto mb-3">
                <Check className="w-6 h-6" />
              </div>
              <h4 className="font-headline font-bold text-white text-lg">Pesan Berhasil Disiapkan!</h4>
              <p className="font-body text-xs sm:text-sm text-slate-300 mt-1">
                Klien email Anda telah terbuka dengan draft pesan. Terima kasih sudah menghubungi!
              </p>
              <button
                onClick={() => setFormSubmitted(false)}
                className="mt-4 px-4 py-2 rounded-xl bg-white/10 text-xs font-label-code text-white hover:bg-white/20 transition-all"
              >
                Kirim Pesan Lain
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-label-code text-xs text-slate-300 mb-1.5">
                    Nama Lengkap *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Nama Anda atau Perusahaan"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-black/40 border border-white/10 text-white placeholder-slate-500 text-xs sm:text-sm focus:outline-none focus:border-cyan-400 transition-colors"
                  />
                </div>
                <div>
                  <label className="block font-label-code text-xs text-slate-300 mb-1.5">
                    Alamat Email *
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="contoh@perusahaan.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-black/40 border border-white/10 text-white placeholder-slate-500 text-xs sm:text-sm focus:outline-none focus:border-cyan-400 transition-colors"
                  />
                </div>
              </div>

              <div>
                <label className="block font-label-code text-xs text-slate-300 mb-1.5">
                  Topik Kebutuhan
                </label>
                <select
                  value={formData.roleOrProject}
                  onChange={(e) => setFormData({ ...formData, roleOrProject: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl bg-[#090e1c] border border-white/10 text-white text-xs sm:text-sm focus:outline-none focus:border-cyan-400 transition-colors"
                >
                  <option value="Full-time Opportunity">Tawaran Kerja Purna Waktu (Full-time)</option>
                  <option value="Accounting & ERP Project">Proyek Akuntansi, SAP / Audit Data</option>
                  <option value="UI/UX & Web Development">Pembuatan Desain UI/UX &amp; Web</option>
                  <option value="GitHub Code Collaboration">Kolaborasi Kode &amp; Proyek Open-Source</option>
                  <option value="General Consultation">Konsultasi / Lainnya</option>
                </select>
              </div>

              <div>
                <label className="block font-label-code text-xs text-slate-300 mb-1.5">
                  Pesan Anda *
                </label>
                <textarea
                  rows={4}
                  required
                  placeholder="Ceritakan gambaran singkat kebutuhan atau posisi yang sedang dicari..."
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl bg-black/40 border border-white/10 text-white placeholder-slate-500 text-xs sm:text-sm focus:outline-none focus:border-cyan-400 transition-colors"
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full py-3.5 px-6 rounded-xl bg-gradient-to-r from-indigo-600 via-indigo-700 to-cyan-600 hover:opacity-95 text-white font-medium text-xs sm:text-sm flex items-center justify-center gap-2 shadow-lg shadow-indigo-600/30 transition-all active:scale-98"
              >
                <Send className="w-4 h-4" />
                <span>Kirim Pesan Sekarang</span>
              </button>
            </form>
          )}
        </div>

      </div>

    </section>
  );
}
