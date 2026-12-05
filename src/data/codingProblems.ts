import type { CodingProblem } from "../types/nexora";

export const CODING_PROBLEMS: CodingProblem[] = [
  {
    id: "two-sum",
    title: "Two Sum",
    difficulty: "Easy",
    category: "Arrays & Hashing",
    estimatedMinutes: 15,
    description:
      "Given an array of integers `nums` and an integer `target`, return the indices of the two numbers such that they add up to `target`. You may assume each input has exactly one solution, and you may not use the same element twice.",
    constraints: [
      "2 <= nums.length <= 10^4",
      "-10^9 <= nums[i] <= 10^9",
      "Only one valid answer exists.",
    ],
    examples: [
      {
        input: "nums = [2, 7, 11, 15], target = 9",
        output: "[0, 1]",
        explanation: "Because nums[0] + nums[1] == 9, return [0, 1].",
      },
      {
        input: "nums = [3, 2, 4], target = 6",
        output: "[1, 2]",
      },
    ],
    testCases: [
      { id: "tc1", input: "nums=[2,7,11,15], target=9", expectedOutput: "[0, 1]" },
      { id: "tc2", input: "nums=[3,2,4], target=6", expectedOutput: "[1, 2]" },
      { id: "tc3", input: "nums=[3,3], target=6", expectedOutput: "[0, 1]" },
    ],
    hints: [
      "A brute-force nested loop takes O(n^2). Can you trade O(n) space to achieve O(n) time?",
      "As you iterate through each value x, check whether (target - x) has already been stored in a hash map pointing to its index.",
    ],
    explanation:
      "Store each visited number and its index in a hash map (`dict` in Python, `HashMap` in Java). Before inserting `nums[i]`, check if `target - nums[i]` exists in the map. This solves the problem in a single O(n) pass.",
    complexity: { time: "O(n)", space: "O(n)" },
    starterCode: {
      Python: `def two_sum(nums: list[int], target: int) -> list[int]:
    # Store value -> index in a dictionary
    seen = {}
    for i, num in enumerate(nums):
        complement = target - num
        if complement in seen:
            return [seen[complement], i]
        seen[num] = i
    return []`,
      Java: `import java.util.*;

class Solution {
    public int[] twoSum(int[] nums, int target) {
        Map<Integer, Integer> seen = new HashMap<>();
        for (int i = 0; i < nums.length; i++) {
            int complement = target - nums[i];
            if (seen.containsKey(complement)) {
                return new int[] { seen.get(complement), i };
            }
            seen.put(nums[i], i);
        }
        return new int[] {};
    }
}`,
    },
    solutionCode: {
      Python: `def two_sum(nums: list[int], target: int) -> list[int]:
    seen = {}
    for i, num in enumerate(nums):
        complement = target - num
        if complement in seen:
            return [seen[complement], i]
        seen[num] = i
    return []`,
      Java: `import java.util.*;

class Solution {
    public int[] twoSum(int[] nums, int target) {
        Map<Integer, Integer> seen = new HashMap<>();
        for (int i = 0; i < nums.length; i++) {
            int complement = target - nums[i];
            if (seen.containsKey(complement)) {
                return new int[] { seen.get(complement), i };
            }
            seen.put(nums[i], i);
        }
        return new int[] {};
    }
}`,
    },
    requiredSignals: {
      Python: {
        signatureRegex: "def\\s+two_sum\\s*\\(",
        logicKeywords: ["for", "return", "target"],
      },
      Java: {
        signatureRegex: "int\\[\\]\\s+twoSum\\s*\\(",
        logicKeywords: ["for", "return", "target"],
      },
    },
  },
  {
    id: "binary-search-target",
    title: "Binary Search in Sorted Array",
    difficulty: "Easy",
    category: "Searching",
    estimatedMinutes: 12,
    description:
      "Given an array of integers `nums` sorted in ascending order and an integer `target`, write a function to search `target` in `nums`. If `target` exists, return its index; otherwise, return `-1`. Your algorithm must run in O(log n) time.",
    constraints: [
      "1 <= nums.length <= 10^4",
      "All integers in nums are unique and sorted ascending.",
    ],
    examples: [
      { input: "nums = [-1, 0, 3, 5, 9, 12], target = 9", output: "4" },
      { input: "nums = [-1, 0, 3, 5, 9, 12], target = 2", output: "-1" },
    ],
    testCases: [
      { id: "tc1", input: "nums=[-1,0,3,5,9,12], target=9", expectedOutput: "4" },
      { id: "tc2", input: "nums=[-1,0,3,5,9,12], target=2", expectedOutput: "-1" },
      { id: "tc3", input: "nums=[5], target=5", expectedOutput: "0" },
    ],
    hints: [
      "Maintain two pointers `left = 0` and `right = len(nums) - 1`.",
      "Compare `nums[mid]` with `target` and discard half of the remaining range on each step.",
    ],
    explanation:
      "Binary search repeatedly inspects the midpoint `left + (right - left) // 2`. Because the array is sorted, comparing `nums[mid]` to `target` eliminates half of the search interval each step, guaranteeing O(log n) time and O(1) space.",
    complexity: { time: "O(log n)", space: "O(1)" },
    starterCode: {
      Python: `def search(nums: list[int], target: int) -> int:
    left, right = 0, len(nums) - 1
    while left <= right:
        # TODO: compute mid and adjust left/right bounds
        pass
    return -1`,
      Java: `class Solution {
    public int search(int[] nums, int target) {
        int left = 0, right = nums.length - 1;
        while (left <= right) {
            // TODO: compute mid and adjust bounds
        }
        return -1;
    }
}`,
    },
    solutionCode: {
      Python: `def search(nums: list[int], target: int) -> int:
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
      Java: `class Solution {
    public int search(int[] nums, int target) {
        int left = 0, right = nums.length - 1;
        while (left <= right) {
            int mid = left + (right - left) / 2;
            if (nums[mid] == target) return mid;
            if (nums[mid] < target) left = mid + 1;
            else right = mid - 1;
        }
        return -1;
    }
}`,
    },
    requiredSignals: {
      Python: {
        signatureRegex: "def\\s+search\\s*\\(",
        logicKeywords: ["while", "mid", "left", "right"],
        forbiddenStubOnly: "pass",
      },
      Java: {
        signatureRegex: "int\\s+search\\s*\\(",
        logicKeywords: ["while", "mid", "left", "right"],
      },
    },
  },
  {
    id: "valid-parentheses",
    title: "Valid Parentheses",
    difficulty: "Easy",
    category: "Stack",
    estimatedMinutes: 15,
    description:
      "Given a string `s` containing just the characters `(`, `)`, `{`, `}`, `[` and `]`, determine if the input string is valid. Open brackets must be closed by the same type of brackets in the correct order.",
    constraints: ["1 <= s.length <= 10^4", "s consists of parentheses characters only."],
    examples: [
      { input: 's = "()[]{}"', output: "true" },
      { input: 's = "(]"', output: "false" },
    ],
    testCases: [
      { id: "tc1", input: 's="()[]{}"', expectedOutput: "true" },
      { id: "tc2", input: 's="(]"', expectedOutput: "false" },
      { id: "tc3", input: 's="({[]})"', expectedOutput: "true" },
    ],
    hints: [
      "The most recently opened bracket must be the first one closed — classic LIFO Stack behavior.",
      "If you encounter a closing bracket when the stack is empty, return False immediately.",
    ],
    explanation:
      "Push opening brackets onto a stack. When a closing bracket appears, pop the top element and check that it matches the expected opening counterpart. At the end, the string is valid iff the stack is empty.",
    complexity: { time: "O(n)", space: "O(n)" },
    starterCode: {
      Python: `def is_valid(s: str) -> bool:
    pairs = {")": "(", "]": "[", "}": "{"}
    stack = []
    # TODO: iterate through s and validate brackets
    return False`,
      Java: `import java.util.*;

class Solution {
    public boolean isValid(String s) {
        Deque<Character> stack = new ArrayDeque<>();
        // TODO: iterate characters and validate matching pairs
        return false;
    }
}`,
    },
    solutionCode: {
      Python: `def is_valid(s: str) -> bool:
    pairs = {")": "(", "]": "[", "}": "{"}
    stack = []
    for ch in s:
        if ch in pairs.values():
            stack.append(ch)
        elif ch in pairs:
            if not stack or stack.pop() != pairs[ch]:
                return False
    return len(stack) == 0`,
      Java: `import java.util.*;

class Solution {
    public boolean isValid(String s) {
        Deque<Character> stack = new ArrayDeque<>();
        for (char c : s.toCharArray()) {
            if (c == '(') stack.push(')');
            else if (c == '[') stack.push(']');
            else if (c == '{') stack.push('}');
            else if (stack.isEmpty() || stack.pop() != c) return false;
        }
        return stack.isEmpty();
    }
}`,
    },
    requiredSignals: {
      Python: {
        signatureRegex: "def\\s+is_valid\\s*\\(",
        logicKeywords: ["for", "stack", "pop"],
      },
      Java: {
        signatureRegex: "boolean\\s+isValid\\s*\\(",
        logicKeywords: ["for", "stack", "pop"],
      },
    },
  },
  {
    id: "reverse-linked-list",
    title: "Reverse Singly Linked List",
    difficulty: "Easy",
    category: "Linked List",
    estimatedMinutes: 18,
    description:
      "Given the `head` of a singly linked list, reverse the list in-place and return the new head node.",
    constraints: ["0 <= number of nodes <= 5000", "-5000 <= Node.val <= 5000"],
    examples: [
      { input: "head = [1, 2, 3, 4, 5]", output: "[5, 4, 3, 2, 1]" },
      { input: "head = []", output: "[]" },
    ],
    testCases: [
      { id: "tc1", input: "head=[1,2,3,4,5]", expectedOutput: "[5,4,3,2,1]" },
      { id: "tc2", input: "head=[1,2]", expectedOutput: "[2,1]" },
      { id: "tc3", input: "head=[]", expectedOutput: "[]" },
    ],
    hints: [
      "Track three references during traversal: `prev`, `curr`, and `nextTemp`.",
      "Before reassigning `curr.next = prev`, save `curr.next` so you do not lose the rest of the list.",
    ],
    explanation:
      "Maintain `prev = None` and `curr = head`. At each node, save `nxt = curr.next`, flip `curr.next = prev`, advance `prev = curr`, and move `curr = nxt`. Return `prev` once `curr` reaches null.",
    complexity: { time: "O(n)", space: "O(1)" },
    starterCode: {
      Python: `def reverse_list(head):
    prev = None
    curr = head
    while curr is not None:
        # TODO: save next pointer and reverse link
        break
    return prev`,
      Java: `class Solution {
    public ListNode reverseList(ListNode head) {
        ListNode prev = null;
        ListNode curr = head;
        while (curr != null) {
            // TODO: save next node and reverse pointer
            break;
        }
        return prev;
    }
}`,
    },
    solutionCode: {
      Python: `def reverse_list(head):
    prev = None
    curr = head
    while curr is not None:
        nxt = curr.next
        curr.next = prev
        prev = curr
        curr = nxt
    return prev`,
      Java: `class Solution {
    public ListNode reverseList(ListNode head) {
        ListNode prev = null;
        ListNode curr = head;
        while (curr != null) {
            ListNode nxt = curr.next;
            curr.next = prev;
            prev = curr;
            curr = nxt;
        }
        return prev;
    }
}`,
    },
    requiredSignals: {
      Python: {
        signatureRegex: "def\\s+reverse_list\\s*\\(",
        logicKeywords: ["while", "prev", "curr", "next"],
        forbiddenStubOnly: "break",
      },
      Java: {
        signatureRegex: "ListNode\\s+reverseList\\s*\\(",
        logicKeywords: ["while", "prev", "curr", "next"],
        forbiddenStubOnly: "break",
      },
    },
  },
  {
    id: "maximum-subarray",
    title: "Maximum Subarray (Kadane's Algorithm)",
    difficulty: "Medium",
    category: "Dynamic Programming",
    estimatedMinutes: 20,
    description:
      "Given an integer array `nums`, find the contiguous subarray (containing at least one number) which has the largest sum and return its sum.",
    constraints: ["1 <= nums.length <= 10^5", "-10^4 <= nums[i] <= 10^4"],
    examples: [
      {
        input: "nums = [-2, 1, -3, 4, -1, 2, 1, -5, 4]",
        output: "6",
        explanation: "The subarray [4, -1, 2, 1] has the largest sum 6.",
      },
    ],
    testCases: [
      { id: "tc1", input: "nums=[-2,1,-3,4,-1,2,1,-5,4]", expectedOutput: "6" },
      { id: "tc2", input: "nums=[1]", expectedOutput: "1" },
      { id: "tc3", input: "nums=[5,4,-1,7,8]", expectedOutput: "23" },
    ],
    hints: [
      "At index i, decide whether extending the previous best subarray or starting fresh at nums[i] gives a higher sum.",
      "Track `current_sum = max(num, current_sum + num)` and update `best_sum`.",
    ],
    explanation:
      "Kadane's algorithm scans once from left to right. Any running prefix sum that becomes negative hurts future subarrays, so resetting `current_sum` to `num` whenever `current_sum + num < num` yields O(n) time and O(1) space.",
    complexity: { time: "O(n)", space: "O(1)" },
    starterCode: {
      Python: `def max_subarray(nums: list[int]) -> int:
    current_sum = best_sum = nums[0]
    for num in nums[1:]:
        # TODO: update current_sum and best_sum
        pass
    return best_sum`,
      Java: `class Solution {
    public int maxSubArray(int[] nums) {
        int currentSum = nums[0];
        int bestSum = nums[0];
        for (int i = 1; i < nums.length; i++) {
            // TODO: update currentSum and bestSum
        }
        return bestSum;
    }
}`,
    },
    solutionCode: {
      Python: `def max_subarray(nums: list[int]) -> int:
    current_sum = best_sum = nums[0]
    for num in nums[1:]:
        current_sum = max(num, current_sum + num)
        best_sum = max(best_sum, current_sum)
    return best_sum`,
      Java: `class Solution {
    public int maxSubArray(int[] nums) {
        int currentSum = nums[0];
        int bestSum = nums[0];
        for (int i = 1; i < nums.length; i++) {
            currentSum = Math.max(nums[i], currentSum + nums[i]);
            bestSum = Math.max(bestSum, currentSum);
        }
        return bestSum;
    }
}`,
    },
    requiredSignals: {
      Python: {
        signatureRegex: "def\\s+max_subarray\\s*\\(",
        logicKeywords: ["for", "max", "best_sum"],
        forbiddenStubOnly: "pass",
      },
      Java: {
        signatureRegex: "int\\s+maxSubArray\\s*\\(",
        logicKeywords: ["for", "Math.max", "bestSum"],
      },
    },
  },
  {
    id: "merge-intervals",
    title: "Merge Overlapping Intervals",
    difficulty: "Medium",
    category: "Sorting",
    estimatedMinutes: 25,
    description:
      "Given an array of `intervals` where `intervals[i] = [start_i, end_i]`, merge all overlapping intervals and return an array of the non-overlapping intervals that cover all intervals in the input.",
    constraints: ["1 <= intervals.length <= 10^4", "intervals[i].length == 2"],
    examples: [
      {
        input: "intervals = [[1,3],[2,6],[8,10],[15,18]]",
        output: "[[1,6],[8,10],[15,18]]",
      },
    ],
    testCases: [
      { id: "tc1", input: "[[1,3],[2,6],[8,10],[15,18]]", expectedOutput: "[[1,6],[8,10],[15,18]]" },
      { id: "tc2", input: "[[1,4],[4,5]]", expectedOutput: "[[1,5]]" },
    ],
    hints: [
      "Sort the intervals by their start coordinate first.",
      "Compare the current interval's start with the last merged interval's end.",
    ],
    explanation:
      "Sorting by start value places overlapping intervals adjacently. Iterate once: if `interval[0] <= merged[-1][1]`, extend `merged[-1][1] = max(merged[-1][1], interval[1])`; otherwise append the interval.",
    complexity: { time: "O(n log n)", space: "O(n)" },
    starterCode: {
      Python: `def merge_intervals(intervals: list[list[int]]) -> list[list[int]]:
    intervals.sort(key=lambda x: x[0])
    merged = [intervals[0]]
    # TODO: merge overlapping intervals
    return merged`,
      Java: `import java.util.*;

class Solution {
    public int[][] merge(int[][] intervals) {
        Arrays.sort(intervals, (a, b) -> Integer.compare(a[0], b[0]));
        List<int[]> merged = new ArrayList<>();
        // TODO: merge overlapping intervals
        return merged.toArray(new int[0][]);
    }
}`,
    },
    solutionCode: {
      Python: `def merge_intervals(intervals: list[list[int]]) -> list[list[int]]:
    intervals.sort(key=lambda x: x[0])
    merged = [intervals[0]]
    for start, end in intervals[1:]:
        if start <= merged[-1][1]:
            merged[-1][1] = max(merged[-1][1], end)
        else:
            merged.append([start, end])
    return merged`,
      Java: `import java.util.*;

class Solution {
    public int[][] merge(int[][] intervals) {
        Arrays.sort(intervals, (a, b) -> Integer.compare(a[0], b[0]));
        List<int[]> merged = new ArrayList<>();
        merged.add(intervals[0]);
        for (int i = 1; i < intervals.length; i++) {
            int[] last = merged.get(merged.size() - 1);
            if (intervals[i][0] <= last[1]) {
                last[1] = Math.max(last[1], intervals[i][1]);
            } else {
                merged.add(intervals[i]);
            }
        }
        return merged.toArray(new int[0][]);
    }
}`,
    },
    requiredSignals: {
      Python: {
        signatureRegex: "def\\s+merge_intervals\\s*\\(",
        logicKeywords: ["sort", "for", "max"],
      },
      Java: {
        signatureRegex: "int\\[\\]\\[\\]\\s+merge\\s*\\(",
        logicKeywords: ["Arrays.sort", "for", "Math.max"],
      },
    },
  },
  {
    id: "validate-bst",
    title: "Validate Binary Search Tree",
    difficulty: "Medium",
    category: "Trees & Recursion",
    estimatedMinutes: 25,
    description:
      "Given the `root` of a binary tree, determine if it is a valid Binary Search Tree (BST): every node in the left subtree is strictly less than the node's key, and every node in the right subtree is strictly greater.",
    constraints: ["1 <= number of nodes <= 10^4", "-2^31 <= Node.val <= 2^31 - 1"],
    examples: [
      { input: "root = [2, 1, 3]", output: "true" },
      { input: "root = [5, 1, 4, null, null, 3, 6]", output: "false" },
    ],
    testCases: [
      { id: "tc1", input: "root=[2,1,3]", expectedOutput: "true" },
      { id: "tc2", input: "root=[5,1,4,null,null,3,6]", expectedOutput: "false" },
    ],
    hints: [
      "Checking only `node.left.val < node.val < node.right.val` is insufficient because deeper descendants might violate ancestor bounds.",
      "Pass `(low, high)` bounds down the recursion and check `low < node.val < high`.",
    ],
    explanation:
      "Propagating valid `(low, high)` intervals down a recursive DFS guarantees every node satisfies all ancestor constraints in O(n) time and O(h) call-stack space.",
    complexity: { time: "O(n)", space: "O(h)" },
    starterCode: {
      Python: `def is_valid_bst(root) -> bool:
    def validate(node, low: float, high: float) -> bool:
        if not node:
            return True
        # TODO: check bounds and recurse left/right
        return False
    return validate(root, float("-inf"), float("inf"))`,
      Java: `class Solution {
    public boolean isValidBST(TreeNode root) {
        return validate(root, Long.MIN_VALUE, Long.MAX_VALUE);
    }

    private boolean validate(TreeNode node, long low, long high) {
        if (node == null) return true;
        // TODO: validate range and recurse
        return false;
    }
}`,
    },
    solutionCode: {
      Python: `def is_valid_bst(root) -> bool:
    def validate(node, low: float, high: float) -> bool:
        if not node:
            return True
        if not (low < node.val < high):
            return False
        return validate(node.left, low, node.val) and validate(node.right, node.val, high)
    return validate(root, float("-inf"), float("inf"))`,
      Java: `class Solution {
    public boolean isValidBST(TreeNode root) {
        return validate(root, Long.MIN_VALUE, Long.MAX_VALUE);
    }

    private boolean validate(TreeNode node, long low, long high) {
        if (node == null) return true;
        if (node.val <= low || node.val >= high) return false;
        return validate(node.left, low, node.val) && validate(node.right, node.val, high);
    }
}`,
    },
    requiredSignals: {
      Python: {
        signatureRegex: "def\\s+is_valid_bst\\s*\\(",
        logicKeywords: ["validate", "node.left", "node.right"],
      },
      Java: {
        signatureRegex: "boolean\\s+isValidBST\\s*\\(",
        logicKeywords: ["validate", "node.left", "node.right"],
      },
    },
  },
  {
    id: "edit-distance",
    title: "Edit Distance (Levenshtein DP)",
    difficulty: "Hard",
    category: "Dynamic Programming",
    estimatedMinutes: 35,
    description:
      "Given two strings `word1` and `word2`, return the minimum number of operations (insert, delete, or replace a character) required to convert `word1` into `word2`.",
    constraints: ["0 <= word1.length, word2.length <= 500", "Lowercase English letters only."],
    examples: [
      {
        input: 'word1 = "horse", word2 = "ros"',
        output: "3",
        explanation: "horse -> rorse -> rose -> ros",
      },
    ],
    testCases: [
      { id: "tc1", input: 'word1="horse", word2="ros"', expectedOutput: "3" },
      { id: "tc2", input: 'word1="intention", word2="execution"', expectedOutput: "5" },
    ],
    hints: [
      "Define `dp[i][j]` as the minimum edit distance between `word1[:i]` and `word2[:j]`.",
      "If `word1[i-1] == word2[j-1]`, `dp[i][j] = dp[i-1][j-1]`; otherwise take `1 + min(insert, delete, replace)`.",
    ],
    explanation:
      "A 2D DP table of size `(m+1) x (n+1)` solves all prefix subproblems bottom-up in O(m*n) time.",
    complexity: { time: "O(m * n)", space: "O(m * n)" },
    starterCode: {
      Python: `def min_distance(word1: str, word2: str) -> int:
    m, n = len(word1), len(word2)
    dp = [[0] * (n + 1) for _ in range(m + 1)]
    # TODO: initialize base cases and fill DP transitions
    return dp[m][n]`,
      Java: `class Solution {
    public int minDistance(String word1, String word2) {
        int m = word1.length(), n = word2.length();
        int[][] dp = new int[m + 1][n + 1];
        // TODO: initialize base cases and fill DP table
        return dp[m][n];
    }
}`,
    },
    solutionCode: {
      Python: `def min_distance(word1: str, word2: str) -> int:
    m, n = len(word1), len(word2)
    dp = [[0] * (n + 1) for _ in range(m + 1)]
    for i in range(m + 1): dp[i][0] = i
    for j in range(n + 1): dp[0][j] = j
    for i in range(1, m + 1):
        for j in range(1, n + 1):
            if word1[i - 1] == word2[j - 1]:
                dp[i][j] = dp[i - 1][j - 1]
            else:
                dp[i][j] = 1 + min(dp[i - 1][j], dp[i][j - 1], dp[i - 1][j - 1])
    return dp[m][n]`,
      Java: `class Solution {
    public int minDistance(String word1, String word2) {
        int m = word1.length(), n = word2.length();
        int[][] dp = new int[m + 1][n + 1];
        for (int i = 0; i <= m; i++) dp[i][0] = i;
        for (int j = 0; j <= n; j++) dp[0][j] = j;
        for (int i = 1; i <= m; i++) {
            for (int j = 1; j <= n; j++) {
                if (word1.charAt(i - 1) == word2.charAt(j - 1)) {
                    dp[i][j] = dp[i - 1][j - 1];
                } else {
                    dp[i][j] = 1 + Math.min(dp[i - 1][j - 1], Math.min(dp[i - 1][j], dp[i][j - 1]));
                }
            }
        }
        return dp[m][n];
    }
}`,
    },
    requiredSignals: {
      Python: {
        signatureRegex: "def\\s+min_distance\\s*\\(",
        logicKeywords: ["dp", "for", "min"],
      },
      Java: {
        signatureRegex: "int\\s+minDistance\\s*\\(",
        logicKeywords: ["dp", "for", "Math.min"],
      },
    },
  },
];
