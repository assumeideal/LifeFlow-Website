import React from 'react';
import {
  TrendingUp,
  Mic,
  CalendarCheck,
  CheckCircle2,
  Sparkles,
  ArrowRight,
} from 'lucide-react';
import { VALUE_PROPS } from '../data/content';

export const ValueProps: React.FC = () => {
  return (
    <section id="features" className="py-16 sm:py-24 relative bg-[#0A0F1D] border-t border-[#1E293B]/60">
      <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3 sm:space-y-4 mb-10 sm:mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#6366F1]/10 border border-[#6366F1]/30 text-[#818CF8] text-xs font-mono uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Core Pillars</span>
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-white tracking-tight">
            Why Standard Productivity Apps Fail. <br />
            <span className="text-gradient-indigo">How LifeFlow Fixes It.</span>
          </h2>
          <p className="text-sm sm:text-base md:text-lg text-[#94A3B8]">
            Traditional apps treat every task with flat priority and let maintenance silently rot. LifeFlow delivers an integrated mathematical rhythm designed for real life.
          </p>
        </div>

        {/* 3 Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-8">
          
          {/* Card 1: Math Engine */}
          <div className="group relative rounded-3xl p-5 sm:p-8 bg-[#0F172A] border border-[#1E293B] hover:border-[#6366F1]/50 transition-all duration-300 shadow-xl flex flex-col justify-between overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-[#6366F1]/10 rounded-bl-full -z-0 pointer-events-none transition-all group-hover:scale-110" />
            
            <div className="space-y-4 sm:space-y-6 relative z-10">
              <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-[#6366F1]/15 border border-[#6366F1]/30 flex items-center justify-center text-[#818CF8] shadow-glow-indigo">
                <TrendingUp className="w-6 h-6 sm:w-7 sm:h-7" />
              </div>

              <div className="space-y-1.5 sm:space-y-2">
                <span className="text-[11px] sm:text-xs font-mono uppercase tracking-wider text-[#818CF8] font-bold">
                  {VALUE_PROPS[0].tag}
                </span>
                <h3 className="text-lg sm:text-xl font-bold text-white group-hover:text-[#C7D2FE] transition-colors">
                  {VALUE_PROPS[0].title}
                </h3>
                <p className="text-xs sm:text-sm text-[#94A3B8] leading-relaxed">
                  {VALUE_PROPS[0].description}
                </p>
              </div>

              <div className="space-y-2 pt-3 sm:pt-4 border-t border-[#1E293B]">
                {VALUE_PROPS[0].bullets.map((b, i) => (
                  <div key={i} className="flex items-start gap-2 text-xs text-[#CBD5E1]">
                    <CheckCircle2 className="w-4 h-4 text-[#6366F1] shrink-0 mt-0.5" />
                    <span>{b}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-4 sm:pt-6 mt-4 sm:mt-6 border-t border-[#1E293B]/60">
              <a
                href="#math-engine"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#818CF8] hover:text-white transition-colors"
              >
                <span>Test Math Decay Formulas</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* Card 2: Multimodal Gemini AI */}
          <div className="group relative rounded-3xl p-5 sm:p-8 bg-[#0F172A] border border-[#1E293B] hover:border-[#10B981]/50 transition-all duration-300 shadow-xl flex flex-col justify-between overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-[#10B981]/10 rounded-bl-full -z-0 pointer-events-none transition-all group-hover:scale-110" />

            <div className="space-y-4 sm:space-y-6 relative z-10">
              <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-[#10B981]/15 border border-[#10B981]/30 flex items-center justify-center text-[#10B981] shadow-glow-emerald">
                <Mic className="w-6 h-6 sm:w-7 sm:h-7" />
              </div>

              <div className="space-y-1.5 sm:space-y-2">
                <span className="text-[11px] sm:text-xs font-mono uppercase tracking-wider text-[#10B981] font-bold">
                  {VALUE_PROPS[1].tag}
                </span>
                <h3 className="text-lg sm:text-xl font-bold text-white group-hover:text-[#A7F3D0] transition-colors">
                  {VALUE_PROPS[1].title}
                </h3>
                <p className="text-xs sm:text-sm text-[#94A3B8] leading-relaxed">
                  {VALUE_PROPS[1].description}
                </p>
              </div>

              <div className="space-y-2 pt-3 sm:pt-4 border-t border-[#1E293B]">
                {VALUE_PROPS[1].bullets.map((b, i) => (
                  <div key={i} className="flex items-start gap-2 text-xs text-[#CBD5E1]">
                    <CheckCircle2 className="w-4 h-4 text-[#10B981] shrink-0 mt-0.5" />
                    <span>{b}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-4 sm:pt-6 mt-4 sm:mt-6 border-t border-[#1E293B]/60">
              <a
                href="#studio"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#10B981] hover:text-white transition-colors"
              >
                <span>View Aisle Sorting Demo</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* Card 3: Calendar Protection */}
          <div className="group relative rounded-3xl p-5 sm:p-8 bg-[#0F172A] border border-[#F59E0B]/50 transition-all duration-300 shadow-xl flex flex-col justify-between overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-[#F59E0B]/10 rounded-bl-full -z-0 pointer-events-none transition-all group-hover:scale-110" />

            <div className="space-y-4 sm:space-y-6 relative z-10">
              <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-[#F59E0B]/15 border border-[#F59E0B]/30 flex items-center justify-center text-[#F59E0B] shadow-glow-amber">
                <CalendarCheck className="w-6 h-6 sm:w-7 sm:h-7" />
              </div>

              <div className="space-y-1.5 sm:space-y-2">
                <span className="text-[11px] sm:text-xs font-mono uppercase tracking-wider text-[#F59E0B] font-bold">
                  {VALUE_PROPS[2].tag}
                </span>
                <h3 className="text-lg sm:text-xl font-bold text-white group-hover:text-[#FDE68A] transition-colors">
                  {VALUE_PROPS[2].title}
                </h3>
                <p className="text-xs sm:text-sm text-[#94A3B8] leading-relaxed">
                  {VALUE_PROPS[2].description}
                </p>
              </div>

              <div className="space-y-2 pt-3 sm:pt-4 border-t border-[#1E293B]">
                {VALUE_PROPS[2].bullets.map((b, i) => (
                  <div key={i} className="flex items-start gap-2 text-xs text-[#CBD5E1]">
                    <CheckCircle2 className="w-4 h-4 text-[#F59E0B] shrink-0 mt-0.5" />
                    <span>{b}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-4 sm:pt-6 mt-4 sm:mt-6 border-t border-[#1E293B]/60">
              <a
                href="#architecture"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#F59E0B] hover:text-white transition-colors"
              >
                <span>Explore Calendar Sync</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
