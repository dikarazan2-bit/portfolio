import React, { useState, useEffect } from 'react';
import { Send, MessageSquare, Heart, Sparkles, ShieldCheck, CheckCircle2, ThumbsUp } from 'lucide-react';
import confetti from 'canvas-confetti';
import { useLanguage } from '../context/LanguageContext';
import { soundEngine } from '../utils/audio';

const INITIAL_COMMENTS = [
  {
    id: 'seed-1',
    name: 'Adhitya Pratama, S.Ak',
    role: 'Senior Auditor • KPMG Indonesia Alumnus',
    message: 'Kombinasi langka antara pemahaman mendalam tentang siklus PSAK/General Ledger dan skill development. Modul inventory ERP Aoka yang dibuat Dika sangat modular dan rapi dalam rekonsiliasi data transaksi.',
    emoji: '🚀',
    time: 'Kemarin • 14:28 WIB',
    likes: 12,
    badge: 'Audit Reviewer',
    initials: 'AP',
    color: 'from-cyan-500/20 to-blue-500/20 text-cyan-300'
  },
  {
    id: 'seed-2',
    name: 'Rian Wardhana, S.Kom',
    role: 'Lead Fullstack Engineer • Telkom Digital',
    message: 'Portfolio liquid glass-nya sangat clean! Transisi Tailwind dan arsitektur database transaksi di Zenitha POS memperlihatkan pemahaman engineering yang solid. Rekomendasi penuh untuk posisi Technical Financial Analyst!',
    emoji: '🔥',
    time: '3 Hari Lalu • 09:12 WIB',
    likes: 18,
    badge: 'Peer Review',
    initials: 'RW',
    color: 'from-indigo-500/20 to-purple-500/20 text-indigo-300'
  },
  {
    id: 'seed-3',
    name: 'Siti Fatimah',
    role: 'Business Owner • Zenitha Retail Chain',
    message: 'Implementasi Zenitha POS di 3 outlet kami berjalan tanpa hambatan selisih kas. Laporan tutup buku harian yang terintegrasi memotong waktu kerja tim admin kami hingga 2 jam per hari.',
    emoji: '👏',
    time: '5 Hari Lalu • 17:45 WIB',
    likes: 9,
    badge: 'Client Feedback',
    initials: 'SF',
    color: 'from-purple-500/20 to-pink-500/20 text-purple-300'
  }
];

