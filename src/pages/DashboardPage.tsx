import React from "react";
import {
  ArrowRight,
  Bot,
  CheckCircle2,
  Clock,
  Code2,
  Compass,
  Flame,
  Network,
  Plus,
  Trophy,
} from "lucide-react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { ACHIEVEMENTS, useLearning } from "../context/LearningContext";
import { LEARNING_ROADMAPS } from "../data/learningPaths";
import type { AppView } from "../types/nexora";

interface DashboardPageProps {
  onNavigate: (view: AppView) => void;
}

export function DashboardPage({ onNavigate }: DashboardPageProps) {
  const { state, unlockedAchievementIds, logStudyMinutes } = useLearning();

  const totalLessonsCount = LEARNING_ROADMAPS.reduce(
    (sum, map) => sum + map.modules.reduce((mSum, mod) => mSum + mod.lessons.length, 0),
    0
  );

  const activeRoadmap =
    LEARNING_ROADMAPS.find((r) => r.id === state.selectedRoadmapId) ?? LEARNING_ROADMAPS[0];

  const allActiveLessons = activeRoadmap.modules.flatMap((mod) =>
    mod.lessons.map((lesson) => ({ ...lesson, moduleTitle: mod.title }))
  );

  const completedInActive = allActiveLessons.filter((l) =>
    state.completedLessons.includes(l.id)
  ).length;
  const activeProgressPct = Math.round(
    (completedInActive / Math.max(1, allActiveLessons.length)) * 100
  );

  const recommendedNextLesson =
    allActiveLessons.find((l) => !state.completedLessons.includes(l.id)) ?? allActiveLessons[0];

  const dailyGoalPct = Math.min(
    100,
    Math.round((state.studyMinutesToday / Math.max(1, state.profile.dailyGoalMinutes)) * 100)
  );

  const totalHours = (state.totalStudyMinutes / 60).toFixed(1);

  return (
    <div className="space-y-8">
      {/* Welcome Banner */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div className="space-y-1.5">
          <p className="text-xs font-medium text-slate-500">
            {state.profile.skillLevel} Track · Preferred Language: {state.profile.preferredLanguage}
            {!state.hasInteracted ? " · Includes sample demo progress" : ""}
          </p>
          <h2 className="text-2xl font-bold tracking-tight text-slate-900">
            Welcome back, {state.profile.name}
          </h2>
          <p className="text-sm text-slate-600 max-w-2xl">
            Current Goal: {state.profile.learningGoal}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => logStudyMinutes(15, "Quick Focused Study Block")}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-slate-700 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors whitespace-nowrap cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5 text-indigo-600" />
            <span>Log 15m Study</span>
          </button>
          <button
            type="button"
            onClick={() => onNavigate("tutor")}
            className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-indigo-600 rounded-lg hover:bg-indigo-700 transition-colors whitespace-nowrap cursor-pointer"
          >
            <Bot className="w-4 h-4" />
            <span>Ask AI Tutor</span>
          </button>
        </div>
      </section>

      {/* 4-Column Metrics Strip */}
      <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <div className="rounded-xl border border-slate-200 bg-white p-5 space-y-2">
          <div className="flex items-center justify-between text-xs font-medium text-slate-500">
            <span>Learning Streak</span>
            <Flame className="w-4 h-4 text-amber-600" />
          </div>
          <div className="text-2xl font-bold text-slate-900 font-mono tabular-nums">
            {state.streakDays} Days
          </div>
          <p className="text-xs text-slate-500">
            7-day streak badge: {Math.min(7, state.streakDays)}/7 days
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5 space-y-2">
          <div className="flex items-center justify-between text-xs font-medium text-slate-500">
            <span>Total Study Time</span>
            <Clock className="w-4 h-4 text-indigo-600" />
          </div>
          <div className="text-2xl font-bold text-slate-900 font-mono tabular-nums">
            {totalHours} hrs
          </div>
          <p className="text-xs text-slate-500 tabular-nums">
            {state.studyMinutesToday}m logged today
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5 space-y-2">
          <div className="flex items-center justify-between text-xs font-medium text-slate-500">
            <span>Topics Completed</span>
            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
          </div>
          <div className="text-2xl font-bold text-slate-900 font-mono tabular-nums">
            {state.completedLessons.length} / {totalLessonsCount}
          </div>
          <p className="text-xs text-slate-500 tabular-nums">
            {state.solvedProblems.length} coding problems solved
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5 space-y-2">
          <div className="flex items-center justify-between text-xs font-medium text-slate-500">
            <span>Experience & Badges</span>
            <Trophy className="w-4 h-4 text-violet-600" />
          </div>
          <div className="text-2xl font-bold text-slate-900 font-mono tabular-nums">
            {state.xp} XP
          </div>
          <p className="text-xs text-slate-500 tabular-nums">
            {unlockedAchievementIds.length} of {ACHIEVEMENTS.length} achievements unlocked
          </p>
        </div>
      </section>

      {/* Main Workspace Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left 7 Columns */}
        <div className="lg:col-span-7 space-y-6">
          {/* Continue Learning & Recommended Next Lesson */}
          <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-5">
            <div className="flex items-center justify-between gap-4">
              <div>
                <h3 className="text-base font-semibold text-slate-900">Continue Learning</h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  {activeRoadmap.title} · {completedInActive}/{allActiveLessons.length} lessons completed
                </p>
              </div>
              <span className="font-mono text-sm font-semibold text-indigo-700 tabular-nums">
                {activeProgressPct}%
              </span>
            </div>

            <div className="h-2 w-full rounded-full bg-slate-100 overflow-hidden">
              <div
                className="h-full bg-indigo-600 rounded-full transition-all duration-300"
                style={{ width: `${activeProgressPct}%` }}
              />
            </div>

            <div className="pt-2 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <p className="text-xs font-medium text-indigo-600">Recommended Next Lesson</p>
                <h4 className="text-base font-semibold text-slate-900">
                  {recommendedNextLesson.title}
                </h4>
                <p className="text-xs text-slate-500">
                  {recommendedNextLesson.moduleTitle} · {recommendedNextLesson.durationMinutes} min · {recommendedNextLesson.difficulty}
                </p>
              </div>
              <button
                type="button"
                onClick={() => onNavigate("paths")}
                className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-slate-900 rounded-lg hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Resume Path</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Weekly Progress Chart */}
          <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-base font-semibold text-slate-900">Weekly Study Progress</h3>
                <p className="text-xs text-slate-500">Minutes studied per day across the current week</p>
              </div>
              <button
                type="button"
                onClick={() => onNavigate("analytics")}
                className="text-xs font-medium text-indigo-600 hover:text-indigo-700 cursor-pointer"
              >
                Full Analytics
              </button>
            </div>

            <div className="h-60 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={state.weeklyActivity} margin={{ top: 8, right: 8, left: -20, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" vertical={false} />
                  <XAxis dataKey="day" tick={{ fontSize: 12, fill: "#64748B" }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fontSize: 12, fill: "#64748B" }} axisLine={false} tickLine={false} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "#FFFFFF",
                      borderColor: "#E2E8F0",
                      borderRadius: "10px",
                      fontSize: "12px",
                    }}
                    formatter={(value: unknown) => [`${String(value)} min`, "Study Time"]}
                  />
                  <Bar dataKey="minutes" fill="#4F46E5" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Right 5 Columns */}
        <div className="lg:col-span-5 space-y-6">
          {/* Daily Goal & Quick Actions */}
          <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-semibold text-slate-900">Daily Learning Goal</h3>
              <span className="text-xs font-mono font-semibold text-slate-700 tabular-nums">
                {state.studyMinutesToday} / {state.profile.dailyGoalMinutes} min
              </span>
            </div>
            <div className="h-2.5 w-full rounded-full bg-slate-100 overflow-hidden">
              <div
                className="h-full bg-emerald-600 rounded-full transition-all duration-300"
                style={{ width: `${dailyGoalPct}%` }}
              />
            </div>
            <p className="text-xs text-slate-500">
              {dailyGoalPct >= 100
                ? "Daily target reached. Keep momentum going or try a timed quiz."
                : `${Math.max(0, state.profile.dailyGoalMinutes - state.studyMinutesToday)} minutes remaining to hit today's goal.`}
            </p>

            <div className="grid grid-cols-3 gap-2 pt-2">
              <button
                type="button"
                onClick={() => onNavigate("dsa")}
                className="flex flex-col items-center gap-1.5 p-3 rounded-xl border border-slate-200 hover:bg-slate-50 text-xs font-medium text-slate-700 transition-colors cursor-pointer"
              >
                <Network className="w-4 h-4 text-indigo-600" />
                <span>DSA Lab</span>
              </button>
              <button
                type="button"
                onClick={() => onNavigate("practice")}
                className="flex flex-col items-center gap-1.5 p-3 rounded-xl border border-slate-200 hover:bg-slate-50 text-xs font-medium text-slate-700 transition-colors cursor-pointer"
              >
                <Code2 className="w-4 h-4 text-indigo-600" />
                <span>Practice</span>
              </button>
              <button
                type="button"
                onClick={() => onNavigate("paths")}
                className="flex flex-col items-center gap-1.5 p-3 rounded-xl border border-slate-200 hover:bg-slate-50 text-xs font-medium text-slate-700 transition-colors cursor-pointer"
              >
                <Compass className="w-4 h-4 text-indigo-600" />
                <span>Roadmaps</span>
              </button>
            </div>
          </div>

          {/* Recent Activity Feed */}
          <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-semibold text-slate-900">Recent Activities</h3>
              <span className="text-xs text-slate-500">Latest actions</span>
            </div>

            {state.recentActivities.length === 0 ? (
              <div className="py-6 text-center space-y-2">
                <p className="text-sm text-slate-500">No learning activities logged yet.</p>
                <button
                  type="button"
                  onClick={() => onNavigate("paths")}
                  className="text-xs font-semibold text-indigo-600 hover:text-indigo-700 cursor-pointer"
                >
                  Complete your first lesson
                </button>
              </div>
            ) : (
              <div className="divide-y divide-slate-100">
                {state.recentActivities.slice(0, 5).map((act) => (
                  <div key={act.id} className="py-3 first:pt-0 last:pb-0 flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <p className="text-sm font-medium text-slate-800 truncate">{act.title}</p>
                      <p className="text-xs text-slate-500 truncate">{act.detail}</p>
                    </div>
                    <span className="text-xs font-mono font-semibold text-indigo-600 tabular-nums shrink-0">
                      +{act.xpEarned} XP
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
