import type { SkillLevel } from "../types/nexora";

export function generateDemoTutorReply(params: {
  question: string;
  topic: string;
  difficulty: SkillLevel;
  hintMode: boolean;
}): string {
  const q = params.question.toLowerCase();
  const { topic, difficulty, hintMode } = params;

  if (hintMode) {
    return [
      `### Guided Hint (${topic} · ${difficulty} · Demo Tutor Mode)`,
      "",
      `Before showing the full answer for **"${params.question.slice(0, 90)}"**, work through these two checkpoints:`,
      "",
      `1. **Identify the invariant**: What property must stay true on every iteration or recursive call?`,
      `2. **Start with a tiny input**: Trace your idea on 2–3 elements by hand (e.g., \`[2, 7, 11]\`) and check what happens at boundaries (empty input or single element).`,
      "",
      `Reply with your thought or turn off **Hint-First Mode** to see the full step-by-step walkthrough.`,
    ].join("\n");
  }

  if (q.includes("binary search")) {
    return [
      `### Binary Search Explained (${difficulty} · Demo Tutor Mode)`,
      "",
      `Think of looking up a word in a sorted dictionary: instead of reading page 1, page 2, page 3, you open right to the middle and discard half the book each step.`,
      "",
      `1. **Precondition**: The array must be sorted.`,
      `2. **Midpoint**: Compute \`mid = left + (right - left) // 2\`.`,
      `3. **Narrow bounds**: If \`nums[mid] < target\`, search \`[mid + 1, right]\`; if larger, search \`[left, mid - 1]\`.`,
      "",
      "```python",
      "def binary_search(nums, target):",
      "    left, right = 0, len(nums) - 1",
      "    while left <= right:",
      "        mid = left + (right - left) // 2",
      "        if nums[mid] == target:",
      "            return mid",
      "        if nums[mid] < target:",
      "            left = mid + 1",
      "        else:",
      "            right = mid - 1",
      "    return -1",
      "```",
      "",
      `**Complexity**: \`O(log n)\` time, \`O(1)\` space.`,
    ].join("\n");
  }

  if (q.includes("nullpointer") || q.includes("exception") || q.includes("error")) {
    return [
      `### Understanding & Fixing Runtime Errors (${topic} · Demo Tutor Mode)`,
      "",
      `A \`NullPointerException\` (Java) or \`AttributeError: 'NoneType'\` (Python) happens when your code tries to access a method or field on a reference that currently holds \`null\` / \`None\`.`,
      "",
      `**3-Step Debugging Checklist**:`,
      `1. Check the exact line number in the stack trace and identify which variable is to the left of the \`.\` operator.`,
      `2. Verify base cases in loops/trees (e.g., \`while (curr != null)\` before reading \`curr.next\`).`,
      `3. Initialize collections and helper objects before calling \`.add()\` or \`.put()\`.`,
      "",
      "```java",
      "if (node != null && node.val > 0) {",
      "    // Safe to read node.val here",
      "}",
      "```",
    ].join("\n");
  }

  if (q.includes("stack") || q.includes("queue")) {
    return [
      `### Stack vs Queue Intuition (${difficulty} · Demo Tutor Mode)`,
      "",
      `- **Stack (LIFO — Last-In, First-Out)**: Like a stack of plates. You \`push()\` onto the top and \`pop()\` from the top. Great for undo history, bracket matching, and recursive call frames.`,
      `- **Queue (FIFO — First-In, First-Out)**: Like a ticket counter line. You \`enqueue()\` at the back and \`dequeue()\` from the front. Essential for Breadth-First Search (BFS) and task scheduling.`,
      "",
      `**Try next**: Open the **DSA Visualizer** tab and run both **Stack (LIFO)** and **Queue (FIFO)** step-by-step.`,
    ].join("\n");
  }

  if (q.includes("recursion")) {
    return [
      `### Mastering Recursion (${difficulty} · Demo Tutor Mode)`,
      "",
      `Every valid recursive function needs exactly two parts:`,
      `1. **Base Case**: The smallest input where you return directly without calling yourself (prevents infinite recursion / stack overflow).`,
      `2. **Recursive Case**: Reduces the problem toward the base case on each call.`,
      "",
      "```python",
      "def sum_up_to(n: int) -> int:",
      "    if n <= 0:          # Base case",
      "        return 0",
      "    return n + sum_up_to(n - 1)  # Smaller subproblem",
      "```",
      "",
      `Practice exercise: Modify \`sum_up_to\` to compute \`factorial(n)\` where the base case returns \`1\` for \`n <= 1\`.`,
    ].join("\n");
  }

  return [
    `### ${topic} Concept Breakdown (${difficulty} · Demo Tutor Mode)`,
    "",
    `You asked: *"${params.question.trim()}"*`,
    "",
    `1. **Core Principle**: Break the problem into input constraints, core state transitions, and expected output.`,
    `2. **Step-by-Step Approach**:`,
    `   - Start with the simplest brute-force rule that guarantees correctness.`,
    `   - Look for repeated work you can eliminate with a hash map, two pointers, or sorting.`,
    `   - Verify boundary cases: empty input, single element, and duplicates.`,
    `3. **Next Suggested Action**: Test this concept in the **Coding Practice Arena** or step through an example in the **DSA Visualizer**.`,
    "",
    `*Note: Running in offline Demo Tutor Mode because \`GEMINI_API_KEY\` is not configured on the server.*`,
  ].join("\n");
}
