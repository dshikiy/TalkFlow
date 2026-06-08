"use client";

import Link from "next/link";
import { ArrowRight, CheckCircle2, Headphones, Mic, PenTool, Play } from "lucide-react";
import { motion } from "framer-motion";
import { TalkFlowLogo } from "@/components/brand/TalkFlowLogo";
import { skillHighlights } from "@/constants/talkflow";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-background text-slate-950">
      <header className="sticky top-0 z-50 border-b border-border bg-white/85 px-4 backdrop-blur-xl md:px-8">
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-4">
          <TalkFlowLogo href="/" />
          <nav className="hidden items-center gap-8 text-sm font-semibold text-slate-600 md:flex">
            <Link href="#features" className="transition-colors hover:text-primary">
              Features
            </Link>
            <Link href="#practice" className="transition-colors hover:text-primary">
              Practice
            </Link>
            <Link href="/login" className="transition-colors hover:text-primary">
              Log in
            </Link>
          </nav>
          <Link
            href="/register"
            className="inline-flex items-center justify-center rounded-2xl bg-primary px-5 py-3 text-sm font-bold text-white shadow-lg shadow-primary/25 transition hover:-translate-y-0.5 hover:bg-blue-700"
          >
            Start Learning
          </Link>
        </div>
      </header>

      <main>
        <section className="overflow-hidden px-4 py-14 md:px-8 md:py-20">
          <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[1fr_0.9fr]">
            <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-blue-100 bg-white px-4 py-2 text-sm font-bold text-primary shadow-sm">
                <CheckCircle2 size={16} />
                Learn English. Speak Confidently.
              </div>
              <h1 className="max-w-4xl text-5xl font-extrabold leading-[1.02] tracking-tight text-slate-950 md:text-7xl">
                Master English Through Real Practice
              </h1>
              <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600 md:text-xl">
                Improve your speaking, reading, listening and writing skills in one place.
              </p>
              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <Link
                  href="/register"
                  className="inline-flex items-center justify-center gap-2 rounded-2xl bg-primary px-7 py-4 text-base font-bold text-white shadow-xl shadow-primary/25 transition hover:-translate-y-0.5 hover:bg-blue-700"
                >
                  Start Learning <ArrowRight size={19} />
                </Link>
                <Link
                  href="#features"
                  className="inline-flex items-center justify-center gap-2 rounded-2xl border border-border bg-white px-7 py-4 text-base font-bold text-slate-800 shadow-sm transition hover:-translate-y-0.5 hover:border-primary/30 hover:text-primary"
                >
                  Explore Features
                </Link>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.1, duration: 0.5 }}
              className="relative"
              aria-label="TalkFlow learning dashboard preview"
            >
              <div className="rounded-[2rem] border border-border bg-white p-4 shadow-2xl shadow-slate-200/80">
                <div className="rounded-[1.5rem] bg-slate-950 p-5 text-white">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-slate-300">Today&apos;s focus</p>
                      <h2 className="mt-1 text-2xl font-extrabold">Daily English</h2>
                    </div>
                    <button className="flex size-12 items-center justify-center rounded-2xl bg-white text-primary shadow-lg" aria-label="Play daily lesson">
                      <Play size={22} fill="currentColor" />
                    </button>
                  </div>

                  <div className="mt-8 grid gap-3 sm:grid-cols-2">
                    {skillHighlights.map((skill) => (
                      <div key={skill.key} className="rounded-2xl bg-white/10 p-4 ring-1 ring-white/10">
                        <div className="mb-5 flex items-center justify-between">
                          <div className="flex size-11 items-center justify-center rounded-2xl bg-white text-primary">
                            <skill.icon size={21} />
                          </div>
                          <span className="text-sm font-bold">{skill.progress}%</span>
                        </div>
                        <h3 className="font-bold">{skill.title}</h3>
                        <div className="mt-3 h-2 overflow-hidden rounded-full bg-white/10">
                          <div className="h-full rounded-full bg-secondary" style={{ width: `${skill.progress}%` }} />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        <section id="features" className="border-y border-border bg-white px-4 py-20 md:px-8">
          <div className="mx-auto max-w-7xl">
            <div className="max-w-2xl">
              <p className="text-sm font-extrabold uppercase tracking-[0.18em] text-primary">Four practical skills</p>
              <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-950 md:text-5xl">
                Build the English you actually use.
              </h2>
            </div>
            <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
              {skillHighlights.map((feature) => (
                <motion.div
                  key={feature.key}
                  whileHover={{ y: -6 }}
                  className="rounded-2xl border border-border bg-slate-50 p-6 shadow-sm transition hover:shadow-xl hover:shadow-slate-200/70"
                >
                  <div className={`mb-6 flex size-14 items-center justify-center rounded-2xl ${feature.bg} ${feature.color}`}>
                    <feature.icon size={27} />
                  </div>
                  <h3 className="text-xl font-extrabold text-slate-950">{feature.title}</h3>
                  <p className="mt-3 leading-7 text-slate-600">{feature.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <section id="practice" className="px-4 py-20 md:px-8">
          <div className="mx-auto grid max-w-7xl gap-5 md:grid-cols-3">
            {[
              { icon: Mic, title: "Live speaking clubs", copy: "Join small sessions for beginner-friendly conversation practice." },
              { icon: Headphones, title: "Real listening tasks", copy: "Train your ear with podcasts, videos, and everyday conversations." },
              { icon: PenTool, title: "Guided writing", copy: "Write short answers, count words, and track completed tasks." },
            ].map((item) => (
              <div key={item.title} className="rounded-2xl border border-border bg-white p-7 shadow-sm">
                <item.icon className="text-primary" size={28} />
                <h3 className="mt-5 text-xl font-extrabold">{item.title}</h3>
                <p className="mt-2 leading-7 text-slate-600">{item.copy}</p>
              </div>
            ))}
          </div>
        </section>
      </main>

      <footer className="border-t border-border bg-white px-4 py-8 md:px-8">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 text-sm text-slate-500 md:flex-row md:items-center md:justify-between">
          <TalkFlowLogo markClassName="h-10 w-auto" />
          <p>&copy; {new Date().getFullYear()} TalkFlow Learning. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
