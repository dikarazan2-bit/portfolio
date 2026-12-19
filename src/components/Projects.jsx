import React, { useState } from 'react';
import { 
  ArrowUpRight, 
  ExternalLink, 
  Check, 
  Sparkles, 
  FileCheck2, 
  X, 
  Github 
} from 'lucide-react';
import { projects } from '../data/portfolioData';
import { useLanguage } from '../context/LanguageContext';
import { soundEngine } from '../utils/audio';

export default function Projects() {
  const { t } = useLanguage();
  const [activeFilter, setActiveFilter] = useState('all');
  const [selectedProject, setSelectedProject] = useState(null);

  const filterTabs = [
    { id: 'all', label: t.projects.allCategory, count: projects.length },
    { id: 'finance', label: t.projects.financeCategory, count: projects.filter(p => p.category === 'finance').length },
    { id: 'systems', label: t.projects.webCategory, count: projects.filter(p => p.category === 'systems').length },
    { id: 'design', label: t.projects.designCategory, count: projects.filter(p => p.category === 'design').length },
  ];

  const handleFilterClick = (id) => {
    soundEngine.playClick();
    setActiveFilter(id);
  };

  const handleOpenModal = (proj) => {
    soundEngine.playChime(950, 0.2);
    setSelectedProject(proj);
  };

  const handleCloseModal = () => {
    soundEngine.playClick();
    setSelectedProject(null);
  };

  const filteredProjects = activeFilter === 'all' 
    ? projects 
    : projects.filter(p => p.category === activeFilter);

  return (
    <section id="projects" className="relative py-16 sm:py-24 z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      
      {/* SECTION HEADER */}
      <div className="mb-10 sm:mb-12">
        {/* Eyebrow tag */}
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-white/[0.04] border border-white/10 backdrop-blur-md mb-3">
          <span className="w-2 h-2 rounded-full bg-cyan-400 shadow-[0_0_8px_#06b6d4] animate-pulse"></span>
          <span className="font-label-code text-xs text-cyan-300 tracking-widest uppercase font-semibold">
            {t.projects.eyebrow}
          </span>
        </div>

        {/* Editorial Headline & Filter Row */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div>
            <h2 className="font-headline text-2xl sm:text-4xl lg:text-5xl text-white tracking-tight font-extrabold max-w-2xl leading-[1.15]">
              {t.projects.title}
            </h2>
            <p className="mt-2.5 font-body text-xs sm:text-base text-slate-300/80 max-w-2xl leading-relaxed">
              {t.projects.subtitle}
            </p>
          </div>

          {/* Interactive Filter Pills */}
          <div className="w-full lg:w-auto overflow-x-auto no-scrollbar pb-1 sm:pb-0">
            <div className="flex items-center gap-1.5 p-1.5 rounded-2xl bg-black/40 border border-white/10 backdrop-blur-xl w-max">
              {filterTabs.map((tab) => {
                const isActive = activeFilter === tab.id;
                return (
                  <button
                    key={tab.id}
                    onClick={() => handleFilterClick(tab.id)}
                    className={`px-3.5 py-1.5 rounded-xl font-label-code text-xs transition-all duration-200 flex items-center gap-2 whitespace-nowrap ${
                      isActive
                        ? 'bg-gradient-to-r from-indigo-600 to-indigo-700 text-white font-medium shadow-[0_0_15px_rgba(99,102,241,0.35)]'
                        : 'text-slate-300 hover:text-white hover:bg-white/[0.05]'
                    }`}
                  >
                    {isActive && <span className="w-1.5 h-1.5 rounded-full bg-cyan-400"></span>}
                    <span>{tab.label}</span>
                    <span className={`text-[10px] px-1.5 py-0.5 rounded-md ${
                      isActive ? 'bg-black/30 text-cyan-200' : 'bg-white/10 text-slate-400'
                    }`}>
                      {tab.count}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* PROJECTS GRID */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredProjects.map((project) => (
          <div
            key={project.id}
            className="liquid-glass rounded-2xl p-6 sm:p-7 flex flex-col justify-between group relative overflow-hidden"
          >
            {/* Top Specular Edge Glow */}
            <div className="absolute top-0 left-6 right-6 h-[2px] bg-gradient-to-r from-transparent via-cyan-400/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>

            <div>
              {/* Category & Status Header */}
              <div className="flex items-center justify-between gap-2 mb-4">
                <span className="font-label-code text-[11px] px-2.5 py-1 rounded-md bg-white/[0.05] border border-cyan-400/30 text-cyan-300 font-semibold uppercase tracking-wider">
                  {project.category}
                </span>
                <div className="flex items-center gap-2">
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => soundEngine.playClick()}
                      className="w-8 h-8 rounded-xl bg-white/[0.05] hover:bg-white/[0.15] border border-white/10 flex items-center justify-center text-slate-300 hover:text-white transition-all active:scale-95"
                      title="GitHub Repository"
                    >
                      <Github className="w-3.5 h-3.5" />
                    </a>
                  )}
                  <button
                    onClick={() => handleOpenModal(project)}
                    className="w-8 h-8 rounded-xl bg-white/[0.05] group-hover:bg-cyan-400/20 border border-white/10 flex items-center justify-center text-slate-400 group-hover:text-cyan-300 transition-all active:scale-95"
                    title="Inspect Details"
                  >
                    <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </button>
                </div>
              </div>

              {/* Title & Subtitle */}
              <h3 className="font-headline text-lg sm:text-xl font-bold text-white mb-1 group-hover:text-cyan-300 transition-colors">
                {project.title}
              </h3>
              <p className="font-label-code text-xs text-indigo-300 mb-3 font-medium">
                {project.subtitle}
              </p>

              {/* Description */}
              <p className="font-body text-xs sm:text-sm text-slate-300/80 leading-relaxed mb-5">
                {project.description}
              </p>

              {/* Key Highlights */}
              <div className="space-y-1.5 mb-5 p-3 rounded-xl bg-black/40 border border-white/5">
                {project.highlights.map((h, hIdx) => (
                  <div key={hIdx} className="flex items-center gap-2 text-xs text-slate-300">
                    <Check className="w-3.5 h-3.5 text-emerald-400 flex-shrink-0" />
                    <span className="truncate">{h}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Card Footer: Metrics & Actions */}
            <div>
              {/* Proof Point Metrics */}
              <div className="grid grid-cols-2 gap-3 py-3 border-t border-b border-white/10 mb-4">
                {project.metrics.map((metric, mIdx) => (
                  <div key={mIdx}>
                    <span className="font-headline text-base sm:text-lg font-extrabold text-white tracking-tight">
                      {metric.value}
                    </span>
                    <span className="block font-label-code text-[10px] uppercase text-slate-400 tracking-wider">
                      {metric.label}
                    </span>
                  </div>
                ))}
              </div>

              {/* Tags Cluster */}
              <div className="flex flex-wrap gap-1.5 mb-4">
                {project.tags.map((tag, tIdx) => (
                  <span
                    key={tIdx}
                    className="font-label-code text-[10px] px-2 py-0.5 rounded-md bg-white/[0.04] text-slate-400 border border-white/5"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* Action Buttons */}
              <div className="flex items-center gap-2">
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => soundEngine.playClick()}
                    className="flex-1 py-2 px-3 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] border border-white/10 text-xs font-label-code text-slate-200 hover:text-white flex items-center justify-center gap-1.5 transition-all active:scale-98"
                  >
                    <Github className="w-3.5 h-3.5 text-white" />
                    <span>Repo</span>
                  </a>
                )}
                {project.demoUrl && project.demoUrl.startsWith('http') && (
                  <a
                    href={project.demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => soundEngine.playClick()}
                    className="flex-1 py-2 px-3 rounded-xl bg-cyan-500/15 hover:bg-cyan-500/25 border border-cyan-400/30 text-xs font-label-code text-cyan-200 hover:text-white flex items-center justify-center gap-1.5 transition-all active:scale-98"
                  >
                    <ExternalLink className="w-3.5 h-3.5 text-cyan-300" />
                    <span>Live</span>
                  </a>
                )}
                <button
                  onClick={() => handleOpenModal(project)}
                  className="flex-1 py-2 px-3 rounded-xl bg-gradient-to-r from-indigo-600/80 to-indigo-700/80 hover:from-indigo-500 hover:to-indigo-600 text-xs font-label-code text-white flex items-center justify-center gap-1.5 transition-all active:scale-98 shadow-md"
                >
                  <span>Detail</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-cyan-300" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* PROJECT INSPECTION MODAL */}
      {selectedProject && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fadeIn">
          <div className="relative w-full max-w-2xl bg-[#0a0f1e] border border-white/20 rounded-3xl p-6 sm:p-8 shadow-2xl overflow-hidden max-h-[90vh] overflow-y-auto">
            {/* Top Rainbow Specular Glow Bar */}
            <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-indigo-500 via-cyan-400 to-purple-500"></div>

            {/* Modal Header */}
            <div className="flex items-start justify-between gap-4 mb-4">
              <div>
                <span className="font-label-code text-xs text-cyan-400 font-bold uppercase tracking-wider">
                  CASE SPECIFICATION // {selectedProject.category}
                </span>
                <h3 className="font-headline text-2xl sm:text-3xl font-bold text-white mt-1">
                  {selectedProject.title}
                </h3>
                <p className="font-label-code text-xs text-indigo-300">
                  {selectedProject.subtitle}
                </p>
              </div>
              <button
                onClick={handleCloseModal}
                className="p-2 rounded-xl bg-white/[0.08] hover:bg-white/[0.15] text-slate-300 hover:text-white transition-all"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="space-y-6 text-sm text-slate-300">
              <p className="leading-relaxed font-body">
                {selectedProject.description}
              </p>

              {/* Metrics Spotlight */}
              <div className="p-4 rounded-2xl bg-black/40 border border-white/10 grid grid-cols-2 gap-4">
                {selectedProject.metrics.map((m, i) => (
                  <div key={i} className="text-center sm:text-left">
                    <span className="font-headline text-2xl sm:text-3xl font-extrabold text-cyan-400">
                      {m.value}
                    </span>
                    <span className="block font-label-code text-xs text-slate-400 uppercase tracking-wider mt-0.5">
                      {m.label}
                    </span>
                  </div>
                ))}
              </div>

              {/* Core Deliverables */}
              <div>
                <h4 className="font-headline text-white font-bold text-sm sm:text-base mb-3 flex items-center gap-2">
                  <FileCheck2 className="w-4 h-4 text-emerald-400" />
                  Key Methodologies &amp; Deliverables
                </h4>
                <div className="space-y-2.5">
                  {selectedProject.highlights.map((h, i) => (
                    <div key={i} className="flex items-start gap-3 p-3 rounded-xl bg-white/[0.03] border border-white/5">
                      <div className="w-5 h-5 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center flex-shrink-0 mt-0.5 text-xs">
                        ✓
                      </div>
                      <span className="text-xs sm:text-sm text-slate-300 leading-normal">{h}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Technologies Applied */}
              <div>
                <h4 className="font-headline text-white font-bold text-xs uppercase tracking-wider mb-2 text-slate-400">
                  Applied Tech Stack
                </h4>
                <div className="flex flex-wrap gap-2">
                  {selectedProject.tags.map((tag, i) => (
                    <span key={i} className="font-label-code text-xs px-3 py-1 rounded-lg bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="mt-8 pt-5 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2.5">
                {selectedProject.githubUrl && (
                  <a
                    href={selectedProject.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => soundEngine.playClick()}
                    className="px-4 py-2 rounded-xl bg-white/[0.08] hover:bg-white/[0.15] text-xs font-label-code text-white flex items-center gap-2 transition-all"
                  >
                    <Github className="w-4 h-4 text-white" />
                    <span>GitHub Repo</span>
                    <ExternalLink className="w-3.5 h-3.5 text-slate-400" />
                  </a>
                )}
                {selectedProject.demoUrl && selectedProject.demoUrl.startsWith('http') && (
                  <a
                    href={selectedProject.demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => soundEngine.playClick()}
                    className="px-4 py-2 rounded-xl bg-cyan-500/20 hover:bg-cyan-500/30 border border-cyan-400/40 text-xs font-label-code text-cyan-200 flex items-center gap-2 transition-all"
                  >
                    <ExternalLink className="w-3.5 h-3.5 text-cyan-300" />
                    <span>Open Live Demo</span>
                  </a>
                )}
              </div>
              <button
                onClick={handleCloseModal}
                className="px-5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-xs font-label-code text-white transition-all ml-auto"
              >
                Close Specification
              </button>
            </div>
          </div>
        </div>
      )}

    </section>
  );
}
