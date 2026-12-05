import type { LearningRoadmap } from "../types/nexora";

export const LEARNING_ROADMAPS: LearningRoadmap[] = [
  {
    id: "dsa-core",
    title: "Data Structures and Algorithms",
    category: "Algorithms & Interview Prep",
    description:
      "Master arrays, linked structures, recursion, sorting, trees, and asymptotic analysis from first principles.",
    targetLevel: "Intermediate",
    estimatedHours: 24,
    modules: [
      {
        id: "dsa-m1",
        title: "Complexity Analysis & Array Foundations",
        description: "Reason about Big-O growth rates, memory layouts, and two-pointer array scans.",
        prerequisites: "Basic loops and functions in any language",
        lessons: [
          {
            id: "dsa-l1",
            title: "Time & Space Complexity (Big-O Notation)",
            durationMinutes: 25,
            difficulty: "Beginner",
            summary:
              "Measure how algorithm operations and auxiliary memory scale as input size n grows toward infinity.",
            keyTakeaways: [
              "Drop constant factors and lower-order terms when classifying asymptotic growth.",
              "O(1) < O(log n) < O(n) < O(n log n) < O(n^2) represents standard efficiency tiers.",
              "Always track auxiliary stack frames in recursive algorithms when computing space complexity.",
            ],
            language: "python",
            codeExample: `def pair_sum_exists(nums: list[int], target: int) -> bool:
    # O(n) time, O(n) auxiliary space using a hash set
    seen = set()
    for val in nums:
        if target - val in seen:
            return True
        seen.add(val)
    return False`,
          },
          {
            id: "dsa-l2",
            title: "Binary Search & Monotonic Predicates",
            durationMinutes: 30,
            difficulty: "Beginner",
            summary:
              "Halve the search space each iteration to locate targets or boundaries in O(log n) time.",
            keyTakeaways: [
              "Compute mid as left + (right - left) // 2 to avoid integer overflow in fixed-width languages.",
              "Verify loop invariants: [left, right] inclusive vs [left, right) half-open bounds.",
              "Binary search applies to any monotonic boolean condition, not only sorted arrays.",
            ],
            language: "python",
            codeExample: `def binary_search(nums: list[int], target: int) -> int:
    left, right = 0, len(nums) - 1
    while left <= right:
        mid = left + (right - left) // 2
        if nums[mid] == target:
            return mid
        if nums[mid] < target:
            left = mid + 1
        else:
            right = mid - 1
    return -1`,
          },
        ],
      },
      {
        id: "dsa-m2",
        title: "Stacks, Queues & Linked Structures",
        description: "Implement linear dynamic containers and pointer-based traversal patterns.",
        prerequisites: "Complexity Analysis & Array Foundations",
        lessons: [
          {
            id: "dsa-l3",
            title: "LIFO Stacks & Monotonic Patterns",
            durationMinutes: 35,
            difficulty: "Intermediate",
            summary:
              "Use Last-In-First-Out discipline for balanced parentheses, expression parsing, and next-greater queries.",
            keyTakeaways: [
              "Push and pop both execute in O(1) amortized time on dynamic arrays.",
              "Balanced delimiter checks pop the stack and compare against closing brackets.",
              "Call stacks in runtime environments use the same LIFO frame model.",
            ],
            language: "python",
            codeExample: `def is_valid_parens(s: str) -> bool:
    pairs = {")": "(", "]": "[", "}": "{"}
    stack = []
    for ch in s:
        if ch in pairs.values():
            stack.append(ch)
        elif ch in pairs:
            if not stack or stack.pop() != pairs[ch]:
                return False
    return len(stack) == 0`,
          },
          {
            id: "dsa-l4",
            title: "Singly Linked Lists & Fast-Slow Pointers",
            durationMinutes: 40,
            difficulty: "Intermediate",
            summary:
              "Manipulate node references in O(1) without contiguous reallocation and detect cycles in O(1) space.",
            keyTakeaways: [
              "Always store next reference before reversing a node pointer.",
              "A dummy head node eliminates special-case handling at index 0.",
              "Floyd's slow (1x) and fast (2x) pointers find midpoints and cycles cleanly.",
            ],
            language: "python",
            codeExample: `def reverse_list(head):
    prev = None
    curr = head
    while curr is not None:
        nxt = curr.next
        curr.next = prev
        prev = curr
        curr = nxt
    return prev`,
          },
        ],
      },
      {
        id: "dsa-m3",
        title: "Divide & Conquer Sorting and Trees",
        description: "Master Merge Sort, Quick Sort partitioning, and recursive binary tree traversals.",
        prerequisites: "Recursion & Stack Frames",
        lessons: [
          {
            id: "dsa-l5",
            title: "Merge Sort & Quick Sort Trade-Offs",
            durationMinutes: 45,
            difficulty: "Intermediate",
            summary:
              "Compare guaranteed O(n log n) stable merging against cache-friendly in-place partitioning.",
            keyTakeaways: [
              "Merge Sort guarantees O(n log n) worst-case time and stability using O(n) extra buffer.",
              "Quick Sort averages O(n log n) in-place, while randomized pivots prevent O(n^2) adversarial inputs.",
            ],
            language: "python",
            codeExample: `def merge(left: list[int], right: list[int]) -> list[int]:
    out, i, j = [], 0, 0
    while i < len(left) and j < len(right):
        if left[i] <= right[j]:
            out.append(left[i]); i += 1
        else:
            out.append(right[j]); j += 1
    return out + left[i:] + right[j:]`,
          },
          {
            id: "dsa-l6",
            title: "Binary Tree Traversals (DFS & BFS)",
            durationMinutes: 40,
            difficulty: "Advanced",
            summary:
              "Visit hierarchical nodes via Inorder, Preorder, Postorder recursion and Queue-driven Level-Order BFS.",
            keyTakeaways: [
              "Inorder traversal of a Binary Search Tree yields keys in sorted ascending order.",
              "BFS uses a FIFO queue to explore nodes level by level for shortest unweighted paths.",
            ],
            language: "python",
            codeExample: `from collections import deque

def level_order(root):
    if not root:
        return []
    result, q = [], deque([root])
    while q:
        node = q.popleft()
        result.append(node.val)
        if node.left: q.append(node.left)
        if node.right: q.append(node.right)
    return result`,
          },
        ],
      },
    ],
  },
  {
    id: "python-track",
    title: "Python Programming",
    category: "Core Programming",
    description:
      "Write clean, idiomatic Python from fundamentals through comprehensions, OOP, and algorithmic problem solving.",
    targetLevel: "Beginner",
    estimatedHours: 16,
    modules: [
      {
        id: "py-m1",
        title: "Python Essentials & Data Containers",
        description: "Control flow, lists, dictionaries, sets, and functions with type hints.",
        prerequisites: "No prior coding experience required",
        lessons: [
          {
            id: "py-l1",
            title: "Variables, Control Flow & Functions",
            durationMinutes: 25,
            difficulty: "Beginner",
            summary:
              "Structure reusable Python functions using clean indentation, conditional branching, and type annotations.",
            keyTakeaways: [
              "Python uses indentation blocks instead of braces to define scope.",
              "Default mutable arguments (like def f(x=[])) should be avoided; use None instead.",
            ],
            language: "python",
            codeExample: `def classify_score(score: int) -> str:
    if score >= 90:
        return "Distinction"
    if score >= 70:
        return "Proficient"
    return "Needs Review"`,
          },
          {
            id: "py-l2",
            title: "Dictionaries, Sets & Comprehensions",
            durationMinutes: 30,
            difficulty: "Beginner",
            summary:
              "Leverage O(1) average hash lookups and concise comprehensions for expressive data transformations.",
            keyTakeaways: [
              "Sets enforce uniqueness and allow O(1) membership checks with `in`.",
              "Dictionary `.get(key, default)` prevents KeyError on missing entries.",
            ],
            language: "python",
            codeExample: `words = ["stack", "queue", "stack", "tree"]
freq = {}
for w in words:
    freq[w] = freq.get(w, 0) + 1
unique_long = [w for w in freq if len(w) >= 5]`,
          },
        ],
      },
      {
        id: "py-m2",
        title: "Object-Oriented Design & Standard Library",
        description: "Build clean classes, dataclasses, and leverage collections/itertools.",
        prerequisites: "Python Essentials & Data Containers",
        lessons: [
          {
            id: "py-l3",
            title: "Classes, Methods & Dunder Protocols",
            durationMinutes: 35,
            difficulty: "Intermediate",
            summary:
              "Encapsulate state and behavior using `__init__`, `__repr__`, and clean instance methods.",
            keyTakeaways: [
              "Use `@dataclass` for clean value objects without boilerplate.",
              "Implement `__repr__` for readable debugging output.",
            ],
            language: "python",
            codeExample: `class StudySession:
    def __init__(self, topic: str, minutes: int) -> None:
        self.topic = topic
        self.minutes = minutes

    def summary(self) -> str:
        return f"{self.topic}: {self.minutes} min"`,
          },
          {
            id: "py-l4",
            title: "Generators, Recursion & Exception Safety",
            durationMinutes: 35,
            difficulty: "Intermediate",
            summary:
              "Stream large sequences lazily with `yield` and guard I/O operations with explicit exception handling.",
            keyTakeaways: [
              "Generators produce values on demand using O(1) memory.",
              "Catch specific exceptions rather than bare `except:` blocks.",
            ],
            language: "python",
            codeExample: `def fibonacci_stream(limit: int):
    a, b = 0, 1
    for _ in range(limit):
        yield a
        a, b = b, a + b`,
          },
        ],
      },
    ],
  },
  {
    id: "java-track",
    title: "Java Programming",
    category: "Object-Oriented Engineering",
    description:
      "Build rock-solid Java proficiency covering strong typing, OOP principles, Collections Framework, and interview patterns.",
    targetLevel: "Beginner",
    estimatedHours: 20,
    modules: [
      {
        id: "java-m1",
        title: "Java Syntax, Types & OOP Foundations",
        description: "Master primitive vs reference types, classes, interfaces, and polymorphism.",
        prerequisites: "Basic programming familiarity helpful",
        lessons: [
          {
            id: "java-l1",
            title: "Static Typing, Classes & Constructors",
            durationMinutes: 30,
            difficulty: "Beginner",
            summary:
              "Understand JVM type safety, object instantiation, access modifiers, and clean encapsulation.",
            keyTakeaways: [
              "Primitives (int, double, boolean) live on the stack; objects live on the heap.",
              "Use `private` fields with validated methods or `record` types for immutable data.",
            ],
            language: "java",
            codeExample: `public class CourseProgress {
    private final String title;
    private int completedModules;

    public CourseProgress(String title) {
        this.title = title;
        this.completedModules = 0;
    }

    public void completeModule() {
        completedModules++;
    }
}`,
          },
          {
            id: "java-l2",
            title: "Interfaces, Inheritance & Polymorphism",
            durationMinutes: 35,
            difficulty: "Intermediate",
            summary:
              "Design flexible contracts with interfaces so implementations can swap without rewriting callers.",
            keyTakeaways: [
              "Favor interface composition (`List`, `Map`) over concrete class coupling (`ArrayList`).",
              "Always annotate overridden methods with `@Override` to catch signature typos at compile time.",
            ],
            language: "java",
            codeExample: `interface Scorable {
    int computeScore();
}

public class QuizResult implements Scorable {
    private final int correct;
    public QuizResult(int correct) { this.correct = correct; }
    @Override
    public int computeScore() { return correct * 20; }
}`,
          },
        ],
      },
      {
        id: "java-m2",
        title: "Java Collections & Generics",
        description: "Apply ArrayList, HashMap, HashSet, ArrayDeque, and PriorityQueue effectively.",
        prerequisites: "Java Syntax & OOP Foundations",
        lessons: [
          {
            id: "java-l3",
            title: "HashMap, HashSet & ArrayDeque Mastery",
            durationMinutes: 40,
            difficulty: "Intermediate",
            summary:
              "Choose the right collection container for O(1) lookups, LIFO stacks, and BFS queues.",
            keyTakeaways: [
              "Prefer `ArrayDeque` over legacy `Stack` for both stacks and queues in Java.",
              "Use `map.getOrDefault(key, 0)` and `computeIfAbsent` for clean frequency maps.",
            ],
            language: "java",
            codeExample: `import java.util.*;

public class FrequencyCounter {
    public static Map<Character, Integer> countChars(String s) {
        Map<Character, Integer> map = new HashMap<>();
        for (char c : s.toCharArray()) {
            map.put(c, map.getOrDefault(c, 0) + 1);
        }
        return map;
    }
}`,
          },
        ],
      },
    ],
  },
  {
    id: "web-dev",
    title: "Web Development",
    category: "Full-Stack Engineering",
    description:
      "Learn semantic HTML, modern CSS layout, TypeScript, React component architecture, and REST APIs.",
    targetLevel: "Beginner",
    estimatedHours: 18,
    modules: [
      {
        id: "web-m1",
        title: "Modern Frontend & React Architecture",
        description: "Semantic DOM, Flexbox/Grid, TypeScript state modeling, and hooks.",
        prerequisites: "Basic familiarity with files and browsers",
        lessons: [
          {
            id: "web-l1",
            title: "Semantic HTML, Flexbox & Responsive Grid",
            durationMinutes: 25,
            difficulty: "Beginner",
            summary:
              "Structure accessible documents with landmarks and fluid two-dimensional CSS Grid layouts.",
            keyTakeaways: [
              "Use `<main>`, `<nav>`, `<header>`, and `<button>` natively for keyboard & screen-reader support.",
              "CSS Grid handles 2D dashboard layouts while Flexbox excels at 1D toolbar alignment.",
            ],
            language: "html",
            codeExample: `<section class="grid grid-cols-1 md:grid-cols-3 gap-6">
  <article class="p-5 border border-slate-200 rounded-xl bg-white">
    <h3 class="font-semibold text-slate-900">Responsive Card</h3>
  </article>
</section>`,
          },
          {
            id: "web-l2",
            title: "React State, Hooks & API Data Fetching",
            durationMinutes: 35,
            difficulty: "Intermediate",
            summary:
              "Manage immutable component state, derive computed views, and handle loading/error states cleanly.",
            keyTakeaways: [
              "Derive totals during render instead of duplicating values in redundant state.",
              "Always model loading, empty, and error states explicitly for async requests.",
            ],
            language: "tsx",
            codeExample: `const [status, setStatus] = useState<"idle" | "loading" | "error">("idle");

async function loadLesson(id: string) {
  setStatus("loading");
  const res = await fetch(\`/api/lessons/\${id}\`);
  if (!res.ok) setStatus("error");
}`,
          },
        ],
      },
      {
        id: "web-m2",
        title: "Backend APIs & Security Fundamentals",
        description: "Build REST routes with Express, input validation, and environment secret hygiene.",
        prerequisites: "Modern Frontend & React Architecture",
        lessons: [
          {
            id: "web-l3",
            title: "REST API Design & Server-Side Validation",
            durationMinutes: 35,
            difficulty: "Intermediate",
            summary:
              "Separate client UI from server logic, validate request payloads, and protect private credentials.",
            keyTakeaways: [
              "Never expose private API keys in browser bundles; proxy external AI calls through `/api/*`.",
              "Return clear HTTP 4xx status codes when request payloads fail validation.",
            ],
            language: "ts",
            codeExample: `app.post("/api/notes", (req, res) => {
  const title = typeof req.body.title === "string" ? req.body.title.trim() : "";
  if (!title) return res.status(400).json({ error: "Title is required" });
  res.status(201).json({ id: Date.now(), title });
});`,
          },
        ],
      },
    ],
  },
  {
    id: "cs-fundamentals",
    title: "Computer Science Fundamentals",
    category: "Core Theory & Systems",
    description:
      "Understand binary logic, operating systems, memory hierarchy, networking, and relational databases.",
    targetLevel: "Intermediate",
    estimatedHours: 15,
    modules: [
      {
        id: "cs-m1",
        title: "Memory, Processes & Operating Systems",
        description: "How CPUs execute instructions, virtual memory paging, and concurrency.",
        prerequisites: "Introductory programming",
        lessons: [
          {
            id: "cs-l1",
            title: "Stack vs Heap Memory & Process Scheduling",
            durationMinutes: 30,
            difficulty: "Beginner",
            summary:
              "Understand automatic stack frames, dynamic heap allocation, and OS context switching.",
            keyTakeaways: [
              "Stack allocation is deterministic LIFO and extremely fast; heap handles variable lifetimes.",
              "Processes isolate virtual address spaces, while threads share heap memory within a process.",
            ],
            language: "text",
            codeExample: `Call Stack (LIFO)           Heap (Dynamic)
+------------------+        +-----------------------+
| main() frame     |        | Object / Array blocks |
|   local x = 42   | -----> | [10, 20, 30, 40]      |
+------------------+        +-----------------------+`,
          },
          {
            id: "cs-l2",
            title: "HTTP, DNS & TCP/IP Request Lifecycle",
            durationMinutes: 30,
            difficulty: "Intermediate",
            summary:
              "Trace every step from typing a URL to DNS resolution, TLS handshake, and HTTP response.",
            keyTakeaways: [
              "DNS translates domain names to IP addresses; TCP establishes reliable ordered byte streams.",
              "TLS encrypts transport traffic before HTTP methods (GET, POST) exchange payloads.",
            ],
            language: "text",
            codeExample: `Browser -> DNS Lookup -> TCP 3-Way Handshake -> TLS Handshake -> HTTP GET /index.html -> 200 OK`,
          },
        ],
      },
      {
        id: "cs-m2",
        title: "Databases & Indexing",
        description: "Relational schemas, ACID transactions, and B-Tree index performance.",
        prerequisites: "Memory & Systems",
        lessons: [
          {
            id: "cs-l3",
            title: "ACID Transactions & B-Tree Indexes",
            durationMinutes: 35,
            difficulty: "Intermediate",
            summary:
              "Speed up point and range queries from O(n) table scans to O(log n) index lookups.",
            keyTakeaways: [
              "ACID stands for Atomicity, Consistency, Isolation, and Durability.",
              "Indexes accelerate reads at the cost of additional write maintenance and storage.",
            ],
            language: "sql",
            codeExample: `CREATE INDEX idx_submissions_student_date
ON submissions (student_id, submitted_at DESC);`,
          },
        ],
      },
    ],
  },
];
