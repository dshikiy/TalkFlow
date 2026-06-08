"use client";

import { Send, Phone, Video, MoreVertical, Loader2, Info } from "lucide-react";
import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface Props {
  onComplete?: () => void;
  content?: any;
}

export function WritingModule({ onComplete, content }: Props) {
  const data = content || {
    task: "Reply that you want a pizza.",
    botInit: "Hello! Are you ready to order?",
    botReply: "Great choice! A pizza is coming right up."
  };

  const [message, setMessage] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [isDone, setIsDone] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);
  
  const [messages, setMessages] = useState([
    { id: 1, text: data.botInit, sender: "bot", time: "10:00 AM" },
  ]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping, isDone]);

  const handleSend = () => {
    if (!message.trim() || isDone) return;
    
    setMessages(prev => [...prev, { id: Date.now(), text: message, sender: "user", time: "10:01 AM" }]);
    setMessage("");
    setIsTyping(true);

    // Simulate bot response
    setTimeout(() => {
      setIsTyping(false);
      setMessages(prev => [...prev, { id: Date.now(), text: data.botReply, sender: "bot", time: "10:01 AM" }]);
      setIsDone(true);
    }, 1500);
  };

  return (
    <div className="w-full max-w-4xl mx-auto bg-slate-50 border border-slate-200 rounded-3xl overflow-hidden shadow-sm flex h-[700px]">
      
      {/* Left Sidebar (Desktop Only) - Instructions */}
      <div className="hidden md:flex w-1/3 bg-white border-r border-slate-200 flex-col">
        <div className="p-6 border-b border-slate-100 bg-sidebar-bg text-white shrink-0">
          <h3 className="font-bold text-lg flex items-center gap-2">
            <Info size={20} />
            Your Task
          </h3>
        </div>
        <div className="p-6 flex-1 flex flex-col justify-center">
          <div className="bg-primary/5 p-6 rounded-2xl border border-primary/20 text-center">
            <h4 className="font-bold text-slate-900 mb-4 text-xl">Current Objective</h4>
            <p className="text-slate-700 text-lg leading-relaxed">{data.task}</p>
          </div>
          
          <div className="mt-12 text-center text-slate-500 text-sm">
            <p>Chat with Flow Coach Bot to complete this step.</p>
            <p className="mt-2 text-xs">Use natural language based on what you&apos;ve learned.</p>
          </div>
        </div>
      </div>

      {/* Main Chat Area */}
      <div className="flex-1 flex flex-col bg-[#e5ddd5]/30 relative">
        {/* Chat Background Pattern */}
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/connected-points.png')] opacity-20 pointer-events-none mix-blend-multiply" />

        {/* Header */}
        <div className="bg-white px-6 py-4 border-b border-slate-200 flex items-center justify-between shrink-0 relative z-10 shadow-sm">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center text-primary font-bold text-xl shadow-sm border border-primary/20">
              P
            </div>
            <div>
              <h4 className="font-bold text-slate-900 text-lg">Flow Coach Bot</h4>
              <p className="text-sm text-success font-medium flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-success inline-block animate-pulse"></span>
                Online
              </p>
            </div>
          </div>
          <div className="flex items-center gap-6 text-slate-400">
            <Phone size={22} className="hover:text-primary transition-colors cursor-pointer" />
            <Video size={22} className="hover:text-primary transition-colors cursor-pointer" />
            <MoreVertical size={22} className="hover:text-primary transition-colors cursor-pointer" />
          </div>
        </div>

        {/* Chat Area */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6 relative z-10">
          <div className="flex justify-center my-6">
            <div className="bg-white/80 backdrop-blur-sm px-4 py-1.5 rounded-full text-xs font-medium text-slate-500 shadow-sm border border-slate-200/50">
              Today
            </div>
          </div>
          
          {messages.map((msg) => (
            <motion.div 
              initial={{ opacity: 0, y: 10, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              key={msg.id} 
              className={`flex ${msg.sender === "user" ? "justify-end" : "justify-start"}`}
            >
              <div className={`max-w-[70%] md:max-w-[60%] rounded-2xl px-5 py-3 shadow-sm ${
                msg.sender === "user" 
                  ? "bg-primary text-white rounded-tr-sm" 
                  : "bg-white border border-slate-200 text-slate-800 rounded-tl-sm"
              }`}>
                <p className="text-base leading-relaxed">{msg.text}</p>
                <p className={`text-[11px] mt-2 text-right font-medium ${msg.sender === "user" ? "text-primary-foreground/70" : "text-slate-400"}`}>
                  {msg.time}
                </p>
              </div>
            </motion.div>
          ))}
          
          {isTyping && (
            <div className="flex justify-start">
              <div className="bg-white text-slate-800 border shadow-sm rounded-2xl rounded-tl-sm px-5 py-4">
                <Loader2 className="w-5 h-5 animate-spin text-slate-400" />
              </div>
            </div>
          )}
          
          <div ref={bottomRef} />
        </div>
        
        {/* Mobile Task Info */}
        {!isDone && (
          <div className="md:hidden bg-primary/10 px-4 py-3 text-center text-sm text-primary font-medium border-t border-primary/20 relative z-10">
            Task: {data.task}
          </div>
        )}

        {/* Chat Input or Continue */}
        <div className="bg-[#f0f2f5] p-4 border-t flex flex-col items-center gap-2 shrink-0 relative z-10">
          <AnimatePresence mode="wait">
            {!isDone ? (
              <motion.div 
                key="input"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                className="flex w-full items-end gap-3 max-w-3xl mx-auto"
              >
                <div className="flex-1 bg-white rounded-2xl px-5 py-3.5 shadow-sm border border-slate-200 min-h-[56px] flex items-center">
                  <input
                    type="text"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && handleSend()}
                    placeholder="Type a message..."
                    className="w-full bg-transparent border-none focus:outline-none text-base text-slate-800"
                    disabled={isTyping}
                  />
                </div>
                <motion.button 
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={handleSend}
                  disabled={isTyping || !message.trim()}
                  className="w-14 h-14 bg-primary text-white rounded-full flex items-center justify-center shrink-0 disabled:opacity-50 transition-colors shadow-md shadow-primary/20"
                >
                  <Send size={22} className="-ml-1" />
                </motion.button>
              </motion.div>
            ) : (
              <motion.div
                key="continue"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="w-full max-w-md mx-auto py-2"
              >
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={onComplete}
                  className="w-full bg-primary text-white font-bold py-4 rounded-xl hover:bg-primary/90 transition-colors shadow-lg shadow-primary/20 text-lg"
                >
                  Continue to Next Step
                </motion.button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
