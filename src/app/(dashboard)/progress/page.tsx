"use client";

import { useEffect, useState } from "react";
import { Bar, BarChart, Cell, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { BookOpen, Clock3, Target, Trophy, Zap } from "lucide-react";
import { motion } from "framer-motion";
import { useAppStore } from "@/store/useAppStore";

const skillData = [
  { name: "Speaking", score: 68, color: "#2563EB" },
  { name: "Reading", score: 74, color: "#38BDF8" },
  { name: "Listening", score: 61, color: "#8B5CF6" },
  { name: "Writing", score: 52, color: "#22C55E" },
];

export default function ProgressPage() {
  const [mounted, setMounted] = useState(false);
  const { lessons, points, dictionary } = useAppStore();

  useEffect(() => {
    setMounted(true);
  }, []);

  const completedLessons = lessons.filter((lesson) => lesson.status === "completed").length;
  const overallProgress = Math.round((completedLessons / lessons.length) * 100) || 0;
  const learnedWords = dictionary.filter((word) => word.isLearned).length;
  const currentLevel = completedLessons >= 10 ? "B1" : completedLessons >= 5 ? "A2" : "A1";

  return (
    <div className="mx-auto max-w-5xl space-y-8 pb-10">
      <div>
        <h1 className="text-3xl font-extrabold text-slate-950">Progress</h1>
        <p className="mt-1 text-slate-500">Track your TalkFlow learning momentum across practical English skills.</p>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        <div className="rounded-2xl border border-border bg-white p-8 text-center shadow-sm">
          <h2 className="mb-6 text-left text-lg font-extrabold text-slate-950">User Progress</h2>
          <div className="relative mx-auto flex size-48 items-center justify-center">
            <svg className="h-full w-full -rotate-90" viewBox="0 0 100 100">
              <circle className="stroke-slate-100" strokeWidth="10" cx="50" cy="50" r="40" fill="transparent" />
              <motion.circle
                className="stroke-primary"
                strokeWidth="10"
                strokeLinecap="round"
                cx="50"
                cy="50"
                r="40"
                fill="transparent"
                initial={{ strokeDasharray: "0 251.2" }}
                animate={mounted ? { strokeDasharray: `${(overallProgress / 100) * 251.2} 251.2` } : {}}
                transition={{ duration: 1.2, ease: "easeOut" }}
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-4xl font-extrabold text-slate-950">{mounted ? overallProgress : 0}%</span>
              <span className="mt-1 text-xs font-extrabold uppercase tracking-[0.16em] text-slate-400">{currentLevel}</span>
            </div>
          </div>
          <p className="mt-6 text-sm leading-6 text-slate-500">
            {overallProgress === 0
              ? "Start your first lesson to unlock detailed progress."
              : "Nice momentum. Keep practicing across all four skills."}
          </p>
        </div>

        <div className="grid gap-4 md:col-span-2 sm:grid-cols-2">
          {[
            { label: "Lessons Completed", value: mounted ? completedLessons : 0, icon: Target, color: "bg-primary text-white" },
            { label: "Total XP", value: mounted ? points : 0, icon: Zap, color: "bg-slate-950 text-white" },
            { label: "Words Learned", value: mounted ? learnedWords : 0, icon: BookOpen, color: "bg-white text-primary" },
            { label: "Time Spent", value: "6h 40m", icon: Clock3, color: "bg-white text-violet-500" },
          ].map((stat) => (
            <div key={stat.label} className="rounded-2xl border border-border bg-white p-6 shadow-sm">
              <div className={`mb-5 flex size-12 items-center justify-center rounded-2xl ${stat.color}`}>
                <stat.icon size={24} />
              </div>
              <h3 className="text-3xl font-extrabold text-slate-950">{stat.value}</h3>
              <p className="mt-1 text-sm font-semibold text-slate-500">{stat.label}</p>
            </div>
          ))}
          <div className="rounded-2xl border border-border bg-white p-6 shadow-sm sm:col-span-2">
            <div className="flex items-center gap-4">
              <div className="flex size-14 items-center justify-center rounded-2xl bg-success/10 text-success">
                <Trophy size={28} />
              </div>
              <div>
                <h3 className="text-lg font-extrabold text-slate-950">Current Level: {currentLevel}</h3>
                <p className="text-sm text-slate-500">Beginner to intermediate English path.</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="rounded-2xl border border-border bg-white p-6 shadow-sm md:p-8">
        <h2 className="mb-8 text-lg font-extrabold text-slate-950">Skill Progress</h2>
        <div className="h-[300px] w-full">
          {mounted && (
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={skillData} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: "#64748b", fontSize: 12, fontWeight: 600 }} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{ fill: "#94a3b8", fontSize: 12 }} dx={-10} />
                <Tooltip cursor={{ fill: "#f8fafc", radius: 16 }} contentStyle={{ borderRadius: "16px", border: "1px solid #E2E8F0", boxShadow: "0 18px 45px rgb(15 23 42 / 0.08)" }} />
                <Bar dataKey="score" radius={[8, 8, 8, 8]} barSize={44} animationDuration={1200}>
                  {skillData.map((entry) => (
                    <Cell key={entry.name} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          )}
        </div>
      </div>
    </div>
  );
}
