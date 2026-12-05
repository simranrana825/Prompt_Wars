export type DsaAlgorithmId =
  | "linear-search"
  | "binary-search"
  | "bubble-sort"
  | "selection-sort"
  | "insertion-sort"
  | "merge-sort"
  | "quick-sort"
  | "recursion"
  | "stack"
  | "queue"
  | "linked-list"
  | "tree-traversal";

export type DsaCategory = "Searching" | "Sorting" | "Data Structures & Recursion";

export interface ComplexityProfile {
  best: string;
  average: string;
  worst: string;
  space: string;
  notes: string;
}

export interface DsaAlgorithmMeta {
  id: DsaAlgorithmId;
  name: string;
  category: DsaCategory;
  supportsCustomArray: boolean;
  supportsTarget: boolean;
  summary: string;
  complexity: ComplexityProfile;
}

export interface CallStackFrame {
  label: string;
  arg: string;
  status: "active" | "waiting" | "returning";
  returnVal?: string;
}

export interface TreeNodeVisual {
  id: number;
  value: number;
  x: number; // percentage 0-100
  y: number; // percentage 0-100
  leftId?: number;
  rightId?: number;
}

export interface DsaStep {
  array: number[];
  activeIndices: number[];
  comparingIndices: number[];
  swappedIndices: number[];
  sortedIndices: number[];
  foundIndex: number | null;
  pointerLabels?: Record<number, string>;
  explanation: string;
  /** Used for Stack / Queue / Linked List */
  linearItems?: Array<{ id: string; value: number | string }>;
  highlightLinearIndex?: number | null;
  /** Used for Recursion */
  callStack?: CallStackFrame[];
  /** Used for Tree Traversal */
  treeNodes?: TreeNodeVisual[];
  activeTreeNodeId?: number | null;
  visitedTreeNodeIds?: number[];
  traversalOutput?: number[];
}

