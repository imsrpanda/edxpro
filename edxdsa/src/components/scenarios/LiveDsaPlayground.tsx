import React, { useMemo, useState } from 'react';
import { Play, RotateCcw, StepForward, Cpu, Search, Layers, Network, Gauge } from 'lucide-react';
import { PlaygroundType } from '../../types';

interface Props {
  mode: PlaygroundType;
}

const SORTED_ARRAY = [4, 9, 15, 22, 31, 38, 44, 57, 63, 72, 85, 91];
const WINDOW_ARRAY = [2, 1, 5, 1, 3, 2, 8, 1, 4, 3];

// Small undirected graph (A..F)
const GRAPH_NODES = ['A', 'B', 'C', 'D', 'E', 'F'];
const GRAPH_ADJ: Record<string, string[]> = {
  A: ['B', 'C'],
  B: ['A', 'D', 'E'],
  C: ['A', 'F'],
  D: ['B'],
  E: ['B', 'F'],
  F: ['C', 'E']
};

export const LiveDsaPlayground: React.FC<Props> = ({ mode }) => {
  // Big-O state
  const [nVal, setNVal] = useState(32);

  // Binary search state
  const [target, setTarget] = useState(57);
  const [bsLeft, setBsLeft] = useState(0);
  const [bsRight, setBsRight] = useState(SORTED_ARRAY.length - 1);
  const [bsSteps, setBsSteps] = useState(0);
  const [bsStatus, setBsStatus] = useState<'idle' | 'searching' | 'found' | 'missing'>('idle');
  const bsMid = bsLeft <= bsRight ? Math.floor((bsLeft + bsRight) / 2) : -1;

  // Sliding window state
  const [winK, setWinK] = useState(3);
  const [winStart, setWinStart] = useState(0);
  const currentSum = WINDOW_ARRAY.slice(winStart, winStart + winK).reduce((a, b) => a + b, 0);
  const bestSoFar = useMemo(() => {
    let best = -Infinity;
    for (let i = 0; i <= winStart; i++) {
      const s = WINDOW_ARRAY.slice(i, i + winK).reduce((a, b) => a + b, 0);
      if (s > best) best = s;
    }
    return best;
  }, [winStart, winK]);

  // Graph BFS/DFS state
  const [traversalType, setTraversalType] = useState<'BFS' | 'DFS'>('BFS');
  const [visitedOrder, setVisitedOrder] = useState<string[]>([]);
  const [frontier, setFrontier] = useState<string[]>(['A']);

  // DP Fibonacci state
  const [fibN, setFibN] = useState(10);
  const fibTable = useMemo(() => {
    const dp = [0, 1];
    for (let i = 2; i <= fibN; i++) dp.push(dp[i - 1] + dp[i - 2]);
    return dp;
  }, [fibN]);
  const naiveCalls = useMemo(() => {
    const calls = [1, 1];
    for (let i = 2; i <= fibN; i++) calls.push(1 + calls[i - 1] + calls[i - 2]);
    return calls[fibN];
  }, [fibN]);

  const stepBinarySearch = () => {
    if (bsStatus === 'found' || bsStatus === 'missing') return;
    if (bsLeft > bsRight) {
      setBsStatus('missing');
      return;
    }
    const mid = Math.floor((bsLeft + bsRight) / 2);
    setBsSteps((s) => s + 1);
    if (SORTED_ARRAY[mid] === target) {
      setBsStatus('found');
    } else if (SORTED_ARRAY[mid] < target) {
      const nextL = mid + 1;
      setBsLeft(nextL);
      setBsStatus(nextL > bsRight ? 'missing' : 'searching');
    } else {
      const nextR = mid - 1;
      setBsRight(nextR);
      setBsStatus(bsLeft > nextR ? 'missing' : 'searching');
    }
  };

  const resetBinarySearch = (newTarget = target) => {
    setTarget(newTarget);
    setBsLeft(0);
    setBsRight(SORTED_ARRAY.length - 1);
    setBsSteps(0);
    setBsStatus('idle');
  };

  const stepGraph = () => {
    if (frontier.length === 0) return;
    const nextFrontier = [...frontier];
    const node = traversalType === 'BFS' ? nextFrontier.shift()! : nextFrontier.pop()!;
    if (visitedOrder.includes(node)) {
      setFrontier(nextFrontier);
      return;
    }
    const nextVisited = [...visitedOrder, node];
    const neighbors = GRAPH_ADJ[node].filter(
      (nb) => !nextVisited.includes(nb) && !nextFrontier.includes(nb)
    );
    if (traversalType === 'DFS') neighbors.reverse();
    setVisitedOrder(nextVisited);
    setFrontier([...nextFrontier, ...neighbors]);
  };

  const resetGraph = (type = traversalType) => {
    setTraversalType(type);
    setVisitedOrder([]);
    setFrontier(['A']);
  };

  const meta: Record<PlaygroundType, { title: string; icon: React.ReactNode }> = {
    bigO: { title: 'Interactive Big-O Growth Comparator', icon: <Gauge className="w-4 h-4 text-violet-400" /> },
    search: { title: 'Step-by-Step Binary Search Visualizer', icon: <Search className="w-4 h-4 text-cyan-400" /> },
    sliding: { title: 'Sliding Window Max-Sum Explorer', icon: <Layers className="w-4 h-4 text-emerald-400" /> },
    graph: { title: 'BFS vs. DFS Graph Traversal Stepper', icon: <Network className="w-4 h-4 text-amber-400" /> },
    dp: { title: 'DP Tabulation vs. Naive Recursion Lab', icon: <Cpu className="w-4 h-4 text-rose-400" /> }
  };

  return (
    <div className="rounded-2xl border border-slate-800 bg-[#0b101b] p-5 space-y-4">
      <div className="flex items-center justify-between gap-3 border-b border-slate-800 pb-3">
        <div className="flex items-center gap-2 font-semibold text-slate-100 text-sm">
          {meta[mode].icon}
          <span>{meta[mode].title}</span>
        </div>
        <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-violet-500/15 text-violet-300 border border-violet-500/30">
          LIVE LAB
        </span>
      </div>

      {mode === 'bigO' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between text-xs text-slate-300">
            <label htmlFor="n-slider">Input size n = <strong className="text-violet-300 font-mono">{nVal}</strong></label>
            <input
              id="n-slider"
              type="range"
              min={4}
              max={64}
              value={nVal}
              onChange={(e) => setNVal(Number(e.target.value))}
              className="w-48 accent-violet-500"
            />
          </div>
          <div className="space-y-2">
            {[
              { label: 'O(1)', ops: 1, color: 'bg-emerald-400' },
              { label: 'O(log n)', ops: Math.ceil(Math.log2(nVal)), color: 'bg-cyan-400' },
              { label: 'O(n)', ops: nVal, color: 'bg-sky-400' },
              { label: 'O(n log n)', ops: Math.round(nVal * Math.log2(nVal)), color: 'bg-amber-400' },
              { label: 'O(n²)', ops: nVal * nVal, color: 'bg-rose-500' }
            ].map((row) => {
              const maxOps = nVal * nVal;
              const pct = Math.max(2, Math.min(100, (row.ops / maxOps) * 100));
              return (
                <div key={row.label} className="flex items-center gap-3 text-xs font-mono">
                  <span className="w-20 text-slate-300">{row.label}</span>
                  <div className="flex-1 h-4 bg-slate-900 rounded overflow-hidden border border-slate-800">
                    <div className={`h-full ${row.color} transition-all duration-300`} style={{ width: `${pct}%` }} />
                  </div>
                  <span className="w-16 text-right text-slate-400">{row.ops.toLocaleString()}</span>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {mode === 'search' && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span className="text-slate-400">Target:</span>
            {[15, 38, 57, 85, 50].map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => resetBinarySearch(t)}
                className={`px-2.5 py-1 rounded border font-mono ${
                  target === t
                    ? 'bg-cyan-500/20 border-cyan-400 text-cyan-200'
                    : 'bg-slate-900 border-slate-700 text-slate-300 hover:border-slate-500'
                }`}
              >
                {t}
              </button>
            ))}
            <div className="ml-auto flex gap-2">
              <button
                type="button"
                onClick={stepBinarySearch}
                className="flex items-center gap-1 px-3 py-1 rounded bg-cyan-500 text-slate-950 font-semibold hover:bg-cyan-400"
              >
                <StepForward className="w-3.5 h-3.5" /> Step
              </button>
              <button
                type="button"
                onClick={() => resetBinarySearch()}
                className="flex items-center gap-1 px-2.5 py-1 rounded bg-slate-800 text-slate-200 hover:bg-slate-700"
              >
                <RotateCcw className="w-3.5 h-3.5" /> Reset
              </button>
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            {SORTED_ARRAY.map((val, idx) => {
              const inRange = idx >= bsLeft && idx <= bsRight;
              const isMid = idx === bsMid && bsStatus !== 'missing';
              const isHit = bsStatus === 'found' && val === target && isMid;
              return (
                <div
                  key={idx}
                  className={`w-12 h-12 rounded-lg border flex flex-col items-center justify-center font-mono transition-all ${
                    isHit
                      ? 'bg-emerald-500/25 border-emerald-400 text-emerald-200 scale-105'
                      : isMid
                      ? 'bg-cyan-500/20 border-cyan-400 text-cyan-100'
                      : inRange
                      ? 'bg-slate-900 border-slate-700 text-slate-200'
                      : 'bg-slate-950/60 border-slate-900 text-slate-600 opacity-50'
                  }`}
                >
                  <span className="text-sm font-bold">{val}</span>
                  <span className="text-[9px] text-slate-500">
                    {isMid ? 'MID' : idx === bsLeft ? 'L' : idx === bsRight ? 'R' : idx}
                  </span>
                </div>
              );
            })}
          </div>
          <div className="text-xs text-slate-300 font-mono">
            Steps: <span className="text-cyan-300">{bsSteps}</span> &middot; Range: [{bsLeft}, {bsRight}] &middot;{' '}
            {bsStatus === 'found' && <span className="text-emerald-400">Found {target} at index {bsMid}!</span>}
            {bsStatus === 'missing' && <span className="text-rose-400">{target} not in array.</span>}
            {(bsStatus === 'idle' || bsStatus === 'searching') && <span className="text-slate-400">Click Step to halve range.</span>}
          </div>
        </div>
      )}

      {mode === 'sliding' && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center gap-3 text-xs">
            <span className="text-slate-400">Window size k:</span>
            {[2, 3, 4].map((k) => (
              <button
                key={k}
                type="button"
                onClick={() => { setWinK(k); setWinStart(0); }}
                className={`px-2.5 py-1 rounded border font-mono ${
                  winK === k ? 'bg-emerald-500/20 border-emerald-400 text-emerald-200' : 'bg-slate-900 border-slate-700 text-slate-300'
                }`}
              >
                k={k}
              </button>
            ))}
            <div className="ml-auto flex gap-2">
              <button
                type="button"
                disabled={winStart + winK >= WINDOW_ARRAY.length}
                onClick={() => setWinStart((s) => Math.min(WINDOW_ARRAY.length - winK, s + 1))}
                className="flex items-center gap-1 px-3 py-1 rounded bg-emerald-500 text-slate-950 font-semibold disabled:opacity-40"
              >
                <Play className="w-3.5 h-3.5" /> Slide Right
              </button>
              <button
                type="button"
                onClick={() => setWinStart(0)}
                className="px-2.5 py-1 rounded bg-slate-800 text-slate-200 hover:bg-slate-700"
              >
                Reset
              </button>
            </div>
          </div>
          <div className="flex flex-wrap gap-2">
            {WINDOW_ARRAY.map((val, idx) => {
              const inside = idx >= winStart && idx < winStart + winK;
              return (
                <div
                  key={idx}
                  className={`w-11 h-11 rounded-lg border flex items-center justify-center font-mono text-sm font-bold transition-all ${
                    inside
                      ? 'bg-emerald-500/20 border-emerald-400 text-emerald-200 scale-105'
                      : 'bg-slate-900 border-slate-800 text-slate-500'
                  }`}
                >
                  {val}
                </div>
              );
            })}
          </div>
          <div className="text-xs font-mono text-slate-300">
            Window [{winStart}..{winStart + winK - 1}] sum ={' '}
            <span className="text-emerald-300 font-bold">{currentSum}</span> &middot; Best seen ={' '}
            <span className="text-cyan-300 font-bold">{bestSoFar}</span>
          </div>
        </div>
      )}

      {mode === 'graph' && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center gap-2 text-xs">
            {(['BFS', 'DFS'] as const).map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => resetGraph(t)}
                className={`px-3 py-1 rounded border font-semibold ${
                  traversalType === t
                    ? 'bg-amber-500/20 border-amber-400 text-amber-200'
                    : 'bg-slate-900 border-slate-700 text-slate-300'
                }`}
              >
                {t} ({t === 'BFS' ? 'Queue' : 'Stack'})
              </button>
            ))}
            <div className="ml-auto flex gap-2">
              <button
                type="button"
                onClick={stepGraph}
                disabled={frontier.length === 0}
                className="flex items-center gap-1 px-3 py-1 rounded bg-amber-500 text-slate-950 font-semibold disabled:opacity-40"
              >
                <StepForward className="w-3.5 h-3.5" /> Visit Next
              </button>
              <button
                type="button"
                onClick={() => resetGraph()}
                className="px-2.5 py-1 rounded bg-slate-800 text-slate-200"
              >
                Reset
              </button>
            </div>
          </div>

          <div className="flex flex-wrap gap-3">
            {GRAPH_NODES.map((node) => {
              const visitedIdx = visitedOrder.indexOf(node);
              const inFrontier = frontier.includes(node);
              return (
                <div
                  key={node}
                  className={`w-14 h-14 rounded-full border-2 flex flex-col items-center justify-center font-mono transition-all ${
                    visitedIdx >= 0
                      ? 'bg-emerald-500/25 border-emerald-400 text-emerald-100'
                      : inFrontier
                      ? 'bg-amber-500/20 border-amber-400 text-amber-200'
                      : 'bg-slate-900 border-slate-700 text-slate-400'
                  }`}
                >
                  <span className="font-bold">{node}</span>
                  <span className="text-[9px]">{visitedIdx >= 0 ? `#${visitedIdx + 1}` : inFrontier ? 'next' : ''}</span>
                </div>
              );
            })}
          </div>

          <div className="text-xs font-mono text-slate-300 space-y-1">
            <div>Edges: A-B, A-C, B-D, B-E, C-F, E-F</div>
            <div>Visited order: <span className="text-emerald-300">{visitedOrder.join(' → ') || '—'}</span></div>
            <div>{traversalType === 'BFS' ? 'Queue' : 'Stack'}: <span className="text-amber-300">[{frontier.join(', ')}]</span></div>
          </div>
        </div>
      )}

      {mode === 'dp' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between text-xs text-slate-300">
            <span>Fibonacci n = <strong className="text-rose-300 font-mono">{fibN}</strong></span>
            <input
              type="range"
              min={4}
              max={18}
              value={fibN}
              onChange={(e) => setFibN(Number(e.target.value))}
              className="w-48 accent-rose-500"
            />
          </div>
          <div className="flex flex-wrap gap-1.5">
            {fibTable.map((val, i) => (
              <div key={i} className="px-2 py-1 rounded bg-slate-900 border border-slate-700 text-center font-mono min-w-[44px]">
                <div className="text-[9px] text-slate-500">dp[{i}]</div>
                <div className="text-xs font-bold text-rose-300">{val}</div>
              </div>
            ))}
          </div>
          <div className="text-xs font-mono flex flex-wrap gap-4 pt-1">
            <span className="text-rose-400">Naive recursion calls: <strong>{naiveCalls.toLocaleString()}</strong></span>
            <span className="text-emerald-400">DP tabulation steps: <strong>{fibN + 1}</strong></span>
          </div>
        </div>
      )}
    </div>
  );
};
