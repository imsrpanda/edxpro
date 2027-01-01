import { Chapter } from '../types';

export const ch2LinearSearch: Chapter = {
  id: 'ch2-linear-search',
  number: 2,
  title: 'Linked Lists, Stacks & Binary Search',
  subtitle: 'Pointer Rewiring, Monotonic Stacks & Search-Space Halving',
  description: 'Master pointer-safe linked list edits, LIFO/FIFO structures, monotonic stacks, and bug-free binary search on both arrays and monotonic answer spaces.',
  level: 'Intermediate',
  iconName: 'Search',
  color: '#06b6d4',
  gradient: 'from-cyan-500/20 to-blue-500/20',
  topics: [
    {
      id: 'linked-lists-floyd',
      title: '2.1 — Linked Lists, Dummy Heads & Floyd Cycle Detection',
      subtitle: 'Rewire pointers cleanly without null-reference crashes',
      chapterId: 'ch2-linear-search',
      level: 'Intermediate',
      estimatedMinutes: 20,
      summary: 'Linked lists offer O(1) splices when you already hold a node reference, and dummy sentinel heads eliminate every special case at the list head.',
      realWorldScenarioTitle: 'LRU Cache Doubly Linked List',
      realWorldScenarioDescription: 'Production LRU caches combine a Hash Map with a doubly linked list so moving an accessed item to the front and evicting the tail both run in strict O(1).',
      mentalModelAnalogy: 'A treasure hunt where each clue holds a value and the address of the next clue; a dummy node is a permanent fake starting card.',
      underTheHoodNotes: [
        'Always save next = curr.next before overwriting curr.next during in-place reversal.',
        'Floyd tortoise-and-hare moves slow +1 and fast +2: if a cycle exists, they are guaranteed to meet in O(n) time and O(1) space.',
        'Arrays usually beat linked lists in real hardware due to CPU cache locality.'
      ],
      keyTakeaways: [
        'Use a dummy head whenever the head node itself might be removed or changed.',
        'Fast/slow pointers find both the middle node and cycles in one pass.',
        'Draw 3 boxes on paper before rewiring doubly linked pointers.'
      ],
      codeSample: {
        title: 'Reverse Linked List & Detect Cycle (O(1) Space)',
        description: 'Classic iterative reversal plus Floyd’s tortoise-and-hare algorithm.',
        language: 'ts',
        code: `interface ListNode { val: number; next: ListNode | null; }

export function reverseList(head: ListNode | null): ListNode | null {
  let prev: ListNode | null = null;
  let curr = head;
  while (curr) {
    const next = curr.next; // Save before overwriting!
    curr.next = prev;
    prev = curr;
    curr = next;
  }
  return prev;
}

export function hasCycle(head: ListNode | null): boolean {
  let slow = head;
  let fast = head;
  while (fast && fast.next) {
    slow = slow!.next;
    fast = fast.next.next;
    if (slow === fast) return true;
  }
  return false;
}`
      },
      quiz: [
        {
          id: 'q-ll-1',
          question: 'What is the auxiliary space complexity of Floyd’s cycle detection?',
          options: ['O(n)', 'O(log n)', 'O(1)', 'O(n²)'],
          correctIndex: 2,
          explanation: 'Only two pointer references (slow and fast) are allocated—no visited Set needed.'
        }
      ],
      badgeReward: 'Pointer Surgeon',
      playgroundType: 'search'
    },
    {
      id: 'stacks-queues',
      title: '2.2 — Stacks & Queues: LIFO, FIFO & Circular Buffers',
      subtitle: 'Model nested structure, undo history & task scheduling',
      chapterId: 'ch2-linear-search',
      level: 'Intermediate',
      estimatedMinutes: 16,
      summary: 'Stacks resolve the most-recently-opened task first (LIFO); queues process tasks fairly in arrival order (FIFO).',
      realWorldScenarioTitle: 'Browser Navigation & Parser Validation',
      realWorldScenarioDescription: 'Syntax checkers, undo/redo editors, and call stacks all use LIFO stacks, while print queues, job runners, and BFS use FIFO queues.',
      mentalModelAnalogy: 'A stack is a pile of plates (take from top); a queue is a coffee-shop line (first in, first served).',
      underTheHoodNotes: [
        'In JS/TS, array.shift() is O(n); use a head-index pointer or ring buffer for true O(1) dequeue.',
        'A valid-parentheses stack also catches mismatched nesting order like "([)]".',
        'Two stacks can emulate a FIFO queue in amortized O(1) per operation.'
      ],
      keyTakeaways: [
        'Match opening tokens on a stack whenever structure nests hierarchically.',
        'Avoid O(n) array.shift() inside large BFS loops—track a head index.',
        'Circular buffers bound queue memory cleanly in streaming systems.'
      ],
      codeSample: {
        title: 'Valid Parentheses Checker',
        description: 'Classic LIFO validation handling (), {}, and [] in O(n) time.',
        language: 'ts',
        code: `export function isValidBrackets(s: string): boolean {
  const pairs: Record<string, string> = { ')': '(', '}': '{', ']': '[' };
  const stack: string[] = [];

  for (const ch of s) {
    if (ch in pairs) {
      if (stack.pop() !== pairs[ch]) return false;
    } else {
      stack.push(ch);
    }
  }
  return stack.length === 0;
}`
      },
      quiz: [
        {
          id: 'q-stack-1',
          question: 'Why should you avoid array.shift() inside a large JavaScript BFS queue?',
          options: [
            'shift() mutates the array',
            'shift() re-indexes remaining elements in O(n), turning BFS into O(n²)',
            'shift() does not return undefined',
            'Queues must be sorted'
          ],
          correctIndex: 1,
          explanation: 'Using an integer head index keeps dequeue O(1) instead of shifting the whole array each step.'
        }
      ],
      badgeReward: 'Queue Master',
      playgroundType: 'sliding'
    },
    {
      id: 'monotonic-stack',
      title: '2.3 — Monotonic Stack & Deque',
      subtitle: 'Find Next Greater Element & Sliding Window Maximum in O(n)',
      chapterId: 'ch2-linear-search',
      level: 'Intermediate',
      estimatedMinutes: 22,
      summary: 'A monotonic stack maintains elements in strictly increasing or decreasing order—popping dominated candidates immediately to solve "next greater/smaller" problems in O(n).',
      realWorldScenarioTitle: 'Daily Temperatures & Histogram Rectangles',
      realWorldScenarioDescription: 'Computing how many days until a warmer temperature for every day in a year runs in one clean linear pass by storing unresolved indices on a decreasing stack.',
      mentalModelAnalogy: 'Think of people standing in line looking right for a taller person—anyone shorter than a newcomer is permanently blocked and can leave the waiting stack.',
      underTheHoodNotes: [
        'Store indices on the stack (not raw values) so you can compute distances (i - prevIdx) directly.',
        'Each element is pushed once and popped at most once → strict O(n) amortized runtime.',
        'Monotonic Deque extends this to track sliding window maximum/minimum in O(n).'
      ],
      keyTakeaways: [
        'Reach for a monotonic stack whenever a problem asks for "next greater/smaller element".',
        'Decreasing stack solves Next Greater; increasing stack solves Next Smaller.',
        'The while-pop loop inside the for loop still executes at most n total pops across the whole run.'
      ],
      codeSample: {
        title: 'Daily Temperatures (Decreasing Monotonic Stack)',
        description: 'Stores day indices waiting for their first warmer day.',
        language: 'ts',
        code: `export function dailyTemperatures(temps: number[]): number[] {
  const answer = new Array<number>(temps.length).fill(0);
  const stack: number[] = []; // Indices with strictly decreasing temps

  for (let i = 0; i < temps.length; i++) {
    while (stack.length && temps[i] > temps[stack[stack.length - 1]]) {
      const prevDay = stack.pop()!;
      answer[prevDay] = i - prevDay;
    }
    stack.push(i);
  }
  return answer;
}`
      },
      quiz: [
        {
          id: 'q-mono-1',
          question: 'What is the time complexity of dailyTemperatures despite the nested while loop?',
          options: ['O(n²)', 'O(n log n)', 'O(n)', 'O(1)'],
          correctIndex: 2,
          explanation: 'Each index is pushed onto the stack once and popped at most once, so total operations are ≤ 2n.'
        }
      ],
      badgeReward: 'Stack Strategist',
      playgroundType: 'sliding'
    },
    {
      id: 'binary-search-basics',
      title: '2.4 — Binary Search: Loop Invariants & Bounds',
      subtitle: 'Eliminate half the search space every step with zero off-by-one bugs',
      chapterId: 'ch2-linear-search',
      level: 'Intermediate',
      estimatedMinutes: 18,
      summary: 'Binary search finds targets in sorted arrays in O(log n) — even 1 billion elements take at most 30 comparisons!',
      realWorldScenarioTitle: 'Git Bisect & Log Timestamp Lookups',
      realWorldScenarioDescription: 'Finding the exact commit that broke a build or the first log line past 02:15 UTC cuts hours of linear scanning into a handful of midpoints.',
      mentalModelAnalogy: 'Guessing a secret number between 1 and 1,000,000 by always guessing the middle and eliminating 500,000 options immediately.',
      underTheHoodNotes: [
        'Use mid = left + Math.floor((right - left) / 2) to prevent integer overflow in fixed-width languages (Java/C++).',
        'Pick one consistent boundary convention: closed [left, right] with while (left <= right), or half-open [left, right) for lower_bound.',
        'At 1,000,000,000 items, log2(10⁹) ≈ 30 iterations.'
      ],
      keyTakeaways: [
        'Commit to one loop invariant and stick to it for mid/left/right updates.',
        'Use lower_bound to find the FIRST index where predicate(i) becomes true.',
        'Sortedness or monotonicity is mandatory.'
      ],
      codeSample: {
        title: 'Overflow-Safe Binary Search (Closed Interval)',
        description: 'Clean [left, right] invariant with guaranteed termination.',
        language: 'ts',
        code: `export function binarySearch(nums: number[], target: number): number {
  let left = 0;
  let right = nums.length - 1;

  while (left <= right) {
    const mid = left + Math.floor((right - left) / 2);
    if (nums[mid] === target) return mid;
    if (nums[mid] < target) left = mid + 1;
    else right = mid - 1;
  }
  return -1;
}`
      },
      quiz: [
        {
          id: 'q-bs-1',
          question: 'At most how many comparisons does Binary Search need on 1,024 sorted elements?',
          options: ['10–11', '64', '512', '1024'],
          correctIndex: 0,
          explanation: 'log2(1024) = 10, so binary search finishes in at most 11 checks.'
        }
      ],
      badgeReward: 'Logarithmic Sniper',
      playgroundType: 'search'
    },
    {
      id: 'binary-search-answer-space',
      title: '2.5 — Binary Search on the Answer Space',
      subtitle: 'Turn optimization problems into monotonic yes/no checks',
      chapterId: 'ch2-linear-search',
      level: 'Intermediate',
      estimatedMinutes: 24,
      summary: 'Whenever a problem asks "minimum X such that Y is feasible" and feasibility flips from false → true monotonically, binary search directly over X!',
      realWorldScenarioTitle: 'Sizing Worker Concurrency & Rate Limits',
      realWorldScenarioDescription: 'Finding the minimum processing speed (Koko Eating Bananas, Capacity To Ship Packages, Split Array Largest Sum) runs in O(n log M).',
      mentalModelAnalogy: 'Finding the lowest volume setting where you can hear the speaker across a room by testing middle volumes rather than stepping by 1.',
      underTheHoodNotes: [
        'Pattern: F, F, F, T, T, T → find the first T by setting right = mid when feasible, left = mid + 1 otherwise.',
        'Always verify tight lower/upper bounds (e.g., max(weights) to sum(weights)).',
        'Total runtime is O(cost(canFinish) * log(high - low)).'
      ],
      keyTakeaways: [
        'Look for keywords like "minimum maximum" or "maximum minimum".',
        'Write the greedy canFinish(mid) helper separately—keep it pure and crystal clear.',
        'Half-open while (left < right) converges cleanly to left === right.'
      ],
      codeSample: {
        title: 'Minimum Eating Speed (Binary Search on Answer)',
        description: 'Searches speed k in [1, max(piles)] using a monotonic feasibility check.',
        language: 'ts',
        code: `export function minEatingSpeed(piles: number[], h: number): number {
  let left = 1;
  let right = Math.max(...piles);

  const canFinish = (speed: number) =>
    piles.reduce((hrs, p) => hrs + Math.ceil(p / speed), 0) <= h;

  while (left < right) {
    const mid = left + Math.floor((right - left) / 2);
    if (canFinish(mid)) right = mid;
    else left = mid + 1;
  }
  return left;
}`
      },
      quiz: [
        {
          id: 'q-bsa-1',
          question: 'When can you apply Binary Search on the answer space?',
          options: [
            'Only when the input array is sorted',
            'When the feasibility predicate is monotonic (all false then all true, or vice versa)',
            'Only for integer arrays with positive sums',
            'Only when n < 1000'
          ],
          correctIndex: 1,
          explanation: 'Monotonicity lets you safely discard half of the candidate answers every iteration.'
        }
      ],
      badgeReward: 'Bounds Breaker',
      playgroundType: 'search'
    },
    {
      id: 'sorting-algorithms-deep-dive',
      title: '2.6 — Sorting Algorithms: Quick, Merge, Counting & Radix Sort',
      subtitle: 'Understand stability, in-place partitioning & breaking the O(n log n) wall',
      chapterId: 'ch2-linear-search',
      level: 'Intermediate',
      estimatedMinutes: 24,
      summary: 'Compare comparison-based sorts (Merge Sort, Quick Sort, Timsort) against linear-time non-comparison sorts (Counting & Radix Sort) so you always pick the right trade-off.',
      realWorldScenarioTitle: 'Multi-Key Table Sorting in Browsers & Databases',
      realWorldScenarioDescription: 'Sorting orders first by date and then by customer name requires a STABLE sort (like Timsort / Merge Sort) so tied dates preserve their relative order.',
      mentalModelAnalogy: 'Merge Sort splits a deck evenly and zips sorted halves cleanly; Quick Sort picks a pivot card and tosses smaller left / larger right in place; Counting Sort drops cards straight into numbered buckets.',
      underTheHoodNotes: [
        'Merge Sort guarantees O(n log n) worst-case and is STABLE, but uses O(n) auxiliary space.',
        'Quick Sort is in-place (O(log n) stack) and cache-friendly, but degrades to O(n²) without randomized/median-of-three pivots.',
        'Comparison sorts have an Ω(n log n) lower bound; Counting/Radix Sort achieve O(n + k) when keys are bounded integers.'
      ],
      keyTakeaways: [
        'Use stable sorts (Merge/Timsort) when chaining multiple sort keys or preserving equal-item order.',
        'Always randomize pivots (or use median-of-three) in Quick Sort to avoid worst-case O(n²) on already-sorted input.',
        'Reach for Counting or Radix Sort when sorting small integer ranges or fixed-width keys.'
      ],
      codeSample: {
        title: 'Merge Sort (Guaranteed O(n log n), Stable)',
        description: 'Clean divide-and-conquer implementation using <= to preserve stability.',
        language: 'ts',
        code: `export function mergeSort(arr: number[]): number[] {
  if (arr.length <= 1) return arr;
  const mid = arr.length >> 1;
  const left = mergeSort(arr.slice(0, mid));
  const right = mergeSort(arr.slice(mid));

  const out: number[] = [];
  let i = 0, j = 0;
  while (i < left.length && j < right.length) {
    // <= preserves original order of equal elements (stability!)
    if (left[i] <= right[j]) out.push(left[i++]);
    else out.push(right[j++]);
  }
  return out.concat(left.slice(i), right.slice(j));
}`
      },
      quiz: [
        {
          id: 'q-sort-1',
          question: 'Which sorting algorithm guarantees O(n log n) worst-case time AND stability?',
          options: ['Quick Sort', 'Heap Sort', 'Merge Sort', 'Selection Sort'],
          correctIndex: 2,
          explanation: 'Merge Sort always splits evenly (O(n log n) worst-case) and preserves relative order of ties when merging with <=.'
        }
      ],
      badgeReward: 'Sort Architect',
      playgroundType: 'bigO'
    }
  ]
};
