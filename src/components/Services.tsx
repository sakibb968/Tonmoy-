import React, { useState } from 'react';
import { 
  Code2, 
  Sparkles, 
  Palette, 
  ShoppingBag, 
  CheckCircle2, 
  ArrowUpRight, 
  Cpu, 
  Layers,
  Zap
} from 'lucide-react';
import { SERVICES_DATA } from '../data/servicesData';
import { ServiceItem } from '../types';

interface ServicesProps {
  onSelectService: (serviceName: string) => void;
}

export const Services: React.FC<ServicesProps> = ({ onSelectService }) => {
  const [activeServiceId, setActiveServiceId] = useState<string>(SERVICES_DATA[0].id);

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Code2': return <Code2 className="w-5 h-5" />;
      case 'Sparkles': return <Sparkles className="w-5 h-5" />;
      case 'Palette': return <Palette className="w-5 h-5" />;
      case 'ShoppingBag': return <ShoppingBag className="w-5 h-5" />;
      default: return <Layers className="w-5 h-5" />;
    }
  };

  const handleInquireService = (title: string) => {
    onSelectService(title);
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const activeService = SERVICES_DATA.find(s => s.id === activeServiceId) || SERVICES_DATA[0];

  return (
    <section id="services" className="py-24 bg-zinc-950 relative border-t border-zinc-850">
      
      {/* Background ambient lighting */}
      <div className="absolute top-1/3 right-1/4 w-[400px] h-[400px] bg-amber-500/5 rounded-full blur-3xl pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-950/50 border border-amber-800/60 text-amber-400 text-xs font-semibold uppercase tracking-wider">
            <Cpu className="w-3.5 h-3.5" />
            <span>Capabilities & Core Practices</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-extrabold text-zinc-100 font-display tracking-tight leading-tight">
            Full-spectrum digital craftsmanship{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 to-amber-100 italic font-serif">
              under one roof.
            </span>
          </h2>

          <p className="text-zinc-400 text-base font-sans leading-relaxed">
            From zero-to-one product architecture to hyper-scale cloud deployments, 
            we eliminate friction between visionary design and flawless execution.
          </p>
        </div>

        {/* Services Showcase: Tabbed Interactive Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Service Selector List */}
          <div className="lg:col-span-5 space-y-3">
            {SERVICES_DATA.map((service) => {
              const isActive = activeServiceId === service.id;
              return (
                <div
                  key={service.id}
                  onClick={() => setActiveServiceId(service.id)}
                  className={`p-5 sm:p-6 rounded-2xl border cursor-pointer transition-all duration-200 ${
                    isActive
                      ? 'bg-zinc-900 border-amber-500/60 shadow-xl shadow-amber-500/5 translate-x-1 sm:translate-x-2'
                      : 'bg-zinc-950/60 border-zinc-800/80 hover:bg-zinc-900/40 hover:border-zinc-700'
                  }`}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-center gap-3.5">
                      <div className={`w-10 h-10 rounded-xl flex items-center justify-center transition-colors ${
                        isActive
                          ? 'bg-amber-400 text-zinc-950 font-bold'
                          : 'bg-zinc-900 border border-zinc-800 text-zinc-400'
                      }`}>
                        {getIcon(service.iconName)}
                      </div>
                      <div>
                        <h3 className={`text-base font-bold font-display ${
                          isActive ? 'text-zinc-100' : 'text-zinc-300'
                        }`}>
                          {service.title}
                        </h3>
                        <p className="text-xs text-zinc-500 line-clamp-1 mt-0.5">
                          {service.subtitle}
                        </p>
                      </div>
                    </div>

                    <div className="text-right shrink-0">
                      <span className="text-[11px] font-mono font-semibold text-amber-400 block">
                        From {service.startingPrice}
                      </span>
                      <span className="text-[10px] text-zinc-500 font-mono">
                        {service.timeline}
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Right Column: Active Service Detailed Dossier */}
          <div className="lg:col-span-7 rounded-3xl bg-zinc-900/90 border border-zinc-800 p-6 sm:p-8 space-y-6 shadow-2xl">
            
            <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-zinc-800">
              <div className="flex items-center gap-2 text-xs font-semibold text-amber-400">
                <Zap className="w-4 h-4" />
                <span>Practice Dossier & Deliverables</span>
              </div>

              <div className="flex items-center gap-2">
                <span className="text-xs font-mono text-zinc-400">
                  Est. Delivery: <strong className="text-zinc-200">{activeService.timeline}</strong>
                </span>
              </div>
            </div>

            {/* Description */}
            <div className="space-y-2">
              <h3 className="text-2xl font-bold text-zinc-100 font-display">
                {activeService.title}
              </h3>
              <p className="text-sm sm:text-base text-zinc-300 font-sans leading-relaxed">
                {activeService.description}
              </p>
            </div>

            {/* Key Deliverables */}
            <div className="space-y-3 pt-2">
              <h4 className="text-xs font-bold uppercase tracking-wider text-zinc-400">
                Included Deliverables
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {activeService.deliverables.map((deliv, idx) => (
                  <div key={idx} className="flex items-start gap-2 p-2.5 rounded-xl bg-zinc-950 border border-zinc-800/80 text-xs text-zinc-300">
                    <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                    <span>{deliv}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Technology Stack */}
            <div className="space-y-2.5 pt-2">
              <h4 className="text-xs font-bold uppercase tracking-wider text-zinc-400">
                Core Technologies & Frameworks
              </h4>
              <div className="flex flex-wrap gap-2">
                {activeService.techStack.map((tech, idx) => (
                  <span
                    key={idx}
                    className="px-3 py-1.5 rounded-lg bg-zinc-950 border border-zinc-800 text-xs font-mono text-zinc-300 hover:border-amber-500/40 transition-colors"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Bottom Action */}
            <div className="pt-6 border-t border-zinc-800 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="text-xs text-zinc-400">
                Starting at <strong className="text-amber-400 font-mono">{activeService.startingPrice}</strong> • Tier 1 SLA
              </div>

              <button
                onClick={() => handleInquireService(activeService.title)}
                className="w-full sm:w-auto flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-amber-400 hover:bg-amber-300 text-zinc-950 font-bold text-xs shadow-lg shadow-amber-400/20 transition-all hover:scale-[1.02]"
              >
                <span>Inquire About {activeService.title.split(' ')[0]}</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
