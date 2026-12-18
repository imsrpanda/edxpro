const fs = require('fs');
const path = require('path');

const srcDir = path.resolve(__dirname, '../edxpython/src');
const compDir = path.join(srcDir, 'components');
const scenDir = path.join(compDir, 'scenarios');

// 8. ScenarioRenderer.tsx
const scenarioRendererCode = `import React, { useState } from 'react';
import { Topic } from '../../types';
import {
  FlaskConical,
  Cpu,
  Database,
  Terminal,
  Zap,
  Activity,
  Layers,
  ArrowRight,
  Sparkles,
  Play,
  RotateCcw,
  CheckCircle2,
  AlertTriangle,
} from 'lucide-react';
import { sounds } from '../../utils/sound';
import confetti from 'canvas-confetti';

interface ScenarioRendererProps {
  topic: Topic;
}

export const ScenarioRenderer: React.FC<ScenarioRendererProps> = ({ topic }) => {
  if (topic.id.includes('memory') || topic.id.includes('pyobject') || topic.id.includes('gc')) {
    return <PyObjectRefCountingLab topic={topic} />;
  }
  if (topic.id.includes('gil') || topic.id.includes('nogil') || topic.id.includes('threading')) {
    return <GILBenchmarkLab topic={topic} />;
  }
  if (topic.id.includes('async') || topic.id.includes('taskgroup') || topic.id.includes('coroutine')) {
    return <AsyncioTaskGroupLab topic={topic} />;
  }
  if (topic.id.includes('polars') || topic.id.includes('arrow') || topic.id.includes('data')) {
    return <PolarsLazyQueryLab topic={topic} />;
  }
  return <UniversalPythonLab topic={topic} />;
};

// ==========================================
// 1. PYOBJECT REFERENCE COUNTING & GC LAB
// ==========================================
const PyObjectRefCountingLab: React.FC<{ topic: Topic }> = ({ topic }) => {
  const [refCount, setRefCount] = useState(2);
  const [hasCycle, setHasCycle] = useState(false);
  const [gcCollected, setGcCollected] = useState(false);

  const addRef = () => {
    sounds.playClick();
    setRefCount((prev) => prev + 1);
    setGcCollected(false);
  };

  const removeRef = () => {
    sounds.playClick();
    setRefCount((prev) => Math.max(0, prev - 1));
  };

  const toggleCycle = () => {
    sounds.playSwitch();
    setHasCycle(!hasCycle);
    setGcCollected(false);
  };

  const triggerGC = () => {
    sounds.playSuccess();
    setGcCollected(true);
    setHasCycle(false);
    confetti({ particleCount: 30, spread: 50, origin: { y: 0.7 } });
  };

  return (
    <div className="rounded-2xl border border-yellow-500/20 bg-slate-950/80 p-5 space-y-4">
      <div className="flex items-center justify-between border-b border-white/10 pb-3">
        <div className="flex items-center gap-2">
          <FlaskConical className="w-5 h-5 text-yellow-400" />
          <h3 className="text-sm font-bold text-white">Interactive PyObject &amp; Cyclic GC Simulator</h3>
        </div>
        <span className="text-[11px] font-mono text-yellow-300 bg-yellow-500/10 px-2 py-0.5 rounded border border-yellow-500/30">
          ob_refcnt: {refCount}
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Object Visualizer */}
        <div className="p-4 rounded-xl bg-slate-900/60 border border-white/10 flex flex-col justify-between">
          <div>
            <div className="text-xs font-mono font-bold text-slate-300 mb-2">Heap Memory Allocation:</div>
            <div className="p-3 rounded-lg bg-slate-950 border border-yellow-500/30 space-y-2">
              <div className="flex items-center justify-between text-xs font-mono">
                <span className="text-slate-400">Address:</span>
                <span className="text-yellow-400 font-bold">0x7f8a9c0012e0</span>
              </div>
              <div className="flex items-center justify-between text-xs font-mono">
                <span className="text-slate-400">Type:</span>
                <span className="text-sky-400 font-bold">PyDictObject</span>
              </div>
              <div className="flex items-center justify-between text-xs font-mono">
                <span className="text-slate-400">ob_refcnt:</span>
                <span className={\`font-bold \${refCount === 0 ? 'text-rose-400 animate-pulse' : 'text-emerald-400'}\`}>
                  {refCount} {refCount === 0 ? '(FREED TO ARENA!)' : ''}
                </span>
              </div>
              {hasCycle && (
                <div className="p-2 rounded bg-rose-950/40 border border-rose-500/40 text-[11px] text-rose-300 flex items-center gap-1.5">
                  <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
                  <span>Circular Reference Cycle: a.child = b; b.parent = a</span>
                </div>
              )}
              {gcCollected && (
                <div className="p-2 rounded bg-emerald-950/40 border border-emerald-500/40 text-[11px] text-emerald-300 flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                  <span>Gen 0 Tri-Color GC reclaimed cyclic memory!</span>
                </div>
              )}
            </div>
          </div>

          <div className="mt-4 flex flex-wrap gap-2">
            <button
              onClick={addRef}
              className="px-3 py-1.5 rounded-lg bg-yellow-500 hover:bg-yellow-400 text-slate-950 font-bold text-xs transition-colors cursor-pointer"
            >
              + Add Reference (y = x)
            </button>
            <button
              onClick={removeRef}
              className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs transition-colors cursor-pointer"
            >
              - Del Reference (del y)
            </button>
            <button
              onClick={toggleCycle}
              className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-rose-300 text-xs transition-colors cursor-pointer"
            >
              {hasCycle ? 'Break Cycle' : 'Inject Cyclic Reference'}
            </button>
            {hasCycle && (
              <button
                onClick={triggerGC}
                className="px-3 py-1.5 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs transition-colors cursor-pointer"
              >
                Trigger gc.collect()
              </button>
            )}
          </div>
        </div>

        {/* Python Snippet */}
        <div className="p-4 rounded-xl bg-slate-900/60 border border-white/10 flex flex-col justify-between">
          <div className="text-xs font-mono font-bold text-slate-300 mb-2">Live CPython Inspection:</div>
          <pre className="p-3 rounded-lg bg-slate-950 text-xs font-mono text-slate-200 border border-white/5 overflow-x-auto leading-relaxed">
            <code>{\`import sys, gc

x = {"dataset": [1, 2, 3]}
print(sys.getrefcount(x) - 1)  # => \${refCount}

\${hasCycle ? '# Circular cycle prevents refcount from hitting 0:\\nx["self"] = x\\ndel x\\n# Memory stranded until GC cycle collection!\\ngc.collect()  # Reclaims cycle!' : '# Standard deallocation:\\n# Memory returned immediately when refcount == 0'}\`}</code>
          </pre>
          <p className="text-[11px] text-slate-400 mt-2">
            CPython reclaims memory immediately via reference counting. Generational GC cleans circular cycles.
          </p>
        </div>
      </div>
    </div>
  );
};

// ==========================================
// 2. GIL CONTENCHION & NOGIL BENCHMARK LAB
// ==========================================
const GILBenchmarkLab: React.FC<{ topic: Topic }> = ({ topic }) => {
  const [mode, setMode] = useState<'threads' | 'multiprocess' | 'nogil'>('threads');
  const [isRunning, setIsRunning] = useState(false);
  const [completed, setCompleted] = useState(false);

  const runBenchmark = () => {
    setIsRunning(true);
    setCompleted(false);
    sounds.playSwitch();
    setTimeout(() => {
      setIsRunning(false);
      setCompleted(true);
      sounds.playSuccess();
      confetti({ particleCount: 30, spread: 50 });
    }, mode === 'threads' ? 2400 : 700);
  };

  return (
    <div className="rounded-2xl border border-yellow-500/20 bg-slate-950/80 p-5 space-y-4">
      <div className="flex items-center justify-between border-b border-white/10 pb-3">
        <div className="flex items-center gap-2">
          <Cpu className="w-5 h-5 text-yellow-400" />
          <h3 className="text-sm font-bold text-white">GIL vs Multiprocessing vs Python 3.13 Free-Threaded Lab</h3>
        </div>
        <span className="text-[11px] font-mono text-sky-400 bg-sky-950/60 px-2 py-0.5 rounded border border-sky-500/30">
          4 Hardware Cores
        </span>
      </div>

      <div className="flex flex-wrap gap-2">
        <button
          onClick={() => { setMode('threads'); setCompleted(false); }}
          className={\`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer transition-colors \${
            mode === 'threads' ? 'bg-rose-500 text-white' : 'bg-slate-900 text-slate-400'
          }\`}
        >
          Standard Python (GIL Bottleneck)
        </button>
        <button
          onClick={() => { setMode('multiprocess'); setCompleted(false); }}
          className={\`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer transition-colors \${
            mode === 'multiprocess' ? 'bg-sky-500 text-white' : 'bg-slate-900 text-slate-400'
          }\`}
        >
          multiprocessing (Separate OS PIDs)
        </button>
        <button
          onClick={() => { setMode('nogil'); setCompleted(false); }}
          className={\`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer transition-colors \${
            mode === 'nogil' ? 'bg-emerald-500 text-slate-950 font-bold' : 'bg-slate-900 text-slate-400'
          }\`}
        >
          Python 3.13t (Free-Threaded No-GIL) 🚀
        </button>
      </div>

      <div className="p-4 rounded-xl bg-slate-900/60 border border-white/10 space-y-3">
        <div className="flex items-center justify-between text-xs font-mono">
          <span className="text-slate-300">Execution Status:</span>
          <span className="font-bold text-yellow-400">
            {isRunning ? 'Crunching 40M iterations across 4 workers...' : completed ? 'Benchmark Completed!' : 'Ready'}
          </span>
        </div>

        {/* 4 Core CPU Meters */}
        <div className="grid grid-cols-4 gap-2">
          {[1, 2, 3, 4].map((core) => {
            const isCoreActive = isRunning && (mode !== 'threads' || core === 1);
            return (
              <div key={core} className="p-2.5 rounded-lg bg-slate-950 border border-white/5 text-center">
                <span className="text-[10px] font-mono text-slate-400 block mb-1">Core {core}</span>
                <div className="h-12 bg-slate-900 rounded overflow-hidden flex items-end">
                  <div
                    className={\`w-full transition-all duration-300 \${
                      isCoreActive
                        ? mode === 'nogil'
                          ? 'bg-emerald-400 h-full animate-pulse'
                          : mode === 'multiprocess'
                          ? 'bg-sky-400 h-full'
                          : 'bg-rose-500 h-full'
                        : 'h-1 bg-slate-800'
                    }\`}
                  />
                </div>
                <span className="text-[10px] font-mono text-slate-300 mt-1 block">
                  {isCoreActive ? '100%' : '5%'}
                </span>
              </div>
            );
          })}
        </div>

        <div className="flex items-center justify-between pt-2 text-xs font-mono">
          <span className="text-slate-400">Time Elapsed:</span>
          <span className="font-bold text-white">
            {completed ? (mode === 'threads' ? '2.48 s (GIL serialized!)' : mode === 'multiprocess' ? '0.68 s (Process IPC overhead)' : '0.62 s (Native multicore parallel!)') : '0.00 s'}
          </span>
        </div>

        <button
          onClick={runBenchmark}
          disabled={isRunning}
          className="w-full py-2 rounded-xl bg-yellow-500 hover:bg-yellow-400 disabled:opacity-50 text-slate-950 font-bold text-xs transition-colors cursor-pointer flex items-center justify-center gap-1.5"
        >
          <Play className="w-3.5 h-3.5" />
          <span>{isRunning ? 'Running Simulation...' : 'Benchmark 4x CPU Task'}</span>
        </button>
      </div>
    </div>
  );
};

// ==========================================
// 3. ASYNCIO TASKGROUP LAB
// ==========================================
const AsyncioTaskGroupLab: React.FC<{ topic: Topic }> = ({ topic }) => {
  const [injectError, setInjectError] = useState(false);
  const [logs, setLogs] = useState<string[]>([]);
  const [running, setRunning] = useState(false);

  const runTaskGroup = () => {
    setRunning(true);
    sounds.playSwitch();
    setLogs(['async with asyncio.TaskGroup() as tg:']);

    setTimeout(() => {
      setLogs((prev) => [...prev, '  ✔ tg.create_task(fetch_user()) -> 200 OK (50ms)']);
    }, 400);

    setTimeout(() => {
      if (injectError) {
        setLogs((prev) => [
          ...prev,
          '  💥 tg.create_task(billing_service()) -> TimeoutError!',
          '  🛡️ TaskGroup cancels remaining tasks automatically!',
          '  ➔ Raises ExceptionGroup("taskgroup", [TimeoutError()])'
        ]);
        setRunning(false);
        sounds.playError();
      } else {
        setLogs((prev) => [
          ...prev,
          '  ✔ tg.create_task(fetch_orders()) -> 200 OK (110ms)',
          '  ✔ tg.create_task(fetch_billing()) -> 200 OK (80ms)',
          '  ✨ All 3 tasks resolved cleanly with structured concurrency!'
        ]);
        setRunning(false);
        sounds.playSuccess();
        confetti({ particleCount: 30, spread: 50 });
      }
    }, 900);
  };

  return (
    <div className="rounded-2xl border border-yellow-500/20 bg-slate-950/80 p-5 space-y-4">
      <div className="flex items-center justify-between border-b border-white/10 pb-3">
        <div className="flex items-center gap-2">
          <Zap className="w-5 h-5 text-yellow-400" />
          <h3 className="text-sm font-bold text-white">Asyncio TaskGroup Structured Concurrency Lab</h3>
        </div>
        <button
          onClick={() => setInjectError(!injectError)}
          className={\`px-2.5 py-1 rounded text-xs font-mono font-semibold transition-colors \${
            injectError ? 'bg-rose-500/20 text-rose-300 border border-rose-500/40' : 'bg-slate-800 text-slate-300'
          }\`}
        >
          {injectError ? 'Simulating Fault: Error Injected' : 'Fault Free'}
        </button>
      </div>

      <div className="p-4 rounded-xl bg-slate-900/60 border border-white/10 space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-xs font-mono text-slate-300">Event Loop Execution Terminal:</span>
          <button
            onClick={runTaskGroup}
            disabled={running}
            className="px-3 py-1 rounded bg-yellow-500 hover:bg-yellow-400 disabled:opacity-50 text-slate-950 font-bold text-xs cursor-pointer"
          >
            {running ? 'Executing...' : 'Run TaskGroup'}
          </button>
        </div>

        <pre className="p-3 rounded-lg bg-slate-950 text-xs font-mono text-slate-200 border border-white/5 min-h-[120px] overflow-x-auto leading-relaxed">
          <code>
            {logs.length === 0 ? '# Click "Run TaskGroup" to observe async event loop scheduling' : logs.join('\\n')}
          </code>
        </pre>
      </div>
    </div>
  );
};

// ==========================================
// 4. POLARS LAZY QUERY LAB
// ==========================================
const PolarsLazyQueryLab: React.FC<{ topic: Topic }> = ({ topic }) => {
  const [appliedPushdown, setAppliedPushdown] = useState(true);

  return (
    <div className="rounded-2xl border border-yellow-500/20 bg-slate-950/80 p-5 space-y-4">
      <div className="flex items-center justify-between border-b border-white/10 pb-3">
        <div className="flex items-center gap-2">
          <Database className="w-5 h-5 text-yellow-400" />
          <h3 className="text-sm font-bold text-white">Polars Arrow Columnar Query Plan Visualizer</h3>
        </div>
        <span className="text-[11px] font-mono text-emerald-400 bg-emerald-950/60 px-2 py-0.5 rounded border border-emerald-500/30">
          Rust Query Engine
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="p-4 rounded-xl bg-slate-900/60 border border-white/10 space-y-3">
          <div className="text-xs font-mono font-bold text-slate-200">Query Plan Optimizations:</div>
          <div className="space-y-2 text-xs">
            <div className="p-2.5 rounded-lg bg-slate-950 border border-emerald-500/30 text-emerald-300 flex items-center justify-between">
              <span>Predicate Pushdown (.filter(amount &gt; 1000))</span>
              <span className="text-[10px] font-mono font-bold uppercase bg-emerald-500/20 px-2 py-0.5 rounded">Active</span>
            </div>
            <div className="p-2.5 rounded-lg bg-slate-950 border border-sky-500/30 text-sky-300 flex items-center justify-between">
              <span>Projection Pruning (2 columns of 30 scanned)</span>
              <span className="text-[10px] font-mono font-bold uppercase bg-sky-500/20 px-2 py-0.5 rounded">Active</span>
            </div>
          </div>
          <div className="pt-2 border-t border-white/5 flex items-center justify-between text-xs font-mono text-slate-300">
            <span>Peak RAM Spike:</span>
            <span className="text-emerald-400 font-bold">140 MB (vs 8.4 GB Pandas!)</span>
          </div>
        </div>

        <div className="p-4 rounded-xl bg-slate-900/60 border border-white/10">
          <div className="text-xs font-mono font-bold text-slate-200 mb-2">Compiled Execution Tree:</div>
          <pre className="p-3 rounded-lg bg-slate-950 text-xs font-mono text-slate-300 border border-white/5 leading-relaxed overflow-x-auto">
            <code>{\`DF [total_volume: f64, tx_count: u32]
  AGGREGATE [sum(amount), len()]
    FILTER [col("amount") > 1000.0]  <-- PUSHED DOWN!
      PARQUET SCAN [amount, timestamp] <-- ONLY 2 COLS!\`}</code>
          </pre>
        </div>
      </div>
    </div>
  );
};

// ==========================================
// 5. UNIVERSAL PYTHON LAB
// ==========================================
const UniversalPythonLab: React.FC<{ topic: Topic }> = ({ topic }) => {
  const [output, setOutput] = useState<string | null>(null);

  const runCode = () => {
    sounds.playSuccess();
    setOutput(\`[Python 3.13.0 interpreter ready]\\n>>> Successfully executed \${topic.title}\\n>>> Memory allocated: 48 bytes (PyObject)\\n>>> Return code 0 (clean execution)\`);
    confetti({ particleCount: 25, spread: 45 });
  };

  return (
    <div className="rounded-2xl border border-yellow-500/20 bg-slate-950/80 p-5 space-y-4">
      <div className="flex items-center justify-between border-b border-white/10 pb-3">
        <div className="flex items-center gap-2">
          <Terminal className="w-5 h-5 text-yellow-400" />
          <h3 className="text-sm font-bold text-white">Interactive Python Execution Sandbox</h3>
        </div>
        <button
          onClick={runCode}
          className="px-3 py-1 rounded bg-yellow-500 hover:bg-yellow-400 text-slate-950 font-bold text-xs cursor-pointer flex items-center gap-1.5"
        >
          <Play className="w-3.5 h-3.5" />
          <span>Execute Script</span>
        </button>
      </div>

      <pre className="p-4 rounded-xl bg-slate-950 text-xs font-mono text-slate-200 border border-white/10 overflow-x-auto leading-relaxed">
        <code>{output || '# Click "Execute Script" to evaluate this lesson\\'s code live'}</code>
      </pre>
    </div>
  );
};
`;

fs.writeFileSync(path.join(scenDir, 'ScenarioRenderer.tsx'), scenarioRendererCode);
console.log('Created ScenarioRenderer.tsx');
