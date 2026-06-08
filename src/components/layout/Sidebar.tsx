"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Home, BookOpen, TrendingUp, BookA, User, LogOut, Settings, Mic, Headphones, PenTool } from "lucide-react";
import { cn } from "@/lib/utils";
import { useAppStore } from "@/store/useAppStore";
import React from "react";
import { TalkFlowLogo } from "@/components/brand/TalkFlowLogo";

const navItems = {
  RU: [
    { name: "Dashboard", href: "/home", icon: Home },
    { name: "Speaking", href: "/speaking", icon: Mic },
    { name: "Reading", href: "/reading", icon: BookOpen },
    { name: "Listening", href: "/listening", icon: Headphones },
    { name: "Writing", href: "/writing", icon: PenTool },
    { name: "Lessons", href: "/lessons", icon: BookA },
    { name: "Progress", href: "/progress", icon: TrendingUp },
    { name: "Profile", href: "/profile", icon: User },
  ],
  EN: [
    { name: "Dashboard", href: "/home", icon: Home },
    { name: "Speaking", href: "/speaking", icon: Mic },
    { name: "Reading", href: "/reading", icon: BookOpen },
    { name: "Listening", href: "/listening", icon: Headphones },
    { name: "Writing", href: "/writing", icon: PenTool },
    { name: "Lessons", href: "/lessons", icon: BookA },
    { name: "Progress", href: "/progress", icon: TrendingUp },
    { name: "Profile", href: "/profile", icon: User },
  ]
};

export function Sidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const logout = useAppStore(state => state.logout);
  const language = useAppStore(state => state.language);
  const [mounted, setMounted] = React.useState(false);

  React.useEffect(() => {
    setMounted(true);
  }, []);

  const handleLogout = () => {
    logout();
    router.push("/");
  };

  return (
    <aside className="w-64 bg-slate-950 text-white border-r border-white/10 flex flex-col h-screen fixed top-0 left-0 md:sticky">
      <div className="p-6">
        <TalkFlowLogo href="/home" markClassName="h-16 w-auto brightness-0 invert" />
      </div>

      <nav className="flex-1 px-4 py-4 space-y-1.5 overflow-y-auto">
        {mounted && navItems[language].map((item) => {
          const isActive = pathname.startsWith(item.href);
          return (
            <Link
              key={item.name}
              href={item.href}
              className={cn(
                "flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 font-medium",
                isActive
                  ? "bg-primary text-white shadow-md shadow-primary/20"
                  : "text-white/80 hover:bg-white/10 hover:text-white"
              )}
            >
              <item.icon size={20} className={cn(isActive ? "text-white" : "text-white/70")} />
              {item.name}
            </Link>
          );
        })}
      </nav>

      <div className="p-4 border-t border-white/10 space-y-2">
        <Link
          href="/settings"
          className="flex items-center gap-3 px-4 py-3 rounded-xl text-white/70 hover:bg-white/10 hover:text-white transition-colors font-medium"
        >
          <Settings size={20} />
          Settings
        </Link>
        <button 
          onClick={handleLogout}
          className="flex w-full items-center gap-3 px-4 py-3 rounded-xl text-white/70 hover:bg-error/20 hover:text-error-foreground transition-colors font-medium"
        >
          <LogOut size={20} />
          Logout
        </button>
      </div>
    </aside>
  );
}
