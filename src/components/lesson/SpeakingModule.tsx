"use client";

import { Mic, CheckCircle2 } from "lucide-react";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";

const waveformBars = Array.from({ length: 40 }, (_, index) => ({
  height: 16 + ((index * 17) % 40),
  duration: 0.3 + ((index % 6) * 0.08),
}));

interface Props {
  onComplete?: () => void;
  content?: any;
}

export function SpeakingModule({ onComplete, content }: Props) {
  const [isRecording, setIsRecording] = useState(false);
  const [isDone, setIsDone] = useState(false);

  const data = content || {
    personA: "How was your trip?",
    personB: "It was amazing!"
  };

  const handleRecord = () => {
    if (isDone || isRecording) return;
    setIsRecording(true);
    setTimeout(() => {
      setIsRecording(false);
      setIsDone(true);
    }, 3000);
  };

  return (
    <div className="w-full max-w-4xl mx-auto bg-white border border-slate-200 rounded-3xl overflow-hidden shadow-xl flex flex-col md:flex-row h-auto min-h-[500px]">
      
      {/* Video Mockup Area (Left on Desktop) */}
      <div className="w-full md:w-1/2 bg-slate-900 relative shrink-0 min-h-[300px] flex items-center justify-center border-b md:border-b-0 md:border-r border-slate-800">
        
        {/* Fake Video Content */}
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80')] bg-cover bg-center opacity-40 mix-blend-luminosity"></div>
        
        <div className="absolute top-4 left-4 bg-black/50 backdrop-blur-md px-3 py-1.5 rounded-lg flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-error animate-pulse"></span>
          <span className="text-white text-xs font-bold uppercase tracking-wider">Live Dubbing</span>
        </div>

        <div className="relative z-10 text-center px-6 md:px-10 w-full">
          <div className="bg-black/60 backdrop-blur-md p-6 rounded-2xl border border-white/10 w-full shadow-2xl">
            <p className="text-white font-medium text-lg md:text-xl drop-shadow-md mb-4 text-left">
              <span className="text-slate-400 font-bold mr-2">A:</span>
              {data.personA}
            </p>
            <div className="h-px bg-white/10 w-full my-4"></div>
            <p className="text-accent-yellow font-bold text-xl md:text-2xl drop-shadow-md text-left leading-relaxed">
              <span className="text-accent-yellow/50 font-bold mr-2">B:</span>
              {data.personB}
            </p>
          </div>
        </div>
      </div>

      {/* Interaction Area (Right on Desktop) */}
      <div className="w-full md:w-1/2 p-8 md:p-12 text-center flex flex-col justify-center bg-slate-50 relative overflow-hidden">
        
        <div className="relative z-10 mb-12 text-left">
          <h3 className="font-extrabold text-slate-900 text-3xl mb-2">Your Turn!</h3>
          <p className="text-slate-500 text-base">Dub the character in <span className="text-accent-yellow font-bold bg-accent-yellow/10 px-1 rounded">yellow text</span>. Speak clearly into your microphone.</p>
        </div>

        {/* Microphone Button */}
        <div className="relative w-40 h-40 mx-auto my-8">
          {/* Animated rings */}
          {isRecording && (
            <>
              <motion.div 
                animate={{ scale: [1, 1.8], opacity: [0.6, 0] }}
                transition={{ repeat: Infinity, duration: 1.5, ease: "easeOut" }}
                className="absolute inset-0 bg-error rounded-full" 
              />
              <motion.div 
                animate={{ scale: [1, 1.4], opacity: [0.4, 0] }}
                transition={{ repeat: Infinity, duration: 1.5, delay: 0.5, ease: "easeOut" }}
                className="absolute inset-0 bg-error rounded-full" 
              />
            </>
          )}
          
          <button 
            onClick={handleRecord}
            disabled={isDone}
            className={cn(
              "relative z-10 w-full h-full rounded-full flex items-center justify-center text-white shadow-2xl transition-all duration-300",
              isRecording 
                ? "bg-error scale-110 shadow-error/40" 
                : isDone 
                  ? "bg-success shadow-success/40" 
                  : "bg-primary hover:scale-105 shadow-primary/30"
            )}
          >
            {isDone ? <CheckCircle2 size={56} /> : <Mic size={56} />}
          </button>
        </div>

        <p className={cn(
          "text-center font-bold text-lg h-8 transition-colors",
          isRecording ? "text-error animate-pulse" : isDone ? "text-success" : "text-slate-400"
        )}>
          {isRecording ? "Recording... Speak now!" : isDone ? "Great pronunciation!" : "Tap to record"}
        </p>

        {/* Waveform Visualization (Mock) */}
        <div className="h-16 flex items-end justify-center gap-1.5 px-8 opacity-60 mt-4 mb-8 shrink-0">
          {waveformBars.map((bar, i) => (
            <motion.div 
              key={i} 
              animate={isRecording ? { 
                height: [8, bar.height, 8]
              } : {
                height: 8
              }}
              transition={{
                repeat: isRecording ? Infinity : 0,
                duration: bar.duration,
                ease: "easeInOut"
              }}
              className={cn(
                "w-1.5 rounded-t-full transition-colors",
                isRecording ? "bg-error" : isDone ? "bg-success" : "bg-slate-300"
              )}
            />
          ))}
        </div>

        <div className="shrink-0">
          <AnimatePresence>
            {isDone && (
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
              >
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={onComplete}
                  className="w-full bg-primary text-white font-bold py-4 rounded-2xl hover:bg-primary/90 transition-colors shadow-lg shadow-primary/20 text-lg"
                >
                  Continue Learning
                </motion.button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
