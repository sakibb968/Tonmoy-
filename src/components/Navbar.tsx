import React, { useState, useEffect } from 'react';
import { 
  Sparkles, 
  ArrowUpRight, 
  Calendar, 
  Menu, 
  X, 
  Layers, 
  FolderKanban, 
  MessageSquareQuote, 
  Calculator,
  Mail,
  Zap
} from 'lucide-react';

interface NavbarProps {
  onOpenConsultation: () => void;
  onOpenAiProposal: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ 
  onOpenConsultation, 
  onOpenAiProposal 
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);

      // Calculate scroll progress percentage
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (totalHeight > 0) {
        const progress = (window.scrollY / totalHeight) * 100;
        setScrollProgress(Math.min(100, Math.max(0, progress)));
      }

      const sections = ['hero', 'services', 'portfolio', 'estimator', 'testimonials', 'process', 'contact'];
      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 200 && rect.bottom >= 200) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Services', href: '#services', id: 'services' },
    { name: 'Portfolio', href: '#portfolio', id: 'portfolio' },
    { name: 'Estimator', href: '#estimator', id: 'estimator' },
    { name: 'Testimonials', href: '#testimonials', id: 'testimonials' },
    { name: 'Process', href: '#process', id: 'process' },
    { name: 'Contact', href: '#contact', id: 'contact' },
  ];

  return (
    <>
      {/* Top Scroll Progress Indicator */}
      <div 
        id="scroll-progress-container"
        className="fixed top-0 left-0 right-0 z-[60] h-[3px] bg-zinc-900/40 pointer-events-none"
        aria-hidden="true"
      >
        <div 
          id="scroll-progress-bar"
          className="h-full bg-gradient-to-r from-sky-600 via-sky-400 to-cyan-300 transition-[width] duration-100 ease-out shadow-[0_0_10px_rgba(56,189,248,0.85)] relative"
          style={{ width: `${scrollProgress}%` }}
        >
          {scrollProgress > 0 && scrollProgress < 100 && (
            <div className="absolute right-0 top-1/2 -translate-y-1/2 w-1.5 h-1.5 rounded-full bg-white shadow-[0_0_6px_#38bdf8]" />
          )}
        </div>
      </div>

      <header 
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled 
            ? 'bg-[#030712]/90 backdrop-blur-xl border-b border-sky-950/80 py-3 shadow-2xl shadow-black/60' 
            : 'bg-transparent py-5'
        }`}
      >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        
        {/* Brand Logo */}
        <a 
          href="#hero" 
          className="flex items-center gap-2.5 group focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 rounded-lg p-1"
          id="nav-brand-logo"
        >
          <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-sky-500 via-sky-400 to-cyan-200 p-[1px] shadow-lg shadow-sky-500/20 group-hover:shadow-sky-500/40 transition-all duration-300">
            <div className="w-full h-full bg-[#030712] rounded-[11px] flex items-center justify-center">
              <span className="font-extrabold text-lg text-transparent bg-clip-text bg-gradient-to-r from-sky-300 to-white font-display">
                S
              </span>
            </div>
          </div>
          <div className="flex flex-col">
            <div className="flex items-center gap-2">
              <span className="font-bold text-lg tracking-tight text-white font-display">
                SKYUP
              </span>
              <span className="inline-flex items-center gap-1 text-[10px] uppercase font-semibold tracking-wider text-sky-400 bg-sky-950/90 border border-sky-800/60 px-2 py-0.5 rounded-full">
                <span className="w-1.5 h-1.5 rounded-full bg-sky-400 animate-pulse"></span>
                Growth & Dev
              </span>
            </div>
          </div>
        </a>

        {/* Desktop Navigation Links */}
        <nav className="hidden lg:flex items-center gap-1 bg-[#0b1528]/90 border border-sky-900/50 rounded-full px-4 py-1.5 shadow-inner">
          {navLinks.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.name}
                href={link.href}
                className={`px-3.5 py-1.5 text-xs font-medium rounded-full transition-all duration-200 ${
                  isActive 
                    ? 'text-zinc-950 bg-sky-400 font-bold shadow-sm' 
                    : 'text-zinc-300 hover:text-white hover:bg-sky-900/40'
                }`}
              >
                {link.name}
              </a>
            );
          })}
        </nav>

        {/* Action CTAs */}
        <div className="hidden sm:flex items-center gap-3">
          <button
            onClick={onOpenAiProposal}
            className="flex items-center gap-1.5 text-xs font-semibold text-sky-300 bg-sky-950/80 hover:bg-sky-900/80 border border-sky-800/70 px-3.5 py-2 rounded-full transition-all duration-200 hover:border-sky-500 hover:scale-[1.02]"
            id="nav-ai-proposal-btn"
            title="Instant AI Growth Scope Generator"
          >
            <Sparkles className="w-3.5 h-3.5 text-sky-400 animate-spin-slow" />
            <span>AI Scope Builder</span>
          </button>

          <button
            onClick={onOpenConsultation}
            className="flex items-center gap-1.5 text-xs font-medium text-zinc-300 hover:text-white bg-[#0b1528] hover:bg-sky-950 border border-sky-900/60 px-3.5 py-2 rounded-full transition-all duration-200 hover:scale-[1.02]"
            id="nav-book-call-btn"
          >
            <Calendar className="w-3.5 h-3.5 text-sky-400" />
            <span>Free Audit Call</span>
          </button>

          <a
            href="#contact"
            className="flex items-center gap-1.5 text-xs font-bold text-zinc-950 bg-gradient-to-r from-sky-400 to-sky-500 hover:from-sky-300 hover:to-sky-400 px-4 py-2 rounded-full shadow-lg shadow-sky-500/25 hover:shadow-sky-500/35 transition-all duration-200 hover:scale-[1.02]"
            id="nav-get-in-touch-btn"
          >
            <span>Start Project</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>

        {/* Mobile Menu Toggle */}
        <div className="flex sm:hidden items-center gap-2">
          <button
            onClick={onOpenAiProposal}
            className="p-2 text-sky-400 bg-sky-950/80 border border-sky-800/60 rounded-lg"
            aria-label="AI Proposal"
          >
            <Sparkles className="w-4 h-4" />
          </button>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 text-zinc-300 hover:text-white bg-[#0b1528] border border-sky-900/60 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-400"
            aria-label="Toggle menu"
            id="nav-mobile-toggle"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="sm:hidden bg-[#030712]/95 border-b border-sky-950 px-4 py-6 mt-3 space-y-4 shadow-2xl backdrop-blur-2xl animate-in slide-in-from-top duration-200">
          <div className="grid grid-cols-2 gap-2">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="px-4 py-2.5 text-sm font-medium text-zinc-300 hover:text-sky-300 bg-[#0b1528] border border-sky-900/50 rounded-xl"
              >
                {link.name}
              </a>
            ))}
          </div>

          <div className="pt-2 border-t border-sky-950 flex flex-col gap-2.5">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenAiProposal();
              }}
              className="w-full flex items-center justify-center gap-2 py-2.5 text-sm font-semibold text-sky-300 bg-sky-950/60 border border-sky-800/80 rounded-xl"
            >
              <Sparkles className="w-4 h-4 text-sky-400" />
              <span>Instant AI Growth & Scope Generator</span>
            </button>

            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenConsultation();
              }}
              className="w-full flex items-center justify-center gap-2 py-2.5 text-sm font-semibold text-zinc-200 bg-[#0b1528] border border-sky-900/60 rounded-xl"
            >
              <Calendar className="w-4 h-4 text-sky-400" />
              <span>Schedule 30-Min Technical Audit</span>
            </button>

            <a
              href="#contact"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full flex items-center justify-center gap-2 py-3 text-sm font-bold text-zinc-950 bg-gradient-to-r from-sky-400 to-sky-500 hover:from-sky-300 hover:to-sky-400 rounded-xl shadow-lg shadow-sky-500/20"
            >
              <span>Get In Touch / Brief Us</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      )}
    </header>
    </>
  );
};
