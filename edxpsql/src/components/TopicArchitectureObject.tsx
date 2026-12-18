import React, { useState } from 'react';
import {
  Database,
  Compass,
  Activity,
  Lock,
  Server,
  RotateCcw,
} from 'lucide-react';
import { sounds } from '../utils/sound';
import confetti from 'canvas-confetti';

interface TopicArchitectureObjectProps {
  topicId: string;
}

export const TopicArchitectureObject: React.FC<TopicArchitectureObjectProps> = ({ topicId }) => {
  if (topicId.includes('btree') || topicId.includes('covering') || topicId.includes('partial') || topicId.includes('gin') || topicId.includes('brin') || topicId.includes('concurrently') || topicId.includes('killer')) {
    return <BTreeScanStage />;
  }
  if (topicId.includes('planner') || topicId.includes('scan') || topicId.includes('join') || topicId.includes('explain') || topicId.includes('cte') || topicId.includes('recursive') || topicId.includes('window')) {
    return <ExplainSelectivityStage />;
  }
  if (topicId.includes('lock') || topicId.includes('migration') || topicId.includes('wal') || topicId.includes('lateral')) {
    return <SkipLockedQueueStage />;
  }
  if (topicId.includes('pgbouncer') || topicId.includes('partition') || topicId.includes('replication')) {
    return <PgBouncerMuxStage />;
  }
  return <MvccVacuumStage />;
};

// 1. MVCC TUPLE & VACUUM STAGE
const MvccVacuumStage: React.FC = () => {
  const [liveTuples, setLiveTuples] = useState(4);
  const [deadTuples, setDeadTuples] = useState(1);
  const [nextXid, setNextXid] = useState(502);

  const runUpdate = () => {
    sounds.playClick();
    setDeadTuples((d) => d + 1);
    setNextXid((x) => x + 1);
  };

  const runVacuum = () => {
    sounds.playSuccess();
    setDeadTuples(0);
    confetti({ particleCount: 25, spread: 40 });
  };

  return (
    <div className="p-6 rounded-3xl bg-slate-950/90 border border-blue-500/30 shadow-2xl space-y-5">
      <div className="flex items-center justify-between flex-wrap gap-2">
        <div className="flex items-center gap-2 text-blue-400 font-bold text-sm tracking-wide uppercase">
          <Database className="w-4 h-4 animate-pulse" /> Interactive Architecture Object: 8KB MVCC Page &amp; VACUUM
        </div>
        <span className="text-[11px] px-2.5 py-0.5 rounded-full bg-blue-500/20 text-blue-300 border border-blue-500/40 font-mono">
          Next XID: {nextXid}
        </span>
      </div>

      <p className="text-xs text-slate-300">
        Every <code className="text-sky-300">UPDATE</code> marks the old tuple with <code className="text-rose-300">xmax</code> and appends a new tuple with <code className="text-emerald-300">xmin</code>. Watch dead ghosts build up, then sweep them with <strong>VACUUM</strong>!
      </p>

      <div className="flex flex-wrap gap-2">
        <button
          onClick={runUpdate}
          className="px-4 py-2 rounded-xl bg-amber-600 hover:bg-amber-500 text-white font-mono text-xs font-bold cursor-pointer"
        >
          UPDATE Row (Creates Dead Tuple)
        </button>
        <button
          onClick={() => { sounds.playClick(); setLiveTuples((l) => l + 1); setNextXid((x) => x + 1); }}
          className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-mono text-xs font-bold cursor-pointer"
        >
          INSERT Row
        </button>
        <button
          onClick={runVacuum}
          className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-mono text-xs font-bold cursor-pointer"
        >
          🧹 Run VACUUM (Online!)
        </button>
      </div>

      <div className="grid grid-cols-3 gap-3 font-mono text-xs">
        <div className="p-3 rounded-xl bg-slate-900 border border-slate-800">
          <span className="text-slate-500 block">Live Tuples</span>
          <span className="text-lg font-black text-emerald-400">{liveTuples}</span>
        </div>
        <div className={`p-3 rounded-xl bg-slate-900 border ${deadTuples > 4 ? 'border-rose-500/60' : 'border-slate-800'}`}>
          <span className="text-slate-500 block">Dead Ghosts (n_dead_tup)</span>
          <span className={`text-lg font-black ${deadTuples > 4 ? 'text-rose-400' : 'text-amber-300'}`}>{deadTuples} 👻</span>
        </div>
        <div className="p-3 rounded-xl bg-slate-900 border border-slate-800">
          <span className="text-slate-500 block">Visibility Map</span>
          <span className="text-sm font-bold text-sky-300">{deadTuples === 0 ? 'All-Visible ✓' : 'Dirty (Needs Vacuum)'}</span>
        </div>
      </div>
    </div>
  );
};

