import React, { useState } from 'react';
import {
  HeartPulse,
  Flame,
  Trophy,
  Percent,
  Check,
  Zap,
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { INITIAL_HABITS, HabitItem } from '../data/content';

export const HabitMatrixDemo: React.FC = () => {
  const [habits, setHabits] = useState<HabitItem[]>(INITIAL_HABITS);

  const toggleDay = (habitId: string, dayIndex: number) => {
    setHabits((prev) =>
      prev.map((h) => {
        if (h.id === habitId) {
          const newHistory = [...h.history];
          const newStatus = !newHistory[dayIndex];
          newHistory[dayIndex] = newStatus;

          // If toggling today (index 20)
          const isToday = dayIndex === 20;
          if (newStatus) {
            confetti({
              particleCount: 35,
              spread: 60,
              origin: { y: 0.6 },
              colors: ['#10B981', '#6366F1', '#F59E0B'],
            });
          }

          const completedCount = newHistory.filter(Boolean).length;
          const rate = Math.round((completedCount / newHistory.length) * 100);

          return {
            ...h,
            history: newHistory,
            isCompletedToday: isToday ? newStatus : h.isCompletedToday,
            currentStreak: newStatus ? h.currentStreak + 1 : Math.max(0, h.currentStreak - 1),
            completionRate30d: rate,
          };
        }
        return h;
      })
    );
  };

  return (
    <section id="habits" className="py-16 sm:py-24 bg-[#0A0F1D] border-t border-[#1E293B]">
      <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3 sm:space-y-4 mb-10 sm:mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#10B981]/10 border border-[#10B981]/30 text-[#10B981] text-xs font-mono uppercase tracking-wider">
            <HeartPulse className="w-3.5 h-3.5" />
            <span>Consistency Rhythm</span>
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-white tracking-tight">
            21-Day Habit Achievement Matrix
          </h2>
          <p className="text-[#94A3B8] text-sm sm:text-base md:text-lg">
            Tap the dots below to test how LifeFlow visualizes your daily consistency over the last 21 days.
          </p>
        </div>

        {/* Habits Matrix Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
          {habits.map((habit) => (
            <div
              key={habit.id}
              className={`rounded-3xl p-5 sm:p-6 bg-[#0F172A] border transition-all duration-300 flex flex-col justify-between space-y-4 sm:space-y-5 shadow-xl ${
                habit.isCompletedToday ? 'border-[#10B981]/60 shadow-glow-emerald/10' : 'border-[#1E293B]'
              }`}
            >
              {/* Card Header */}
              <div className="flex items-start justify-between">
                <div>
                  <div className="flex items-center gap-1.5 text-xs font-mono text-[#818CF8]">
                    <span className="w-2 h-2 rounded-full" style={{ backgroundColor: habit.color }} />
                    <span>{habit.category}</span>
                    <span className="text-[#64748B]">• {habit.frequency}</span>
                  </div>
                  <h3 className="text-base sm:text-lg font-bold text-white mt-1">{habit.title}</h3>
                </div>

                {/* 1-Tap Toggle Today Button */}
                <button
                  onClick={() => toggleDay(habit.id, 20)}
                  className={`w-9 h-9 sm:w-10 sm:h-10 rounded-2xl flex items-center justify-center border transition-all shadow-md active:scale-95 ${
                    habit.isCompletedToday
                      ? 'bg-[#10B981] border-[#10B981] shadow-glow-emerald text-white'
                      : 'border-[#334155] bg-[#0A0F1D] text-transparent hover:border-[#10B981]/50'
                  }`}
                  title="Toggle Today"
                >
                  <Check className="w-4 h-4 sm:w-5 sm:h-5" strokeWidth={3} />
                </button>
              </div>

              {/* Metrics Row */}
              <div className="grid grid-cols-3 gap-1.5 bg-[#0A0F1D] p-2.5 rounded-2xl border border-[#1E293B] text-center">
                <div>
                  <div className="flex items-center justify-center gap-1 text-[#F59E0B] font-bold font-mono text-xs sm:text-sm">
                    <Flame className="w-3 h-3" />
                    <span>{habit.currentStreak}d</span>
                  </div>
                  <span className="text-[9px] sm:text-[10px] text-[#64748B]">Streak</span>
                </div>

                <div>
                  <div className="flex items-center justify-center gap-1 text-[#818CF8] font-bold font-mono text-xs sm:text-sm">
                    <Trophy className="w-3 h-3" />
                    <span>{habit.bestStreak}d</span>
                  </div>
                  <span className="text-[9px] sm:text-[10px] text-[#64748B]">Best</span>
                </div>

                <div>
                  <div className="flex items-center justify-center gap-1 text-[#10B981] font-bold font-mono text-xs sm:text-sm">
                    <Percent className="w-3 h-3" />
                    <span>{habit.completionRate30d}%</span>
                  </div>
                  <span className="text-[9px] sm:text-[10px] text-[#64748B]">Rate</span>
                </div>
              </div>

              {/* 21-Day Dot Matrix */}
              <div className="space-y-1.5">
                <div className="flex justify-between items-center text-[9px] sm:text-[10px] font-mono text-[#64748B]">
                  <span>21 DAYS AGO</span>
                  <span className="text-[#10B981]">TAP TO TEST</span>
                  <span className="text-white font-bold">TODAY</span>
                </div>

                <div className="grid grid-cols-7 gap-1 sm:gap-1.5 p-2 sm:p-2.5 rounded-2xl bg-[#0A0F1D] border border-[#1E293B]">
                  {habit.history.map((done, idx) => (
                    <button
                      key={idx}
                      onClick={() => toggleDay(habit.id, idx)}
                      className={`h-8 sm:h-7 rounded-lg flex items-center justify-center transition-all active:scale-90 ${
                        done
                          ? 'bg-[#10B981] text-white shadow-glow-emerald/30'
                          : 'bg-[#1E293B] border border-[#334155] text-transparent hover:border-[#64748B]'
                      } ${idx === 20 ? 'ring-2 ring-[#F59E0B] ring-offset-1 ring-offset-[#0A0F1D]' : ''}`}
                      title={`Day ${idx + 1}`}
                    >
                      {done && <Check className="w-3 h-3 sm:w-3.5 sm:h-3.5" strokeWidth={3} />}
                    </button>
                  ))}
                </div>
              </div>

              {/* Bottom Feature Tag */}
              <div className="text-[11px] sm:text-xs text-[#94A3B8] flex items-center gap-1.5 pt-2 border-t border-[#1E293B]/60">
                <Zap className="w-3.5 h-3.5 text-[#10B981]" />
                <span>Integrated into 7:00 AM Morning Brief</span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
