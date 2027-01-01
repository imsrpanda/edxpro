import { VisualStory } from '../types';

export const visualStoriesByTopicId: Record<string, VisualStory> = {
  'big-o-complexity': {
    title: 'The Nested Loop Time Bomb',
    emoji: '⏱️',
    tagline: 'Why O(n²) looks instant on 100 items and melts production on 100,000',
    storyScenario: 'A backend service compares every incoming order ID against every previous order ID using a nested for-loop. Small staging tests pass in 1ms—until Black Friday traffic brings 100,000 rows.',
    theProblemWithoutIt: {
      codeSnippet: 'for (i = 0..n) for (j = i+1..n) // 5 billion checks at n=100k!',
      description: 'Doubling input size quadruples the work.'
    },
    theSolution: {
      codeSnippet: 'const seen = new Set(); // 100k checks total!',
      description: 'Trading O(n) memory drops runtime from 40 seconds to ~8ms.'
    },
    visualSteps: [
      { label: 'O(1) / O(log n)', sublabel: 'Instant even at 1M rows', accent: 'emerald' },
      { label: 'O(n) / O(n log n)', sublabel: 'Healthy linear/sort scaling', accent: 'cyan' },
      { label: 'O(n²)', sublabel: 'Danger past n = 10,000', accent: 'amber' },
      { label: 'O(2ⁿ)', sublabel: 'Requires DP or pruning', accent: 'rose' }
    ],
    realLifeExamples: [
      { icon: '🔍', title: 'Hash Set Dedup', desc: 'Single-pass O(n) duplicate detection.' },
      { icon: '📚', title: 'Binary Search', desc: '30 comparisons across 1 billion sorted items.' }
    ],
    teachingTakeaway: 'Always test algorithms mentally at n = 10⁵ before choosing a nested loop.'
  },
  'sliding-window': {
    title: 'Slide the Frame, Never Re-Sum',
    emoji: '🪟',
    tagline: 'Reuse yesterday’s sum in O(1) instead of rescanning the whole subarray',
    storyScenario: 'An API monitor computes the max error count over every 5-minute window across a day of logs.',
    theProblemWithoutIt: {
      codeSnippet: 'sum(arr.slice(i, i + k)) // Re-adds k-1 elements every step!',
      description: 'Costs O(n × k) wasted additions.'
    },
    theSolution: {
      codeSnippet: 'winSum += nums[r] - nums[r - k]; // Strict O(n)!',
      description: 'Only the entering right element and exiting left element change.'
    },
    visualSteps: [
      { label: 'Expand Right', sublabel: 'Add entering value', accent: 'cyan' },
      { label: 'Check Invariant', sublabel: 'Window valid?', accent: 'amber' },
      { label: 'Shrink Left', sublabel: 'Drop exiting value', accent: 'rose' },
      { label: 'Record Best', sublabel: 'Update max/min', accent: 'emerald' }
    ],
    realLifeExamples: [
      { icon: '🚦', title: 'Rate Limiters', desc: 'Rolling request counts per second.' },
      { icon: '📈', title: 'Moving Averages', desc: 'Real-time streaming telemetry windows.' }
    ],
    teachingTakeaway: 'Each element enters and leaves the window at most once → guaranteed O(n).'
  },
  'binary-search-basics': {
    title: 'Halve a Billion Items in 30 Steps',
    emoji: '🎯',
    tagline: 'Sortedness or monotonicity lets every guess throw away 50% of candidates',
    storyScenario: 'Instead of scanning 1,024 sorted commits one by one, git bisect checks the midpoint and narrows straight to the culprit in 10 steps.',
    theProblemWithoutIt: {
      codeSnippet: 'for (let i = 0; i < n; i++) if (nums[i] === t) return i;',
      description: 'Linear O(n) scans every element on misses.'
    },
    theSolution: {
      codeSnippet: 'const mid = l + Math.floor((r - l) / 2); // O(log n)',
      description: 'Discards half the remaining range every single comparison.'
    },
    visualSteps: [
      { label: 'Compute mid', sublabel: 'Overflow-safe midpoint', accent: 'cyan' },
      { label: 'Compare', sublabel: 'Equal? Too small? Too big?', accent: 'amber' },
      { label: 'Discard Half', sublabel: 'Move left or right past mid', accent: 'purple' },
      { label: 'Converge', sublabel: 'Target found or absent', accent: 'emerald' }
    ],
    realLifeExamples: [
      { icon: '🪵', title: 'git bisect', desc: 'Pinpoint broken commits in O(log n) builds.' },
      { icon: '🗄️', title: 'B-Tree Indexes', desc: 'Locate SQL rows in 3–4 page reads.' }
    ],
    teachingTakeaway: 'Pick one interval convention ([l, r] or [l, r)) and never mix them.'
  },
  'dp-foundations': {
    title: 'Stop Recomputing the Same Subproblem',
    emoji: '🧩',
    tagline: 'One sticky-note cache turns 331 million Fibonacci calls into 40 additions',
    storyScenario: 'Naive recursive fib(40) repeats fib(3) tens of millions of times until memoization or bottom-up tabulation remembers each answer once.',
    theProblemWithoutIt: {
      codeSnippet: 'return fib(n - 1) + fib(n - 2); // Exponential O(2ⁿ)!',
      description: 'Explosion of duplicate subtrees.'
    },
    theSolution: {
      codeSnippet: 'dp[i] = dp[i - 1] + dp[i - 2]; // Linear O(n)!',
      description: 'Every state is computed exactly once.'
    },
    visualSteps: [
      { label: 'Define State', sublabel: 'What does dp[i] represent?', accent: 'cyan' },
      { label: 'Recurrence', sublabel: 'Transition from smaller states', accent: 'purple' },
      { label: 'Base Case', sublabel: 'Seed dp[0], dp[1]', accent: 'amber' },
      { label: 'Tabulate', sublabel: 'Fill bottom-up iteratively', accent: 'emerald' }
    ],
    realLifeExamples: [
      { icon: '📝', title: 'Git Diff', desc: 'Longest Common Subsequence line matching.' },
      { icon: '💸', title: 'Coin Change', desc: 'Optimal minimum denomination packing.' }
    ],
    teachingTakeaway: 'If your recursion tree draws the same box twice, reach for DP.'
  }
};

