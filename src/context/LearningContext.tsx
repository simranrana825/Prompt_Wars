import React, { createContext, useContext, useEffect, useMemo, useState } from "react";
import { ACHIEVEMENTS } from "../data/quizBank";
import type {
  ProgrammingLanguage,
  QuizAttempt,
  SkillLevel,
  StudentProfile,
  StudentState,
  StudyTask,
} from "../types/nexora";

const STORAGE_KEY = "nexora_ai_student_state_v1";
export const DEFAULT_AVATAR_URL = "/src/assets/images/student_avatar_1796493635421.jpg";
export const HERO_WORKSPACE_URL = "/src/assets/images/hero_nexora_workspace_1796493635252.jpg";

function getTodayIso(): string {
  return new Date().toISOString().slice(0, 10);
}

function getDayShortLabel(date = new Date()): string {
  return date.toLocaleDateString("en-US", { weekday: "short" });
}

export function createDemoSeedState(): StudentState {
  const today = getTodayIso();
  const tomorrow = new Date(Date.now() + 86400000).toISOString().slice(0, 10);
  const twoDays = new Date(Date.now() + 2 * 86400000).toISOString().slice(0, 10);

  return {
    profile: {
      name: "Aarav Sharma",
      handle: "aarav.cs",
      avatarUrl: DEFAULT_AVATAR_URL,
      skillLevel: "Intermediate",
      preferredLanguage: "Python",
      learningGoal: "Master Data Structures & Technical Interviews",
      interests: ["Data Structures", "Python", "Algorithms", "System Design"],
      dailyGoalMinutes: 45,
    },
    selectedRoadmapId: "dsa-core",
    xp: 420,
    streakDays: 4,
    activeDates: [today],
    totalStudyMinutes: 315,
    studyMinutesToday: 25,
    completedLessons: ["dsa-l1", "py-l1"],
    solvedProblems: ["two-sum"],
    codeDrafts: {},
    exploredAlgorithms: ["binary-search", "merge-sort"],
    tutorQuestionsAsked: 3,
    quizHistory: [
      {
        id: "demo-quiz-1",
        date: new Date(Date.now() - 2 * 86400000).toISOString(),
        topic: "Data Structures and Algorithms",
        difficulty: "Easy",
        score: 4,
        total: 5,
        percentage: 80,
        timeSpentSec: 165,
        source: "demo",
        weakSubtopics: ["Quick Sort"],
        strongSubtopics: ["Binary Search", "Stack & Queue"],
      },
      {
        id: "demo-quiz-2",
        date: new Date(Date.now() - 86400000).toISOString(),
        topic: "Python Programming",
        difficulty: "Medium",
        score: 3,
        total: 5,
        percentage: 60,
        timeSpentSec: 210,
        source: "demo",
        weakSubtopics: ["Functions & Mutability", "Complexity & Slicing"],
        strongSubtopics: ["Hash Containers", "Data Model"],
      },
    ],
    studyTasks: [
      {
        id: "task-1",
        title: "Trace Binary Search edge cases in Visualizer",
        subject: "Algorithms",
        topic: "Binary Search",
        targetDate: today,
        estimatedMinutes: 20,
        completed: true,
        createdAt: new Date(Date.now() - 86400000).toISOString(),
      },
      {
        id: "task-2",
        title: "Solve Valid Parentheses using Stack",
        subject: "Data Structures",
        topic: "Stack",
        targetDate: today,
        estimatedMinutes: 25,
        completed: false,
        createdAt: new Date().toISOString(),
      },
      {
        id: "task-3",
        title: "Review Merge Sort vs Quick Sort complexity",
        subject: "Algorithms",
        topic: "Sorting",
        targetDate: tomorrow,
        estimatedMinutes: 30,
        completed: false,
        createdAt: new Date().toISOString(),
      },
      {
        id: "task-4",
        title: "Complete Java Collections HashMap lesson",
        subject: "Java",
        topic: "Collections",
        targetDate: twoDays,
        estimatedMinutes: 35,
        completed: false,
        createdAt: new Date().toISOString(),
      },
    ],
    weeklyActivity: [
      { day: "Mon", minutes: 35, xp: 70 },
      { day: "Tue", minutes: 50, xp: 110 },
      { day: "Wed", minutes: 40, xp: 85 },
      { day: "Thu", minutes: 65, xp: 140 },
      { day: "Fri", minutes: 45, xp: 95 },
      { day: "Sat", minutes: 55, xp: 120 },
      { day: "Sun", minutes: 25, xp: 50 },
    ],
    recentActivities: [
      {
        id: "act-1",
        type: "practice",
        title: "Solved Two Sum (Python)",
        detail: "Demo sample activity · Coding Practice Arena",
        xpEarned: 100,
        timestamp: new Date(Date.now() - 3600000 * 5).toISOString(),
        isDemoSeed: true,
      },
      {
        id: "act-2",
        type: "quiz",
        title: "Python Programming Quiz · 60%",
        detail: "Demo sample activity · 3/5 correct",
        xpEarned: 60,
        timestamp: new Date(Date.now() - 86400000).toISOString(),
        isDemoSeed: true,
      },
      {
        id: "act-3",
        type: "lesson",
        title: "Completed Big-O Notation",
        detail: "Demo sample activity · DSA Roadmap",
        xpEarned: 50,
        timestamp: new Date(Date.now() - 2 * 86400000).toISOString(),
        isDemoSeed: true,
      },
    ],
    hasInteracted: false,
  };
}

