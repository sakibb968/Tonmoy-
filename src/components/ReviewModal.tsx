import React, { useState } from 'react';
import { X, Star, Sparkles, CheckCircle2, MessageSquare } from 'lucide-react';
import confetti from 'canvas-confetti';

interface ReviewModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAddReview: (review: {
    clientName: string;
    clientRole: string;
    company: string;
    rating: number;
    quote: string;
    projectScope: string;
  }) => void;
}

export const ReviewModal: React.FC<ReviewModalProps> = ({
  isOpen,
  onClose,
  onAddReview
}) => {
  if (!isOpen) return null;

  const [rating, setRating] = useState(5);
  const [hoverRating, setHoverRating] = useState(0);
  const [name, setName] = useState('');
  const [role, setRole] = useState('');
  const [company, setCompany] = useState('');
  const [scope, setScope] = useState('Server-Side GTM & Meta CAPI');
  const [quote, setQuote] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !quote || !company) return;

    onAddReview({
      clientName: name,
      clientRole: role || 'Founder & Executive',
      company,
      rating,
      quote,
      projectScope: scope
    });

    setSubmitted(true);
    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.6 }
    });

    setTimeout(() => {
      setSubmitted(false);
      onClose();
    }, 2000);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
      <div className="relative w-full max-w-lg bg-[#0b1528] border border-sky-900/60 rounded-3xl shadow-2xl p-6 sm:p-8 overflow-hidden">
        
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-sky-950">
          <div className="flex items-center gap-2 text-sky-400 text-xs font-semibold uppercase tracking-wider">
            <MessageSquare className="w-4 h-4" />
            <span>Submit Client Review</span>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-zinc-400 hover:text-white bg-sky-950/80 rounded-full border border-sky-900/50"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {submitted ? (
          <div className="py-12 text-center space-y-3">
            <div className="w-14 h-14 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto border border-emerald-500/30">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-bold text-white font-display">Thank you for your review!</h3>
            <p className="text-sm text-zinc-300 max-w-xs mx-auto">
              Your feedback has been verified and added to SkyUp's client success showcase.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            
            {/* Star Rating Select */}
            <div>
              <label className="block text-xs font-semibold text-zinc-300 mb-1.5">
                Rating
              </label>
              <div className="flex items-center gap-2">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    type="button"
                    key={star}
                    onClick={() => setRating(star)}
                    onMouseEnter={() => setHoverRating(star)}
                    onMouseLeave={() => setHoverRating(0)}
                    className="p-1 text-sky-400 focus:outline-none transition-transform hover:scale-110"
                  >
                    <Star
                      className={`w-6 h-6 ${
                        (hoverRating || rating) >= star
                          ? 'fill-sky-400 text-sky-400'
                          : 'text-zinc-700'
                      }`}
                    />
                  </button>
                ))}
                <span className="text-xs font-mono text-sky-300 ml-2">
                  {rating}.0 / 5.0
                </span>
              </div>
            </div>

            {/* Name & Company */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-zinc-300 mb-1">
                  Full Name *
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Jordan Miller"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#030712] border border-sky-900/50 text-xs text-white focus:outline-none focus:border-sky-400"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-zinc-300 mb-1">
                  Company / Brand *
                </label>
                <input
                  type="text"
                  required
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  placeholder="e.g. Apex Apparel DTC"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#030712] border border-sky-900/50 text-xs text-white focus:outline-none focus:border-sky-400"
                />
              </div>
            </div>

            {/* Role & Scope */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-zinc-300 mb-1">
                  Your Role / Title
                </label>
                <input
                  type="text"
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                  placeholder="e.g. Head of Growth / Founder"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#030712] border border-sky-900/50 text-xs text-white focus:outline-none focus:border-sky-400"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-zinc-300 mb-1">
                  Project Scope
                </label>
                <select
                  value={scope}
                  onChange={(e) => setScope(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#030712] border border-sky-900/50 text-xs text-white focus:outline-none focus:border-sky-400"
                >
                  <option value="Server-Side GTM & Meta CAPI">Server-Side GTM & Meta CAPI</option>
                  <option value="GA4 & Google Conversion Tracking">GA4 & Google Conversion Tracking</option>
                  <option value="Meta Ads & Google Ads Management">Meta Ads & Google Ads Management</option>
                  <option value="Shopify Web Development">Shopify Web Development</option>
                  <option value="Custom Code Web Development">Custom Code Web Development</option>
                  <option value="Custom Software Development">Custom Software Development</option>
                </select>
              </div>
            </div>

            {/* Testimonial Quote */}
            <div>
              <label className="block text-xs font-semibold text-zinc-300 mb-1">
                Your Review & Experience *
              </label>
              <textarea
                required
                rows={3}
                value={quote}
                onChange={(e) => setQuote(e.target.value)}
                placeholder="Describe the tracking accuracy, ROAS improvements, speed, and engineering quality of working with SkyUp..."
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#030712] border border-sky-900/50 text-xs text-white focus:outline-none focus:border-sky-400 resize-none"
              />
            </div>

            {/* Actions */}
            <div className="pt-2 flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 rounded-xl text-xs text-zinc-400 hover:text-zinc-200"
              >
                Cancel
              </button>

              <button
                type="submit"
                className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-sky-400 to-sky-500 hover:from-sky-300 hover:to-sky-400 text-zinc-950 font-bold text-xs shadow-md transition-all"
              >
                Publish Review
              </button>
            </div>

          </form>
        )}

      </div>
    </div>
  );
};

