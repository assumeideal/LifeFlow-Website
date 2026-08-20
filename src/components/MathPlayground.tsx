import React, { useState, useMemo } from 'react';
import {
  Calculator,
  Flame,
  Clock,
  RotateCw,
  Building2,
  Home,
} from 'lucide-react';

export const MathPlayground: React.FC = () => {
  // Mode: 'deadline' | 'maintenance'
  const [engineMode, setEngineMode] = useState<'deadline' | 'maintenance'>('deadline');

  // Deadline state
  const [daysRemaining, setDaysRemaining] = useState<number>(3);
  const [leadWindow, setLeadWindow] = useState<number>(21);
  const [baseWeight, setBaseWeight] = useState<number>(50);

  // Maintenance state
  const [daysElapsed, setDaysElapsed] = useState<number>(18);
  const [cadenceDays, setCadenceDays] = useState<number>(14);
  const [stalenessProfile, setStalenessProfile] = useState<'standard' | 'aggressive' | 'linear' | 'step'>('standard');
  const [locationContext, setLocationContext] = useState<'office' | 'wfh'>('wfh');

  // Deadline Score calculation
  const deadlineResult = useMemo(() => {
    if (daysRemaining <= 0) {
      const overdueDays = Math.abs(daysRemaining);
      const score = Math.min(1500, 1000 + overdueDays * 50);
      return { score, label: 'Critical Overdue', color: '#F43F5E', inWindow: true };
    }
    if (daysRemaining > leadWindow) {
      const score = Math.max(5, Math.round(baseWeight * 0.15));
      return { score, label: 'Dormant (Outside Lead Window)', color: '#64748B', inWindow: false };
    }
    const progress = (leadWindow - daysRemaining) / leadWindow;
    const urgencyTerm = 120 / Math.pow(Math.max(0.1, daysRemaining), 1.3);
    const ramped = urgencyTerm * Math.pow(progress, 1.2);
    const score = Math.round(baseWeight + ramped);

    let label = 'Moderate';
    let color = '#818CF8';
    if (score >= 800) { label = 'Urgent Ramp'; color = '#F43F5E'; }
    else if (score >= 300) { label = 'Active Lead Phase'; color = '#F59E0B'; }
    else if (score >= 100) { label = 'Early Lead Phase'; color = '#10B981'; }

    return { score, label, color, inWindow: true };
  }, [daysRemaining, leadWindow, baseWeight]);

  // Maintenance Score calculation
  const maintenanceResult = useMemo(() => {
    const ratio = daysElapsed / cadenceDays;
    let exponent = 1.8;
    if (stalenessProfile === 'aggressive') exponent = 2.5;
    if (stalenessProfile === 'linear') exponent = 1.0;

    let rawScore = 0;
    if (stalenessProfile === 'step') {
      rawScore = daysElapsed > cadenceDays ? baseWeight * 3 : 0;
    } else {
      rawScore = baseWeight * Math.pow(ratio, exponent);
    }

    // Location suppression
    const locMultiplier = locationContext === 'office' ? 0.15 : 1.0;
    const finalScore = Math.round(rawScore * locMultiplier);

    const isOverdue = daysElapsed > cadenceDays;
    let label = 'Fresh';
    let color = '#10B981';

    if (finalScore >= 500) { label = 'Critical Staleness'; color = '#F43F5E'; }
    else if (finalScore >= 200) { label = 'Stale - Needs Upkeep'; color = '#F59E0B'; }
    else if (finalScore >= 60) { label = 'Mild Staleness'; color = '#818CF8'; }

    return { score: finalScore, ratio: Math.round(ratio * 100), isOverdue, label, color };
  }, [daysElapsed, cadenceDays, stalenessProfile, locationContext, baseWeight]);

  // Curve points generator for Deadline Ramp
  const deadlinePoints = useMemo(() => {
    const pts: { x: number; y: number }[] = [];
    const maxDays = 25;
    for (let d = maxDays; d >= 0; d -= 0.5) {
      let s = 0;
      if (d === 0) s = 1000;
      else if (d > leadWindow) s = baseWeight * 0.15;
      else {
        const prog = (leadWindow - d) / leadWindow;
        const u = 120 / Math.pow(Math.max(0.1, d), 1.3);
        s = baseWeight + u * Math.pow(prog, 1.2);
      }
      const clampedS = Math.min(1000, s);
      pts.push({ x: (1 - d / maxDays) * 300, y: 130 - (clampedS / 1000) * 110 });
    }
    return pts;
  }, [leadWindow, baseWeight]);

  const deadlineSvgPath = useMemo(() => {
    if (deadlinePoints.length === 0) return '';
    return deadlinePoints.reduce((acc, p, i) => `${acc} ${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`, '');
  }, [deadlinePoints]);

  return (
    <section id="math-engine" className="py-16 sm:py-24 bg-[#0A0F1D] border-t border-[#1E293B] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto space-y-3 sm:space-y-4 mb-10 sm:mb-14">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#6366F1]/10 border border-[#6366F1]/30 text-[#818CF8] text-xs font-mono uppercase tracking-wider">
            <Calculator className="w-3.5 h-3.5" />
            <span>Mathematical Engine</span>
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-white tracking-tight">
            Interactive Urgency Simulator
          </h2>
          <p className="text-[#94A3B8] text-sm sm:text-base md:text-lg">
            Drag the sliders below on your phone to see how LifeFlow computes priority dynamically with mathematical curves.
          </p>

          {/* Engine Selector */}
          <div className="inline-flex p-1 rounded-2xl bg-[#0F172A] border border-[#1E293B] mt-2 max-w-full overflow-x-auto">
            <button
              onClick={() => setEngineMode('deadline')}
              className={`flex items-center gap-1.5 px-3.5 sm:px-5 py-2 sm:py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all shrink-0 active:scale-95 ${
                engineMode === 'deadline'
                  ? 'bg-[#6366F1] text-white shadow-glow-indigo'
                  : 'text-[#94A3B8] hover:text-white'
              }`}
            >
              <Clock className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              <span>21-Day Deadline Lead Ramp</span>
            </button>

            <button
              onClick={() => setEngineMode('maintenance')}
              className={`flex items-center gap-1.5 px-3.5 sm:px-5 py-2 sm:py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all shrink-0 active:scale-95 ${
                engineMode === 'maintenance'
                  ? 'bg-[#10B981] text-white shadow-glow-emerald'
                  : 'text-[#94A3B8] hover:text-white'
              }`}
            >
              <RotateCw className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              <span>Chore Staleness (β = 1.8)</span>
            </button>
          </div>
        </div>

        {/* Playground Interactive Card */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 bg-[#0F172A] border border-[#1E293B] rounded-3xl p-4 sm:p-8 lg:p-10 shadow-2xl">
          
          {/* Left Column: Sliders & Controls */}
          <div className="lg:col-span-7 space-y-5 sm:space-y-6">
            
            {engineMode === 'deadline' ? (
              <div className="space-y-4 sm:space-y-6">
                <div className="p-3 sm:p-3.5 rounded-2xl bg-[#0A0F1D] border border-[#1E293B] flex items-center justify-between">
                  <div>
                    <h4 className="text-xs sm:text-sm font-bold text-white">21-Day Exponential Lead Ramp</h4>
                    <p className="text-[11px] sm:text-xs text-[#94A3B8] font-mono mt-0.5">S(t) = W_base + [120/t^1.3] · [(L-t)/L]^1.2</p>
                  </div>
                  <span className="text-[10px] sm:text-xs font-mono text-[#818CF8] bg-[#6366F1]/20 px-2 py-1 rounded-lg shrink-0">
                    Live
                  </span>
                </div>

                {/* Slider 1: Days Remaining */}
                <div className="space-y-1.5 sm:space-y-2">
                  <div className="flex justify-between items-center text-xs">
                    <span className="font-semibold text-[#CBD5E1]">Days Remaining:</span>
                    <span className="font-mono text-xs sm:text-sm font-bold text-[#818CF8] bg-[#1E293B] px-2 py-0.5 rounded">
                      {daysRemaining === 0 ? 'Due Today (0d)' : `${daysRemaining} Days`}
                    </span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="25"
                    step="1"
                    value={daysRemaining}
                    onChange={(e) => setDaysRemaining(Number(e.target.value))}
                    className="w-full h-3 bg-[#1E293B] rounded-lg appearance-none cursor-pointer accent-[#6366F1]"
                  />
                  <div className="flex justify-between text-[9px] sm:text-[10px] text-[#64748B] font-mono">
                    <span>0d (Critical)</span>
                    <span>7d (High)</span>
                    <span>14d (Ramp)</span>
                    <span>21d+ (Quiet)</span>
                  </div>
                </div>

                {/* Slider 2: Lead-Time Window */}
                <div className="space-y-1.5 sm:space-y-2">
                  <div className="flex justify-between items-center text-xs">
                    <span className="font-semibold text-[#CBD5E1]">Lead-Time Ramp Window:</span>
                    <span className="font-mono text-xs sm:text-sm font-bold text-[#10B981] bg-[#1E293B] px-2 py-0.5 rounded">
                      {leadWindow} Days
                    </span>
                  </div>
                  <input
                    type="range"
                    min="7"
                    max="28"
                    step="7"
                    value={leadWindow}
                    onChange={(e) => setLeadWindow(Number(e.target.value))}
                    className="w-full h-3 bg-[#1E293B] rounded-lg appearance-none cursor-pointer accent-[#10B981]"
                  />
                  <div className="flex justify-between text-[9px] sm:text-[10px] text-[#64748B] font-mono">
                    <span>7 Days</span>
                    <span>14 Days</span>
                    <span>21 Days (Events)</span>
                    <span>28 Days</span>
                  </div>
                </div>

                {/* Slider 3: Base Weight */}
                <div className="space-y-1.5 sm:space-y-2">
                  <div className="flex justify-between items-center text-xs">
                    <span className="font-semibold text-[#CBD5E1]">Base Task Weight:</span>
                    <span className="font-mono text-xs sm:text-sm font-bold text-[#F59E0B] bg-[#1E293B] px-2 py-0.5 rounded">
                      {baseWeight} pts
                    </span>
                  </div>
                  <input
                    type="range"
                    min="20"
                    max="100"
                    step="10"
                    value={baseWeight}
                    onChange={(e) => setBaseWeight(Number(e.target.value))}
                    className="w-full h-3 bg-[#1E293B] rounded-lg appearance-none cursor-pointer accent-[#F59E0B]"
                  />
                </div>
              </div>
            ) : (
              <div className="space-y-4 sm:space-y-6">
                <div className="p-3 sm:p-3.5 rounded-2xl bg-[#0A0F1D] border border-[#1E293B] flex items-center justify-between">
                  <div>
                    <h4 className="text-xs sm:text-sm font-bold text-white">Non-Linear Staleness Decay</h4>
                    <p className="text-[11px] sm:text-xs text-[#94A3B8] font-mono mt-0.5">S(t) = W_base · (Days / Cadence)^β · Context</p>
                  </div>
                  <span className="text-[10px] sm:text-xs font-mono text-[#10B981] bg-[#10B981]/20 px-2 py-1 rounded-lg shrink-0">
                    β Curves
                  </span>
                </div>

                {/* Slider 1: Days Elapsed */}
                <div className="space-y-1.5 sm:space-y-2">
                  <div className="flex justify-between items-center text-xs">
                    <span className="font-semibold text-[#CBD5E1]">Days Since Last Completed:</span>
                    <span className="font-mono text-xs sm:text-sm font-bold text-[#10B981] bg-[#1E293B] px-2 py-0.5 rounded">
                      {daysElapsed} Days
                    </span>
                  </div>
                  <input
                    type="range"
                    min="1"
                    max="45"
                    step="1"
                    value={daysElapsed}
                    onChange={(e) => setDaysElapsed(Number(e.target.value))}
                    className="w-full h-3 bg-[#1E293B] rounded-lg appearance-none cursor-pointer accent-[#10B981]"
                  />
                  <div className="flex justify-between text-[9px] sm:text-[10px] text-[#64748B] font-mono">
                    <span>1d (Fresh)</span>
                    <span>{cadenceDays}d (Due)</span>
                    <span>30d (Stale)</span>
                    <span>45d</span>
                  </div>
                </div>

                {/* Cadence Control */}
                <div className="space-y-1.5 sm:space-y-2">
                  <div className="flex justify-between items-center text-xs">
                    <span className="font-semibold text-[#CBD5E1]">Target Upkeep Cadence:</span>
                    <span className="font-mono text-xs sm:text-sm font-bold text-[#818CF8] bg-[#1E293B] px-2 py-0.5 rounded">
                      Every {cadenceDays} Days
                    </span>
                  </div>
                  <input
                    type="range"
                    min="7"
                    max="42"
                    step="7"
                    value={cadenceDays}
                    onChange={(e) => setCadenceDays(Number(e.target.value))}
                    className="w-full h-3 bg-[#1E293B] rounded-lg appearance-none cursor-pointer accent-[#6366F1]"
                  />
                </div>

                {/* Profile Picker */}
                <div className="space-y-1.5">
                  <span className="text-xs font-semibold text-[#CBD5E1]">Staleness Curve Profile:</span>
                  <div className="grid grid-cols-2 gap-2">
                    {[
                      { id: 'standard', name: 'Standard (β = 1.8)', desc: 'Household chores' },
                      { id: 'aggressive', name: 'Spike (β = 2.5)', desc: 'Plants & hygiene' },
                      { id: 'linear', name: 'Linear (β = 1.0)', desc: 'Steady slope' },
                      { id: 'step', name: 'Step (Grace)', desc: 'Threshold filter' },
                    ].map((p) => (
                      <button
                        key={p.id}
                        onClick={() => setStalenessProfile(p.id as any)}
                        className={`p-2 sm:p-2.5 rounded-xl text-left border transition-all active:scale-95 ${
                          stalenessProfile === p.id
                            ? 'bg-[#10B981]/20 border-[#10B981] text-white'
                            : 'bg-[#0A0F1D] border-[#1E293B] text-[#94A3B8]'
                        }`}
                      >
                        <span className="block text-[11px] sm:text-xs font-bold">{p.name}</span>
                        <span className="block text-[9px] text-[#64748B] mt-0.5">{p.desc}</span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Location Context Weighting */}
                <div className="space-y-1.5">
                  <span className="text-xs font-semibold text-[#CBD5E1]">Location Context Weight:</span>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      onClick={() => setLocationContext('office')}
                      className={`p-2.5 sm:p-3 rounded-2xl border flex items-center gap-2 sm:gap-3 transition-all active:scale-95 ${
                        locationContext === 'office'
                          ? 'bg-[#6366F1]/20 border-[#6366F1] text-white shadow-glow-indigo'
                          : 'bg-[#0A0F1D] border-[#1E293B] text-[#94A3B8]'
                      }`}
                    >
                      <Building2 className="w-4 h-4 sm:w-5 sm:h-5 text-[#818CF8] shrink-0" />
                      <div className="text-left">
                        <span className="block text-[11px] sm:text-xs font-bold">Office Day</span>
                        <span className="block text-[9px] text-[#818CF8]">-85% (0.15×)</span>
                      </div>
                    </button>

                    <button
                      onClick={() => setLocationContext('wfh')}
                      className={`p-2.5 sm:p-3 rounded-2xl border flex items-center gap-2 sm:gap-3 transition-all active:scale-95 ${
                        locationContext === 'wfh'
                          ? 'bg-[#10B981]/20 border-[#10B981] text-white shadow-glow-emerald'
                          : 'bg-[#0A0F1D] border-[#1E293B] text-[#94A3B8]'
                      }`}
                    >
                      <Home className="w-4 h-4 sm:w-5 sm:h-5 text-[#10B981] shrink-0" />
                      <div className="text-left">
                        <span className="block text-[11px] sm:text-xs font-bold">WFH / Off</span>
                        <span className="block text-[9px] text-[#10B981]">Normal (1.0×)</span>
                      </div>
                    </button>
                  </div>
                </div>

              </div>
            )}

          </div>

          {/* Right Column: Score Readout & Live Dynamic Curve Chart */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-4 sm:space-y-6 bg-[#0A0F1D] p-4 sm:p-6 rounded-2xl border border-[#1E293B]">
            
            {/* Live Score Display */}
            <div className="text-center space-y-1 sm:space-y-2">
              <span className="text-[10px] sm:text-xs font-mono uppercase tracking-wider text-[#94A3B8]">
                Computed Urgency Score
              </span>
              
              {engineMode === 'deadline' ? (
                <div>
                  <div className="text-4xl sm:text-5xl md:text-6xl font-black font-mono tracking-tight" style={{ color: deadlineResult.color }}>
                    {deadlineResult.score}
                  </div>
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold mt-1 sm:mt-2" style={{ backgroundColor: `${deadlineResult.color}20`, color: deadlineResult.color }}>
                    <Flame className="w-3.5 h-3.5" />
                    <span>{deadlineResult.label}</span>
                  </div>
                </div>
              ) : (
                <div>
                  <div className="text-4xl sm:text-5xl md:text-6xl font-black font-mono tracking-tight" style={{ color: maintenanceResult.color }}>
                    {maintenanceResult.score}
                  </div>
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold mt-1 sm:mt-2" style={{ backgroundColor: `${maintenanceResult.color}20`, color: maintenanceResult.color }}>
                    <RotateCw className="w-3.5 h-3.5" />
                    <span>{maintenanceResult.label} ({maintenanceResult.ratio}%)</span>
                  </div>
                </div>
              )}
            </div>

            {/* Dynamic Curve Graph Box */}
            <div className="p-3 sm:p-4 rounded-xl bg-[#0F172A] border border-[#1E293B] space-y-2">
              <div className="flex justify-between items-center text-xs text-[#94A3B8]">
                <span className="font-mono text-[9px] sm:text-[10px]">URGENCY SCALING CURVE</span>
                <span className="font-mono text-[9px] sm:text-[10px] text-[#818CF8]">t → Due Date</span>
              </div>
              
              <div className="w-full h-24 sm:h-32 relative flex items-center justify-center">
                <svg viewBox="0 0 300 130" className="w-full h-full overflow-visible">
                  {/* Grid Lines */}
                  <line x1="0" y1="20" x2="300" y2="20" stroke="#1E293B" strokeDasharray="3 3" />
                  <line x1="0" y1="70" x2="300" y2="70" stroke="#1E293B" strokeDasharray="3 3" />
                  <line x1="0" y1="125" x2="300" y2="125" stroke="#334155" />

                  {/* Curve Path */}
                  <path
                    d={deadlineSvgPath}
                    fill="none"
                    stroke="#6366F1"
                    strokeWidth="3"
                    className="transition-all duration-300"
                  />

                  {/* Current Position Marker Point */}
                  {engineMode === 'deadline' && (
                    <circle
                      cx={(1 - Math.min(25, daysRemaining) / 25) * 300}
                      cy={130 - (Math.min(1000, deadlineResult.score) / 1000) * 110}
                      r="6"
                      fill={deadlineResult.color}
                      className="animate-pulse"
                    />
                  )}
                </svg>
              </div>

              <div className="flex justify-between text-[8px] sm:text-[9px] font-mono text-[#64748B]">
                <span>25d Lead Out</span>
                <span>Ramp Zone</span>
                <span>Due (0d)</span>
              </div>
            </div>

            {/* Why Math Matters Explanation */}
            <div className="text-[11px] sm:text-xs text-[#94A3B8] leading-relaxed p-3 rounded-xl bg-[#0F172A] border border-[#1E293B]">
              💡 <strong className="text-white">Why this matters:</strong> LifeFlow smoothly elevates tasks starting 21 days before deadlines to prevent last-minute panic.
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
