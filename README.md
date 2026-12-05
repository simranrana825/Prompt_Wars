# NEXORA AI — Learn Beyond Limits

**NEXORA AI** is a full-stack AI-powered personalized learning, interactive Data Structures & Algorithms (DSA) visualization, and coding practice platform built with React, TypeScript, Tailwind CSS, Express, and the `@google/genai` SDK.

---

## Key Modules

1. **Landing Page** — Product overview, interactive live preview (DSA step preview, AI Tutor preview, Roadmap preview), workflow steps, and direct workspace entry.
2. **Student Dashboard** — Learning streak, study time, completed lessons, XP progress, daily goal tracker, recommended next lesson, weekly progress chart, and recent activities.
3. **AI Personal Tutor** — Multi-turn chat tutor powered server-side by Gemini (`gemini-4-hydrogen`) with topic selection (`Java`, `Python`, `Data Structures`, `Algorithms`, `Mathematics`, `Computer Science`), difficulty adaptation (`Beginner`, `Intermediate`, `Advanced`), and **Hint-First Mode**. Automatically provides a clearly labelled **Demo Tutor Mode** when `GEMINI_API_KEY` is unavailable.
4. **Interactive DSA Visualizer** — Real step-by-step execution traces with Play, Pause, Step Forward, Step Backward, Reset, speed control, custom arrays, and Best/Average/Worst Time & Space complexities for:
   - Searching: Linear Search, Binary Search
   - Sorting: Bubble Sort, Selection Sort, Insertion Sort, Merge Sort, Quick Sort
   - Concepts: Recursion (Call Stack), Stack (LIFO), Queue (FIFO), Singly Linked List, Binary Tree Traversal (Inorder, Preorder, Postorder, Level-Order BFS)
5. **Coding Practice Arena** — Searchable & filterable Java/Python problems (`Easy`, `Medium`, `Hard`) with sample I/O, constraints, progressive hints, solution explanations, Practice Sandbox evaluation, and optional live AI Code Review.
6. **Personalized Learning Paths** — 5 complete roadmaps (`Data Structures and Algorithms`, `Python Programming`, `Java Programming`, `Web Development`, `Computer Science Fundamentals`) with modules, lessons, prerequisites, and persistent completion tracking.
7. **AI Quiz & Assessment Engine** — Timed or untimed quizzes from either Live Gemini AI generation or the built-in Curated Question Bank, with score calculation, explanations, weak-subtopic detection, and revision links.
8. **Performance Analytics** — Recharts visualizations for weekly study activity, quiz score history, roadmap completion breakdown, strength/improvement areas, and recommendations.
9. **Study Planner & Gamification** — Persistent study task scheduler, daily goal targets, XP system, learning streaks, and milestone-driven achievement badges.

---

## Live Features vs. Demo / Sandbox Modes

NEXORA AI transparently distinguishes live backend AI calls from offline fallbacks:

- **Live Gemini AI Features** (when `GEMINI_API_KEY` is configured on the server):
  - Multi-turn AI Personal Tutor (`/api/tutor`)
  - Dynamic AI Quiz Question Generation (`/api/quiz/generate`)
  - AI Code Review in Coding Practice Arena (`/api/practice/review`)
- **Offline / Sandbox Modes** (work immediately without external credentials):
  - **Demo Tutor Mode**: Deterministic educational explanations clearly labelled `"Demo Tutor Mode"`.
  - **Curated Question Bank**: Multi-topic MCQ bank powering quizzes when Gemini is not configured or when selected manually.
  - **Practice Sandbox Mode**: Safe structural/signature/construct verification across predefined test cases without executing untrusted arbitrary code via `eval` or shell processes.
  - **Local Persistence**: All progress, lessons, quiz history, study tasks, and profile preferences persist in `localStorage` (`nexora_ai_student_state_v1`), with controls in **Profile & Badges** to restore demo data or start fresh.

---

## Local Setup

1. Install dependencies:
   ```bash
   npm install
   ```
2. Configure environment variables (optional for live Gemini AI; leave empty to use Demo Mode):
   ```bash
   cp .env.example .env
   ```
   Edit `.env` and set `GEMINI_API_KEY` if you want live Gemini responses.
3. Run the development server (port 3000):
   ```bash
   npm run dev
   ```
4. Build for production and start:
   ```bash
   npm run build
   npm start
   ```
