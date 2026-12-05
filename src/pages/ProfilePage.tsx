import React, { useState } from "react";
import { Award, CheckCircle2, Download, RotateCcw, Save, Trash2 } from "lucide-react";
import {
  ACHIEVEMENTS,
  getAchievementProgress,
  useLearning,
} from "../context/LearningContext";
import { LEARNING_ROADMAPS } from "../data/learningPaths";
import type { ProgrammingLanguage, SkillLevel } from "../types/nexora";

const AVAILABLE_INTERESTS = [
  "Data Structures",
  "Algorithms",
  "Python",
  "Java",
  "Web Development",
  "System Design",
  "Databases",
  "Mathematics",
];

export function ProfilePage() {
  const {
    state,
    unlockedAchievementIds,
    updateProfile,
    resetToDemoData,
    startFreshProgress,
  } = useLearning();

  const [name, setName] = useState(state.profile.name);
  const [handle, setHandle] = useState(state.profile.handle);
  const [skillLevel, setSkillLevel] = useState<SkillLevel>(state.profile.skillLevel);
  const [preferredLanguage, setPreferredLanguage] = useState<ProgrammingLanguage>(
    state.profile.preferredLanguage
  );
  const [learningGoal, setLearningGoal] = useState(state.profile.learningGoal);
  const [dailyGoalMinutes, setDailyGoalMinutes] = useState(state.profile.dailyGoalMinutes);
  const [interests, setInterests] = useState<string[]>(state.profile.interests);
  const [saveMessage, setSaveMessage] = useState<string | null>(null);
  const [profileError, setProfileError] = useState<string | null>(null);
  const [confirmReset, setConfirmReset] = useState<"demo" | "fresh" | null>(null);

  const toggleInterest = (item: string) => {
    setInterests((prev) =>
      prev.includes(item) ? prev.filter((i) => i !== item) : [...prev, item]
    );
  };

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    setProfileError(null);
    setSaveMessage(null);
    if (name.trim().length < 2) {
      setProfileError("Student name must be at least 2 characters.");
      return;
    }
    updateProfile({
      name: name.trim(),
      handle: handle.trim() || "student",
      skillLevel,
      preferredLanguage,
      learningGoal: learningGoal.trim() || "Master Computer Science Fundamentals",
      dailyGoalMinutes: Math.max(10, Math.min(240, dailyGoalMinutes)),
      interests,
    });
    setSaveMessage("Profile preferences saved to local storage.");
    setTimeout(() => setSaveMessage(null), 2500);
  };

  const handleExportProgress = () => {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `nexora-progress-${state.profile.handle}.json`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const completedRoadmaps = LEARNING_ROADMAPS.filter((map) => {
    const lessons = map.modules.flatMap((m) => m.lessons);
    return lessons.length > 0 && lessons.every((l) => state.completedLessons.includes(l.id));
  });

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Profile Form */}
        <form
          onSubmit={handleSaveProfile}
          className="lg:col-span-7 rounded-2xl border border-slate-200 bg-white p-6 space-y-5"
        >
          <div className="flex items-center gap-4 pb-4 border-b border-slate-100">
            <img
              src={state.profile.avatarUrl}
              alt={state.profile.name}
              referrerPolicy="no-referrer"
              className="w-16 h-16 rounded-full object-cover border border-slate-200 bg-slate-100"
            />
            <div>
              <h2 className="text-lg font-bold text-slate-900">{state.profile.name}</h2>
              <p className="text-xs text-slate-500">
                @{state.profile.handle} · {state.profile.skillLevel} ·{" "}
                <span className="font-mono tabular-nums">{state.xp} XP</span>
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label htmlFor="profile-name" className="text-xs font-medium text-slate-700 block">
                Student Name
              </label>
              <input
                id="profile-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-600"
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="profile-handle" className="text-xs font-medium text-slate-700 block">
                Student Handle
              </label>
              <input
                id="profile-handle"
                type="text"
                value={handle}
                onChange={(e) => setHandle(e.target.value)}
                className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-600"
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="profile-level" className="text-xs font-medium text-slate-700 block">
                Skill Level
              </label>
              <select
                id="profile-level"
                value={skillLevel}
                onChange={(e) => setSkillLevel(e.target.value as SkillLevel)}
                className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-900 bg-white focus:outline-none focus:ring-2 focus:ring-indigo-600"
              >
                <option value="Beginner">Beginner</option>
                <option value="Intermediate">Intermediate</option>
                <option value="Advanced">Advanced</option>
              </select>
            </div>

            <div className="space-y-1.5">
              <label htmlFor="profile-lang" className="text-xs font-medium text-slate-700 block">
                Preferred Programming Language
              </label>
              <select
                id="profile-lang"
                value={preferredLanguage}
                onChange={(e) => setPreferredLanguage(e.target.value as ProgrammingLanguage)}
                className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-900 bg-white focus:outline-none focus:ring-2 focus:ring-indigo-600"
              >
                <option value="Python">Python</option>
                <option value="Java">Java</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="sm:col-span-2 space-y-1.5">
              <label htmlFor="profile-goal" className="text-xs font-medium text-slate-700 block">
                Primary Learning Goal
              </label>
              <input
                id="profile-goal"
                type="text"
                value={learningGoal}
                onChange={(e) => setLearningGoal(e.target.value)}
                className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-600"
              />
            </div>
            <div className="space-y-1.5">
              <label htmlFor="profile-daily" className="text-xs font-medium text-slate-700 block">
                Daily Goal (min)
              </label>
              <input
                id="profile-daily"
                type="number"
                min={10}
                max={240}
                value={dailyGoalMinutes}
                onChange={(e) => setDailyGoalMinutes(Number(e.target.value))}
                className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm font-mono text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-600"
              />
            </div>
          </div>

          <div className="space-y-2">
            <span className="text-xs font-medium text-slate-700 block">Learning Interests</span>
            <div className="flex flex-wrap gap-2">
              {AVAILABLE_INTERESTS.map((interest) => {
                const selected = interests.includes(interest);
                return (
                  <button
                    key={interest}
                    type="button"
                    onClick={() => toggleInterest(interest)}
                    className={`px-3 py-1.5 rounded-lg border text-xs font-medium transition-colors cursor-pointer ${
                      selected
                        ? "bg-indigo-50 border-indigo-300 text-indigo-800"
                        : "bg-white border-slate-200 text-slate-600 hover:bg-slate-50"
                    }`}
                  >
                    {interest}
                  </button>
                );
              })}
            </div>
          </div>

          {profileError && <p className="text-xs text-rose-600">{profileError}</p>}
          {saveMessage && <p className="text-xs text-emerald-700 font-medium">{saveMessage}</p>}

          <div className="pt-2 border-t border-slate-100 flex items-center justify-between gap-4">
            <span className="text-xs text-slate-500">
              Stored locally in your browser (localStorage)
            </span>
            <button
              type="submit"
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-indigo-600 rounded-lg hover:bg-indigo-700 cursor-pointer"
            >
              <Save className="w-3.5 h-3.5" />
              <span>Save Profile</span>
            </button>
          </div>
        </form>

        {/* Right Column: Completed Courses & Account Data Controls */}
        <aside className="lg:col-span-5 space-y-6">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-3">
            <h3 className="text-base font-semibold text-slate-900">Completed Courses & Roadmaps</h3>
            {completedRoadmaps.length === 0 ? (
              <p className="text-xs text-slate-500 leading-relaxed">
                You have completed {state.completedLessons.length} individual lesson(s) so far. Finish all lessons in any roadmap to earn a course completion record here.
              </p>
            ) : (
              <ul className="space-y-2">
                {completedRoadmaps.map((map) => (
                  <li
                    key={map.id}
                    className="flex items-center gap-2 text-sm font-medium text-emerald-800 bg-emerald-50 border border-emerald-200 rounded-lg px-3 py-2"
                  >
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span>{map.title}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-4">
            <div className="space-y-1">
              <h3 className="text-base font-semibold text-slate-900">Account & Demo Data Controls</h3>
              <p className="text-xs text-slate-500">
                Export your progress JSON, restore realistic demo sample data, or start completely fresh with 0 XP.
              </p>
            </div>

            <div className="space-y-2">
              <button
                type="button"
                onClick={handleExportProgress}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2 text-xs font-semibold text-slate-700 border border-slate-200 rounded-lg hover:bg-slate-50 cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Export Progress JSON</span>
              </button>

              <button
                type="button"
                onClick={() => setConfirmReset("demo")}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2 text-xs font-semibold text-slate-700 border border-slate-200 rounded-lg hover:bg-slate-50 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Restore Demo Sample Data</span>
              </button>

              <button
                type="button"
                onClick={() => setConfirmReset("fresh")}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2 text-xs font-semibold text-rose-700 border border-rose-200 rounded-lg hover:bg-rose-50 cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>Start Fresh (Clear Progress)</span>
              </button>
            </div>

            {confirmReset && (
              <div className="rounded-xl border border-amber-200 bg-amber-50 p-3.5 space-y-2.5 text-xs text-amber-950">
                <p className="font-medium">
                  {confirmReset === "demo"
                    ? "Restore initial sample demo progress?"
                    : "Clear all lessons, quizzes, tasks, and XP to start at zero?"}
                </p>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      if (confirmReset === "demo") resetToDemoData();
                      else startFreshProgress();
                      setConfirmReset(null);
                    }}
                    className="px-3 py-1.5 font-semibold text-white bg-slate-900 rounded-md cursor-pointer"
                  >
                    Confirm
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmReset(null)}
                    className="px-3 py-1.5 font-medium text-slate-700 border border-slate-300 bg-white rounded-md cursor-pointer"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            )}
          </div>
        </aside>
      </div>

      {/* Achievements & Milestones */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-base font-semibold text-slate-900">Achievement Badges</h3>
            <p className="text-xs text-slate-500">
              Unlocked strictly by real learning milestones ({unlockedAchievementIds.length} of{" "}
              {ACHIEVEMENTS.length} earned)
            </p>
          </div>
          <Award className="w-5 h-5 text-indigo-600" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {ACHIEVEMENTS.map((ach) => {
            const unlocked = unlockedAchievementIds.includes(ach.id);
            const prog = getAchievementProgress(state, ach.id);
            const pct = Math.round((prog.current / Math.max(1, prog.target)) * 100);
            return (
              <div
                key={ach.id}
                className={`rounded-xl border p-4 space-y-2.5 ${
                  unlocked
                    ? "bg-indigo-50/50 border-indigo-200"
                    : "bg-slate-50/50 border-slate-200 opacity-85"
                }`}
              >
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className={unlocked ? "font-semibold text-indigo-700" : "text-slate-500"}>
                    {unlocked ? "Unlocked" : "Locked"}
                  </span>
                  <span className="font-mono tabular-nums text-slate-500">+{ach.xpBonus} XP</span>
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-slate-900">{ach.title}</h4>
                  <p className="text-xs text-slate-600 mt-1 leading-relaxed">{ach.description}</p>
                </div>
                <div className="space-y-1 pt-1">
                  <div className="flex items-center justify-between text-[11px] font-mono tabular-nums text-slate-500">
                    <span>{ach.criteriaLabel}</span>
                    <span>
                      {prog.current}/{prog.target}
                    </span>
                  </div>
                  <div className="h-1.5 w-full rounded-full bg-slate-200 overflow-hidden">
                    <div
                      className={`h-full rounded-full ${
                        unlocked ? "bg-emerald-600" : "bg-indigo-500"
                      }`}
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
