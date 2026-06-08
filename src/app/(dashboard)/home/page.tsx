"use client";

import { useAppStore } from "@/store/useAppStore";
import { useEffect, useMemo, useState } from "react";
import type { ComponentType } from "react";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  CalendarCheck2,
  CheckCircle2,
  Clock3,
  Target,
  Trophy,
  Zap,
} from "lucide-react";
import { motion } from "framer-motion";
import { dashboardActivity, skillHighlights } from "@/constants/talkflow";

function StatCard({
  label,
  value,
  detail,
  icon: Icon,
}: {
  label: string;
  value: string | number;
  detail: string;
  icon: ComponentType<{ size?: number; className?: string }>;
}) {
  return (
    <div className="rounded-2xl border border-border bg-white p-5 shadow-sm">
      <div className="mb-5 flex items-center justify-between">
        <div className="flex size-11 items-center justify-center rounded-2xl bg-primary/10 text-primary">
          <Icon size={22} />
        </div>
        <span className="text-xs font-bold uppercase tracking-[0.14em] text-slate-400">{label}</span>
      </div>
      <p className="text-3xl font-extrabold text-slate-950">{value}</p>
      <p className="mt-1 text-sm text-slate-500">{detail}</p>
    </div>
  );
}

export default function HomePage() {
  const { user, streak, points, dailyGoal, lessons, dictionary } = useAppStore();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const activeLesson = lessons.find((lesson) => lesson.status === "in-progress") || lessons[0];
  const learnedWords = dictionary.filter((word) => word.isLearned).length;
  const completedLessons = lessons.filter((lesson) => lesson.status === "completed").length;
  const weeklyGoalPercent = mounted ? Math.min(100, Math.round((dailyGoal.current / dailyGoal.target) * 100)) : 0;
  const currentLevel = completedLessons >= 10 ? "B1" : completedLessons >= 5 ? "A2" : "A1";

  const recentActivity = useMemo(() => dashboardActivity, []);

  return (
    <div className="mx-auto max-w-6xl space-y-8 pb-10">
      <motion.section
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        className="overflow-hidden rounded-2xl bg-slate-950 p-6 text-white shadow-2xl shadow-slate-300/60 md:p-8"
      >
        <div className="grid gap-8 lg:grid-cols-[1fr_360px] lg:items-center">
          <div>
            <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm font-bold text-sky-100 ring-1 ring-white/10">
              <Zap size={16} className="text-secondary" />
              Welcome back to TalkFlow
            </div>
            <h1 className="text-3xl font-extrabold tracking-tight md:text-5xl">
              Hi, {mounted && user ? user.name : "Student"}. Ready for real English practice?
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-7 text-slate-300 md:text-lg">
              Keep building speaking, reading, listening, and writing skills with focused daily sessions.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                href={activeLesson ? `/lessons/${activeLesson.id}` : "/lessons"}
                className="inline-flex items-center justify-center gap-2 rounded-2xl bg-primary px-6 py-3.5 font-bold text-white shadow-lg shadow-primary/30 transition hover:-translate-y-0.5 hover:bg-blue-700"
              >
                Continue Learning <ArrowRight size={18} />
              </Link>
              <Link
                href="/speaking"
                className="inline-flex items-center justify-center rounded-2xl bg-white px-6 py-3.5 font-bold text-slate-950 transition hover:-translate-y-0.5"
              >
                Join Speaking Club
              </Link>
            </div>
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/10 p-5 backdrop-blur">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-semibold text-slate-300">Weekly Goal</p>
                <p className="mt-1 text-3xl font-extrabold">{weeklyGoalPercent}%</p>
              </div>
              <div className="flex size-14 items-center justify-center rounded-2xl bg-secondary text-slate-950">
                <Target size={28} />
              </div>
            </div>
            <div className="mt-6 h-3 overflow-hidden rounded-full bg-white/10">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${weeklyGoalPercent}%` }}
                transition={{ duration: 1.1 }}
                className="h-full rounded-full bg-secondary"
              />
            </div>
            <div className="mt-4 flex items-center justify-between text-sm text-slate-300">
              <span>{mounted ? dailyGoal.current : 0} XP earned</span>
              <span>{mounted ? dailyGoal.target : 0} XP target</span>
            </div>
          </div>
        </div>
      </motion.section>

      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Words Learned" value={mounted ? learnedWords : 0} detail="Vocabulary in review" icon={BookOpen} />
        <StatCard label="Time Spent" value="6h 40m" detail="This week" icon={Clock3} />
        <StatCard label="Current Level" value={currentLevel} detail="Beginner to intermediate path" icon={Trophy} />
        <StatCard label="User Progress" value={`${mounted ? points : 0} XP`} detail={`${mounted ? streak : 0}-day practice streak`} icon={CalendarCheck2} />
      </section>

      <section className="grid gap-6 lg:grid-cols-[1.25fr_0.75fr]">
        <div className="rounded-2xl border border-border bg-white p-6 shadow-sm">
          <div className="flex items-center justify-between gap-4">
            <div>
              <h2 className="text-2xl font-extrabold text-slate-950">Continue Learning</h2>
              <p className="mt-1 text-sm text-slate-500">Resume your current practical English unit.</p>
            </div>
            <Link href="/lessons" className="text-sm font-bold text-primary hover:text-blue-700">
              All lessons
            </Link>
          </div>

          {mounted && activeLesson ? (
            <div className="mt-6 rounded-2xl border border-border bg-slate-50 p-5">
              <div className="flex flex-col gap-5 md:flex-row md:items-center">
                <div className="flex size-16 shrink-0 items-center justify-center rounded-2xl bg-primary text-white">
                  <BookOpen size={30} />
                </div>
                <div className="flex-1">
                  <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-primary">Unit {activeLesson.id}</p>
                  <h3 className="mt-1 text-xl font-extrabold text-slate-950">{activeLesson.title}</h3>
                  <p className="mt-1 text-sm leading-6 text-slate-600">{activeLesson.description}</p>
                  <div className="mt-4 h-3 overflow-hidden rounded-full bg-slate-200">
                    <div className="h-full rounded-full bg-primary" style={{ width: `${activeLesson.progress}%` }} />
                  </div>
                </div>
                <Link
                  href={`/lessons/${activeLesson.id}`}
                  className="inline-flex items-center justify-center rounded-2xl bg-primary px-5 py-3 font-bold text-white shadow-lg shadow-primary/20 transition hover:bg-blue-700"
                >
                  Continue
                </Link>
              </div>
            </div>
          ) : (
            <div className="mt-6 rounded-2xl border border-dashed border-border p-8 text-center text-slate-500">
              Your next lesson will appear here after you start learning.
            </div>
          )}
        </div>

        <div className="rounded-2xl border border-border bg-white p-6 shadow-sm">
          <h2 className="text-2xl font-extrabold text-slate-950">Recent Activity</h2>
          <div className="mt-5 space-y-4">
            {recentActivity.map((activity) => (
              <div key={activity.title} className="flex gap-3">
                <div className="flex size-10 shrink-0 items-center justify-center rounded-2xl bg-success/10 text-success">
                  <activity.icon size={20} />
                </div>
                <div>
                  <p className="font-bold text-slate-900">{activity.title}</p>
                  <p className="text-sm text-slate-500">{activity.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {skillHighlights.map((skill) => (
          <Link
            key={skill.key}
            href={skill.href}
            className="rounded-2xl border border-border bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:border-primary/30 hover:shadow-xl hover:shadow-slate-200/80"
          >
            <div className={`mb-5 flex size-12 items-center justify-center rounded-2xl ${skill.bg} ${skill.color}`}>
              <skill.icon size={24} />
            </div>
            <div className="flex items-center justify-between">
              <h3 className="font-extrabold text-slate-950">{skill.title} Progress</h3>
              <CheckCircle2 size={18} className="text-success" />
            </div>
            <div className="mt-4 h-3 overflow-hidden rounded-full bg-slate-100">
              <div className="h-full rounded-full bg-primary" style={{ width: `${skill.progress}%` }} />
            </div>
            <p className="mt-3 text-sm font-bold text-slate-500">{skill.progress}% complete</p>
          </Link>
        ))}
      </section>
    </div>
  );
}
