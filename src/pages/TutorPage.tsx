import React, { useEffect, useRef, useState } from "react";
import { AlertCircle, Bot, Lightbulb, RotateCcw, Send, User } from "lucide-react";
import { FormattedMarkdown } from "../components/FormattedMarkdown";
import { useLearning } from "../context/LearningContext";
import type { SkillLevel } from "../types/nexora";
import { generateDemoTutorReply } from "../utils/demoTutor";

interface TutorMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  mode: "live" | "demo";
  timestamp: string;
}

interface TutorPageProps {
  aiConfigured: boolean | null;
}

const TOPICS = [
  "Data Structures",
  "Algorithms",
  "Python",
  "Java",
  "Mathematics",
  "Computer Science",
] as const;

const DIFFICULTIES: SkillLevel[] = ["Beginner", "Intermediate", "Advanced"];

const SUGGESTIONS: Record<string, string[]> = {
  "Data Structures": [
    "Compare Stack vs Queue with real programming examples",
    "Explain how a HashMap handles collisions simply",
    "Give me a Linked List practice exercise",
  ],
  Algorithms: [
    "Explain Binary Search step by step",
    "Why can Quick Sort degrade to O(n^2) and how do we prevent it?",
    "Walk me through Recursion with a factorial example",
  ],
  Python: [
    "Why shouldn't I use a mutable list as a default parameter in Python?",
    "Explain Python list comprehensions vs generator expressions",
    "Help me fix IndexError: list index out of range",
  ],
  Java: [
    "Why do I get NullPointerException in Java and how do I prevent it?",
    "Explain ArrayList vs LinkedList in Java Collections",
    "Why should I use .equals() instead of == for Strings?",
  ],
  Mathematics: [
    "Explain Big-O logarithmic growth O(log n) intuitively",
    "How does modular arithmetic help avoid integer overflow?",
    "Explain mathematical induction with a recursion example",
  ],
  "Computer Science": [
    "Explain Stack vs Heap memory allocation clearly",
    "What happens during an HTTP request from DNS to response?",
    "Explain ACID properties in relational databases",
  ],
};

