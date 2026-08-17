import React, { useState, useEffect } from 'react';
import { 
  Mail, 
  Send, 
  Sparkles, 
  Paperclip, 
  CheckCircle2, 
  Clock, 
  ShieldCheck, 
  ArrowUpRight, 
  Upload, 
  FileText, 
  X,
  Calendar,
  DollarSign,
  Phone,
  MapPin,
  Building2
} from 'lucide-react';
import confetti from 'canvas-confetti';

interface ContactSectionProps {
  initialService?: string;
  initialProjectTitle?: string;
  initialEstimate?: {
    projectType: string;
    scale: string;
    timeline: string;
    addons: string[];
    estimatedCost: string;
    estimatedDuration: string;
  } | null;
  onOpenConsultation: () => void;
  onOpenAiProposal: () => void;
}

export const ContactSection: React.FC<ContactSectionProps> = ({
  initialService,
  initialProjectTitle,
  initialEstimate,
  onOpenConsultation,
  onOpenAiProposal
}) => {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [serviceType, setServiceType] = useState('Server-Side Tracking (GTM & Meta CAPI)');
  const [budgetRange, setBudgetRange] = useState('$5,000 – $15,000');
  const [timeline, setTimeline] = useState('2 – 4 weeks');
  const [projectDescription, setProjectDescription] = useState('');
  const [attachments, setAttachments] = useState<string[]>([]);
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submissionSuccess, setSubmissionSuccess] = useState<any | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  // Sync incoming props
  useEffect(() => {
    if (initialService) {
      setServiceType(initialService);
    }
    if (initialProjectTitle) {
      setProjectDescription((prev) => 
        prev ? `${prev}\n\n[Inquiring about project similar to: ${initialProjectTitle}]` : `We are interested in building a solution similar to ${initialProjectTitle}.`
      );
    }
    if (initialEstimate) {
      setServiceType(initialEstimate.projectType);
      setBudgetRange(initialEstimate.estimatedCost);
      setTimeline(initialEstimate.estimatedDuration);
      setProjectDescription((prev) => 
        prev ? `${prev}\n\n[Exported Scope Estimate: ${initialEstimate.scale} • ${initialEstimate.estimatedCost} • ${initialEstimate.addons.join(', ')}]` : `Calculated Project Scope:\n• Type: ${initialEstimate.projectType}\n• Scale: ${initialEstimate.scale}\n• Estimate: ${initialEstimate.estimatedCost}\n• Timeline: ${initialEstimate.estimatedDuration}\n• Addons: ${initialEstimate.addons.join(', ')}`
      );
    }
  }, [initialService, initialProjectTitle, initialEstimate]);

  const serviceOptions = [
    'Server-Side Tracking (GTM & Meta CAPI)',
    'GA4 & Google Conversion Tracking',
    'Meta Ads & Google Ads Management',
    'Shopify Web Development',
    'Custom Code Web Development',
    'Custom Software Development'
  ];

  const budgetOptions = [
    '$2,500 – $5,000',
    '$5,000 – $10,000',
    '$10,000 – $25,000',
    '$25,000 – $50,000+'
  ];

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files) return;
    const names = Array.from(files).map((f: File) => f.name);
    setAttachments([...attachments, ...names]);
  };

  const removeAttachment = (index: number) => {
    setAttachments(attachments.filter((_, i) => i !== index));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName || !email || !projectDescription) {
      setErrorMessage('Please complete all required fields (Name, Email, Project Brief).');
      return;
    }

    setIsSubmitting(true);
    setErrorMessage(null);

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName,
          email,
          company,
          serviceType,
          budgetRange,
          timeline,
          projectDescription,
          attachments
        })
      });

      const data = await response.json();

      if (response.ok && data.success) {
        setSubmissionSuccess(data);
        confetti({
          particleCount: 100,
          spread: 80,
          origin: { y: 0.6 }
        });
      } else {
        setErrorMessage(data.error || 'Failed to submit inquiry. Please try again.');
      }
    } catch (err: any) {
      console.error(err);
      setErrorMessage('Network connection error. Please try again or reach us directly at contact@skyupagency.com');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-24 bg-[#030712] relative border-t border-sky-950/60">
      
      {/* Ambient background glow */}
      <div className="absolute top-1/4 left-1/3 w-[600px] h-[450px] bg-sky-500/10 rounded-full blur-3xl pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Agency Contact Dossier & Value Proposition */}
          <div className="lg:col-span-5 space-y-8">
            
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-950/80 border border-sky-800/60 text-sky-400 text-xs font-semibold uppercase tracking-wider">
                <Mail className="w-3.5 h-3.5" />
                <span>Direct Partnership Inquiries</span>
              </div>

              <h2 className="text-3xl sm:text-5xl font-extrabold text-white font-display tracking-tight leading-tight">
                Let's scale your tracking, ads &{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-400 via-sky-300 to-white italic font-serif">
                  digital infrastructure.
                </span>
              </h2>

              <p className="text-zinc-400 text-base font-sans leading-relaxed">
                Whether you're fixing iOS attribution drop-offs, migrating to Server-Side GTM, scaling 7-figure ad budgets, or building high-speed Shopify stores, our engineering leads review every brief within 12 hours.
              </p>
            </div>

            {/* Fast Track Badges */}
            <div className="space-y-3">
              <div className="p-4 rounded-2xl bg-[#0b1528] border border-sky-900/40 flex items-start gap-3.5">
                <div className="w-9 h-9 rounded-xl bg-sky-400/20 text-sky-400 flex items-center justify-center shrink-0 mt-0.5 border border-sky-400/30">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-white uppercase tracking-wider">
                    Guaranteed 12-Hour SLA
                  </h4>
                  <p className="text-xs text-zinc-400 mt-0.5">
                    Direct reply from a SkyUp Managing Technical Lead with a preliminary audit breakdown.
                  </p>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-[#0b1528] border border-sky-900/40 flex items-start gap-3.5">
                <div className="w-9 h-9 rounded-xl bg-emerald-400/20 text-emerald-400 flex items-center justify-center shrink-0 mt-0.5 border border-emerald-400/30">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-white uppercase tracking-wider">
                    Mutual NDA by Default
                  </h4>
                  <p className="text-xs text-zinc-400 mt-0.5">
                    Your ad accounts, customer event data, and proprietary store code remain 100% confidential.
                  </p>
                </div>
              </div>
            </div>

            {/* Direct Contact Coordinates */}
            <div className="p-6 rounded-3xl bg-[#0b1528]/60 border border-sky-900/40 space-y-4 backdrop-blur-sm">
              <h4 className="text-xs font-bold uppercase tracking-wider text-sky-300">
                Direct Communications & Studio Hubs
              </h4>

              <div className="space-y-3 text-xs text-zinc-300">
                <div className="flex items-center gap-3">
                  <Mail className="w-4 h-4 text-sky-400 shrink-0" />
                  <a href="mailto:contact@skyupagency.com" className="hover:text-sky-300 transition-colors font-mono">
                    contact@skyupagency.com
                  </a>
                </div>

                <div className="flex items-center gap-3">
                  <Phone className="w-4 h-4 text-sky-400 shrink-0" />
                  <span className="font-mono">+1 (415) 890-3490</span>
                </div>

                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />
                  <span>San Francisco, CA • New York, NY • London, UK</span>
                </div>
              </div>

              <div className="pt-2 flex items-center gap-3 border-t border-sky-900/40">
                <button
                  type="button"
                  onClick={onOpenConsultation}
                  className="flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-xl bg-sky-950 hover:bg-sky-900 text-sky-200 text-xs font-semibold transition-colors border border-sky-800/40"
                >
                  <Calendar className="w-3.5 h-3.5 text-sky-400" />
                  <span>Book Call Directly</span>
                </button>

                <button
                  type="button"
                  onClick={onOpenAiProposal}
                  className="flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-xl bg-sky-500/20 hover:bg-sky-500/30 border border-sky-400/50 text-sky-300 text-xs font-semibold transition-colors"
                >
                  <Sparkles className="w-3.5 h-3.5 text-sky-400" />
                  <span>Instant AI Scope</span>
                </button>
              </div>
            </div>

          </div>

          {/* Right Column: Interactive Contact Form */}
          <div className="lg:col-span-7">
            <div className="rounded-3xl bg-[#0b1528] border border-sky-900/50 p-6 sm:p-10 shadow-2xl relative backdrop-blur-md">
              
              {submissionSuccess ? (
                /* Success State */
                <div className="py-12 space-y-6 text-center animate-in fade-in duration-300">
                  <div className="w-16 h-16 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto shadow-2xl border border-emerald-500/30">
                    <CheckCircle2 className="w-9 h-9" />
                  </div>

                  <div className="space-y-2">
                    <span className="text-xs font-mono font-bold text-sky-400 uppercase tracking-wider px-3 py-1 rounded-full bg-sky-950 border border-sky-800 inline-block">
                      Reference #{submissionSuccess.inquiry?.id || 'SKY-REC'}
                    </span>
                    <h3 className="text-2xl sm:text-3xl font-extrabold text-white font-display">
                      Project Brief Received!
                    </h3>
                    <p className="text-sm text-zinc-300 max-w-md mx-auto leading-relaxed">
                      {submissionSuccess.message}
                    </p>
                  </div>

                  {/* Submission Summary Capsule */}
                  <div className="p-5 rounded-2xl bg-[#030712] border border-sky-900/50 max-w-lg mx-auto text-left text-xs space-y-2">
                    <div className="flex justify-between text-zinc-400 border-b border-sky-950 pb-2">
                      <span>Submitted By:</span>
                      <strong className="text-white">{submissionSuccess.inquiry?.fullName} ({submissionSuccess.inquiry?.email})</strong>
                    </div>
                    <div className="flex justify-between text-zinc-400 border-b border-sky-950 pb-2">
                      <span>Practice Area:</span>
                      <strong className="text-sky-400">{submissionSuccess.inquiry?.serviceType}</strong>
                    </div>
                    <div className="flex justify-between text-zinc-400">
                      <span>Budget Tier:</span>
                      <strong className="text-white">{submissionSuccess.inquiry?.budgetRange}</strong>
                    </div>
                  </div>

                  <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-3">
                    <button
                      onClick={() => setSubmissionSuccess(null)}
                      className="w-full sm:w-auto px-6 py-2.5 rounded-xl bg-sky-950 hover:bg-sky-900 text-sky-200 text-xs font-semibold transition-colors border border-sky-800/50"
                    >
                      Submit Another Brief
                    </button>

                    <button
                      onClick={onOpenConsultation}
                      className="w-full sm:w-auto flex items-center justify-center gap-2 px-6 py-2.5 rounded-xl bg-gradient-to-r from-sky-400 to-sky-500 hover:from-sky-300 hover:to-sky-400 text-zinc-950 text-xs font-bold shadow-lg shadow-sky-500/20 transition-all"
                    >
                      <Calendar className="w-4 h-4" />
                      <span>Schedule Follow-up Discovery Session</span>
                    </button>
                  </div>
                </div>
              ) : (
                /* Active Form */
                <form onSubmit={handleSubmit} className="space-y-6" id="agency-contact-form">
                  
                  {/* Row 1: Name & Email */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-zinc-300 mb-1.5">
                        Your Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="e.g. Marcus Sterling"
                        className="w-full px-4 py-3 rounded-xl bg-[#030712] border border-sky-900/50 text-xs sm:text-sm text-white placeholder-zinc-500 focus:outline-none focus:border-sky-400 transition-colors"
                        id="contact-fullname-input"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-zinc-300 mb-1.5">
                        Work Email Address *
                      </label>
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="marcus@company.com"
                        className="w-full px-4 py-3 rounded-xl bg-[#030712] border border-sky-900/50 text-xs sm:text-sm text-white placeholder-zinc-500 focus:outline-none focus:border-sky-400 transition-colors"
                        id="contact-email-input"
                      />
                    </div>
                  </div>

                  {/* Row 2: Company & Timeline */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-zinc-300 mb-1.5">
                        Company / Brand Name
                      </label>
                      <input
                        type="text"
                        value={company}
                        onChange={(e) => setCompany(e.target.value)}
                        placeholder="e.g. Apex Global DTC"
                        className="w-full px-4 py-3 rounded-xl bg-[#030712] border border-sky-900/50 text-xs sm:text-sm text-white placeholder-zinc-500 focus:outline-none focus:border-sky-400 transition-colors"
                        id="contact-company-input"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-zinc-300 mb-1.5">
                        Target Launch Timeline
                      </label>
                      <select
                        value={timeline}
                        onChange={(e) => setTimeline(e.target.value)}
                        className="w-full px-4 py-3 rounded-xl bg-[#030712] border border-sky-900/50 text-xs sm:text-sm text-white focus:outline-none focus:border-sky-400 transition-colors"
                      >
                        <option value="1 – 2 weeks">Sprint (1 – 2 weeks)</option>
                        <option value="2 – 4 weeks">Standard (2 – 4 weeks)</option>
                        <option value="1 – 2 months">Full Build (1 – 2 months)</option>
                        <option value="Flexible">Flexible Planning</option>
                      </select>
                    </div>
                  </div>

                  {/* Row 3: Practice Area Selection */}
                  <div className="space-y-2">
                    <label className="block text-xs font-semibold text-zinc-300">
                      Primary Service Requirement
                    </label>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {serviceOptions.map((opt) => {
                        const isSelected = serviceType === opt;
                        return (
                          <button
                            type="button"
                            key={opt}
                            onClick={() => setServiceType(opt)}
                            className={`p-2.5 rounded-xl border text-left text-xs transition-all ${
                              isSelected
                                ? 'bg-sky-950/80 border-sky-400 text-sky-300 font-semibold shadow-md'
                                : 'bg-[#030712]/80 border-sky-950 text-zinc-400 hover:text-white hover:border-sky-800/80'
                            }`}
                          >
                            <span className="line-clamp-1">{opt}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Row 4: Estimated Budget Range */}
                  <div className="space-y-2">
                    <label className="block text-xs font-semibold text-zinc-300">
                      Estimated Project Investment Tier
                    </label>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                      {budgetOptions.map((b) => {
                        const isSelected = budgetRange === b;
                        return (
                          <button
                            type="button"
                            key={b}
                            onClick={() => setBudgetRange(b)}
                            className={`p-2.5 rounded-xl border text-center text-xs transition-all ${
                              isSelected
                                ? 'bg-sky-400 text-zinc-950 font-bold border-sky-400 shadow-md shadow-sky-500/20'
                                : 'bg-[#030712]/80 border-sky-950 text-zinc-400 hover:text-white hover:border-sky-800'
                            }`}
                          >
                            <span>{b}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Row 5: Project Description */}
                  <div>
                    <div className="flex items-center justify-between mb-1.5">
                      <label className="block text-xs font-semibold text-zinc-300">
                        Project Brief & Tracking Requirements *
                      </label>
                      <button
                        type="button"
                        onClick={onOpenAiProposal}
                        className="text-[11px] text-sky-400 hover:text-sky-300 flex items-center gap-1 font-medium"
                      >
                        <Sparkles className="w-3 h-3" />
                        <span>Need help drafting? Use AI Scope</span>
                      </button>
                    </div>
                    <textarea
                      required
                      rows={4}
                      value={projectDescription}
                      onChange={(e) => setProjectDescription(e.target.value)}
                      placeholder="Describe your current tracking setup (GTM, GA4, Meta Pixel), ad objectives, Shopify requirements, or custom web/software development needs..."
                      className="w-full px-4 py-3 rounded-xl bg-[#030712] border border-sky-900/50 text-xs sm:text-sm text-white placeholder-zinc-500 focus:outline-none focus:border-sky-400 transition-colors resize-none"
                      id="contact-brief-textarea"
                    />
                  </div>

                  {/* Row 6: Attachments Dropzone */}
                  <div className="space-y-2">
                    <label className="block text-xs font-semibold text-zinc-300">
                      Attachments & Audits (Optional)
                    </label>
                    <div className="p-4 rounded-xl bg-[#030712]/80 border border-dashed border-sky-900/60 hover:border-sky-600 transition-colors text-center relative cursor-pointer group">
                      <input
                        type="file"
                        multiple
                        onChange={handleFileUpload}
                        className="absolute inset-0 opacity-0 cursor-pointer w-full h-full"
                      />
                      <div className="flex items-center justify-center gap-2 text-xs text-zinc-400 group-hover:text-white">
                        <Upload className="w-4 h-4 text-sky-400" />
                        <span>Drag & drop files or click to upload GTM exports, audit screenshots, or RFPs</span>
                      </div>
                    </div>

                    {attachments.length > 0 && (
                      <div className="flex flex-wrap gap-2 pt-1">
                        {attachments.map((file, idx) => (
                          <div
                            key={idx}
                            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-[#030712] border border-sky-900/60 text-xs text-sky-200"
                          >
                            <FileText className="w-3 h-3 text-sky-400" />
                            <span className="max-w-[150px] truncate">{file}</span>
                            <button
                              type="button"
                              onClick={() => removeAttachment(idx)}
                              className="text-zinc-500 hover:text-rose-400 ml-1"
                            >
                              <X className="w-3 h-3" />
                            </button>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  {errorMessage && (
                    <div className="p-3.5 rounded-xl bg-rose-950/40 border border-rose-800 text-xs text-rose-300">
                      {errorMessage}
                    </div>
                  )}

                  {/* Submit Button */}
                  <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-4">
                    <div className="text-[11px] text-zinc-400 flex items-center gap-1.5">
                      <ShieldCheck className="w-4 h-4 text-emerald-400" />
                      <span>Encrypted SSL • Zero Spam Guarantee</span>
                    </div>

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full sm:w-auto flex items-center justify-center gap-2.5 px-8 py-3.5 rounded-full bg-gradient-to-r from-sky-400 to-sky-500 hover:from-sky-300 hover:to-sky-400 text-zinc-950 font-bold text-xs sm:text-sm shadow-xl shadow-sky-500/20 transition-all hover:scale-[1.02] disabled:opacity-50"
                      id="contact-submit-btn"
                    >
                      {isSubmitting ? (
                        <span>Processing Brief...</span>
                      ) : (
                        <>
                          <span>Transmit Project Brief</span>
                          <Send className="w-4 h-4" />
                        </>
                      )}
                    </button>
                  </div>

                </form>
              )}

            </div>
          </div>

        </div>

      </div>
    </section>
  );
};

