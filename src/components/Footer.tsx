import React, { useState, useEffect } from 'react';
import { 
  ArrowUp, 
  Sparkles, 
  Mail, 
  Check, 
  Github, 
  Twitter, 
  Linkedin, 
  Globe, 
  Layers,
  Activity,
  Send
} from 'lucide-react';

export const Footer: React.FC = () => {
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [times, setTimes] = useState({
    sf: '',
    london: '',
    singapore: ''
  });

  useEffect(() => {
    const updateTimes = () => {
      const now = new Date();
      setTimes({
        sf: now.toLocaleTimeString('en-US', { timeZone: 'America/Los_Angeles', hour: '2-digit', minute: '2-digit' }),
        london: now.toLocaleTimeString('en-GB', { timeZone: 'Europe/London', hour: '2-digit', minute: '2-digit' }),
        singapore: now.toLocaleTimeString('en-SG', { timeZone: 'Asia/Singapore', hour: '2-digit', minute: '2-digit' })
      });
    };

    updateTimes();
    const interval = setInterval(updateTimes, 30000);
    return () => clearInterval(interval);
  }, []);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail) return;
    setSubscribed(true);
    setTimeout(() => {
      setNewsletterEmail('');
    }, 2500);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#02050e] text-zinc-400 border-t border-sky-950/80 pt-16 pb-12 relative overflow-hidden">
      
      {/* Background radial highlight */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[300px] bg-sky-500/[0.04] rounded-full blur-3xl pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        
        {/* Top Footer Bento: Studio Locations & Newsletter */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          
          {/* Studio Brand & Manifesto */}
          <div className="md:col-span-4 space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-sky-400 to-sky-200 p-[1px]">
                <div className="w-full h-full bg-[#030712] rounded-[11px] flex items-center justify-center">
                  <span className="font-extrabold text-base text-sky-400 font-display">S</span>
                </div>
              </div>
              <span className="font-bold text-lg text-white tracking-tight font-display">
                SKYUP GROWTH & DEV
              </span>
            </div>

            <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed font-sans max-w-sm">
              Engineering full-funnel server-side telemetry, GA4 analytics, high-yield Meta/Google ads management, 
              Shopify e-commerce development, and bespoke full-stack software.
            </p>

            <div className="text-[11px] font-mono text-zinc-500 pt-2">
              © {new Date().getFullYear()} SkyUp Agency LLC. All rights reserved.
            </div>
          </div>

          {/* Studio Global Clocks */}
          <div className="md:col-span-4 space-y-4">
            <h4 className="text-xs font-bold uppercase tracking-wider text-sky-300">
              Operations & Engineering Hubs
            </h4>

            <div className="space-y-2.5">
              <div className="p-3 rounded-xl bg-[#0b1528] border border-sky-900/40 flex items-center justify-between text-xs">
                <div>
                  <span className="font-semibold text-zinc-200 block">San Francisco</span>
                  <span className="text-[11px] text-zinc-400">Tracking & Ad Strategy HQ</span>
                </div>
                <span className="font-mono text-sky-400 font-bold bg-[#030712] px-2 py-0.5 rounded border border-sky-900/60">
                  {times.sf || 'PST'}
                </span>
              </div>

              <div className="p-3 rounded-xl bg-[#0b1528] border border-sky-900/40 flex items-center justify-between text-xs">
                <div>
                  <span className="font-semibold text-zinc-200 block">London</span>
                  <span className="text-[11px] text-zinc-400">European Growth Hub</span>
                </div>
                <span className="font-mono text-sky-400 font-bold bg-[#030712] px-2 py-0.5 rounded border border-sky-900/60">
                  {times.london || 'GMT'}
                </span>
              </div>

              <div className="p-3 rounded-xl bg-[#0b1528] border border-sky-900/40 flex items-center justify-between text-xs">
                <div>
                  <span className="font-semibold text-zinc-200 block">Singapore</span>
                  <span className="text-[11px] text-zinc-400">APAC Cloud Telemetry</span>
                </div>
                <span className="font-mono text-sky-400 font-bold bg-[#030712] px-2 py-0.5 rounded border border-sky-900/60">
                  {times.singapore || 'SGT'}
                </span>
              </div>
            </div>
          </div>

          {/* Newsletter / Insights Subscription */}
          <div className="md:col-span-4 space-y-4">
            <h4 className="text-xs font-bold uppercase tracking-wider text-sky-300">
              Tracking & ROAS Engineering Dispatch
            </h4>
            <p className="text-xs text-zinc-400 font-sans leading-relaxed">
              Bi-weekly engineering breakdowns on Server-Side GTM, iOS attribution fixes, Shopify liquid speed, and ad algorithms.
            </p>

            <form onSubmit={handleSubscribe} className="space-y-2">
              <div className="relative">
                <input
                  type="email"
                  required
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  placeholder="marketing@yourbrand.com"
                  className="w-full pl-3.5 pr-24 py-2.5 rounded-xl bg-[#0b1528] border border-sky-900/50 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-sky-400"
                />
                <button
                  type="submit"
                  className="absolute right-1 top-1 bottom-1 px-3.5 rounded-lg bg-gradient-to-r from-sky-400 to-sky-500 hover:from-sky-300 hover:to-sky-400 text-zinc-950 font-bold text-xs transition-all shadow"
                >
                  {subscribed ? <Check className="w-4 h-4" /> : 'Subscribe'}
                </button>
              </div>
              {subscribed && (
                <div className="text-[11px] text-emerald-400 font-medium">
                  Subscribed! Welcome to the SkyUp Intelligence Dispatch.
                </div>
              )}
            </form>
          </div>

        </div>

        {/* Bottom Bar: Links & Back to Top */}
        <div className="pt-8 border-t border-sky-950/70 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
          
          <div className="flex flex-wrap items-center gap-6 text-zinc-400">
            <a href="#services" className="hover:text-sky-400 transition-colors">Services</a>
            <a href="#portfolio" className="hover:text-sky-400 transition-colors">Case Studies</a>
            <a href="#estimator" className="hover:text-sky-400 transition-colors">Scope Estimator</a>
            <a href="#testimonials" className="hover:text-sky-400 transition-colors">Testimonials</a>
            <a href="#contact" className="hover:text-sky-400 transition-colors">Get an Audit</a>
          </div>

          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <a 
                href="https://github.com" 
                target="_blank" 
                rel="noreferrer" 
                className="p-2 rounded-lg bg-[#0b1528] hover:bg-sky-950 border border-sky-900/40 text-zinc-400 hover:text-white transition-colors"
                aria-label="GitHub"
              >
                <Github className="w-4 h-4" />
              </a>
              <a 
                href="https://twitter.com" 
                target="_blank" 
                rel="noreferrer" 
                className="p-2 rounded-lg bg-[#0b1528] hover:bg-sky-950 border border-sky-900/40 text-zinc-400 hover:text-white transition-colors"
                aria-label="Twitter"
              >
                <Twitter className="w-4 h-4" />
              </a>
              <a 
                href="https://linkedin.com" 
                target="_blank" 
                rel="noreferrer" 
                className="p-2 rounded-lg bg-[#0b1528] hover:bg-sky-950 border border-sky-900/40 text-zinc-400 hover:text-white transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-4 h-4" />
              </a>
            </div>

            <button
              onClick={scrollToTop}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#0b1528] hover:bg-sky-900 border border-sky-900/60 text-zinc-300 hover:text-sky-400 transition-colors"
              title="Back to Top"
            >
              <span>Top</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>

        </div>

      </div>
    </footer>
  );
};

