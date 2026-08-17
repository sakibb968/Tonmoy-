import React, { useState } from 'react';
import { 
  ArrowUpRight, 
  Sparkles, 
  Play, 
  Award, 
  TrendingUp, 
  CheckCircle2, 
  Zap, 
  ShieldCheck,
  ChevronRight,
  Activity
} from 'lucide-react';

interface HeroProps {
  onOpenAiProposal: () => void;
  onOpenConsultation: () => void;
  onOpenVideoReel?: () => void;
  onWatchReel?: () => void;
}

export const Hero: React.FC<HeroProps> = ({
  onOpenAiProposal,
  onOpenConsultation,
  onOpenVideoReel,
  onWatchReel
}) => {
  const handleWatchReel = onWatchReel || onOpenVideoReel || (() => {});

  return (
    <section id="hero" className="relative pt-28 pb-20 md:pt-36 md:pb-28 overflow-hidden bg-[#030712]">
      {/* Ambient background glows */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[750px] h-[480px] bg-gradient-to-tr from-sky-500/15 via-blue-600/10 to-transparent rounded-full blur-3xl pointer-events-none -z-10" />
      <div className="absolute top-1/3 -right-20 w-[450px] h-[450px] bg-sky-400/10 rounded-full blur-3xl pointer-events-none -z-10" />
      <div className="absolute inset-0 bg-dot-grid opacity-35 pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Badges */}
        <div className="flex flex-wrap items-center justify-center gap-2.5 mb-8 animate-in fade-in slide-in-from-bottom-3 duration-500">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-sky-950/80 border border-sky-800/80 text-sky-300 text-xs font-semibold shadow-sm">
            <Activity className="w-3.5 h-3.5 text-sky-400" />
            <span>Server-Side Tracking & Full-Stack Growth Engineering</span>
          </div>

          <div className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#0b1528] border border-sky-900/60 text-zinc-300 text-xs font-medium">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
            <span>Accepting 3 New Client Audits & Sprints</span>
          </div>
        </div>

        {/* Main Headline */}
        <div className="text-center max-w-5xl mx-auto">
          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-white font-display leading-[1.08] mb-6">
            Precision Tracking, High-ROAS Ads &{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-400 via-sky-300 to-white italic font-serif">
              Custom Web Engineering.
            </span>
          </h1>

          <p className="text-base sm:text-xl text-zinc-300 max-w-3xl mx-auto leading-relaxed font-sans mb-10">
            SkyUp is an elite technical growth agency. We architect flawless Server-Side GTM, GA4, Meta Pixel & CAPI tracking, 
            scale high-return Google & Meta Ad campaigns, and develop high-converting Shopify stores and bespoke custom software.
          </p>

          {/* Action CTAs */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-14">
            <a
              href="#portfolio"
              className="w-full sm:w-auto flex items-center justify-center gap-2.5 px-8 py-4 rounded-full bg-gradient-to-r from-sky-400 to-sky-500 hover:from-sky-300 hover:to-sky-400 text-zinc-950 font-bold text-sm shadow-xl shadow-sky-500/25 hover:shadow-sky-500/35 transition-all duration-200 hover:scale-[1.02]"
              id="hero-explore-works-btn"
            >
              <span>Explore Proven Case Studies</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>

            <button
              onClick={onOpenAiProposal}
              className="w-full sm:w-auto flex items-center justify-center gap-2.5 px-7 py-4 rounded-full bg-[#0b1528] hover:bg-[#112240] text-sky-300 hover:text-white font-semibold text-sm border border-sky-500/40 hover:border-sky-400 shadow-lg shadow-black/40 transition-all duration-200 hover:scale-[1.02]"
              id="hero-ai-proposal-btn"
            >
              <Sparkles className="w-4 h-4 text-sky-400" />
              <span>Instant AI Growth & Scope Generator</span>
            </button>

            <button
              onClick={handleWatchReel}
              className="w-full sm:w-auto flex items-center justify-center gap-2 px-6 py-4 rounded-full bg-[#0b1528]/60 hover:bg-[#0b1528] text-zinc-300 hover:text-white font-medium text-sm border border-sky-900/60 transition-all duration-200"
              id="hero-watch-reel-btn"
            >
              <div className="w-5 h-5 rounded-full bg-sky-400/20 flex items-center justify-center">
                <Play className="w-2.5 h-2.5 text-sky-400 fill-sky-400 ml-0.5" />
              </div>
              <span>Watch Reel (1:20)</span>
            </button>
          </div>

          {/* Metric Highlights Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 max-w-4xl mx-auto pt-6 border-t border-sky-950">
            <div className="p-4 rounded-2xl bg-[#0b1528]/70 border border-sky-900/40 text-center hover:border-sky-700/60 transition-all">
              <div className="text-2xl sm:text-3xl font-extrabold text-white font-display mb-0.5">
                99.8%
              </div>
              <div className="text-xs text-zinc-400 font-medium">Event Match Quality (EMQ)</div>
            </div>

            <div className="p-4 rounded-2xl bg-[#0b1528]/70 border border-sky-900/40 text-center hover:border-sky-700/60 transition-all">
              <div className="text-2xl sm:text-3xl font-extrabold text-sky-400 font-display mb-0.5">
                $65M+
              </div>
              <div className="text-xs text-zinc-400 font-medium">Tracked & Scaled Ad Spend</div>
            </div>

            <div className="p-4 rounded-2xl bg-[#0b1528]/70 border border-sky-900/40 text-center hover:border-sky-700/60 transition-all">
              <div className="text-2xl sm:text-3xl font-extrabold text-white font-display mb-0.5">
                320+
              </div>
              <div className="text-xs text-zinc-400 font-medium">GTM, GA4 & CAPI Setups</div>
            </div>

            <div className="p-4 rounded-2xl bg-[#0b1528]/70 border border-sky-900/40 text-center hover:border-sky-700/60 transition-all">
              <div className="text-2xl sm:text-3xl font-extrabold text-sky-400 font-display mb-0.5">
                4.8x
              </div>
              <div className="text-xs text-zinc-400 font-medium">Average ROAS Uplift</div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

