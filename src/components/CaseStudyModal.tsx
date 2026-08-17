import React, { useState } from 'react';
import { 
  X, 
  ArrowUpRight, 
  Sparkles, 
  CheckCircle2, 
  Layers, 
  ExternalLink, 
  Laptop, 
  Tablet, 
  Smartphone,
  Quote,
  Award,
  Calendar,
  Building2,
  ChevronRight
} from 'lucide-react';
import { Project } from '../types';

interface CaseStudyModalProps {
  project: Project | null;
  onClose: () => void;
  onStartSimilarProject: (project: Project) => void;
}

export const CaseStudyModal: React.FC<CaseStudyModalProps> = ({
  project,
  onClose,
  onStartSimilarProject
}) => {
  if (!project) return null;

  const [activeViewport, setActiveViewport] = useState<'desktop' | 'tablet' | 'mobile'>('desktop');
  const [activeTab, setActiveTab] = useState<'overview' | 'prototype' | 'gallery'>('overview');

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/90 backdrop-blur-xl flex items-center justify-center p-2 sm:p-4 md:p-6 animate-in fade-in duration-200">
      
      {/* Modal Container */}
      <div className="relative w-full max-w-5xl bg-[#0b1528] border border-sky-900/60 rounded-2xl sm:rounded-3xl shadow-2xl overflow-hidden my-auto max-h-[92vh] flex flex-col">
        
        {/* Modal Top Bar */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-sky-950 bg-[#030712]/90 sticky top-0 z-20 backdrop-blur-md">
          <div className="flex items-center gap-3">
            <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-sky-950 border border-sky-800/80 text-sky-400">
              {project.category}
            </span>
            <span className="text-xs text-zinc-400 font-mono">
              Client: <strong className="text-white">{project.client}</strong> • {project.year}
            </span>
            {project.award && (
              <span className="hidden md:inline-flex items-center gap-1 text-[11px] font-medium text-sky-400 bg-sky-950/80 border border-sky-800/60 px-2.5 py-0.5 rounded-full">
                <Award className="w-3 h-3" />
                {project.award}
              </span>
            )}
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => onStartSimilarProject(project)}
              className="hidden sm:flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-gradient-to-r from-sky-400 to-sky-500 hover:from-sky-300 hover:to-sky-400 text-zinc-950 font-bold text-xs shadow-md transition-all"
            >
              <span>Build Similar Solution</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>

            <button
              onClick={onClose}
              className="p-2 text-zinc-400 hover:text-white bg-sky-950/80 hover:bg-sky-900 rounded-full transition-colors border border-sky-900/50"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Modal Content Scroll Area */}
        <div className="overflow-y-auto p-6 sm:p-8 space-y-10">
          
          {/* Header Banner */}
          <div className="space-y-4">
            <h2 className="text-2xl sm:text-4xl font-extrabold text-white font-display tracking-tight leading-tight">
              {project.title}
            </h2>
            <p className="text-base sm:text-lg text-zinc-300 font-sans max-w-3xl leading-relaxed">
              {project.summary}
            </p>
          </div>

          {/* Key Metrics Bento */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {project.metrics.map((metric, idx) => (
              <div 
                key={idx}
                className="p-5 rounded-2xl bg-[#030712] border border-sky-900/40 flex flex-col justify-between"
              >
                <div className="text-xs font-semibold text-zinc-400 uppercase tracking-wider mb-2">
                  {metric.label}
                </div>
                <div className="text-3xl font-black text-sky-400 font-display">
                  {metric.value}
                </div>
                {metric.change && (
                  <div className="text-xs text-zinc-400 mt-1">
                    {metric.change}
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Interactive Prototype / Mockup Simulator Viewport */}
          <div className="rounded-2xl border border-sky-900/40 bg-[#030712] p-4 sm:p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-sky-950">
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold text-sky-200 uppercase tracking-wider">
                  Interactive Showcase & Architecture
                </span>
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
              </div>

              {/* Viewport Switcher */}
              <div className="flex items-center gap-1 bg-[#0b1528] border border-sky-900/60 rounded-lg p-1">
                <button
                  onClick={() => setActiveViewport('desktop')}
                  className={`flex items-center gap-1.5 px-3 py-1 rounded text-xs font-medium transition-all ${
                    activeViewport === 'desktop' ? 'bg-sky-400 text-zinc-950 font-bold' : 'text-zinc-400 hover:text-white'
                  }`}
                >
                  <Laptop className="w-3.5 h-3.5" />
                  <span>Desktop</span>
                </button>

                <button
                  onClick={() => setActiveViewport('tablet')}
                  className={`flex items-center gap-1.5 px-3 py-1 rounded text-xs font-medium transition-all ${
                    activeViewport === 'tablet' ? 'bg-sky-400 text-zinc-950 font-bold' : 'text-zinc-400 hover:text-white'
                  }`}
                >
                  <Tablet className="w-3.5 h-3.5" />
                  <span>Tablet</span>
                </button>

                <button
                  onClick={() => setActiveViewport('mobile')}
                  className={`flex items-center gap-1.5 px-3 py-1 rounded text-xs font-medium transition-all ${
                    activeViewport === 'mobile' ? 'bg-sky-400 text-zinc-950 font-bold' : 'text-zinc-400 hover:text-white'
                  }`}
                >
                  <Smartphone className="w-3.5 h-3.5" />
                  <span>Mobile</span>
                </button>
              </div>
            </div>

            {/* Prototype Frame */}
            <div className="flex justify-center items-center py-4 bg-[#070e1c] rounded-xl overflow-hidden min-h-[360px]">
              <div 
                className={`transition-all duration-300 rounded-xl overflow-hidden border border-sky-900/60 shadow-2xl bg-[#0b1528] ${
                  activeViewport === 'desktop' ? 'w-full max-w-3xl' :
                  activeViewport === 'tablet' ? 'w-[520px]' :
                  'w-[320px]'
                }`}
              >
                {/* Browser bar */}
                <div className="bg-[#0b1528] px-4 py-2 flex items-center gap-2 border-b border-sky-950">
                  <div className="flex gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-rose-500/80"></span>
                    <span className="w-2.5 h-2.5 rounded-full bg-sky-400/80"></span>
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80"></span>
                  </div>
                  <div className="flex-1 text-center">
                    <span className="text-[11px] font-mono text-sky-300 bg-[#030712] px-4 py-0.5 rounded border border-sky-900/40 inline-block">
                      https://analytics.{project.id}.io/v3/live
                    </span>
                  </div>
                </div>

                {/* Simulated App Visual */}
                <div className="relative aspect-video w-full overflow-hidden group">
                  <img 
                    src={project.heroImage} 
                    alt={project.title} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#030712] via-[#030712]/40 to-transparent flex flex-col justify-end p-6">
                    <div className="text-xs font-semibold text-sky-400 uppercase tracking-wider mb-1">
                      {project.demoDetails?.headline || project.client}
                    </div>
                    <div className="text-lg sm:text-xl font-bold text-white font-display">
                      {project.demoDetails?.subheadline || project.tagline}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Deep Challenge & Solution Breakdown */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-6 rounded-2xl bg-[#030712] border border-sky-900/40 space-y-3">
              <div className="flex items-center gap-2 text-rose-400 font-bold text-sm uppercase tracking-wider">
                <span className="w-2 h-2 rounded-full bg-rose-400"></span>
                The Challenge
              </div>
              <p className="text-zinc-300 text-sm leading-relaxed font-sans">
                {project.challenge}
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-[#030712] border border-sky-900/40 space-y-3">
              <div className="flex items-center gap-2 text-emerald-400 font-bold text-sm uppercase tracking-wider">
                <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
                Our Solution
              </div>
              <p className="text-zinc-300 text-sm leading-relaxed font-sans">
                {project.solution}
              </p>
            </div>
          </div>

          {/* Deliverables & Technology Stack */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* Deliverables */}
            <div className="space-y-3">
              <h3 className="text-sm font-bold uppercase tracking-wider text-sky-300">
                Key Deliverables
              </h3>
              <div className="space-y-2">
                {project.deliverables.map((item, idx) => (
                  <div key={idx} className="flex items-start gap-2 text-xs text-zinc-300">
                    <CheckCircle2 className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Technologies */}
            <div className="space-y-3">
              <h3 className="text-sm font-bold uppercase tracking-wider text-sky-300">
                Architectural Stack
              </h3>
              <div className="flex flex-wrap gap-2">
                {project.technologies.map((tech, idx) => (
                  <span 
                    key={idx}
                    className="px-3 py-1.5 rounded-lg bg-[#030712] border border-sky-900/50 text-xs font-mono text-sky-300"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Client Founder Quote */}
          {project.clientQuote && (
            <div className="p-6 rounded-2xl bg-gradient-to-br from-sky-950/40 to-[#030712] border border-sky-900/50 relative overflow-hidden">
              <Quote className="w-10 h-10 text-sky-400/20 absolute -right-2 -bottom-2" />
              <p className="text-sm sm:text-base italic text-zinc-200 leading-relaxed mb-4">
                "{project.clientQuote.text}"
              </p>
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-sky-400/20 border border-sky-400/40 flex items-center justify-center font-bold text-sky-300 text-xs font-display">
                  {project.clientQuote.author[0]}
                </div>
                <div>
                  <div className="text-xs font-bold text-white">{project.clientQuote.author}</div>
                  <div className="text-[11px] text-sky-400">{project.clientQuote.role}</div>
                </div>
              </div>
            </div>
          )}

          {/* Bottom Action Bar */}
          <div className="pt-6 border-t border-sky-950 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="text-xs text-zinc-400">
              Ready to elevate tracking accuracy, ad conversions, or web performance?
            </div>

            <div className="flex items-center gap-3 w-full sm:w-auto">
              <button
                onClick={onClose}
                className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-sky-950 hover:bg-sky-900 text-sky-200 text-xs font-semibold transition-colors border border-sky-800/50"
              >
                Close Case Study
              </button>

              <button
                onClick={() => onStartSimilarProject(project)}
                className="w-full sm:w-auto flex items-center justify-center gap-2 px-6 py-2.5 rounded-xl bg-gradient-to-r from-sky-400 to-sky-500 hover:from-sky-300 hover:to-sky-400 text-zinc-950 text-xs font-bold shadow-lg shadow-sky-500/20 transition-all"
              >
                <span>Initiate Similar Project</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
};

