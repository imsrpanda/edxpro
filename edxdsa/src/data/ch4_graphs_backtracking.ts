import { Chapter } from '../types';

export const ch4GraphsBacktracking: Chapter = {
  id: 'ch4-graphs-backtracking',
  number: 4,
  title: 'Graphs, Union-Find & Backtracking',
  subtitle: 'BFS/DFS, Topological Sort, Dijkstra, DSU & Constraint Pruning',
  description: 'Model networks, dependencies, maps, and search trees cleanly using adjacency lists, shortest-path algorithms, Union-Find, and pruned backtracking.',
  level: 'Advanced',
  iconName: 'Network',
  color: '#f59e0b',
  gradient: 'from-amber-500/20 to-rose-500/20',
  topics: [
    {
      id: 'graph-bfs-dfs',
      title: '4.1 — Graph Representations, BFS & DFS',
      subtitle: 'Adjacency lists, visited sets & grid flood-fill patterns',
      chapterId: 'ch4-graphs-backtracking',
      level: 'Advanced',
      estimatedMinutes: 20,
      summary: 'Real-world graphs are usually sparse, making adjacency lists O(V + E) vastly more efficient than V×V adjacency matrices.',
      realWorldScenarioTitle: 'Social Graphs, Service Dependencies & Flood Fill',
      realWorldScenarioDescription: 'Counting connected islands on a 2D map or finding the fewest hops between two users runs in linear O(V + E) once you track visited nodes.',
      mentalModelAnalogy: 'Walking a maze with a piece of chalk: mark every room the instant you enter so you never loop around the same corridor forever.',
      underTheHoodNotes: [
        'Mark nodes visited WHEN ENQUEUEING (BFS), not when dequeueing, to avoid pushing duplicate copies into the queue.',
        'Grid problems are implicit graphs where each cell has up to 4 neighbors (±1 row, ±1 col).',
        'Time complexity is O(V + E) across both BFS and DFS.'
      ],
      keyTakeaways: [
        'Always maintain a visited Set (or mutate grid cells in place if allowed).',
        'Use BFS for shortest path in unweighted graphs; DFS for connectivity and path exploration.',
        'Prefer adjacency lists for sparse graphs.'
      ],
      codeSample: {
        title: 'Number of Islands (Grid DFS)',
        description: 'Sinks visited land cells to count connected components in O(R × C).',
        language: 'ts',
        code: `export function numIslands(grid: string[][]): number {
  const rows = grid.length, cols = grid[0].length;
  let count = 0;

  function dfs(r: number, c: number) {
    if (r < 0 || c < 0 || r >= rows || c >= cols || grid[r][c] !== '1') return;
    grid[r][c] = '0'; // Mark visited immediately
    dfs(r + 1, c); dfs(r - 1, c); dfs(r, c + 1); dfs(r, c - 1);
  }

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      if (grid[r][c] === '1') { count++; dfs(r, c); }
    }
  }
  return count;
}`
      },
      quiz: [
        {
          id: 'q-graph-1',
          question: 'When should you mark a node visited during BFS?',
          options: [
            'Right when enqueueing it onto the queue',
            'Only after finishing its neighbors',
            'Never on directed graphs',
            'Only when it has degree 1'
          ],
          correctIndex: 0,
          explanation: 'Marking on enqueue prevents the same neighbor from being pushed multiple times by different parents.'
        }
      ],
      badgeReward: 'Graph Explorer',
      playgroundType: 'graph'
    },
    {
      id: 'topological-sort-kahn',
      title: '4.2 — Topological Sort & Kahn’s Algorithm',
      subtitle: 'Order DAG dependencies & detect circular deadlocks cleanly',
      chapterId: 'ch4-graphs-backtracking',
      level: 'Advanced',
      estimatedMinutes: 22,
      summary: 'Kahn’s BFS algorithm repeatedly peels off nodes with indegree 0. If fewer than V nodes are processed, the graph contains a cycle!',
      realWorldScenarioTitle: 'Build Systems, Course Prerequisites & CI/CD DAGs',
      realWorldScenarioDescription: 'Package managers (npm, Bazel, Make) and Terraform compute valid execution orders—and instantly reject circular dependencies—using topological sort.',
      mentalModelAnalogy: 'Completing courses whose prerequisites are already met: every time you finish one, unlock the classes waiting on it.',
      underTheHoodNotes: [
        'Valid topological order exists if and only if the directed graph is a DAG (Directed Acyclic Graph).',
        'Kahn’s algorithm tracks indegree[node] and starts with all nodes having indegree === 0.',
        'If result.length < numNodes, a cycle blocked the remaining nodes.'
      ],
      keyTakeaways: [
        'Use Kahn’s BFS whenever you need dependency ordering OR cycle detection in a directed graph.',
        'Runtime is O(V + E).',
        'Swap the queue for a Min-Heap if lexicographically smallest valid order is required.'
      ],
      codeSample: {
        title: 'Course Schedule Order (Kahn’s Algorithm)',
        description: 'Returns a valid topological order, or [] if a cycle makes ordering impossible.',
        language: 'ts',
        code: `export function findOrder(n: number, prereqs: [number, number][]): number[] {
  const adj: number[][] = Array.from({ length: n }, () => []);
  const indegree = new Array<number>(n).fill(0);

  for (const [course, dep] of prereqs) {
    adj[dep].push(course);
    indegree[course]++;
  }

  const queue: number[] = [];
  for (let i = 0; i < n; i++) if (indegree[i] === 0) queue.push(i);

  const order: number[] = [];
  let head = 0;
  while (head < queue.length) {
    const curr = queue[head++];
    order.push(curr);
    for (const next of adj[curr]) {
      if (--indegree[next] === 0) queue.push(next);
    }
  }
  return order.length === n ? order : [];
}`
      },
      quiz: [
        {
          id: 'q-topo-1',
          question: 'In Kahn’s algorithm, how do you know the directed graph contains a cycle?',
          options: [
            'A node has indegree > 2',
            'The output order contains fewer than n nodes',
            'The queue becomes empty after 1 step',
            'Two nodes share the same outdegree'
          ],
          correctIndex: 1,
          explanation: 'Nodes trapped in a cycle never reach indegree 0, so they are never emitted.'
        }
      ],
      badgeReward: 'DAG Scheduler',
      playgroundType: 'graph'
    },
    {
      id: 'dijkstra-shortest-path',
      title: '4.3 — Shortest Paths: BFS, Dijkstra & Bellman-Ford',
      subtitle: 'Pick the right shortest-path algorithm based on edge weights',
      chapterId: 'ch4-graphs-backtracking',
      level: 'Advanced',
      estimatedMinutes: 24,
      summary: 'Unweighted graphs use BFS; non-negative weighted graphs use Dijkstra with a Min-Heap in O((V + E) log V); negative edge weights require Bellman-Ford.',
      realWorldScenarioTitle: 'GPS Navigation & Network Packet Routing',
      realWorldScenarioDescription: 'Mapping apps and OSPF routers compute lowest-latency routes across weighted road/fiber networks using priority-queue Dijkstra.',
      mentalModelAnalogy: 'Rippling outward from home by exact travel time: the first time you settle a destination from the min-heap, no detour can beat it (when weights ≥ 0).',
      underTheHoodNotes: [
        'Dijkstra breaks if ANY edge weight is negative because an already-settled node could get cheaper later.',
        'Lazy deletion skips stale heap entries with if (dist > best[u]) continue.',
        'Bellman-Ford relaxes all edges V - 1 times (O(V×E)) and detects negative cycles on pass V.'
      ],
      keyTakeaways: [
        'Unweighted → BFS. Non-negative weights → Dijkstra. Negative weights → Bellman-Ford.',
        'Always skip stale priority-queue entries when dist > best[u].',
        'A* speeds up Dijkstra toward a single goal using an admissible heuristic.'
      ],
      codeSample: {
        title: 'Dijkstra Relaxation Pattern',
        description: 'Core edge relaxation logic with stale-entry guard.',
        language: 'ts',
        code: `// Relax edges (u -> v, weight w) after popping smallest [d, u] from MinHeap
if (d > dist[u]) continue; // Skip outdated duplicate heap entry!

for (const [v, w] of adj[u]) {
  const nextDist = d + w;
  if (nextDist < dist[v]) {
    dist[v] = nextDist;
    pq.push([nextDist, v]);
  }
}`
      },
      quiz: [
        {
          id: 'q-dijk-1',
          question: 'When does standard Dijkstra’s algorithm produce incorrect results?',
          options: [
            'On disconnected graphs',
            'When the graph contains negative edge weights',
            'When two paths tie in cost',
            'On directed graphs'
          ],
          correctIndex: 1,
          explanation: 'Greedy settling assumes adding more edges never decreases total path cost.'
        }
      ],
      badgeReward: 'Pathfinder',
      playgroundType: 'graph'
    },
    {
      id: 'union-find-dsu',
      title: '4.4 — Disjoint Set Union (Union-Find)',
      subtitle: 'Near-O(1) dynamic connectivity with path compression & union by rank',
      chapterId: 'ch4-graphs-backtracking',
      level: 'Advanced',
      estimatedMinutes: 20,
      summary: 'Union-Find tracks dynamic connected components across streaming edges in amortized O(α(n)) — practically constant time!',
      realWorldScenarioTitle: 'Network Redundancy & Kruskal’s MST',
      realWorldScenarioDescription: 'Detecting whether adding a fiber link creates a redundant loop (Redundant Connection) or grouping duplicate user accounts merges cleanly with DSU.',
      mentalModelAnalogy: 'Sports teams merging: every player points straight to their team captain, and path compression flattens the chain after every lookup.',
      underTheHoodNotes: [
        'Path compression sets parent[x] = find(parent[x]) during lookup.',
        'Union by size/rank attaches the smaller tree under the larger tree to keep height tiny.',
        'Combining both yields amortized O(α(n)) inverse Ackermann (≤ 4 for all practical n).'
      ],
      keyTakeaways: [
        'DSU returns false from union(u, v) whenever u and v are already connected (cycle detected!).',
        'Ideal for offline/streaming undirected connectivity and Kruskal’s MST.',
        'Only ~15 lines of clean, reusable code.'
      ],
      codeSample: {
        title: 'Disjoint Set Union With Path Compression',
        description: 'Returns false if union detects a cycle between already-connected nodes.',
        language: 'ts',
        code: `export class UnionFind {
  private parent: number[];
  private size: number[];

  constructor(n: number) {
    this.parent = Array.from({ length: n }, (_, i) => i);
    this.size = new Array<number>(n).fill(1);
  }

  find(x: number): number {
    if (this.parent[x] !== x) this.parent[x] = this.find(this.parent[x]);
    return this.parent[x];
  }

  union(a: number, b: number): boolean {
    let ra = this.find(a), rb = this.find(b);
    if (ra === rb) return false; // Already connected -> cycle!
    if (this.size[ra] < this.size[rb]) [ra, rb] = [rb, ra];
    this.parent[rb] = ra;
    this.size[ra] += this.size[rb];
    return true;
  }
}`
      },
      quiz: [
        {
          id: 'q-dsu-1',
          question: 'What does union(a, b) returning false indicate in an undirected graph?',
          options: [
            'Out of bounds index',
            'Nodes a and b are already in the same component (adding the edge forms a cycle)',
            'The graph is disconnected',
            'Path compression failed'
          ],
          correctIndex: 1,
          explanation: 'Connecting two nodes that already share a root creates a cycle.'
        }
      ],
      badgeReward: 'Component Merger',
      playgroundType: 'graph'
    },
    {
      id: 'backtracking-pruning',
      title: '4.5 — Backtracking: Subsets, Permutations & Pruning',
      subtitle: 'Explore decision trees systematically with Choose → Explore → Unchoose',
      chapterId: 'ch4-graphs-backtracking',
      level: 'Advanced',
      estimatedMinutes: 22,
      summary: 'Backtracking enumerates valid combinations cleanly by making one choice, recursing deeper, undoing the choice, and pruning invalid branches early.',
      realWorldScenarioTitle: 'Constraint Solvers, N-Queens & Schedule Generators',
      realWorldScenarioDescription: 'When constraints forbid brute-forcing every configuration, early branch pruning skips millions of doomed subtrees immediately.',
      mentalModelAnalogy: 'Walking a decision tree with a pencil and eraser: sketch a step forward, check if it breaks a rule, and erase it cleanly when backing out.',
      underTheHoodNotes: [
        'Always copy the current path ([...path]) when pushing a finished solution so later pops do not mutate saved results.',
        'Subsets/combinations pass a start index to avoid duplicate orderings ([1,2] vs [2,1]).',
        'Sorting input first lets you skip duplicate candidates and prune when sum > target.'
      ],
      keyTakeaways: [
        'Memorize the 3-step loop: choose → recurse → undo.',
        'Clone [...path] when recording solutions.',
        'Prune impossible branches as early as possible for huge real speedups.'
      ],
      codeSample: {
        title: 'Generate All Subsets (Backtracking)',
        description: 'Canonical choose → explore → unchoose template.',
        language: 'ts',
        code: `export function subsets(nums: number[]): number[][] {
  const result: number[][] = [];
  const path: number[] = [];

  function dfs(start: number) {
    result.push([...path]); // Clone snapshot!
    for (let i = start; i < nums.length; i++) {
      path.push(nums[i]);
      dfs(i + 1);
      path.pop(); // Undo choice
    }
  }

  dfs(0);
  return result;
}`
      },
      quiz: [
        {
          id: 'q-bt-1',
          question: 'Why must you push [...path] instead of path when saving a result in backtracking?',
          options: [
            'Spread syntax sorts the array',
            'Subsequent push/pop calls mutate the same path array, corrupting earlier saved results',
            'TypeScript forbids pushing references',
            'It lowers time complexity'
          ],
          correctIndex: 1,
          explanation: 'Cloning freezes the snapshot of the path at the moment the solution was found.'
        }
      ],
      badgeReward: 'Tree Pruner',
      playgroundType: 'dp'
    },
    {
      id: 'lru-lfu-cache-design',
      title: '4.6 — Advanced Structures: LRU & LFU Cache Design',
      subtitle: 'Combine Hash Maps + Doubly Linked Lists for strict O(1) get & put',
      chapterId: 'ch4-graphs-backtracking',
      level: 'Advanced',
      estimatedMinutes: 25,
      summary: 'An LRU Cache pairs a Hash Map (O(1) key lookup) with a Doubly Linked List (O(1) move-to-front & tail eviction). LFU adds frequency buckets to evict the least-frequently-used key in O(1).',
      realWorldScenarioTitle: 'Redis Eviction, CDN Edge Caches & Browser DNS',
      realWorldScenarioDescription: 'Every high-throughput cache has finite RAM—evicting the Least Recently Used (LRU) or Least Frequently Used (LFU) entry in O(1) keeps hit rates high without tail-latency spikes.',
      mentalModelAnalogy: 'A VIP bookshelf: every time you read a book, place it right at the front; when the shelf fills up, drop the dustiest book sitting at the very back.',
      underTheHoodNotes: [
        'Dummy head & tail sentinel nodes eliminate null checks on every remove() and insertFront() operation.',
        'JavaScript’s built-in Map preserves insertion order, making a clean 15-line LRU possible in JS—though interviews expect the Doubly Linked List design.',
        'LFU tracks freq → DoublyLinkedList plus a minFreq integer pointer so eviction stays strict O(1).'
      ],
      keyTakeaways: [
        'Always store the key inside the linked-list node so tail eviction knows which Hash Map entry to delete.',
        'LRU breaks down on sequential full-table scans (cache pollution); LFU protects hot frequently-read keys.',
        'Keep removeNode(node) and addToFront(node) as tiny pure helper methods.'
      ],
      codeSample: {
        title: 'LRU Cache (O(1) get & put)',
        description: 'Clean insertion-order Map implementation matching the Doubly Linked List invariant.',
        language: 'ts',
        code: `export class LRUCache {
  private map = new Map<number, number>();
  constructor(private capacity: number) {}

  get(key: number): number {
    if (!this.map.has(key)) return -1;
    const val = this.map.get(key)!;
    // Refresh recency: delete & re-insert at the end (most recently used)
    this.map.delete(key);
    this.map.set(key, val);
    return val;
  }

  put(key: number, value: number): void {
    if (this.map.has(key)) this.map.delete(key);
    this.map.set(key, value);
    if (this.map.size > this.capacity) {
      const lruKey = this.map.keys().next().value!;
      this.map.delete(lruKey);
    }
  }
}`
      },
      quiz: [
        {
          id: 'q-lru-1',
          question: 'Which two data structures combine to build an O(1) LRU Cache from scratch?',
          options: [
            'Array + Min-Heap',
            'Hash Map + Doubly Linked List',
            'Stack + Queue',
            'BST + Trie'
          ],
          correctIndex: 1,
          explanation: 'The Hash Map gives O(1) node lookup, while the Doubly Linked List gives O(1) unlink, move-to-front, and tail eviction.'
        }
      ],
      badgeReward: 'Cache Architect',
      playgroundType: 'bigO'
    }
  ]
};