export function createFreshState(): StudentState {
  const today = getTodayIso();
  return {
    profile: {
      name: "Student Learner",
      handle: "learner",
      avatarUrl: DEFAULT_AVATAR_URL,
      skillLevel: "Beginner",
      preferredLanguage: "Python",
      learningGoal: "Build strong CS & Coding Foundations",
      interests: ["Python", "Data Structures"],
      dailyGoalMinutes: 30,
    },
    selectedRoadmapId: "dsa-core",
    xp: 0,
    streakDays: 1,
    activeDates: [today],
    totalStudyMinutes: 0,
    studyMinutesToday: 0,
    completedLessons: [],
    solvedProblems: [],
    codeDrafts: {},
    exploredAlgorithms: [],
    tutorQuestionsAsked: 0,
    quizHistory: [],
    studyTasks: [],
    weeklyActivity: [
      { day: "Mon", minutes: 0, xp: 0 },
      { day: "Tue", minutes: 0, xp: 0 },
      { day: "Wed", minutes: 0, xp: 0 },
      { day: "Thu", minutes: 0, xp: 0 },
      { day: "Fri", minutes: 0, xp: 0 },
      { day: "Sat", minutes: 0, xp: 0 },
      { day: "Sun", minutes: 0, xp: 0 },
    ],
    recentActivities: [],
    hasInteracted: true,
  };
}

function loadInitialState(): StudentState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return createDemoSeedState();
    const parsed = JSON.parse(raw) as Partial<StudentState>;
    const fallback = createDemoSeedState();
    return {
      ...fallback,
      ...parsed,
      profile: {
        ...fallback.profile,
        ...(parsed.profile ?? {}),
      },
    };
  } catch {
    return createDemoSeedState();
  }
}

interface LearningContextValue {
  state: StudentState;
  unlockedAchievementIds: string[];
  selectRoadmap: (roadmapId: string) => void;
  toggleLessonComplete: (lessonId: string, lessonTitle: string, durationMinutes: number) => void;
  recordProblemSolved: (problemId: string, title: string, language: ProgrammingLanguage) => void;
  saveCodeDraft: (problemId: string, language: ProgrammingLanguage, code: string) => void;
  recordDsaExplored: (algorithmId: string, algorithmName: string) => void;
  recordTutorQuestion: (topic: string) => void;
  recordQuizAttempt: (attempt: Omit<QuizAttempt, "id" | "date">) => void;
  addStudyTask: (task: Omit<StudyTask, "id" | "completed" | "createdAt">) => void;
  toggleStudyTask: (taskId: string) => void;
  deleteStudyTask: (taskId: string) => void;
  logStudyMinutes: (minutes: number, label?: string) => void;
  updateProfile: (updates: Partial<StudentProfile>) => void;
  setSkillLevel: (level: SkillLevel) => void;
  resetToDemoData: () => void;
  startFreshProgress: () => void;
}

const LearningContext = createContext<LearningContextValue | null>(null);

