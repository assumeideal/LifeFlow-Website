import React, { useState } from 'react';
import {
  Bell,
  Sparkles,
  CheckCircle2,
} from 'lucide-react';
import confetti from 'canvas-confetti';

export const CtaBanner: React.FC = () => {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleWaitlistSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !email.includes('@')) return;
    setSubmitted(true);
    confetti({
      particleCount: 50,
      spread: 70,
      origin: { y: 0.8 },
      colors: ['#6366F1', '#10B981', '#F59E0B'],
    });
  };

  return (
    <section id="download" className="py-16 sm:py-24 bg-gradient-to-b from-[#0A0F1D] to-[#060913] relative overflow-hidden border-t border-[#1E293B]">
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[340px] sm:w-[600px] h-[250px] sm:h-[350px] bg-[#6366F1]/15 rounded-full blur-3xl -z-0 pointer-events-none" />

      <div className="max-w-4xl mx-auto px-3.5 sm:px-6 lg:px-8 relative z-10">
        <div className="rounded-3xl p-6 sm:p-12 lg:p-14 bg-[#0F172A] border border-[#6366F1]/40 shadow-2xl text-center space-y-6 sm:space-y-8 relative overflow-hidden">
          
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#1E293B] border border-[#334155] text-[11px] sm:text-xs font-mono text-[#818CF8]">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Public Release in Progress</span>
          </div>

          <div className="space-y-2 sm:space-y-3 max-w-2xl mx-auto">
            <h2 className="text-2xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight leading-tight">
              The Downloadable Version is Coming Soon.
            </h2>
            <p className="text-xs sm:text-base text-[#94A3B8]">
              LifeFlow for Android is undergoing final testing. Enter your email below to receive early access and be notified the moment the public release is ready.
            </p>
          </div>

          {/* Early Access Form */}
          <div className="max-w-md mx-auto pt-2">
            {submitted ? (
              <div className="p-4 rounded-2xl bg-[#10B981]/15 border border-[#10B981]/50 text-[#A7F3D0] text-xs sm:text-sm flex items-center gap-3 animate-fadeIn text-left">
                <CheckCircle2 className="w-5 h-5 text-[#10B981] shrink-0" />
                <div>
                  <strong className="block text-white">You're on the early access list!</strong>
                  <span>We'll email you with your private access link when ready.</span>
                </div>
              </div>
            ) : (
              <form onSubmit={handleWaitlistSubmit} className="space-y-2.5">
                <div className="flex flex-col sm:flex-row gap-2">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email address..."
                    required
                    className="flex-1 px-4 py-3.5 rounded-xl bg-[#0A0F1D] border border-[#334155] focus:border-[#6366F1] focus:ring-1 focus:ring-[#6366F1] text-xs sm:text-sm text-white placeholder-[#64748B] outline-none transition-all"
                  />
                  <button
                    type="submit"
                    className="flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-[#6366F1] to-[#4F46E5] text-white font-bold text-xs sm:text-sm shadow-glow-indigo active:scale-95 transition-all shrink-0"
                  >
                    <Bell className="w-4 h-4" />
                    <span>Get Early Access</span>
                  </button>
                </div>
                <p className="text-[11px] text-[#64748B]">
                  🔒 100% private. We will only contact you regarding the LifeFlow release.
                </p>
              </form>
            )}
          </div>

          {/* What to Expect Timeline */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-6 sm:pt-8 border-t border-[#1E293B] text-left">
            <div className="p-3.5 sm:p-4 rounded-2xl bg-[#0A0F1D] border border-[#1E293B] space-y-1">
              <span className="text-[10px] font-mono font-bold text-[#6366F1]">STAGE 01</span>
              <h5 className="text-xs sm:text-sm font-semibold text-white">Private Beta Testing</h5>
              <p className="text-[11px] text-[#94A3B8]">Final performance optimizations and SQLite WAL indexing.</p>
            </div>

            <div className="p-3.5 sm:p-4 rounded-2xl bg-[#0A0F1D] border border-[#10B981]">
              <span className="text-[10px] font-mono font-bold text-[#10B981]">STAGE 02</span>
              <h5 className="text-xs sm:text-sm font-semibold text-white">Early Access Rollout</h5>
              <p className="text-[11px] text-[#94A3B8]">Invitations sent to waitlist members for initial onboarding.</p>
            </div>

            <div className="p-3.5 sm:p-4 rounded-2xl bg-[#0A0F1D] border border-[#1E293B] space-y-1">
              <span className="text-[10px] font-mono font-bold text-[#F59E0B]">STAGE 03</span>
              <h5 className="text-xs sm:text-sm font-semibold text-white">Public Android Launch</h5>
              <p className="text-[11px] text-[#94A3B8]">Standalone downloadable app published for all users.</p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
