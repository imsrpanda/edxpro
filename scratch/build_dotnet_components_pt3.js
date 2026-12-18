const fs = require('fs');
const path = require('path');

const scenariosDir = path.resolve(__dirname, '../edxdotnet/src/components/scenarios');
if (!fs.existsSync(scenariosDir)) {
  fs.mkdirSync(scenariosDir, { recursive: true });
}

fs.writeFileSync(path.join(scenariosDir, 'ScenarioRenderer.tsx'), `import React, { useState } from 'react';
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
  Shield,
  Gauge,
  Box,
} from 'lucide-react';
import { sounds } from '../../utils/sound';
import confetti from 'canvas-confetti';

interface ScenarioRendererProps {
  topic: Topic;
}

export const ScenarioRenderer: React.FC<ScenarioRendererProps> = ({ topic }) => {
  if (topic.id.includes('clr') || topic.id.includes('jit') || topic.id.includes('aot')) {
    return <ClrTieredJitLab topic={topic} />;
  }
  if (topic.id.includes('span') || topic.id.includes('memory') || topic.id.includes('zero') || topic.id.includes('string')) {
    return <SpanMemorySlicingLab topic={topic} />;
  }
  if (topic.id.includes('async') || topic.id.includes('task') || topic.id.includes('concurrency') || topic.id.includes('thread')) {
    return <TaskVsValueTaskLab topic={topic} />;
  }
  if (topic.id.includes('efcore') || topic.id.includes('dbcontext') || topic.id.includes('sql') || topic.id.includes('cache')) {
    return <EfCoreQueryCompilationLab topic={topic} />;
  }
  if (topic.id.includes('resilience') || topic.id.includes('polly') || topic.id.includes('circuit') || topic.id.includes('api')) {
    return <PollyResiliencePipelineLab topic={topic} />;
  }
  return <UniversalDotnetLab topic={topic} />;
};

// ==========================================
// 1. CLR TIERED JIT & DYNAMIC PGO LAB
// ==========================================
const ClrTieredJitLab: React.FC<{ topic: Topic }> = ({ topic }) => {
  const [callCount, setCallCount] = useState(0);

  const isTier1 = callCount >= 30;
  const latency = isTier1 ? 1.8 : 115.0;
  const optimizations = isTier1
    ? ['Dynamic PGO Profiling active', 'Loop unrolling enabled', 'Devirtualization applied', 'Hardware AVX-512 inlining']
    : ['Tier 0 QuickJIT (no code optimizations)', 'Call-site profiling counter incrementing'];

  const invokeMethod = (times: number) => {
    sounds.playClick();
    const next = callCount + times;
    setCallCount(next);
    if (!isTier1 && next >= 30) {
      sounds.playSuccess();
      confetti({ particleCount: 35, spread: 60, origin: { y: 0.7 } });
    }
  };

  const reset = () => {
    sounds.playClick();
    setCallCount(0);
  };

  return (
    <div className="rounded-2xl border border-purple-500/20 bg-slate-950/80 p-5 space-y-5">
      <div className="flex items-center justify-between border-b border-white/10 pb-4">
        <div className="flex items-center gap-2">
          <FlaskConical className="w-5 h-5 text-purple-400" />
          <h3 className="text-sm font-bold text-white">
            CLR Tiered Compilation & Dynamic PGO Lab
          </h3>
        </div>
        <span className="text-xs font-mono px-2 py-0.5 rounded bg-purple-950 text-purple-300 border border-purple-500/30">
          Interactive JIT Simulator
        </span>
      </div>

      {/* Simulator Controls */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <button
          onClick={() => invokeMethod(1)}
          className="p-3 rounded-xl bg-purple-600/20 border border-purple-500/40 hover:bg-purple-600/30 text-xs font-semibold text-purple-200 transition-all cursor-pointer flex items-center justify-center gap-1.5"
        >
          <Play className="w-4 h-4 text-purple-400" />
          <span>Invoke Method (+1)</span>
        </button>
        <button
          onClick={() => invokeMethod(30)}
          className="p-3 rounded-xl bg-indigo-600/20 border border-indigo-500/40 hover:bg-indigo-600/30 text-xs font-semibold text-indigo-200 transition-all cursor-pointer flex items-center justify-center gap-1.5"
        >
          <Zap className="w-4 h-4 text-indigo-400" />
          <span>Warm Up Loop (+30)</span>
        </button>
        <button
          onClick={reset}
          className="p-3 rounded-xl bg-slate-900 border border-white/10 hover:border-white/20 text-xs font-semibold text-slate-300 transition-all cursor-pointer flex items-center justify-center gap-1.5"
        >
          <RotateCcw className="w-4 h-4 text-slate-400" />
          <span>Reset JIT State</span>
        </button>
      </div>

      {/* Visual State Board */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Method Call Counter */}
        <div className="p-4 rounded-xl bg-slate-900/60 border border-white/10 space-y-1">
          <span className="text-[10px] font-mono text-slate-400 uppercase">Invocation Count</span>
          <div className="text-2xl font-mono font-bold text-white">{callCount} calls</div>
          <p className="text-[10px] text-slate-400">PGO Threshold: 30 invocations</p>
        </div>

        {/* Active JIT Tier */}
        <div className="p-4 rounded-xl bg-slate-900/60 border border-white/10 space-y-1">
          <span className="text-[10px] font-mono text-slate-400 uppercase">Active Compilation Tier</span>
          <div className={\`text-lg font-mono font-bold \${isTier1 ? 'text-emerald-400' : 'text-amber-400'}\`}>
            {isTier1 ? 'Tier 1 (Optimized PGO)' : 'Tier 0 (QuickJIT)'}
          </div>
          <p className="text-[10px] text-slate-400">
            {isTier1 ? 'Roslyn Dynamic PGO re-compiled' : 'Fast startup bytecode compilation'}
          </p>
        </div>

        {/* Execution Latency */}
        <div className="p-4 rounded-xl bg-slate-900/60 border border-white/10 space-y-1">
          <span className="text-[10px] font-mono text-slate-400 uppercase">Per-Call Latency</span>
          <div className="text-2xl font-mono font-bold text-purple-400">{latency} ns</div>
          <p className="text-[10px] text-emerald-400 font-mono">
            {isTier1 ? '⚡ 64x Throughput Gain' : 'Baseline un-inlined'}
          </p>
        </div>
      </div>

      {/* Compiler Optimizations Active */}
      <div className="p-4 rounded-xl bg-slate-900/40 border border-white/5 space-y-2">
        <span className="text-[11px] font-mono font-bold text-purple-300 block uppercase">
          Active Assembly Optimizations:
        </span>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          {optimizations.map((opt, i) => (
            <div key={i} className="flex items-center gap-2 text-xs text-slate-300 font-mono">
              <CheckCircle2 className={\`w-3.5 h-3.5 \${isTier1 ? 'text-emerald-400' : 'text-amber-400'}\`} />
              <span>{opt}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

// ==========================================
// 2. SPAN<T> ZERO-ALLOCATION LAB
// ==========================================
const SpanMemorySlicingLab: React.FC<{ topic: Topic }> = ({ topic }) => {
  const [useSpan, setUseSpan] = useState(false);
  const [itemsParsed, setItemsParsed] = useState(1000);

  const allocations = useSpan ? 0 : Math.round(itemsParsed * 64);
  const gcCount = useSpan ? 0 : Math.round(itemsParsed / 350);
  const executionTime = useSpan ? (itemsParsed * 0.002).toFixed(2) : (itemsParsed * 0.045).toFixed(2);

  const toggle = (val: boolean) => {
    sounds.playSwitch();
    setUseSpan(val);
    if (val) {
      confetti({ particleCount: 25, spread: 50, origin: { y: 0.7 } });
    }
  };

  return (
    <div className="rounded-2xl border border-purple-500/20 bg-slate-950/80 p-5 space-y-5">
      <div className="flex items-center justify-between border-b border-white/10 pb-4">
        <div className="flex items-center gap-2">
          <Layers className="w-5 h-5 text-purple-400" />
          <h3 className="text-sm font-bold text-white">
            Span&lt;T&gt; vs String.Substring() Allocation Lab
          </h3>
        </div>
        <span className="text-xs font-mono px-2 py-0.5 rounded bg-purple-950 text-purple-300 border border-purple-500/30">
          Zero-Alloc Benchmark
        </span>
      </div>

      {/* Mode Selector */}
      <div className="flex gap-2">
        <button
          onClick={() => toggle(false)}
          className={\`flex-1 p-3 rounded-xl border text-xs font-semibold transition-all cursor-pointer \${
            !useSpan
              ? 'bg-red-950/40 border-red-500/50 text-red-200 shadow-md'
              : 'bg-slate-900 border-white/5 text-slate-400 hover:text-white'
          }\`}
        >
          ❌ Legacy String.Substring() (Heap Allocations)
        </button>
        <button
          onClick={() => toggle(true)}
          className={\`flex-1 p-3 rounded-xl border text-xs font-semibold transition-all cursor-pointer \${
            useSpan
              ? 'bg-emerald-950/40 border-emerald-500/50 text-emerald-200 shadow-md'
              : 'bg-slate-900 border-white/5 text-slate-400 hover:text-white'
          }\`}
        >
          ✅ Modern ReadOnlySpan&lt;char&gt; (0 Heap Allocs)
        </button>
      </div>

      {/* Metrics Dashboard */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="p-4 rounded-xl bg-slate-900/60 border border-white/10 space-y-1">
          <span className="text-[10px] font-mono text-slate-400 uppercase">Heap Memory Allocated</span>
          <div className={\`text-2xl font-mono font-bold \${useSpan ? 'text-emerald-400' : 'text-red-400'}\`}>
            {allocations} B
          </div>
          <p className="text-[10px] text-slate-400">
            {useSpan ? 'Stack-only ref struct pointer' : 'Gen 0 Ephemeral Garbage'}
          </p>
        </div>

        <div className="p-4 rounded-xl bg-slate-900/60 border border-white/10 space-y-1">
          <span className="text-[10px] font-mono text-slate-400 uppercase">Gen 0 GC Collections</span>
          <div className={\`text-2xl font-mono font-bold \${useSpan ? 'text-emerald-400' : 'text-amber-400'}\`}>
            {gcCount} passes
          </div>
          <p className="text-[10px] text-slate-400">GC execution pauses avoided</p>
        </div>

        <div className="p-4 rounded-xl bg-slate-900/60 border border-white/10 space-y-1">
          <span className="text-[10px] font-mono text-slate-400 uppercase">Execution Time</span>
          <div className="text-2xl font-mono font-bold text-purple-400">{executionTime} ms</div>
          <p className="text-[10px] text-slate-400">Throughput over {itemsParsed} slices</p>
        </div>
      </div>

      {/* Code Snippet Under The Hood */}
      <div className="p-3.5 rounded-xl bg-black/50 border border-white/10 font-mono text-xs text-slate-300">
        <span className="text-[10px] text-purple-400 font-bold block uppercase mb-1">
          Executed Memory Code:
        </span>
        <code>
          {useSpan
            ? 'ReadOnlySpan<char> slice = rawHeader.AsSpan(start, length); // 0 Heap Allocs!'
            : 'string slice = rawHeader.Substring(start, length); // Heap alloc + GC tracking!'}
        </code>
      </div>
    </div>
  );
};

// ==========================================
// 3. TASK VS VALUETASK ASYNC LAB
// ==========================================
const TaskVsValueTaskLab: React.FC<{ topic: Topic }> = ({ topic }) => {
  const [isCached, setIsCached] = useState(true);
  const [useValueTask, setUseValueTask] = useState(true);

  const toggleCached = () => {
    sounds.playSwitch();
    setIsCached(!isCached);
  };

  const toggleType = () => {
    sounds.playClick();
    setUseValueTask(!useValueTask);
  };

  // When cached and using ValueTask: 0 allocations. When Task: 72 bytes even if cached!
  const allocation = isCached ? (useValueTask ? 0 : 72) : (useValueTask ? 128 : 128);

  return (
    <div className="rounded-2xl border border-purple-500/20 bg-slate-950/80 p-5 space-y-5">
      <div className="flex items-center justify-between border-b border-white/10 pb-4">
        <div className="flex items-center gap-2">
          <Zap className="w-5 h-5 text-purple-400" />
          <h3 className="text-sm font-bold text-white">
            Task&lt;T&gt; vs ValueTask&lt;T&gt; Allocation Lab
          </h3>
        </div>
        <span className="text-xs font-mono px-2 py-0.5 rounded bg-purple-950 text-purple-300 border border-purple-500/30">
          Async State Machine
        </span>
      </div>

      {/* Interactive Toggles */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <button
          onClick={toggleCached}
          className={\`p-3 rounded-xl border text-xs font-semibold cursor-pointer transition-all \${
            isCached
              ? 'bg-indigo-950/40 border-indigo-500/40 text-indigo-200'
              : 'bg-slate-900 border-white/10 text-slate-300'
          }\`}
        >
          Operation Path: {isCached ? '⚡ Synchronous Cache Hit' : '🌐 Asynchronous Remote I/O'}
        </button>

        <button
          onClick={toggleType}
          className={\`p-3 rounded-xl border text-xs font-semibold cursor-pointer transition-all \${
            useValueTask
              ? 'bg-purple-950/40 border-purple-500/40 text-purple-200'
              : 'bg-slate-900 border-white/10 text-slate-300'
          }\`}
        >
          Return Signature: {useValueTask ? 'ValueTask<T> (Struct)' : 'Task<T> (Reference Type)'}
        </button>
      </div>

      {/* Memory Impact Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="p-4 rounded-xl bg-slate-900/60 border border-white/10 space-y-1">
          <span className="text-[10px] font-mono text-slate-400 uppercase">State Machine Allocation</span>
          <div className={\`text-2xl font-mono font-bold \${allocation === 0 ? 'text-emerald-400' : 'text-amber-400'}\`}>
            {allocation} Bytes
          </div>
          <p className="text-[10px] text-slate-400">
            {allocation === 0
              ? 'Returned directly on CPU stack — 0 GC footprint!'
              : 'Heap object instantiated to wrap return value.'}
          </p>
        </div>

        <div className="p-4 rounded-xl bg-slate-900/60 border border-white/10 space-y-1">
          <span className="text-[10px] font-mono text-slate-400 uppercase">Architecture Decision</span>
          <div className="text-sm font-semibold text-white">
            {useValueTask
              ? 'Ideal for high-throughput APIs where 90%+ calls hit in-memory cache.'
              : 'Ideal when operation is truly asynchronous and awaits I/O every time.'}
          </div>
          <p className="text-[10px] text-purple-300 font-mono mt-1">Rule: Await ValueTask only ONCE.</p>
        </div>
      </div>
    </div>
  );
};

// ==========================================
// 4. EF CORE QUERY COMPILATION LAB
// ==========================================
const EfCoreQueryCompilationLab: React.FC<{ topic: Topic }> = ({ topic }) => {
  const [useSplitQuery, setUseSplitQuery] = useState(true);
  const [usePooling, setUsePooling] = useState(true);

  const totalRows = useSplitQuery ? 250 : 25000;
  const dbContextAllocs = usePooling ? 0 : 850;

  return (
    <div className="rounded-2xl border border-purple-500/20 bg-slate-950/80 p-5 space-y-5">
      <div className="flex items-center justify-between border-b border-white/10 pb-4">
        <div className="flex items-center gap-2">
          <Database className="w-5 h-5 text-purple-400" />
          <h3 className="text-sm font-bold text-white">
            EF Core 9 Query Splitting & DbContext Pooling Lab
          </h3>
        </div>
        <span className="text-xs font-mono px-2 py-0.5 rounded bg-purple-950 text-purple-300 border border-purple-500/30">
          Relational Performance
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <button
          onClick={() => {
            sounds.playSwitch();
            setUseSplitQuery(!useSplitQuery);
          }}
          className={\`p-3 rounded-xl border text-xs font-semibold cursor-pointer transition-all \${
            useSplitQuery
              ? 'bg-purple-950/40 border-purple-500/40 text-purple-200'
              : 'bg-red-950/40 border-red-500/40 text-red-200'
          }\`}
        >
          Query Mode: {useSplitQuery ? '✅ .AsSplitQuery() (Safe)' : '❌ Cartesian Explosion Join'}
        </button>

        <button
          onClick={() => {
            sounds.playSwitch();
            setUsePooling(!usePooling);
          }}
          className={\`p-3 rounded-xl border text-xs font-semibold cursor-pointer transition-all \${
            usePooling
              ? 'bg-indigo-950/40 border-indigo-500/40 text-indigo-200'
              : 'bg-amber-950/40 border-amber-500/40 text-amber-200'
          }\`}
        >
          DbContext: {usePooling ? '✅ AddDbContextPool (Recycled)' : '❌ new DbContext() (Heavy)'}
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="p-4 rounded-xl bg-slate-900/60 border border-white/10 space-y-1">
          <span className="text-[10px] font-mono text-slate-400 uppercase">Data Streamed from Database</span>
          <div className={\`text-2xl font-mono font-bold \${useSplitQuery ? 'text-emerald-400' : 'text-red-400'}\`}>
            {totalRows.toLocaleString()} rows
          </div>
          <p className="text-[10px] text-slate-400">
            {useSplitQuery ? 'Separate clean SELECTs per collection' : 'Cartesian row duplication over network!'}
          </p>
        </div>

        <div className="p-4 rounded-xl bg-slate-900/60 border border-white/10 space-y-1">
          <span className="text-[10px] font-mono text-slate-400 uppercase">DbContext Allocation Overhead</span>
          <div className={\`text-2xl font-mono font-bold \${usePooling ? 'text-emerald-400' : 'text-amber-400'}\`}>
            {dbContextAllocs} allocations
          </div>
          <p className="text-[10px] text-slate-400">
            {usePooling ? 'Zero allocation from connection pool' : 'Reinstantiating internal DI service providers'}
          </p>
        </div>
      </div>
    </div>
  );
};

// ==========================================
// 5. POLLY V8 RESILIENCE PIPELINE LAB
// ==========================================
const PollyResiliencePipelineLab: React.FC<{ topic: Topic }> = ({ topic }) => {
  const [circuitState, setCircuitState] = useState<'Closed' | 'Open' | 'HalfOpen'>('Closed');
  const [consecutiveFailures, setConsecutiveFailures] = useState(0);

  const simulateFailure = () => {
    sounds.playClick();
    const nextFails = consecutiveFailures + 1;
    setConsecutiveFailures(nextFails);
    if (nextFails >= 3) {
      setCircuitState('Open');
    }
  };

  const simulateSuccess = () => {
    sounds.playSuccess();
    setConsecutiveFailures(0);
    setCircuitState('Closed');
  };

  return (
    <div className="rounded-2xl border border-purple-500/20 bg-slate-950/80 p-5 space-y-5">
      <div className="flex items-center justify-between border-b border-white/10 pb-4">
        <div className="flex items-center gap-2">
          <Shield className="w-5 h-5 text-purple-400" />
          <h3 className="text-sm font-bold text-white">
            Polly v8 Resilience Pipeline & Circuit Breaker Lab
          </h3>
        </div>
        <span className="text-xs font-mono px-2 py-0.5 rounded bg-purple-950 text-purple-300 border border-purple-500/30">
          Fault Tolerance
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <button
          onClick={simulateFailure}
          className="p-3 rounded-xl bg-red-950/40 border border-red-500/40 hover:bg-red-950/60 text-xs font-semibold text-red-200 transition-all cursor-pointer flex items-center justify-center gap-1.5"
        >
          <AlertTriangle className="w-4 h-4 text-red-400" />
          <span>Simulate Downstream HTTP 503 Outage</span>
        </button>

        <button
          onClick={simulateSuccess}
          className="p-3 rounded-xl bg-emerald-950/40 border border-emerald-500/40 hover:bg-emerald-950/60 text-xs font-semibold text-emerald-200 transition-all cursor-pointer flex items-center justify-center gap-1.5"
        >
          <CheckCircle2 className="w-4 h-4 text-emerald-400" />
          <span>Downstream Restored (HTTP 200 OK)</span>
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="p-4 rounded-xl bg-slate-900/60 border border-white/10 space-y-1">
          <span className="text-[10px] font-mono text-slate-400 uppercase">Circuit Breaker State</span>
          <div className={\`text-xl font-mono font-bold \${
            circuitState === 'Closed' ? 'text-emerald-400' : circuitState === 'Open' ? 'text-red-400' : 'text-amber-400'
          }\`}>
            {circuitState}
          </div>
          <p className="text-[10px] text-slate-400">
            {circuitState === 'Closed' ? 'Traffic flowing freely' : 'Failing fast in 0.05ms without hitting network'}
          </p>
        </div>

        <div className="p-4 rounded-xl bg-slate-900/60 border border-white/10 space-y-1">
          <span className="text-[10px] font-mono text-slate-400 uppercase">Consecutive Outages</span>
          <div className="text-xl font-mono font-bold text-white">{consecutiveFailures} faults</div>
          <p className="text-[10px] text-slate-400">Threshold to trip: 3 errors</p>
        </div>

        <div className="p-4 rounded-xl bg-slate-900/60 border border-white/10 space-y-1">
          <span className="text-[10px] font-mono text-slate-400 uppercase">Polly Strategy Chain</span>
          <div className="text-xs font-mono text-purple-300 font-semibold">
            Timeout ➔ Retry ➔ CircuitBreaker ➔ Hedging
          </div>
          <p className="text-[10px] text-slate-400">Zero-alloc Polly v8 builder</p>
        </div>
      </div>
    </div>
  );
};

// ==========================================
// 6. UNIVERSAL .NET LAB
// ==========================================
const UniversalDotnetLab: React.FC<{ topic: Topic }> = ({ topic }) => {
  const [isRunning, setIsRunning] = useState(false);
  const [hasRun, setHasRun] = useState(false);

  const runSimulation = () => {
    sounds.playClick();
    setIsRunning(true);
    setTimeout(() => {
      setIsRunning(false);
      setHasRun(true);
      sounds.playSuccess();
      confetti({ particleCount: 30, spread: 50, origin: { y: 0.7 } });
    }, 800);
  };

  return (
    <div className="rounded-2xl border border-purple-500/20 bg-slate-950/80 p-5 space-y-5">
      <div className="flex items-center justify-between border-b border-white/10 pb-4">
        <div className="flex items-center gap-2">
          <Cpu className="w-5 h-5 text-purple-400" />
          <h3 className="text-sm font-bold text-white">
            .NET 9 Runtime Execution Engine & Telemetry
          </h3>
        </div>
        <span className="text-xs font-mono px-2 py-0.5 rounded bg-purple-950 text-purple-300 border border-purple-500/30">
          CoreCLR 9.0
        </span>
      </div>

      <p className="text-xs text-slate-300 leading-relaxed">
        {topic.summary}
      </p>

      <div className="flex items-center gap-3">
        <button
          onClick={runSimulation}
          disabled={isRunning}
          className="px-4 py-2 rounded-xl bg-purple-600 hover:bg-purple-500 disabled:opacity-50 text-white text-xs font-bold transition-all cursor-pointer flex items-center gap-2 shadow-lg shadow-purple-600/20"
        >
          {isRunning ? (
            <>
              <Activity className="w-4 h-4 animate-spin text-white" />
              <span>Executing via CoreCLR...</span>
            </>
          ) : (
            <>
              <Play className="w-4 h-4" />
              <span>Run .NET 9 Benchmark</span>
            </>
          )}
        </button>
      </div>

      {hasRun && (
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 animate-in fade-in slide-in-from-top-2">
          <div className="p-3.5 rounded-xl bg-slate-900/60 border border-white/10 space-y-1">
            <span className="text-[10px] font-mono text-slate-400 uppercase">Gen 0/1/2 GC Impact</span>
            <div className="text-lg font-mono font-bold text-emerald-400">0 Collections</div>
          </div>
          <div className="p-3.5 rounded-xl bg-slate-900/60 border border-white/10 space-y-1">
            <span className="text-[10px] font-mono text-slate-400 uppercase">JIT Compilation</span>
            <div className="text-lg font-mono font-bold text-purple-400">Tier 1 Optimized</div>
          </div>
          <div className="p-3.5 rounded-xl bg-slate-900/60 border border-white/10 space-y-1">
            <span className="text-[10px] font-mono text-slate-400 uppercase">Status</span>
            <div className="text-lg font-mono font-bold text-emerald-300 flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              Passed
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
`);

console.log('Successfully generated ScenarioRenderer.tsx');
