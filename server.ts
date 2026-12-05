import "dotenv/config";
import express from "express";
import type { Request, Response } from "express";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { GoogleGenAI, Type } from "@google/genai";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const isProduction = process.env.NODE_ENV === "production";

function getConfiguredApiKey(): string | null {
  const key = process.env.GEMINI_API_KEY?.trim();
  if (!key || key === "MY_GEMINI_API_KEY" || key === "your_gemini_api_key_here") {
    return null;
  }
  return key;
}

function createGeminiClient(apiKey: string): GoogleGenAI {
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        "User-Agent": "aistudio-build",
      },
    },
  });
}

function formatGeminiError(err: unknown): { status: number; code: string; message: string } {
  const rawMessage = err instanceof Error ? err.message : String(err);
  if (rawMessage.includes("403") || rawMessage.includes("PERMISSION_DENIED")) {
    return {
      status: 403,
      code: "PERMISSION_DENIED",
      message: "Gemini API permission denied. Please verify your GEMINI_API_KEY in Settings > Secrets.",
    };
  }
  if (rawMessage.includes("API_KEY_INVALID") || rawMessage.includes("400")) {
    return {
      status: 400,
      code: "API_KEY_INVALID",
      message: "Gemini API rejected the request or key. Please verify GEMINI_API_KEY in Settings > Secrets.",
    };
  }
  if (rawMessage.includes("429") || rawMessage.includes("RESOURCE_EXHAUSTED")) {
    return {
      status: 429,
      code: "RESOURCE_EXHAUSTED",
      message: "Gemini API rate limit reached. Wait a moment and try again, or switch to Demo Mode.",
    };
  }
  return {
    status: 502,
    code: "UPSTREAM_ERROR",
    message: "Unable to reach the Gemini service right now. You can retry or switch to Demo Mode.",
  };
}

interface ChatTurnInput {
  role: "user" | "assistant";
  content: string;
}

