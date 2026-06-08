"use client";

import { BookOpen, CheckCircle2, Library, ListChecks } from "lucide-react";

const levels = [
  { level: "A1", progress: 72, books: 8, stories: 14, vocabulary: 120 },
  { level: "A2", progress: 46, books: 10, stories: 18, vocabulary: 210 },
  { level: "B1", progress: 18, books: 12, stories: 20, vocabulary: 320 },
];

export default function ReadingPage() {
  return (
    <div className="space-y-8 pb-10">
      <section>
        <p className="text-sm font-extrabold uppercase tracking-[0.18em] text-primary">Reading</p>
        <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-950 md:text-5xl">Read level-based books and stories.</h1>
        <p className="mt-4 max-w-2xl text-lg leading-8 text-slate-600">
          Build vocabulary through short texts, graded readers, and practical comprehension checks.
        </p>
      </section>

      <div className="grid gap-4 md:grid-cols-3">
        {levels.map((item) => (
          <article key={item.level} className="rounded-2xl border border-border bg-white p-6 shadow-sm">
            <div className="flex items-center justify-between">
              <div className="flex size-14 items-center justify-center rounded-2xl bg-sky-100 text-sky-500">
                <BookOpen size={28} />
              </div>
              <span className="rounded-full bg-primary/10 px-3 py-1 text-sm font-extrabold text-primary">{item.level}</span>
            </div>
            <h2 className="mt-6 text-2xl font-extrabold text-slate-950">Level {item.level}</h2>
            <div className="mt-5 h-3 overflow-hidden rounded-full bg-slate-100">
              <div className="h-full rounded-full bg-primary" style={{ width: `${item.progress}%` }} />
            </div>
            <p className="mt-2 text-sm font-bold text-slate-500">{item.progress}% reading progress</p>
            <div className="mt-6 grid gap-3 text-sm">
              <div className="flex items-center justify-between rounded-2xl bg-slate-50 px-4 py-3">
                <span className="flex items-center gap-2 font-semibold text-slate-700"><Library size={17} /> Books</span>
                <b>{item.books}</b>
              </div>
              <div className="flex items-center justify-between rounded-2xl bg-slate-50 px-4 py-3">
                <span className="flex items-center gap-2 font-semibold text-slate-700"><ListChecks size={17} /> Stories</span>
                <b>{item.stories}</b>
              </div>
              <div className="flex items-center justify-between rounded-2xl bg-slate-50 px-4 py-3">
                <span className="flex items-center gap-2 font-semibold text-slate-700"><CheckCircle2 size={17} /> Vocabulary</span>
                <b>{item.vocabulary}</b>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
