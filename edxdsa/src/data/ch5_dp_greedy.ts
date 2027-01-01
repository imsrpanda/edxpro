import { Chapter } from '../types';

export const ch5DpGreedy: Chapter = {
  id: 'ch5-dp-greedy',
  number: 5,
  title: 'Dynamic Programming, Greedy & Bit Tricks',
  subtitle: 'Memoization, Tabulation, Interval Scheduling & XOR Patterns',
  description: 'Convert exponential recursion into polynomial DP tables, prove greedy choices with exchange arguments, and wield bitwise operations cleanly.',
  level: 'Master',
  iconName: 'Cpu',
  color: '#f43f5e',
  gradient: 'from-rose-500/20 to-violet-500/20',
  topics: [
    {
      id: 'dp-foundations',
      title: '5.1 — DP Foundations: Memoization vs. Tabulation',
      subtitle: 'Eliminate redundant subproblems to drop O(2ⁿ) down to O(n)',
      chapterId: 'ch5-dp-greedy',
      level: 'Master',
      estimatedMinutes: 22,
      summary: 'Dynamic Programming applies when a problem has overlapping subproblems and optimal substructure—solve each state ONCE and reuse its answer.',
      realWorldScenarioTitle: 'Diff Engines, Route Pricing & Sequence Alignment',
      realWorldScenarioDescription: 'Naive recursive Fibonacci computes fib(40) with ~331 million calls; caching just 40 answers finishes in microseconds!',
      mentalModelAnalogy: 'Writing answers on sticky notes instead of re-deriving 7 + 8 from your fingers every single time you see it.',
      underTheHoodNotes: [
        'Top-down (memoization): natural recursion + cache map; visits only reachable states.',
        'Bottom-up (tabulation): iterative loop filling dp[] from base cases; zero recursion stack overflow risk.',
        'Rolling variables often compress 1D DP space from O(n) down to O(1).'
      ],
      keyTakeaways: [
        'Step 1: Define state clearly ("dp[i] = best answer for first i items").',
        'Step 2: Write the recurrence relation.',
        'Step 3: Set base cases and compress space if only previous k states are needed.'
      ],
      codeSample: {
        title: 'Climbing Stairs: O(2ⁿ) → O(n) Time & O(1) Space',
        description: 'Bottom-up rolling DP avoids recursion overhead completely.',
        language: 'ts',
        code: `export function climbStairs(n: number): number {
  if (n <= 2) return n;
  let prev2 = 1; // ways(1)
  let prev1 = 2; // ways(2)

  for (let i = 3; i <= n; i++) {
    const curr = prev1 + prev2;
    prev2 = prev1;
    prev1 = curr;
  }
  return prev1;
}`
      },
      quiz: [
        {
          id: 'q-dp-1',
          question: 'Which two properties must a problem satisfy for Dynamic Programming to apply?',
          options: [
            'Sorted input and unique elements',
            'Overlapping subproblems and optimal substructure',
            'Negative weights and cycles',
            'Constant auxiliary space'
          ],
          correctIndex: 1,
          explanation: 'Caching only helps when subproblems repeat and optimal sub-solutions combine into the global optimum.'
        }
      ],
      badgeReward: 'DP Initiated',
      playgroundType: 'dp'
    },
    {
      id: 'dp-1d-2d-patterns',
      title: '5.2 — 1D & 2D DP: Coin Change, Knapsack & LCS',
      subtitle: 'Recognize the core state transitions behind most DP interviews',
      chapterId: 'ch5-dp-greedy',
      level: 'Master',
      estimatedMinutes: 26,
      summary: 'Most DP problems reduce to four templates: Linear take/skip (House Robber), Unbounded Knapsack (Coin Change), 0/1 Knapsack, and 2-String grid (LCS / Edit Distance).',
      realWorldScenarioTitle: 'Git Diff (LCS) & Spellcheck (Edit Distance)',
      realWorldScenarioDescription: 'Code diff tools align unchanged lines using Longest Common Subsequence; fuzzy search and typo correction rely on Levenshtein Edit Distance.',
      mentalModelAnalogy: 'Filling a spreadsheet row by row where every cell looks only at the cell above, left, or diagonally up-left.',
      underTheHoodNotes: [
        'Unbounded Knapsack (Coin Change) iterates amount forward; 0/1 Knapsack iterates capacity backward in 1D.',
        'Initialize minimization DP arrays with Infinity (or amount + 1) to avoid overflow or false zeros.',
        '2D LCS dp[i][j] compares text1[i-1] with text2[j-1] using a padded (m+1)×(n+1) grid.'
      ],
      keyTakeaways: [
        'Practice the 4 classic templates rather than memorizing 50 isolated problems.',
        'Pad 2D DP grids by +1 row and column to eliminate index-0 special cases.',
        'Check unreachable sentinel values before returning.'
      ],
      codeSample: {
        title: 'Coin Change (Minimum Coins, Bottom-Up)',
        description: 'Classic unbounded knapsack minimization in O(amount × coins).',
        language: 'ts',
        code: `export function coinChange(coins: number[], amount: number): number {
  const dp = new Array<number>(amount + 1).fill(Infinity);
  dp[0] = 0;

  for (let a = 1; a <= amount; a++) {
    for (const coin of coins) {
      if (a - coin >= 0) {
        dp[a] = Math.min(dp[a], 1 + dp[a - coin]);
      }
    }
  }
  return dp[amount] === Infinity ? -1 : dp[amount];
}`
      },
      quiz: [
        {
          id: 'q-dp2-1',
          question: 'Why does Coin Change NOT work reliably with a greedy largest-coin-first rule?',
          options: [
            'Greedy is too slow',
            'On coins [1, 3, 4] and amount 6, greedy picks 4+1+1 (3 coins) instead of optimal 3+3 (2 coins)',
            'Coins can be negative',
            'Greedy only works for even targets'
          ],
          correctIndex: 1,
          explanation: 'Greedy fails on non-canonical coin systems where a locally largest coin blocks a better combination.'
        }
      ],
      badgeReward: 'DP Grandmaster',
      playgroundType: 'dp'
    },
    {
      id: 'greedy-intervals',
      title: '5.3 — Greedy Algorithms & Interval Scheduling',
      subtitle: 'Sort smartly and prove local choices yield global optima',
      chapterId: 'ch5-dp-greedy',
      level: 'Master',
      estimatedMinutes: 20,
      summary: 'Greedy locks in the best local choice immediately without backtracking—blazingly fast O(n log n), but only valid when an exchange argument holds.',
      realWorldScenarioTitle: 'Meeting Rooms, Calendar Merging & Task Packing',
      realWorldScenarioDescription: 'Merging overlapping calendar blocks sorts by start time; picking the maximum number of non-overlapping meetings sorts by EARLIEST end time.',
      mentalModelAnalogy: 'Booking a conference room: to fit the most talks in one day, always choose the talk that frees the room earliest.',
      underTheHoodNotes: [
        'Merge Intervals: sort by start ascending; extend current end if next.start <= curr.end.',
        'Max Non-Overlapping Intervals: sort by END ascending (finishing earliest maximizes remaining room).',
        'Test greedy hypotheses against a quick counterexample before trusting them!'
      ],
      keyTakeaways: [
        'Interval problems almost always start with sorting (by start OR end time).',
        'Always sanity-check greedy with a small adversarial counterexample.',
        'When greedy fails (like Coin Change [1,3,4]), pivot immediately to DP.'
      ],
      codeSample: {
        title: 'Merge Overlapping Intervals',
        description: 'Sorts by start time and merges overlapping ranges in O(n log n).',
        language: 'ts',
        code: `export function mergeIntervals(intervals: [number, number][]): [number, number][] {
  if (!intervals.length) return [];
  const sorted = [...intervals].sort((a, b) => a[0] - b[0]);
  const merged: [number, number][] = [sorted[0]];

  for (let i = 1; i < sorted.length; i++) {
    const last = merged[merged.length - 1];
    const [start, end] = sorted[i];
    if (start <= last[1]) {
      last[1] = Math.max(last[1], end);
    } else {
      merged.push([start, end]);
    }
  }
  return merged;
}`
      },
      quiz: [
        {
          id: 'q-greedy-1',
          question: 'To maximize the number of non-overlapping intervals you can attend, how should you sort?',
          options: ['By start time ascending', 'By end time ascending', 'By duration descending', 'By start time descending'],
          correctIndex: 1,
          explanation: 'Always picking the interval that finishes earliest leaves the maximum remaining time for future intervals.'
        }
      ],
      badgeReward: 'Interval Optimizer',
      playgroundType: 'bigO'
    },
    {
      id: 'bit-manipulation-strategy',
      title: '5.4 — Bit Manipulation & Problem-Solving Playbook',
      subtitle: 'XOR cancellation, bitmasks & rapid pattern recognition',
      chapterId: 'ch5-dp-greedy',
      level: 'Master',
      estimatedMinutes: 18,
      summary: 'Bitwise operators execute in single CPU cycles—XOR finds unique values in O(1) space, and bitmasks encode compact subset states cleanly.',
      realWorldScenarioTitle: 'Permission Flags, Feature Masks & Parity Checks',
      realWorldScenarioDescription: 'Linux file permissions (rwx = 4|2|1), database bitmaps, and Bloom filters pack dozens of boolean flags into a single integer.',
      mentalModelAnalogy: 'A row of light switches inside one integer: flip with XOR (^), inspect with AND (&), turn on with OR (|).',
      underTheHoodNotes: [
        'x ^ x = 0 and x ^ 0 = x (XOR is commutative and associative).',
        'n & (n - 1) clears the lowest set bit — used for O(1) power-of-two checks and fast popcount loops.',
        'Interview playbook: Clarify constraints → Brute force → Identify bottleneck → Pick pattern → Dry run edge cases.'
      ],
      keyTakeaways: [
        'Single Number (every other element appears twice) reduces to one XOR loop in O(1) space.',
        'n > 0 && (n & (n - 1)) === 0 checks if n is a power of two.',
        'Always verify empty input, single element, duplicates, and negative numbers.'
      ],
      codeSample: {
        title: 'Single Number & Power of Two (O(1) Space)',
        description: 'Classic CPU-level bitwise idioms.',
        language: 'ts',
        code: `export function singleNumber(nums: number[]): number {
  let acc = 0;
  for (const x of nums) acc ^= x; // Pairs cancel: a ^ a = 0
  return acc;
}

export function isPowerOfTwo(n: number): boolean {
  return n > 0 && (n & (n - 1)) === 0;
}`
      },
      quiz: [
        {
          id: 'q-bit-1',
          question: 'What does n & (n - 1) do for any positive integer n?',
          options: [
            'Doubles n',
            'Clears the lowest set (1) bit of n',
            'Inverts every bit of n',
            'Checks if n is odd'
          ],
          correctIndex: 1,
          explanation: 'Subtracting 1 flips the lowest 1-bit to 0 and all trailing 0s to 1; ANDing removes that single bit.'
        }
      ],
      badgeReward: 'DSA Master',
      playgroundType: 'bigO'
    },
    {
      id: 'segment-fenwick-trees-bit',
      title: '5.5 — Range Query Trees: Segment Tree & Fenwick Tree (BIT)',
      subtitle: 'Handle dynamic point updates AND range sums/min/max in O(log n)',
      chapterId: 'ch5-dp-greedy',
      level: 'Master',
      estimatedMinutes: 26,
      summary: 'Prefix sums break when the underlying array updates frequently (O(n) rebuild). Fenwick Trees (Binary Indexed Trees) and Segment Trees support BOTH updates and range queries in O(log n)!',
      realWorldScenarioTitle: 'Live Leaderboards & Real-Time Financial Risk Windows',
      realWorldScenarioDescription: 'Computing live cumulative volumes across arbitrary time ranges while processing thousands of price ticks per second demands O(log n) update + O(log n) query.',
      mentalModelAnalogy: 'A tournament summary board where each parent node summarizes its children: updating one leaf only requires updating the log(n) ancestors above it.',
      underTheHoodNotes: [
        'Fenwick Tree (BIT) uses 1-based indexing and the bit trick i & -i (lowest set bit) to jump between responsibility ranges.',
        'Fenwick Tree excels for invertible operations (sums, XOR) in ~15 lines and O(n) space.',
        'Segment Tree generalizes to non-invertible queries (range min, max, GCD) and supports lazy propagation for range updates.'
      ],
      keyTakeaways: [
        'Static array → Prefix Sums (O(1) query). Dynamic updates + sums → Fenwick Tree. Range min/max/updates → Segment Tree.',
        'Remember Fenwick Tree (BIT) is ALWAYS 1-indexed so i += i & -i terminates cleanly.',
        'Range sum [l..r] in BIT equals prefix(r) - prefix(l - 1).'
      ],
      codeSample: {
        title: 'Fenwick Tree / Binary Indexed Tree (O(log n))',
        description: 'Compact 1-indexed BIT supporting point updates and prefix/range sums.',
        language: 'ts',
        code: `export class FenwickTree {
  private bit: number[];
  constructor(private n: number) {
    this.bit = new Array<number>(n + 1).fill(0);
  }

  // 1-indexed: add delta to position idx in O(log n)
  update(idx: number, delta: number): void {
    for (let i = idx; i <= this.n; i += i & -i) {
      this.bit[i] += delta;
    }
  }

  // Sum of [1..idx] in O(log n)
  queryPrefix(idx: number): number {
    let sum = 0;
    for (let i = idx; i > 0; i -= i & -i) {
      sum += this.bit[i];
    }
    return sum;
  }

  rangeSum(l: number, r: number): number {
    return this.queryPrefix(r) - this.queryPrefix(l - 1);
  }
}`
      },
      quiz: [
        {
          id: 'q-bitree-1',
          question: 'When should you choose a Segment Tree over a Fenwick Tree (BIT)?',
          options: [
            'When the array never changes',
            'When you need non-invertible range queries like range minimum/maximum or lazy range updates',
            'When you want fewer lines of code for simple prefix sums',
            'Only for sorted arrays'
          ],
          correctIndex: 1,
          explanation: 'Prefix subtraction fails for min/max because they are not invertible; Segment Trees handle them natively in O(log n).'
        }
      ],
      badgeReward: 'Range Query Titan',
      playgroundType: 'dp'
    }
  ]
};