export const DSA_ALGORITHMS: DsaAlgorithmMeta[] = [
  {
    id: "linear-search",
    name: "Linear Search",
    category: "Searching",
    supportsCustomArray: true,
    supportsTarget: true,
    summary: "Scans each element sequentially from index 0 until the target matches or the array ends.",
    complexity: {
      best: "O(1)",
      average: "O(n)",
      worst: "O(n)",
      space: "O(1)",
      notes: "Works on both unsorted and sorted arrays with zero preprocessing.",
    },
  },
  {
    id: "binary-search",
    name: "Binary Search",
    category: "Searching",
    supportsCustomArray: true,
    supportsTarget: true,
    summary: "Sorts input if needed, then halves the [low, high] search interval by inspecting the midpoint.",
    complexity: {
      best: "O(1)",
      average: "O(log n)",
      worst: "O(log n)",
      space: "O(1)",
      notes: "Requires sorted order; eliminates half of remaining candidates on each comparison.",
    },
  },
  {
    id: "bubble-sort",
    name: "Bubble Sort",
    category: "Sorting",
    supportsCustomArray: true,
    supportsTarget: false,
    summary: "Repeatedly compares adjacent pairs and swaps out-of-order elements so larger values bubble right.",
    complexity: {
      best: "O(n)",
      average: "O(n^2)",
      worst: "O(n^2)",
      space: "O(1)",
      notes: "Stable, in-place sort; early-exit flag achieves O(n) on already sorted data.",
    },
  },
  {
    id: "selection-sort",
    name: "Selection Sort",
    category: "Sorting",
    supportsCustomArray: true,
    supportsTarget: false,
    summary: "Finds the minimum element in the unsorted suffix and swaps it into the next sorted position.",
    complexity: {
      best: "O(n^2)",
      average: "O(n^2)",
      worst: "O(n^2)",
      space: "O(1)",
      notes: "Minimizes total swaps (at most n - 1 swaps) regardless of input permutation.",
    },
  },
  {
    id: "insertion-sort",
    name: "Insertion Sort",
    category: "Sorting",
    supportsCustomArray: true,
    supportsTarget: false,
    summary: "Builds a sorted prefix one element at a time by shifting larger sorted elements rightward.",
    complexity: {
      best: "O(n)",
      average: "O(n^2)",
      worst: "O(n^2)",
      space: "O(1)",
      notes: "Fast and adaptive for nearly sorted arrays and small subarrays.",
    },
  },
  {
    id: "merge-sort",
    name: "Merge Sort",
    category: "Sorting",
    supportsCustomArray: true,
    supportsTarget: false,
    summary: "Recursively splits the array in half and merges sorted subarrays back together in linear passes.",
    complexity: {
      best: "O(n log n)",
      average: "O(n log n)",
      worst: "O(n log n)",
      space: "O(n)",
      notes: "Stable divide-and-conquer algorithm with guaranteed worst-case O(n log n) performance.",
    },
  },
  {
    id: "quick-sort",
    name: "Quick Sort",
    category: "Sorting",
    supportsCustomArray: true,
    supportsTarget: false,
    summary: "Partitions elements around a chosen pivot so smaller keys sit left and larger keys sit right.",
    complexity: {
      best: "O(n log n)",
      average: "O(n log n)",
      worst: "O(n^2)",
      space: "O(log n)",
      notes: "Cache-friendly in-place partitioning; stack depth averages O(log n).",
    },
  },
  {
    id: "recursion",
    name: "Recursion (Call Stack)",
    category: "Data Structures & Recursion",
    supportsCustomArray: false,
    supportsTarget: true,
    summary: "Traces recursive factorial(n) call frames pushing onto the stack down to base case and unwinding.",
    complexity: {
      best: "O(n)",
      average: "O(n)",
      worst: "O(n)",
      space: "O(n)",
      notes: "Each recursive call consumes a call-stack frame until the base case (n <= 1) returns.",
    },
  },
  {
    id: "stack",
    name: "Stack (LIFO)",
    category: "Data Structures & Recursion",
    supportsCustomArray: false,
    supportsTarget: false,
    summary: "Demonstrates Last-In, First-Out push, peek, and pop operations on the top of the stack.",
    complexity: {
      best: "O(1)",
      average: "O(1)",
      worst: "O(1)",
      space: "O(n)",
      notes: "Push, Pop, and Peek all run in O(1) constant time.",
    },
  },
  {
    id: "queue",
    name: "Queue (FIFO)",
    category: "Data Structures & Recursion",
    supportsCustomArray: false,
    supportsTarget: false,
    summary: "Demonstrates First-In, First-Out enqueue at the rear and dequeue from the front.",
    complexity: {
      best: "O(1)",
      average: "O(1)",
      worst: "O(1)",
      space: "O(n)",
      notes: "Enqueue and Dequeue execute in O(1) using circular buffers or linked nodes.",
    },
  },
  {
    id: "linked-list",
    name: "Singly Linked List",
    category: "Data Structures & Recursion",
    supportsCustomArray: true,
    supportsTarget: true,
    summary: "Walks head-to-tail node pointers and demonstrates insertion, traversal search, and pointer updates.",
    complexity: {
      best: "O(1)",
      average: "O(n)",
      worst: "O(n)",
      space: "O(n)",
      notes: "Head insertion/deletion is O(1); searching by value or index takes O(n).",
    },
  },
  {
    id: "tree-traversal",
    name: "Binary Tree Traversal",
    category: "Data Structures & Recursion",
    supportsCustomArray: false,
    supportsTarget: false,
    summary: "Compares Inorder, Preorder, Postorder DFS and Level-Order BFS on a balanced binary tree.",
    complexity: {
      best: "O(n)",
      average: "O(n)",
      worst: "O(n)",
      space: "O(h) / O(w)",
      notes: "Visits every node exactly once. DFS space is O(height); BFS space is O(max width).",
    },
  },
];

export type TreeTraversalMode = "inorder" | "preorder" | "postorder" | "bfs";

export const SAMPLE_TREE_NODES: TreeNodeVisual[] = [
  { id: 1, value: 42, x: 50, y: 15, leftId: 2, rightId: 3 },
  { id: 2, value: 24, x: 26, y: 45, leftId: 4, rightId: 5 },
  { id: 3, value: 68, x: 74, y: 45, leftId: 6, rightId: 7 },
  { id: 4, value: 12, x: 14, y: 78 },
  { id: 5, value: 33, x: 38, y: 78 },
  { id: 6, value: 55, x: 62, y: 78 },
  { id: 7, value: 84, x: 86, y: 78 },
];

