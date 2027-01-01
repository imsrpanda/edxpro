import { Chapter } from '../types';

export const ch1ArraysHashing: Chapter = {
  id: 'ch1-arrays-hashing',
  number: 1,
  title: 'Complexity, Arrays & Hashing',
  subtitle: 'Big-O, Prefix Sums, Hash Maps, Two Pointers & Sliding Window',
  description: 'Build rock-solid algorithmic intuition by mastering asymptotic analysis, contiguous memory layouts, O(1) hash lookups, two pointers, and sliding windows.',
  level: 'Beginner',
  iconName: 'Layers',
  color: '#8b5cf6',
  gradient: 'from-violet-500/20 to-cyan-500/20',
  topics: [
    {
      id: 'big-o-complexity',
      title: '1.1 — Time & Space Complexity: Big-O & Trade-Offs',
      subtitle: 'Measure how algorithms scale as input size n grows',
      chapterId: 'ch1-arrays-hashing',
      level: 'Beginner',
      estimatedMinutes: 18,
      summary: 'Learn to reason about worst-case and amortized growth rates (O(1), O(log n), O(n), O(n log n), O(n²)) without getting bogged down in hardware-specific milliseconds.',
      realWorldScenarioTitle: 'The 100-Row Demo That Crashed on 100,000 Rows',
      realWorldScenarioDescription: 'A duplicate-checker used nested loops (O(n²)). It finished in 1ms on 100 test rows but froze the Node.js event loop for 40 seconds on 100,000 production rows.',
      mentalModelAnalogy: 'Big-O measures the shape of the growth curve, like comparing how long it takes to find a word in a shuffled pile (O(n)) vs. a dictionary (O(log n)).',
      underTheHoodNotes: [
        'Drop constant factors and lower-order terms: 3n² + 12n + 5 simplifies to O(n²).',
        'Amortized O(1) dynamic array push doubles capacity occasionally so the average cost per append stays constant.',
        'Always analyze auxiliary space separately from input storage (recursion call stacks count!).'
      ],
      keyTakeaways: [
        'O(n²) breaks down rapidly past n ≈ 10⁴–10⁵ in typical interview and production budgets.',
        'Trading O(n) extra memory (a Hash Set) frequently turns O(n²) time into O(n).',
        'Check both time complexity and auxiliary space before shipping.'
      ],
      codeSample: {
        title: 'Duplicate Detection: O(n²) vs. O(n)',
        description: 'Replacing nested loops with a Set drops 100k-item runtime from seconds to milliseconds.',
        language: 'ts',
        code: `// O(n²) time, O(1) space — stalls on large arrays
export function hasDuplicateSlow(nums: number[]): boolean {
  for (let i = 0; i < nums.length; i++) {
    for (let j = i + 1; j < nums.length; j++) {
      if (nums[i] === nums[j]) return true;
    }
  }
  return false;
}

// O(n) time, O(n) space — single pass with Set lookup
export function hasDuplicateFast(nums: number[]): boolean {
  const seen = new Set<number>();
  for (const x of nums) {
    if (seen.has(x)) return true;
    seen.add(x);
  }
  return false;
}`
      },
      quiz: [
        {
          id: 'q-big-o-1',
          question: 'Which complexity grows fastest as n approaches 100,000?',
          options: ['O(n log n)', 'O(n²)', 'O(n)', 'O(log n)'],
          correctIndex: 1,
          explanation: 'O(n²) reaches 10¹⁰ operations at n = 10⁵, orders of magnitude larger than O(n log n) (~1.7×10⁶).'
        }
      ],
      badgeReward: 'Complexity Analyst',
      playgroundType: 'bigO'
    },
    {
      id: 'arrays-prefix-sums',
      title: '1.2 — Arrays, Prefix Sums & In-Place Patterns',
      subtitle: 'Answer range-sum queries in O(1) after O(n) preprocessing',
      chapterId: 'ch1-arrays-hashing',
      level: 'Beginner',
      estimatedMinutes: 20,
      summary: 'Contiguous memory enables O(1) random access by index. Prefix sums convert repeated range sums from O(n) scans into instant O(1) subtractions.',
      realWorldScenarioTitle: 'Analytics Dashboard Range Totals',
      realWorldScenarioDescription: 'Computing daily revenue totals for 50,000 arbitrary [start, end] date ranges took seconds until precomputing a single prefix sum array dropped every query to O(1).',
      mentalModelAnalogy: 'Like a car odometer: distance driven between Mile 120 and Mile 185 is just 185 − 120 without re-driving the road.',
      underTheHoodNotes: [
        'prefix[i] stores the sum of nums[0..i-1], with prefix[0] = 0 to eliminate i === 0 edge cases.',
        'Range sum [l..r] inclusive equals prefix[r + 1] - prefix[l].',
        'Combining prefix sums with a Hash Map solves "Subarray Sum Equals K" even with negative numbers!'
      ],
      keyTakeaways: [
        'Padding prefix arrays with a leading 0 simplifies boundary math cleanly.',
        'Static range-sum queries drop from O(n) per query to O(1).',
        'In-place array writes avoid allocating temporary arrays when mutating is allowed.'
      ],
      codeSample: {
        title: 'Subarray Sum Equals K (Prefix Sum + Map)',
        description: 'Handles negative numbers cleanly in O(n) time where sliding window fails.',
        language: 'ts',
        code: `export function subarraySum(nums: number[], k: number): number {
  const counts = new Map<number, number>([[0, 1]]);
  let prefix = 0;
  let total = 0;

  for (const x of nums) {
    prefix += x;
    total += counts.get(prefix - k) ?? 0;
    counts.set(prefix, (counts.get(prefix) ?? 0) + 1);
  }
  return total;
}`
      },
      quiz: [
        {
          id: 'q-prefix-1',
          question: 'Why do we initialize counts with Map([[0, 1]]) in subarraySum?',
          options: [
            'To skip the first element',
            'To count subarrays starting at index 0 whose sum equals k',
            'To prevent negative keys',
            'To sort the map'
          ],
          correctIndex: 1,
          explanation: 'When prefix === k at some index, prefix - k === 0, matching the empty prefix before index 0.'
        }
      ],
      badgeReward: 'Prefix Pro',
      playgroundType: 'sliding'
    },
    {
      id: 'hash-maps-sets',
      title: '1.3 — Hash Maps & Sets: O(1) Complement Lookups',
      subtitle: 'Frequency counting, grouping anagrams & fast membership tests',
      chapterId: 'ch1-arrays-hashing',
      level: 'Beginner',
      estimatedMinutes: 18,
      summary: 'Hash tables map keys to buckets via a hash function for average O(1) insert, lookup, and delete—the single highest-leverage workhorse in DSA.',
      realWorldScenarioTitle: 'Two-Sum Reconciliation in Ledger Services',
      realWorldScenarioDescription: 'Finding two offsetting transactions that sum to a target amount across 200k records drops from minutes to milliseconds using a complement lookup map.',
      mentalModelAnalogy: 'Like coat-check tickets: instead of searching every jacket on the rack, your ticket number jumps straight to the right hook.',
      underTheHoodNotes: [
        'Average O(1) relies on a low load factor (typically resized at ~0.7–0.75) and good hash distribution.',
        'Hash maps do not preserve sorted key order—use a TreeMap/sorted array if you need range queries.',
        'Choose canonical keys carefully (e.g., 26-int frequency signature vs. sorting strings for Group Anagrams).'
      ],
      keyTakeaways: [
        'Look up complement (target - x) before inserting x to avoid pairing an element with itself.',
        'Use frequency maps to compare anagrams or multisets in O(n).',
        'Sets express membership/deduplication intent more clearly than Map<K, boolean>.'
      ],
      codeSample: {
        title: 'Two Sum in One Single Pass',
        description: 'Finds indices of two numbers summing to target in O(n) time and O(n) space.',
        language: 'ts',
        code: `export function twoSum(nums: number[], target: number): [number, number] {
  const indexByValue = new Map<number, number>();
  for (let i = 0; i < nums.length; i++) {
    const need = target - nums[i];
    if (indexByValue.has(need)) {
      return [indexByValue.get(need)!, i];
    }
    indexByValue.set(nums[i], i);
  }
  return [-1, -1];
}`
      },
      quiz: [
        {
          id: 'q-hash-1',
          question: 'Why check indexByValue.has(need) BEFORE calling indexByValue.set(nums[i], i)?',
          options: [
            'To make the code shorter',
            'To avoid matching an element with itself when target === 2 * nums[i]',
            'To reduce space usage',
            'Maps throw if updated first'
          ],
          correctIndex: 1,
          explanation: 'Checking first guarantees you only match against strictly earlier indices.'
        }
      ],
      badgeReward: 'Hash Tactician',
      playgroundType: 'bigO'
    },
    {
      id: 'two-pointers',
      title: '1.4 — Two Pointers: Convergence & Partitioning',
      subtitle: 'Solve sorted pair sums, palindromes & deduplication in O(1) space',
      chapterId: 'ch1-arrays-hashing',
      level: 'Beginner',
      estimatedMinutes: 20,
      summary: 'Coordinating two indices (left/right moving inward, or slow/fast moving forward) eliminates redundant inner loops with zero extra heap memory.',
      realWorldScenarioTitle: 'In-Place Log Deduplication on Constrained Edge Workers',
      realWorldScenarioDescription: 'Compacting sorted duplicate event timestamps in place using slow/fast pointers avoids allocating a second array inside memory-capped workers.',
      mentalModelAnalogy: 'Two readers scanning a sorted phone book from both ends—if the combined value is too large, step the right reader left; too small, step left right.',
      underTheHoodNotes: [
        'Inward two-pointers require monotonic/sorted ordering (or a greedy elimination invariant like Container With Most Water).',
        'Slow/fast same-direction pointers maintain a clean invariant: nums[0..slow] holds valid kept elements.',
        'Total pointer movements never exceed n, proving strict O(n) runtime.'
      ],
      keyTakeaways: [
        'Always state the pointer invariant before coding ("everything left of slow is unique").',
        'Two pointers shine when you can safely discard an entire half of pairs in O(1).',
        '3Sum reduces to sorting + fixing one index + running Two Pointers on the rest.'
      ],
      codeSample: {
        title: 'Container With Most Water (O(n) Time, O(1) Space)',
        description: 'Moving the shorter wall inward is the only move that can potentially increase area.',
        language: 'ts',
        code: `export function maxArea(heights: number[]): number {
  let left = 0;
  let right = heights.length - 1;
  let best = 0;

  while (left < right) {
    const width = right - left;
    const area = width * Math.min(heights[left], heights[right]);
    best = Math.max(best, area);

    if (heights[left] < heights[right]) left++;
    else right--;
  }
  return best;
}`
      },
      quiz: [
        {
          id: 'q-twoptr-1',
          question: 'In Container With Most Water, why move the pointer at the shorter height?',
          options: [
            'Because width stays constant',
            'Because moving the taller wall can only keep or reduce the limiting height while shrinking width',
            'Because the array is sorted',
            'To keep left < right'
          ],
          correctIndex: 1,
          explanation: 'Area is capped by min(left, right); moving the taller wall cannot raise the minimum height.'
        }
      ],
      badgeReward: 'Pointer Pilot',
      playgroundType: 'sliding'
    },
    {
      id: 'sliding-window',
      title: '1.5 — Sliding Window: Fixed & Dynamic Subarrays',
      subtitle: 'Track contiguous subarray optima in a single linear pass',
      chapterId: 'ch1-arrays-hashing',
      level: 'Beginner',
      estimatedMinutes: 22,
      summary: 'Reuse work from the previous contiguous range by adding the entering element on the right and subtracting the exiting element on the left.',
      realWorldScenarioTitle: 'API Rate-Limit & Rolling Metrics Windows',
      realWorldScenarioDescription: 'Tracking the highest 5-minute error burst across millions of timestamps runs in O(n) by sliding one window instead of re-summing every slice.',
      mentalModelAnalogy: 'A picture frame sliding along a ribbon: when it moves one notch right, only the new square entering and old square leaving change.',
      underTheHoodNotes: [
        'Fixed window (size k): add nums[r], drop nums[r - k] once r >= k.',
        'Dynamic window: expand r every iteration; shrink l in a while loop until the window invariant is valid again.',
        'Classic dynamic sliding window requires non-negative values (or monotonic validity) so shrinking strictly restores validity.'
      ],
      keyTakeaways: [
        'Use Sliding Window for contiguous subarray/substring problems with monotonic constraints.',
        'Each index enters and leaves the window at most once → strict O(n) time.',
        'If negative numbers break monotonicity, switch to Prefix Sum + Hash Map.'
      ],
      codeSample: {
        title: 'Longest Substring Without Repeating Characters',
        description: 'Dynamic window jumps left pointer directly past the previous occurrence.',
        language: 'ts',
        code: `export function lengthOfLongestSubstring(s: string): number {
  const lastSeen = new Map<string, number>();
  let left = 0;
  let best = 0;

  for (let right = 0; right < s.length; right++) {
    const ch = s[right];
    if (lastSeen.has(ch) && lastSeen.get(ch)! >= left) {
      left = lastSeen.get(ch)! + 1;
    }
    lastSeen.set(ch, right);
    best = Math.max(best, right - left + 1);
  }
  return best;
}`
      },
      quiz: [
        {
          id: 'q-window-1',
          question: 'When does a classic dynamic Sliding Window fail for Subarray Sum Equals K?',
          options: [
            'When k is large',
            'When the array contains negative numbers',
            'When the array is short',
            'When all numbers are equal'
          ],
          correctIndex: 1,
          explanation: 'Negative numbers break monotonicity—shrinking left could increase the sum instead of decreasing it.'
        }
      ],
      badgeReward: 'Window Architect',
      playgroundType: 'sliding'
    }
  ]
};
