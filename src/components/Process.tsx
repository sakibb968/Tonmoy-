import React, { useState } from 'react';
import { Layers, ArrowRight, CheckCircle2, Clock, Sparkles } from 'lucide-react';
import { AGENCY_PROCESS_STEPS } from '../data/servicesData';

export const Process: React.FC = () => {
  const [activeStepIdx, setActiveStepIdx] = useState(0);

  return (
    <section id="process" className="py-24 bg-[#030712] relative border-t border-sky-950/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-950/80 border border-sky-800/60 text-sky-400 text-xs font-semibold uppercase tracking-wider">
            <Layers className="w-3.5 h-3.5" />
            <span>The SkyUp Execution Methodology</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-extrabold text-white font-display tracking-tight leading-tight">
            How we engineer high-precision tracking &{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-400 via-sky-300 to-white italic font-serif">
              scalable software.
            </span>
          </h2>

          <p className="text-zinc-400 text-base font-sans leading-relaxed">
            Zero fluff. Direct collaboration with seasoned tracking engineers, certified media buyers, and senior developers.
            Transparent milestones with verified event telemetry.
          </p>
        </div>

        {/* 4-Step Process Timeline Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {AGENCY_PROCESS_STEPS.map((step, idx) => {
            const isHovered = activeStepIdx === idx;
            return (
              <div
                key={step.step}
                onMouseEnter={() => setActiveStepIdx(idx)}
                className={`p-6 sm:p-7 rounded-3xl border transition-all duration-300 flex flex-col justify-between space-y-6 ${
                  isHovered
                    ? 'bg-[#0b1528] border-sky-400 shadow-xl shadow-sky-500/10 -translate-y-2'
                    : 'bg-[#0b1528]/60 border-sky-900/40 hover:border-sky-700'
                }`}
              >
                <div className="space-y-4">
                  {/* Step Number & Duration */}
                  <div className="flex items-center justify-between">
                    <span className="text-4xl font-extrabold text-sky-400 font-display">
                      {step.step}
                    </span>
                    <span className="inline-flex items-center gap-1 text-[11px] font-mono font-semibold px-2.5 py-1 rounded-full bg-[#030712] border border-sky-900/60 text-sky-300">
                      <Clock className="w-3 h-3 text-sky-400" />
                      {step.duration}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-white font-display">
                    {step.name}
                  </h3>

                  <p className="text-xs sm:text-sm text-zinc-400 font-sans leading-relaxed">
                    {step.description}
                  </p>
                </div>

                {/* Deliverables List */}
                <div className="pt-4 border-t border-sky-950 space-y-2">
                  <div className="text-[10px] font-bold uppercase tracking-wider text-sky-400/80">
                    Milestone Output
                  </div>
                  {step.deliverables.map((item, dIdx) => (
                    <div key={dIdx} className="flex items-center gap-2 text-xs text-zinc-300">
                      <CheckCircle2 className="w-3.5 h-3.5 text-sky-400 shrink-0" />
                      <span className="line-clamp-1">{item}</span>
                    </div>
                  ))}
                </div>

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};

