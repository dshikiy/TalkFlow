"use client";

import { Flame, Star, Award, Gift, CheckCircle2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { useAppStore } from "@/store/useAppStore";
import { useEffect, useState } from "react";

const days = ["M", "T", "W", "T", "F", "S", "S"];

const badges = [
  { id: 1, name: "First Steps", description: "Complete your first lesson", icon: Award, color: "bg-blue-500", achieved: true },
  { id: 2, name: "On Fire", description: "Reach a 7-day streak", icon: Flame, color: "bg-accent-orange", achieved: true },
  { id: 3, name: "Vocabulary Master", description: "Learn 100 words", icon: Star, color: "bg-accent-yellow", achieved: false },
  { id: 4, name: "Night Owl", description: "Complete a lesson after 10 PM", icon: Award, color: "bg-purple-500", achieved: true },
];

export default function AchievementsPage() {
  const { streak } = useAppStore();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <div className="max-w-2xl mx-auto space-y-8 pb-10">
      <div>
        <h1 className="text-3xl font-bold text-slate-900">Streak & Rewards</h1>
        <p className="text-slate-500 mt-1">Keep learning every day to unlock special rewards.</p>
      </div>

      {/* Current Streak */}
      <div className="bg-white rounded-3xl p-8 border border-slate-100 shadow-sm text-center relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-accent-orange/5 to-transparent pointer-events-none" />
        
        <div className="w-24 h-24 mx-auto bg-accent-orange/10 rounded-full flex items-center justify-center mb-4 relative">
          <Flame size={48} className="text-accent-orange" fill="currentColor" />
          <div className="absolute -bottom-2 -right-2 w-8 h-8 bg-success rounded-full flex items-center justify-center text-white border-2 border-white">
            <CheckCircle2 size={16} />
          </div>
        </div>
        
        <h2 className="text-4xl font-extrabold text-slate-900 mb-2">{mounted ? streak : 0} Days</h2>
        <p className="text-slate-500 mb-8">You&apos;re on a roll! Come back tomorrow to keep it going.</p>

        {/* Weekly Calendar */}
        <div className="flex justify-between items-center max-w-sm mx-auto">
          {days.map((day, idx) => {
            const isCompleted = mounted && idx < (streak % 7 || 7);
            const isToday = mounted && idx === ((streak - 1) % 7);
            
            return (
              <div key={idx} className="flex flex-col items-center gap-2">
                <div className={cn(
                  "w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm transition-all",
                  isCompleted ? "bg-accent-orange text-white shadow-md shadow-accent-orange/20" : "bg-slate-100 text-slate-400",
                  isToday && "ring-4 ring-accent-orange/20"
                )}>
                  {isCompleted ? <Flame size={16} fill="currentColor" /> : day}
                </div>
                <span className={cn(
                  "text-xs font-medium",
                  isToday ? "text-slate-900" : "text-slate-400"
                )}>
                  {day}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Next Reward */}
      <div className="bg-gradient-to-r from-primary to-purple-600 rounded-3xl p-6 text-white shadow-lg shadow-primary/20 flex items-center gap-6">
        <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center shrink-0 backdrop-blur-sm">
          <Gift size={32} />
        </div>
        <div>
          <h3 className="font-bold text-lg mb-1">Upcoming Reward</h3>
          <p className="text-white/80 text-sm mb-3">Reach a 10-day streak to unlock a mystery chest!</p>
          <div className="h-2 bg-black/20 rounded-full overflow-hidden">
            <div className="h-full bg-white rounded-full transition-all" style={{ width: `${mounted ? (streak % 10) * 10 : 0}%` }} />
          </div>
          <p className="text-xs font-bold text-right mt-1 text-white/90">{mounted ? streak % 10 : 0}/10 Days</p>
        </div>
      </div>

      {/* Badges */}
      <div>
        <h3 className="font-bold text-slate-900 mb-4 px-2">Your Badges</h3>
        <div className="grid grid-cols-2 gap-4">
          {badges.map((badge) => (
            <div 
              key={badge.id}
              className={cn(
                "bg-white rounded-3xl p-5 border shadow-sm flex flex-col items-center text-center transition-all",
                badge.achieved ? "border-slate-200" : "border-slate-100 opacity-60 grayscale"
              )}
            >
              <div className={cn(
                "w-16 h-16 rounded-2xl flex items-center justify-center text-white mb-4 shadow-sm",
                badge.color
              )}>
                <badge.icon size={32} />
              </div>
              <h4 className="font-bold text-slate-900 mb-1">{badge.name}</h4>
              <p className="text-xs text-slate-500">{badge.description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
