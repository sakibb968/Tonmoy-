import React, { useState } from 'react';
import { 
  Calculator, 
  Sparkles, 
  ArrowUpRight, 
  Check, 
  Sliders, 
  ShieldCheck,
  Zap,
  DollarSign,
  Clock
} from 'lucide-react';

interface ProjectEstimatorProps {
  onExportEstimate: (estimate: {
    projectType: string;
    scale: string;
    timeline: string;
    addons: string[];
    estimatedCost: string;
    estimatedDuration: string;
  }) => void;
  onOpenAiProposal: () => void;
}

export const ProjectEstimator: React.FC<ProjectEstimatorProps> = ({
  onExportEstimate,
  onOpenAiProposal
}) => {
  const [projectType, setProjectType] = useState<'tracking' | 'shopify' | 'ads' | 'customweb' | 'software'>('tracking');
  const [projectScale, setProjectScale] = useState<'mvp' | 'scaleup' | 'enterprise'>('scaleup');
  const [urgency, setUrgency] = useState<'standard' | 'fast' | 'sprint'>('standard');
  const [selectedAddons, setSelectedAddons] = useState<string[]>([
    'Meta Conversions API (CAPI) & Deduplication',
    'Google Consent Mode v2 & GDPR Setup'
  ]);

  const typeBasePrices = {
    tracking: { name: 'Server-Side GTM & Meta CAPI', base: 3500, weeks: 2 },
    shopify: { name: 'Shopify Liquid 2.0 & Plus Web Dev', base: 6500, weeks: 3 },
    ads: { name: 'Meta & Google Ads Full-Funnel Scaling', base: 4500, weeks: 2 },
    customweb: { name: 'Custom Code Web Dev (React/TypeScript)', base: 8500, weeks: 4 },
    software: { name: 'Fullstack Software & Cloud Architecture', base: 12000, weeks: 5 }
  };

  const scaleMultipliers = {
    mvp: { name: 'Single Store / Starter', mult: 1.0, weeksAdd: 0 },
    scaleup: { name: 'High-Growth DTC / Multi-Market', mult: 1.4, weeksAdd: 1 },
    enterprise: { name: 'Enterprise Multi-Country', mult: 2.1, weeksAdd: 3 }
  };

  const urgencyFactors = {
    standard: { name: 'Standard Sprint (Recommended)', mult: 1.0, weeksMult: 1.0 },
    fast: { name: 'Priority Fast-Track (72-hour turnaround)', mult: 1.25, weeksMult: 0.75 },
    sprint: { name: 'Dedicated Engineering Sprint', mult: 1.5, weeksMult: 0.55 }
  };

  const availableAddons = [
    { id: 'Meta Conversions API (CAPI) & Deduplication', name: 'Meta CAPI Server-Side Deduplication & EMQ 9.0+', price: 1200 },
    { id: 'Google Consent Mode v2 & GDPR Setup', name: 'Google Consent Mode v2 & Cookiebot Compliance', price: 950 },
    { id: 'Google Enhanced Conversions & Offline Webhooks', name: 'Enhanced Conversions & Offline Lead Webhooks', price: 1100 },
    { id: 'Shopify Checkout Extensibility & Upsells', name: 'Shopify Checkout Extensibility & 1-Click Upsells', price: 1500 },
    { id: 'Looker Studio Real-Time Attribution Dashboard', name: 'Looker Studio Blended ROAS Attribution Dashboard', price: 850 },
    { id: 'Lighthouse 98+ Speed Optimization SLA', name: 'Core Web Vitals Pass & Lighthouse 98+ SLA', price: 1200 }
  ];

  const toggleAddon = (id: string) => {
    if (selectedAddons.includes(id)) {
      setSelectedAddons(selectedAddons.filter(item => item !== id));
    } else {
      setSelectedAddons([...selectedAddons, id]);
    }
  };

  // Compute estimate
  const currentBase = typeBasePrices[projectType];
  const currentScale = scaleMultipliers[projectScale];
  const currentUrgency = urgencyFactors[urgency];

  const addonsTotal = selectedAddons.reduce((sum, addonId) => {
    const found = availableAddons.find(a => a.id === addonId);
    return sum + (found ? found.price : 0);
  }, 0);

  const rawCost = (currentBase.base * currentScale.mult * currentUrgency.mult) + addonsTotal;
  const lowerCost = Math.round(rawCost * 0.95 / 250) * 250;
  const upperCost = Math.round(rawCost * 1.15 / 250) * 250;

  const rawWeeks = Math.max(1, Math.round((currentBase.weeks + currentScale.weeksAdd) * currentUrgency.weeksMult));
  const estimatedDuration = `${rawWeeks} – ${rawWeeks + 2} Weeks`;
  const estimatedCost = `$${lowerCost.toLocaleString()} – $${upperCost.toLocaleString()}`;

  const handleApplyToContact = () => {
    onExportEstimate({
      projectType: currentBase.name,
      scale: currentScale.name,
      timeline: currentUrgency.name,
      addons: selectedAddons,
      estimatedCost,
      estimatedDuration
    });
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="estimator" className="py-24 bg-[#030712] relative border-t border-sky-950/60">
      
      {/* Background glow in Sky Blue */}
      <div className="absolute top-1/2 right-10 w-[450px] h-[450px] bg-sky-500/10 rounded-full blur-3xl pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-950/80 border border-sky-800/60 text-sky-400 text-xs font-semibold uppercase tracking-wider">
            <Calculator className="w-3.5 h-3.5" />
            <span>Interactive Scope & Budget Calculator</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-extrabold text-white font-display tracking-tight leading-tight">
            Transparent pricing for{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-400 via-sky-300 to-white italic font-serif">
              tracking, ads & development.
            </span>
          </h2>

          <p className="text-zinc-400 text-base font-sans leading-relaxed">
            Configure your technical scope, tracking needs, Shopify/custom development, and delivery timeline for an instant estimate with zero obligation.
          </p>
        </div>

        {/* Calculator Frame */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Controls Config Column */}
          <div className="lg:col-span-7 space-y-8 bg-[#0b1528]/80 border border-sky-900/40 p-6 sm:p-8 rounded-3xl backdrop-blur-md">
            
            {/* Step 1: Project Archetype */}
            <div className="space-y-3">
              <label className="text-xs font-bold uppercase tracking-wider text-sky-300 block">
                1. Select Primary Service Discipline
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {(Object.keys(typeBasePrices) as Array<keyof typeof typeBasePrices>).map((key) => {
                  const item = typeBasePrices[key];
                  const isSelected = projectType === key;
                  return (
                    <button
                      key={key}
                      type="button"
                      onClick={() => setProjectType(key)}
                      className={`p-3.5 rounded-xl border text-left transition-all ${
                        isSelected
                          ? 'bg-sky-950/80 border-sky-400 text-sky-200 shadow-md shadow-sky-500/10'
                          : 'bg-[#030712]/70 border-sky-950 text-zinc-300 hover:border-sky-800/80'
                      }`}
                    >
                      <div className="font-bold text-xs font-display text-white">{item.name}</div>
                      <div className="text-[11px] text-sky-400/80 mt-0.5">Base from ${item.base.toLocaleString()}</div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 2: Scale & Maturity */}
            <div className="space-y-3">
              <label className="text-xs font-bold uppercase tracking-wider text-sky-300 block">
                2. Store & Business Scale
              </label>
              <div className="grid grid-cols-3 gap-2.5">
                {(Object.keys(scaleMultipliers) as Array<keyof typeof scaleMultipliers>).map((key) => {
                  const scale = scaleMultipliers[key];
                  const isSelected = projectScale === key;
                  return (
                    <button
                      key={key}
                      type="button"
                      onClick={() => setProjectScale(key)}
                      className={`p-3 rounded-xl border text-center transition-all ${
                        isSelected
                          ? 'bg-sky-500 text-zinc-950 font-bold border-sky-400 shadow-md shadow-sky-500/20'
                          : 'bg-[#030712]/70 border-sky-950 text-zinc-400 hover:text-zinc-200'
                      }`}
                    >
                      <div className="text-xs font-display font-semibold">{scale.name}</div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 3: Timeline Urgency */}
            <div className="space-y-3">
              <label className="text-xs font-bold uppercase tracking-wider text-sky-300 block">
                3. Deployment Velocity & Turnaround
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                {(Object.keys(urgencyFactors) as Array<keyof typeof urgencyFactors>).map((key) => {
                  const factor = urgencyFactors[key];
                  const isSelected = urgency === key;
                  return (
                    <button
                      key={key}
                      type="button"
                      onClick={() => setUrgency(key)}
                      className={`p-3 rounded-xl border text-center transition-all ${
                        isSelected
                          ? 'bg-sky-950/90 border-sky-400 text-sky-300 font-bold'
                          : 'bg-[#030712]/70 border-sky-950 text-zinc-400 hover:text-zinc-200'
                      }`}
                    >
                      <div className="text-xs font-display">{factor.name}</div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 4: Add-ons */}
            <div className="space-y-3">
              <label className="text-xs font-bold uppercase tracking-wider text-sky-300 block">
                4. Select Tracking & Development Add-ons
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {availableAddons.map((addon) => {
                  const isChecked = selectedAddons.includes(addon.id);
                  return (
                    <div
                      key={addon.id}
                      onClick={() => toggleAddon(addon.id)}
                      className={`p-3 rounded-xl border cursor-pointer flex items-center justify-between transition-all ${
                        isChecked
                          ? 'bg-sky-950/60 border-sky-400/80 text-sky-100 shadow-sm'
                          : 'bg-[#030712]/60 border-sky-950 text-zinc-400 hover:border-sky-800/60'
                      }`}
                    >
                      <div className="flex items-center gap-2.5 pr-2">
                        <div className={`w-4 h-4 rounded flex items-center justify-center text-[10px] border ${
                          isChecked ? 'bg-sky-400 border-sky-400 text-zinc-950 font-bold' : 'border-zinc-700 bg-zinc-900'
                        }`}>
                          {isChecked && <Check className="w-3 h-3 stroke-[3]" />}
                        </div>
                        <span className="text-xs font-medium text-zinc-200">{addon.name}</span>
                      </div>
                      <span className="text-[11px] font-mono text-sky-400/90 shrink-0">
                        +${addon.price.toLocaleString()}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

          </div>

          {/* Real-time Summary Card Column */}
          <div className="lg:col-span-5 rounded-3xl bg-gradient-to-b from-[#0b1528] to-[#030712] border border-sky-500/40 p-6 sm:p-8 space-y-6 shadow-2xl shadow-sky-950/50 sticky top-28 backdrop-blur-md">
            
            <div className="flex items-center justify-between pb-4 border-b border-sky-900/40">
              <div className="flex items-center gap-2 text-xs font-bold text-sky-400 uppercase tracking-wider">
                <Sparkles className="w-4 h-4" />
                <span>Scope Output Estimate</span>
              </div>
              <span className="text-[11px] font-mono text-sky-300/70 bg-sky-950/60 px-2 py-0.5 rounded border border-sky-800/40">SkyUp Live Engine</span>
            </div>

            {/* Price & Duration Big Display */}
            <div className="space-y-4">
              <div className="p-5 rounded-2xl bg-[#030712] border border-sky-900/50 text-center space-y-1">
                <div className="text-xs font-semibold text-zinc-400 uppercase tracking-wider">
                  Estimated Investment Range
                </div>
                <div className="text-3xl sm:text-4xl font-black text-sky-400 font-display">
                  {estimatedCost}
                </div>
                <div className="text-xs text-zinc-400 font-mono">
                  Guaranteed signal recovery • 100% fixed-scope deliverables
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="p-3.5 rounded-xl bg-[#030712] border border-sky-900/40 text-center">
                  <div className="text-[10px] text-zinc-400 uppercase font-semibold">Delivery Timeline</div>
                  <div className="text-base font-bold text-zinc-100 font-display mt-0.5">{estimatedDuration}</div>
                </div>

                <div className="p-3.5 rounded-xl bg-[#030712] border border-sky-900/40 text-center">
                  <div className="text-[10px] text-zinc-400 uppercase font-semibold">Selected Add-ons</div>
                  <div className="text-base font-bold text-sky-400 font-display mt-0.5">{selectedAddons.length} Modules</div>
                </div>
              </div>
            </div>

            {/* Summary details */}
            <div className="space-y-2 text-xs text-zinc-300 pt-2 border-t border-sky-900/30">
              <div className="flex justify-between py-1">
                <span className="text-zinc-400">Practice Area:</span>
                <span className="font-semibold text-white">{currentBase.name}</span>
              </div>
              <div className="flex justify-between py-1">
                <span className="text-zinc-400">Scale Tier:</span>
                <span className="font-semibold text-white">{currentScale.name}</span>
              </div>
              <div className="flex justify-between py-1">
                <span className="text-zinc-400">Pacing:</span>
                <span className="font-semibold text-white">{currentUrgency.name}</span>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="space-y-3 pt-4 border-t border-sky-900/40">
              <button
                type="button"
                onClick={handleApplyToContact}
                className="w-full flex items-center justify-center gap-2 py-3.5 rounded-full bg-gradient-to-r from-sky-400 to-sky-500 hover:from-sky-300 hover:to-sky-400 text-zinc-950 font-bold text-xs shadow-xl shadow-sky-500/20 transition-all hover:scale-[1.02]"
                id="estimator-apply-btn"
              >
                <span>Export Estimate to Contact Form</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={onOpenAiProposal}
                className="w-full flex items-center justify-center gap-2 py-3 rounded-full bg-[#030712] hover:bg-sky-950/60 text-sky-300 border border-sky-700/60 font-semibold text-xs transition-all hover:scale-[1.02]"
                id="estimator-ai-proposal-btn"
              >
                <Sparkles className="w-3.5 h-3.5 text-sky-400" />
                <span>Generate Bespoke AI Proposal</span>
              </button>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};

