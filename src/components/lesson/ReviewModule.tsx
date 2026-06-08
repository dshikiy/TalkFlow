"use client";

import { useState } from "react";
import { CheckCircle2, XCircle, RefreshCw } from "lucide-react";
import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";

interface Props {
  onComplete?: () => void;
  content?: any;
}

export function ReviewModule({ onComplete, content }: Props) {
  const [selected, setSelected] = useState<number | null>(null);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);

  const data = content || {
    question: "Translate this phrase:",
    phrase: "A table for two",
    options: ["A menu please", "A table for two", "The check please", "Where is the bathroom?"],
    correctIndex: 1
  };

  const handleSelect = (idx: number) => {
    if (isSubmitted) return;
    setSelected(idx);
  };

  const handleSubmit = () => {
    if (selected === null) return;
    setIsSubmitted(true);
    setIsCorrect(selected === data.correctIndex);
  };

  return (
    <div className="w-full max-w-4xl mx-auto flex flex-col justify-center min-h-[600px] gap-8">
      
      {/* Question Header Area */}
      <div className="bg-sidebar-bg text-white border-b-4 border-sidebar-bg/80 rounded-3xl p-8 md:p-12 shadow-lg text-center relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/connected-points.png')] opacity-20 pointer-events-none mix-blend-overlay" />
        <div className="relative z-10 max-w-2xl mx-auto">
          <h3 className="font-medium text-white/80 mb-4 text-lg tracking-wide uppercase">{data.question}</h3>
          <p className="text-3xl md:text-5xl font-extrabold mb-2 leading-tight">&ldquo;{data.phrase}&rdquo;</p>
        </div>
      </div>

      {/* Options Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6">
        {data.options.map((option: string, idx: number) => {
          const isSelected = selected === idx;
          
          let stateClass = "bg-white text-slate-700 border-slate-200 hover:border-primary/50 shadow-sm";
          let Icon = null;
          
          if (isSubmitted) {
            if (idx === data.correctIndex) {
              stateClass = "bg-success/10 border-success text-success shadow-md shadow-success/10";
              Icon = CheckCircle2;
            } else if (isSelected && idx !== data.correctIndex) {
              stateClass = "bg-error/10 border-error text-error shadow-md shadow-error/10";
              Icon = XCircle;
            } else {
              stateClass = "bg-slate-50 border-slate-100 text-slate-400 opacity-50";
            }
          } else if (isSelected) {
            stateClass = "bg-primary text-white border-primary shadow-md shadow-primary/20 scale-[1.02] md:scale-105 transform";
          }

          return (
            <motion.button
              whileHover={!isSubmitted && !isSelected ? { scale: 1.02, y: -2 } : {}}
              whileTap={!isSubmitted ? { scale: 0.98 } : {}}
              key={idx}
              onClick={() => handleSelect(idx)}
              className={cn(
                "w-full flex items-center justify-between px-6 py-5 md:py-6 rounded-2xl border-2 font-bold transition-all text-left text-lg",
                stateClass
              )}
            >
              <span>{option}</span>
              {Icon && <Icon size={28} className={isSelected || idx === data.correctIndex ? "opacity-100 animate-in zoom-in duration-300" : "opacity-0"} />}
            </motion.button>
          );
        })}
      </div>

      {/* Actions */}
      <div className="h-20 mt-4 flex justify-center">
        <div className="w-full max-w-md">
          <AnimatePresence mode="wait">
            {!isSubmitted ? (
              <motion.button
                key="submit"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                onClick={handleSubmit}
                disabled={selected === null}
                className={cn(
                  "w-full py-4 rounded-2xl font-bold transition-all text-lg",
                  selected !== null
                    ? "bg-primary text-white shadow-xl shadow-primary/30 hover:bg-primary/90 hover:-translate-y-1"
                    : "bg-slate-100 text-slate-400 cursor-not-allowed border border-slate-200"
                )}
              >
                Check Answer
              </motion.button>
            ) : isCorrect ? (
              <motion.button
                key="continue"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={onComplete}
                className="w-full bg-success text-white font-bold py-4 rounded-2xl hover:bg-success/90 transition-all shadow-xl shadow-success/30 text-lg flex items-center justify-center gap-2"
              >
                <CheckCircle2 size={24} />
                Continue Learning
              </motion.button>
            ) : (
              <motion.button
                key="retry"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => {
                  setIsSubmitted(false);
                  setSelected(null);
                }}
                className="w-full bg-error text-white font-bold py-4 rounded-2xl hover:bg-error/90 transition-all shadow-xl shadow-error/30 text-lg flex items-center justify-center gap-2"
              >
                <RefreshCw size={24} />
                Try Again
              </motion.button>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