// 2. B-TREE COMPOSITE LEFT-PREFIX STAGE
const BTreeScanStage: React.FC = () => {
  const [queryMode, setQueryMode] = useState<'both' | 'left' | 'right' | 'func'>('both');

  const outcomes = {
    both: { scan: 'Index Only Scan (0.4ms)', color: 'text-emerald-400', note: 'Hits (tenant_id, created_at DESC) cleanly in O(log N)!' },
    left: { scan: 'Index Scan (1.1ms)', color: 'text-sky-400', note: 'Matches leftmost prefix `tenant_id` cleanly!' },
    right: { scan: 'Seq Scan (4,800ms 😱)', color: 'text-rose-400', note: 'Skipped leftmost `tenant_id`! Like searching a phonebook by first name only.' },
    func: { scan: 'Seq Scan (5,100ms 😱)', color: 'text-rose-400', note: 'Wrapped column in DATE(created_at) — non-sargable killer!' },
  }[queryMode];

  return (
    <div className="p-6 rounded-3xl bg-slate-950/90 border border-sky-500/30 shadow-2xl space-y-4">
      <div className="flex items-center justify-between flex-wrap gap-2">
        <div className="flex items-center gap-2 text-sky-400 font-bold text-sm tracking-wide uppercase">
          <Compass className="w-4 h-4" /> Interactive Architecture Object: Composite Index (tenant_id, created_at)
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        <button onClick={() => { sounds.playSuccess(); setQueryMode('both'); }} className={`px-3 py-1.5 rounded-xl font-mono text-xs font-bold border cursor-pointer ${queryMode === 'both' ? 'bg-blue-600 border-blue-400 text-white' : 'bg-slate-900 border-slate-800 text-slate-300'}`}>
          tenant_id = 42 AND created_at &gt; ...
        </button>
        <button onClick={() => { sounds.playClick(); setQueryMode('left'); }} className={`px-3 py-1.5 rounded-xl font-mono text-xs font-bold border cursor-pointer ${queryMode === 'left' ? 'bg-blue-600 border-blue-400 text-white' : 'bg-slate-900 border-slate-800 text-slate-300'}`}>
          tenant_id = 42
        </button>
        <button onClick={() => { sounds.playError(); setQueryMode('right'); }} className={`px-3 py-1.5 rounded-xl font-mono text-xs font-bold border cursor-pointer ${queryMode === 'right' ? 'bg-rose-600 border-rose-400 text-white' : 'bg-slate-900 border-slate-800 text-slate-300'}`}>
          created_at &gt; ... (Missing tenant_id)
        </button>
        <button onClick={() => { sounds.playError(); setQueryMode('func'); }} className={`px-3 py-1.5 rounded-xl font-mono text-xs font-bold border cursor-pointer ${queryMode === 'func' ? 'bg-rose-600 border-rose-400 text-white' : 'bg-slate-900 border-slate-800 text-slate-300'}`}>
          DATE(created_at) = ...
        </button>
      </div>

      <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 font-mono text-xs space-y-1">
        <div className={`text-base font-black ${outcomes.color}`}>{outcomes.scan}</div>
        <div className="text-slate-300">{outcomes.note}</div>
      </div>
    </div>
  );
};

// 3. EXPLAIN SELECTIVITY STAGE
const ExplainSelectivityStage: React.FC = () => {
  const [matchPct, setMatchPct] = useState(2);

  const plan = matchPct <= 5
    ? 'Index Scan (Selective <5% — fast B-Tree lookups)'
    : matchPct <= 22
    ? 'Bitmap Heap Scan (Sorts 8KB page IDs to read sequentially!)'
    : 'Seq Scan (Optimal! Reading >22% of rows straight through beats random I/O)';

  return (
    <div className="p-6 rounded-3xl bg-slate-950/90 border border-amber-500/30 shadow-2xl space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2 text-amber-400 font-bold text-sm tracking-wide uppercase">
          <Activity className="w-4 h-4" /> Interactive Architecture Object: Selectivity &amp; Planner Scan Choice
        </div>
        <span className="text-xs font-mono text-amber-300">{matchPct}% Rows Matched</span>
      </div>

      <input
        type="range"
        min={1}
        max={60}
        value={matchPct}
        onChange={(e) => setMatchPct(Number(e.target.value))}
        className="w-full accent-amber-500"
      />

      <div className="p-3.5 rounded-xl bg-slate-900 border border-slate-800 font-mono text-xs text-sky-300">
        Planner Choice: <span className="text-white font-bold">{plan}</span>
      </div>
    </div>
  );
};

