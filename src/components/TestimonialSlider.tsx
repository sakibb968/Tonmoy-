import React, { useState, useEffect, useRef } from 'react';
import { 
  Quote, 
  ChevronLeft, 
  ChevronRight, 
  Star, 
  CheckCircle2, 
  Play, 
  Pause, 
  Sparkles, 
  MessageSquarePlus, 
  TrendingUp,
  X,
  Volume2
} from 'lucide-react';
import { TESTIMONIALS_DATA } from '../data/testimonialsData';
import { Testimonial } from '../types';
import { ReviewModal } from './ReviewModal';

export const TestimonialSlider: React.FC = () => {
  const [testimonials, setTestimonials] = useState<Testimonial[]>(TESTIMONIALS_DATA);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const [isReviewModalOpen, setIsReviewModalOpen] = useState(false);
  const [activeVideoModal, setActiveVideoModal] = useState<Testimonial | null>(null);
  const autoPlayRef = useRef<NodeJS.Timeout | null>(null);

  const total = testimonials.length;

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % total);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + total) % total);
  };

  useEffect(() => {
    if (isAutoPlaying) {
      autoPlayRef.current = setInterval(() => {
        nextSlide();
      }, 6000);
    } else if (autoPlayRef.current) {
      clearInterval(autoPlayRef.current);
    }
    return () => {
      if (autoPlayRef.current) clearInterval(autoPlayRef.current);
    };
  }, [isAutoPlaying, currentIndex, total]);

  const handleAddReview = (newReviewData: {
    clientName: string;
    clientRole: string;
    company: string;
    rating: number;
    quote: string;
    projectScope: string;
  }) => {
    const newTestimonial: Testimonial = {
      id: `user-rev-${Date.now()}`,
      clientName: newReviewData.clientName,
      clientRole: newReviewData.clientRole,
      company: newReviewData.company,
      avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=400&q=80',
      logo: newReviewData.company.toUpperCase(),
      rating: newReviewData.rating,
      quote: newReviewData.quote,
      projectScope: newReviewData.projectScope,
      impactMetric: 'Verified 5.0 Star Client Review',
      verified: true,
      date: 'Just Now',
      industry: 'Verified Client'
    };

    setTestimonials([newTestimonial, ...testimonials]);
    setCurrentIndex(0);
  };

  const current = testimonials[currentIndex];

  return (
    <section id="testimonials" className="py-24 bg-zinc-950 relative overflow-hidden border-t border-zinc-850">
      
      {/* Subtle background glow */}
      <div className="absolute -bottom-24 right-10 w-[500px] h-[500px] bg-amber-500/5 rounded-full blur-3xl pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-6">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-950/50 border border-amber-800/60 text-amber-400 text-xs font-semibold uppercase tracking-wider">
              <Quote className="w-3.5 h-3.5" />
              <span>Client Endorsements & Proof</span>
            </div>

            <h2 className="text-3xl sm:text-5xl font-extrabold text-zinc-100 font-display tracking-tight leading-tight">
              Trusted by founders who{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 to-amber-100 italic font-serif">
                demand excellence.
              </span>
            </h2>

            <p className="text-zinc-400 text-base font-sans leading-relaxed">
              Real testimonials and measurable commercial outcomes from executives, 
              CTOs, and founders we have partnered with.
            </p>
          </div>

          {/* Quick Review Modal Button & Slider Stats */}
          <div className="flex flex-wrap items-center gap-3">
            <button
              onClick={() => setIsReviewModalOpen(true)}
              className="flex items-center gap-2 px-4 py-2.5 rounded-full bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-zinc-300 hover:text-amber-400 text-xs font-semibold shadow-sm transition-all"
              id="testimonial-submit-review-btn"
            >
              <MessageSquarePlus className="w-4 h-4 text-amber-400" />
              <span>Leave Verified Review</span>
            </button>

            <div className="flex items-center gap-1 bg-zinc-900 border border-zinc-800 rounded-full px-3 py-1.5 text-xs text-zinc-400">
              <span className="flex text-amber-400">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                ))}
              </span>
              <span className="font-bold text-zinc-100 ml-1 font-mono">5.0</span>
              <span className="text-zinc-500 font-mono">/ 5.0 Rating</span>
            </div>
          </div>
        </div>

        {/* Main Slider Card Container */}
        <div 
          className="relative rounded-3xl bg-zinc-900/90 border border-zinc-800 p-6 sm:p-10 lg:p-14 shadow-2xl overflow-hidden"
          onMouseEnter={() => setIsAutoPlaying(false)}
          onMouseLeave={() => setIsAutoPlaying(true)}
        >
          {/* Subtle Quote icon watermark */}
          <Quote className="w-48 h-48 text-amber-400/[0.03] absolute -right-10 -bottom-10 pointer-events-none" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            
            {/* Left Column: Client Avatar & Meta */}
            <div className="lg:col-span-4 flex flex-col items-center lg:items-start text-center lg:text-left space-y-4 border-b lg:border-b-0 lg:border-r border-zinc-800/80 pb-6 lg:pb-0 lg:pr-8">
              
              {/* Avatar Frame with Status */}
              <div className="relative group">
                <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-2xl overflow-hidden border-2 border-amber-500/40 p-1 bg-zinc-950 shadow-xl">
                  <img
                    src={current.avatar}
                    alt={current.clientName}
                    className="w-full h-full object-cover rounded-xl"
                  />
                </div>

                {current.videoDuration && (
                  <button
                    onClick={() => setActiveVideoModal(current)}
                    className="absolute -bottom-2 -right-2 px-2.5 py-1 rounded-full bg-amber-400 hover:bg-amber-300 text-zinc-950 text-[10px] font-extrabold flex items-center gap-1 shadow-lg transition-transform hover:scale-105"
                    title="Watch Video Review Snippet"
                  >
                    <Play className="w-2.5 h-2.5 fill-zinc-950" />
                    <span>{current.videoDuration}</span>
                  </button>
                )}
              </div>

              {/* Client Info */}
              <div className="space-y-1">
                <div className="flex items-center justify-center lg:justify-start gap-1.5">
                  <h4 className="text-lg font-bold text-zinc-100 font-display">
                    {current.clientName}
                  </h4>
                  {current.verified && (
                    <span title="Verified Client Partner">
                      <CheckCircle2 className="w-4 h-4 text-amber-400" />
                    </span>
                  )}
                </div>

                <div className="text-xs text-zinc-400 font-medium">
                  {current.clientRole}
                </div>

                <div className="text-xs font-mono font-semibold text-amber-400">
                  {current.company}
                </div>
              </div>

              {/* Scope & Industry Pills */}
              <div className="pt-2 flex flex-col gap-2 w-full max-w-xs">
                <div className="p-2.5 rounded-xl bg-zinc-950 border border-zinc-800/80 text-[11px] text-zinc-400">
                  <span className="text-zinc-500 block uppercase text-[9px] font-bold tracking-wider mb-0.5">
                    Engagement Scope
                  </span>
                  <strong className="text-zinc-200">{current.projectScope}</strong>
                </div>

                <div className="p-2.5 rounded-xl bg-amber-950/30 border border-amber-800/50 text-[11px] text-amber-300">
                  <span className="text-amber-500 block uppercase text-[9px] font-bold tracking-wider mb-0.5">
                    Verified Outcome
                  </span>
                  <strong>{current.impactMetric}</strong>
                </div>
              </div>

            </div>

            {/* Right Column: Quote & Testimonial Body */}
            <div className="lg:col-span-8 space-y-6 flex flex-col justify-between min-h-[260px]">
              
              {/* Star Rating & Industry */}
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-1 text-amber-400">
                  {[...Array(current.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                  ))}
                  <span className="text-xs font-mono font-bold text-zinc-300 ml-1.5">
                    5.0 Star Verified Review
                  </span>
                </div>

                <span className="text-xs font-mono text-zinc-500 px-3 py-1 rounded-full bg-zinc-950 border border-zinc-800">
                  {current.industry}
                </span>
              </div>

              {/* Main Quote */}
              <blockquote className="text-lg sm:text-2xl text-zinc-100 font-sans leading-relaxed font-normal">
                "{current.quote}"
              </blockquote>

              {/* Slider Bottom Controls */}
              <div className="pt-6 border-t border-zinc-800/80 flex flex-wrap items-center justify-between gap-4">
                
                {/* Dot Pagination */}
                <div className="flex items-center gap-2">
                  {testimonials.map((_, idx) => (
                    <button
                      key={idx}
                      onClick={() => setCurrentIndex(idx)}
                      className={`h-2.5 rounded-full transition-all duration-300 ${
                        currentIndex === idx
                          ? 'w-8 bg-amber-400'
                          : 'w-2.5 bg-zinc-700 hover:bg-zinc-500'
                      }`}
                      aria-label={`Go to slide ${idx + 1}`}
                    />
                  ))}
                  <span className="text-xs font-mono text-zinc-500 ml-2">
                    {currentIndex + 1} of {total}
                  </span>
                </div>

                {/* Arrow Controls & AutoPlay Toggle */}
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setIsAutoPlaying(!isAutoPlaying)}
                    className="p-2.5 rounded-full bg-zinc-950 border border-zinc-800 text-zinc-400 hover:text-zinc-200 transition-colors"
                    title={isAutoPlaying ? 'Pause autoplay' : 'Resume autoplay'}
                  >
                    {isAutoPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5 fill-current" />}
                  </button>

                  <button
                    onClick={prevSlide}
                    className="p-2.5 rounded-full bg-zinc-950 hover:bg-zinc-800 border border-zinc-800 text-zinc-300 hover:text-amber-400 transition-all hover:scale-105"
                    aria-label="Previous testimonial"
                    id="testimonial-prev-btn"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>

                  <button
                    onClick={nextSlide}
                    className="p-2.5 rounded-full bg-amber-400 hover:bg-amber-300 text-zinc-950 font-bold transition-all hover:scale-105 shadow-md shadow-amber-400/20"
                    aria-label="Next testimonial"
                    id="testimonial-next-btn"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>

              </div>

            </div>

          </div>

        </div>

        {/* Client Logos Row */}
        <div className="mt-12 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-4">
          {testimonials.map((t, idx) => (
            <div
              key={t.id}
              onClick={() => setCurrentIndex(idx)}
              className={`p-4 rounded-2xl border text-center cursor-pointer transition-all ${
                currentIndex === idx
                  ? 'bg-zinc-900 border-amber-500/60 shadow-lg shadow-amber-500/5'
                  : 'bg-zinc-950/60 border-zinc-800/80 hover:bg-zinc-900/40'
              }`}
            >
              <div className="font-extrabold text-sm tracking-wider text-zinc-300 font-display">
                {t.company}
              </div>
              <div className="text-[10px] text-zinc-500 font-mono mt-0.5">
                {t.clientName.split(' ')[0]}
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Review Modal */}
      <ReviewModal
        isOpen={isReviewModalOpen}
        onClose={() => setIsReviewModalOpen(false)}
        onAddReview={handleAddReview}
      />

      {/* Simulated Video Testimonial Modal */}
      {activeVideoModal && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-zinc-950/85 backdrop-blur-md flex items-center justify-center p-4">
          <div className="relative w-full max-w-2xl bg-zinc-900 border border-zinc-800 rounded-3xl shadow-2xl overflow-hidden p-6 space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-zinc-800">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-rose-500 animate-pulse"></span>
                <span className="text-xs font-bold uppercase tracking-wider text-zinc-300">
                  Video Case Study Snippet • {activeVideoModal.company}
                </span>
              </div>
              <button
                onClick={() => setActiveVideoModal(null)}
                className="p-1.5 text-zinc-400 hover:text-zinc-100 bg-zinc-800 rounded-full"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Video Player Mockup Frame */}
            <div className="relative aspect-video rounded-2xl overflow-hidden bg-zinc-950 border border-zinc-800 group flex items-center justify-center">
              <img
                src={activeVideoModal.avatar}
                alt={activeVideoModal.clientName}
                className="w-full h-full object-cover blur-sm opacity-40 scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/40 to-transparent" />
              
              <div className="absolute text-center p-6 space-y-3">
                <div className="w-16 h-16 rounded-full bg-amber-400 text-zinc-950 flex items-center justify-center mx-auto shadow-2xl hover:scale-110 transition-transform cursor-pointer">
                  <Play className="w-7 h-7 fill-zinc-950 ml-1" />
                </div>
                <div className="text-sm font-bold text-zinc-100 font-display">
                  Interview with {activeVideoModal.clientName} ({activeVideoModal.clientRole})
                </div>
                <div className="text-xs text-amber-300 font-mono">
                  {activeVideoModal.impactMetric}
                </div>
              </div>

              {/* Video Controls Bar Simulation */}
              <div className="absolute bottom-3 left-4 right-4 bg-zinc-900/90 backdrop-blur-md rounded-xl p-2.5 flex items-center justify-between border border-zinc-800 text-xs text-zinc-300">
                <div className="flex items-center gap-2">
                  <Volume2 className="w-4 h-4 text-amber-400" />
                  <div className="w-32 sm:w-64 h-1.5 bg-zinc-800 rounded-full overflow-hidden">
                    <div className="w-1/3 h-full bg-amber-400"></div>
                  </div>
                </div>
                <span className="font-mono text-[11px] text-zinc-400">0:34 / {activeVideoModal.videoDuration}</span>
              </div>
            </div>

            <p className="text-xs text-zinc-400 italic">
              "{activeVideoModal.quote}"
            </p>
          </div>
        </div>
      )}

    </section>
  );
};
