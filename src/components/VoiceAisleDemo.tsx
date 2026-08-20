import React, { useState } from 'react';
import {
  Sparkles,
  RotateCw,
  Clock,
  ShoppingCart,
  Calendar,
  Cpu,
  Volume2,
} from 'lucide-react';

export const VoiceAisleDemo: React.FC = () => {
  const [isPlaying, setIsPlaying] = useState(false);

  const sampleTranscript =
    `"Hey LifeFlow, add avocados, barista oat milk, sourdough bread, and dishwasher tablets to my groceries. Also I need to finalize the quarterly strategy deck by 5:00 PM tomorrow, and remind me to water the ferns every 7 days. Oh and shift dinner with Sarah to 8:00 PM tonight."`;

  const handleSimulate = () => {
    setIsPlaying(true);
    setTimeout(() => {
      setIsPlaying(false);
    }, 1800);
  };

  return (
    <section className="py-16 sm:py-24 bg-[#0A0F1D] border-t border-[#1E293B] relative">
      <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3 sm:space-y-4 mb-10 sm:mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#38BDF8]/10 border border-[#38BDF8]/30 text-[#38BDF8] text-xs font-mono uppercase tracking-wider">
            <Cpu className="w-3.5 h-3.5" />
            <span>Gemini 3.1 Pro Audio</span>
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-white tracking-tight">
            One 30-Second Voice Recording. <br />
            <span className="text-gradient-indigo">Everything Extracted in One Pass.</span>
          </h2>
          <p className="text-[#94A3B8] text-sm sm:text-base md:text-lg">
            Speak naturally without manual typing. Multimodal Gemini 3.1 Pro extracts structured grocery aisles, deadlines, and calendar overrides in a single pass.
          </p>
        </div>

        {/* Interactive Audio to Multi-Intent Box */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 bg-[#0F172A] border border-[#1E293B] rounded-3xl p-4 sm:p-8 lg:p-10 shadow-2xl items-center">
          
          {/* Left Column: Voice Note Simulation */}
          <div className="lg:col-span-5 space-y-4 sm:space-y-6">
            <div className="p-3.5 sm:p-4 rounded-2xl bg-[#0A0F1D] border border-[#1E293B] space-y-2.5 sm:space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1.5 text-xs font-mono text-[#818CF8]">
                  <Volume2 className="w-4 h-4 text-[#6366F1]" />
                  <span>VOICE MEMO (0:14)</span>
                </div>
                <span className="text-[9px] sm:text-[10px] font-mono bg-[#1E293B] text-[#10B981] px-2 py-0.5 rounded">
                  {isPlaying ? 'Streaming...' : 'Ready'}
                </span>
              </div>

              {/* Animated Waveform */}
              <div className="h-12 sm:h-14 flex items-center justify-center gap-1 px-3 py-2 bg-[#0F172A] rounded-xl border border-[#1E293B]">
                {[4, 12, 28, 16, 32, 24, 10, 36, 18, 30, 14, 22, 34, 18, 26, 12, 20, 8].map((h, i) => (
                  <div
                    key={i}
                    className={`w-1 rounded-full transition-all duration-300 ${
                      isPlaying ? 'bg-[#6366F1] animate-pulse' : 'bg-[#334155]'
                    }`}
                    style={{ height: isPlaying ? `${Math.max(6, (h * (i % 3 + 1)) % 38)}px` : `${h}px` }}
                  />
                ))}
              </div>

              {/* Audio Transcript */}
              <p className="text-[11px] sm:text-xs text-[#CBD5E1] italic leading-relaxed bg-[#0F172A]/50 p-2.5 sm:p-3 rounded-xl border border-[#1E293B]">
                {sampleTranscript}
              </p>
            </div>

            <button
              onClick={handleSimulate}
              disabled={isPlaying}
              className="w-full flex items-center justify-center gap-2 py-3 sm:py-3.5 rounded-xl bg-[#6366F1] hover:bg-[#4F46E5] text-white font-bold text-xs sm:text-sm shadow-glow-indigo transition-all active:scale-95 disabled:opacity-50"
            >
              <Sparkles className="w-4 h-4" />
              <span>{isPlaying ? 'Analyzing Audio Stream...' : 'Simulate Voice Extraction'}</span>
            </button>
          </div>

          {/* Right Column: Structured AI Multi-Intent Output */}
          <div className="lg:col-span-7 space-y-3 sm:space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-[10px] sm:text-xs font-mono uppercase tracking-wider text-[#94A3B8] font-bold">
                1-Pass Structured Extraction Result
              </span>
              <span className="text-[9px] sm:text-[10px] font-mono text-[#10B981] bg-[#10B981]/10 px-2 py-0.5 rounded border border-[#10B981]/30">
                0.9s response
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 sm:gap-3">
              
              {/* Category 1: Aisle-Grouped Groceries */}
              <div className="p-3 sm:p-3.5 rounded-2xl bg-[#0A0F1D] border border-[#38BDF8]/40 space-y-1.5 sm:space-y-2">
                <div className="flex items-center justify-between text-xs font-bold text-[#38BDF8]">
                  <span className="flex items-center gap-1.5">
                    <ShoppingCart className="w-3.5 h-3.5" /> 4 Grocery Items
                  </span>
                  <span className="text-[9px] font-mono bg-[#38BDF8]/20 px-1.5 py-0.5 rounded">
                    3 Aisles
                  </span>
                </div>
                <div className="space-y-1 text-[11px] sm:text-xs text-[#CBD5E1]">
                  <div className="flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#10B981]" />
                    <span><strong>Produce:</strong> Organic Avocados</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#38BDF8]" />
                    <span><strong>Dairy/Plant:</strong> Barista Oat Milk</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#F59E0B]" />
                    <span><strong>Bakery:</strong> Sourdough Bread</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#818CF8]" />
                    <span><strong>Household:</strong> Dishwasher Tablets</span>
                  </div>
                </div>
              </div>

              {/* Category 2: Urgent Deadline */}
              <div className="p-3 sm:p-3.5 rounded-2xl bg-[#0A0F1D] border border-[#F43F5E]/40 space-y-1.5 sm:space-y-2">
                <div className="flex items-center justify-between text-xs font-bold text-[#F43F5E]">
                  <span className="flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5" /> Deadline Created
                  </span>
                  <span className="text-[9px] font-mono bg-[#F43F5E]/20 px-1.5 py-0.5 rounded">
                    Urgency: 1240
                  </span>
                </div>
                <div className="space-y-0.5 text-[11px] sm:text-xs text-[#CBD5E1]">
                  <p className="font-semibold text-white">Strategy Presentation</p>
                  <p className="text-[10px] text-[#94A3B8]">Tomorrow at 5:00 PM</p>
                  <p className="text-[10px] text-[#F59E0B]">⚡ Lead ramp active (1d)</p>
                </div>
              </div>

              {/* Category 3: Upkeep Chore with Curve */}
              <div className="p-3 sm:p-3.5 rounded-2xl bg-[#0A0F1D] border border-[#10B981]/40 space-y-1.5 sm:space-y-2">
                <div className="flex items-center justify-between text-xs font-bold text-[#10B981]">
                  <span className="flex items-center gap-1.5">
                    <RotateCw className="w-3.5 h-3.5" /> Recurring Upkeep
                  </span>
                  <span className="text-[9px] font-mono bg-[#10B981]/20 px-1.5 py-0.5 rounded">
                    β = 2.5 Spike
                  </span>
                </div>
                <div className="space-y-0.5 text-[11px] sm:text-xs text-[#CBD5E1]">
                  <p className="font-semibold text-white">Water Indoor Plants</p>
                  <p className="text-[10px] text-[#94A3B8]">Cadence: Every 7 Days</p>
                  <p className="text-[10px] text-[#10B981]">🌱 Initialized in fresh state</p>
                </div>
              </div>

              {/* Category 4: Schedule Override */}
              <div className="p-3 sm:p-3.5 rounded-2xl bg-[#0A0F1D] border border-[#818CF8]/40 space-y-1.5 sm:space-y-2">
                <div className="flex items-center justify-between text-xs font-bold text-[#818CF8]">
                  <span className="flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5" /> Calendar Override
                  </span>
                  <span className="text-[9px] font-mono bg-[#818CF8]/20 px-1.5 py-0.5 rounded">
                    Rescheduled
                  </span>
                </div>
                <div className="space-y-0.5 text-[11px] sm:text-xs text-[#CBD5E1]">
                  <p className="font-semibold text-white">Dinner with Sarah</p>
                  <p className="text-[10px] text-[#94A3B8]">Tonight at 8:00 PM</p>
                  <p className="text-[10px] text-[#818CF8]">🔒 Focus window updated</p>
                </div>
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
