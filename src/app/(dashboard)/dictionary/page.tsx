"use client";

import { useState, useEffect } from "react";
import { Search, Volume2, Star } from "lucide-react";
import { cn } from "@/lib/utils";
import { useAppStore } from "@/store/useAppStore";

const tabs = ["All", "Learned", "Favorites"];

export default function DictionaryPage() {
  const [activeTab, setActiveTab] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const { dictionary, toggleFavoriteWord } = useAppStore();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const playAudio = (text: string) => {
    if ("speechSynthesis" in window) {
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = "en-US";
      utterance.rate = 0.9; // Slightly slower for learning
      window.speechSynthesis.speak(utterance);
    } else {
      alert("Text-to-speech is not supported in your browser.");
    }
  };

  const filteredWords = dictionary.filter((word) => {
    const matchesTab =
      activeTab === "All"
        ? true
        : activeTab === "Learned"
        ? word.isLearned
        : word.isFavorite;

    const matchesSearch =
      word.word.toLowerCase().includes(searchQuery.toLowerCase()) ||
      word.definition.toLowerCase().includes(searchQuery.toLowerCase());

    return matchesTab && matchesSearch;
  });

  return (
    <div className="space-y-8 pb-10">
      <div>
        <h1 className="text-3xl font-bold text-slate-900">Dictionary</h1>
        <p className="text-slate-500 mt-1">Review words you&apos;ve learned.</p>
      </div>

      {/* Search */}
      <div className="relative">
        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
          <Search className="text-slate-400" size={20} />
        </div>
        <input 
          type="text" 
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search for a word..." 
          className="w-full bg-white border border-slate-200 rounded-2xl py-4 pl-12 pr-4 text-slate-800 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary shadow-sm transition-all"
        />
      </div>

      {/* Tabs */}
      <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
        {tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={cn(
              "px-5 py-2.5 rounded-xl font-bold text-sm whitespace-nowrap transition-all",
              activeTab === tab
                ? "bg-primary text-white shadow-md shadow-primary/20"
                : "bg-white text-slate-500 border border-slate-200 hover:border-primary/50"
            )}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Word List */}
      <div className="grid gap-4 md:grid-cols-2">
        {mounted && filteredWords.length > 0 ? (
          filteredWords.map((item) => (
            <div key={item.id} className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow group flex items-start gap-4">
              <div className="flex-1">
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <h3 className="text-xl font-bold text-slate-900 flex items-center gap-2">
                      {item.word}
                      <button 
                        onClick={() => playAudio(item.word)}
                        className="text-slate-300 hover:text-primary transition-colors focus:outline-none focus:scale-110 active:scale-95"
                        title="Listen to pronunciation"
                      >
                        <Volume2 size={18} />
                      </button>
                    </h3>
                    <p className="text-primary font-medium text-sm">{item.phonetic}</p>
                  </div>
                </div>
                <p className="text-slate-600 text-sm mt-4">{item.definition}</p>
                <p className="text-slate-900 font-bold mt-1 text-sm">{item.translation}</p>
                
                {item.isLearned && (
                  <div className="mt-4 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-success/10 text-success text-xs font-bold">
                    Learned
                  </div>
                )}
              </div>
              <button 
                onClick={() => toggleFavoriteWord(item.id)}
                className={cn(
                  "p-2 rounded-full transition-colors shrink-0",
                  item.isFavorite ? "text-accent-yellow bg-accent-yellow/10" : "text-slate-300 hover:text-accent-yellow hover:bg-accent-yellow/10"
                )}>
                <Star size={20} fill={item.isFavorite ? "currentColor" : "none"} />
              </button>
            </div>
          ))
        ) : (
          <div className="col-span-full py-12 text-center">
            <p className="text-slate-400">No words found.</p>
          </div>
        )}
      </div>
    </div>
  );
}
