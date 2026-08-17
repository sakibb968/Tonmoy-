import React, { useState } from 'react';
import { 
  X, 
  Calendar as CalendarIcon, 
  Clock, 
  Globe, 
  CheckCircle2, 
  ArrowUpRight, 
  Download,
  Loader2,
  Video,
  User,
  Building2,
  Mail
} from 'lucide-react';
import confetti from 'canvas-confetti';

interface ConsultationModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ConsultationModal: React.FC<ConsultationModalProps> = ({
  isOpen,
  onClose
}) => {
  if (!isOpen) return null;

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [selectedDate, setSelectedDate] = useState('2026-08-20');
  const [selectedSlot, setSelectedSlot] = useState('10:00 AM');
  const [timezone, setTimezone] = useState('America/Los_Angeles (PST)');
  const [topic, setTopic] = useState('Server-Side GTM, Meta CAPI & Shopify Development Audit');
  
  const [loading, setLoading] = useState(false);
  const [bookingResult, setBookingResult] = useState<any | null>(null);

  const availableSlots = [
    '09:00 AM',
    '10:00 AM',
    '11:30 AM',
    '01:30 PM',
    '03:00 PM',
    '04:30 PM'
  ];

  const handleBooking = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName || !email) return;

    setLoading(true);

    try {
      const res = await fetch('/api/schedule-consultation', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName,
          email,
          company,
          date: selectedDate,
          timeSlot: selectedSlot,
          timezone,
          topic
        })
      });

      const data = await res.json();
      if (data.success) {
        setBookingResult(data);
        confetti({
          particleCount: 80,
          spread: 70,
          origin: { y: 0.5 }
        });
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleDownloadIcs = () => {
    if (!bookingResult?.icsData) return;
    const blob = new Blob([bookingResult.icsData], { type: 'text/calendar;charset=utf-8' });
    const link = document.createElement('a');
    link.href = window.URL.createObjectURL(blob);
    link.setAttribute('download', `skyup-strategy-session-${selectedDate}.ics`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/85 backdrop-blur-xl flex items-center justify-center p-3 sm:p-6 animate-in fade-in duration-200">
      <div className="relative w-full max-w-2xl bg-[#0b1528] border border-sky-900/60 rounded-3xl shadow-2xl overflow-hidden p-6 sm:p-8 space-y-6">
        
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-sky-950">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-sky-500/20 text-sky-400 flex items-center justify-center border border-sky-400/30">
              <CalendarIcon className="w-4 h-4" />
            </div>
            <div>
              <h2 className="text-sm font-bold text-white font-display">
                Schedule 30-Min Growth & Tracking Strategy Call
              </h2>
              <p className="text-[11px] text-sky-300/80 font-sans">
                Direct session with a SkyUp Principal Tracking & Solutions Engineer
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 text-zinc-400 hover:text-white bg-sky-950/80 rounded-full border border-sky-900/60"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {bookingResult ? (
          /* Confirmation View */
          <div className="py-6 space-y-6 text-center animate-in fade-in duration-300">
            <div className="w-16 h-16 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto shadow-xl border border-emerald-500/30">
              <CheckCircle2 className="w-9 h-9" />
            </div>

            <div className="space-y-1">
              <h3 className="text-2xl font-bold text-white font-display">
                Strategy Session Booked!
              </h3>
              <p className="text-xs sm:text-sm text-zinc-300 max-w-md mx-auto">
                We've scheduled your strategy session for <strong className="text-sky-400">{bookingResult.booking.date} at {bookingResult.booking.timeSlot}</strong>.
              </p>
            </div>

            {/* Virtual Room Box */}
            <div className="p-4 rounded-2xl bg-[#030712] border border-sky-900/50 max-w-md mx-auto text-left space-y-2">
              <div className="text-[11px] font-bold uppercase tracking-wider text-sky-300 flex items-center gap-2">
                <Video className="w-3.5 h-3.5 text-sky-400" />
                <span>Virtual Meeting Coordinates</span>
              </div>
              <div className="p-2.5 rounded-xl bg-sky-950/80 border border-sky-800/40 text-xs font-mono text-sky-300 break-all">
                {bookingResult.booking.meetLink}
              </div>
              <div className="text-[11px] text-zinc-400">
                A calendar invitation with Google Meet link has been generated.
              </div>
            </div>

            <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
              <button
                onClick={handleDownloadIcs}
                className="w-full sm:w-auto flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-sky-950 hover:bg-sky-900 text-sky-200 text-xs font-semibold border border-sky-800/50"
              >
                <Download className="w-4 h-4" />
                <span>Download .ICS Calendar Event</span>
              </button>

              <button
                onClick={onClose}
                className="w-full sm:w-auto px-6 py-2.5 rounded-xl bg-gradient-to-r from-sky-400 to-sky-500 hover:from-sky-300 hover:to-sky-400 text-zinc-950 text-xs font-bold shadow-md"
              >
                Done
              </button>
            </div>
          </div>
        ) : (
          /* Booking Form */
          <form onSubmit={handleBooking} className="space-y-4">
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-zinc-300 mb-1">
                  Full Name *
                </label>
                <input
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="e.g. Sarah Jenkins"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#030712] border border-sky-900/50 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-sky-400"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-zinc-300 mb-1">
                  Email Address *
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="sarah@company.com"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#030712] border border-sky-900/50 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-sky-400"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-zinc-300 mb-1">
                  Company / Brand
                </label>
                <input
                  type="text"
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  placeholder="e.g. Apex Apparel DTC"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#030712] border border-sky-900/50 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-sky-400"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-zinc-300 mb-1">
                  Preferred Date *
                </label>
                <input
                  type="date"
                  required
                  value={selectedDate}
                  min={new Date().toISOString().split('T')[0]}
                  onChange={(e) => setSelectedDate(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#030712] border border-sky-900/50 text-xs text-white focus:outline-none focus:border-sky-400"
                />
              </div>
            </div>

            {/* Time Slot Picker */}
            <div>
              <label className="block text-xs font-semibold text-zinc-300 mb-2">
                Select Strategy Slot ({timezone})
              </label>
              <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
                {availableSlots.map((slot) => {
                  const isSelected = selectedSlot === slot;
                  return (
                    <button
                      type="button"
                      key={slot}
                      onClick={() => setSelectedSlot(slot)}
                      className={`py-2 px-1 rounded-xl text-xs font-mono font-medium border text-center transition-all ${
                        isSelected
                          ? 'bg-sky-400 text-zinc-950 font-bold border-sky-400 shadow-md shadow-sky-400/20'
                          : 'bg-[#030712] border-sky-950 text-zinc-400 hover:text-white hover:border-sky-800'
                      }`}
                    >
                      {slot}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Topic & Agenda */}
            <div>
              <label className="block text-xs font-semibold text-zinc-300 mb-1">
                Discovery Agenda Topic
              </label>
              <input
                type="text"
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                placeholder="e.g. Server-side GTM, Meta CAPI & Shopify site speed audit"
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#030712] border border-sky-900/50 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-sky-400"
              />
            </div>

            <div className="pt-3 flex items-center justify-end gap-3 border-t border-sky-950">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 text-xs text-zinc-400 hover:text-zinc-200"
              >
                Cancel
              </button>

              <button
                type="submit"
                disabled={loading}
                className="flex items-center gap-2 px-6 py-2.5 rounded-full bg-gradient-to-r from-sky-400 to-sky-500 hover:from-sky-300 hover:to-sky-400 text-zinc-950 font-bold text-xs shadow-lg shadow-sky-500/20 transition-all disabled:opacity-50"
              >
                {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <CalendarIcon className="w-4 h-4" />}
                <span>Confirm Strategy Session</span>
              </button>
            </div>

          </form>
        )}

      </div>
    </div>
  );
};

