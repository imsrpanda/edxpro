import React from 'react';
import { motion } from 'framer-motion';
import { PlaygroundType } from '../types';

interface TopicArchitectureObjectProps {
  topicId: string;
  playgroundType?: PlaygroundType;
}

export const TopicArchitectureObject: React.FC<TopicArchitectureObjectProps> = ({ playgroundType }) => {
  const mode = playgroundType || 'bigO';

  const config: Record<PlaygroundType, { left: string; mid: string; right: string; title: string }> = {
    bigO: {
      title: 'Complexity & Trade-Off Pipeline',
      left: 'Constraints (n ≤ 10⁵)',
      mid: 'Hash Map / Sort / Bit Tricks',
      right: 'O(n) or O(n log n) Target'
    },
    search: {
      title: 'Binary Search Halving Invariant',
      left: 'Sorted Array / Answer Range',
      mid: 'mid = l + (r - l) / 2',
      right: 'O(log n) Convergence'
    },
    sliding: {
      title: 'Two Pointers & Sliding Window Flow',
      left: 'Contiguous Range [l..r]',
      mid: 'Expand Right · Shrink Left',
      right: 'Single-Pass O(n) Optimum'
    },
    graph: {
      title: 'Tree & Graph Traversal Engine',
      left: 'Adjacency List / Grid / Trie',
      mid: 'BFS Queue · DFS Stack · DSU',
      right: 'Shortest Path / Topo Order'
    },
    dp: {
      title: 'Dynamic Programming State Pipeline',
      left: 'Overlapping Subproblems',
      mid: 'Recurrence + Memo / Table',
      right: 'Polynomial Time · Optimal'
    }
  };

  const flow = config[mode];

  return (
    <div className="rounded-xl border border-slate-800 bg-[#04080d] p-4">
      <div className="text-[11px] font-mono uppercase tracking-wider text-slate-400 mb-3">
        {flow.title}
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 items-center">
        <motion.div
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          className="rounded-lg border border-cyan-500/30 bg-cyan-500/10 p-3 text-center"
        >
          <div className="text-[10px] font-mono text-cyan-400">INPUT / PROBE</div>
          <div className="text-xs font-semibold text-white mt-0.5">{flow.left}</div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="rounded-lg border border-sky-500/30 bg-sky-500/10 p-3 text-center"
        >
          <div className="text-[10px] font-mono text-sky-400">VALIDATOR / ENGINE</div>
          <div className="text-xs font-semibold text-white mt-0.5">{flow.mid}</div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="rounded-lg border border-emerald-500/30 bg-emerald-500/10 p-3 text-center"
        >
          <div className="text-[10px] font-mono text-emerald-400">QUALITY GATE</div>
          <div className="text-xs font-semibold text-white mt-0.5">{flow.right}</div>
        </motion.div>
      </div>
    </div>
  );
};