async function startServer(): Promise<void> {
  const app = express();
  app.use(express.json({ limit: "256kb" }));

  app.get("/api/health", (_req: Request, res: Response) => {
    const apiKey = getConfiguredApiKey();
    res.json({
      ok: true,
      aiConfigured: Boolean(apiKey),
      model: "gemini-4-hydrogen",
    });
  });

  app.post("/api/tutor", async (req: Request, res: Response) => {
    const body = req.body as {
      message?: unknown;
      history?: unknown;
      difficulty?: unknown;
      topic?: unknown;
      hintMode?: unknown;
    };

    const message = typeof body.message === "string" ? body.message.trim() : "";
    if (!message || message.length > 4000) {
      res.status(400).json({
        error: "INVALID_INPUT",
        message: "Please enter a question between 1 and 4000 characters.",
      });
      return;
    }

    const difficulty =
      body.difficulty === "Beginner" || body.difficulty === "Intermediate" || body.difficulty === "Advanced"
        ? body.difficulty
        : "Beginner";

    const topic = typeof body.topic === "string" && body.topic.trim().length > 0
      ? body.topic.trim().slice(0, 80)
      : "Computer Science";

    const hintMode = Boolean(body.hintMode);

    const apiKey = getConfiguredApiKey();
    if (!apiKey) {
      res.status(503).json({
        error: "GEMINI_NOT_CONFIGURED",
        aiConfigured: false,
        message: "Live Gemini AI is unavailable because GEMINI_API_KEY is not configured. Use Demo Tutor mode to continue learning.",
      });
      return;
    }

    const safeHistory: ChatTurnInput[] = Array.isArray(body.history)
      ? body.history
          .slice(-10)
          .filter(
            (item): item is ChatTurnInput =>
              Boolean(item) &&
              typeof item === "object" &&
              ((item as ChatTurnInput).role === "user" || (item as ChatTurnInput).role === "assistant") &&
              typeof (item as ChatTurnInput).content === "string"
          )
          .map((item) => ({
            role: item.role,
            content: item.content.slice(0, 3000),
          }))
      : [];

    const systemInstruction = [
      "You are NEXORA AI Personal Tutor, a warm, crystal-clear computer science and STEM educator.",
      `Current focus topic: ${topic}.`,
      `Student difficulty level: ${difficulty}.`,
      difficulty === "Beginner"
        ? "Use plain, intuitive everyday analogies first, avoid unexplained jargon, and break concepts into short numbered steps with small runnable code snippets."
        : difficulty === "Intermediate"
          ? "Balance clear intuition with algorithmic rigor, time/space complexity, and clean Java or Python code examples."
          : "Provide deep technical precision, edge cases, complexity proofs, trade-offs, and idiomatic implementation details.",
      hintMode
        ? "HINT-FIRST MODE IS ON: Do NOT reveal the complete final solution immediately. Provide 1-2 thoughtful guiding hints, ask a checking question, and invite the student to try before asking for the full solution."
        : "Provide a complete, structured explanation with a practical example and a short follow-up practice prompt if helpful.",
      "Keep responses concise, readable, and formatted with clear markdown headings, bullet lists, and fenced code blocks.",
    ].join(" ");

    const contents = [
      ...safeHistory.map((turn) => ({
        role: turn.role === "assistant" ? "model" : "user",
        parts: [{ text: turn.content }],
      })),
      {
        role: "user",
        parts: [{ text: message }],
      },
    ];

    try {
      const ai = createGeminiClient(apiKey);
      const response = await ai.models.generateContent({
        model: "gemini-4-hydrogen",
        contents,
        config: {
          systemInstruction,
        },
      });

      const replyText = response.text?.trim();
      if (!replyText) {
        res.status(502).json({
          error: "EMPTY_RESPONSE",
          message: "Gemini returned an empty response. Please rephrase your question.",
        });
        return;
      }

      res.json({
        reply: replyText,
        mode: "live",
        model: "gemini-4-hydrogen",
      });
    } catch (err) {
      const formatted = formatGeminiError(err);
      res.status(formatted.status).json({
        error: formatted.code,
        message: formatted.message,
      });
    }
  });

  app.post("/api/quiz/generate", async (req: Request, res: Response) => {
    const body = req.body as {
      topic?: unknown;
      difficulty?: unknown;
      count?: unknown;
    };

    const topic = typeof body.topic === "string" && body.topic.trim().length > 0
      ? body.topic.trim().slice(0, 80)
      : "Data Structures and Algorithms";

    const difficulty =
      body.difficulty === "Easy" || body.difficulty === "Medium" || body.difficulty === "Hard"
        ? body.difficulty
        : "Medium";

    const rawCount = typeof body.count === "number" ? body.count : 5;
    const count = Math.min(10, Math.max(3, Math.round(rawCount)));

    const apiKey = getConfiguredApiKey();
    if (!apiKey) {
      res.status(503).json({
        error: "GEMINI_NOT_CONFIGURED",
        aiConfigured: false,
        message: "Live AI quiz generation requires GEMINI_API_KEY. Use the Curated Question Bank instead.",
      });
      return;
    }

    try {
      const ai = createGeminiClient(apiKey);
      const response = await ai.models.generateContent({
        model: "gemini-4-hydrogen",
        contents: `Generate ${count} original, accurate multiple-choice technical questions on "${topic}" at "${difficulty}" difficulty for university computer science students. Each question must have exactly 4 distinct options, a valid 0-based correctIndex (0-3), a concise subtopic label, and a clear explanation of why the correct answer is right.`,
        config: {
          systemInstruction:
            "You are an expert computer science professor writing rigorous, unambiguous multiple-choice assessment questions.",
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                question: { type: Type.STRING },
                options: {
                  type: Type.ARRAY,
                  items: { type: Type.STRING },
                },
                correctIndex: { type: Type.INTEGER },
                explanation: { type: Type.STRING },
                subtopic: { type: Type.STRING },
              },
              required: ["question", "options", "correctIndex", "explanation", "subtopic"],
            },
          },
        },
      });

      const parsed = JSON.parse((response.text ?? "[]").trim()) as Array<{
        question: string;
        options: string[];
        correctIndex: number;
        explanation: string;
        subtopic: string;
      }>;

      const sanitized = parsed
        .filter(
          (q) =>
            typeof q.question === "string" &&
            Array.isArray(q.options) &&
            q.options.length === 4 &&
            typeof q.correctIndex === "number" &&
            q.correctIndex >= 0 &&
            q.correctIndex <= 3 &&
            typeof q.explanation === "string"
        )
        .slice(0, count)
        .map((q, idx) => ({
          id: `ai-q-${Date.now()}-${idx}`,
          topic,
          subtopic: q.subtopic || topic,
          difficulty,
          question: q.question,
          options: q.options,
          correctIndex: q.correctIndex,
          explanation: q.explanation,
        }));

      if (sanitized.length === 0) {
        res.status(502).json({
          error: "INVALID_AI_QUIZ",
          message: "Could not parse valid quiz questions from Gemini. Try again or use the Curated Question Bank.",
        });
        return;
      }

      res.json({
        mode: "live",
        model: "gemini-4-hydrogen",
        questions: sanitized,
      });
    } catch (err) {
      const formatted = formatGeminiError(err);
      res.status(formatted.status).json({
        error: formatted.code,
        message: formatted.message,
      });
    }
  });

  app.post("/api/practice/review", async (req: Request, res: Response) => {
    const body = req.body as {
      problemTitle?: unknown;
      problemDescription?: unknown;
      language?: unknown;
      code?: unknown;
    };

    const problemTitle = typeof body.problemTitle === "string" ? body.problemTitle.trim().slice(0, 120) : "";
    const problemDescription = typeof body.problemDescription === "string" ? body.problemDescription.trim().slice(0, 1500) : "";
    const language = body.language === "Java" || body.language === "Python" ? body.language : "Python";
    const code = typeof body.code === "string" ? body.code.trim().slice(0, 6000) : "";

    if (!problemTitle || !code) {
      res.status(400).json({
        error: "INVALID_INPUT",
        message: "Problem title and code are required for AI review.",
      });
      return;
    }

    const apiKey = getConfiguredApiKey();
    if (!apiKey) {
      res.status(503).json({
        error: "GEMINI_NOT_CONFIGURED",
        aiConfigured: false,
        message: "AI code review requires GEMINI_API_KEY. Practice Sandbox test checks remain available locally.",
      });
      return;
    }

    try {
      const ai = createGeminiClient(apiKey);
      const response = await ai.models.generateContent({
        model: "gemini-4-hydrogen",
        contents: `Problem: ${problemTitle}\nDescription: ${problemDescription}\nLanguage: ${language}\n\nStudent Code:\n\`\`\`${language.toLowerCase()}\n${code}\n\`\`\`\n\nProvide a concise educational code review covering: (1) correctness & edge cases, (2) time & space complexity, and (3) one actionable improvement tip.`,
        config: {
          systemInstruction:
            "You are a supportive coding interview coach. Never fabricate execution output; analyze the code statically and concisely.",
        },
      });

      res.json({
        mode: "live",
        review: response.text?.trim() || "Review completed.",
      });
    } catch (err) {
      const formatted = formatGeminiError(err);
      res.status(formatted.status).json({
        error: formatted.code,
        message: formatted.message,
      });
    }
  });

  if (!isProduction) {
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, "dist");
    app.use(express.static(distDir));
    app.get("/{*splat}", (_req: Request, res: Response) => {
      res.sendFile(path.join(distDir, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`NEXORA AI server listening on http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error("Failed to start NEXORA AI server:", err);
  process.exit(1);
});
