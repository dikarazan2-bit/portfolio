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

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState('all');
  const [selectedProject, setSelectedProject] = useState(null);

  const filterTabs = [
    { id: 'all', label: 'All Projects', count: projects.length },
    { id: 'finance', label: 'Finance & ERP', count: projects.filter(p => p.category === 'finance').length },
    { id: 'systems', label: 'Web & Systems', count: projects.filter(p => p.category === 'systems').length },
    { id: 'design', label: 'UI/UX & Design', count: projects.filter(p => p.category === 'design').length },
  ];

  const filteredProjects = activeFilter === 'all' 
    ? projects 
    : projects.filter(p => p.category === activeFilter);

  return (
    <section id="projects" className="relative py-20 sm:py-32 z-10 max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
      
      {/* SECTION HEADER */}
      <div className="mb-10 sm:mb-14">
        {/* Eyebrow tag */}
        <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-xl bg-white/[0.04] border border-white/10 backdrop-blur-md mb-4 sm:mb-5">
          <span className="w-2 h-2 rounded-full bg-[#06b6d4] shadow-[0_0_8px_#06b6d4] animate-pulse"></span>
          <span className="font-label-code text-xs text-secondary tracking-widest uppercase font-semibold">
            SELECTED WORK // 03
          </span>
        </div>

        {/* Editorial Headline & Filter Row */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 sm:gap-8">
          <div>
            <h2 className="font-headline text-3xl sm:text-5xl lg:text-6xl text-white tracking-tight font-bold max-w-2xl leading-[1.1]">
              Projects that solve{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-secondary via-primary to-purple-400">
                real problems
              </span>
            </h2>
            <p className="mt-3 sm:mt-4 font-body text-sm sm:text-lg text-slate-300/80 max-w-2xl leading-relaxed">
              Integrasi rekonsiliasi piutang korporat, manajemen inventori tanpa deviasi, modul praktikum perguruan tinggi, hingga implementasi antarmuka digital modern.
            </p>
          </div>

          {/* Interactive Filter Pills (Horizontally scrollable on mobile) */}
          <div className="w-full lg:w-auto overflow-x-auto no-scrollbar pb-2 sm:pb-0">
            <div className="flex items-center gap-2 p-1.5 rounded-2xl bg-white/[0.03] border border-white/10 backdrop-blur-xl w-max">
              {filterTabs.map((tab) => {
                const isActive = activeFilter === tab.id;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveFilter(tab.id)}
                    className={`px-3.5 sm:px-4 py-2 rounded-xl font-label-code text-xs transition-all duration-200 flex items-center gap-2 whitespace-nowrap ${
                      isActive
                        ? 'bg-gradient-to-r from-indigo-600 to-indigo-700 text-white font-medium shadow-[0_0_15px_rgba(99,102,241,0.35)]'
                        : 'text-slate-300 hover:text-white hover:bg-white/[0.05]'
                    }`}
                  >
                    {isActive && <span className="w-1.5 h-1.5 rounded-full bg-cyan-400"></span>}
                    <span>{tab.label}</span>
                    <span className={`text-[10px] px-1.5 py-0.2 rounded-md ${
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
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
        {filteredProjects.map((project) => (
          <div
            key={project.id}
            className="group relative rounded-3xl bg-white/[0.04] hover:bg-white/[0.07] border border-white/10 hover:border-cyan-400/40 backdrop-blur-xl p-6 sm:p-7 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1.5 shadow-[0_10px_35px_rgba(0,0,0,0.35)] hover:shadow-[0_20px_50px_rgba(6,182,212,0.15)]"
          >
            {/* Top Specular Edge */}
            <div className="absolute top-0 left-8 right-8 h-[2px] bg-gradient-to-r from-transparent via-cyan-400/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity rounded-full"></div>

            <div>
              {/* Category & Status Header */}
              <div className="flex items-center justify-between gap-2 mb-4">
                <span className="font-label-code text-[11px] px-2.5 py-1 rounded-md bg-white/[0.05] border border-white/10 text-cyan-300 font-semibold uppercase tracking-wider">
                  {project.category}
                </span>
                <div className="flex items-center gap-2">
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-8 h-8 rounded-full bg-white/[0.05] hover:bg-white/[0.15] border border-white/10 flex items-center justify-center text-slate-300 hover:text-white transition-all"
                      title="GitHub Repository"
                    >
                      <Github className="w-3.5 h-3.5" />
                    </a>
                  )}
                  <button
                    onClick={() => setSelectedProject(project)}
                    className="w-8 h-8 rounded-full bg-white/[0.05] group-hover:bg-cyan-400/20 border border-white/10 flex items-center justify-center text-slate-400 group-hover:text-cyan-300 transition-all"
                    title="Inspect Details"
                  >
                    <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </button>
                </div>
              </div>

              {/* Title & Subtitle */}
              <h3 className="font-headline text-xl sm:text-2xl font-bold text-white mb-1 group-hover:text-cyan-300 transition-colors">
                {project.title}
              </h3>
              <p className="font-label-code text-xs text-indigo-300/90 mb-4 font-medium">
                {project.subtitle}
              </p>

              {/* Description */}
              <p className="font-body text-xs sm:text-sm text-slate-300/80 leading-relaxed mb-6">
                {project.description}
              </p>

              {/* Key Highlights */}
              <div className="space-y-2 mb-6 p-3.5 rounded-xl bg-black/30 border border-white/5">
                {project.highlights.map((h, hIdx) => (
                  <div key={hIdx} className="flex items-center gap-2 text-xs text-slate-300">
                    <Check className="w-3.5 h-3.5 text-emerald-400 flex-shrink-0" />
                    <span>{h}</span>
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
                    <span className="font-headline text-lg sm:text-xl font-extrabold text-white tracking-tight">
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
                    className="font-label-code text-[10px] px-2.5 py-0.5 rounded-md bg-white/[0.04] text-slate-400 border border-white/5"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* Actions Button Cluster (GitHub + Inspect) */}
              <div className="flex items-center gap-2">
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 py-2.5 px-3 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] border border-white/10 text-xs font-label-code text-slate-200 hover:text-white flex items-center justify-center gap-1.5 transition-all active:scale-98"
                  >
                    <Github className="w-3.5 h-3.5 text-white" />
                    <span>GitHub Repo</span>
                  </a>
                )}
                <button
                  onClick={() => setSelectedProject(project)}
                  className="flex-1 py-2.5 px-3 rounded-xl bg-gradient-to-r from-indigo-600/80 to-indigo-700/80 hover:from-indigo-500 hover:to-indigo-600 text-xs font-label-code text-white flex items-center justify-center gap-1.5 transition-all active:scale-98 shadow-md"
                >
                  <span>Details</span>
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
          <div className="relative w-full max-w-2xl bg-[#0f172a] border border-white/20 rounded-3xl p-6 sm:p-8 shadow-2xl overflow-hidden max-h-[90vh] overflow-y-auto">
            {/* Specular Glow Bar */}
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
                onClick={() => setSelectedProject(null)}
                className="p-2 rounded-xl bg-white/[0.08] hover:bg-white/[0.15] text-slate-300 hover:text-white transition-all"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="space-y-6 text-sm text-slate-300">
              <p className="leading-relaxed">
                {selectedProject.description}
              </p>

              {/* Metrics Spotlight */}
              <div className="p-4 rounded-2xl bg-white/[0.04] border border-white/10 grid grid-cols-2 gap-4">
                {selectedProject.metrics.map((m, i) => (
                  <div key={i} className="text-center sm:text-left">
                    <span className="font-headline text-2xl sm:text-3xl font-black text-cyan-400">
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
                <h4 className="font-headline text-white font-bold text-base mb-3 flex items-center gap-2">
                  <FileCheck2 className="w-4 h-4 text-emerald-400" />
                  Key Methodologies &amp; Deliverables
                </h4>
                <div className="space-y-2.5">
                  {selectedProject.highlights.map((h, i) => (
                    <div key={i} className="flex items-start gap-3 p-3 rounded-xl bg-black/30 border border-white/5">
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
              {selectedProject.githubUrl && (
                <a
                  href={selectedProject.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 rounded-xl bg-white/[0.08] hover:bg-white/[0.15] text-xs font-label-code text-white flex items-center gap-2 transition-all"
                >
                  <Github className="w-4 h-4 text-white" />
                  <span>View Repository on GitHub</span>
                  <ExternalLink className="w-3.5 h-3.5 text-slate-400" />
                </a>
              )}
              <button
                onClick={() => setSelectedProject(null)}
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