export function getStoryForTopic(topicId: string, title = '', summary = ''): VisualStory {
  return (
    visualStoriesByTopicId[topicId] ?? {
      title: title || 'Core Pattern Intuition',
      emoji: '🧠',
      tagline: summary || 'Break constraints down to the simplest optimal invariant.',
      storyScenario: summary || 'Model the input constraints first, compare brute force against the optimal pattern, and dry-run edge cases before coding.',
      theProblemWithoutIt: {
        codeSnippet: '// Brute-force nested scan: fails under large n',
        description: 'Recomputes overlapping work without exploiting structure or invariants.'
      },
      theSolution: {
        codeSnippet: '// Optimal invariant: Hash Map / Two Pointers / Binary Search / DP',
        description: 'Cuts redundant work cleanly while keeping auxiliary space intentional.'
      },
      visualSteps: [
        { label: 'Clarify', sublabel: 'Constraints & edge cases', accent: 'cyan' },
        { label: 'Brute Force', sublabel: 'Baseline correctness', accent: 'amber' },
        { label: 'Optimize', sublabel: 'Pick right pattern', accent: 'purple' },
        { label: 'Verify', sublabel: 'Trace small inputs', accent: 'emerald' }
      ],
      realLifeExamples: [
        { icon: '⚡', title: 'Production Scale', desc: 'Handles 10⁵+ records comfortably.' },
        { icon: '🧪', title: 'Edge-Case Proof', desc: 'Empty, single, duplicate & boundary values.' }
      ],
      teachingTakeaway: 'State the invariant in one sentence before writing the first line of code.'
    }
  );
}
