"use client";

import { useMemo, useState } from "react";
import { CheckCircle2, Circle, PenTool } from "lucide-react";

const tasks = [
  { level: "A1", title: "Introduce yourself", status: "Completed" },
  { level: "A2", title: "Describe your daily routine", status: "In progress" },
  { level: "B1", title: "Write an opinion about online learning", status: "Not started" },
];

export default function WritingPage() {
  const [text, setText] = useState("");
  const wordCount = useMemo(() => text.trim().split(/\s+/).filter(Boolean).length, [text]);
  const completion = Math.min(100, Math.round((wordCount / 80) * 100));

  return (
    <div className="space-y-8 pb-10">
      <section>
        <div className="mb-5 flex size-14 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-500">
          <PenTool size={28} />
        </div>
        <h1 className="text-3xl font-extrabold tracking-tight text-slate-950 md:text-5xl">Writing Practice</h1>
        <p className="mt-4 max-w-2xl text-lg leading-8 text-slate-600">
          Improve grammar and writing through guided exercises by level.
        </p>
      </section>

      <div className="grid gap-6 lg:grid-cols-[0.85fr_1.15fr]">
        <div className="rounded-2xl border border-border bg-white p-6 shadow-sm">
          <h2 className="text-2xl font-extrabold text-slate-950">Tasks by Level</h2>
          <div className="mt-5 space-y-3">
            {tasks.map((task) => (
              <div key={task.title} className="rounded-2xl border border-border bg-slate-50 p-4">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-extrabold text-primary">{task.level}</span>
                    <h3 className="mt-3 font-extrabold text-slate-950">{task.title}</h3>
                  </div>
                  {task.status === "Completed" ? <CheckCircle2 className="text-success" size={22} /> : <Circle className="text-slate-300" size={22} />}
                </div>
                <p className="mt-3 text-sm font-bold text-slate-500">{task.status}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-2xl border border-border bg-white p-6 shadow-sm">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="text-2xl font-extrabold text-slate-950">Daily Writing Exercise</h2>
              <p className="mt-1 text-sm text-slate-500">Write 80 words about your plans for this week.</p>
            </div>
            <span className="text-sm font-extrabold text-primary">{wordCount} words</span>
          </div>
          <textarea
            value={text}
            onChange={(event) => setText(event.target.value)}
            className="mt-5 min-h-72 w-full resize-none rounded-2xl border border-border bg-slate-50 p-4 leading-7 text-slate-800 outline-none transition focus:border-primary focus:bg-white focus:ring-2 focus:ring-primary/10"
            placeholder="Start writing here..."
          />
          <div className="mt-5">
            <div className="flex items-center justify-between text-sm font-bold text-slate-500">
              <span>Progress tracker</span>
              <span>{completion}%</span>
            </div>
            <div className="mt-2 h-3 overflow-hidden rounded-full bg-slate-100">
              <div className="h-full rounded-full bg-success transition-all" style={{ width: `${completion}%` }} />
            </div>
            <p className="mt-3 text-sm font-bold text-slate-600">
              Completion status: {completion >= 100 ? "Completed" : completion > 0 ? "In progress" : "Not started"}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
