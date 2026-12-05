import React, { useEffect, useState } from "react";
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  Clock,
  RotateCcw,
  XCircle,
} from "lucide-react";
import { useLearning } from "../context/LearningContext";
import { CURATED_QUIZ_BANK, QUIZ_TOPICS } from "../data/quizBank";
import type { AppView, DifficultyLevel, QuizQuestion } from "../types/nexora";

interface QuizPageProps {
  aiConfigured: boolean | null;
  onNavigate: (view: AppView) => void;
}

type QuizPhase = "setup" | "active" | "results";

export function QuizPage({ aiConfigured, onNavigate }: QuizPageProps) {
  const { recordQuizAttempt } = useLearning();

  const [topic, setTopic] = useState<string>(QUIZ_TOPICS[0]);
  const [difficulty, setDifficulty] = useState<DifficultyLevel>("Medium");
  const [questionCount, setQuestionCount] = useState<number>(5);
  const [timedMode, setTimedMode] = useState<boolean>(true);
  const [sourcePreference, setSourcePreference] = useState<"ai" | "bank">(
    aiConfigured ? "ai" : "bank"
  );

  const [phase, setPhase] = useState<QuizPhase>("setup");
  const [questions, setQuestions] = useState<QuizQuestion[]>([]);
  const [quizSourceLabel, setQuizSourceLabel] = useState<"live" | "bank">("bank");
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [secondsLeft, setSecondsLeft] = useState(0);
  const [elapsedSec, setElapsedSec] = useState(0);
  const [isGenerating, setIsGenerating] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  useEffect(() => {
    if (phase !== "active") return;
    const timer = setInterval(() => {
      setElapsedSec((e) => e + 1);
      if (timedMode) {
        setSecondsLeft((prev) => {
          if (prev <= 1) {
            finishQuiz();
            return 0;
          }
          return prev - 1;
        });
      }
    }, 1000);
    return () => clearInterval(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [phase, timedMode, questions, answers]);

  const selectFromBank = (): QuizQuestion[] => {
    const exactTopic = CURATED_QUIZ_BANK.filter((q) => q.topic === topic);
    const diffMatched = exactTopic.filter((q) => q.difficulty === difficulty);
    const pool = [
      ...diffMatched,
      ...exactTopic.filter((q) => q.difficulty !== difficulty),
      ...CURATED_QUIZ_BANK.filter((q) => q.topic !== topic),
    ];
    return pool.slice(0, questionCount);
  };

  const startQuiz = async () => {
    setErrorMsg(null);
    setAnswers({});
    setCurrentIndex(0);
    setElapsedSec(0);
    setSecondsLeft(questionCount * 60);

    if (sourcePreference === "ai" && aiConfigured) {
      setIsGenerating(true);
      try {
        const res = await fetch("/api/quiz/generate", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ topic, difficulty, count: questionCount }),
        });
        const data = (await res.json()) as {
          questions?: QuizQuestion[];
          message?: string;
        };
        if (res.ok && Array.isArray(data.questions) && data.questions.length > 0) {
          setQuestions(data.questions);
          setQuizSourceLabel("live");
          setPhase("active");
          setIsGenerating(false);
          return;
        }
        setErrorMsg(
          `${data.message || "AI quiz generation failed."} Loaded Curated Question Bank instead.`
        );
      } catch {
        setErrorMsg("Unable to reach Gemini quiz endpoint. Loaded Curated Question Bank instead.");
      } finally {
        setIsGenerating(false);
      }
    }

    const bankQuestions = selectFromBank();
    setQuestions(bankQuestions);
    setQuizSourceLabel("bank");
    setPhase("active");
  };

  const finishQuiz = () => {
    let correct = 0;
    const subtopicStats: Record<string, { right: number; total: number }> = {};

    questions.forEach((q) => {
      const chosen = answers[q.id];
      const isRight = chosen === q.correctIndex;
      if (isRight) correct++;
      if (!subtopicStats[q.subtopic]) {
        subtopicStats[q.subtopic] = { right: 0, total: 0 };
      }
      subtopicStats[q.subtopic].total += 1;
      if (isRight) subtopicStats[q.subtopic].right += 1;
    });

    const total = Math.max(1, questions.length);
    const percentage = Math.round((correct / total) * 100);
    const weakSubtopics = Object.entries(subtopicStats)
      .filter(([, s]) => s.right / s.total < 0.7)
      .map(([name]) => name);
    const strongSubtopics = Object.entries(subtopicStats)
      .filter(([, s]) => s.right / s.total >= 0.7)
      .map(([name]) => name);

    recordQuizAttempt({
      topic,
      difficulty,
      score: correct,
      total: questions.length,
      percentage,
      timeSpentSec: Math.max(1, elapsedSec),
      source: quizSourceLabel,
      weakSubtopics,
      strongSubtopics,
    });
    setPhase("results");
  };

  const formatTimer = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
  };

  if (phase === "setup") {
    return (
      <div className="max-w-3xl mx-auto space-y-6">
        <section className="rounded-2xl border border-slate-200 bg-white p-6 space-y-6">
          <div className="space-y-1">
            <h2 className="text-xl font-bold text-slate-900">Configure Assessment</h2>
            <p className="text-sm text-slate-600">
              Test conceptual mastery with instant answer explanations, weak-topic detection, and automatic revision recommendations.
            </p>
          </div>

          {errorMsg && (
            <div className="rounded-xl border border-amber-200 bg-amber-50 p-3.5 text-xs text-amber-900 flex items-center gap-2">
              <AlertCircle className="w-4 h-4 text-amber-600 shrink-0" />
              <span>{errorMsg}</span>
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div className="space-y-2">
              <label htmlFor="quiz-topic" className="text-xs font-semibold text-slate-700 block">
                Subject / Topic
              </label>
              <select
                id="quiz-topic"
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                className="w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm text-slate-900 bg-white focus:outline-none focus:ring-2 focus:ring-indigo-600"
              >
                {QUIZ_TOPICS.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-2">
              <span className="text-xs font-semibold text-slate-700 block">Difficulty Level</span>
              <div className="grid grid-cols-3 gap-1 p-1 bg-slate-100 rounded-lg">
                {(["Easy", "Medium", "Hard"] as DifficultyLevel[]).map((diff) => (
                  <button
                    key={diff}
                    type="button"
                    onClick={() => setDifficulty(diff)}
                    className={`py-2 text-xs font-medium rounded-md transition-colors cursor-pointer ${
                      difficulty === diff ? "bg-white text-slate-900 shadow-sm" : "text-slate-600"
                    }`}
                  >
                    {diff}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <span className="text-xs font-semibold text-slate-700 block">Question Count</span>
              <div className="grid grid-cols-2 gap-1 p-1 bg-slate-100 rounded-lg">
                {[5, 8].map((count) => (
                  <button
                    key={count}
                    type="button"
                    onClick={() => setQuestionCount(count)}
                    className={`py-2 text-xs font-medium rounded-md transition-colors cursor-pointer tabular-nums ${
                      questionCount === count ? "bg-white text-slate-900 shadow-sm" : "text-slate-600"
                    }`}
                  >
                    {count} Questions
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <span className="text-xs font-semibold text-slate-700 block">Question Source</span>
              <div className="grid grid-cols-2 gap-1 p-1 bg-slate-100 rounded-lg">
                <button
                  type="button"
                  onClick={() => setSourcePreference("bank")}
                  className={`py-2 text-xs font-medium rounded-md transition-colors cursor-pointer ${
                    sourcePreference === "bank" || !aiConfigured
                      ? "bg-white text-slate-900 shadow-sm"
                      : "text-slate-600"
                  }`}
                >
                  Curated Bank
                </button>
                <button
                  type="button"
                  disabled={!aiConfigured}
                  onClick={() => setSourcePreference("ai")}
                  className={`py-2 text-xs font-medium rounded-md transition-colors cursor-pointer disabled:opacity-45 ${
                    sourcePreference === "ai" && aiConfigured
                      ? "bg-white text-slate-900 shadow-sm"
                      : "text-slate-600"
                  }`}
                >
                  Live Gemini AI
                </button>
              </div>
              {!aiConfigured && (
                <p className="text-[11px] text-slate-500">
                  Demo Question Bank Mode active (GEMINI_API_KEY not configured).
                </p>
              )}
            </div>
          </div>

          <div className="pt-2 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <label className="inline-flex items-center gap-2.5 text-sm text-slate-700 cursor-pointer">
              <input
                type="checkbox"
                checked={timedMode}
                onChange={(e) => setTimedMode(e.target.checked)}
                className="w-4 h-4 accent-indigo-600 rounded"
              />
              <span>Enable countdown timer ({questionCount} minutes)</span>
            </label>

            <button
              type="button"
              onClick={() => void startQuiz()}
              disabled={isGenerating}
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-indigo-600 rounded-lg hover:bg-indigo-700 disabled:opacity-50 cursor-pointer"
            >
              <span>{isGenerating ? "Generating Quiz..." : "Start Assessment"}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </section>
      </div>
    );
  }

  if (phase === "active") {
    const q = questions[currentIndex];
    const selectedOpt = answers[q.id];
    const hasAnswered = selectedOpt !== undefined;

    return (
      <div className="max-w-3xl mx-auto space-y-6">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-100">
            <div className="text-xs text-slate-600">
              <span className="font-semibold text-slate-900">{topic}</span> · {q.subtopic} ·{" "}
              {quizSourceLabel === "live" ? "Live AI Quiz" : "Curated Question Bank"}
            </div>
            <div className="flex items-center gap-4 text-xs font-mono tabular-nums">
              <span>
                Question {currentIndex + 1} / {questions.length}
              </span>
              {timedMode && (
                <span className="inline-flex items-center gap-1 font-semibold text-indigo-700">
                  <Clock className="w-3.5 h-3.5" />
                  {formatTimer(secondsLeft)}
                </span>
              )}
            </div>
          </div>

          <div className="h-1.5 w-full rounded-full bg-slate-100 overflow-hidden">
            <div
              className="h-full bg-indigo-600 transition-all"
              style={{ width: `${Math.round(((currentIndex + 1) / questions.length) * 100)}%` }}
            />
          </div>

          <h3 className="text-lg font-semibold text-slate-900 leading-snug">{q.question}</h3>

          <div className="space-y-2.5">
            {q.options.map((opt, idx) => {
              const isChosen = selectedOpt === idx;
              const isCorrect = idx === q.correctIndex;
              let optionStyle = "bg-white border-slate-200 hover:bg-slate-50 text-slate-800";
              if (hasAnswered) {
                if (isCorrect) {
                  optionStyle = "bg-emerald-50 border-emerald-400 text-emerald-950";
                } else if (isChosen) {
                  optionStyle = "bg-rose-50 border-rose-400 text-rose-950";
                } else {
                  optionStyle = "bg-slate-50 border-slate-200 text-slate-500";
                }
              }

              return (
                <button
                  key={idx}
                  type="button"
                  disabled={hasAnswered}
                  onClick={() => setAnswers((prev) => ({ ...prev, [q.id]: idx }))}
                  className={`w-full p-4 rounded-xl border text-left text-sm transition-colors flex items-center justify-between gap-3 cursor-pointer disabled:cursor-default ${optionStyle}`}
                >
                  <div className="flex items-start gap-3">
                    <span className="font-mono text-xs font-semibold mt-0.5 text-slate-500">
                      {String.fromCharCode(65 + idx)}.
                    </span>
                    <span>{opt}</span>
                  </div>
                  {hasAnswered && isCorrect && (
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  )}
                  {hasAnswered && isChosen && !isCorrect && (
                    <XCircle className="w-4 h-4 text-rose-600 shrink-0" />
                  )}
                </button>
              );
            })}
          </div>

          {hasAnswered && (
            <div
              className={`rounded-xl border p-4 text-sm space-y-1 ${
                selectedOpt === q.correctIndex
                  ? "bg-emerald-50/70 border-emerald-200 text-emerald-950"
                  : "bg-amber-50/70 border-amber-200 text-amber-950"
              }`}
            >
              <div className="font-semibold text-xs">
                {selectedOpt === q.correctIndex ? "Correct!" : "Incorrect — Explanation:"}
              </div>
              <p className="text-xs leading-relaxed">{q.explanation}</p>
            </div>
          )}

          <div className="pt-2 border-t border-slate-100 flex items-center justify-between">
            <button
              type="button"
              onClick={() => setPhase("setup")}
              className="text-xs font-medium text-slate-500 hover:text-slate-800 cursor-pointer"
            >
              Cancel Assessment
            </button>

            {currentIndex < questions.length - 1 ? (
              <button
                type="button"
                disabled={!hasAnswered}
                onClick={() => setCurrentIndex((i) => i + 1)}
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-indigo-600 rounded-lg hover:bg-indigo-700 disabled:opacity-45 cursor-pointer"
              >
                <span>Next Question</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            ) : (
              <button
                type="button"
                disabled={!hasAnswered}
                onClick={finishQuiz}
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-emerald-600 rounded-lg hover:bg-emerald-700 disabled:opacity-45 cursor-pointer"
              >
                <span>Finish & Score Quiz</span>
              </button>
            )}
          </div>
        </div>
      </div>
    );
  }

  // Results phase
  const totalCount = questions.length;
  const correctCount = questions.filter((q) => answers[q.id] === q.correctIndex).length;
  const pct = Math.round((correctCount / Math.max(1, totalCount)) * 100);
  const weakSubtopics = Array.from(
    new Set(
      questions
        .filter((q) => answers[q.id] !== q.correctIndex)
        .map((q) => q.subtopic)
    )
  );

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <section className="rounded-2xl border border-slate-200 bg-white p-6 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-slate-100">
          <div>
            <p className="text-xs font-medium text-slate-500">
              {topic} · {difficulty} · {quizSourceLabel === "live" ? "Live Gemini AI" : "Curated Question Bank"}
            </p>
            <h2 className="text-2xl font-bold text-slate-900 mt-1">
              Assessment Score: <span className="font-mono tabular-nums text-indigo-700">{pct}%</span>
            </h2>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setPhase("setup")}
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-slate-700 border border-slate-200 rounded-lg hover:bg-slate-50 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Take Another Quiz</span>
            </button>
            <button
              type="button"
              onClick={() => onNavigate("analytics")}
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-indigo-600 rounded-lg hover:bg-indigo-700 cursor-pointer"
            >
              <span>View Analytics</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="rounded-xl border border-slate-200 p-4">
            <div className="text-xs text-slate-500">Correct Answers</div>
            <div className="text-xl font-bold font-mono tabular-nums text-slate-900 mt-1">
              {correctCount} / {totalCount}
            </div>
          </div>
          <div className="rounded-xl border border-slate-200 p-4">
            <div className="text-xs text-slate-500">Time Taken</div>
            <div className="text-xl font-bold font-mono tabular-nums text-slate-900 mt-1">
              {formatTimer(elapsedSec)}
            </div>
          </div>
          <div className="rounded-xl border border-slate-200 p-4">
            <div className="text-xs text-slate-500">XP Earned</div>
            <div className="text-xl font-bold font-mono tabular-nums text-indigo-700 mt-1">
              +{correctCount * 20} XP
            </div>
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 space-y-2">
          <h3 className="text-sm font-semibold text-slate-900">
            Weak-Topic Identification & Revision Plan
          </h3>
          {weakSubtopics.length === 0 ? (
            <p className="text-xs text-emerald-800">
              Strong mastery across every tested subtopic! Consider advancing to a higher difficulty or practicing coding problems.
            </p>
          ) : (
            <div className="space-y-2">
              <p className="text-xs text-slate-700">
                Recommended revision topics based on missed questions:{" "}
                <strong className="text-slate-900">{weakSubtopics.join(", ")}</strong>.
              </p>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => onNavigate("tutor")}
                  className="text-xs font-semibold text-indigo-600 hover:underline cursor-pointer"
                >
                  Review these topics with AI Tutor
                </button>
                <span className="text-slate-300">·</span>
                <button
                  type="button"
                  onClick={() => onNavigate("paths")}
                  className="text-xs font-semibold text-indigo-600 hover:underline cursor-pointer"
                >
                  Open Learning Path Lessons
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Question Breakdown */}
        <div className="space-y-3">
          <h3 className="text-sm font-semibold text-slate-900">Answer Breakdown</h3>
          {questions.map((q, idx) => {
            const chosen = answers[q.id];
            const isCorrect = chosen === q.correctIndex;
            return (
              <div key={q.id} className="rounded-xl border border-slate-200 p-4 space-y-2">
                <div className="flex items-start justify-between gap-3">
                  <p className="text-sm font-medium text-slate-900">
                    {idx + 1}. {q.question}
                  </p>
                  <span
                    className={`text-xs font-semibold shrink-0 ${
                      isCorrect ? "text-emerald-700" : "text-rose-700"
                    }`}
                  >
                    {isCorrect ? "Correct" : "Missed"}
                  </span>
                </div>
                <p className="text-xs text-slate-600">
                  Your answer:{" "}
                  <span className="font-medium text-slate-800">
                    {chosen !== undefined ? q.options[chosen] : "No answer"}
                  </span>{" "}
                  · Correct answer:{" "}
                  <span className="font-medium text-emerald-700">{q.options[q.correctIndex]}</span>
                </p>
                <p className="text-xs text-slate-500">{q.explanation}</p>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
