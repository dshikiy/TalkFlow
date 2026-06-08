"use client";

import { CalendarDays, Mic, Users, Video } from "lucide-react";
import { motion } from "framer-motion";

const teachers = [
  {
    name: "Ainur",
    level: "A1-A2 Speaking Coach",
    schedule: "Mon, Wed, Fri - 18:00",
    photo: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=facearea&facepad=2&w=320&h=320&q=80",
  },
  {
    name: "Dilnaz",
    level: "Beginner Conversation",
    schedule: "Tue, Thu - 17:30",
    photo: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=facearea&facepad=2&w=320&h=320&q=80",
  },
  {
    name: "Marzhan",
    level: "B1 Daily English",
    schedule: "Sat - 11:00",
    photo: "https://images.unsplash.com/photo-1544723795-3fb6469f5b39?auto=format&fit=facearea&facepad=2&w=320&h=320&q=80",
  },
];

export default function SpeakingPage() {
  return (
    <div className="space-y-8 pb-10">
      <section className="rounded-2xl bg-primary p-6 text-white shadow-xl shadow-primary/20 md:p-8">
        <div className="max-w-3xl">
          <div className="mb-5 flex size-14 items-center justify-center rounded-2xl bg-white/15">
            <Mic size={28} />
          </div>
          <h1 className="text-3xl font-extrabold tracking-tight md:text-5xl">Speaking Practice</h1>
          <p className="mt-4 max-w-2xl text-lg leading-8 text-blue-50">
            Practice English with teachers and speaking clubs built for beginner to intermediate learners.
          </p>
        </div>
      </section>

      <section>
        <div className="mb-5 flex items-end justify-between gap-4">
          <div>
            <h2 className="text-2xl font-extrabold text-slate-950">Teachers</h2>
            <p className="mt-1 text-sm text-slate-500">Choose a guided session and speak with confidence.</p>
          </div>
          <div className="hidden items-center gap-2 rounded-2xl border border-border bg-white px-4 py-2 text-sm font-bold text-slate-600 md:flex">
            <Users size={17} className="text-primary" /> 24 learners online
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          {teachers.map((teacher, index) => (
            <motion.article
              key={teacher.name}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.08 }}
              className="overflow-hidden rounded-2xl border border-border bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl hover:shadow-slate-200/80"
            >
              <div className="aspect-[4/3] bg-slate-100">
                <img src={teacher.photo} alt={`${teacher.name} teacher`} className="h-full w-full object-cover" />
              </div>
              <div className="p-5">
                <h3 className="text-xl font-extrabold text-slate-950">{teacher.name}</h3>
                <p className="mt-1 text-sm font-semibold text-primary">{teacher.level}</p>
                <div className="mt-4 flex items-center gap-2 text-sm text-slate-500">
                  <CalendarDays size={17} />
                  {teacher.schedule}
                </div>
                <button className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-primary px-4 py-3 font-bold text-white shadow-lg shadow-primary/20 transition hover:bg-blue-700">
                  <Video size={18} /> Join Session
                </button>
              </div>
            </motion.article>
          ))}
        </div>
      </section>
    </div>
  );
}
