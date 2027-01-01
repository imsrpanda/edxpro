import React, { useState, useEffect, useRef } from 'react';
import { X, Copy, Check, Network } from 'lucide-react';
import { sounds } from '../utils/sound';

interface CheatSheetModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const sections = [
  {
    title: 'Big-O & Arrays / Hashing',
    items: [
      { cmd: 'O(1) < O(log n) < O(n) < O(n log n) < O(n²) < O(2ⁿ)', desc: 'Golden growth order — avoid O(n²) past n ≈ 10⁴' },
      { cmd: 'rangeSum(l, r) = prefix[r + 1] - prefix[l]', desc: 'O(1) static subarray sums with leading 0 pad' },
      { cmd: 'need = target - x; check map BEFORE set', desc: 'Prevent self-pairing in Two Sum / complement lookups' },
      { cmd: 'while (valid fails) shrink left++', desc: 'Dynamic sliding window invariant (non-negative monotonic)' }
    ]
  },
  {
    title: 'Binary Search & Monotonic Stack',
    items: [
      { cmd: 'mid = l + Math.floor((r - l) / 2)', desc: 'Overflow-safe midpoint calculation' },
      { cmd: 'F, F, F, T, T -> if (ok(mid)) r = mid; else l = mid + 1', desc: 'Binary Search on Answer Space (first feasible T)' },
      { cmd: 'while (stack.length && val > nums[top]) pop()', desc: 'Decreasing stack solves Next Greater Element in O(n)' },
      { cmd: 'slow = slow.next; fast = fast.next.next', desc: 'Floyd cycle detection & middle node in O(1) space' }
    ]
  },
  {
    title: 'Trees, Heaps & Graphs',
    items: [
      { cmd: 'isValidBST(node, min, max)', desc: 'Enforce ancestor bounds across entire subtrees' },
      { cmd: 'Top-K Largest => Min-Heap of size K', desc: 'Evict smallest candidate in O(n log K)' },
      { cmd: 'Unweighted: BFS | Weights ≥ 0: Dijkstra | Neg: Bellman-Ford', desc: 'Choose shortest-path algorithm by edge weights' },
      { cmd: 'Kahn BFS: indegree === 0 | order.length < n => cycle', desc: 'Topological sort & DAG cycle detection in O(V + E)' }
    ]
  },
  {
    title: 'DP, Greedy & Bit Tricks',
    items: [
      { cmd: 'State → Recurrence → Base Case → Space Compress', desc: 'Repeatable 4-step Dynamic Programming playbook' },
      { cmd: 'Intervals: Merge => sort start | Max Non-Overlap => sort end', desc: 'Classic greedy interval scheduling rule' },
      { cmd: 'acc ^= x  (pairs cancel: a ^ a = 0)', desc: 'Single Number in O(n) time and O(1) space' },
      { cmd: 'n > 0 && (n & (n - 1)) === 0', desc: 'O(1) power-of-two check (clears lowest 1-bit)' }
    ]
  }
];

export const CheatSheetModal: React.FC<CheatSheetModalProps> = ({ isOpen, onClose }) => {
  const [copiedCmd, setCopiedCmd] = useState<string | null>(null);
  const copyTimerRef = useRef<number | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        sounds.playClick();
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  if (!isOpen) return null;

  const copy = async (cmd: string) => {
    try {
      await navigator.clipboard.writeText(cmd);
      sounds.playSuccess();
      setCopiedCmd(cmd);
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
      copyTimerRef.current = window.setTimeout(() => {
        setCopiedCmd(null);
        copyTimerRef.current = null;
      }, 1500);
    } catch {
      sounds.playError();
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm"
      onClick={() => {
        sounds.playClick();
        onClose();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="api-cheatsheet-title"
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-4xl max-h-[85vh] bg-[#090f17] border border-slate-800 rounded-2xl shadow-2xl flex flex-col overflow-hidden"
      >
        <div className="px-6 py-4 border-b border-slate-800 flex items-center justify-between bg-slate-950/70 shrink-0">
          <div className="flex items-center gap-2.5">
            <Network className="w-5 h-5 text-cyan-400" />
            <div>
              <h2 id="api-cheatsheet-title" className="text-base font-bold text-white">
                DSA Patterns, Big-O &amp; DP Cheat Sheet
              </h2>
              <p className="text-xs text-slate-400">Click any pattern to copy directly to clipboard</p>
            </div>
          </div>
          <button
            type="button"
            aria-label="Close cheat sheet"
            onClick={() => {
              sounds.playClick();
              onClose();
            }}
            className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 overflow-y-auto grid grid-cols-1 md:grid-cols-2 gap-5">
          {sections.map((sec) => (
            <div
              key={sec.title}
              className="rounded-xl border border-slate-800 bg-slate-900/50 p-4 space-y-3"
            >
              <h3 className="text-xs font-bold uppercase tracking-wider text-cyan-400">
                {sec.title}
              </h3>
              <div className="space-y-2.5">
                {sec.items.map((item) => (
                  <button
                    key={item.cmd}
                    type="button"
                    onClick={() => copy(item.cmd)}
                    className="w-full text-left group p-2.5 rounded-lg bg-slate-950/80 border border-slate-800/80 hover:border-cyan-500/40 transition"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <code className="text-xs font-mono text-sky-300 break-all">
                        {item.cmd}
                      </code>
                      {copiedCmd === item.cmd ? (
                        <Check className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                      ) : (
                        <Copy className="w-3.5 h-3.5 text-slate-600 group-hover:text-cyan-400 shrink-0" />
                      )}
                    </div>
                    <p className="text-[11px] text-slate-400 mt-1">{item.desc}</p>
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
