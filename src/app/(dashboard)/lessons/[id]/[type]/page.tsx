"use client";

import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { ReadingModule } from "@/components/lesson/ReadingModule";
import { WritingModule } from "@/components/lesson/WritingModule";
import { ListeningModule } from "@/components/lesson/ListeningModule";
import { SpeakingModule } from "@/components/lesson/SpeakingModule";
import { ReviewModule } from "@/components/lesson/ReviewModule";
import { LearnModule } from "@/components/lesson/LearnModule";
import { useAppStore } from "@/store/useAppStore";
import { useState, useEffect } from "react";

export default function LessonModulePage() {
  const params = useParams();
  const type = params.type as string;
  const id = parseInt(params.id as string, 10);
  const router = useRouter();
  const { lessons, completeLessonStep, language } = useAppStore();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const lesson = lessons.find(l => l.id === id);
  const currentStepIndex = lesson?.steps.findIndex(s => s.type === type) ?? -1;
  const progressPercent = lesson ? Math.round(((currentStepIndex) / lesson.totalSteps) * 100) : 0;

  const handleComplete = () => {
    completeLessonStep(id, type);
    if (lesson && currentStepIndex === lesson.steps.length - 1) {
      router.push(`/lessons/${id}/complete`);
    } else {
      router.push(`/lessons/${id}`);
    }
  };

  const handleSkip = () => {
    router.push(`/lessons/${id}`);
  };

  const stepContent = lesson?.steps[currentStepIndex]?.content;

  const renderModule = () => {
    switch (type) {
      case "reading": return <ReadingModule onComplete={handleComplete} content={stepContent} />;
      case "writing": return <WritingModule onComplete={handleComplete} content={stepContent} />;
      case "listening": return <ListeningModule onComplete={handleComplete} content={stepContent} />;
      case "speaking": return <SpeakingModule onComplete={handleComplete} content={stepContent} />;
      case "review": return <ReviewModule onComplete={handleComplete} content={stepContent} />;
      case "learn": return <LearnModule onComplete={handleComplete} content={stepContent} />;
      default: return <div>Module not found</div>;
    }
  };

  return (
    <div className="h-[calc(100vh-8rem)] flex flex-col -mx-6 lg:-mx-8 -my-6 lg:-my-8 bg-slate-50 relative">
      <div className="h-16 bg-white border-b px-6 flex items-center justify-between shrink-0">
        <Link 
          href={`/lessons/${id}`}
          className="text-slate-500 hover:text-slate-900 transition-colors flex items-center gap-2"
        >
          <ArrowLeft size={20} />
          <span className="font-medium hidden sm:inline">
            {mounted && language === "RU" ? "Назад к уроку" : "Back to Lesson"}
          </span>
        </Link>

        {/* Lesson Progress */}
        <div className="flex-1 max-w-md mx-6 flex items-center gap-3">
          <div className="h-3 flex-1 bg-slate-100 rounded-full overflow-hidden">
            <div className="h-full bg-primary rounded-full transition-all" style={{ width: `${progressPercent}%` }} />
          </div>
        </div>

        <div className="flex gap-4 w-full md:w-auto">
          <button 
            onClick={handleSkip}
            className="flex-1 md:flex-none px-6 py-3 font-bold text-slate-400 hover:text-slate-600 transition-colors"
          >
            {mounted && language === "RU" ? "Пропустить" : "Skip"}
          </button>
          <button 
            onClick={handleComplete}
            className="flex-1 md:flex-none px-8 py-3 bg-primary text-white font-bold rounded-xl shadow-lg shadow-primary/30 hover:bg-primary/90 hover:scale-105 active:scale-95 transition-all"
          >
            {mounted && language === "RU" ? "Продолжить" : "Continue"}
          </button>
        </div>
      </div>

      <div className="flex-1 overflow-auto">
        <div className="max-w-2xl mx-auto w-full h-full p-4 md:p-6 flex flex-col justify-center">
          {renderModule()}
        </div>
      </div>
    </div>
  );
}
