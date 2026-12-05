import React, { useState } from "react";
import {
  ArrowRight,
  BarChart3,
  BookOpen,
  Bot,
  CheckCircle2,
  Code2,
  Compass,
  Network,
  Play,
  RotateCcw,
} from "lucide-react";
import { HERO_WORKSPACE_URL } from "../context/LearningContext";
import type { AppView } from "../types/nexora";

interface LandingPageProps {
  onEnterWorkspace: (targetView?: AppView) => void;
}

const PREVIEW_ARRAY = [11, 24, 38, 47, 56, 72, 89];
const PREVIEW_TARGET = 56;
const PREVIEW_STEPS = [
  { low: 0, high: 6, mid: 3, note: "Range [0, 6]: midpoint index 3 is 47. Since 47 < 56, discard left half." },
  { low: 4, high: 6, mid: 5, note: "Range [4, 6]: midpoint index 5 is 72. Since 72 > 56, discard right half." },
  { low: 4, high: 4, mid: 4, note: "Range [4, 4]: midpoint index 4 matches target 56 in 3 comparisons." },
];

export function LandingPage({ onEnterWorkspace }: LandingPageProps) {
  const [previewTab, setPreviewTab] = useState<"dsa" | "tutor" | "roadmap">("dsa");
  const [previewStep, setPreviewStep] = useState(0);
  const [imageError, setImageError] = useState(false);

  const currentDsa = PREVIEW_STEPS[previewStep];

  return (
    <div className="min-h-screen bg-white text-slate-900 flex flex-col">
      {/* 3-Zone Top Bar Contract */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
          <a
            href="#top"
            className="text-lg font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0"
          >
            NEXORA AI
          </a>

          <nav aria-label="Landing Navigation" className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600">
            <a href="#features" className="hover:text-slate-900 transition-colors whitespace-nowrap shrink-0">
              Features
            </a>
            <a href="#how-it-works" className="hover:text-slate-900 transition-colors whitespace-nowrap shrink-0">
              How It Works
            </a>
            <a href="#journey" className="hover:text-slate-900 transition-colors whitespace-nowrap shrink-0">
              Learning Journey
            </a>
            <button
              type="button"
              onClick={() => onEnterWorkspace("dsa")}
              className="hover:text-slate-900 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              DSA Lab
            </button>
          </nav>

          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={() => onEnterWorkspace("dashboard")}
              className="px-4 py-2 text-sm font-medium text-white bg-indigo-600 rounded-lg hover:bg-indigo-700 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Open Workspace
            </button>
          </div>
        </div>
      </header>

      <main id="top" className="flex-1">
        {/* Hero Section */}
        <section className="border-b border-slate-200 bg-gradient-to-b from-slate-50/90 to-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              <p className="text-sm font-medium text-indigo-700">
                NEXORA AI · Learn Beyond Limits
              </p>
              <h1
                className="font-display font-bold tracking-tight text-slate-900 leading-[1.12]"
                style={{ fontSize: "clamp(2.25rem, 4vw, 3.6rem)", textWrap: "balance" }}
              >
                Master computer science with guided AI tutoring and live algorithm labs.
              </h1>
              <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl">
                Understand difficult concepts in plain language, step through real Data Structures and Algorithms visually, practice Java and Python problems, and track every milestone in one workspace.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => onEnterWorkspace("dashboard")}
                  className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-indigo-600 rounded-lg hover:bg-indigo-700 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>Get Started</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <a
                  href="#features"
                  className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-slate-700 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0"
                >
                  Explore Features
                </a>
              </div>

              <div className="pt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-500">
                <span>12 Interactive DSA Visualizations</span>
                <span aria-hidden="true">·</span>
                <span>5 Structured Roadmaps</span>
                <span aria-hidden="true">·</span>
                <span>Java & Python Practice Arena</span>
              </div>
            </div>

            {/* Interactive Product Preview */}
            <div className="lg:col-span-6">
              <div className="rounded-2xl border border-slate-200 bg-white shadow-sm overflow-hidden">
                <div className="px-4 py-3 border-b border-slate-200 bg-slate-50 flex items-center justify-between gap-4">
                  <span className="text-xs font-semibold text-slate-700 whitespace-nowrap">
                    Interactive Product Preview
                  </span>
                  <div className="flex items-center gap-1 p-1 bg-slate-200/70 rounded-lg">
                    {(
                      [
                        { id: "dsa", label: "DSA Lab" },
                        { id: "tutor", label: "AI Tutor" },
                        { id: "roadmap", label: "Roadmap" },
                      ] as const
                    ).map((tab) => (
                      <button
                        key={tab.id}
                        type="button"
                        onClick={() => setPreviewTab(tab.id)}
                        className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                          previewTab === tab.id
                            ? "bg-white text-slate-900 shadow-sm"
                            : "text-slate-600 hover:text-slate-900"
                        }`}
                      >
                        {tab.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="p-5 min-h-[300px] flex flex-col justify-between">
                  {previewTab === "dsa" && (
                    <div className="space-y-4">
                      <div className="flex items-center justify-between text-xs text-slate-500">
                        <span className="font-medium text-slate-800">Binary Search · Target: {PREVIEW_TARGET}</span>
                        <span className="font-mono tabular-nums">
                          Step {previewStep + 1} / {PREVIEW_STEPS.length} · O(log n)
                        </span>
                      </div>

                      <div className="grid grid-cols-7 gap-2 pt-2">
                        {PREVIEW_ARRAY.map((val, idx) => {
                          const isMid = idx === currentDsa.mid;
                          const inRange = idx >= currentDsa.low && idx <= currentDsa.high;
                          const isFound = previewStep === 2 && isMid;
                          return (
                            <div key={val} className="flex flex-col items-center gap-1">
                              <div
                                className={`w-full h-14 rounded-lg border flex items-center justify-center font-mono text-sm font-semibold tabular-nums transition-colors ${
                                  isFound
                                    ? "bg-emerald-50 border-emerald-500 text-emerald-800"
                                    : isMid
                                      ? "bg-indigo-600 border-indigo-600 text-white"
                                      : inRange
                                        ? "bg-indigo-50 border-indigo-200 text-indigo-900"
                                        : "bg-slate-100 border-slate-200 text-slate-400"
                                }`}
                              >
                                {val}
                              </div>
                              <span className="text-[11px] font-mono text-slate-400 tabular-nums">
                                [{idx}]
                              </span>
                            </div>
                          );
                        })}
                      </div>

                      <p className="text-sm text-slate-700 bg-slate-50 border border-slate-200 rounded-lg p-3">
                        {currentDsa.note}
                      </p>

                      <div className="flex items-center justify-between pt-1">
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => setPreviewStep((s) => (s + 1) % PREVIEW_STEPS.length)}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-white bg-slate-900 rounded-lg hover:bg-slate-800 cursor-pointer"
                          >
                            <Play className="w-3.5 h-3.5" />
                            <span>Step Forward</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => setPreviewStep(0)}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-600 border border-slate-200 rounded-lg hover:bg-slate-50 cursor-pointer"
                          >
                            <RotateCcw className="w-3.5 h-3.5" />
                            <span>Reset</span>
                          </button>
                        </div>
                        <button
                          type="button"
                          onClick={() => onEnterWorkspace("dsa")}
                          className="text-xs font-medium text-indigo-600 hover:text-indigo-700 cursor-pointer"
                        >
                          Open Full Visualizer
                        </button>
                      </div>
                    </div>
                  )}

                  {previewTab === "tutor" && (
                    <div className="space-y-3">
                      <div className="text-xs text-slate-500">
                        AI Personal Tutor · Difficulty: Beginner · Hint-First Mode
                      </div>
                      <div className="rounded-lg bg-slate-100 px-3.5 py-2.5 text-sm text-slate-800 ml-8">
                        Why does Quick Sort sometimes take O(n^2) instead of O(n log n)?
                      </div>
                      <div className="rounded-lg border border-slate-200 bg-white px-3.5 py-3 text-sm text-slate-700 space-y-2 mr-4">
                        <p className="font-medium text-slate-900">Step-by-step intuition:</p>
                        <p>
                          Quick Sort splits the array around a pivot. If the pivot is always the smallest or largest value (for example, picking the last item on an already sorted array), one side has 0 items and the other has n - 1 items.
                        </p>
                        <p className="text-xs text-indigo-700 font-medium">
                          Hint: Try picking a random element as the pivot to avoid worst-case splits.
                        </p>
                      </div>
                      <div className="pt-1 flex justify-end">
                        <button
                          type="button"
                          onClick={() => onEnterWorkspace("tutor")}
                          className="text-xs font-medium text-indigo-600 hover:text-indigo-700 cursor-pointer"
                        >
                          Ask Your Own Question
                        </button>
                      </div>
                    </div>
                  )}

                  {previewTab === "roadmap" && (
                    <div className="space-y-3">
                      <div className="flex items-center justify-between text-xs text-slate-500">
                        <span className="font-medium text-slate-800">Data Structures & Algorithms</span>
                        <span className="font-mono tabular-nums">3 of 6 lessons · 50%</span>
                      </div>
                      <div className="space-y-2">
                        {[
                          { title: "01. Time & Space Complexity (Big-O)", done: true, mins: "25m" },
                          { title: "02. Binary Search & Monotonic Predicates", done: true, mins: "30m" },
                          { title: "03. LIFO Stacks & Monotonic Patterns", done: true, mins: "35m" },
                          { title: "04. Singly Linked Lists & Fast-Slow Pointers", done: false, mins: "40m" },
                        ].map((lesson) => (
                          <div
                            key={lesson.title}
                            className="flex items-center justify-between px-3 py-2.5 rounded-lg border border-slate-200 text-sm"
                          >
                            <div className="flex items-center gap-2.5">
                              <CheckCircle2
                                className={`w-4 h-4 shrink-0 ${
                                  lesson.done ? "text-emerald-600" : "text-slate-300"
                                }`}
                              />
                              <span className={lesson.done ? "text-slate-900 font-medium" : "text-slate-600"}>
                                {lesson.title}
                              </span>
                            </div>
                            <span className="text-xs font-mono text-slate-500 tabular-nums">{lesson.mins}</span>
                          </div>
                        ))}
                      </div>
                      <div className="pt-1 flex justify-end">
                        <button
                          type="button"
                          onClick={() => onEnterWorkspace("paths")}
                          className="text-xs font-medium text-indigo-600 hover:text-indigo-700 cursor-pointer"
                        >
                          Explore All 5 Roadmaps
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Feature Overview Bento Grid */}
        <section id="features" className="py-16 lg:py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
              Every study workflow connected in one platform
            </h2>
            <p className="mt-2 text-slate-600">
              Built for school students, CS undergraduates, and technical interview candidates who learn best by visualizing, coding, and testing understanding immediately.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="md:col-span-2 rounded-2xl border border-slate-200 bg-white p-6 flex flex-col justify-between gap-6">
              <div className="space-y-2">
                <div className="flex items-center gap-2.5 text-indigo-700">
                  <Bot className="w-5 h-5" />
                  <span className="text-sm font-semibold">01. AI Personal Tutor</span>
                </div>
                <h3 className="text-xl font-semibold text-slate-900">
                  Beginner-friendly explanations, error debugging, and hint-first guidance
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Powered by Gemini on the server with difficulty adaptation (Beginner, Intermediate, Advanced) and an optional Hint-First mode so you build problem-solving intuition before seeing final code. Includes a clearly labelled offline Demo Mode when no API key is attached.
                </p>
              </div>
              <div>
                <button
                  type="button"
                  onClick={() => onEnterWorkspace("tutor")}
                  className="text-sm font-semibold text-indigo-600 hover:text-indigo-700 inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <span>Launch AI Tutor</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-6 flex flex-col justify-between gap-6">
              <div className="space-y-2">
                <div className="flex items-center gap-2.5 text-indigo-700">
                  <Network className="w-5 h-5" />
                  <span className="text-sm font-semibold">02. Interactive DSA Lab</span>
                </div>
                <h3 className="text-xl font-semibold text-slate-900">
                  12 live algorithm animations with custom inputs
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Step forward and backward through Linear & Binary Search, 5 sorting algorithms, Recursion call stacks, Stack, Queue, Linked List, and Tree Traversals with real-time complexity notes.
                </p>
              </div>
              <button
                type="button"
                onClick={() => onEnterWorkspace("dsa")}
                className="text-sm font-semibold text-indigo-600 hover:text-indigo-700 inline-flex items-center gap-1.5 cursor-pointer w-fit"
              >
                <span>Open DSA Lab</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-6 flex flex-col justify-between gap-6">
              <div className="space-y-2">
                <div className="flex items-center gap-2.5 text-indigo-700">
                  <Code2 className="w-5 h-5" />
                  <span className="text-sm font-semibold">03. Coding Practice Arena</span>
                </div>
                <h3 className="text-xl font-semibold text-slate-900">
                  Java & Python practice with test cases and hints
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Filter curated interview problems by Easy, Medium, or Hard. Write Java or Python code in a clean monospace editor and verify logic in Practice Sandbox Mode.
                </p>
              </div>
              <button
                type="button"
                onClick={() => onEnterWorkspace("practice")}
                className="text-sm font-semibold text-indigo-600 hover:text-indigo-700 inline-flex items-center gap-1.5 cursor-pointer w-fit"
              >
                <span>Start Practicing</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-6 flex flex-col justify-between gap-6">
              <div className="space-y-2">
                <div className="flex items-center gap-2.5 text-indigo-700">
                  <Compass className="w-5 h-5" />
                  <span className="text-sm font-semibold">04. Personalized Roadmaps</span>
                </div>
                <h3 className="text-xl font-semibold text-slate-900">
                  5 structured tracks from fundamentals to interviews
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Follow Java, Python, DSA, Web Development, or CS Fundamentals with prerequisites, estimated durations, and persistent lesson completion.
                </p>
              </div>
              <button
                type="button"
                onClick={() => onEnterWorkspace("paths")}
                className="text-sm font-semibold text-indigo-600 hover:text-indigo-700 inline-flex items-center gap-1.5 cursor-pointer w-fit"
              >
                <span>View Roadmaps</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-6 flex flex-col justify-between gap-6">
              <div className="space-y-2">
                <div className="flex items-center gap-2.5 text-indigo-700">
                  <BookOpen className="w-5 h-5" />
                  <span className="text-sm font-semibold">05. Quizzes & Analytics</span>
                </div>
                <h3 className="text-xl font-semibold text-slate-900">
                  Timed assessments, weak-topic detection & planner
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Generate AI quizzes or use the curated question bank, pinpoint weak subtopics automatically, and schedule daily study tasks to sustain your streak.
                </p>
              </div>
              <button
                type="button"
                onClick={() => onEnterWorkspace("quiz")}
                className="text-sm font-semibold text-indigo-600 hover:text-indigo-700 inline-flex items-center gap-1.5 cursor-pointer w-fit"
              >
                <span>Take an Assessment</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </section>

        {/* How It Works */}
        <section id="how-it-works" className="border-y border-slate-200 bg-slate-50/70 py-16 lg:py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl mb-10">
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
                How the NEXORA learning loop works
              </h2>
              <p className="mt-2 text-slate-600">
                Every action feeds into your persistent learner profile so recommendations, analytics, and revision priorities stay accurate.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                {
                  step: "01. Choose Your Path & Level",
                  desc: "Select your focus track—Java, Python, DSA, Web Dev, or CS Fundamentals—and set your skill level and daily study goal.",
                },
                {
                  step: "02. Visualize & Practice Actively",
                  desc: "Watch algorithms execute step-by-step on custom arrays, ask the AI Tutor for guided hints, and solve coding challenges.",
                },
                {
                  step: "03. Assess & Close Knowledge Gaps",
                  desc: "Take timed assessments that calculate subtopic mastery, highlight weak areas, and recommend your next revision topic.",
                },
              ].map((item) => (
                <div key={item.step} className="rounded-xl border border-slate-200 bg-white p-6 space-y-2">
                  <h3 className="text-base font-semibold text-slate-900">{item.step}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Learning Journey & Benefits */}
        <section id="journey" className="py-16 lg:py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
            <div className="lg:col-span-6 rounded-2xl overflow-hidden border border-slate-200 bg-slate-100 min-h-[280px]">
              {!imageError ? (
                <img
                  src={HERO_WORKSPACE_URL}
                  alt="Computer science student study desk displaying algorithm graphs and notebook"
                  referrerPolicy="no-referrer"
                  onError={() => setImageError(true)}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-8 text-slate-500">
                  <BarChart3 className="w-10 h-10 mb-3 text-indigo-600" />
                  <span className="text-sm font-medium">NEXORA AI Study Environment</span>
                </div>
              )}
            </div>

            <div className="lg:col-span-6 flex flex-col justify-center space-y-6">
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
                Built to turn passive reading into measurable mastery
              </h2>
              <div className="space-y-4">
                {[
                  {
                    title: "Adaptive difficulty without jargon walls",
                    body: "Switch between Beginner, Intermediate, and Advanced modes in the AI Tutor so explanations match where you are right now.",
                  },
                  {
                    title: "Real progress, streaks, and earned achievements",
                    body: "XP, streaks, and badges unlock strictly from lessons completed, quizzes scored, algorithms explored, and tasks checked off.",
                  },
                  {
                    title: "Zero setup friction with transparent live vs. demo modes",
                    body: "Start exploring immediately with local persistence and curated banks, and attach a Gemini API key on the server for live AI tutoring and quiz generation.",
                  },
                ].map((benefit) => (
                  <div key={benefit.title} className="space-y-1">
                    <h3 className="text-base font-semibold text-slate-900">{benefit.title}</h3>
                    <p className="text-sm text-slate-600 leading-relaxed">{benefit.body}</p>
                  </div>
                ))}
              </div>

              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => onEnterWorkspace("dashboard")}
                  className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-indigo-600 rounded-lg hover:bg-indigo-700 transition-colors cursor-pointer"
                >
                  <span>Enter Student Dashboard</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Quiet Footer */}
      <footer className="border-t border-slate-200 bg-slate-50 py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div className="space-y-1">
            <div className="text-base font-bold text-slate-900">NEXORA AI</div>
            <p className="text-xs text-slate-500">
              Learn Beyond Limits · Personalized Computer Science & DSA Learning Platform
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-5 text-xs font-medium text-slate-600">
            <button type="button" onClick={() => onEnterWorkspace("dashboard")} className="hover:text-slate-900 cursor-pointer">
              Dashboard
            </button>
            <button type="button" onClick={() => onEnterWorkspace("tutor")} className="hover:text-slate-900 cursor-pointer">
              AI Tutor
            </button>
            <button type="button" onClick={() => onEnterWorkspace("dsa")} className="hover:text-slate-900 cursor-pointer">
              DSA Visualizer
            </button>
            <button type="button" onClick={() => onEnterWorkspace("practice")} className="hover:text-slate-900 cursor-pointer">
              Coding Arena
            </button>
            <button type="button" onClick={() => onEnterWorkspace("paths")} className="hover:text-slate-900 cursor-pointer">
              Learning Paths
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