function baseStep(arr: number[], explanation: string): DsaStep {
  return {
    array: [...arr],
    activeIndices: [],
    comparingIndices: [],
    swappedIndices: [],
    sortedIndices: [],
    foundIndex: null,
    explanation,
  };
}

export function generateDsaSteps(
  algorithmId: DsaAlgorithmId,
  inputArray: number[],
  targetValue: number,
  treeMode: TreeTraversalMode = "inorder"
): DsaStep[] {
  const arr = inputArray.length > 0 ? [...inputArray] : [38, 19, 64, 12, 47, 29, 81];

  switch (algorithmId) {
    case "linear-search": {
      const steps: DsaStep[] = [
        baseStep(arr, `Starting Linear Search for target ${targetValue} at index 0.`),
      ];
      for (let i = 0; i < arr.length; i++) {
        steps.push({
          ...baseStep(arr, `Checking index ${i}: comparing ${arr[i]} with target ${targetValue}.`),
          activeIndices: [i],
          comparingIndices: [i],
          pointerLabels: { [i]: "i" },
        });
        if (arr[i] === targetValue) {
          steps.push({
            ...baseStep(arr, `Match found! Value ${targetValue} located at index ${i} after ${i + 1} comparison(s).`),
            foundIndex: i,
            pointerLabels: { [i]: "found" },
          });
          return steps;
        }
      }
      steps.push(baseStep(arr, `Reached end of array. Target ${targetValue} is not present (returns -1).`));
      return steps;
    }

    case "binary-search": {
      const sorted = [...arr].sort((a, b) => a - b);
      const steps: DsaStep[] = [
        baseStep(sorted, `Prepared sorted array for Binary Search. Searching for target ${targetValue}.`),
      ];
      let low = 0;
      let high = sorted.length - 1;
      while (low <= high) {
        const mid = low + Math.floor((high - low) / 2);
        steps.push({
          ...baseStep(
            sorted,
            `Range [${low}, ${high}] -> midpoint index ${mid} has value ${sorted[mid]}. Comparing against ${targetValue}.`
          ),
          activeIndices: Array.from({ length: high - low + 1 }, (_, k) => low + k),
          comparingIndices: [mid],
          pointerLabels: { [low]: low === mid ? "L/M" : "L", [high]: high === mid ? "M/H" : "H", [mid]: mid === low ? "L/M" : mid === high ? "M/H" : "M" },
        });
        if (sorted[mid] === targetValue) {
          steps.push({
            ...baseStep(sorted, `Found target ${targetValue} at index ${mid}!`),
            foundIndex: mid,
            pointerLabels: { [mid]: "found" },
          });
          return steps;
        }
        if (sorted[mid] < targetValue) {
          steps.push({
            ...baseStep(
              sorted,
              `${sorted[mid]} < ${targetValue}, so target must lie in the right half. Updating low = ${mid + 1}.`
            ),
            activeIndices: Array.from({ length: Math.max(0, high - mid) }, (_, k) => mid + 1 + k),
          });
          low = mid + 1;
        } else {
          steps.push({
            ...baseStep(
              sorted,
              `${sorted[mid]} > ${targetValue}, so target must lie in the left half. Updating high = ${mid - 1}.`
            ),
            activeIndices: Array.from({ length: Math.max(0, mid - low) }, (_, k) => low + k),
          });
          high = mid - 1;
        }
      }
      steps.push(baseStep(sorted, `Search interval exhausted (low > high). Target ${targetValue} not found (-1).`));
      return steps;
    }

    case "bubble-sort": {
      const a = [...arr];
      const n = a.length;
      const sorted: number[] = [];
      const steps: DsaStep[] = [baseStep(a, "Initial unsorted array. Bubble Sort compares adjacent pairs.")];
      for (let i = 0; i < n - 1; i++) {
        let swapped = false;
        for (let j = 0; j < n - 1 - i; j++) {
          steps.push({
            ...baseStep(a, `Pass ${i + 1}: comparing a[${j}]=${a[j]} and a[${j + 1}]=${a[j + 1]}.`),
            comparingIndices: [j, j + 1],
            sortedIndices: [...sorted],
          });
          if (a[j] > a[j + 1]) {
            [a[j], a[j + 1]] = [a[j + 1], a[j]];
            swapped = true;
            steps.push({
              ...baseStep(a, `Swapped ${a[j + 1]} and ${a[j]} because left > right.`),
              swappedIndices: [j, j + 1],
              sortedIndices: [...sorted],
            });
          }
        }
        sorted.unshift(n - 1 - i);
        steps.push({
          ...baseStep(a, `Index ${n - 1 - i} (${a[n - 1 - i]}) is now in its final sorted position.`),
          sortedIndices: [...sorted],
        });
        if (!swapped) {
          const allSorted = Array.from({ length: n }, (_, idx) => idx);
          steps.push({
            ...baseStep(a, "No swaps occurred in this pass — array is sorted early!"),
            sortedIndices: allSorted,
          });
          return steps;
        }
      }
      steps.push({
        ...baseStep(a, "Bubble Sort complete! All elements are sorted ascending."),
        sortedIndices: Array.from({ length: n }, (_, idx) => idx),
      });
      return steps;
    }

    case "selection-sort": {
      const a = [...arr];
      const n = a.length;
      const sorted: number[] = [];
      const steps: DsaStep[] = [baseStep(a, "Starting Selection Sort: repeatedly select the minimum from unsorted suffix.")];
      for (let i = 0; i < n - 1; i++) {
        let minIdx = i;
        for (let j = i + 1; j < n; j++) {
          steps.push({
            ...baseStep(a, `Current min is a[${minIdx}]=${a[minIdx]}. Scanning a[${j}]=${a[j]}.`),
            activeIndices: [minIdx],
            comparingIndices: [j],
            sortedIndices: [...sorted],
            pointerLabels: { [i]: "pos", [minIdx]: "min" },
          });
          if (a[j] < a[minIdx]) {
            minIdx = j;
            steps.push({
              ...baseStep(a, `Found smaller value ${a[minIdx]} at index ${minIdx}. Updating min index.`),
              activeIndices: [minIdx],
              sortedIndices: [...sorted],
              pointerLabels: { [i]: "pos", [minIdx]: "min" },
            });
          }
        }
        if (minIdx !== i) {
          [a[i], a[minIdx]] = [a[minIdx], a[i]];
          steps.push({
            ...baseStep(a, `Swapped minimum ${a[i]} into sorted slot index ${i}.`),
            swappedIndices: [i, minIdx],
            sortedIndices: [...sorted],
          });
        }
        sorted.push(i);
      }
      sorted.push(n - 1);
      steps.push({
        ...baseStep(a, "Selection Sort complete!"),
        sortedIndices: [...sorted],
      });
      return steps;
    }

    case "insertion-sort": {
      const a = [...arr];
      const n = a.length;
      const steps: DsaStep[] = [
        {
          ...baseStep(a, "Index 0 forms a trivially sorted 1-element prefix."),
          sortedIndices: [0],
        },
      ];
      for (let i = 1; i < n; i++) {
        const key = a[i];
        let j = i - 1;
        steps.push({
          ...baseStep(a, `Picking key = ${key} at index ${i} to insert into sorted prefix [0..${i - 1}].`),
          activeIndices: [i],
          sortedIndices: Array.from({ length: i }, (_, k) => k),
          pointerLabels: { [i]: "key" },
        });
        while (j >= 0 && a[j] > key) {
          steps.push({
            ...baseStep(a, `${a[j]} > ${key}: shifting ${a[j]} right from index ${j} to ${j + 1}.`),
            comparingIndices: [j, j + 1],
            sortedIndices: Array.from({ length: i }, (_, k) => k),
          });
          a[j + 1] = a[j];
          j--;
        }
        a[j + 1] = key;
        steps.push({
          ...baseStep(a, `Inserted key ${key} at index ${j + 1}. Prefix [0..${i}] is now sorted.`),
          swappedIndices: [j + 1],
          sortedIndices: Array.from({ length: i + 1 }, (_, k) => k),
        });
      }
      steps.push({
        ...baseStep(a, "Insertion Sort complete!"),
        sortedIndices: Array.from({ length: n }, (_, k) => k),
      });
      return steps;
    }

    case "merge-sort": {
      const a = [...arr];
      const steps: DsaStep[] = [baseStep(a, "Starting Merge Sort: recursively dividing array into halves.")];

      function mergeSortRec(left: number, right: number) {
        if (left >= right) return;
        const mid = left + Math.floor((right - left) / 2);
        steps.push({
          ...baseStep(a, `Dividing subarray [${left}..${right}] at midpoint ${mid}.`),
          activeIndices: Array.from({ length: right - left + 1 }, (_, k) => left + k),
        });
        mergeSortRec(left, mid);
        mergeSortRec(mid + 1, right);

        const leftArr = a.slice(left, mid + 1);
        const rightArr = a.slice(mid + 1, right + 1);
        let i = 0;
        let j = 0;
        let k = left;
        while (i < leftArr.length && j < rightArr.length) {
          steps.push({
            ...baseStep(a, `Merging [${left}..${mid}] and [${mid + 1}..${right}]: comparing ${leftArr[i]} and ${rightArr[j]}.`),
            comparingIndices: [left + i, mid + 1 + j],
          });
          if (leftArr[i] <= rightArr[j]) {
            a[k] = leftArr[i];
            i++;
          } else {
            a[k] = rightArr[j];
            j++;
          }
          steps.push({
            ...baseStep(a, `Placed ${a[k]} into merged position index ${k}.`),
            swappedIndices: [k],
          });
          k++;
        }
        while (i < leftArr.length) {
          a[k] = leftArr[i++];
          steps.push({
            ...baseStep(a, `Copied remaining left element ${a[k]} to index ${k}.`),
            swappedIndices: [k],
          });
          k++;
        }
        while (j < rightArr.length) {
          a[k] = rightArr[j++];
          steps.push({
            ...baseStep(a, `Copied remaining right element ${a[k]} to index ${k}.`),
            swappedIndices: [k],
          });
          k++;
        }
      }

      mergeSortRec(0, a.length - 1);
      steps.push({
        ...baseStep(a, "Merge Sort complete! All segments merged in sorted order."),
        sortedIndices: Array.from({ length: a.length }, (_, idx) => idx),
      });
      return steps;
    }

    case "quick-sort": {
      const a = [...arr];
      const sorted = new Set<number>();
      const steps: DsaStep[] = [baseStep(a, "Starting Quick Sort using Lomuto partitioning around last element pivot.")];

      function partition(low: number, high: number): number {
        const pivot = a[high];
        let i = low - 1;
        steps.push({
          ...baseStep(a, `Partitioning [${low}..${high}] with pivot ${pivot} at index ${high}.`),
          activeIndices: [high],
          sortedIndices: Array.from(sorted),
          pointerLabels: { [high]: "pivot" },
        });
        for (let j = low; j < high; j++) {
          steps.push({
            ...baseStep(a, `Comparing a[${j}]=${a[j]} against pivot ${pivot}.`),
            activeIndices: [high],
            comparingIndices: [j],
            sortedIndices: Array.from(sorted),
            pointerLabels: { [high]: "pivot", [j]: "j" },
          });
          if (a[j] <= pivot) {
            i++;
            if (i !== j) {
              [a[i], a[j]] = [a[j], a[i]];
              steps.push({
                ...baseStep(a, `${a[i]} <= ${pivot}: swapped index ${i} and ${j}.`),
                swappedIndices: [i, j],
                activeIndices: [high],
                sortedIndices: Array.from(sorted),
              });
            }
          }
        }
        [a[i + 1], a[high]] = [a[high], a[i + 1]];
        sorted.add(i + 1);
        steps.push({
          ...baseStep(a, `Placed pivot ${pivot} at its final sorted index ${i + 1}.`),
          swappedIndices: [i + 1, high],
          sortedIndices: Array.from(sorted),
        });
        return i + 1;
      }

      function quickSortRec(low: number, high: number) {
        if (low < high) {
          const p = partition(low, high);
          quickSortRec(low, p - 1);
          quickSortRec(p + 1, high);
        } else if (low === high) {
          sorted.add(low);
        }
      }

      quickSortRec(0, a.length - 1);
      steps.push({
        ...baseStep(a, "Quick Sort complete!"),
        sortedIndices: Array.from({ length: a.length }, (_, idx) => idx),
      });
      return steps;
    }

    case "recursion": {
      const n = Math.min(6, Math.max(2, Math.abs(Math.round(targetValue)) || 4));
      const steps: DsaStep[] = [];
      const stack: CallStackFrame[] = [];

      steps.push({
        ...baseStep([], `Tracing recursive factorial(${n}). Each call pushes a new frame onto the call stack.`),
        callStack: [],
      });

      for (let k = n; k >= 1; k--) {
        if (stack.length > 0) {
          stack[stack.length - 1] = { ...stack[stack.length - 1], status: "waiting" };
        }
        stack.push({
          label: `factorial(${k})`,
          arg: `n = ${k}`,
          status: "active",
        });
        steps.push({
          ...baseStep([], k === 1
            ? `Base case reached: factorial(1) returns 1 immediately.`
            : `Called factorial(${k}) -> waiting for factorial(${k - 1}).`),
          callStack: stack.map((f) => ({ ...f })),
        });
      }

      let acc = 1;
      for (let idx = stack.length - 1; idx >= 0; idx--) {
        const k = n - idx;
        acc = idx === stack.length - 1 ? 1 : acc * k;
        stack[idx] = {
          ...stack[idx],
          status: "returning",
          returnVal: String(acc),
        };
        steps.push({
          ...baseStep([], `Unwinding stack: ${stack[idx].label} returns ${acc}.`),
          callStack: stack.map((f) => ({ ...f })),
        });
        stack.pop();
      }

      steps.push({
        ...baseStep([], `Recursion complete! factorial(${n}) = ${acc}. Call stack is now empty.`),
        callStack: [],
      });
      return steps;
    }

    case "stack": {
      const items: Array<{ id: string; value: number }> = [
        { id: "s1", value: 14 },
        { id: "s2", value: 28 },
      ];
      const steps: DsaStep[] = [
        {
          ...baseStep([], "Initialized Stack with [14, 28]. Top of stack is 28."),
          linearItems: [...items],
          highlightLinearIndex: 1,
        },
      ];
      const ops: Array<{ op: "push" | "pop" | "peek"; val?: number }> = [
        { op: "push", val: 45 },
        { op: "push", val: 72 },
        { op: "peek" },
        { op: "pop" },
        { op: "push", val: 90 },
        { op: "pop" },
      ];
      ops.forEach((action, idx) => {
        if (action.op === "push" && action.val !== undefined) {
          items.push({ id: `s-op-${idx}`, value: action.val });
          steps.push({
            ...baseStep([], `PUSH(${action.val}): Added ${action.val} to the top of the stack in O(1) time.`),
            linearItems: [...items],
            highlightLinearIndex: items.length - 1,
          });
        } else if (action.op === "peek") {
          const top = items[items.length - 1];
          steps.push({
            ...baseStep([], `PEEK(): Top element is ${top?.value ?? "empty"} without removing it.`),
            linearItems: [...items],
            highlightLinearIndex: items.length - 1,
          });
        } else {
          const removed = items.pop();
          steps.push({
            ...baseStep([], `POP(): Removed top element ${removed?.value ?? ""} (Last-In, First-Out).`),
            linearItems: [...items],
            highlightLinearIndex: items.length > 0 ? items.length - 1 : null,
          });
        }
      });
      return steps;
    }

    case "queue": {
      const items: Array<{ id: string; value: number }> = [
        { id: "q1", value: 10 },
        { id: "q2", value: 20 },
      ];
      const steps: DsaStep[] = [
        {
          ...baseStep([], "Initialized Queue with [10, 20]. Front is 10, Rear is 20."),
          linearItems: [...items],
          highlightLinearIndex: 0,
        },
      ];
      const ops: Array<{ op: "enqueue" | "dequeue"; val?: number }> = [
        { op: "enqueue", val: 35 },
        { op: "enqueue", val: 50 },
        { op: "dequeue" },
        { op: "enqueue", val: 65 },
        { op: "dequeue" },
      ];
      ops.forEach((action, idx) => {
        if (action.op === "enqueue" && action.val !== undefined) {
          items.push({ id: `q-op-${idx}`, value: action.val });
          steps.push({
            ...baseStep([], `ENQUEUE(${action.val}): Added ${action.val} at the rear of the queue.`),
            linearItems: [...items],
            highlightLinearIndex: items.length - 1,
          });
        } else {
          const served = items.shift();
          steps.push({
            ...baseStep([], `DEQUEUE(): Removed front element ${served?.value ?? ""} (First-In, First-Out).`),
            linearItems: [...items],
            highlightLinearIndex: items.length > 0 ? 0 : null,
          });
        }
      });
      return steps;
    }

    case "linked-list": {
      const nodes = arr.slice(0, 6).map((v, i) => ({ id: `ll-${i}`, value: v }));
      const steps: DsaStep[] = [
        {
          ...baseStep([], `Singly Linked List initialized with ${nodes.length} nodes. Head points to ${nodes[0]?.value}.`),
          linearItems: [...nodes],
          highlightLinearIndex: 0,
        },
      ];
      for (let i = 0; i < nodes.length; i++) {
        const match = nodes[i].value === targetValue;
        steps.push({
          ...baseStep(
            [],
            match
              ? `Found target ${targetValue} at node #${i} while following next pointers!`
              : `Visiting node #${i} (val=${nodes[i].value}) != ${targetValue}. Advancing curr = curr.next.`
          ),
          linearItems: [...nodes],
          highlightLinearIndex: i,
        });
        if (match) return steps;
      }
      const newVal = targetValue || 99;
      nodes.push({ id: "ll-tail-new", value: newVal });
      steps.push({
        ...baseStep([], `Target not found. Inserted new tail node (${newVal}) and updated previous tail.next pointer.`),
        linearItems: [...nodes],
        highlightLinearIndex: nodes.length - 1,
      });
      return steps;
    }

    case "tree-traversal": {
      const nodeMap = new Map(SAMPLE_TREE_NODES.map((n) => [n.id, n]));
      const steps: DsaStep[] = [
        {
          ...baseStep([], `Starting ${treeMode.toUpperCase()} traversal from root node (42).`),
          treeNodes: SAMPLE_TREE_NODES,
          activeTreeNodeId: 1,
          visitedTreeNodeIds: [],
          traversalOutput: [],
        },
      ];
      const visited: number[] = [];
      const output: number[] = [];

      const recordVisit = (node: TreeNodeVisual, reason: string) => {
        visited.push(node.id);
        output.push(node.value);
        steps.push({
          ...baseStep([], `${reason} Recorded value ${node.value}.`),
          treeNodes: SAMPLE_TREE_NODES,
          activeTreeNodeId: node.id,
          visitedTreeNodeIds: [...visited],
          traversalOutput: [...output],
        });
      };

      const dfs = (id: number | undefined) => {
        if (!id) return;
        const node = nodeMap.get(id);
        if (!node) return;
        if (treeMode === "preorder") {
          recordVisit(node, `Preorder (Root -> Left -> Right): visiting ${node.value}.`);
        }
        if (node.leftId) {
          steps.push({
            ...baseStep([], `Descending to left child of ${node.value}.`),
            treeNodes: SAMPLE_TREE_NODES,
            activeTreeNodeId: node.leftId,
            visitedTreeNodeIds: [...visited],
            traversalOutput: [...output],
          });
          dfs(node.leftId);
        }
        if (treeMode === "inorder") {
          recordVisit(node, `Inorder (Left -> Root -> Right): visiting ${node.value}.`);
        }
        if (node.rightId) {
          steps.push({
            ...baseStep([], `Descending to right child of ${node.value}.`),
            treeNodes: SAMPLE_TREE_NODES,
            activeTreeNodeId: node.rightId,
            visitedTreeNodeIds: [...visited],
            traversalOutput: [...output],
          });
          dfs(node.rightId);
        }
        if (treeMode === "postorder") {
          recordVisit(node, `Postorder (Left -> Right -> Root): visiting ${node.value}.`);
        }
      };

      if (treeMode === "bfs") {
        const q = [1];
        while (q.length > 0) {
          const currId = q.shift()!;
          const node = nodeMap.get(currId);
          if (!node) continue;
          recordVisit(node, `Level-Order BFS dequeued ${node.value}.`);
          if (node.leftId) q.push(node.leftId);
          if (node.rightId) q.push(node.rightId);
        }
      } else {
        dfs(1);
      }

      steps.push({
        ...baseStep([], `${treeMode.toUpperCase()} traversal complete: [${output.join(", ")}].`),
        treeNodes: SAMPLE_TREE_NODES,
        activeTreeNodeId: null,
        visitedTreeNodeIds: [...visited],
        traversalOutput: [...output],
      });
      return steps;
    }
  }
}
