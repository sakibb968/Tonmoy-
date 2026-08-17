import React, { useState } from 'react';
import { 
  ArrowUpRight, 
  Sparkles, 
  Layers, 
  Award, 
  ExternalLink, 
  Filter, 
  TrendingUp,
  SlidersHorizontal,
  ChevronRight
} from 'lucide-react';
import { PORTFOLIO_PROJECTS } from '../data/portfolioData';
import { Project } from '../types';
import { CaseStudyModal } from './CaseStudyModal';

interface PortfolioProps {
  onSelectProjectForInquiry: (projectTitle: string) => void;
}

export const Portfolio: React.FC<PortfolioProps> = ({ onSelectProjectForInquiry }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [activeModalProject, setActiveModalProject] = useState<Project | null>(null);

  const categories = [
    'All',
    'AI & SaaS',
    'Web Application',
    'Brand Identity',
    'Mobile & E-Commerce',
    'Design System'
  ];

  const filteredProjects = selectedCategory === 'All' 
    ? PORTFOLIO_PROJECTS 
    : PORTFOLIO_PROJECTS.filter(p => p.category === selectedCategory);

  const handleStartSimilar = (proj: Project) => {
    setActiveModalProject(null);
    onSelectProjectForInquiry(proj.title);
    const contactSection = document.getElementById('contact');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="portfolio" className="py-24 bg-zinc-950 relative border-t border-zinc-850">
      
      {/* Background radial glow */}
      <div className="absolute top-1/2 left-0 w-[500px] h-[500px] bg-amber-500/5 rounded-full blur-3xl pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-950/50 border border-amber-800/60 text-amber-400 text-xs font-semibold uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Selected Portfolio & Case Studies</span>
            </div>
            
            <h2 className="text-3xl sm:text-5xl font-extrabold text-zinc-100 font-display tracking-tight leading-tight">
              Crafted with obsessive precision,{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 to-amber-100 italic font-serif">
                proven by results.
              </span>
            </h2>
            
            <p className="text-zinc-400 text-base font-sans leading-relaxed">
              Every project is a fusion of avant-garde visual craft, robust technical architecture, 
              and quantifiable commercial acceleration.
            </p>
          </div>

          {/* Quick Stat Pill */}
          <div className="p-4 rounded-2xl bg-zinc-900/80 border border-zinc-800 flex items-center gap-4 shrink-0 shadow-lg">
            <div className="w-10 h-10 rounded-xl bg-amber-400/20 border border-amber-400/30 flex items-center justify-center text-amber-400">
              <TrendingUp className="w-5 h-5" />
            </div>
            <div>
              <div className="text-xs text-zinc-400 font-medium">Average Client ROI</div>
              <div className="text-xl font-bold text-zinc-100 font-display">240% Growth</div>
            </div>
          </div>
        </div>

        {/* Filter Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-10 no-scrollbar">
          <div className="flex items-center gap-1.5 p-1.5 bg-zinc-900/90 border border-zinc-800 rounded-2xl">
            {categories.map((cat) => {
              const isSelected = selectedCategory === cat;
              const count = cat === 'All' 
                ? PORTFOLIO_PROJECTS.length 
                : PORTFOLIO_PROJECTS.filter(p => p.category === cat).length;

              return (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-2 rounded-xl text-xs font-medium whitespace-nowrap transition-all duration-200 flex items-center gap-2 ${
                    isSelected
                      ? 'bg-amber-400 text-zinc-950 font-bold shadow-md'
                      : 'text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800/60'
                  }`}
                >
                  <span>{cat}</span>
                  <span className={`text-[10px] px-1.5 py-0.2 rounded-full font-mono ${
                    isSelected ? 'bg-zinc-950/20 text-zinc-950 font-bold' : 'bg-zinc-800 text-zinc-400'
                  }`}>
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              onClick={() => setActiveModalProject(project)}
              className="group cursor-pointer rounded-3xl bg-zinc-900/80 border border-zinc-800/80 hover:border-amber-500/50 transition-all duration-300 hover:shadow-2xl hover:shadow-amber-500/10 flex flex-col overflow-hidden hover:-translate-y-1.5"
            >
              
              {/* Project Card Image Container */}
              <div className="relative aspect-[16/10] overflow-hidden bg-zinc-950">
                <img
                  src={project.thumbnail}
                  alt={project.title}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 group-hover:brightness-110"
                />

                {/* Gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/20 to-transparent opacity-80 group-hover:opacity-60 transition-opacity" />

                {/* Category & Award Badges */}
                <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-2 z-10">
                  <span className="px-3 py-1 rounded-full text-xs font-semibold bg-zinc-950/80 backdrop-blur-md border border-zinc-700/60 text-zinc-200">
                    {project.category}
                  </span>

                  {project.award && (
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-semibold bg-amber-950/85 backdrop-blur-md border border-amber-700/80 text-amber-300">
                      <Award className="w-3 h-3 text-amber-400" />
                      <span>{project.award}</span>
                    </span>
                  )}
                </div>

                {/* Primary Metric Pill */}
                {project.metrics && project.metrics[0] && (
                  <div className="absolute bottom-4 left-4 z-10">
                    <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-zinc-950/90 backdrop-blur-md border border-zinc-800 text-xs">
                      <span className="font-bold text-amber-400 font-display">
                        {project.metrics[0].value}
                      </span>
                      <span className="text-zinc-400 text-[11px]">
                        {project.metrics[0].label}
                      </span>
                    </div>
                  </div>
                )}
              </div>

              {/* Card Body */}
              <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between space-y-4">
                <div className="space-y-2">
                  <div className="text-xs font-mono text-zinc-400 uppercase tracking-wider">
                    {project.client} • {project.year}
                  </div>
                  <h3 className="text-xl font-bold text-zinc-100 group-hover:text-amber-300 transition-colors font-display leading-snug">
                    {project.title}
                  </h3>
                  <p className="text-sm text-zinc-400 line-clamp-2 leading-relaxed font-sans">
                    {project.tagline}
                  </p>
                </div>

                {/* Tech Chips & Explore Trigger */}
                <div className="pt-4 border-t border-zinc-800/80 flex items-center justify-between gap-3">
                  <div className="flex flex-wrap gap-1.5">
                    {project.technologies.slice(0, 3).map((tech, idx) => (
                      <span 
                        key={idx}
                        className="text-[11px] font-mono px-2 py-0.5 rounded bg-zinc-950 border border-zinc-800 text-zinc-400"
                      >
                        {tech}
                      </span>
                    ))}
                    {project.technologies.length > 3 && (
                      <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-zinc-950 text-zinc-500">
                        +{project.technologies.length - 3}
                      </span>
                    )}
                  </div>

                  <div className="w-8 h-8 rounded-full bg-zinc-800 group-hover:bg-amber-400 group-hover:text-zinc-950 text-zinc-300 flex items-center justify-center transition-colors shrink-0">
                    <ArrowUpRight className="w-4 h-4" />
                  </div>
                </div>

              </div>

            </div>
          ))}
        </div>

        {/* Bottom Portfolio Banner */}
        <div className="mt-16 p-8 rounded-3xl bg-gradient-to-r from-zinc-900 via-zinc-900/90 to-amber-950/40 border border-zinc-800 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-2 text-center md:text-left">
            <h3 className="text-xl sm:text-2xl font-bold text-zinc-100 font-display">
              Have a confidential or custom enterprise project?
            </h3>
            <p className="text-sm text-zinc-400 max-w-xl font-sans">
              We also maintain private enterprise case studies for fintech, defense, and healthcare systems under strict NDA.
            </p>
          </div>

          <a
            href="#contact"
            className="px-6 py-3 rounded-full bg-zinc-800 hover:bg-zinc-700 text-zinc-200 font-semibold text-xs border border-zinc-700 flex items-center gap-2 whitespace-nowrap shadow-md"
          >
            <span>Request Private Agency Deck</span>
            <ChevronRight className="w-4 h-4" />
          </a>
        </div>

      </div>

      {/* Case Study Deep Dive Modal */}
      {activeModalProject && (
        <CaseStudyModal
          project={activeModalProject}
          onClose={() => setActiveModalProject(null)}
          onStartSimilarProject={handleStartSimilar}
        />
      )}

    </section>
  );
};