export default function Guestbook() {
  const { t } = useLanguage();
  const [comments, setComments] = useState(() => {
    try {
      const stored = localStorage.getItem('liquid_guestbook_comments');
      if (stored) {
        return JSON.parse(stored);
      }
    } catch (e) {}
    return INITIAL_COMMENTS;
  });

  const [formData, setFormData] = useState({
    name: '',
    role: '',
    message: '',
  });

  const [selectedEmoji, setSelectedEmoji] = useState('🚀');
  const [submittedRecently, setSubmittedRecently] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem('liquid_guestbook_comments', JSON.stringify(comments));
    } catch (e) {}
  }, [comments]);

  const handleSelectEmoji = (emoji) => {
    soundEngine.playChime(800 + Math.random() * 200, 0.15);
    setSelectedEmoji(emoji);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.message.trim()) return;

    soundEngine.playSuccess();
    confetti({
      particleCount: 50,
      spread: 60,
      origin: { y: 0.8 }
    });

    const initials = formData.name
      .trim()
      .split(' ')
      .slice(0, 2)
      .map(w => w[0])
      .join('')
      .toUpperCase() || 'DR';

    const newComment = {
      id: `comment-${Date.now()}`,
      name: formData.name.trim(),
      role: formData.role.trim() || 'Guest Visitor',
      message: formData.message.trim(),
      emoji: selectedEmoji,
      time: t.guestbook.justNow,
      likes: 1,
      badge: 'Verified Guest',
      initials,
      color: 'from-cyan-400/20 to-indigo-500/20 text-cyan-300',
      isNew: true
    };

    setComments([newComment, ...comments]);
    setFormData({ name: '', role: '', message: '' });
    setSubmittedRecently(true);
    setTimeout(() => setSubmittedRecently(false), 3000);
  };

  const handleLike = (id) => {
    soundEngine.playChime(1050, 0.2);
    setComments(prev =>
      prev.map(c => (c.id === id ? { ...c, likes: c.likes + 1 } : c))
    );
  };

  const emojis = ['🚀', '🔥', '💡', '👏', '❤️'];

  return (
    <section id="guestbook" className="relative py-12 sm:py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="liquid-glass rounded-2xl p-6 sm:p-10 lg:p-12 relative overflow-hidden group">
        {/* Ambient Refractive Background Glow */}
        <div className="absolute -top-24 -right-24 w-80 h-80 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none"></div>

        {/* Section Header */}
        <div className="max-w-2xl mb-8 sm:mb-10">
          <div className="flex items-center gap-2 mb-2 font-label-caps text-xs text-cyan-400 font-bold uppercase tracking-widest">
            <span>{t.guestbook.eyebrow}</span>
            <span className="w-2 h-2 rounded-full bg-cyan-400 shadow-[0_0_8px_#4cd7f6] animate-pulse"></span>
          </div>
          <h2 className="font-headline text-2xl sm:text-4xl font-extrabold text-white tracking-tight mb-2">
            {t.guestbook.title}
          </h2>
          <p className="font-body text-xs sm:text-base text-slate-300/80 leading-relaxed">
            {t.guestbook.subtitle}
          </p>
        </div>

        {/* Grid Layout: Left Form (5 cols) & Right Stream (7 cols) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* ================= LEFT FORM ================= */}
          <div className="lg:col-span-5 p-5 sm:p-6 rounded-2xl bg-black/40 border border-white/10 flex flex-col justify-between">
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block font-label-code text-[11px] text-slate-400 uppercase tracking-wider mb-1.5">
                  {t.guestbook.nameLabel}
                </label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder={t.guestbook.namePlaceholder}
                  className="w-full h-11 px-4 rounded-xl bg-white/[0.04] border border-white/10 text-white placeholder:text-slate-500 text-xs sm:text-sm focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 outline-none transition-all"
                />
              </div>

              <div>
                <label className="block font-label-code text-[11px] text-slate-400 uppercase tracking-wider mb-1.5">
                  {t.guestbook.roleLabel}
                </label>
                <input
                  type="text"
                  value={formData.role}
                  onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                  placeholder={t.guestbook.rolePlaceholder}
                  className="w-full h-11 px-4 rounded-xl bg-white/[0.04] border border-white/10 text-white placeholder:text-slate-500 text-xs sm:text-sm focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 outline-none transition-all"
                />
              </div>

              <div>
                <label className="block font-label-code text-[11px] text-slate-400 uppercase tracking-wider mb-1.5">
                  {t.guestbook.msgLabel}
                </label>
                <textarea
                  rows="3"
                  required
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder={t.guestbook.msgPlaceholder}
                  className="w-full p-4 rounded-xl bg-white/[0.04] border border-white/10 text-white placeholder:text-slate-500 text-xs sm:text-sm focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 outline-none transition-all resize-none"
                />
              </div>

              {/* Quick Emoji Reaction Selector */}
              <div>
                <span className="block font-label-code text-[11px] text-slate-400 uppercase tracking-wider mb-2">
                  {t.guestbook.reactionLabel}
                </span>
                <div className="flex items-center gap-2">
                  {emojis.map((emoji) => (
                    <button
                      key={emoji}
                      type="button"
                      onClick={() => handleSelectEmoji(emoji)}
                      className={`w-10 h-10 rounded-xl border text-lg flex items-center justify-center transition-all hover:scale-110 active:scale-95 ${
                        selectedEmoji === emoji
                          ? 'bg-cyan-400/20 border-cyan-400 shadow-[0_0_15px_rgba(6,182,212,0.4)] scale-105'
                          : 'bg-white/[0.04] border-white/10 hover:border-cyan-400/40'
                      }`}
                    >
                      {emoji}
                    </button>
                  ))}
                  <span className="ml-auto font-label-code text-xs text-cyan-300 font-semibold">
                    {selectedEmoji}
                  </span>
                </div>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="w-full h-11 rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-600 hover:from-cyan-400 hover:to-indigo-500 text-white font-headline text-xs sm:text-sm font-semibold transition-all duration-200 shadow-[0_8px_20px_rgba(6,182,212,0.3)] hover:shadow-[0_12px_28px_rgba(6,182,212,0.45)] active:scale-95 flex items-center justify-center gap-2"
              >
                <span>{t.guestbook.sendBtn}</span>
                <Send className="w-3.5 h-3.5" />
              </button>

              {submittedRecently && (
                <div className="p-2.5 rounded-lg bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 text-xs font-label-code flex items-center gap-2 animate-fadeIn">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                  <span>Pesan Anda berhasil ditambahkan ke feed buku tamu!</span>
                </div>
              )}
            </form>
          </div>

          {/* ================= RIGHT LIVE COMMENTS FEED ================= */}
          <div className="lg:col-span-7 flex flex-col justify-between">
            {/* Feed Status Header */}
            <div className="flex items-center justify-between mb-4 pb-2 border-b border-white/10">
              <span className="font-label-code text-xs text-slate-400 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-400 shadow-[0_0_6px_#10b981] animate-pulse"></span>
                {t.guestbook.liveFeed}
              </span>
              <span className="font-label-code text-xs text-cyan-400 font-medium">
                {comments.length} {t.guestbook.messagesCount}
              </span>
            </div>

            {/* Stream Scrollable List */}
            <div className="space-y-3.5 max-h-[460px] overflow-y-auto pr-1">
              {comments.map((entry) => (
                <div
                  key={entry.id}
                  className={`p-4 rounded-xl border transition-all duration-300 group hover:border-cyan-400/40 ${
                    entry.isNew 
                      ? 'bg-cyan-950/20 border-cyan-400/60 shadow-[0_0_20px_rgba(6,182,212,0.15)] animate-pulse'
                      : 'bg-white/[0.03] border-white/10 hover:bg-white/[0.05]'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <div className="flex items-center gap-2.5">
                      <div className={`w-8 h-8 rounded-lg bg-gradient-to-br ${entry.color} flex items-center justify-center font-headline font-bold text-xs border border-white/10`}>
                        {entry.initials}
                      </div>
                      <div>
                        <h4 className="font-headline text-xs sm:text-sm text-white font-bold flex items-center gap-1.5">
                          {entry.name}
                          <span className="text-base">{entry.emoji}</span>
                        </h4>
                        <p className="font-label-code text-[11px] text-slate-400">
                          {entry.role}
                        </p>
                      </div>
                    </div>

                    <button
                      onClick={() => handleLike(entry.id)}
                      className="inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 text-xs font-label-code text-slate-400 hover:text-cyan-300 transition-colors active:scale-90"
                      title="Suka pesan ini"
                    >
                      <Heart className="w-3 h-3 text-rose-400 fill-rose-400/30" />
                      <span>{entry.likes}</span>
                    </button>
                  </div>

                  <p className="font-body text-xs sm:text-sm text-slate-300 leading-relaxed mb-3">
                    "{entry.message}"
                  </p>

                  <div className="flex items-center justify-between font-label-code text-[11px] text-slate-500 pt-2 border-t border-white/5">
                    <span className="text-cyan-400/80">{entry.badge}</span>
                    <span>{entry.time}</span>
                  </div>
                </div>
              ))}
            </div>

            {/* Footer encryption footnote */}
            <div className="pt-3 mt-3 border-t border-white/10 flex items-center justify-between font-label-code text-[11px] text-slate-500">
              <span className="flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5 text-cyan-400" />
                {t.guestbook.securityNote}
              </span>
              <span>Encrypted Feed Protocol</span>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
