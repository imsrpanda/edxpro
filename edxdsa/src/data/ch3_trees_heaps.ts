import { Chapter } from '../types';

export const ch3TreesHeaps: Chapter = {
  id: 'ch3-trees-heaps',
  number: 3,
  title: 'Trees, Heaps, Tries & Recursion',
  subtitle: 'Hierarchical Structures, Top-K Priority Queues & Prefix Search',
  description: 'Think recursively about subtrees, traverse binary trees with DFS/BFS, enforce BST invariants, extract Top-K streams with heaps, and build fast autocomplete tries.',
  level: 'Intermediate',
  iconName: 'GitBranch',
  color: '#10b981',
  gradient: 'from-emerald-500/20 to-cyan-500/20',
  topics: [
    {
      id: 'recursion-call-stack',
      title: '3.1 — Recursion & Call Stacks: Base Cases & State Trees',
      subtitle: 'Decompose complex trees and nested data cleanly without stack overflow',
      chapterId: 'ch3-trees-heaps',
      level: 'Intermediate',
      estimatedMinutes: 18,
      summary: 'Every recursive function decomposes a problem into a smaller identical subproblem plus a base case that stops the call stack from overflowing.',
      realWorldScenarioTitle: 'Nested JSON, File Systems & DOM Walks',
      realWorldScenarioDescription: 'Traversing arbitrary-depth folder trees, React component hierarchies, or AST syntax nodes maps naturally onto recursive DFS.',
      mentalModelAnalogy: 'Russian nesting dolls: open one doll at a time until you hit the smallest solid doll (base case), then reassemble on the way back up.',
      underTheHoodNotes: [
        'Space complexity of recursion equals the maximum call-stack depth (O(h) for trees, O(n) worst case for skewed trees).',
        'JS/Python call stacks typically limit depth around 1,000–10,000 frames—convert deep linear chains to iteration.',
        'Always verify progress strictly shrinks toward the base case.'
      ],
      keyTakeaways: [
        'Write the base case first before the recursive calls.',
        'Trust the recursive contract: assume f(child) returns the correct answer for the subtree.',
        'Guard against stack overflow on skewed/unbounded real-world trees.'
      ],
      codeSample: {
        title: 'Max Depth of Binary Tree',
        description: 'Pure recursive trust in subtree results in 3 lines.',
        language: 'ts',
        code: `interface TreeNode { val: number; left: TreeNode | null; right: TreeNode | null; }

export function maxDepth(root: TreeNode | null): number {
  if (!root) return 0; // Base case: empty tree has depth 0
  return 1 + Math.max(maxDepth(root.left), maxDepth(root.right));
}`
      },
      quiz: [
        {
          id: 'q-rec-1',
          question: 'What is the auxiliary space complexity of recursive maxDepth on a balanced tree of n nodes?',
          options: ['O(1)', 'O(log n)', 'O(n)', 'O(n²)'],
          correctIndex: 1,
          explanation: 'Maximum call-stack depth equals tree height h, which is O(log n) for a balanced tree.'
        }
      ],
      badgeReward: 'Stack Unwinder',
      playgroundType: 'graph'
    },
    {
      id: 'tree-dfs-bfs',
      title: '3.2 — Binary Tree Traversals: DFS & Level-Order BFS',
      subtitle: 'Choose Preorder, Inorder, Postorder, or Queue-based BFS deliberately',
      chapterId: 'ch3-trees-heaps',
      level: 'Intermediate',
      estimatedMinutes: 20,
      summary: 'DFS dives deep along branches (Pre/In/Post-order); BFS explores level by level using a FIFO queue—ideal for shortest path depth or right-side view.',
      realWorldScenarioTitle: 'Org-Chart Depth & UI Layout Rendering',
      realWorldScenarioDescription: 'Printing a directory tree uses Preorder; validating sorted BST output uses Inorder; freeing resources/evaluating expression trees uses Postorder; level-by-level snapshots use BFS.',
      mentalModelAnalogy: 'DFS explores one hallway all the way to the dead end before backtracking; BFS sweeps floor by floor.',
      underTheHoodNotes: [
        'Inorder traversal of a valid Binary Search Tree yields values in strictly ascending sorted order.',
        'Snapshot const levelSize = queue.length at the start of each BFS loop iteration to separate levels cleanly.',
        'Every node is visited once → O(n) time.'
      ],
      keyTakeaways: [
        'Use BFS for minimum depth, level averages, or zigzag order.',
        'Use Postorder when a parent depends on answers computed from both children (e.g., Diameter, LCA).',
        'Use Preorder when serializing/cloning tree structure from root down.'
      ],
      codeSample: {
        title: 'Level-Order BFS Traversal',
        description: 'Processes one level at a time cleanly using a head-indexed queue.',
        language: 'ts',
        code: `export function levelOrder(root: TreeNode | null): number[][] {
  if (!root) return [];
  const levels: number[][] = [];
  const queue: TreeNode[] = [root];
  let head = 0;

  while (head < queue.length) {
    const size = queue.length - head;
    const row: number[] = [];
    for (let i = 0; i < size; i++) {
      const node = queue[head++];
      row.push(node.val);
      if (node.left) queue.push(node.left);
      if (node.right) queue.push(node.right);
    }
    levels.push(row);
  }
  return levels;
}`
      },
      quiz: [
        {
          id: 'q-trav-1',
          question: 'Which traversal visits a valid Binary Search Tree in sorted ascending order?',
          options: ['Preorder', 'Inorder', 'Postorder', 'Level-order BFS'],
          correctIndex: 1,
          explanation: 'Inorder visits Left → Root → Right, producing ascending sorted keys in a BST.'
        }
      ],
      badgeReward: 'Tree Navigator',
      playgroundType: 'graph'
    },
    {
      id: 'bst-validation-lca',
      title: '3.3 — Binary Search Trees: Validation & Lowest Common Ancestor',
      subtitle: 'Enforce global min/max bounds, not just immediate child comparisons',
      chapterId: 'ch3-trees-heaps',
      level: 'Intermediate',
      estimatedMinutes: 20,
      summary: 'A valid BST requires every node in the left subtree to be strictly less than the root (and right subtree strictly greater)—checked cleanly by passing (low, high) bounds down.',
      realWorldScenarioTitle: 'Database Range Indexes & Hierarchical Routing',
      realWorldScenarioDescription: 'Balanced search trees (B-Trees / Red-Black Trees) power SQL indexes and ordered maps by maintaining O(log n) search, insert, and range scans.',
      mentalModelAnalogy: 'Like a tournament bracket where every contestant on the left side must stay below the root seed—even great-grandchildren.',
      underTheHoodNotes: [
        'Checking only node.left.val < node.val < node.right.val misses deep ancestor violations!',
        'Unbalanced BSTs degrade to O(n) linked lists on sorted inserts—real engines use self-balancing AVL/Red-Black/B-Trees.',
        'BST LCA walks down from root: split point where p and q diverge is the LCA in O(h) time.'
      ],
      keyTakeaways: [
        'Always pass global (min, max) bounds when validating a BST.',
        'Use BST ordering to prune half the tree on search/LCA problems.',
        'Remember real DB indexes use B-Trees for disk-page locality.'
      ],
      codeSample: {
        title: 'Validate BST With Global Bounds',
        description: 'Catches deep subtree violations that local child checks miss.',
        language: 'ts',
        code: `export function isValidBST(
  node: TreeNode | null,
  min = -Infinity,
  max = Infinity
): boolean {
  if (!node) return true;
  if (node.val <= min || node.val >= max) return false;
  return (
    isValidBST(node.left, min, node.val) &&
    isValidBST(node.right, node.val, max)
  );
}`
      },
      quiz: [
        {
          id: 'q-bst-1',
          question: 'Why is checking only left.val < node.val < right.val insufficient to validate a BST?',
          options: [
            'It skips duplicate keys',
            'A deeper node in the right subtree of a left child could still exceed an ancestor root',
            'It fails on single-node trees',
            'It runs in O(n²)'
          ],
          correctIndex: 1,
          explanation: 'Every node must obey bounds inherited from ALL ancestors, not just its immediate parent.'
        }
      ],
      badgeReward: 'BST Guardian',
      playgroundType: 'graph'
    },
    {
      id: 'heaps-priority-queues',
      title: '3.4 — Heaps & Priority Queues: Top-K & Streaming Median',
      subtitle: 'Extract min/max in O(log n) without sorting the entire dataset',
      chapterId: 'ch3-trees-heaps',
      level: 'Intermediate',
      estimatedMinutes: 22,
      summary: 'A binary heap maintains partial order (parent ≤ children for min-heap) inside a compact array, enabling O(1) peek, O(log n) push/pop, and O(n) heapify.',
      realWorldScenarioTitle: 'Task Schedulers, Dijkstra & Top-K Analytics',
      realWorldScenarioDescription: 'Finding the top 10 highest-latency endpoints across 10 million log lines uses a size-10 min-heap in O(n log 10) instead of sorting all 10 million rows.',
      mentalModelAnalogy: 'An ER triage desk: the most urgent patient always sits at the front without sorting every patient in the waiting room by exact birth date.',
      underTheHoodNotes: [
        'For 0-indexed heap array: parent = Math.floor((i - 1) / 2), left = 2*i + 1, right = 2*i + 2.',
        'Building a heap bottom-up (heapify) takes O(n), faster than n repeated O(log n) pushes.',
        'Top-K Largest uses a MIN-heap of size K so the smallest of the top K sits ready for instant eviction.'
      ],
      keyTakeaways: [
        'Use a Min-Heap of size K for Top-K Largest (evict smallest when size > K).',
        'Two heaps (Max-Heap lower half + Min-Heap upper half) track a live streaming median in O(log n).',
        'Heaps are mandatory for fast Dijkstra shortest path.'
      ],
      codeSample: {
        title: 'Compact Min-Heap Implementation (TypeScript)',
        description: 'Reusable O(log n) push/pop binary heap without external packages.',
        language: 'ts',
        code: `export class MinHeap {
  private data: number[] = [];

  get size() { return this.data.length; }
  peek() { return this.data[0]; }

  push(val: number) {
    this.data.push(val);
    let i = this.data.length - 1;
    while (i > 0) {
      const p = (i - 1) >> 1;
      if (this.data[p] <= this.data[i]) break;
      [this.data[p], this.data[i]] = [this.data[i], this.data[p]];
      i = p;
    }
  }

  pop(): number | undefined {
    if (!this.data.length) return undefined;
    const top = this.data[0];
    const last = this.data.pop()!;
    if (this.data.length) {
      this.data[0] = last;
      let i = 0;
      while (true) {
        let smallest = i;
        const l = i * 2 + 1, r = i * 2 + 2;
        if (l < this.data.length && this.data[l] < this.data[smallest]) smallest = l;
        if (r < this.data.length && this.data[r] < this.data[smallest]) smallest = r;
        if (smallest === i) break;
        [this.data[i], this.data[smallest]] = [this.data[smallest], this.data[i]];
        i = smallest;
      }
    }
    return top;
  }
}`
      },
      quiz: [
        {
          id: 'q-heap-1',
          question: 'Which heap keeps the K largest elements in a stream with O(n log K) time?',
          options: ['Max-Heap of size n', 'Min-Heap of size K', 'Max-Heap of size K', 'Sorted array'],
          correctIndex: 1,
          explanation: 'A Min-Heap of size K exposes the smallest of the top K candidates at the root for O(log K) eviction.'
        }
      ],
      badgeReward: 'Heap Engineer',
      playgroundType: 'bigO'
    },
    {
      id: 'tries-prefix-trees',
      title: '3.5 — Tries (Prefix Trees): Autocomplete & Word Search',
      subtitle: 'Lookup keys in O(L) time independent of total dictionary size',
      chapterId: 'ch3-trees-heaps',
      level: 'Intermediate',
      estimatedMinutes: 18,
      summary: 'A Trie shares common string prefixes along root-to-node paths, making prefix queries (startsWith) run in O(prefix length) regardless of millions of stored words.',
      realWorldScenarioTitle: 'Search-As-You-Type & URL Router Matching',
      realWorldScenarioDescription: 'IDE autocomplete, phone contact prefixes, and IP longest-prefix routing all rely on Trie / Radix Tree prefix sharing.',
      mentalModelAnalogy: 'A branching dictionary outline where all words starting with "re-" share the exact same r → e hallway.',
      underTheHoodNotes: [
        'Each node stores children (Map<char, TrieNode> or fixed 26-slot array) plus an isEnd boolean flag.',
        'Insert, search, and startsWith all run in O(L) where L is word length.',
        'Tries use more RAM than hash sets—Radix/compressed tries collapse single-child chains.'
      ],
      keyTakeaways: [
        'Use a Trie whenever you need fast prefix matching or backtracking pruning (Word Search II).',
        'Distinguish exact word matches (isEnd === true) from mere prefixes.',
        'Radix trees optimize memory in real routers and Redis/HTTP frameworks.'
      ],
      codeSample: {
        title: 'Clean TypeScript Trie',
        description: 'Supports insert, exact search, and startsWith in O(L).',
        language: 'ts',
        code: `class TrieNode {
  children = new Map<string, TrieNode>();
  isEnd = false;
}

export class Trie {
  private root = new TrieNode();

  insert(word: string) {
    let curr = this.root;
    for (const ch of word) {
      if (!curr.children.has(ch)) curr.children.set(ch, new TrieNode());
      curr = curr.children.get(ch)!;
    }
    curr.isEnd = true;
  }

  private walk(prefix: string): TrieNode | null {
    let curr = this.root;
    for (const ch of prefix) {
      const next = curr.children.get(ch);
      if (!next) return null;
      curr = next;
    }
    return curr;
  }

  search(word: string) { return Boolean(this.walk(word)?.isEnd); }
  startsWith(prefix: string) { return this.walk(prefix) !== null; }
}`
      },
      quiz: [
        {
          id: 'q-trie-1',
          question: 'What is the time complexity of startsWith("pre") on a Trie storing 1,000,000 words?',
          options: ['O(1,000,000)', 'O(log 1,000,000)', 'O(3) — proportional only to prefix length', 'O(n²)'],
          correctIndex: 2,
          explanation: 'Trie prefix lookup walks exactly one node per character in the query prefix.'
        }
      ],
      badgeReward: 'Prefix Builder',
      playgroundType: 'graph'
    },
    {
      id: 'string-matching-kmp-rabin-karp',
      title: '3.6 — String Matching: KMP & Rabin-Karp Rolling Hash',
      subtitle: 'Find substrings in O(n + m) without backtracking over text characters',
      chapterId: 'ch3-trees-heaps',
      level: 'Intermediate',
      estimatedMinutes: 24,
      summary: 'Naive substring search backtracks on every mismatch for O(n × m). KMP precomputes a Longest Prefix-Suffix (LPS) table, while Rabin-Karp slides a rolling hash in linear average time.',
      realWorldScenarioTitle: 'Log Scanning, Plagiarism Detection & DNA Matching',
      realWorldScenarioDescription: 'Searching a 100 MB repetitive log stream for a signature like "aaabaaac" triggers worst-case backtracking in naive loops—KMP scans every byte strictly once.',
      mentalModelAnalogy: 'KMP is like bookmarking the furthest matching prefix you already verified so when a letter mismatches, you slide the pattern forward without re-reading the book.',
      underTheHoodNotes: [
        'KMP LPS[i] stores the length of the longest proper prefix of pattern[0..i] that is also a suffix.',
        'Rabin-Karp computes a polynomial rolling hash modulo a large prime; verify exact characters on hash hits to guard against collisions.',
        'KMP guarantees worst-case O(n + m) time and O(m) space; Rabin-Karp shines for multi-pattern search.'
      ],
      keyTakeaways: [
        'Never re-scan text index i backward in KMP—only fall back pattern index j = lps[j - 1].',
        'Use Rabin-Karp rolling hashes when searching for many patterns of the same length simultaneously.',
        'Always double-check substring equality on a Rabin-Karp hash match (false-positive collision safety).'
      ],
      codeSample: {
        title: 'KMP Substring Search (O(n + m))',
        description: 'Builds the LPS fallback table and finds the first match index without backtracking.',
        language: 'ts',
        code: `export function kmpSearch(text: string, pattern: string): number {
  if (!pattern) return 0;
  const lps = new Array<number>(pattern.length).fill(0);

  for (let i = 1, len = 0; i < pattern.length; ) {
    if (pattern[i] === pattern[len]) lps[i++] = ++len;
    else if (len > 0) len = lps[len - 1];
    else lps[i++] = 0;
  }

  for (let i = 0, j = 0; i < text.length; ) {
    if (text[i] === pattern[j]) {
      i++; j++;
      if (j === pattern.length) return i - j;
    } else if (j > 0) {
      j = lps[j - 1];
    } else {
      i++;
    }
  }
  return -1;
}`
      },
      quiz: [
        {
          id: 'q-kmp-1',
          question: 'What is the worst-case time complexity of KMP substring search on text length n and pattern length m?',
          options: ['O(n × m)', 'O(n + m)', 'O(n log m)', 'O(m²)'],
          correctIndex: 1,
          explanation: 'The text pointer never moves backward, and the LPS table is built in O(m), yielding guaranteed O(n + m).'
        }
      ],
      badgeReward: 'Pattern Matcher',
      playgroundType: 'sliding'
    }
  ]
};
