import React, { useState } from "react";
import {
  BarChart3,
  BookOpen,
  Bot,
  CalendarCheck,
  Code2,
  Compass,
  Flame,
  Home,
  LayoutDashboard,
  Menu,
  Network,
  Trophy,
  UserCircle,
  X,
} from "lucide-react";
import { useLearning } from "../context/LearningContext";
import type { AppView } from "../types/nexora";

interface AppShellProps {
  currentView: Exclude<AppView, "landing">;
  onNavigate: (view: AppView) => void;
  aiConfigured: boolean | null;
  children: React.ReactNode;
}

interface NavItem {
  id: Exclude<AppView, "landing">;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}

const NAV_ITEMS: NavItem[] = [
  { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
  { id: "tutor", label: "AI Personal Tutor", icon: Bot },
  { id: "dsa", label: "DSA Visualizer", icon: Network },
  { id: "practice", label: "Coding Arena", icon: Code2 },
  { id: "paths", label: "Learning Paths", icon: Compass },
  { id: "quiz", label: "Quizzes & Tests", icon: BookOpen },
  { id: "analytics", label: "Analytics", icon: BarChart3 },
  { id: "planner", label: "Study Planner", icon: CalendarCheck },
  { id: "profile", label: "Profile & Badges", icon: UserCircle },
];

const VIEW_TITLES: Record<Exclude<AppView, "landing">, string> = {
  dashboard: "Student Dashboard",
  tutor: "AI Personal Tutor",
  dsa: "Interactive DSA Visualizer",
  practice: "Coding Practice Arena",
  paths: "Personalized Learning Paths",
  quiz: "AI Quiz & Assessment Engine",
  analytics: "Performance Analytics",
  planner: "Study Planner",
  profile: "Profile, Achievements & Settings",
};

export function AppShell({ currentView, onNavigate, aiConfigured, children }: AppShellProps) {
  const { state } = useLearning();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const dailyPct = Math.min(
    100,
    Math.round((state.studyMinutesToday / Math.max(1, state.profile.dailyGoalMinutes)) * 100)
  );

  const handleNavClick = (view: AppView) => {
    onNavigate(view);
    setMobileMenuOpen(false);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex lg:flex-col lg:w-64 lg:shrink-0 bg-white border-r border-slate-200 sticky top-0 h-screen">
        <div className="px-5 h-16 flex items-center justify-between border-b border-slate-200">
          <button
            type="button"
            onClick={() => handleNavClick("landing")}
            className="text-lg font-bold tracking-tight text-slate-900 hover:text-indigo-600 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            NEXORA AI
          </button>
        </div>

        <nav aria-label="Primary Workspace Navigation" className="flex-1 overflow-y-auto px-3 py-4 space-y-1">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = currentView === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item.id)}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600 ${
                  active
                    ? "bg-indigo-50 text-indigo-700"
                    : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                }`}
              >
                <Icon className={`w-4 h-4 shrink-0 ${active ? "text-indigo-600" : "text-slate-400"}`} />
                <span className="truncate">{item.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="p-4 border-t border-slate-200 space-y-3">
          <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-3">
            <div className="flex items-center justify-between text-xs text-slate-600 mb-1.5">
              <span className="font-medium">Daily Study Goal</span>
              <span className="font-mono tabular-nums text-slate-900">
                {state.studyMinutesToday}/{state.profile.dailyGoalMinutes}m
              </span>
            </div>
            <div className="h-1.5 w-full rounded-full bg-slate-200 overflow-hidden">
              <div
                className="h-full bg-indigo-600 rounded-full transition-all duration-300"
                style={{ width: `${dailyPct}%` }}
              />
            </div>
          </div>

          <button
            type="button"
            onClick={() => handleNavClick("landing")}
            className="w-full flex items-center gap-2 px-3 py-2 text-xs font-medium text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-lg transition-colors cursor-pointer"
          >
            <Home className="w-3.5 h-3.5" />
            <span>Back to Home Page</span>
          </button>
        </div>
      </aside>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-slate-900/40"
            onClick={() => setMobileMenuOpen(false)}
            aria-hidden="true"
          />
          <aside className="relative w-72 max-w-[82vw] bg-white h-full border-r border-slate-200 flex flex-col z-10">
            <div className="px-5 h-16 flex items-center justify-between border-b border-slate-200">
              <span className="text-lg font-bold tracking-tight text-slate-900">NEXORA AI</span>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                aria-label="Close navigation menu"
                className="p-2 rounded-lg text-slate-500 hover:bg-slate-100 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-1">
              {NAV_ITEMS.map((item) => {
                const Icon = item.icon;
                const active = currentView === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleNavClick(item.id)}
                    className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors cursor-pointer ${
                      active
                        ? "bg-indigo-50 text-indigo-700"
                        : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                    }`}
                  >
                    <Icon className="w-4 h-4 shrink-0" />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </nav>
            <div className="p-4 border-t border-slate-200">
              <button
                type="button"
                onClick={() => handleNavClick("landing")}
                className="w-full flex items-center gap-2 px-3 py-2 text-xs font-medium text-slate-600 hover:bg-slate-100 rounded-lg cursor-pointer"
              >
                <Home className="w-4 h-4" />
                <span>Back to Home Page</span>
              </button>
            </div>
          </aside>
        </div>
      )}

      {/* Main Content Area */}
      <div className="flex-1 min-w-0 flex flex-col">
        <header className="h-16 bg-white border-b border-slate-200 px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4 sticky top-0 z-30">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open navigation menu"
              className="lg:hidden p-2 -ml-2 rounded-lg text-slate-600 hover:bg-slate-100 cursor-pointer"
            >
              <Menu className="w-5 h-5" />
            </button>
            <div className="flex items-center gap-2 text-sm min-w-0">
              <span className="hidden sm:inline text-slate-400 whitespace-nowrap">Workspace</span>
              <span className="hidden sm:inline text-slate-300">/</span>
              <h1 className="font-semibold text-slate-900 truncate">{VIEW_TITLES[currentView]}</h1>
            </div>
          </div>

          <div className="flex items-center gap-5 shrink-0">
            <div className="hidden md:flex items-center gap-3 text-xs text-slate-500 whitespace-nowrap">
              <span>
                AI Service:{" "}
                <strong className="font-medium text-slate-800">
                  {aiConfigured === null ? "Checking" : aiConfigured ? "Live Gemini" : "Demo Mode"}
                </strong>
              </span>
              <span aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-1 font-mono tabular-nums text-slate-700">
                <Flame className="w-3.5 h-3.5 text-amber-600" />
                {state.streakDays}d streak
              </span>
              <span aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-1 font-mono tabular-nums text-slate-700">
                <Trophy className="w-3.5 h-3.5 text-indigo-600" />
                {state.xp} XP
              </span>
            </div>

            <button
              type="button"
              onClick={() => handleNavClick("profile")}
              className="flex items-center gap-2.5 pl-2 pr-1 py-1 rounded-lg hover:bg-slate-100 transition-colors cursor-pointer shrink-0"
              aria-label="Open student profile"
            >
              <img
                src={state.profile.avatarUrl}
                alt={state.profile.name}
                referrerPolicy="no-referrer"
                className="w-8 h-8 rounded-full object-cover border border-slate-200 bg-slate-100"
              />
              <span className="hidden sm:inline text-sm font-medium text-slate-800 whitespace-nowrap max-w-[140px] truncate">
                {state.profile.name}
              </span>
            </button>
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto">{children}</main>
      </div>
    </div>
  );
}