// 4. SKIP LOCKED WORKER STAGE
const SkipLockedQueueStage: React.FC = () => {
  const [useSkipLocked, setUseSkipLocked] = useState(true);
  const [claimed, setClaimed] = useState<string[]>([]);

  const runWorkers = () => {
    if (useSkipLocked) {
      sounds.playSuccess();
      setClaimed(['Worker A -> Job #1 (0ms)', 'Worker B -> Job #2 (0ms)', 'Worker C -> Job #3 (0ms)']);
    } else {
      sounds.playError();
      setClaimed(['Worker A -> Locked Job #1', 'Worker B -> ⏳ BLOCKED waiting on Job #1!', 'Worker C -> ⏳ BLOCKED waiting on Job #1!']);
    }
  };

  return (
    <div className="p-6 rounded-3xl bg-slate-950/90 border border-violet-500/30 shadow-2xl space-y-4">
      <div className="flex items-center justify-between flex-wrap gap-2">
        <div className="flex items-center gap-2 text-violet-400 font-bold text-sm tracking-wide uppercase">
          <Lock className="w-4 h-4" /> Interactive Architecture Object: FOR UPDATE vs SKIP LOCKED
        </div>
        <button
          onClick={() => { sounds.playSwitch(); setUseSkipLocked((v) => !v); setClaimed([]); }}
          className="px-3 py-1 rounded-lg bg-slate-900 border border-slate-700 text-xs font-mono text-slate-200 cursor-pointer"
        >
          Mode: {useSkipLocked ? 'FOR UPDATE SKIP LOCKED' : 'Plain FOR UPDATE'}
        </button>
      </div>

      <button
        onClick={runWorkers}
        className="px-4 py-2 rounded-xl bg-violet-600 hover:bg-violet-500 text-white font-mono text-xs font-bold cursor-pointer"
      >
        Dispatch 3 Concurrent Workers ➔
      </button>

      <div className="p-3 rounded-xl bg-slate-900 border border-slate-800 font-mono text-xs space-y-1 min-h-[70px]">
        {claimed.length === 0 ? (
          <span className="text-slate-500 italic">Click "Dispatch 3 Concurrent Workers" to observe lock contention...</span>
        ) : (
          claimed.map((c, i) => (
            <div key={i} className={c.includes('BLOCKED') ? 'text-rose-400' : 'text-emerald-300'}>{c}</div>
          ))
        )}
      </div>
    </div>
  );
};

// 5. PGBOUNCER MULTIPLEXER STAGE
const PgBouncerMuxStage: React.FC = () => {
  const [appPods, setAppPods] = useState(200);
  const [pooled, setPooled] = useState(true);

  const pgBackends = pooled ? 32 : appPods * 10;

  return (
    <div className="p-6 rounded-3xl bg-slate-950/90 border border-sky-500/30 shadow-2xl space-y-4">
      <div className="flex items-center justify-between flex-wrap gap-2">
        <div className="flex items-center gap-2 text-sky-400 font-bold text-sm tracking-wide uppercase">
          <Server className="w-4 h-4" /> Interactive Architecture Object: PgBouncer Transaction Pooling
        </div>
        <button
          onClick={() => { sounds.playSwitch(); setPooled((v) => !v); }}
          className={`px-3 py-1 rounded-lg font-mono text-xs font-bold border cursor-pointer ${pooled ? 'bg-emerald-500/20 border-emerald-400 text-emerald-300' : 'bg-rose-500/20 border-rose-400 text-rose-300'}`}
        >
          PgBouncer: {pooled ? 'ENABLED (Transaction)' : 'DISABLED (Direct)'}
        </button>
      </div>

      <div className="flex items-center gap-3">
        <span className="text-xs font-mono text-slate-400">Pods ({appPods}):</span>
        <input type="range" min={20} max={400} step={20} value={appPods} onChange={(e) => setAppPods(Number(e.target.value))} className="flex-1 accent-blue-500" />
      </div>

      <div className="p-3 rounded-xl bg-slate-900 border border-slate-800 font-mono text-xs flex justify-between items-center">
        <span className="text-slate-300">{appPods * 10} Client Connections ➔</span>
        <span className={`font-black text-sm ${pgBackends > 300 ? 'text-rose-400' : 'text-emerald-400'}`}>
          {pgBackends} Active PG Backends {pgBackends > 300 ? '🔥 RAM Exhaustion!' : '✅ Optimal!'}
        </span>
      </div>
    </div>
  );
};
