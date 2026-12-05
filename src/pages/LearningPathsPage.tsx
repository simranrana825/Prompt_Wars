import React, { useMemo, useState } from "react";
import { ArrowRight, Bot, CheckCircle2, Circle, Clock } from "lucide-react";
import { useLearning } from "../context/LearningContext";
import { LEARNING_ROADMAPS } from "../data/learningPaths";
import type { AppView, SkillLevel } from "../types/nexora";

interface LearningPathsPageProps {
  onNavigate: (view: AppView) => void;
}

export function LearningPathsPage({ onNavigate }: LearningPathsPageProps) {
  const { state, selectRoadmap, toggleLessonComplete, setSkillLevel, updateProfile } = useLearning();

  const activeRoadmap = useMemo(
    () => LEARNING_ROADMAPS.find((r) => r.id === state.selectedRoadmapId) ?? LEARNING_ROADMAPS[0],
    [state.selectedRoadmapId]
  );

  const allLessonsInActive = useMemo(
    () =>
      activeRoadmap.modules.flatMap((mod) =>
        mod.lessons.map((lesson) => ({ ...lesson, moduleTitle: mod.title }))
      ),
    [activeRoadmap]
  );

  const nextUncompletedLesson =
    allLessonsInActive.find((l) => !state.completedLessons.includes(l.id)) ?? allLessonsInActive[0];

  const [selectedLessonId, setSelectedLessonId] = useState<string>(nextUncompletedLesson.id);

  const activeLesson =
    allLessonsInActive.find((l) => l.id === selectedLessonId) ?? nextUncompletedLesson;

  const handleSwitchRoadmap = (roadmapId: string) => {
    selectRoadmap(roadmapId);
    const map = LEARNING_ROADMAPS.find((r) => r.id === roadmapId) ?? LEARNING_ROADMAPS[0];
    const firstLesson = map.modules[0]?.lessons[0];
    if (firstLesson) setSelectedLessonId(firstLesson.id);
  };

  const completedInActive = allLessonsInActive.filter((l) =>
    state.completedLessons.includes(l.id)
  ).length;
  const activePct = Math.round(
    (completedInActive / Math.max(1, allLessonsInActive.length)) * 100
  );

  return (
    <div className="space-y-6">
      {/* Goal & Skill Level Configuration */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="space-y-1 flex-1">
          <label htmlFor="learning-goal-input" className="text-xs font-medium text-slate-600 block">
            Personal Learning Goal
          </label>
          <input
            id="learning-goal-input"
            type="text"
            value={state.profile.learningGoal}
            onChange={(e) => updateProfile({ learningGoal: e.target.value })}
            className="w-full max-w-lg rounded-lg border border-slate-200 px-3 py-2 text-sm font-medium text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-600"
          />
        </div>

        <div className="space-y-1 shrink-0">
          <span className="text-xs font-medium text-slate-600 block">Current Skill Level</span>
          <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg">
            {(["Beginner", "Intermediate", "Advanced"] as SkillLevel[]).map((lvl) => (
              <button
                key={lvl}
                type="button"
                onClick={() => setSkillLevel(lvl)}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer ${
                  state.profile.skillLevel === lvl
                    ? "bg-white text-slate-900 shadow-sm"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                {lvl}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 5 Roadmaps Selector */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
        {LEARNING_ROADMAPS.map((map) => {
          const mapLessons = map.modules.flatMap((m) => m.lessons);
          const doneCount = mapLessons.filter((l) => state.completedLessons.includes(l.id)).length;
          const pct = Math.round((doneCount / Math.max(1, mapLessons.length)) * 100);
          const isSelected = map.id === activeRoadmap.id;

          return (
            <button
              key={map.id}
              type="button"
              onClick={() => handleSwitchRoadmap(map.id)}
              className={`rounded-xl border p-4 text-left transition-colors cursor-pointer flex flex-col justify-between gap-3 ${
                isSelected
                  ? "bg-indigo-50 border-indigo-300"
                  : "bg-white border-slate-200 hover:bg-slate-50"
              }`}
            >
              <div className="space-y-1">
                <div className="text-[11px] font-medium text-slate-500">
                  {map.targetLevel} · {map.estimatedHours}h
                </div>
                <h3 className="text-sm font-semibold text-slate-900 leading-snug">{map.title}</h3>
              </div>
              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-xs font-mono tabular-nums text-slate-600">
                  <span>
                    {doneCount}/{mapLessons.length}
                  </span>
                  <span>{pct}%</span>
                </div>
                <div className="h-1.5 w-full rounded-full bg-slate-200 overflow-hidden">
                  <div
                    className="h-full bg-indigo-600 rounded-full transition-all"
                    style={{ width: `${pct}%` }}
                  />
                </div>
              </div>
            </button>
          );
        })}
      </section>

      {/* Active Roadmap Structure + Lesson Viewer */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Modules & Lessons */}
        <section className="lg:col-span-6 space-y-4">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 space-y-3">
            <div className="flex items-center justify-between gap-3">
              <div>
                <h3 className="text-lg font-bold text-slate-900">{activeRoadmap.title}</h3>
                <p className="text-xs text-slate-600 mt-0.5">{activeRoadmap.description}</p>
              </div>
              <span className="font-mono text-sm font-bold text-indigo-700 tabular-nums shrink-0">
                {activePct}%
              </span>
            </div>

            <div className="pt-2 border-t border-slate-100 flex items-center justify-between gap-3">
              <div className="text-xs text-slate-600 truncate">
                <span className="font-medium text-slate-800">Recommended Next:</span>{" "}
                {nextUncompletedLesson.title}
              </div>
              <button
                type="button"
                onClick={() => setSelectedLessonId(nextUncompletedLesson.id)}
                className="inline-flex items-center gap-1 text-xs font-semibold text-indigo-600 hover:text-indigo-700 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Open</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {activeRoadmap.modules.map((mod, mIdx) => (
            <div key={mod.id} className="rounded-2xl border border-slate-200 bg-white p-5 space-y-3">
              <div className="space-y-1">
                <div className="text-xs text-slate-500">
                  Module {mIdx + 1} · Prerequisites: {mod.prerequisites}
                </div>
                <h4 className="text-base font-semibold text-slate-900">{mod.title}</h4>
                <p className="text-xs text-slate-600">{mod.description}</p>
              </div>

              <div className="divide-y divide-slate-100 pt-1">
                {mod.lessons.map((lesson) => {
                  const completed = state.completedLessons.includes(lesson.id);
                  const selected = activeLesson.id === lesson.id;
                  return (
                    <div
                      key={lesson.id}
                      className={`py-3 flex items-center justify-between gap-3 rounded-lg px-2 transition-colors ${
                        selected ? "bg-indigo-50/70" : "hover:bg-slate-50"
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => setSelectedLessonId(lesson.id)}
                        className="flex items-start gap-2.5 text-left min-w-0 flex-1 cursor-pointer"
                      >
                        {completed ? (
                          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                        ) : (
                          <Circle className="w-4 h-4 text-slate-300 shrink-0 mt-0.5" />
                        )}
                        <div className="min-w-0">
                          <div className="text-sm font-medium text-slate-900 truncate">
                            {lesson.title}
                          </div>
                          <div className="text-xs text-slate-500">
                            {lesson.difficulty} · {lesson.durationMinutes} min
                          </div>
                        </div>
                      </button>

                      <button
                        type="button"
                        onClick={() =>
                          toggleLessonComplete(lesson.id, lesson.title, lesson.durationMinutes)
                        }
                        className={`px-2.5 py-1 text-xs font-medium rounded-md border whitespace-nowrap shrink-0 cursor-pointer ${
                          completed
                            ? "bg-emerald-50 border-emerald-200 text-emerald-800"
                            : "bg-white border-slate-200 text-slate-700 hover:bg-slate-50"
                        }`}
                      >
                        {completed ? "Completed" : "Mark Done"}
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </section>

        {/* Active Lesson Study Panel */}
        <section className="lg:col-span-6 rounded-2xl border border-slate-200 bg-white p-6 space-y-5 lg:sticky lg:top-24">
          <div className="space-y-1.5 pb-4 border-b border-slate-100">
            <div className="flex items-center justify-between text-xs text-slate-500">
              <span>{activeLesson.moduleTitle}</span>
              <span className="inline-flex items-center gap-1 font-mono tabular-nums">
                <Clock className="w-3.5 h-3.5" />
                {activeLesson.durationMinutes} min · {activeLesson.difficulty}
              </span>
            </div>
            <h3 className="text-xl font-bold text-slate-900">{activeLesson.title}</h3>
          </div>

          <p className="text-sm text-slate-700 leading-relaxed">{activeLesson.summary}</p>

          <div className="space-y-2">
            <h4 className="text-xs font-semibold text-slate-900">Key Concepts to Master</h4>
            <ul className="space-y-2">
              {activeLesson.keyTakeaways.map((point) => (
                <li key={point} className="flex items-start gap-2 text-sm text-slate-700">
                  <CheckCircle2 className="w-4 h-4 text-indigo-600 shrink-0 mt-0.5" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-2">
            <div className="text-xs font-semibold text-slate-900">
              Code Reference ({activeLesson.language})
            </div>
            <pre className="p-4 rounded-xl bg-slate-950 text-slate-100 text-xs font-mono overflow-x-auto leading-relaxed">
              <code>{activeLesson.codeExample}</code>
            </pre>
          </div>

          <div className="pt-2 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              onClick={() =>
                toggleLessonComplete(
                  activeLesson.id,
                  activeLesson.title,
                  activeLesson.durationMinutes
                )
              }
              className={`inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
                state.completedLessons.includes(activeLesson.id)
                  ? "bg-emerald-600 text-white hover:bg-emerald-700"
                  : "bg-indigo-600 text-white hover:bg-indigo-700"
              }`}
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>
                {state.completedLessons.includes(activeLesson.id)
                  ? "Completed (+50 XP Earned)"
                  : "Mark Lesson Completed (+50 XP)"}
              </span>
            </button>

            <button
              type="button"
              onClick={() => onNavigate("tutor")}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-slate-700 border border-slate-200 rounded-lg hover:bg-slate-50 cursor-pointer"
            >
              <Bot className="w-3.5 h-3.5 text-indigo-600" />
              <span>Ask AI Tutor About This</span>
            </button>
          </div>
        </section>
      </div>
    </div>
  );
}
