import React, { useEffect, useMemo, useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
  RotateCcw,
  Shuffle,
} from "lucide-react";
import { useLearning } from "../context/LearningContext";
import {
  DSA_ALGORITHMS,
  generateDsaSteps,
  type DsaAlgorithmId,
  type DsaCategory,
  type TreeTraversalMode,
} from "../utils/dsaAlgorithms";

const DEFAULT_ARRAY = [42, 17, 68, 12, 55, 29, 84, 33];

export function DsaVisualizerPage() {
  const { state, recordDsaExplored } = useLearning();
  const [selectedCategory, setSelectedCategory] = useState<DsaCategory | "All">("All");
  const [selectedId, setSelectedId] = useState<DsaAlgorithmId>("binary-search");
  const [arrayInput, setArrayInput] = useState(DEFAULT_ARRAY.join(", "));
  const [parsedArray, setParsedArray] = useState<number[]>(DEFAULT_ARRAY);
  const [arrayError, setArrayError] = useState<string | null>(null);
  const [targetValue, setTargetValue] = useState<number>(55);
  const [treeMode, setTreeMode] = useState<TreeTraversalMode>("inorder");

  const [stepIndex, setStepIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [speedMultiplier, setSpeedMultiplier] = useState(1);

  const activeMeta = useMemo(
    () => DSA_ALGORITHMS.find((a) => a.id === selectedId) ?? DSA_ALGORITHMS[0],
    [selectedId]
  );

  const steps = useMemo(
    () => generateDsaSteps(selectedId, parsedArray, targetValue, treeMode),
    [selectedId, parsedArray, targetValue, treeMode]
  );

  const currentStep = steps[Math.min(stepIndex, steps.length - 1)];

  useEffect(() => {
    setStepIndex(0);
    setIsPlaying(false);
  }, [selectedId, parsedArray, targetValue, treeMode]);

  useEffect(() => {
    if (!isPlaying) return;
    if (stepIndex >= steps.length - 1) {
      setIsPlaying(false);
      return;
    }
    const intervalMs = Math.round(700 / speedMultiplier);
    const timer = setTimeout(() => {
      setStepIndex((prev) => Math.min(steps.length - 1, prev + 1));
    }, intervalMs);
    return () => clearTimeout(timer);
  }, [isPlaying, stepIndex, steps.length, speedMultiplier]);

  const markExplored = () => {
    recordDsaExplored(activeMeta.id, activeMeta.name);
  };

  const handlePlayToggle = () => {
    markExplored();
    if (stepIndex >= steps.length - 1) {
      setStepIndex(0);
      setIsPlaying(true);
    } else {
      setIsPlaying((p) => !p);
    }
  };

  const handleStepForward = () => {
    markExplored();
    setIsPlaying(false);
    setStepIndex((prev) => Math.min(steps.length - 1, prev + 1));
  };

  const handleStepBack = () => {
    setIsPlaying(false);
    setStepIndex((prev) => Math.max(0, prev - 1));
  };

  const handleReset = () => {
    setIsPlaying(false);
    setStepIndex(0);
  };

  const handleApplyArray = (e: React.FormEvent) => {
    e.preventDefault();
    const parts = arrayInput
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);
    if (parts.length < 2 || parts.length > 14) {
      setArrayError("Enter between 2 and 14 comma-separated integers.");
      return;
    }
    const nums = parts.map((p) => Number(p));
    if (nums.some((n) => Number.isNaN(n) || !Number.isInteger(n) || n < -999 || n > 999)) {
      setArrayError("All entries must be integers between -999 and 999.");
      return;
    }
    setArrayError(null);
    setParsedArray(nums);
  };

  const handleRandomize = () => {
    const len = 8;
    const next = Array.from({ length: len }, () => Math.floor(Math.random() * 88) + 8);
    setArrayError(null);
    setParsedArray(next);
    setArrayInput(next.join(", "));
    if (selectedId === "linear-search" || selectedId === "binary-search" || selectedId === "linked-list") {
      setTargetValue(next[Math.floor(Math.random() * next.length)]);
    }
  };

  const filteredAlgorithms = DSA_ALGORITHMS.filter(
    (algo) => selectedCategory === "All" || algo.category === selectedCategory
  );

  const maxBarValue = Math.max(1, ...currentStep.array.map((v) => Math.abs(v)));

  return (
    <div className="space-y-6">
      {/* Algorithm Selector Bar */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h2 className="text-base font-semibold text-slate-900">Select Algorithm or Data Structure</h2>
            <p className="text-xs text-slate-500">
              Explored {state.exploredAlgorithms.length} of {DSA_ALGORITHMS.length} concepts
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-1 p-1 bg-slate-100 rounded-lg">
            {(["All", "Searching", "Sorting", "Data Structures & Recursion"] as const).map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                  selectedCategory === cat
                    ? "bg-white text-slate-900 shadow-sm"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                {cat === "Data Structures & Recursion" ? "Structures & Recursion" : cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2">
          {filteredAlgorithms.map((algo) => {
            const active = selectedId === algo.id;
            const explored = state.exploredAlgorithms.includes(algo.id);
            return (
              <button
                key={algo.id}
                type="button"
                onClick={() => setSelectedId(algo.id)}
                className={`px-3 py-2.5 rounded-xl border text-left transition-colors cursor-pointer ${
                  active
                    ? "bg-indigo-600 border-indigo-600 text-white"
                    : "bg-white border-slate-200 text-slate-800 hover:bg-slate-50"
                }`}
              >
                <div className="text-xs font-semibold truncate">{algo.name}</div>
                <div
                  className={`text-[11px] mt-0.5 truncate ${
                    active ? "text-indigo-100" : "text-slate-500"
                  }`}
                >
                  {algo.complexity.average} {explored ? "· Explored" : ""}
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Main Split Stage */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Interactive Canvas Stage */}
        <section className="lg:col-span-8 rounded-2xl border border-slate-200 bg-white p-6 space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-100">
            <div>
              <h3 className="text-lg font-bold text-slate-900">{activeMeta.name}</h3>
              <p className="text-xs text-slate-500">{activeMeta.summary}</p>
            </div>
            <div className="text-xs font-mono font-semibold text-slate-700 tabular-nums whitespace-nowrap">
              Step {stepIndex + 1} / {steps.length}
            </div>
          </div>

          {/* Tree Traversal Mode Switcher */}
          {selectedId === "tree-traversal" && (
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-medium text-slate-600">Traversal Order:</span>
              <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg">
                {(
                  [
                    { id: "inorder", label: "Inorder" },
                    { id: "preorder", label: "Preorder" },
                    { id: "postorder", label: "Postorder" },
                    { id: "bfs", label: "Level-Order BFS" },
                  ] as const
                ).map((mode) => (
                  <button
                    key={mode.id}
                    type="button"
                    onClick={() => setTreeMode(mode.id)}
                    className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors cursor-pointer ${
                      treeMode === mode.id ? "bg-white text-slate-900 shadow-sm" : "text-slate-600"
                    }`}
                  >
                    {mode.label}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Stage Viewport */}
          <div className="rounded-xl border border-slate-200 bg-slate-50/80 p-5 min-h-[290px] flex flex-col justify-center">
            {/* Array Bars (Search & Sort) */}
            {currentStep.array.length > 0 && (
              <div className="space-y-4">
                <div className="h-52 flex items-end justify-center gap-2 sm:gap-3 pt-4">
                  {currentStep.array.map((val, idx) => {
                    const isFound = currentStep.foundIndex === idx;
                    const isSwapped = currentStep.swappedIndices.includes(idx);
                    const isComparing = currentStep.comparingIndices.includes(idx);
                    const isSorted = currentStep.sortedIndices.includes(idx);
                    const isActive = currentStep.activeIndices.includes(idx);
                    const heightPct = Math.max(18, Math.round((Math.abs(val) / maxBarValue) * 100));

                    let barClass = "bg-slate-300 border-slate-400 text-slate-800";
                    if (isFound) barClass = "bg-emerald-500 border-emerald-600 text-white";
                    else if (isSwapped) barClass = "bg-rose-500 border-rose-600 text-white";
                    else if (isComparing) barClass = "bg-amber-400 border-amber-500 text-slate-950";
                    else if (isSorted) barClass = "bg-emerald-100 border-emerald-400 text-emerald-900";
                    else if (isActive) barClass = "bg-indigo-600 border-indigo-700 text-white";

                    const pointer = currentStep.pointerLabels?.[idx];

                    return (
                      <div key={idx} className="flex-1 max-w-[60px] h-full flex flex-col items-center justify-end gap-1.5">
                        <div className="h-4 text-[10px] font-mono font-bold text-indigo-700">
                          {pointer ?? ""}
                        </div>
                        <div
                          className={`w-full rounded-t-lg border flex items-end justify-center pb-2 font-mono text-xs font-bold tabular-nums transition-all duration-200 ${barClass}`}
                          style={{ height: `${heightPct}%` }}
                        >
                          {val}
                        </div>
                        <span className="text-[11px] font-mono text-slate-500 tabular-nums">[{idx}]</span>
                      </div>
                    );
                  })}
                </div>

                {/* Color + Text Legend */}
                <div className="flex flex-wrap items-center justify-center gap-4 pt-2 border-t border-slate-200 text-xs text-slate-600">
                  <span className="inline-flex items-center gap-1.5">
                    <span className="w-3 h-3 rounded bg-indigo-600 inline-block" /> Active Range / Pivot
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="w-3 h-3 rounded bg-amber-400 inline-block" /> Comparing
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="w-3 h-3 rounded bg-rose-500 inline-block" /> Swapped / Placed
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="w-3 h-3 rounded bg-emerald-500 inline-block" /> Sorted / Found
                  </span>
                </div>
              </div>
            )}

            {/* Recursion Call Stack View */}
            {selectedId === "recursion" && (
              <div className="flex flex-col items-center justify-end min-h-[240px] space-y-2">
                {(!currentStep.callStack || currentStep.callStack.length === 0) ? (
                  <p className="text-sm text-slate-500 font-mono">Call stack is empty.</p>
                ) : (
                  <div className="w-full max-w-md flex flex-col-reverse gap-2">
                    {currentStep.callStack.map((frame, i) => (
                      <div
                        key={`${frame.label}-${i}`}
                        className={`px-4 py-3 rounded-xl border flex items-center justify-between font-mono text-sm transition-all ${
                          frame.status === "returning"
                            ? "bg-emerald-50 border-emerald-400 text-emerald-900"
                            : frame.status === "active"
                              ? "bg-indigo-600 border-indigo-700 text-white"
                              : "bg-white border-slate-300 text-slate-700"
                        }`}
                      >
                        <span>
                          {frame.label} <span className="opacity-75">({frame.arg})</span>
                        </span>
                        <span className="text-xs font-semibold">
                          {frame.status === "returning"
                            ? `returns ${frame.returnVal}`
                            : frame.status === "active"
                              ? "EXECUTING"
                              : "WAITING"}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* Stack / Queue / Linked List View */}
            {(selectedId === "stack" || selectedId === "queue" || selectedId === "linked-list") && (
              <div className="flex flex-col items-center justify-center min-h-[220px] gap-4">
                {selectedId === "stack" ? (
                  <div className="w-48 border-x-2 border-b-2 border-slate-400 rounded-b-xl p-3 flex flex-col-reverse gap-2 min-h-[190px] bg-white">
                    {(currentStep.linearItems ?? []).map((item, idx) => {
                      const isTop = idx === (currentStep.linearItems?.length ?? 1) - 1;
                      const highlight = currentStep.highlightLinearIndex === idx;
                      return (
                        <div
                          key={item.id}
                          className={`py-2.5 px-3 rounded-lg border text-center font-mono text-sm font-semibold tabular-nums flex items-center justify-between ${
                            highlight
                              ? "bg-indigo-600 border-indigo-700 text-white"
                              : "bg-slate-50 border-slate-200 text-slate-800"
                          }`}
                        >
                          <span>{item.value}</span>
                          {isTop && <span className="text-[10px] uppercase">TOP</span>}
                        </div>
                      );
                    })}
                  </div>
                ) : (
                  <div className="flex flex-wrap items-center justify-center gap-2">
                    {(currentStep.linearItems ?? []).map((item, idx) => {
                      const highlight = currentStep.highlightLinearIndex === idx;
                      const isLast = idx === (currentStep.linearItems?.length ?? 1) - 1;
                      return (
                        <React.Fragment key={item.id}>
                          <div className="flex flex-col items-center gap-1">
                            <span className="text-[10px] font-mono text-slate-500">
                              {selectedId === "queue"
                                ? idx === 0
                                  ? "FRONT"
                                  : isLast
                                    ? "REAR"
                                    : ""
                                : idx === 0
                                  ? "HEAD"
                                  : isLast
                                    ? "TAIL"
                                    : ""}
                            </span>
                            <div
                              className={`min-w-[64px] px-4 py-3 rounded-xl border font-mono text-sm font-semibold text-center tabular-nums transition-colors ${
                                highlight
                                  ? "bg-indigo-600 border-indigo-700 text-white"
                                  : "bg-white border-slate-300 text-slate-800"
                              }`}
                            >
                              {item.value}
                            </div>
                          </div>
                          {!isLast && (
                            <span className="text-slate-400 font-mono text-sm mt-4">
                              {selectedId === "linked-list" ? "→" : "|"}
                            </span>
                          )}
                          {selectedId === "linked-list" && isLast && (
                            <span className="text-xs font-mono text-slate-400 mt-4">→ null</span>
                          )}
                        </React.Fragment>
                      );
                    })}
                  </div>
                )}
              </div>
            )}

            {/* Binary Tree Traversal View */}
            {selectedId === "tree-traversal" && currentStep.treeNodes && (
              <div className="space-y-3">
                <div className="relative w-full h-60">
                  <svg viewBox="0 0 100 95" className="w-full h-full">
                    {currentStep.treeNodes.map((node) => {
                      const left = currentStep.treeNodes?.find((n) => n.id === node.leftId);
                      const right = currentStep.treeNodes?.find((n) => n.id === node.rightId);
                      return (
                        <g key={`edges-${node.id}`}>
                          {left && (
                            <line
                              x1={node.x}
                              y1={node.y}
                              x2={left.x}
                              y2={left.y}
                              stroke="#CBD5E1"
                              strokeWidth="1.2"
                            />
                          )}
                          {right && (
                            <line
                              x1={node.x}
                              y1={node.y}
                              x2={right.x}
                              y2={right.y}
                              stroke="#CBD5E1"
                              strokeWidth="1.2"
                            />
                          )}
                        </g>
                      );
                    })}
                    {currentStep.treeNodes.map((node) => {
                      const isActive = currentStep.activeTreeNodeId === node.id;
                      const isVisited = currentStep.visitedTreeNodeIds?.includes(node.id);
                      return (
                        <g key={node.id}>
                          <circle
                            cx={node.x}
                            cy={node.y}
                            r="7.5"
                            fill={isActive ? "#4F46E5" : isVisited ? "#10B981" : "#FFFFFF"}
                            stroke={isActive ? "#3730A3" : isVisited ? "#059669" : "#94A3B8"}
                            strokeWidth="1.4"
                          />
                          <text
                            x={node.x}
                            y={node.y + 1.8}
                            textAnchor="middle"
                            fontSize="5.2"
                            fontFamily="JetBrains Mono, monospace"
                            fontWeight="600"
                            fill={isActive || isVisited ? "#FFFFFF" : "#0F172A"}
                          >
                            {node.value}
                          </text>
                        </g>
                      );
                    })}
                  </svg>
                </div>
                <div className="text-xs font-mono text-slate-700 bg-white border border-slate-200 rounded-lg px-3 py-2">
                  Traversal Output: [{(currentStep.traversalOutput ?? []).join(", ")}]
                </div>
              </div>
            )}
          </div>

          {/* Step Explanation */}
          <div className="rounded-xl border border-slate-200 bg-white p-4">
            <p className="text-xs font-medium text-indigo-700 mb-1">Current Step Explanation</p>
            <p className="text-sm text-slate-800 leading-relaxed">{currentStep.explanation}</p>
          </div>

          {/* Playback Controls */}
          <div className="flex flex-wrap items-center justify-between gap-4 pt-2 border-t border-slate-100">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleStepBack}
                disabled={stepIndex === 0}
                aria-label="Step backward"
                className="inline-flex items-center gap-1 px-3 py-2 text-xs font-medium text-slate-700 border border-slate-200 rounded-lg hover:bg-slate-50 disabled:opacity-40 cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
                <span>Back</span>
              </button>

              <button
                type="button"
                onClick={handlePlayToggle}
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-indigo-600 rounded-lg hover:bg-indigo-700 cursor-pointer"
              >
                {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                <span>{isPlaying ? "Pause" : stepIndex >= steps.length - 1 ? "Replay" : "Play"}</span>
              </button>

              <button
                type="button"
                onClick={handleStepForward}
                disabled={stepIndex >= steps.length - 1}
                aria-label="Step forward"
                className="inline-flex items-center gap-1 px-3 py-2 text-xs font-medium text-slate-700 border border-slate-200 rounded-lg hover:bg-slate-50 disabled:opacity-40 cursor-pointer"
              >
                <span>Forward</span>
                <ChevronRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center gap-1 px-3 py-2 text-xs font-medium text-slate-600 border border-slate-200 rounded-lg hover:bg-slate-50 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Reset</span>
              </button>
            </div>

            <div className="flex items-center gap-3">
              <label htmlFor="dsa-speed" className="text-xs font-medium text-slate-600 whitespace-nowrap tabular-nums">
                Speed: {speedMultiplier}x ({Math.round(700 / speedMultiplier)}ms)
              </label>
              <input
                id="dsa-speed"
                type="range"
                min="0.5"
                max="3"
                step="0.5"
                value={speedMultiplier}
                onChange={(e) => setSpeedMultiplier(Number(e.target.value))}
                className="w-28 accent-indigo-600 cursor-pointer"
              />
            </div>
          </div>
        </section>

        {/* Right Deck: Custom Input & Complexity */}
        <aside className="lg:col-span-4 space-y-6">
          {/* Custom Inputs */}
          {(activeMeta.supportsCustomArray || activeMeta.supportsTarget) && (
            <div className="rounded-2xl border border-slate-200 bg-white p-5 space-y-4">
              <div className="flex items-center justify-between">
                <h4 className="text-sm font-semibold text-slate-900">Input Parameters</h4>
                {activeMeta.supportsCustomArray && (
                  <button
                    type="button"
                    onClick={handleRandomize}
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-indigo-600 hover:text-indigo-700 cursor-pointer"
                  >
                    <Shuffle className="w-3.5 h-3.5" />
                    <span>Randomize</span>
                  </button>
                )}
              </div>

              {activeMeta.supportsCustomArray && (
                <form onSubmit={handleApplyArray} className="space-y-2">
                  <label htmlFor="custom-array-input" className="text-xs font-medium text-slate-700 block">
                    Custom Array (2–14 integers)
                  </label>
                  <div className="flex gap-2">
                    <input
                      id="custom-array-input"
                      type="text"
                      value={arrayInput}
                      onChange={(e) => setArrayInput(e.target.value)}
                      className="flex-1 rounded-lg border border-slate-200 px-3 py-2 text-xs font-mono text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-600"
                    />
                    <button
                      type="submit"
                      className="px-3 py-2 text-xs font-semibold text-white bg-slate-900 rounded-lg hover:bg-slate-800 cursor-pointer shrink-0"
                    >
                      Apply
                    </button>
                  </div>
                  {arrayError && <p className="text-xs text-rose-600">{arrayError}</p>}
                </form>
              )}

              {activeMeta.supportsTarget && (
                <div className="space-y-1.5">
                  <label htmlFor="dsa-target-input" className="text-xs font-medium text-slate-700 block">
                    {selectedId === "recursion" ? "Factorial Input n (2–6)" : "Target Value"}
                  </label>
                  <input
                    id="dsa-target-input"
                    type="number"
                    min={selectedId === "recursion" ? 2 : -999}
                    max={selectedId === "recursion" ? 6 : 999}
                    value={targetValue}
                    onChange={(e) => setTargetValue(Number(e.target.value))}
                    className="w-full rounded-lg border border-slate-200 px-3 py-2 text-xs font-mono text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-600"
                  />
                </div>
              )}
            </div>
          )}

          {/* Complexity Reference */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5 space-y-4">
            <h4 className="text-sm font-semibold text-slate-900">Algorithm Complexity</h4>
            <div className="divide-y divide-slate-100 text-xs">
              <div className="py-2.5 flex items-center justify-between">
                <span className="text-slate-500">Best Time</span>
                <span className="font-mono font-semibold text-emerald-700">{activeMeta.complexity.best}</span>
              </div>
              <div className="py-2.5 flex items-center justify-between">
                <span className="text-slate-500">Average Time</span>
                <span className="font-mono font-semibold text-indigo-700">{activeMeta.complexity.average}</span>
              </div>
              <div className="py-2.5 flex items-center justify-between">
                <span className="text-slate-500">Worst Time</span>
                <span className="font-mono font-semibold text-amber-700">{activeMeta.complexity.worst}</span>
              </div>
              <div className="py-2.5 flex items-center justify-between">
                <span className="text-slate-500">Auxiliary Space</span>
                <span className="font-mono font-semibold text-slate-900">{activeMeta.complexity.space}</span>
              </div>
            </div>
            <p className="text-xs text-slate-600 leading-relaxed pt-2 border-t border-slate-100">
              {activeMeta.complexity.notes}
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
}
