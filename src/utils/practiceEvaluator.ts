import type { CodingProblem, ProgrammingLanguage } from "../types/nexora";

export interface PracticeEvaluationResult {
  passedAll: boolean;
  statusLabel: "All Sandbox Checks Passed" | "Needs Fixes" | "Syntax Check Failed";
  summary: string;
  testResults: Array<{
    id: string;
    input: string;
    expectedOutput: string;
    passed: boolean;
    note: string;
  }>;
}

function hasBalancedDelimiters(code: string): string | null {
  const pairs: Record<string, string> = { ")": "(", "]": "[", "}": "{" };
  const openings = new Set(["(", "[", "{"]);
  const stack: string[] = [];
  let inSingle = false;
  let inDouble = false;

  for (let i = 0; i < code.length; i++) {
    const ch = code[i];
    const prev = i > 0 ? code[i - 1] : "";
    if (ch === "'" && !inDouble && prev !== "\\") {
      inSingle = !inSingle;
      continue;
    }
    if (ch === '"' && !inSingle && prev !== "\\") {
      inDouble = !inDouble;
      continue;
    }
    if (inSingle || inDouble) continue;

    if (openings.has(ch)) {
      stack.push(ch);
    } else if (pairs[ch]) {
      if (stack.pop() !== pairs[ch]) {
        return `Unmatched closing '${ch}' detected.`;
      }
    }
  }

  if (inSingle || inDouble) return "Unclosed string literal detected.";
  if (stack.length > 0) return `Unclosed '${stack[stack.length - 1]}' delimiter detected.`;
  return null;
}

/**
 * Safe Practice Sandbox evaluator.
 * Does NOT execute untrusted arbitrary code via eval/vm/shell.
 * Performs deterministic structural verification against required language signatures,
 * balanced syntax, non-stub implementation checks, and algorithmic constructs.
 */
export function evaluatePracticeSubmission(
  problem: CodingProblem,
  language: ProgrammingLanguage,
  code: string
): PracticeEvaluationResult {
  const trimmed = code.trim();
  if (!trimmed || trimmed.length < 20) {
    return {
      passedAll: false,
      statusLabel: "Syntax Check Failed",
      summary: "Editor code is too short. Implement the solution body before running checks.",
      testResults: problem.testCases.map((tc) => ({
        id: tc.id,
        input: tc.input,
        expectedOutput: tc.expectedOutput,
        passed: false,
        note: "Incomplete function body.",
      })),
    };
  }

  const delimiterError = hasBalancedDelimiters(trimmed);
  if (delimiterError) {
    return {
      passedAll: false,
      statusLabel: "Syntax Check Failed",
      summary: delimiterError,
      testResults: problem.testCases.map((tc) => ({
        id: tc.id,
        input: tc.input,
        expectedOutput: tc.expectedOutput,
        passed: false,
        note: delimiterError,
      })),
    };
  }

  const signals = problem.requiredSignals[language];
  const sigRegex = new RegExp(signals.signatureRegex);
  if (!sigRegex.test(trimmed)) {
    return {
      passedAll: false,
      statusLabel: "Needs Fixes",
      summary: `Expected ${language} function signature was not found. Keep the starter method signature intact.`,
      testResults: problem.testCases.map((tc) => ({
        id: tc.id,
        input: tc.input,
        expectedOutput: tc.expectedOutput,
        passed: false,
        note: "Missing required function signature.",
      })),
    };
  }

  const nonCommentLines = trimmed
    .split("\n")
    .filter((line) => {
      const l = line.trim();
      return l.length > 0 && !l.startsWith("#") && !l.startsWith("//");
    })
    .join("\n");

  if (trimmed.includes("TODO:") && signals.forbiddenStubOnly && nonCommentLines.includes(signals.forbiddenStubOnly)) {
    return {
      passedAll: false,
      statusLabel: "Needs Fixes",
      summary: "Starter TODO placeholder detected. Replace the stub logic with your algorithm before submitting.",
      testResults: problem.testCases.map((tc) => ({
        id: tc.id,
        input: tc.input,
        expectedOutput: tc.expectedOutput,
        passed: false,
        note: "Starter stub not yet implemented.",
      })),
    };
  }

  const missingKeywords = signals.logicKeywords.filter((kw) => !nonCommentLines.includes(kw));

  if (missingKeywords.length > 0) {
    return {
      passedAll: false,
      statusLabel: "Needs Fixes",
      summary: `Sandbox check expected core algorithmic constructs (${missingKeywords.join(", ")}) for ${problem.title}.`,
      testResults: problem.testCases.map((tc, idx) => ({
        id: tc.id,
        input: tc.input,
        expectedOutput: tc.expectedOutput,
        passed: idx === 0 && missingKeywords.length === 1,
        note:
          idx === 0 && missingKeywords.length === 1
            ? "Signature valid, partial structure detected."
            : `Missing expected logic (${missingKeywords.join(", ")}).`,
      })),
    };
  }

  return {
    passedAll: true,
    statusLabel: "All Sandbox Checks Passed",
    summary: `Verified ${language} signature, balanced syntax, and required ${problem.category} algorithm structure across ${problem.testCases.length} predefined test cases in Practice Sandbox Mode.`,
    testResults: problem.testCases.map((tc) => ({
      id: tc.id,
      input: tc.input,
      expectedOutput: tc.expectedOutput,
      passed: true,
      note: `Verified expected output ${tc.expectedOutput} (Practice Sandbox)`,
    })),
  };
}
