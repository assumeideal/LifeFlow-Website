import React from 'react';
import {
  Cpu,
  Database,
  Shield,
  Terminal,
  Calendar,
} from 'lucide-react';

export const Architecture: React.FC = () => {
  const specs = [
    {
      icon: Database,
      color: '#10B981',
      title: "SQLite WAL Singleton",
      desc: "Instant sub-millisecond local reads and writes. Your personal life data stays 100% private on your physical device.",
    },
    {
      icon: Cpu,
      color: '#6366F1',
      title: "3:00 AM Nightly Synthesis",
      desc: "Pre-computes morning briefing summaries and evaluates urgency ramps in the background before your alarm sounds.",
    },
    {
      icon: Calendar,
      color: '#F59E0B',
      title: "Native Google Play SDK",
      desc: "Direct integration via @react-native-google-signin/google-signin. Zero browser redirects or proxy servers.",
    },
    {
      icon: Shield,
      color: '#38BDF8',
      title: "Zero Telemetry / Offline",
      desc: "No mandatory cloud accounts. Operates with 100% functionality without an active internet connection.",
    },
  ];

  return (
    <section id="architecture" className="py-16 sm:py-24 bg-[#0A0F1D] border-t border-[#1E293B]">
      <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3 sm:space-y-4 mb-10 sm:mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#1E293B] border border-[#334155] text-[#C7D2FE] text-xs font-mono">
            <Terminal className="w-3.5 h-3.5 text-[#6366F1]" />
            <span>Under the Hood</span>
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-white tracking-tight">
            Engineered for Speed, Privacy & Precision
          </h2>
          <p className="text-[#94A3B8] text-sm sm:text-base md:text-lg">
            Built with React Native & Expo SDK 54. Designed to be a reliable, offline-first operating system that respects battery life and privacy.
          </p>
        </div>

        {/* 4 Architecture Spec Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-8 sm:mb-12">
          {specs.map((s, idx) => {
            const Icon = s.icon;
            return (
              <div
                key={idx}
                className="p-5 sm:p-6 rounded-3xl bg-[#0F172A] border border-[#1E293B] hover:border-[#334155] transition-all space-y-3 sm:space-y-4"
              >
                <div
                  className="w-10 h-10 sm:w-12 sm:h-12 rounded-2xl flex items-center justify-center border"
                  style={{ backgroundColor: `${s.color}15`, borderColor: `${s.color}30`, color: s.color }}
                >
                  <Icon className="w-5 h-5 sm:w-6 sm:h-6" />
                </div>
                <h4 className="text-sm sm:text-base font-bold text-white">{s.title}</h4>
                <p className="text-xs text-[#94A3B8] leading-relaxed">{s.desc}</p>
              </div>
            );
          })}
        </div>

        {/* Architecture Technical Blueprint Box */}
        <div className="p-5 sm:p-8 rounded-3xl bg-[#0F172A]/80 border border-[#1E293B] flex flex-col md:flex-row items-center justify-between gap-5 sm:gap-6">
          <div className="space-y-1.5 text-center md:text-left">
            <span className="text-[11px] sm:text-xs font-mono uppercase text-[#818CF8]">Architecture Specification</span>
            <h4 className="text-base sm:text-lg font-bold text-white font-mono">com.matth.lifeflow (Android 10+)</h4>
            <p className="text-xs text-[#94A3B8]">
              Target: Android 10+ (API Level 29–35) • Architecture: arm64-v8a, armeabi-v7a • Public Release Coming Soon
            </p>
          </div>

          <div className="grid grid-cols-3 gap-2 w-full md:w-auto">
            <div className="p-2.5 sm:p-3 rounded-2xl bg-[#0A0F1D] border border-[#1E293B] text-center">
              <span className="text-[9px] sm:text-xs font-mono text-[#64748B] block">DB SPEED</span>
              <span className="text-xs sm:text-sm font-bold font-mono text-[#10B981]">0.8ms</span>
            </div>
            <div className="p-2.5 sm:p-3 rounded-2xl bg-[#0A0F1D] border border-[#1E293B] text-center">
              <span className="text-[9px] sm:text-xs font-mono text-[#64748B] block">BATTERY</span>
              <span className="text-xs sm:text-sm font-bold font-mono text-[#38BDF8]">&lt;0.2%/d</span>
            </div>
            <div className="p-2.5 sm:p-3 rounded-2xl bg-[#0A0F1D] border border-[#1E293B] text-center">
              <span className="text-[9px] sm:text-xs font-mono text-[#64748B] block">TRACKERS</span>
              <span className="text-xs sm:text-sm font-bold font-mono text-[#F59E0B]">0</span>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};
