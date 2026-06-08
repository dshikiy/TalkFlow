"use client";

import { Menu, Bell, Flame, Search } from "lucide-react";
import { useAppStore } from "@/store/useAppStore";
import { useEffect, useState } from "react";

interface HeaderProps {
  onMenuClick?: () => void;
}

export function Header({ onMenuClick }: HeaderProps) {
  const { streak, user, language, setLanguage } = useAppStore();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <header className="h-20 bg-white/90 backdrop-blur-xl border-b border-border px-4 md:px-8 flex items-center justify-between sticky top-0 z-40 shadow-sm gap-4">
      <div className="flex items-center gap-4 flex-1">
        <button 
          onClick={onMenuClick}
          className="md:hidden p-2 text-slate-500 hover:bg-slate-100 rounded-lg"
        >
          <Menu size={24} />
        </button>
        
        <div className="relative w-full max-w-md hidden md:block">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Search className="text-slate-400" size={18} />
          </div>
          <input
            type="text"
            placeholder="Search lessons, teachers, vocabulary..."
            className="w-full bg-slate-50 border border-border rounded-2xl py-3 pl-10 pr-4 text-sm text-slate-800 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/10 transition-all"
          />
        </div>
      </div>

      <div className="flex items-center gap-6">
        {/* Language Flags */}
        <div className="hidden md:flex items-center gap-2 px-3 py-1.5 bg-slate-50 rounded-lg border border-slate-200">
          <button 
            onClick={() => setLanguage("EN")}
            className={`text-sm font-medium transition-colors ${language === "EN" ? "text-slate-700" : "text-slate-400 hover:text-slate-600"}`}
          >
            🇬🇧 EN
          </button>
          <span className="text-slate-300">|</span>
          <button 
            onClick={() => setLanguage("RU")}
            className={`text-sm font-medium transition-colors ${language === "RU" ? "text-slate-700" : "text-slate-400 hover:text-slate-600"}`}
          >
            🇷🇺 RU
          </button>
        </div>

        {/* Streak */}
        <div className="flex items-center gap-2 bg-primary/10 px-3 py-1.5 rounded-full border border-primary/15">
          <Flame size={18} className="text-primary fill-primary" />
          <span className="font-bold text-primary text-sm">
            {mounted ? streak : 0}
          </span>
        </div>

        {/* Notifications */}
        <button className="relative p-2 text-slate-400 hover:text-primary transition-colors">
          <Bell size={20} />
          <span className="absolute top-1 right-1 w-2 h-2 bg-success rounded-full border-2 border-white"></span>
        </button>

        {/* User Profile */}
        <div className="flex items-center gap-3 pl-4 border-l border-slate-200">
          <div className="text-right hidden md:block">
            <p className="text-sm font-bold text-slate-900">{mounted && user ? user.name : "Student"}</p>
            <p className="text-xs text-slate-500">Student</p>
          </div>
          <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-slate-100 bg-slate-200">
            {/* Generic Unsplash Avatar */}
            <img 
              src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80" 
              alt="User Avatar"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>
    </header>
  );
}
