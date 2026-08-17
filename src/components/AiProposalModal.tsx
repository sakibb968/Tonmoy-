import React, { useState } from 'react';
import { 
  X, 
  Sparkles, 
  ArrowUpRight, 
  CheckCircle2, 
  Copy, 
  Check, 
  Download, 
  Loader2, 
  Send,
  Calendar,
  Layers,
  ShieldAlert,
  TrendingUp,
  Cpu
} from 'lucide-react';
import { GeneratedProposal, ProposalRequest } from '../types';
import confetti from 'canvas-confetti';

interface AiProposalModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialData?: Partial<ProposalRequest>;
  onScheduleCall: () => void;
}

export const AiProposalModal: React.FC<AiProposalModalProps> = ({
  isOpen,
  onClose,
  initialData,
  onScheduleCall
}) => {
  if (!isOpen) return null;

  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);
  const [formData, setFormData] = useState<ProposalRequest>({
    projectName: initialData?.projectName || '',
    clientName: initialData?.clientName || '',
    email: initialData?.email || '',
    company: initialData?.company || '',
    industry: initialData?.industry || 'E-Commerce & DTC',
    projectType: initialData?.projectType || 'Server-Side Tracking & Meta CAPI',
    primaryGoal: initialData?.primaryGoal || '100% signal recovery, 9.0+ EMQ, and profitable ROAS scaling',
    targetAudience: initialData?.targetAudience || 'Modern consumers & DTC buyers',
    budget: initialData?.budget || '$5,000 – $15,000',
    timeline: initialData?.timeline || '2 – 4 weeks',
    featureRequirements: initialData?.featureRequirements || 'Server-Side GTM, Meta CAPI deduplication, Google Enhanced Conversions, and high-speed Shopify/custom development.'
  });

  const [generatedProposal, setGeneratedProposal] = useState<GeneratedProposal | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.projectName || !formData.projectType) return;

    setLoading(true);
    setErrorMsg(null);

    try {
      const response = await fetch('/api/generate-proposal', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });

      const data = await response.json();
      if (data.success && data.proposal) {
        setGeneratedProposal(data.proposal);
        confetti({
          particleCount: 70,
          spread: 60,
          origin: { y: 0.5 }
        });
      } else {
        setErrorMsg(data.error || 'Failed to generate proposal. Please try again.');
      }
    } catch (err: any) {
      console.error(err);
      setErrorMsg('Network error while generating proposal.');
    } finally {
      setLoading(false);
    }
  };

  const handleCopyProposal = () => {
    if (!generatedProposal) return;
    const text = `
SKYUP DIGITAL AGENCY — PROJECT SCOPE & PROPOSAL
Project: ${formData.projectName}
Client: ${formData.clientName} (${formData.company || 'Direct'})
Estimated Cost: ${generatedProposal.estimatedCostRange}
Timeline: ${generatedProposal.estimatedTimeline}

EXECUTIVE SUMMARY:
${generatedProposal.executiveSummary}

RECOMMENDED SOLUTION:
${generatedProposal.recommendedSolution}

PHASED ROADMAP:
${generatedProposal.phases.map(p => `${p.phase} (${p.duration})\nDeliverables: ${p.deliverables.join(', ')}`).join('\n\n')}

RECOMMENDED TECH STACK:
${generatedProposal.recommendedTechStack.join(', ')}

PROJECTED ROI:
${generatedProposal.projectedROI}
    `.trim();

    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = () => {
    if (!generatedProposal) return;
    const element = document.createElement('a');
    const file = new Blob([JSON.stringify({ request: formData, proposal: generatedProposal }, null, 2)], { type: 'application/json' });
    element.href = URL.createObjectURL(file);
    element.download = `SkyUp-Proposal-${formData.projectName.replace(/\s+/g, '-').toLowerCase()}.json`;
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/85 backdrop-blur-xl flex items-center justify-center p-3 sm:p-6 animate-in fade-in duration-200">
      
      {/* Modal Card */}
      <div className="relative w-full max-w-4xl bg-[#0b1528] border border-sky-900/60 rounded-3xl shadow-2xl overflow-hidden my-auto max-h-[92vh] flex flex-col">
        
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-sky-950 bg-[#030712]/90 sticky top-0 z-20 backdrop-blur-md">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-sky-500/20 border border-sky-400/30 flex items-center justify-center text-sky-400">
              <Sparkles className="w-4 h-4" />
            </div>
            <div>
              <h2 className="text-sm font-bold text-white font-display">
                SkyUp AI Project Proposal & Scope Generator
              </h2>
              <p className="text-[11px] text-sky-300/80 font-sans">
                Powered by Gemini & SkyUp Tracking / Development Architecture Models
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 text-zinc-400 hover:text-white bg-sky-950/80 rounded-full transition-colors border border-sky-900/60"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Scrollable Body */}
        <div className="overflow-y-auto p-6 sm:p-8 space-y-8">
          
          {!generatedProposal ? (
            /* Input Form */
            <form onSubmit={handleGenerate} className="space-y-6">
              <div className="bg-sky-950/50 border border-sky-800/60 rounded-2xl p-4 text-xs text-sky-200 flex items-start gap-2.5">
                <Sparkles className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />
                <span>
                  Tell us about your tracking, ads, Shopify or custom development goals. Our SkyUp intelligence engine will formulate 
                  a tailored technical blueprint, phased roadmap, and cost estimation in seconds.
                </span>
              </div>

              {/* Grid Inputs */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-zinc-300 mb-1">
                    Project / Brand Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.projectName}
                    onChange={(e) => setFormData({ ...formData, projectName: e.target.value })}
                    placeholder="e.g. Lumina Direct Tracking & Shopify Redesign"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#030712] border border-sky-900/50 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-sky-400"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-zinc-300 mb-1">
                    Your Name / Contact *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.clientName}
                    onChange={(e) => setFormData({ ...formData, clientName: e.target.value })}
                    placeholder="e.g. Alex Henderson"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#030712] border border-sky-900/50 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-sky-400"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-zinc-300 mb-1">
                    Company / Organization
                  </label>
                  <input
                    type="text"
                    value={formData.company}
                    onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                    placeholder="e.g. Lumina DTC Inc."
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#030712] border border-sky-900/50 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-sky-400"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-zinc-300 mb-1">
                    Project Focus
                  </label>
                  <select
                    value={formData.projectType}
                    onChange={(e) => setFormData({ ...formData, projectType: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#030712] border border-sky-900/50 text-xs text-white focus:outline-none focus:border-sky-400"
                  >
                    <option value="Server-Side Tracking & Meta CAPI">Server-Side Tracking & Meta CAPI</option>
                    <option value="Shopify Web Development & Liquid 2.0">Shopify Web Development</option>
                    <option value="Meta Ads & Google Ads Scaling">Meta & Google Ads Scaling</option>
                    <option value="Custom Code Web Development">Custom Code Web Development</option>
                    <option value="Enterprise Custom Software Development">Custom Software Development</option>
                    <option value="GTM & GA4 Multi-Region Architecture">GTM & GA4 Setup</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-zinc-300 mb-1">
                    Industry / Vertical
                  </label>
                  <input
                    type="text"
                    value={formData.industry}
                    onChange={(e) => setFormData({ ...formData, industry: e.target.value })}
                    placeholder="e.g. E-Commerce / SaaS / Healthcare"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#030712] border border-sky-900/50 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-sky-400"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-zinc-300 mb-1">
                    Primary Goal / Key Metric
                  </label>
                  <input
                    type="text"
                    value={formData.primaryGoal}
                    onChange={(e) => setFormData({ ...formData, primaryGoal: e.target.value })}
                    placeholder="e.g. Recover 35% iOS lost events and achieve 9.4 EMQ"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#030712] border border-sky-900/50 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-sky-400"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-zinc-300 mb-1">
                    Budget Preference
                  </label>
                  <select
                    value={formData.budget}
                    onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#030712] border border-sky-900/50 text-xs text-white focus:outline-none focus:border-sky-400"
                  >
                    <option value="$3,500 – $7,500">$3,500 – $7,500 (Core Tracking / Audit)</option>
                    <option value="$7,500 – $15,000">$7,500 – $15,000 (Shopify Dev & Tracking)</option>
                    <option value="$15,000 – $35,000+">$15,000 – $35,000+ (Fullstack Enterprise)</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-zinc-300 mb-1">
                  Core Requirements & Feature Wishlist *
                </label>
                <textarea
                  rows={3}
                  required
                  value={formData.featureRequirements}
                  onChange={(e) => setFormData({ ...formData, featureRequirements: e.target.value })}
                  placeholder="Describe your tracking tools (GTM, GA4, Meta Pixel, CAPI), Shopify needs, or custom code requirements..."
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#030712] border border-sky-900/50 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-sky-400 resize-none"
                />
              </div>

              {errorMsg && (
                <div className="p-3 rounded-xl bg-rose-950/40 border border-rose-800 text-xs text-rose-300">
                  {errorMsg}
                </div>
              )}

              <div className="pt-2 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-4 py-2.5 rounded-xl text-xs text-zinc-400 hover:text-zinc-200"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={loading}
                  className="flex items-center gap-2 px-7 py-3 rounded-full bg-gradient-to-r from-sky-400 to-sky-500 hover:from-sky-300 hover:to-sky-400 text-zinc-950 font-bold text-xs shadow-lg shadow-sky-500/20 transition-all disabled:opacity-50"
                  id="proposal-generate-submit-btn"
                >
                  {loading ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin text-zinc-950" />
                      <span>Synthesizing Architecture...</span>
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-4 h-4 text-zinc-950" />
                      <span>Generate Custom Proposal Deck</span>
                    </>
                  )}
                </button>
              </div>

            </form>
          ) : (
            /* Proposal Dossier View */
            <div className="space-y-8 animate-in fade-in duration-300">
              
              {/* Proposal Header Banner */}
              <div className="p-6 rounded-3xl bg-gradient-to-r from-sky-950/80 via-[#0b1528] to-[#030712] border border-sky-500/40 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <span className="text-[11px] font-mono uppercase text-sky-400 font-bold tracking-wider">
                    Executive Scope & Architecture Brief
                  </span>
                  <h3 className="text-xl sm:text-2xl font-bold text-white font-display mt-0.5">
                    {formData.projectName}
                  </h3>
                  <div className="text-xs text-zinc-400 mt-0.5">
                    Prepared for {formData.clientName} {formData.company ? `(${formData.company})` : ''}
                  </div>
                </div>

                <div className="flex sm:flex-col items-end gap-2 text-right">
                  <div className="text-xs text-zinc-400 font-mono">Investment Range</div>
                  <div className="text-xl sm:text-2xl font-black text-sky-400 font-display">
                    {generatedProposal.estimatedCostRange}
                  </div>
                </div>
              </div>

              {/* Executive Summary */}
              <div className="space-y-2">
                <h4 className="text-xs font-bold uppercase tracking-wider text-sky-300">
                  1. Executive Strategic Summary
                </h4>
                <p className="text-sm sm:text-base text-zinc-200 leading-relaxed font-sans bg-[#030712] p-5 rounded-2xl border border-sky-900/40">
                  {generatedProposal.executiveSummary}
                </p>
              </div>

              {/* Recommended Solution */}
              <div className="space-y-2">
                <h4 className="text-xs font-bold uppercase tracking-wider text-sky-300">
                  2. Architectural & Technical Solution
                </h4>
                <p className="text-sm text-zinc-300 leading-relaxed font-sans bg-[#030712] p-5 rounded-2xl border border-sky-900/40">
                  {generatedProposal.recommendedSolution}
                </p>
              </div>

              {/* Phased Roadmap Grid */}
              <div className="space-y-3">
                <h4 className="text-xs font-bold uppercase tracking-wider text-sky-300">
                  3. Phased Execution Roadmap & Deliverables
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  {generatedProposal.phases.map((phase, idx) => (
                    <div
                      key={idx}
                      className="p-4 rounded-2xl bg-[#030712] border border-sky-900/40 space-y-2.5"
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-sky-300 font-display">
                          {phase.phase}
                        </span>
                        <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-sky-950 text-sky-300 border border-sky-800/40">
                          {phase.duration}
                        </span>
                      </div>

                      <div className="space-y-1.5">
                        {phase.deliverables.map((deliv, dIdx) => (
                          <div key={dIdx} className="flex items-start gap-2 text-xs text-zinc-300">
                            <CheckCircle2 className="w-3.5 h-3.5 text-sky-400 shrink-0 mt-0.5" />
                            <span>{deliv}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Tech Stack & Projected ROI */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                
                {/* Tech Stack */}
                <div className="p-5 rounded-2xl bg-[#030712] border border-sky-900/40 space-y-3">
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-zinc-400">
                    <Cpu className="w-4 h-4 text-sky-400" />
                    <span>Recommended Architectural Stack</span>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {generatedProposal.recommendedTechStack.map((tech, idx) => (
                      <span
                        key={idx}
                        className="px-2.5 py-1 rounded-lg bg-sky-950/80 border border-sky-800/40 text-xs font-mono text-sky-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Projected ROI */}
                <div className="p-5 rounded-2xl bg-[#030712] border border-sky-900/40 space-y-3">
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-zinc-400">
                    <TrendingUp className="w-4 h-4 text-emerald-400" />
                    <span>Commercial Impact & Signal Recovery</span>
                  </div>
                  <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed">
                    {generatedProposal.projectedROI}
                  </p>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="pt-6 border-t border-sky-900/40 flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <button
                    onClick={handleCopyProposal}
                    className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-sky-950/70 hover:bg-sky-900 text-sky-200 text-xs font-medium transition-all border border-sky-800/40"
                  >
                    {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copied ? 'Copied to Clipboard' : 'Copy Brief'}</span>
                  </button>

                  <button
                    onClick={handleDownload}
                    className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-sky-950/70 hover:bg-sky-900 text-sky-200 text-xs font-medium transition-all border border-sky-800/40"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Export JSON Deck</span>
                  </button>

                  <button
                    onClick={() => setGeneratedProposal(null)}
                    className="px-3.5 py-2 rounded-xl text-xs text-zinc-400 hover:text-zinc-200"
                  >
                    Reconfigure
                  </button>
                </div>

                <button
                  onClick={() => {
                    onClose();
                    onScheduleCall();
                  }}
                  className="flex items-center gap-2 px-6 py-2.5 rounded-full bg-gradient-to-r from-sky-400 to-sky-500 hover:from-sky-300 hover:to-sky-400 text-zinc-950 font-bold text-xs shadow-lg shadow-sky-500/20 transition-all"
                >
                  <Calendar className="w-4 h-4" />
                  <span>Book Strategy Call to Lock Scope</span>
                </button>
              </div>

            </div>
          )}

        </div>

      </div>

    </div>
  );
};

