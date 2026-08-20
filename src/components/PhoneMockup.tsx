import React, { useState } from 'react';
import {
  Sun,
  Flame,
  Clock,
  RotateCw,
  HeartPulse,
  Check,
  Calendar,
  ShoppingCart,
  Wifi,
  Battery,
  AlertCircle
} from 'lucide-react';
import { MOCK_BRIEFING, MOCK_TASKS, INITIAL_HABITS, GROCERY_AISLES } from '../data/content';
import confetti from 'canvas-confetti';

interface PhoneMockupProps {
  initialScreen?: 'home' | 'habits' | 'upkeep' | 'shopping';
  interactive?: boolean;
}

export const PhoneMockup: React.FC<PhoneMockupProps> = ({
  initialScreen = 'home',
  interactive = true,
}) => {
  const [currentScreen, setCurrentScreen] = useState<'home' | 'habits' | 'upkeep' | 'shopping'>(initialScreen);
  const [habitsState, setHabitsState] = useState(INITIAL_HABITS);
  const [groceryState, setGroceryState] = useState(GROCERY_AISLES);

  const toggleHabit = (id: string) => {
    setHabitsState((prev) =>
      prev.map((h) => {
        if (h.id === id) {
          const isNowCompleted = !h.isCompletedToday;
          if (isNowCompleted) {
            confetti({
              particleCount: 30,
              spread: 50,
              origin: { y: 0.75, x: 0.5 },
              colors: ['#10B981', '#6366F1', '#F59E0B'],
            });
          }
          return {
            ...h,
            isCompletedToday: isNowCompleted,
            currentStreak: isNowCompleted ? h.currentStreak + 1 : Math.max(0, h.currentStreak - 1),
            history: isNowCompleted
              ? [...h.history.slice(0, 20), true]
              : [...h.history.slice(0, 20), false],
          };
        }
        return h;
      })
    );
  };

  const toggleGroceryItem = (aisleIdx: number, itemIdx: number) => {
    setGroceryState((prev) => {
      const copy = JSON.parse(JSON.stringify(prev));
      copy[aisleIdx].items[itemIdx].checked = !copy[aisleIdx].items[itemIdx].checked;
      return copy;
    });
  };

  return (
    <div className="relative mx-auto w-full max-w-[310px] xs:max-w-[335px] sm:max-w-[365px]">
      {/* Ambient background glow behind phone */}
      <div className="absolute -inset-3 sm:-inset-4 bg-gradient-to-tr from-[#6366F1]/30 via-[#38BDF8]/10 to-[#10B981]/20 rounded-[44px] blur-2xl -z-10 opacity-70 animate-pulse-subtle" />

      {/* Android Device Outer Bezel */}
      <div className="relative rounded-[38px] sm:rounded-[42px] p-[8px] sm:p-[10px] bg-gradient-to-b from-[#334155] via-[#1E293B] to-[#0F172A] shadow-2xl border border-[#475569]/40">
        {/* Antenna / Volume / Power button hints */}
        <div className="absolute -left-[10px] sm:-left-[13px] top-24 sm:top-28 w-[2px] sm:w-[3px] h-8 sm:h-10 bg-[#334155] rounded-l-sm" />
        <div className="absolute -left-[10px] sm:-left-[13px] top-36 sm:top-42 w-[2px] sm:w-[3px] h-12 sm:h-14 bg-[#334155] rounded-l-sm" />
        <div className="absolute -right-[10px] sm:-right-[13px] top-28 sm:top-32 w-[2px] sm:w-[3px] h-10 sm:h-12 bg-[#334155] rounded-r-sm" />

        {/* Screen Display Container */}
        <div className="relative w-full aspect-[9/19.2] bg-[#0A0F1D] rounded-[30px] sm:rounded-[34px] overflow-hidden flex flex-col border border-[#1E293B] select-none text-left">
          
          {/* Top Status Bar & Camera Hole */}
          <div className="w-full bg-[#0A0F1D]/90 backdrop-blur-md px-4 sm:px-6 pt-2.5 sm:pt-3 pb-1.5 sm:pb-2 flex items-center justify-between text-[10px] sm:text-[11px] font-mono text-[#94A3B8] z-30">
            <span className="font-semibold text-white">07:00</span>
            <div className="w-3.5 h-3.5 sm:w-4 sm:h-4 bg-black rounded-full border border-[#1E293B] mx-auto" />
            <div className="flex items-center gap-1 sm:gap-1.5">
              <Wifi className="w-2.5 h-2.5 sm:w-3 sm:h-3 text-white" />
              <span className="text-[9px] sm:text-[10px] text-white">5G</span>
              <Battery className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-[#10B981]" />
            </div>
          </div>

          {/* App Screen Header Bar */}
          <div className="px-3 sm:px-4 py-1.5 sm:py-2 bg-[#0A0F1D] flex items-center justify-between border-b border-[#1E293B]/60 z-20">
            <div className="flex items-center gap-1.5 sm:gap-2">
              <div className="w-5 h-5 sm:w-6 sm:h-6 rounded-lg bg-[#6366F1] flex items-center justify-center p-0.5 shadow-glow-indigo">
                <img src="./icon.png" alt="LifeFlow" className="w-full h-full object-cover rounded-md" onError={(e) => { (e.target as HTMLElement).style.display = 'none'; }} />
              </div>
              <div>
                <h4 className="text-[11px] sm:text-xs font-bold text-white tracking-tight flex items-center gap-1">
                  LifeFlow
                  <span className="w-1.5 h-1.5 rounded-full bg-[#10B981] animate-ping" />
                </h4>
              </div>
            </div>
            <div className="flex items-center gap-1 text-[9px] sm:text-[10px] font-mono bg-[#1E293B] text-[#818CF8] px-1.5 sm:px-2 py-0.5 rounded-full border border-[#334155]">
              <span>WAL • 0.8ms</span>
            </div>
          </div>

          {/* Scrollable Screen Content Body */}
          <div className="flex-1 overflow-y-auto px-3 sm:px-3.5 py-2.5 sm:py-3 space-y-2.5 sm:space-y-3 scrollbar-none text-xs">
            
            {/* SCREEN 1: HOME & 7:00 AM BRIEF */}
            {currentScreen === 'home' && (
              <div className="space-y-2.5 sm:space-y-3 animate-fadeIn">
                {/* Metric Quick Stats */}
                <div className="grid grid-cols-3 gap-1 sm:gap-1.5">
                  <div className="p-1.5 sm:p-2 rounded-xl bg-[#0F172A] border border-[#F43F5E]/40 text-center">
                    <div className="flex items-center justify-center gap-1 text-[#F43F5E]">
                      <Flame className="w-2.5 h-2.5 sm:w-3 sm:h-3" />
                      <span className="font-bold font-mono text-[11px] sm:text-xs">1</span>
                    </div>
                    <span className="text-[8px] sm:text-[9px] text-[#94A3B8] block leading-tight">Critical</span>
                  </div>
                  <div className="p-1.5 sm:p-2 rounded-xl bg-[#0F172A] border border-[#F59E0B]/40 text-center">
                    <div className="flex items-center justify-center gap-1 text-[#F59E0B]">
                      <Clock className="w-2.5 h-2.5 sm:w-3 sm:h-3" />
                      <span className="font-bold font-mono text-[11px] sm:text-xs">2</span>
                    </div>
                    <span className="text-[8px] sm:text-[9px] text-[#94A3B8] block leading-tight">≤ 3 Days</span>
                  </div>
                  <div className="p-1.5 sm:p-2 rounded-xl bg-[#0F172A] border border-[#10B981]/40 text-center">
                    <div className="flex items-center justify-center gap-1 text-[#10B981]">
                      <RotateCw className="w-2.5 h-2.5 sm:w-3 sm:h-3" />
                      <span className="font-bold font-mono text-[11px] sm:text-xs">1</span>
                    </div>
                    <span className="text-[8px] sm:text-[9px] text-[#94A3B8] block leading-tight">Upkeep</span>
                  </div>
                </div>

                {/* 7:00 AM Morning Briefing Card */}
                <div className="p-2.5 sm:p-3 rounded-2xl bg-gradient-to-br from-[#0F172A] to-[#131F37] border border-[#6366F1]/40 shadow-glow-indigo space-y-1.5 sm:space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1 sm:gap-1.5 text-[#F59E0B]">
                      <Sun className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                      <span className="text-[10px] sm:text-[11px] font-bold text-white">7:00 AM Brief</span>
                    </div>
                    <span className="text-[8px] sm:text-[9px] font-mono px-1 sm:px-1.5 py-0.5 rounded bg-[#6366F1]/20 text-[#818CF8]">
                      Synthesized 03:00
                    </span>
                  </div>
                  <div className="p-1.5 rounded-lg bg-[#0A0F1D]/80 border border-[#1E293B] text-[9px] sm:text-[10px] text-[#C7D2FE] flex items-center gap-1.5">
                    <Calendar className="w-3 h-3 text-[#6366F1] shrink-0" />
                    <span className="truncate">{MOCK_BRIEFING.scheduleRhythm}</span>
                  </div>

                  {/* Today's Focus */}
                  <div className="space-y-0.5 sm:space-y-1">
                    <div className="flex items-center gap-1 text-[#F43F5E] text-[9px] sm:text-[10px] font-semibold">
                      <Flame className="w-2.5 h-2.5" />
                      <span>Today's Focus:</span>
                    </div>
                    <p className="text-[9px] sm:text-[10px] text-[#F8FAFC] pl-2.5 border-l-2 border-[#F43F5E]/60">
                      • {MOCK_BRIEFING.topPriorities[0]}
                    </p>
                  </div>

                  {/* Upkeep Spotlight */}
                  <div className="p-1.5 sm:p-2 rounded-xl bg-[#0A0F1D]/60 border border-[#10B981]/30">
                    <div className="flex items-center justify-between text-[9px] sm:text-[10px]">
                      <span className="font-semibold text-[#10B981] flex items-center gap-1 truncate">
                        <RotateCw className="w-2.5 h-2.5 shrink-0" /> Upkeep: {MOCK_BRIEFING.maintenanceSpotlight.title}
                      </span>
                    </div>
                    <p className="text-[8px] sm:text-[9px] text-[#94A3B8] mt-0.5">
                      {MOCK_BRIEFING.maintenanceSpotlight.suggestedAction}
                    </p>
                  </div>
                </div>

                {/* Quick Habit Flow Row */}
                <div className="p-2 sm:p-2.5 rounded-2xl bg-[#0F172A] border border-[#1E293B] space-y-1 sm:space-y-1.5">
                  <div className="flex items-center justify-between text-[9px] sm:text-[10px]">
                    <span className="font-semibold text-white flex items-center gap-1">
                      <HeartPulse className="w-2.5 h-2.5 sm:w-3 sm:h-3 text-[#6366F1]" /> Daily Habits
                    </span>
                    <span className="text-[#94A3B8] text-[8px] sm:text-[9px] font-mono">
                      {habitsState.filter((h) => h.isCompletedToday).length}/{habitsState.length} Done
                    </span>
                  </div>
                  <div className="flex gap-1.5 overflow-x-auto py-0.5 scrollbar-none">
                    {habitsState.map((h) => (
                      <button
                        key={h.id}
                        onClick={() => toggleHabit(h.id)}
                        className={`flex items-center gap-1.5 px-2 py-1 rounded-xl text-[9px] sm:text-[10px] transition-all border shrink-0 active:scale-95 ${
                          h.isCompletedToday
                            ? 'bg-[#10B981]/20 border-[#10B981] text-white'
                            : 'bg-[#1E293B]/60 border-[#334155] text-[#94A3B8]'
                        }`}
                      >
                        <div
                          className={`w-3 h-3 sm:w-3.5 sm:h-3.5 rounded-full flex items-center justify-center ${
                            h.isCompletedToday ? 'bg-[#10B981]' : 'border border-gray-500'
                          }`}
                        >
                          {h.isCompletedToday && <Check className="w-2 h-2 text-white" strokeWidth={3} />}
                        </div>
                        <span className="truncate max-w-[80px]">{h.title}</span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Mathematical Priority Task Cards */}
                <div className="space-y-1.5">
                  <span className="text-[9px] sm:text-[10px] font-mono uppercase tracking-wider text-[#64748B]">
                    Dynamic Urgency Stream
                  </span>
                  {MOCK_TASKS.slice(0, 2).map((t) => (
                    <div
                      key={t.id}
                      className={`p-2 sm:p-2.5 rounded-xl bg-[#0F172A] border transition-all ${
                        t.urgencyLabel === 'Critical'
                          ? 'border-[#F43F5E]/60 shadow-glow-rose/20'
                          : 'border-[#F59E0B]/40'
                      }`}
                    >
                      <div className="flex items-center justify-between mb-0.5">
                        <span
                          className={`text-[8px] sm:text-[9px] font-mono px-1 sm:px-1.5 py-0.2 rounded uppercase font-bold ${
                            t.urgencyLabel === 'Critical'
                              ? 'bg-[#F43F5E]/20 text-[#F43F5E]'
                              : 'bg-[#F59E0B]/20 text-[#F59E0B]'
                          }`}
                        >
                          Score: {t.urgencyScore}
                        </span>
                        <span className="text-[8px] sm:text-[9px] text-[#94A3B8]">{t.dueDate}</span>
                      </div>
                      <h5 className="text-[10px] sm:text-[11px] font-medium text-white truncate">{t.title}</h5>
                      <div className="flex items-center justify-between mt-1 text-[8px] sm:text-[9px] text-[#94A3B8]">
                        <span>{t.category}</span>
                        <span>{t.leadTimeDays}d Ramp</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* SCREEN 2: 21-DAY HABIT ACHIEVEMENT MATRIX */}
            {currentScreen === 'habits' && (
              <div className="space-y-2.5 sm:space-y-3 animate-fadeIn">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] sm:text-xs font-bold text-white flex items-center gap-1">
                    <HeartPulse className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-[#10B981]" /> 21-Day Habit Grids
                  </span>
                  <span className="text-[8px] sm:text-[9px] text-[#94A3B8]">Tap to toggle</span>
                </div>

                {habitsState.map((habit) => (
                  <div
                    key={habit.id}
                    className={`p-2.5 sm:p-3 rounded-2xl bg-[#0F172A] border transition-all ${
                      habit.isCompletedToday ? 'border-[#10B981]/60' : 'border-[#1E293B]'
                    }`}
                  >
                    <div className="flex items-start justify-between">
                      <div>
                        <div className="flex items-center gap-1 text-[8px] sm:text-[9px] text-[#818CF8]">
                          <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: habit.color }} />
                          <span>{habit.category}</span>
                        </div>
                        <h5 className="text-[11px] sm:text-xs font-semibold text-white mt-0.5">{habit.title}</h5>
                      </div>
                      <button
                        onClick={() => toggleHabit(habit.id)}
                        className={`w-5 h-5 sm:w-6 sm:h-6 rounded-full flex items-center justify-center border transition-all active:scale-95 ${
                          habit.isCompletedToday
                            ? 'bg-[#10B981] border-[#10B981] shadow-glow-emerald'
                            : 'border-[#475569] hover:border-white'
                        }`}
                      >
                        {habit.isCompletedToday ? (
                          <Check className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-white" strokeWidth={3} />
                        ) : (
                          <div className="w-1.5 h-1.5 rounded-full bg-[#334155]" />
                        )}
                      </button>
                    </div>

                    {/* Streak stats */}
                    <div className="grid grid-cols-3 gap-1 my-1.5 sm:my-2 bg-[#0A0F1D] p-1 sm:p-1.5 rounded-xl border border-[#1E293B] text-center">
                      <div>
                        <span className="text-[9px] sm:text-[10px] font-bold text-[#F59E0B] font-mono">
                          🔥 {habit.currentStreak}d
                        </span>
                        <span className="block text-[7px] sm:text-[8px] text-[#64748B]">Streak</span>
                      </div>
                      <div>
                        <span className="text-[9px] sm:text-[10px] font-bold text-[#818CF8] font-mono">
                          🏆 {habit.bestStreak}d
                        </span>
                        <span className="block text-[7px] sm:text-[8px] text-[#64748B]">Best</span>
                      </div>
                      <div>
                        <span className="text-[9px] sm:text-[10px] font-bold text-[#10B981] font-mono">
                          {habit.completionRate30d}%
                        </span>
                        <span className="block text-[7px] sm:text-[8px] text-[#64748B]">Rate</span>
                      </div>
                    </div>

                    {/* 21-day dot history grid */}
                    <div className="space-y-0.5 sm:space-y-1">
                      <span className="text-[7px] sm:text-[8px] font-mono uppercase text-[#64748B]">
                        Past 21 Days Matrix
                      </span>
                      <div className="grid grid-cols-7 gap-1">
                        {habit.history.map((done, idx) => (
                          <div
                            key={idx}
                            className={`h-3 sm:h-3.5 rounded-sm flex items-center justify-center transition-all ${
                              done
                                ? 'bg-[#10B981]'
                                : 'bg-[#1E293B] border border-[#334155]'
                            } ${idx === 20 ? 'ring-1 ring-[#F59E0B]' : ''}`}
                            title={`Day ${idx + 1}`}
                          >
                            {done && <Check className="w-1.5 h-1.5 sm:w-2 sm:h-2 text-white" strokeWidth={3} />}
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* SCREEN 3: UPKEEP & STALENESS HUB */}
            {currentScreen === 'upkeep' && (
              <div className="space-y-2.5 sm:space-y-3 animate-fadeIn">
                <div className="p-2 sm:p-2.5 rounded-xl bg-[#0F172A] border border-[#1E293B] flex items-center justify-between">
                  <div>
                    <h5 className="text-[11px] sm:text-xs font-bold text-white">Upkeep & Decay Curves</h5>
                    <span className="text-[8px] sm:text-[9px] text-[#94A3B8]">Non-linear chore decay</span>
                  </div>
                  <span className="text-[9px] sm:text-[10px] font-mono text-[#10B981] bg-[#10B981]/10 px-1.5 py-0.5 rounded border border-[#10B981]/30">
                    β = 1.8 Curve
                  </span>
                </div>

                <div className="p-2.5 sm:p-3 rounded-2xl bg-[#0F172A] border border-[#F59E0B]/50 space-y-1.5">
                  <div className="flex items-center justify-between">
                    <span className="text-[9px] sm:text-[10px] font-bold text-[#F59E0B] flex items-center gap-1 truncate">
                      <AlertCircle className="w-2.5 h-2.5 sm:w-3 sm:h-3 shrink-0" /> HVAC Filter Replacement
                    </span>
                    <span className="text-[8px] sm:text-[9px] font-mono text-[#F43F5E]">14d Stale</span>
                  </div>
                  <div className="w-full bg-[#1E293B] h-1.5 sm:h-2 rounded-full overflow-hidden">
                    <div className="bg-gradient-to-r from-[#10B981] via-[#F59E0B] to-[#F43F5E] h-full w-[85%]" />
                  </div>
                  <div className="flex justify-between text-[7px] sm:text-[8px] text-[#94A3B8]">
                    <span>Cadence: 30 days</span>
                    <span>Staleness: 145%</span>
                  </div>
                  <div className="p-1.5 rounded-lg bg-[#0A0F1D] text-[8px] sm:text-[9px] text-[#94A3B8] border border-[#1E293B]">
                    💡 <strong className="text-white">Smart Pushback</strong>: Suppressed on office days.
                  </div>
                </div>

                <div className="p-2.5 sm:p-3 rounded-2xl bg-[#0F172A] border border-[#1E293B] space-y-1.5">
                  <div className="flex items-center justify-between">
                    <span className="text-[9px] sm:text-[10px] font-bold text-white truncate">Water Indoor Plants</span>
                    <span className="text-[8px] sm:text-[9px] font-mono text-[#10B981]">Fresh (Day 2/7)</span>
                  </div>
                  <div className="w-full bg-[#1E293B] h-1.5 sm:h-2 rounded-full overflow-hidden">
                    <div className="bg-[#10B981] h-full w-[28%]" />
                  </div>
                  <div className="flex justify-between text-[7px] sm:text-[8px] text-[#94A3B8]">
                    <span>Aggressive Spike (β = 2.5)</span>
                    <span>Urgency: 12 (Quiet)</span>
                  </div>
                </div>
              </div>
            )}

            {/* SCREEN 4: AISLE-GROUPED SHOPPING */}
            {currentScreen === 'shopping' && (
              <div className="space-y-2.5 sm:space-y-3 animate-fadeIn">
                <div className="flex items-center justify-between">
                  <div>
                    <h5 className="text-[11px] sm:text-xs font-bold text-white flex items-center gap-1">
                      <ShoppingCart className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-[#38BDF8]" /> Grocery Aisles
                    </h5>
                    <span className="text-[8px] sm:text-[9px] text-[#94A3B8]">Gemini 3.1 Pro Voice extraction</span>
                  </div>
                </div>

                {groceryState.map((aisle, aisleIdx) => (
                  <div key={aisle.name} className="p-2 sm:p-2.5 rounded-xl bg-[#0F172A] border border-[#1E293B] space-y-1">
                    <div className="flex items-center justify-between">
                      <span className="text-[9px] sm:text-[10px] font-bold text-white flex items-center gap-1.5 truncate">
                        <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: aisle.color }} />
                        {aisle.name}
                      </span>
                      <span className="text-[7px] sm:text-[8px] font-mono text-[#64748B]">
                        {aisle.items.filter((i) => i.checked).length}/{aisle.items.length}
                      </span>
                    </div>

                    <div className="space-y-1">
                      {aisle.items.map((item, itemIdx) => (
                        <button
                          key={item.name}
                          onClick={() => toggleGroceryItem(aisleIdx, itemIdx)}
                          className="w-full flex items-center justify-between p-1 sm:p-1.5 rounded-lg bg-[#0A0F1D] border border-[#1E293B]/60 text-left hover:border-[#334155] transition-colors active:scale-98"
                        >
                          <span
                            className={`text-[9px] sm:text-[10px] truncate pr-1 ${
                              item.checked ? 'line-through text-[#64748B]' : 'text-[#F8FAFC]'
                            }`}
                          >
                            {item.name}
                          </span>
                          <div
                            className={`w-3 h-3 sm:w-3.5 sm:h-3.5 rounded flex items-center justify-center border shrink-0 ${
                              item.checked
                                ? 'bg-[#10B981] border-[#10B981]'
                                : 'border-[#475569]'
                            }`}
                          >
                            {item.checked && <Check className="w-2 h-2 text-white" strokeWidth={3} />}
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}

          </div>

          {/* Bottom App Navigation Bar */}
          <div className="w-full bg-[#0F172A]/95 backdrop-blur-md px-2 sm:px-4 py-1.5 sm:py-2 border-t border-[#1E293B] grid grid-cols-4 gap-0.5 text-center z-30">
            <button
              onClick={() => setCurrentScreen('home')}
              className={`flex flex-col items-center gap-0.5 py-1 rounded-lg transition-colors active:scale-95 ${
                currentScreen === 'home' ? 'text-[#6366F1]' : 'text-[#64748B] hover:text-[#94A3B8]'
              }`}
            >
              <Sun className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              <span className="text-[8px] sm:text-[9px] font-medium">Focus</span>
            </button>

            <button
              onClick={() => setCurrentScreen('habits')}
              className={`flex flex-col items-center gap-0.5 py-1 rounded-lg transition-colors active:scale-95 ${
                currentScreen === 'habits' ? 'text-[#10B981]' : 'text-[#64748B] hover:text-[#94A3B8]'
              }`}
            >
              <HeartPulse className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              <span className="text-[8px] sm:text-[9px] font-medium">Habits</span>
            </button>

            <button
              onClick={() => setCurrentScreen('upkeep')}
              className={`flex flex-col items-center gap-0.5 py-1 rounded-lg transition-colors active:scale-95 ${
                currentScreen === 'upkeep' ? 'text-[#F59E0B]' : 'text-[#64748B] hover:text-[#94A3B8]'
              }`}
            >
              <RotateCw className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              <span className="text-[8px] sm:text-[9px] font-medium">Upkeep</span>
            </button>

            <button
              onClick={() => setCurrentScreen('shopping')}
              className={`flex flex-col items-center gap-0.5 py-1 rounded-lg transition-colors active:scale-95 ${
                currentScreen === 'shopping' ? 'text-[#38BDF8]' : 'text-[#64748B] hover:text-[#94A3B8]'
              }`}
            >
              <ShoppingCart className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              <span className="text-[8px] sm:text-[9px] font-medium">Shop</span>
            </button>
          </div>

          {/* Android Bottom Gesture Bar */}
          <div className="w-full bg-[#0F172A] py-1 sm:py-1.5 flex justify-center">
            <div className="w-20 sm:w-24 h-1 bg-gray-500/50 rounded-full" />
          </div>

        </div>
      </div>

      {/* Interactive Hint Indicator */}
      {interactive && (
        <div className="mt-3 sm:mt-4 flex items-center justify-center gap-1.5 sm:gap-2 text-[11px] sm:text-xs text-[#94A3B8]">
          <span className="w-2 h-2 rounded-full bg-[#10B981] animate-ping" />
          <span>Interactive Preview — Tap tabs & check items</span>
        </div>
      )}
    </div>
  );
};
