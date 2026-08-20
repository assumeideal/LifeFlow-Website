import React, { useState } from 'react';
import {
  Bell,
  ArrowRight,
  ShieldCheck,
  Database,
  Calendar,
  Sparkles,
  CheckCircle2,
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { PhoneMockup } from './PhoneMockup';

export const Hero: React.FC = () => {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !email.includes('@')) return;
    setSubmitted(true);
    confetti({
      particleCount: 50,
      spread: 70,
      origin: { y: 0.7 },
      colors: ['#6366F1', '#10B981', '#F59E0B'],
    });
  };

  return (
    <section className="relative pt-20 pb-12 sm:pt-28 sm:pb-20 md:pt-36 md:pb-28 overflow-hidden bg-grid-pattern flex items-center">
      {/* Ambient background light gradients */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[340px] sm:w-[600px] md:w-[800px] h-[340px] sm:h-[500px] bg-gradient-to-br from-[#6366F1]/20 via-[#38BDF8]/10 to-transparent rounded-full blur-3xl -z-10 pointer-events-none" />
      <div className="absolute top-1/3 -left-20 w-64 h-64 bg-[#10B981]/15 rounded-full blur-3xl -z-10 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-8 items-center">
          
          {/* Left Column: Hero Copy & Early Access Form */}
          <div className="lg:col-span-7 space-y-5 sm:space-y-7 text-center lg:text-left">
            
            {/* Release Pill Badge */}
            <div className="inline-flex items-center gap-1.5 sm:gap-2 px-3 py-1 sm:py-1.5 rounded-full bg-[#1E293B]/90 border border-[#6366F1]/40 text-[#C7D2FE] text-[11px] sm:text-xs font-medium backdrop-blur-md shadow-glow-indigo">
              <span className="flex h-2 w-2 rounded-full bg-[#10B981] animate-pulse" />
              <span className="font-mono text-[#818CF8]">Android App</span>
              <span className="text-[#64748B]">•</span>
              <span className="text-[#F8FAFC] font-semibold">Downloadable Version Coming Soon</span>
            </div>

            {/* Main Headline */}
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.15] text-white">
              Your Life Doesn't Need Another To-Do List.{' '}
              <span className="text-gradient-indigo">It Needs Rhythm.</span>
            </h1>

            {/* Subtitle */}
            <p className="text-sm sm:text-base md:text-lg text-[#94A3B8] max-w-2xl mx-auto lg:mx-0 font-normal leading-relaxed">
              LifeFlow is the intelligent mobile operating system that scores task urgency mathematically, tracks habits with 21-day achievement matrices, and synthesizes your day in an automated <strong className="text-[#F8FAFC]">7:00 AM lock-screen briefing</strong>.
            </p>

            {/* Early Access / Notify Me Form */}
            <div id="early-access" className="pt-1 max-w-md mx-auto lg:mx-0">
              {submitted ? (
                <div className="p-4 rounded-2xl bg-[#10B981]/15 border border-[#10B981]/50 text-[#A7F3D0] text-xs sm:text-sm flex items-center gap-3 animate-fadeIn">
                  <CheckCircle2 className="w-5 h-5 text-[#10B981] shrink-0" />
                  <div>
                    <strong className="block text-white">You're on the early access list!</strong>
                    <span>We'll notify you the moment the Android version launches.</span>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-2.5">
                  <div className="flex flex-col sm:flex-row gap-2">
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Enter your email for early access..."
                      required
                      className="flex-1 px-4 py-3.5 rounded-xl bg-[#0F172A] border border-[#334155] focus:border-[#6366F1] focus:ring-1 focus:ring-[#6366F1] text-sm text-white placeholder-[#64748B] outline-none transition-all"
                    />
                    <button
                      type="submit"
                      className="flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-[#6366F1] to-[#4F46E5] text-white font-bold text-sm shadow-glow-indigo hover:opacity-95 active:scale-95 transition-all shrink-0"
                    >
                      <Bell className="w-4 h-4" />
                      <span>Notify Me When Live</span>
                    </button>
                  </div>
                  <div className="flex items-center justify-center lg:justify-start gap-1.5 text-[11px] text-[#64748B]">
                    <Sparkles className="w-3 h-3 text-[#818CF8]" />
                    <span>Free Android beta access • Zero spam guarantee</span>
                  </div>
                </form>
              )}
            </div>

            {/* Secondary Action Link for Mobile */}
            <div className="flex items-center justify-center lg:justify-start gap-4">
              <a
                href="#studio"
                className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#818CF8] hover:text-white transition-colors"
              >
                <span>Try the Interactive App Demo Below</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>

            {/* Trust & Architecture Badges - Mobile Optimized */}
            <div className="pt-4 sm:pt-6 border-t border-[#1E293B]/80 grid grid-cols-3 gap-2 sm:gap-3 max-w-lg mx-auto lg:mx-0 text-left">
              <div className="flex flex-col sm:flex-row items-center sm:items-start text-center sm:text-left gap-1 sm:gap-2 text-[10px] sm:text-xs text-[#94A3B8]">
                <Database className="w-4 h-4 text-[#10B981] shrink-0" />
                <span>100% Offline SQLite</span>
              </div>
              <div className="flex flex-col sm:flex-row items-center sm:items-start text-center sm:text-left gap-1 sm:gap-2 text-[10px] sm:text-xs text-[#94A3B8]">
                <ShieldCheck className="w-4 h-4 text-[#6366F1] shrink-0" />
                <span>Zero Telemetry</span>
              </div>
              <div className="flex flex-col sm:flex-row items-center sm:items-start text-center sm:text-left gap-1 sm:gap-2 text-[10px] sm:text-xs text-[#94A3B8]">
                <Calendar className="w-4 h-4 text-[#F59E0B] shrink-0" />
                <span>Play Services Sync</span>
              </div>
            </div>

          </div>

          {/* Right Column: High-Fidelity Phone Showcase */}
          <div className="lg:col-span-5 flex justify-center items-center pt-4 lg:pt-0">
            <PhoneMockup initialScreen="home" interactive={true} />
          </div>

        </div>
      </div>
    </section>
  );
};
