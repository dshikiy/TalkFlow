"use client";

import { motion } from "framer-motion";
import { CheckCircle2, Volume2 } from "lucide-react";

interface Props {
  onComplete?: () => void;
  content?: any;
}

export function LearnModule({ onComplete, content }: Props) {
  const words = content?.words || ["Hello", "Goodbye", "Morning"];

  const playAudio = (text: string) => {
    if ("speechSynthesis" in window) {
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = "en-US";
      utterance.rate = 0.9;
      window.speechSynthesis.speak(utterance);
    }
  };

  return (
    <div className="w-full max-w-2xl mx-auto flex flex-col justify-center min-h-[500px]">
      <div className="text-center mb-10">
        <h2 className="text-3xl font-extrabold text-slate-900 mb-2">New Vocabulary</h2>
        <p className="text-slate-500">Learn these words before proceeding.</p>
      </div>

      <div className="grid gap-4 mb-10">
        {words.map((word: string, idx: number) => (
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            key={idx}
            className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex items-center justify-between"
          >
            <span className="text-2xl font-bold text-slate-900">{word}</span>
            <button 
              onClick={() => playAudio(word)}
              className="w-12 h-12 rounded-full bg-slate-100 flex items-center justify-center text-slate-400 hover:bg-primary hover:text-white transition-all active:scale-95"
            >
              <Volume2 size={24} />
            </button>
          </motion.div>
        ))}
      </div>

      <motion.button
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        onClick={onComplete}
        className="w-full bg-primary text-white font-bold py-4 rounded-2xl hover:bg-primary/90 transition-all shadow-xl shadow-primary/30 text-lg flex items-center justify-center gap-2"
      >
        <CheckCircle2 size={24} />
        I&apos;ve learned these!
      </motion.button>
    </div>
  );
}
