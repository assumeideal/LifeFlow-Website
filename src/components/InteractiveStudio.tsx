import React, { useState } from 'react';
import {
  Sun,
  HeartPulse,
  RotateCw,
  ShoppingCart,
  CheckCircle2,
  ArrowRight,
  Layers,
  Sparkles,
} from 'lucide-react';
import { PhoneMockup } from './PhoneMockup';

export const InteractiveStudio: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'home' | 'habits' | 'upkeep' | 'shopping'>('home');

  const tabDetails = {
    home: {
      badge: "Feature: 7:00 AM Executive Brief",
      title: "Synthesized While You Sleep (3:00 AM) • Ready at 7:00 AM",
      desc: "LifeFlow analyzes your local SQLite WAL database at 3:00 AM to generate a 4-part concise executive summary for your morning wake-up.",
      highlights: [
        { title: "Schedule Rhythm", desc: "Recognizes On-Site vs. WFH mode and tallies remaining open focus hours." },
        { title: "Today's Focus", desc: "Isolates the top 1–2 mathematically critical deadlines without overwhelming you." },
        { title: "Upkeep Spotlight", desc: "Surfaces the single most overdue maintenance chore for an open calendar slot." },
        { title: "7–14 Day Radar", desc: "Advance lookahead for upcoming birthdays, flights, and long-term commitments." },
      ],
      tagColor: "#6366F1",
    },
    habits: {
      badge: "Feature: 21-Day Achievement Matrix",
      title: "Visual Streak History & 1-Tap Checkoff Rhythm",
      desc: "Replaces vague habit streaks with an exact 21-day dot achievement grid. Daily habits automatically bridge into your 'Today's Focus' until checked off.",
      highlights: [
        { title: "21-Day Historical Matrix", desc: "Dot matrix tracks exact day-by-day consistency and momentum over the past 3 weeks." },
        { title: "Tactile Checkoffs", desc: "Instant visual feedback with current streak, best streak, and 30-day rate %." },
        { title: "Focus Integration", desc: "Incomplete habits stay visible in the morning dashboard until completed." },
      ],
      tagColor: "#10B981",
    },
    upkeep: {
      badge: "Feature: Staleness & Decay Curves",
      title: "Non-Linear Urgency Curves for Household Maintenance",
      desc: "Household tasks don't have hard deadlines—they get stale over time. LifeFlow models chore decay with exponential formulas and location suppression.",
      highlights: [
        { title: "Standard Curve (β = 1.8)", desc: "Smooth exponential urgency curve for household cleaning and filter replacements." },
        { title: "Aggressive Spike (β = 2.5)", desc: "Quiet during the safe window, then steep surge for plant care and hygiene." },
        { title: "Location Context Weighting", desc: "Suppresses home chores by 85% on On-Site office days so you stay focused at work." },
      ],
      tagColor: "#F59E0B",
    },
    shopping: {
      badge: "Feature: Voice-to-Action & Grocery Aisles",
      title: "One 30-Second Voice Note. 6 Organized Grocery Aisles.",
      desc: "Powered by Gemini 3.1 Pro streaming REST API. Mixed rambling voice notes are categorized into supermarket aisles and actionable items in a single pass.",
      highlights: [
        { title: "6 Supermarket Aisles", desc: "Produce, Dairy & Plant, Bakery, Pantry, Household, and Pharmacy automated sorting." },
        { title: "Natural Language Rescheduling", desc: "Detects phrases like 'move dentist to next Friday' and shifts existing SQLite records." },
        { title: "1-Tap Checklist", desc: "Fast checkoff with collapsible archive and instant local persistence." },
      ],
      tagColor: "#38BDF8",
    },
  };

  const current = tabDetails[activeTab];

  return (
    <section id="studio" className="py-16 sm:py-24 bg-gradient-to-b from-[#0A0F1D] via-[#0F172A] to-[#0A0F1D] border-t border-[#1E293B]">
      <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3 sm:space-y-4 mb-8 sm:mb-12">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#1E293B] border border-[#334155] text-[#C7D2FE] text-xs font-mono">
            <Layers className="w-3.5 h-3.5 text-[#6366F1]" />
            <span>Interactive App Studio</span>
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-white tracking-tight">
            Explore LifeFlow In Action
          </h2>
          <p className="text-[#94A3B8] text-sm sm:text-base md:text-lg">
            Tap through the core screens below to experience LifeFlow's focus, habit tracking, and automated rhythm.
          </p>

          {/* Screen Switcher Tabs - Mobile Touch Friendly */}
          <div className="flex items-center gap-1.5 sm:gap-2 pt-3 overflow-x-auto pb-2 -mx-3.5 px-3.5 sm:mx-0 sm:px-0 sm:flex-wrap sm:justify-center scrollbar-none">
            <button
              onClick={() => setActiveTab('home')}
              className={`flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all shrink-0 active:scale-95 ${
                activeTab === 'home'
                  ? 'bg-[#6366F1] text-white shadow-glow-indigo'
                  : 'bg-[#0F172A] text-[#94A3B8] hover:text-white border border-[#1E293B]'
              }`}
            >
              <Sun className="w-3.5 h-3.5" />
              <span>07:00 AM Brief</span>
            </button>

            <button
              onClick={() => setActiveTab('habits')}
              className={`flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all shrink-0 active:scale-95 ${
                activeTab === 'habits'
                  ? 'bg-[#10B981] text-white shadow-glow-emerald'
                  : 'bg-[#0F172A] text-[#94A3B8] hover:text-white border border-[#1E293B]'
              }`}
            >
              <HeartPulse className="w-3.5 h-3.5" />
              <span>21-Day Habits</span>
            </button>

            <button
              onClick={() => setActiveTab('upkeep')}
              className={`flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all shrink-0 active:scale-95 ${
                activeTab === 'upkeep'
                  ? 'bg-[#F59E0B] text-white shadow-glow-amber'
                  : 'bg-[#0F172A] text-[#94A3B8] hover:text-white border border-[#1E293B]'
              }`}
            >
              <RotateCw className="w-3.5 h-3.5" />
              <span>Decay Hub</span>
            </button>

            <button
              onClick={() => setActiveTab('shopping')}
              className={`flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all shrink-0 active:scale-95 ${
                activeTab === 'shopping'
                  ? 'bg-[#38BDF8] text-white shadow-glow-indigo'
                  : 'bg-[#0F172A] text-[#94A3B8] hover:text-white border border-[#1E293B]'
              }`}
            >
              <ShoppingCart className="w-3.5 h-3.5" />
              <span>Voice & Aisles</span>
            </button>
          </div>
        </div>

        {/* Studio Interactive Stage */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center bg-[#0F172A]/70 backdrop-blur-xl border border-[#1E293B] rounded-3xl p-4 sm:p-8 lg:p-10 shadow-2xl">
          
          {/* Left Column: Feature Breakdown */}
          <div className="lg:col-span-7 space-y-4 sm:space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#1E293B] text-[11px] sm:text-xs font-mono" style={{ color: current.tagColor }}>
              <span className="w-2 h-2 rounded-full" style={{ backgroundColor: current.tagColor }} />
              <span>{current.badge}</span>
            </div>

            <h3 className="text-xl sm:text-2xl md:text-3xl font-bold text-white leading-snug">
              {current.title}
            </h3>

            <p className="text-xs sm:text-sm md:text-base text-[#94A3B8] leading-relaxed">
              {current.desc}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 sm:gap-3.5 pt-3 sm:pt-4 border-t border-[#1E293B]">
              {current.highlights.map((h, i) => (
                <div key={i} className="flex items-start gap-2.5 p-3 rounded-2xl bg-[#0A0F1D]/80 border border-[#1E293B]">
                  <div className="w-5 h-5 rounded-lg bg-[#1E293B] flex items-center justify-center shrink-0 mt-0.5" style={{ color: current.tagColor }}>
                    <CheckCircle2 className="w-3.5 h-3.5" />
                  </div>
                  <div>
                    <h5 className="text-xs sm:text-sm font-semibold text-white">{h.title}</h5>
                    <p className="text-[11px] sm:text-xs text-[#94A3B8] mt-0.5 leading-relaxed">{h.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="pt-2">
              <a
                href="#early-access"
                className="inline-flex items-center gap-2 text-xs font-semibold px-4 py-2.5 rounded-xl bg-[#1E293B] hover:bg-[#334155] text-white transition-colors active:scale-95"
              >
                <Sparkles className="w-3.5 h-3.5 text-[#818CF8]" />
                <span>Android Release Coming Soon • Get Notified</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* Right Column: Live Synchronized Phone Mockup */}
          <div className="lg:col-span-5 flex justify-center pt-2 lg:pt-0">
            <PhoneMockup key={activeTab} initialScreen={activeTab} interactive={true} />
          </div>

        </div>

      </div>
    </section>
  );
};
