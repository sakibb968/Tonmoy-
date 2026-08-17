import React from 'react';

export const BrandMarquee: React.FC = () => {
  const brands = [
    { name: 'GOOGLE TAG MANAGER', category: 'Tracking' },
    { name: 'GA4 ANALYTICS', category: 'Measurement' },
    { name: 'META CAPI', category: 'Conversions' },
    { name: 'GOOGLE ADS', category: 'PPC & Search' },
    { name: 'META ADS', category: 'Paid Social' },
    { name: 'SHOPIFY PLUS', category: 'E-Commerce' },
    { name: 'SERVER-SIDE GTM', category: 'Cloud Telemetry' },
    { name: 'STAPE.IO / GCP', category: 'Server Infra' },
    { name: 'REACT & NEXT.JS', category: 'Custom Web' },
    { name: 'KLAVIYO', category: 'Retention' }
  ];

  return (
    <div className="py-10 bg-[#030712] border-y border-sky-950/60 overflow-hidden relative">
      <div className="max-w-7xl mx-auto px-4 mb-4 text-center">
        <span className="text-[11px] font-semibold tracking-widest uppercase text-sky-400/80 font-mono">
          Engineered for scale across enterprise tracking ecosystems & ad platforms
        </span>
      </div>

      {/* Infinite Scrolling Ticker */}
      <div className="flex items-center space-x-8 animate-marquee whitespace-nowrap opacity-85 hover:opacity-100 transition-opacity">
        {[...brands, ...brands].map((brand, idx) => (
          <div 
            key={`${brand.name}-${idx}`} 
            className="inline-flex items-center gap-3 px-5 py-2 rounded-xl bg-[#0b1528] border border-sky-900/40 group hover:border-sky-400/60 transition-colors"
          >
            <span className="text-sm sm:text-base font-extrabold tracking-wider text-zinc-200 font-display group-hover:text-sky-400 transition-colors">
              {brand.name}
            </span>
            <span className="text-[10px] uppercase font-mono px-2 py-0.5 rounded bg-sky-950 text-sky-300 border border-sky-900/60">
              {brand.category}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

