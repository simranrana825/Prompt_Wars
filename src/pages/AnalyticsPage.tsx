import React, { useMemo } from "react";
import { ArrowRight, CheckCircle2, TrendingUp } from "lucide-react";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { useLearning } from "../context/LearningContext";
import { LEARNING_ROADMAPS } from "../data/learningPaths";
import type { AppView } from "../types/nexora";

interface AnalyticsPageProps {
  onNavigate: (view: AppView) => void;
}

export function AnalyticsPage({ onNavigate }: AnalyticsPageProps) {
  const { state } = useLearning();

  const overallLessonsTotal = useMemo(
    () =>
      LEARNING_ROADMAPS.reduce(
        (sum, r) => sum + r.modules.reduce((ms, m) => ms + m.lessons.length, 0),
        0
      ),
    []
  );

  const overallCompletionPct = Math.round(
    (state.completedLessons.length / Math.max(1, overallLessonsTotal)) * 100
  );

  const avgQuizScore = useMemo(() => {
    if (state.quizHistory.length === 0) return 0;
    const sum = state.quizHistory.reduce((acc, q) => acc + q.percentage, 0);
    return Math.round(sum / state.quizHistory.length);
  }, [state.quizHistory]);

  const topicBreakdown = useMemo(() => {
    return LEARNING_ROADMAPS.map((map) => {
      const lessons = map.modules.flatMap((m) => m.lessons);
      const done = lessons.filter((l) => state.completedLessons.includes(l.id)).length;
      const lessonPct = Math.round((done / Math.max(1, lessons.length)) * 100);
      const matchingQuizzes = state.quizHistory.filter((q) => q.topic === map.title);
      const quizAvg =
        matchingQuizzes.length > 0
          ? Math.round(
              matchingQuizzes.reduce((s, q) => s + q.percentage, 0) / matchingQuizzes.length
            )
          : null;
      return {
        topic: map.title.replace("Computer Science Fundamentals", "CS Fundamentals"),
        fullTopic: map.title,
        lessonPct,
        quizAvg,
        done,
        total: lessons.length,
      };
    });
  }, [state.completedLessons, state.quizHistory]);

  const quizChartData = useMemo(
    () =>
      [...state.quizHistory]
        .reverse()
        .map((q, idx) => ({
          attempt: `#${idx + 1}`,
          topic: q.topic,
          score: q.percentage,
          source: q.source,
        })),
    [state.quizHistory]
  );

  const { strengths, improvements } = useMemo(() => {
    const strongSet = new Set<string>();
    const weakSet = new Set<string>();
    state.quizHistory.forEach((q) => {
      q.strongSubtopics.forEach((s) => strongSet.add(s));
      q.weakSubtopics.forEach((w) => weakSet.add(w));
    });
    return {
      strengths: Array.from(strongSet),
      improvements: Array.from(weakSet),
    };
  }, [state.quizHistory]);

  const hasDemoSeeds =
    state.quizHistory.some((q) => q.source === "demo") ||
    state.recentActivities.some((a) => a.isDemoSeed);

  return (
    <div className="space-y-6">
      {/* Header Notice */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-base font-semibold text-slate-900">Learning Performance Overview</h2>
          <p className="text-xs text-slate-500">
            Metrics combine your live completed lessons, quizzes, and coding submissions
            {hasDemoSeeds ? " alongside clearly marked initial demo baseline records." : "."}
          </p>
        </div>
        <button
          type="button"
          onClick={() => onNavigate("quiz")}
          className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-indigo-600 rounded-lg hover:bg-indigo-700 whitespace-nowrap shrink-0 cursor-pointer"
        >
          <span>Take New Assessment</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </section>

      {/* Top KPI Row */}
      <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <div className="rounded-xl border border-slate-200 bg-white p-5 space-y-1">
          <span className="text-xs text-slate-500">Overall Curriculum Mastery</span>
          <div className="text-2xl font-bold font-mono tabular-nums text-slate-900">
            {overallCompletionPct}%
          </div>
          <p className="text-xs text-slate-500 tabular-nums">
            {state.completedLessons.length} of {overallLessonsTotal} lessons done
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5 space-y-1">
          <span className="text-xs text-slate-500">Average Quiz Score</span>
          <div className="text-2xl font-bold font-mono tabular-nums text-indigo-700">
            {state.quizHistory.length > 0 ? `${avgQuizScore}%` : "N/A"}
          </div>
          <p className="text-xs text-slate-500 tabular-nums">
            Across {state.quizHistory.length} assessment(s)
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5 space-y-1">
          <span className="text-xs text-slate-500">Learning Consistency</span>
          <div className="text-2xl font-bold font-mono tabular-nums text-slate-900">
            {state.streakDays} Days
          </div>
          <p className="text-xs text-slate-500 tabular-nums">
            {(state.totalStudyMinutes / 60).toFixed(1)} total study hours
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5 space-y-1">
          <span className="text-xs text-slate-500">Hands-On Labs</span>
          <div className="text-2xl font-bold font-mono tabular-nums text-slate-900">
            {state.solvedProblems.length + state.exploredAlgorithms.length}
          </div>
          <p className="text-xs text-slate-500 tabular-nums">
            {state.solvedProblems.length} coding · {state.exploredAlgorithms.length} DSA labs
          </p>
        </div>
      </section>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-6 rounded-2xl border border-slate-200 bg-white p-6 space-y-4">
          <div>
            <h3 className="text-base font-semibold text-slate-900">Weekly Activity & XP</h3>
            <p className="text-xs text-slate-500">Daily minutes studied across Monday through Sunday</p>
          </div>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={state.weeklyActivity} margin={{ top: 8, right: 8, left: -20, bottom: 0 }}>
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
                />
                <Area
                  type="monotone"
                  dataKey="minutes"
                  name="Minutes"
                  stroke="#4F46E5"
                  fill="#EEF2FF"
                  strokeWidth={2}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="lg:col-span-6 rounded-2xl border border-slate-200 bg-white p-6 space-y-4">
          <div>
            <h3 className="text-base font-semibold text-slate-900">Quiz Score History</h3>
            <p className="text-xs text-slate-500">Percentage accuracy across recent assessments</p>
          </div>
          {quizChartData.length === 0 ? (
            <div className="h-64 flex flex-col items-center justify-center text-center space-y-2">
              <p className="text-sm text-slate-500">No quiz attempts recorded yet.</p>
              <button
                type="button"
                onClick={() => onNavigate("quiz")}
                className="text-xs font-semibold text-indigo-600 hover:underline cursor-pointer"
              >
                Take your first quiz
              </button>
            </div>
          ) : (
            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={quizChartData} margin={{ top: 8, right: 16, left: -20, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" vertical={false} />
                  <XAxis dataKey="attempt" tick={{ fontSize: 12, fill: "#64748B" }} axisLine={false} tickLine={false} />
                  <YAxis domain={[0, 100]} tick={{ fontSize: 12, fill: "#64748B" }} axisLine={false} tickLine={false} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "#FFFFFF",
                      borderColor: "#E2E8F0",
                      borderRadius: "10px",
                      fontSize: "12px",
                    }}
                    formatter={(value: unknown) => [`${String(value)}%`, "Score"]}
                  />
                  <Line
                    type="monotone"
                    dataKey="score"
                    stroke="#059669"
                    strokeWidth={2.5}
                    dot={{ r: 4, fill: "#059669" }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          )}
        </div>
      </div>

      {/* Topic-wise Mastery & Recommendations */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 rounded-2xl border border-slate-200 bg-white p-6 space-y-4">
          <div>
            <h3 className="text-base font-semibold text-slate-900">Topic-Wise Roadmap Progress</h3>
            <p className="text-xs text-slate-500">Completion percentage across all 5 curriculum tracks</p>
          </div>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={topicBreakdown} layout="vertical" margin={{ top: 4, right: 16, left: 20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" horizontal={false} />
                <XAxis type="number" domain={[0, 100]} tick={{ fontSize: 12, fill: "#64748B" }} />
                <YAxis type="category" dataKey="topic" width={125} tick={{ fontSize: 11, fill: "#334155" }} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#FFFFFF",
                    borderColor: "#E2E8F0",
                    borderRadius: "10px",
                    fontSize: "12px",
                  }}
                  formatter={(value: unknown) => [`${String(value)}%`, "Lessons Completed"]}
                />
                <Bar dataKey="lessonPct" fill="#6366F1" radius={[0, 6, 6, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="lg:col-span-5 rounded-2xl border border-slate-200 bg-white p-6 space-y-5">
          <h3 className="text-base font-semibold text-slate-900">
            Strengths, Gaps & Next Steps
          </h3>

          <div className="space-y-2">
            <div className="text-xs font-semibold text-emerald-700 flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>Strength Areas</span>
            </div>
            <p className="text-xs text-slate-600 leading-relaxed">
              {strengths.length > 0
                ? strengths.join(" · ")
                : "Complete a quiz to highlight your strongest subtopics."}
            </p>
          </div>

          <div className="space-y-2 pt-3 border-t border-slate-100">
            <div className="text-xs font-semibold text-amber-700 flex items-center gap-1.5">
              <TrendingUp className="w-3.5 h-3.5" />
              <span>Improvement Areas</span>
            </div>
            <p className="text-xs text-slate-600 leading-relaxed">
              {improvements.length > 0
                ? improvements.join(" · ")
                : "No weak subtopics flagged right now. Try a Medium or Hard assessment."}
            </p>
          </div>

          <div className="space-y-2 pt-3 border-t border-slate-100">
            <div className="text-xs font-semibold text-slate-900">Personalized Recommendations</div>
            <ul className="space-y-2 text-xs text-slate-600">
              <li>
                •{" "}
                {improvements.length > 0
                  ? `Ask the AI Personal Tutor for a step-by-step review of ${improvements[0]}.`
                  : "Explore Quick Sort and Tree Traversal in the DSA Visualizer."}
              </li>
              <li>
                •{" "}
                {state.solvedProblems.length < 3
                  ? "Solve one more Easy or Medium challenge in the Coding Practice Arena."
                  : "Attempt a Hard Dynamic Programming challenge in the Coding Arena."}
              </li>
            </ul>
            <div className="pt-1 flex gap-3">
              <button
                type="button"
                onClick={() => onNavigate("tutor")}
                className="text-xs font-semibold text-indigo-600 hover:underline cursor-pointer"
              >
                Open AI Tutor
              </button>
              <button
                type="button"
                onClick={() => onNavigate("practice")}
                className="text-xs font-semibold text-indigo-600 hover:underline cursor-pointer"
              >
                Open Coding Arena
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
