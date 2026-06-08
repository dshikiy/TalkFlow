"use client";

import { Headphones, PlayCircle, Radio, Video } from "lucide-react";

const categories = ["Beginner", "Intermediate", "Real Conversations", "British Council Style"];

const resources = [
  { title: "Morning Routine Podcast", type: "Podcast", level: "Beginner", icon: Radio, time: "7 min" },
  { title: "At the Cafe", type: "Video", level: "Beginner", icon: Video, time: "5 min" },
  { title: "University Conversation", type: "Exercise", level: "Intermediate", icon: Headphones, time: "12 min" },
  { title: "Real Life Small Talk", type: "Podcast", level: "Real Conversations", icon: Radio, time: "9 min" },
];

export default function ListeningPage() {
  return (
    <div className="space-y-8 pb-10">
      <section className="rounded-2xl border border-border bg-white p-6 shadow-sm md:p-8">
        <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-sm font-extrabold uppercase tracking-[0.18em] text-primary">Listening</p>
            <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-950 md:text-5xl">Train your ear with real English.</h1>
            <p className="mt-4 max-w-2xl text-lg leading-8 text-slate-600">
              Learn through podcasts, videos, conversations, and short listening exercises.
            </p>
          </div>
          <div className="flex size-20 items-center justify-center rounded-2xl bg-violet-100 text-violet-500">
            <Headphones size={38} />
          </div>
        </div>
      </section>

      <div className="flex flex-wrap gap-2">
        {categories.map((category) => (
          <button key={category} className="rounded-full border border-border bg-white px-4 py-2 text-sm font-bold text-slate-600 transition hover:border-primary/30 hover:text-primary">
            {category}
          </button>
        ))}
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {resources.map((item) => (
          <article key={item.title} className="rounded-2xl border border-border bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-xl hover:shadow-slate-200/80">
            <div className="flex items-start justify-between gap-4">
              <div className="flex size-14 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                <item.icon size={26} />
              </div>
              <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-extrabold text-slate-500">{item.time}</span>
            </div>
            <p className="mt-6 text-sm font-bold text-violet-500">{item.type} - {item.level}</p>
            <h2 className="mt-1 text-xl font-extrabold text-slate-950">{item.title}</h2>
            <button className="mt-5 inline-flex items-center gap-2 rounded-2xl bg-primary px-5 py-3 font-bold text-white shadow-lg shadow-primary/20 transition hover:bg-blue-700">
              <PlayCircle size={18} /> Start Exercise
            </button>
          </article>
        ))}
      </div>
    </div>
  );
}
