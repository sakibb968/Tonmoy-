import React from 'react';
import { X, Play, Volume2, Sparkles, Award, ExternalLink } from 'lucide-react';

interface VideoReelModalProps {
  isOpen: boolean;
  onClose: () => void;
  onExplorePortfolio: () => void;
}

export const VideoReelModal: React.FC<VideoReelModalProps> = ({
  isOpen,
  onClose,
  onExplorePortfolio
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/90 backdrop-blur-xl flex items-center justify-center p-3 sm:p-6 animate-in fade-in duration-200">
      <div className="relative w-full max-w-4xl bg-[#0b1528] border border-sky-900/60 rounded-3xl shadow-2xl overflow-hidden p-6 sm:p-8 space-y-6">
        
        {/* Header */}
        <div className="flex items-center justify-between pb-3 border-b border-sky-950">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-sky-400 animate-ping"></span>
            <span className="text-xs font-bold uppercase tracking-wider text-sky-400 font-display">
              SkyUp Growth Engineering & Tracking Showreel
            </span>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 text-zinc-400 hover:text-white bg-sky-950/80 rounded-full border border-sky-900/50"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Video Canvas Simulation */}
        <div className="relative aspect-video rounded-2xl overflow-hidden bg-[#030712] border border-sky-900/50 flex items-center justify-center group">
          <img
            src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1600&q=80"
            alt="SkyUp Tracking and Development Reel"
            className="w-full h-full object-cover scale-105 group-hover:scale-100 transition-transform duration-700 brightness-90"
          />

          <div className="absolute inset-0 bg-gradient-to-t from-[#030712] via-[#030712]/40 to-transparent flex flex-col justify-between p-6 sm:p-8">
            
            {/* Top Reel Badges */}
            <div className="flex items-center justify-between">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#030712]/80 backdrop-blur-md border border-sky-800/60 text-xs font-mono text-sky-300">
                <Award className="w-3.5 h-3.5 text-sky-400" />
                <span>Selected Works: Server-Side GTM, Meta CAPI & Shopify Development</span>
              </div>
              <span className="text-xs font-mono text-zinc-300 bg-[#030712]/80 px-2.5 py-1 rounded-full border border-sky-900/60">
                01:20
              </span>
            </div>

            {/* Center Play Pulse */}
            <div className="self-center flex flex-col items-center gap-3">
              <div className="w-20 h-20 rounded-full bg-gradient-to-r from-sky-400 to-sky-500 text-zinc-950 flex items-center justify-center shadow-2xl shadow-sky-500/30 hover:scale-110 transition-transform cursor-pointer">
                <Play className="w-9 h-9 fill-zinc-950 ml-1" />
              </div>
              <span className="text-xs font-bold text-white tracking-wider uppercase font-display bg-[#030712]/80 px-4 py-1 rounded-full backdrop-blur-md border border-sky-900/50">
                Click to Stream SkyUp Showreel
              </span>
            </div>

            {/* Bottom Track Controls */}
            <div className="bg-[#0b1528]/90 backdrop-blur-md rounded-xl p-3 flex items-center justify-between border border-sky-900/60 text-xs text-zinc-300">
              <div className="flex items-center gap-3">
                <Volume2 className="w-4 h-4 text-sky-400" />
                <span className="text-[11px] font-sans text-zinc-300">
                  Featuring: Apex Apparel CAPI, NexaPay GA4, Lumina Luxe Shopify & PulseHealth SaaS
                </span>
              </div>

              <button
                onClick={() => {
                  onClose();
                  onExplorePortfolio();
                }}
                className="flex items-center gap-1 text-sky-400 hover:text-sky-300 font-semibold text-xs"
              >
                <span>View Full Case Studies</span>
                <ExternalLink className="w-3 h-3" />
              </button>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
};

