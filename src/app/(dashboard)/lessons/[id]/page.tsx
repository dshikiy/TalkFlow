"use client";

import Link from "next/link";
import { ArrowLeft, BookOpen, Book, PenTool, Headphones, Mic, CheckCircle2, Lock } from "lucide-react";
import { cn } from "@/lib/utils";
import { useParams } from "next/navigation";
import { useAppStore } from "@/store/useAppStore";
import { useEffect, useState } from "react";
const stepIcons: Record<string, any> = {
  learn: BookOpen,
  reading: Book,
  writing: PenTool,
  listening: Headphones,
  speaking: Mic,
  review: CheckCircle2,
};

const stepTitles: Record<string, string> = {
  learn: "1. Learn",
  reading: "2. Reading",
  writing: "3. Writing",
  listening: "4. Listening",
  speaking: "5. Speaking",
  review: "6. Review",
};

export default function LessonDetailPage() {
  const params = useParams();
  const lessonId = parseInt(params.id as string, 10);
  const { lessons } = useAppStore();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const lesson = lessons.find(l => l.id === lessonId);

  if (!mounted) return null;

  if (!lesson) {
    return (
      <div className="text-center py-20">
        <h1 className="text-2xl font-bold text-slate-900">Lesson not found</h1>
        <Link href="/lessons" className="text-primary mt-4 inline-block">Back to Lessons</Link>
      </div>
    );
  }

  return (
    <div className="space-y-8 pb-10">
      <div className="flex items-center gap-4">
        <Link 
          href="/lessons"
          className="w-10 h-10 flex items-center justify-center rounded-full bg-slate-100 text-slate-500 hover:bg-slate-200 transition-colors"
        >
          <ArrowLeft size={20} />
        </Link>
        <div>
          <p className="text-primary font-bold text-sm">UNIT {params.id}</p>
          <h1 className="text-3xl font-bold text-slate-900">{lesson.title}</h1>
        </div>
      </div>

      <div className="bg-white rounded-3xl p-6 md:p-8 border shadow-sm">
        <div className="space-y-6 relative">
          {/* Connecting line */}
          <div className="absolute left-[31px] top-8 bottom-8 w-1 bg-slate-100 rounded-full z-0 hidden md:block" />

          {lesson.steps.map((step) => {
            const Icon = stepIcons[step.type];
            const title = stepTitles[step.type];
            return (
            <div key={step.id} className="relative z-10 flex flex-col md:flex-row md:items-center gap-6 group">
              <div className="flex items-center gap-6">
                <div className={cn(
                  "w-16 h-16 shrink-0 rounded-2xl flex items-center justify-center text-white shadow-sm transition-transform group-hover:scale-105",
                  step.status === "completed" ? "bg-success" : 
                  step.status === "in-progress" ? "bg-primary ring-4 ring-primary/20" : "bg-slate-200 text-slate-400"
                )}>
                  {step.status === "locked" ? <Lock size={24} /> : <Icon size={28} />}
                </div>
                
                <div className="md:w-48 shrink-0">
                  <h3 className={cn("text-lg font-bold", step.status === "locked" ? "text-slate-400" : "text-slate-900")}>
                    {title}
                  </h3>
                  <p className="text-slate-500 text-sm capitalize">{step.type} module</p>
                </div>
              </div>

              <div className="flex-1 pl-22 md:pl-0">
                {step.status !== "locked" ? (
                  <Link 
                    href={`/lessons/${params.id}/${step.type}`}
                    className={cn(
                      "inline-flex items-center justify-center px-6 py-3 rounded-xl font-bold transition-all w-full md:w-auto",
                      step.status === "completed" 
                        ? "bg-slate-100 text-slate-700 hover:bg-slate-200" 
                        : "bg-primary text-white hover:bg-primary/90 shadow-lg shadow-primary/20 hover:scale-105"
                    )}
                  >
                    {step.status === "completed" ? "Review" : "Start"}
                  </Link>
                ) : (
                  <div className="px-6 py-3 rounded-xl font-bold bg-slate-50 text-slate-400 inline-flex items-center justify-center w-full md:w-auto border border-slate-100 cursor-not-allowed">
                    Locked
                  </div>
                )}
              </div>
            </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
