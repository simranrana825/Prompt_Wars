import React, { useMemo, useState } from "react";
import { Calendar, CheckCircle2, Circle, Plus, Trash2 } from "lucide-react";
import { useLearning } from "../context/LearningContext";

const SUBJECT_OPTIONS = [
  "Data Structures",
  "Algorithms",
  "Python",
  "Java",
  "Web Development",
  "CS Fundamentals",
];

export function PlannerPage() {
  const { state, addStudyTask, toggleStudyTask, deleteStudyTask, updateProfile } = useLearning();

  const today = new Date().toISOString().slice(0, 10);
  const [title, setTitle] = useState("");
  const [subject, setSubject] = useState(SUBJECT_OPTIONS[0]);
  const [topic, setTopic] = useState("");
  const [targetDate, setTargetDate] = useState(today);
  const [estimatedMinutes, setEstimatedMinutes] = useState(30);
  const [filter, setFilter] = useState<"all" | "upcoming" | "completed">("all");
  const [formError, setFormError] = useState<string | null>(null);
  const [formSuccess, setFormSuccess] = useState<string | null>(null);

  const filteredTasks = useMemo(() => {
    return state.studyTasks
      .filter((task) => {
        if (filter === "upcoming") return !task.completed;
        if (filter === "completed") return task.completed;
        return true;
      })
      .sort((a, b) => a.targetDate.localeCompare(b.targetDate));
  }, [state.studyTasks, filter]);

  const completedCount = state.studyTasks.filter((t) => t.completed).length;
  const totalCount = state.studyTasks.length;
  const completionPct = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;
  const dailyPct = Math.min(
    100,
    Math.round((state.studyMinutesToday / Math.max(1, state.profile.dailyGoalMinutes)) * 100)
  );

  const handleAddTask = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);
    setFormSuccess(null);

    if (title.trim().length < 3) {
      setFormError("Please enter a descriptive task title (at least 3 characters).");
      return;
    }
    if (!targetDate) {
      setFormError("Please select a target study date.");
      return;
    }
    if (estimatedMinutes < 5 || estimatedMinutes > 240) {
      setFormError("Estimated study time must be between 5 and 240 minutes.");
      return;
    }

    addStudyTask({
      title: title.trim(),
      subject,
      topic: topic.trim() || subject,
      targetDate,
      estimatedMinutes,
    });

    setTitle("");
    setTopic("");
    setFormSuccess("Study task added and saved.");
    setTimeout(() => setFormSuccess(null), 2500);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      {/* Left Column: Add Task & Daily Goal */}
      <aside className="lg:col-span-4 space-y-6">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-semibold text-slate-900">Daily Learning Goal</h2>
            <span className="font-mono text-xs font-semibold text-indigo-700 tabular-nums">
              {state.studyMinutesToday} / {state.profile.dailyGoalMinutes}m
            </span>
          </div>
          <div className="h-2 w-full rounded-full bg-slate-100 overflow-hidden">
            <div
              className="h-full bg-indigo-600 rounded-full transition-all"
              style={{ width: `${dailyPct}%` }}
            />
          </div>
          <div className="flex items-center justify-between gap-3 pt-1">
            <label htmlFor="daily-goal-select" className="text-xs text-slate-600">
              Target per day
            </label>
            <select
              id="daily-goal-select"
              value={state.profile.dailyGoalMinutes}
              onChange={(e) => updateProfile({ dailyGoalMinutes: Number(e.target.value) })}
              className="rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs font-mono text-slate-800 bg-white focus:outline-none focus:ring-2 focus:ring-indigo-600"
            >
              {[15, 30, 45, 60, 90, 120].map((mins) => (
                <option key={mins} value={mins}>
                  {mins} min / day
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Add Task Form */}
        <form onSubmit={handleAddTask} className="rounded-2xl border border-slate-200 bg-white p-5 space-y-4">
          <h3 className="text-base font-semibold text-slate-900">Add Study Task</h3>

          <div className="space-y-1.5">
            <label htmlFor="task-title" className="text-xs font-medium text-slate-700 block">
              Task Title
            </label>
            <input
              id="task-title"
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g., Implement Merge Sort in Python"
              className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-600"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <label htmlFor="task-subject" className="text-xs font-medium text-slate-700 block">
                Subject
              </label>
              <select
                id="task-subject"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                className="w-full rounded-lg border border-slate-200 px-2.5 py-2 text-xs text-slate-900 bg-white focus:outline-none focus:ring-2 focus:ring-indigo-600"
              >
                {SUBJECT_OPTIONS.map((sub) => (
                  <option key={sub} value={sub}>
                    {sub}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-1.5">
              <label htmlFor="task-topic" className="text-xs font-medium text-slate-700 block">
                Topic
              </label>
              <input
                id="task-topic"
                type="text"
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                placeholder="e.g., Sorting"
                className="w-full rounded-lg border border-slate-200 px-3 py-2 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-600"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <label htmlFor="task-date" className="text-xs font-medium text-slate-700 block">
                Target Date
              </label>
              <input
                id="task-date"
                type="date"
                value={targetDate}
                onChange={(e) => setTargetDate(e.target.value)}
                className="w-full rounded-lg border border-slate-200 px-2.5 py-2 text-xs font-mono text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-600"
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="task-mins" className="text-xs font-medium text-slate-700 block">
                Est. Minutes
              </label>
              <input
                id="task-mins"
                type="number"
                min={5}
                max={240}
                value={estimatedMinutes}
                onChange={(e) => setEstimatedMinutes(Number(e.target.value))}
                className="w-full rounded-lg border border-slate-200 px-3 py-2 text-xs font-mono text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-600"
              />
            </div>
          </div>

          {formError && <p className="text-xs text-rose-600">{formError}</p>}
          {formSuccess && <p className="text-xs text-emerald-700 font-medium">{formSuccess}</p>}

          <button
            type="submit"
            className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-semibold text-white bg-indigo-600 rounded-lg hover:bg-indigo-700 transition-colors cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>Add Task to Schedule</span>
          </button>
        </form>
      </aside>

      {/* Right Column: Schedule & Tasks */}
      <section className="lg:col-span-8 rounded-2xl border border-slate-200 bg-white p-6 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-100">
          <div>
            <h2 className="text-lg font-bold text-slate-900">Study Schedule</h2>
            <p className="text-xs text-slate-500 tabular-nums">
              {completedCount} of {totalCount} tasks completed ({completionPct}%) · Completing a task awards +30 XP
            </p>
          </div>

          <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg">
            {(
              [
                { id: "all", label: "All" },
                { id: "upcoming", label: "Upcoming" },
                { id: "completed", label: "Completed" },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFilter(tab.id)}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer ${
                  filter === tab.id ? "bg-white text-slate-900 shadow-sm" : "text-slate-600"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {filteredTasks.length === 0 ? (
          <div className="py-12 text-center space-y-2">
            <Calendar className="w-8 h-8 text-slate-300 mx-auto" />
            <p className="text-sm font-medium text-slate-700">No study tasks in this view</p>
            <p className="text-xs text-slate-500">
              Use the form on the left to schedule your next study session.
            </p>
          </div>
        ) : (
          <div className="divide-y divide-slate-100">
            {filteredTasks.map((task) => {
              const isOverdue = !task.completed && task.targetDate < today;
              return (
                <div
                  key={task.id}
                  className="py-3.5 flex items-center justify-between gap-4 hover:bg-slate-50/60 px-2 rounded-lg transition-colors"
                >
                  <button
                    type="button"
                    onClick={() => toggleStudyTask(task.id)}
                    className="flex items-start gap-3 text-left min-w-0 flex-1 cursor-pointer"
                  >
                    {task.completed ? (
                      <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                    ) : (
                      <Circle className="w-5 h-5 text-slate-300 shrink-0 mt-0.5" />
                    )}
                    <div className="min-w-0">
                      <p
                        className={`text-sm font-medium ${
                          task.completed ? "line-through text-slate-400" : "text-slate-900"
                        }`}
                      >
                        {task.title}
                      </p>
                      <p className="text-xs text-slate-500 mt-0.5">
                        {task.subject} · {task.topic} ·{" "}
                        <span className="font-mono tabular-nums">{task.estimatedMinutes}m</span> ·{" "}
                        <span
                          className={`font-mono tabular-nums ${
                            isOverdue ? "text-rose-600 font-semibold" : ""
                          }`}
                        >
                          Due {task.targetDate}
                          {isOverdue ? " (Overdue)" : ""}
                        </span>
                      </p>
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => deleteStudyTask(task.id)}
                    aria-label={`Delete task ${task.title}`}
                    className="p-2 text-slate-400 hover:text-rose-600 rounded-lg hover:bg-rose-50 transition-colors shrink-0 cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}