export function LearningProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<StudentState>(loadInitialState);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota issues safely
    }
  }, [state]);

  const unlockedAchievementIds = useMemo(() => {
    const unlocked: string[] = [];
    if (state.completedLessons.length >= 1) unlocked.push("first-lesson");
    if (state.quizHistory.length >= 1) unlocked.push("first-quiz");
    if (state.exploredAlgorithms.length >= 3) unlocked.push("dsa-explorer");
    if (state.solvedProblems.length >= 1) unlocked.push("coding-beginner");
    if (state.streakDays >= 7) unlocked.push("seven-day-streak");
    if (state.quizHistory.some((q) => q.percentage >= 80)) unlocked.push("quiz-master");
    if (state.studyTasks.filter((t) => t.completed).length >= 3) unlocked.push("planner-organizer");
    return unlocked;
  }, [state]);

  const addWeeklyXpAndMinutes = (
    weekly: StudentState["weeklyActivity"],
    minutesDelta: number,
    xpDelta: number
  ) => {
    const todayShort = getDayShortLabel();
    return weekly.map((entry) =>
      entry.day === todayShort
        ? {
            ...entry,
            minutes: Math.max(0, entry.minutes + minutesDelta),
            xp: Math.max(0, entry.xp + xpDelta),
          }
        : entry
    );
  };

  const withStreakUpdate = (prev: StudentState): { activeDates: string[]; streakDays: number } => {
    const today = getTodayIso();
    if (prev.activeDates.includes(today)) {
      return { activeDates: prev.activeDates, streakDays: prev.streakDays };
    }
    return {
      activeDates: [...prev.activeDates, today],
      streakDays: prev.streakDays + 1,
    };
  };

  const selectRoadmap = (roadmapId: string) => {
    setState((prev) => ({ ...prev, selectedRoadmapId: roadmapId, hasInteracted: true }));
  };

  const toggleLessonComplete = (lessonId: string, lessonTitle: string, durationMinutes: number) => {
    setState((prev) => {
      const exists = prev.completedLessons.includes(lessonId);
      const streak = withStreakUpdate(prev);
      if (exists) {
        return {
          ...prev,
          completedLessons: prev.completedLessons.filter((id) => id !== lessonId),
          xp: Math.max(0, prev.xp - 50),
          hasInteracted: true,
        };
      }
      const xpEarned = 50;
      const mins = Math.min(durationMinutes, 30);
      return {
        ...prev,
        ...streak,
        completedLessons: [...prev.completedLessons, lessonId],
        xp: prev.xp + xpEarned,
        totalStudyMinutes: prev.totalStudyMinutes + mins,
        studyMinutesToday: prev.studyMinutesToday + mins,
        weeklyActivity: addWeeklyXpAndMinutes(prev.weeklyActivity, mins, xpEarned),
        recentActivities: [
          {
            id: `act-${Date.now()}`,
            type: "lesson",
            title: `Completed ${lessonTitle}`,
            detail: "Learning Path lesson",
            xpEarned,
            timestamp: new Date().toISOString(),
          },
          ...prev.recentActivities.slice(0, 14),
        ],
        hasInteracted: true,
      };
    });
  };

  const recordProblemSolved = (problemId: string, title: string, language: ProgrammingLanguage) => {
    setState((prev) => {
      const alreadySolved = prev.solvedProblems.includes(problemId);
      const streak = withStreakUpdate(prev);
      const xpEarned = alreadySolved ? 15 : 100;
      return {
        ...prev,
        ...streak,
        solvedProblems: alreadySolved ? prev.solvedProblems : [...prev.solvedProblems, problemId],
        xp: prev.xp + xpEarned,
        totalStudyMinutes: prev.totalStudyMinutes + 15,
        studyMinutesToday: prev.studyMinutesToday + 15,
        weeklyActivity: addWeeklyXpAndMinutes(prev.weeklyActivity, 15, xpEarned),
        recentActivities: [
          {
            id: `act-${Date.now()}`,
            type: "practice",
            title: `${alreadySolved ? "Re-verified" : "Solved"} ${title} (${language})`,
            detail: "Coding Practice Arena",
            xpEarned,
            timestamp: new Date().toISOString(),
          },
          ...prev.recentActivities.slice(0, 14),
        ],
        hasInteracted: true,
      };
    });
  };

  const saveCodeDraft = (problemId: string, language: ProgrammingLanguage, code: string) => {
    setState((prev) => ({
      ...prev,
      codeDrafts: {
        ...prev.codeDrafts,
        [`${problemId}_${language}`]: code,
      },
    }));
  };

  const recordDsaExplored = (algorithmId: string, algorithmName: string) => {
    setState((prev) => {
      if (prev.exploredAlgorithms.includes(algorithmId)) return prev;
      const streak = withStreakUpdate(prev);
      const xpEarned = 25;
      return {
        ...prev,
        ...streak,
        exploredAlgorithms: [...prev.exploredAlgorithms, algorithmId],
        xp: prev.xp + xpEarned,
        totalStudyMinutes: prev.totalStudyMinutes + 10,
        studyMinutesToday: prev.studyMinutesToday + 10,
        weeklyActivity: addWeeklyXpAndMinutes(prev.weeklyActivity, 10, xpEarned),
        recentActivities: [
          {
            id: `act-${Date.now()}`,
            type: "dsa",
            title: `Explored ${algorithmName}`,
            detail: "Interactive DSA Visualizer",
            xpEarned,
            timestamp: new Date().toISOString(),
          },
          ...prev.recentActivities.slice(0, 14),
        ],
        hasInteracted: true,
      };
    });
  };

  const recordTutorQuestion = (topic: string) => {
    setState((prev) => {
      const streak = withStreakUpdate(prev);
      const xpEarned = 10;
      return {
        ...prev,
        ...streak,
        tutorQuestionsAsked: prev.tutorQuestionsAsked + 1,
        xp: prev.xp + xpEarned,
        totalStudyMinutes: prev.totalStudyMinutes + 5,
        studyMinutesToday: prev.studyMinutesToday + 5,
        weeklyActivity: addWeeklyXpAndMinutes(prev.weeklyActivity, 5, xpEarned),
        recentActivities: [
          {
            id: `act-${Date.now()}`,
            type: "tutor",
            title: `Asked AI Tutor about ${topic}`,
            detail: "AI Personal Tutor session",
            xpEarned,
            timestamp: new Date().toISOString(),
          },
          ...prev.recentActivities.slice(0, 14),
        ],
        hasInteracted: true,
      };
    });
  };

  const recordQuizAttempt = (attempt: Omit<QuizAttempt, "id" | "date">) => {
    setState((prev) => {
      const streak = withStreakUpdate(prev);
      const xpEarned = attempt.score * 20;
      const studyMins = Math.max(5, Math.round(attempt.timeSpentSec / 60));
      const newAttempt: QuizAttempt = {
        ...attempt,
        id: `quiz-${Date.now()}`,
        date: new Date().toISOString(),
      };
      return {
        ...prev,
        ...streak,
        quizHistory: [newAttempt, ...prev.quizHistory],
        xp: prev.xp + xpEarned,
        totalStudyMinutes: prev.totalStudyMinutes + studyMins,
        studyMinutesToday: prev.studyMinutesToday + studyMins,
        weeklyActivity: addWeeklyXpAndMinutes(prev.weeklyActivity, studyMins, xpEarned),
        recentActivities: [
          {
            id: `act-${Date.now()}`,
            type: "quiz",
            title: `${attempt.topic} Quiz · ${attempt.percentage}%`,
            detail: `${attempt.score}/${attempt.total} correct (${attempt.difficulty})`,
            xpEarned,
            timestamp: new Date().toISOString(),
          },
          ...prev.recentActivities.slice(0, 14),
        ],
        hasInteracted: true,
      };
    });
  };

  const addStudyTask = (task: Omit<StudyTask, "id" | "completed" | "createdAt">) => {
    setState((prev) => ({
      ...prev,
      studyTasks: [
        {
          ...task,
          id: `task-${Date.now()}`,
          completed: false,
          createdAt: new Date().toISOString(),
        },
        ...prev.studyTasks,
      ],
      hasInteracted: true,
    }));
  };

  const toggleStudyTask = (taskId: string) => {
    setState((prev) => {
      const target = prev.studyTasks.find((t) => t.id === taskId);
      if (!target) return prev;
      const completing = !target.completed;
      const streak = completing ? withStreakUpdate(prev) : { activeDates: prev.activeDates, streakDays: prev.streakDays };
      const xpDelta = completing ? 30 : -30;
      return {
        ...prev,
        ...streak,
        xp: Math.max(0, prev.xp + xpDelta),
        studyTasks: prev.studyTasks.map((t) =>
          t.id === taskId ? { ...t, completed: completing } : t
        ),
        recentActivities: completing
          ? [
              {
                id: `act-${Date.now()}`,
                type: "planner",
                title: `Completed task: ${target.title}`,
                detail: `${target.subject} · Study Planner`,
                xpEarned: 30,
                timestamp: new Date().toISOString(),
              },
              ...prev.recentActivities.slice(0, 14),
            ]
          : prev.recentActivities,
        hasInteracted: true,
      };
    });
  };

  const deleteStudyTask = (taskId: string) => {
    setState((prev) => ({
      ...prev,
      studyTasks: prev.studyTasks.filter((t) => t.id !== taskId),
      hasInteracted: true,
    }));
  };

  const logStudyMinutes = (minutes: number, label = "Focused Study Session") => {
    setState((prev) => {
      const streak = withStreakUpdate(prev);
      const xpEarned = Math.max(10, Math.round(minutes * 1.5));
      return {
        ...prev,
        ...streak,
        totalStudyMinutes: prev.totalStudyMinutes + minutes,
        studyMinutesToday: prev.studyMinutesToday + minutes,
        xp: prev.xp + xpEarned,
        weeklyActivity: addWeeklyXpAndMinutes(prev.weeklyActivity, minutes, xpEarned),
        recentActivities: [
          {
            id: `act-${Date.now()}`,
            type: "lesson",
            title: `Logged ${minutes}m study session`,
            detail: label,
            xpEarned,
            timestamp: new Date().toISOString(),
          },
          ...prev.recentActivities.slice(0, 14),
        ],
        hasInteracted: true,
      };
    });
  };

  const updateProfile = (updates: Partial<StudentProfile>) => {
    setState((prev) => ({
      ...prev,
      profile: {
        ...prev.profile,
        ...updates,
      },
      hasInteracted: true,
    }));
  };

  const setSkillLevel = (level: SkillLevel) => {
    updateProfile({ skillLevel: level });
  };

  const resetToDemoData = () => {
    setState(createDemoSeedState());
  };

  const startFreshProgress = () => {
    setState(createFreshState());
  };

  const value: LearningContextValue = {
    state,
    unlockedAchievementIds,
    selectRoadmap,
    toggleLessonComplete,
    recordProblemSolved,
    saveCodeDraft,
    recordDsaExplored,
    recordTutorQuestion,
    recordQuizAttempt,
    addStudyTask,
    toggleStudyTask,
    deleteStudyTask,
    logStudyMinutes,
    updateProfile,
    setSkillLevel,
    resetToDemoData,
    startFreshProgress,
  };

  return <LearningContext.Provider value={value}>{children}</LearningContext.Provider>;
}

export function useLearning(): LearningContextValue {
  const ctx = useContext(LearningContext);
  if (!ctx) throw new Error("useLearning must be used inside LearningProvider");
  return ctx;
}

export function getAchievementProgress(state: StudentState, id: string): { current: number; target: number } {
  switch (id) {
    case "first-lesson":
      return { current: Math.min(1, state.completedLessons.length), target: 1 };
    case "first-quiz":
      return { current: Math.min(1, state.quizHistory.length), target: 1 };
    case "dsa-explorer":
      return { current: Math.min(3, state.exploredAlgorithms.length), target: 3 };
    case "coding-beginner":
      return { current: Math.min(1, state.solvedProblems.length), target: 1 };
    case "seven-day-streak":
      return { current: Math.min(7, state.streakDays), target: 7 };
    case "quiz-master":
      return {
        current: state.quizHistory.some((q) => q.percentage >= 80) ? 1 : 0,
        target: 1,
      };
    case "planner-organizer":
      return {
        current: Math.min(3, state.studyTasks.filter((t) => t.completed).length),
        target: 3,
      };
    default:
      return { current: 0, target: 1 };
  }
}

export { ACHIEVEMENTS };
