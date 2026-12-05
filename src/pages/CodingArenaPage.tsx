import React, { useMemo, useState } from "react";
import {
  Bot,
  CheckCircle2,
  Eye,
  Lightbulb,
  Play,
  RotateCcw,
  Search,
  Send,
  XCircle,
} from "lucide-react";
import { FormattedMarkdown } from "../components/FormattedMarkdown";
import { useLearning } from "../context/LearningContext";
import { CODING_PROBLEMS } from "../data/codingProblems";
import type { DifficultyLevel, ProgrammingLanguage } from "../types/nexora";
import { evaluatePracticeSubmission, type PracticeEvaluationResult } from "../utils/practiceEvaluator";

interface CodingArenaPageProps {
  aiConfigured: boolean | null;
}

export function CodingArenaPage({ aiConfigured }: CodingArenaPageProps) {
  const { state, recordProblemSolved, saveCodeDraft } = useLearning();
  const [searchQuery, setSearchQuery] = useState("");
  const [difficultyFilter, setDifficultyFilter] = useState<DifficultyLevel | "All">("All");
  const [categoryFilter, setCategoryFilter] = useState<string>("All");
  const [selectedProblemId, setSelectedProblemId] = useState<string>(CODING_PROBLEMS[0].id);
  const [language, setLanguage] = useState<ProgrammingLanguage>(state.profile.preferredLanguage);

  const [revealedHints, setRevealedHints] = useState<number>(0);
  const [showSolution, setShowSolution] = useState(false);
  const [evalResult, setEvalResult] = useState<PracticeEvaluationResult | null>(null);
  const [submissionNotice, setSubmissionNotice] = useState<string | null>(null);

  const [aiReview, setAiReview] = useState<string | null>(null);
  const [aiReviewLoading, setAiReviewLoading] = useState(false);
  const [aiReviewError, setAiReviewError] = useState<string | null>(null);

  const categories = useMemo(
    () => ["All", ...Array.from(new Set(CODING_PROBLEMS.map((p) => p.category)))],
    []
  );

  const filteredProblems = useMemo(() => {
    return CODING_PROBLEMS.filter((p) => {
      const matchesQuery =
        p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.category.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesDiff = difficultyFilter === "All" || p.difficulty === difficultyFilter;
      const matchesCat = categoryFilter === "All" || p.category === categoryFilter;
      return matchesQuery && matchesDiff && matchesCat;
    });
  }, [searchQuery, difficultyFilter, categoryFilter]);

  const problem =
    CODING_PROBLEMS.find((p) => p.id === selectedProblemId) ?? CODING_PROBLEMS[0];

  const draftKey = `${problem.id}_${language}`;
  const currentCode = state.codeDrafts[draftKey] ?? problem.starterCode[language];

  const handleSelectProblem = (id: string) => {
    setSelectedProblemId(id);
    setRevealedHints(0);
    setShowSolution(false);
    setEvalResult(null);
    setSubmissionNotice(null);
    setAiReview(null);
    setAiReviewError(null);
  };

  const handleLanguageChange = (lang: ProgrammingLanguage) => {
    setLanguage(lang);
    setEvalResult(null);
    setSubmissionNotice(null);
    setAiReview(null);
    setAiReviewError(null);
  };

  const handleResetCode = () => {
    saveCodeDraft(problem.id, language, problem.starterCode[language]);
    setEvalResult(null);
    setSubmissionNotice(null);
  };

  const handleRunChecks = () => {
    const result = evaluatePracticeSubmission(problem, language, currentCode);
    setEvalResult(result);
    setSubmissionNotice(null);
  };

  const handleSubmitSolution = () => {
    const result = evaluatePracticeSubmission(problem, language, currentCode);
    setEvalResult(result);
    if (result.passedAll) {
      recordProblemSolved(problem.id, problem.title, language);
      setSubmissionNotice(
        `Accepted in Practice Sandbox Mode! Progress saved and XP awarded for ${problem.title}.`
      );
    } else {
      setSubmissionNotice(
        "Submission not accepted yet. Review the sandbox check notes below and refine your solution."
      );
    }
  };

  const handleRequestAiReview = async () => {
    setAiReviewError(null);
    setAiReview(null);
    if (!aiConfigured) {
      setAiReviewError(
        "Live AI code review requires GEMINI_API_KEY on the server. Practice Sandbox test checks work offline above."
      );
      return;
    }
    setAiReviewLoading(true);
    try {
      const res = await fetch("/api/practice/review", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          problemTitle: problem.title,
          problemDescription: problem.description,
          language,
          code: currentCode,
        }),
      });
      const data = (await res.json()) as { review?: string; message?: string };
      if (!res.ok || !data.review) {
        setAiReviewError(data.message || "Unable to complete AI review right now.");
      } else {
        setAiReview(data.review);
      }
    } catch {
      setAiReviewError("Network error requesting AI review.");
    } finally {
      setAiReviewLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Top Filter & Problem Selector Bar */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5 space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h2 className="text-base font-semibold text-slate-900">Coding Practice Problems</h2>
            <p className="text-xs text-slate-500">
              Practice Sandbox Mode · Safe predefined test verification for Python & Java · {state.solvedProblems.length}/{CODING_PROBLEMS.length} solved
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="relative">
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search problems..."
                aria-label="Search coding problems"
                className="pl-8 pr-3 py-1.5 text-xs rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-600 w-48"
              />
            </div>

            <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg">
              {(["All", "Easy", "Medium", "Hard"] as const).map((diff) => (
                <button
                  key={diff}
                  type="button"
                  onClick={() => setDifficultyFilter(diff)}
                  className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors cursor-pointer ${
                    difficultyFilter === diff ? "bg-white text-slate-900 shadow-sm" : "text-slate-600"
                  }`}
                >
                  {diff}
                </button>
              ))}
            </div>

            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              aria-label="Filter by topic category"
              className="px-2.5 py-1.5 text-xs rounded-lg border border-slate-200 bg-white text-slate-700 focus:outline-none focus:ring-2 focus:ring-indigo-600"
            >
              {categories.map((cat) => (
                <option key={cat} value={cat}>
                  {cat === "All" ? "All Topics" : cat}
                </option>
              ))}
            </select>
          </div>
        </div>

        {filteredProblems.length === 0 ? (
          <div className="py-6 text-center text-sm text-slate-500">
            No problems match your filters.{" "}
            <button
              type="button"
              onClick={() => {
                setSearchQuery("");
                setDifficultyFilter("All");
                setCategoryFilter("All");
              }}
              className="text-indigo-600 font-medium hover:underline cursor-pointer"
            >
              Clear filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
            {filteredProblems.map((item) => {
              const active = item.id === problem.id;
              const solved = state.solvedProblems.includes(item.id);
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleSelectProblem(item.id)}
                  className={`p-3 rounded-xl border text-left transition-colors cursor-pointer ${
                    active
                      ? "bg-indigo-50 border-indigo-300 text-slate-900"
                      : "bg-white border-slate-200 hover:bg-slate-50 text-slate-800"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-semibold truncate">{item.title}</span>
                    {solved && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />}
                  </div>
                  <div className="text-[11px] text-slate-500 mt-1 truncate">
                    {item.difficulty} · {item.category} · {item.estimatedMinutes}m
                  </div>
                </button>
              );
            })}
          </div>
        )}
      </section>

      {/* Main Split: Description + Editor */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: Problem Statement & Hints */}
        <section className="lg:col-span-5 rounded-2xl border border-slate-200 bg-white p-6 space-y-5">
          <div className="space-y-1.5 pb-4 border-b border-slate-100">
            <div className="flex items-center justify-between gap-2 text-xs text-slate-500">
              <span>
                {problem.difficulty} · {problem.category} · {problem.estimatedMinutes} min
              </span>
              {state.solvedProblems.includes(problem.id) && (
                <span className="inline-flex items-center gap-1 text-emerald-700 font-medium">
                  <CheckCircle2 className="w-3.5 h-3.5" /> Solved
                </span>
              )}
            </div>
            <h3 className="text-xl font-bold text-slate-900">{problem.title}</h3>
          </div>

          <p className="text-sm text-slate-700 leading-relaxed">{problem.description}</p>

          <div className="space-y-3">
            <h4 className="text-xs font-semibold text-slate-900">Sample Examples</h4>
            {problem.examples.map((ex, idx) => (
              <div key={idx} className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 space-y-1 text-xs font-mono">
                <div>
                  <span className="text-slate-500">Input: </span>
                  <span className="text-slate-900">{ex.input}</span>
                </div>
                <div>
                  <span className="text-slate-500">Output: </span>
                  <span className="text-indigo-700 font-semibold">{ex.output}</span>
                </div>
                {ex.explanation && (
                  <p className="font-sans text-slate-600 pt-1">{ex.explanation}</p>
                )}
              </div>
            ))}
          </div>

          <div className="space-y-2">
            <h4 className="text-xs font-semibold text-slate-900">Constraints</h4>
            <ul className="space-y-1 text-xs text-slate-600 font-mono">
              {problem.constraints.map((c) => (
                <li key={c}>• {c}</li>
              ))}
            </ul>
          </div>

          {/* Hints & Solution */}
          <div className="pt-3 border-t border-slate-100 space-y-3">
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setRevealedHints((h) => Math.min(problem.hints.length, h + 1))}
                disabled={revealedHints >= problem.hints.length}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-700 border border-slate-200 rounded-lg hover:bg-slate-50 disabled:opacity-40 cursor-pointer"
              >
                <Lightbulb className="w-3.5 h-3.5 text-amber-600" />
                <span>
                  {revealedHints === 0
                    ? "Show Hint 1"
                    : revealedHints < problem.hints.length
                      ? `Show Hint ${revealedHints + 1}`
                      : "All Hints Shown"}
                </span>
              </button>

              <button
                type="button"
                onClick={() => setShowSolution((s) => !s)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-700 border border-slate-200 rounded-lg hover:bg-slate-50 cursor-pointer"
              >
                <Eye className="w-3.5 h-3.5 text-indigo-600" />
                <span>{showSolution ? "Hide Solution" : "View Solution & Explanation"}</span>
              </button>
            </div>

            {revealedHints > 0 && (
              <div className="space-y-2">
                {problem.hints.slice(0, revealedHints).map((hint, idx) => (
                  <div key={idx} className="rounded-lg bg-amber-50 border border-amber-200 p-3 text-xs text-amber-950">
                    <span className="font-semibold">Hint {idx + 1}: </span>
                    {hint}
                  </div>
                ))}
              </div>
            )}

            {showSolution && (
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 space-y-3">
                <div className="text-xs font-semibold text-slate-900">
                  Reference Explanation ({problem.complexity.time} time · {problem.complexity.space} space)
                </div>
                <p className="text-xs text-slate-700 leading-relaxed">{problem.explanation}</p>
                <pre className="p-3 rounded-lg bg-slate-950 text-slate-100 text-xs font-mono overflow-x-auto">
                  <code>{problem.solutionCode[language]}</code>
                </pre>
              </div>
            )}
          </div>
        </section>

        {/* Right: Code Editor & Sandbox Output */}
        <section className="lg:col-span-7 space-y-5">
          <div className="rounded-2xl border border-slate-200 bg-white overflow-hidden">
            {/* Editor Toolbar */}
            <div className="px-4 py-3 border-b border-slate-200 bg-slate-50 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-1 p-1 bg-slate-200/70 rounded-lg">
                {(["Python", "Java"] as ProgrammingLanguage[]).map((lang) => (
                  <button
                    key={lang}
                    type="button"
                    onClick={() => handleLanguageChange(lang)}
                    className={`px-3 py-1 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
                      language === lang ? "bg-white text-slate-900 shadow-sm" : "text-slate-600"
                    }`}
                  >
                    {lang}
                  </button>
                ))}
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleResetCode}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-600 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Reset</span>
                </button>
                <button
                  type="button"
                  onClick={handleRunChecks}
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold text-slate-800 bg-white border border-slate-300 rounded-lg hover:bg-slate-100 cursor-pointer"
                >
                  <Play className="w-3.5 h-3.5 text-indigo-600" />
                  <span>Run Code</span>
                </button>
                <button
                  type="button"
                  onClick={handleSubmitSolution}
                  className="inline-flex items-center gap-1.5 px-4 py-1.5 text-xs font-semibold text-white bg-indigo-600 rounded-lg hover:bg-indigo-700 cursor-pointer"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Submit Solution</span>
                </button>
              </div>
            </div>

            {/* Monospace Code Area */}
            <div className="bg-slate-950 p-4">
              <label htmlFor="practice-code-editor" className="sr-only">
                Code Editor
              </label>
              <textarea
                id="practice-code-editor"
                value={currentCode}
                onChange={(e) => saveCodeDraft(problem.id, language, e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Tab") {
                    e.preventDefault();
                    const el = e.currentTarget;
                    const start = el.selectionStart;
                    const end = el.selectionEnd;
                    const updated =
                      currentCode.substring(0, start) + "    " + currentCode.substring(end);
                    saveCodeDraft(problem.id, language, updated);
                    requestAnimationFrame(() => {
                      el.selectionStart = el.selectionEnd = start + 4;
                    });
                  }
                }}
                spellCheck={false}
                rows={15}
                className="w-full bg-transparent text-slate-100 font-mono text-xs sm:text-sm leading-relaxed focus:outline-none resize-y"
              />
            </div>

            {/* Sandbox Notice Bar */}
            <div className="px-4 py-2.5 bg-slate-50 border-t border-slate-200 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
              <span>
                Practice Sandbox Mode: verifies {language} syntax, method signatures, and algorithmic test logic safely without executing untrusted OS processes.
              </span>
              <button
                type="button"
                onClick={() => void handleRequestAiReview()}
                disabled={aiReviewLoading}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-indigo-600 hover:text-indigo-700 cursor-pointer disabled:opacity-50"
              >
                <Bot className="w-3.5 h-3.5" />
                <span>{aiReviewLoading ? "Reviewing..." : "AI Code Review"}</span>
              </button>
            </div>
          </div>

          {/* Submission Status Banner */}
          {submissionNotice && (
            <div
              className={`rounded-xl border p-4 text-sm flex items-center gap-2.5 ${
                evalResult?.passedAll
                  ? "bg-emerald-50 border-emerald-200 text-emerald-900"
                  : "bg-amber-50 border-amber-200 text-amber-900"
              }`}
            >
              {evalResult?.passedAll ? (
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
              ) : (
                <XCircle className="w-4 h-4 text-amber-600 shrink-0" />
              )}
              <span>{submissionNotice}</span>
            </div>
          )}

          {/* Test Cases Results */}
          {evalResult && (
            <div className="rounded-2xl border border-slate-200 bg-white p-5 space-y-4">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <h4 className="text-sm font-semibold text-slate-900">{evalResult.statusLabel}</h4>
                  <p className="text-xs text-slate-600 mt-0.5">{evalResult.summary}</p>
                </div>
                <span className="text-xs font-mono tabular-nums text-slate-600">
                  {evalResult.testResults.filter((t) => t.passed).length}/{evalResult.testResults.length} passed
                </span>
              </div>

              <div className="space-y-2">
                {evalResult.testResults.map((tc, idx) => (
                  <div
                    key={tc.id}
                    className={`rounded-xl border p-3 text-xs flex flex-col sm:flex-row sm:items-center justify-between gap-2 ${
                      tc.passed
                        ? "bg-emerald-50/60 border-emerald-200 text-emerald-950"
                        : "bg-rose-50/60 border-rose-200 text-rose-950"
                    }`}
                  >
                    <div className="space-y-0.5 font-mono">
                      <div className="font-semibold">
                        Case {idx + 1}: {tc.passed ? "PASSED" : "NEEDS ATTENTION"}
                      </div>
                      <div className="text-slate-600">
                        Input: {tc.input} · Expected: {tc.expectedOutput}
                      </div>
                    </div>
                    <span className="text-xs font-sans text-slate-700">{tc.note}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* AI Code Review Output */}
          {aiReviewError && (
            <div className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-xs text-amber-900">
              {aiReviewError}
            </div>
          )}
          {aiReview && (
            <div className="rounded-2xl border border-indigo-200 bg-white p-5 space-y-2">
              <div className="text-xs font-semibold text-indigo-700">
                Live Gemini AI Code Review
              </div>
              <FormattedMarkdown content={aiReview} />
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