export function TutorPage({ aiConfigured }: TutorPageProps) {
  const { state, recordTutorQuestion } = useLearning();
  const [selectedTopic, setSelectedTopic] = useState<string>("Data Structures");
  const [difficulty, setDifficulty] = useState<SkillLevel>(state.profile.skillLevel);
  const [hintMode, setHintMode] = useState<boolean>(false);
  const [preferDemoMode, setPreferDemoMode] = useState<boolean>(false);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [errorBanner, setErrorBanner] = useState<string | null>(null);
  const [messages, setMessages] = useState<TutorMessage[]>([
    {
      id: "welcome-msg",
      role: "assistant",
      mode: aiConfigured ? "live" : "demo",
      timestamp: new Date().toISOString(),
      content:
        "Hello! I am your **NEXORA AI Personal Tutor**. Ask any question about programming, errors, data structures, algorithms, or CS theory—or pick a quick prompt below. Toggle **Hint-First Mode** whenever you want guided clues before seeing a complete answer.",
    },
  ]);

  const chatEndRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isLoading]);

  const isDemoActive = preferDemoMode || aiConfigured === false;

  const sendQuestion = async (questionText: string) => {
    const trimmed = questionText.trim();
    if (!trimmed || isLoading) return;

    setErrorBanner(null);
    const userMsg: TutorMessage = {
      id: `user-${Date.now()}`,
      role: "user",
      content: trimmed,
      mode: isDemoActive ? "demo" : "live",
      timestamp: new Date().toISOString(),
    };

    const nextHistory = [...messages, userMsg];
    setMessages(nextHistory);
    setInput("");
    setIsLoading(true);
    recordTutorQuestion(selectedTopic);

    if (isDemoActive) {
      await new Promise((r) => setTimeout(r, 320));
      const reply = generateDemoTutorReply({
        question: trimmed,
        topic: selectedTopic,
        difficulty,
        hintMode,
      });
      setMessages((prev) => [
        ...prev,
        {
          id: `demo-${Date.now()}`,
          role: "assistant",
          content: reply,
          mode: "demo",
          timestamp: new Date().toISOString(),
        },
      ]);
      setIsLoading(false);
      return;
    }

    try {
      const response = await fetch("/api/tutor", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: trimmed,
          topic: selectedTopic,
          difficulty,
          hintMode,
          history: messages
            .filter((m) => m.id !== "welcome-msg")
            .slice(-8)
            .map((m) => ({ role: m.role, content: m.content })),
        }),
      });

      const data = (await response.json()) as {
        reply?: string;
        error?: string;
        message?: string;
        aiConfigured?: boolean;
      };

      if (!response.ok || !data.reply) {
        if (data.error === "GEMINI_NOT_CONFIGURED") {
          setErrorBanner(
            "Gemini API key is not configured on the server. Switched response below to clearly labelled Demo Tutor Mode."
          );
          setPreferDemoMode(true);
          const fallbackReply = generateDemoTutorReply({
            question: trimmed,
            topic: selectedTopic,
            difficulty,
            hintMode,
          });
          setMessages((prev) => [
            ...prev,
            {
              id: `demo-fallback-${Date.now()}`,
              role: "assistant",
              content: fallbackReply,
              mode: "demo",
              timestamp: new Date().toISOString(),
            },
          ]);
        } else {
          setErrorBanner(data.message || "Unable to get response from Gemini API.");
        }
        setIsLoading(false);
        return;
      }

      const liveReply = data.reply;
      setMessages((prev) => [
        ...prev,
        {
          id: `live-${Date.now()}`,
          role: "assistant",
          content: liveReply,
          mode: "live",
          timestamp: new Date().toISOString(),
        },
      ]);
    } catch {
      setErrorBanner(
        "Network error reaching /api/tutor. Verify the server is running or toggle Demo Tutor Mode."
      );
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    void sendQuestion(input);
  };

  const handleResetChat = () => {
    setErrorBanner(null);
    setMessages([
      {
        id: `welcome-${Date.now()}`,
        role: "assistant",
        mode: isDemoActive ? "demo" : "live",
        timestamp: new Date().toISOString(),
        content: `Started a fresh **${selectedTopic}** tutoring session at **${difficulty}** level. What concept, bug, or exercise would you like to work through?`,
      },
    ]);
  };

  const topicPrompts = SUGGESTIONS[selectedTopic] ?? SUGGESTIONS["Data Structures"];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      {/* Left Configuration Sidebar */}
      <aside className="lg:col-span-4 rounded-2xl border border-slate-200 bg-white p-5 space-y-6">
        <div className="space-y-1.5">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-semibold text-slate-900">Tutor Configuration</h2>
            <span className="text-xs font-medium text-slate-600">
              {isDemoActive ? "Demo Mode" : "Live Gemini"}
            </span>
          </div>
          <p className="text-xs text-slate-500 leading-relaxed">
            {aiConfigured === false
              ? "GEMINI_API_KEY is not configured on the server. Offline Demo Tutor Mode provides structured fallback lessons."
              : isDemoActive
                ? "Offline Demo Tutor Mode is currently selected."
                : "Connected to server-side Gemini API for live multi-turn explanations."}
          </p>
        </div>

        {/* Mode Toggle when API key exists */}
        {aiConfigured && (
          <div className="space-y-1.5">
            <label className="text-xs font-medium text-slate-700 block">Response Source</label>
            <div className="grid grid-cols-2 gap-1 p-1 bg-slate-100 rounded-lg">
              <button
                type="button"
                onClick={() => setPreferDemoMode(false)}
                className={`py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer ${
                  !preferDemoMode ? "bg-white text-slate-900 shadow-sm" : "text-slate-600"
                }`}
              >
                Live Gemini AI
              </button>
              <button
                type="button"
                onClick={() => setPreferDemoMode(true)}
                className={`py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer ${
                  preferDemoMode ? "bg-white text-slate-900 shadow-sm" : "text-slate-600"
                }`}
              >
                Demo Mode
              </button>
            </div>
          </div>
        )}

        {/* Topic Selector */}
        <div className="space-y-2">
          <label className="text-xs font-medium text-slate-700 block">Subject Focus</label>
          <div className="grid grid-cols-2 gap-2">
            {TOPICS.map((topic) => (
              <button
                key={topic}
                type="button"
                onClick={() => setSelectedTopic(topic)}
                className={`px-3 py-2 text-xs font-medium rounded-lg border text-left transition-colors cursor-pointer truncate ${
                  selectedTopic === topic
                    ? "bg-indigo-50 border-indigo-300 text-indigo-800"
                    : "bg-white border-slate-200 text-slate-700 hover:bg-slate-50"
                }`}
              >
                {topic}
              </button>
            ))}
          </div>
        </div>

        {/* Difficulty Selector */}
        <div className="space-y-2">
          <label className="text-xs font-medium text-slate-700 block">Explanation Depth</label>
          <div className="grid grid-cols-3 gap-1 p-1 bg-slate-100 rounded-lg">
            {DIFFICULTIES.map((lvl) => (
              <button
                key={lvl}
                type="button"
                onClick={() => setDifficulty(lvl)}
                className={`py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer ${
                  difficulty === lvl ? "bg-white text-slate-900 shadow-sm" : "text-slate-600"
                }`}
              >
                {lvl}
              </button>
            ))}
          </div>
        </div>

        {/* Hint-First Toggle */}
        <div className="pt-2 border-t border-slate-100">
          <button
            type="button"
            role="switch"
            aria-checked={hintMode}
            onClick={() => setHintMode((h) => !h)}
            className="w-full flex items-center justify-between gap-3 p-3 rounded-xl border border-slate-200 hover:bg-slate-50 transition-colors cursor-pointer text-left"
          >
            <div className="space-y-0.5">
              <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-900">
                <Lightbulb className="w-3.5 h-3.5 text-amber-600" />
                <span>Hint-First Mode</span>
              </div>
              <p className="text-xs text-slate-500">
                Give guiding hints before revealing full solutions
              </p>
            </div>
            <span
              className={`w-10 h-5 rounded-full transition-colors relative shrink-0 ${
                hintMode ? "bg-indigo-600" : "bg-slate-300"
              }`}
            >
              <span
                className={`absolute top-0.5 left-0.5 w-4 h-4 rounded-full bg-white transition-transform ${
                  hintMode ? "translate-x-5" : "translate-x-0"
                }`}
              />
            </span>
          </button>
        </div>

        {/* Quick Topic Prompts */}
        <div className="space-y-2 pt-2 border-t border-slate-100">
          <p className="text-xs font-medium text-slate-700">Suggested Questions</p>
          <div className="space-y-2">
            {topicPrompts.map((prompt) => (
              <button
                key={prompt}
                type="button"
                onClick={() => void sendQuestion(prompt)}
                disabled={isLoading}
                className="w-full text-left text-xs text-slate-700 hover:text-indigo-700 p-2.5 rounded-lg border border-slate-200 hover:border-indigo-200 hover:bg-indigo-50/40 transition-colors cursor-pointer disabled:opacity-50"
              >
                {prompt}
              </button>
            ))}
          </div>
        </div>
      </aside>

      {/* Main Chat Panel */}
      <section className="lg:col-span-8 rounded-2xl border border-slate-200 bg-white flex flex-col h-[700px] overflow-hidden">
        <div className="px-5 py-3.5 border-b border-slate-200 flex items-center justify-between gap-4 bg-slate-50/60">
          <div className="min-w-0">
            <h3 className="text-sm font-semibold text-slate-900 truncate">
              {selectedTopic} · {difficulty} Level
            </h3>
            <p className="text-xs text-slate-500">
              {isDemoActive
                ? "Demo Tutor Mode (Offline educational fallback)"
                : "Live Gemini AI Tutor (gemini-4-hydrogen)"}
              {hintMode ? " · Hint-First Active" : ""}
            </p>
          </div>
          <button
            type="button"
            onClick={handleResetChat}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-600 border border-slate-200 bg-white rounded-lg hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>New Chat</span>
          </button>
        </div>

        {errorBanner && (
          <div className="px-5 py-2.5 bg-amber-50 border-b border-amber-200 flex items-center gap-2 text-xs text-amber-900">
            <AlertCircle className="w-4 h-4 text-amber-600 shrink-0" />
            <span>{errorBanner}</span>
          </div>
        )}

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-5 space-y-5">
          {messages.map((msg) => {
            const isUser = msg.role === "user";
            return (
              <div
                key={msg.id}
                className={`flex items-start gap-3 ${isUser ? "justify-end" : "justify-start"}`}
              >
                {!isUser && (
                  <div className="w-8 h-8 rounded-lg bg-indigo-50 border border-indigo-100 flex items-center justify-center shrink-0 mt-0.5">
                    <Bot className="w-4 h-4 text-indigo-600" />
                  </div>
                )}

                <div
                  className={`max-w-[85%] rounded-2xl px-4 py-3 ${
                    isUser
                      ? "bg-indigo-600 text-white text-sm leading-relaxed"
                      : "bg-slate-50 border border-slate-200 text-slate-800"
                  }`}
                >
                  {isUser ? (
                    <p className="whitespace-pre-wrap">{msg.content}</p>
                  ) : (
                    <div className="space-y-2">
                      <div className="text-[11px] font-medium text-slate-500">
                        {msg.mode === "live" ? "Live Gemini AI" : "Demo Tutor Mode"}
                      </div>
                      <FormattedMarkdown content={msg.content} />
                    </div>
                  )}
                </div>

                {isUser && (
                  <div className="w-8 h-8 rounded-lg bg-slate-100 border border-slate-200 flex items-center justify-center shrink-0 mt-0.5">
                    <User className="w-4 h-4 text-slate-600" />
                  </div>
                )}
              </div>
            );
          })}

          {isLoading && (
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 rounded-lg bg-indigo-50 border border-indigo-100 flex items-center justify-center shrink-0">
                <Bot className="w-4 h-4 text-indigo-600" />
              </div>
              <div className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 space-y-2 w-64">
                <div className="h-3 bg-slate-200 rounded w-3/4 animate-pulse" />
                <div className="h-3 bg-slate-200 rounded w-1/2 animate-pulse" />
              </div>
            </div>
          )}
          <div ref={chatEndRef} />
        </div>

        {/* Input Form */}
        <form onSubmit={handleSubmit} className="p-4 border-t border-slate-200 bg-white">
          <div className="flex items-end gap-2">
            <label htmlFor="tutor-question-input" className="sr-only">
              Ask a learning question
            </label>
            <textarea
              id="tutor-question-input"
              rows={2}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault();
                  void sendQuestion(input);
                }
              }}
              placeholder={`Ask about ${selectedTopic}, paste an error message, or request an exercise...`}
              className="flex-1 resize-none rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-600 focus:border-transparent"
            />
            <button
              type="submit"
              disabled={!input.trim() || isLoading}
              className="inline-flex items-center gap-2 px-4 py-3 rounded-xl bg-indigo-600 text-white text-sm font-semibold hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Send className="w-4 h-4" />
              <span>Ask</span>
            </button>
          </div>
        </form>
      </section>
    </div>
  );
}
