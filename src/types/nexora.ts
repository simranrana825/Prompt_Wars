export type AppView =
  | "landing"
  | "dashboard"
  | "tutor"
  | "dsa"
  | "practice"
  | "paths"
  | "quiz"
  | "analytics"
  | "planner"
  | "profile";

export type SkillLevel = "Beginner" | "Intermediate" | "Advanced";
export type ProgrammingLanguage = "Python" | "Java";
export type DifficultyLevel = "Easy" | "Medium" | "Hard";

export interface StudentProfile {
  name: string;
  handle: string;
  avatarUrl: string;
  skillLevel: SkillLevel;
  preferredLanguage: ProgrammingLanguage;
  learningGoal: string;
  interests: string[];
  dailyGoalMinutes: number;
}

export interface StudyTask {
  id: string;
  title: string;
  subject: string;
  topic: string;
  targetDate: string; // YYYY-MM-DD
  estimatedMinutes: number;
  completed: boolean;
  createdAt: string;
}

export interface QuizQuestion {
  id: string;
  topic: string;
  subtopic: string;
  difficulty: DifficultyLevel;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface QuizAttempt {
  id: string;
  date: string;
  topic: string;
  difficulty: DifficultyLevel;
  score: number;
  total: number;
  percentage: number;
  timeSpentSec: number;
  source: "live" | "bank" | "demo";
  weakSubtopics: string[];
  strongSubtopics: string[];
}

export interface ActivityEvent {
  id: string;
  type: "lesson" | "quiz" | "practice" | "dsa" | "planner" | "tutor";
  title: string;
  detail: string;
  xpEarned: number;
  timestamp: string;
  isDemoSeed?: boolean;
}

export interface WeeklyDayStat {
  day: string;
  minutes: number;
  xp: number;
}

export interface LearningPathLesson {
  id: string;
  title: string;
  durationMinutes: number;
  difficulty: SkillLevel;
  summary: string;
  keyTakeaways: string[];
  codeExample: string;
  language: string;
}

export interface LearningPathModule {
  id: string;
  title: string;
  description: string;
  prerequisites: string;
  lessons: LearningPathLesson[];
}

export interface LearningRoadmap {
  id: string;
  title: string;
  category: string;
  description: string;
  targetLevel: SkillLevel;
  estimatedHours: number;
  modules: LearningPathModule[];
}

export interface CodingProblemTestCase {
  id: string;
  input: string;
  expectedOutput: string;
  explanation?: string;
}

export interface CodingProblem {
  id: string;
  title: string;
  difficulty: DifficultyLevel;
  category: string;
  estimatedMinutes: number;
  description: string;
  constraints: string[];
  examples: Array<{
    input: string;
    output: string;
    explanation?: string;
  }>;
  testCases: CodingProblemTestCase[];
  hints: string[];
  explanation: string;
  complexity: {
    time: string;
    space: string;
  };
  starterCode: {
    Python: string;
    Java: string;
  };
  solutionCode: {
    Python: string;
    Java: string;
  };
  /** Required algorithmic patterns for safe sandbox verification */
  requiredSignals: {
    Python: {
      signatureRegex: string;
      logicKeywords: string[];
      forbiddenStubOnly?: string;
    };
    Java: {
      signatureRegex: string;
      logicKeywords: string[];
      forbiddenStubOnly?: string;
    };
  };
}

export interface AchievementDef {
  id: string;
  title: string;
  description: string;
  criteriaLabel: string;
  xpBonus: number;
}

export interface StudentState {
  profile: StudentProfile;
  selectedRoadmapId: string;
  xp: number;
  streakDays: number;
  activeDates: string[];
  totalStudyMinutes: number;
  studyMinutesToday: number;
  completedLessons: string[];
  solvedProblems: string[];
  codeDrafts: Record<string, string>; // key: `${problemId}_${lang}`
  exploredAlgorithms: string[];
  tutorQuestionsAsked: number;
  quizHistory: QuizAttempt[];
  studyTasks: StudyTask[];
  weeklyActivity: WeeklyDayStat[];
  recentActivities: ActivityEvent[];
  hasInteracted: boolean;
}
