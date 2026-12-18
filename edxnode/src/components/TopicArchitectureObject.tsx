import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Layers, 
  Eye, 
  Shield, 
  Sparkles, 
  Sliders, 
  Cpu, 
  Zap, 
  Activity, 
  CheckCircle2, 
  AlertTriangle,
  Radio,
  Lock,
  RefreshCw,
  Search,
  Code,
  Database,
  Play,
  RotateCcw,
  Binary,
  Server,
  ArrowRight
} from 'lucide-react';
import { sounds } from '../utils/sound';
import confetti from 'canvas-confetti';

interface TopicArchitectureObjectProps {
  topicId: string;
}

export const TopicArchitectureObject: React.FC<TopicArchitectureObjectProps> = ({ topicId }) => {
  if (topicId.includes('event-loop') || topicId.includes('libuv') || topicId.includes('architecture')) {
    return <EventLoopRadarVisualizer />;
  }
  if (topicId.includes('stream') || topicId.includes('pipe') || topicId.includes('backpressure')) {
    return <StreamBackpressureHydroStage />;
  }
  if (topicId.includes('buffer') || topicId.includes('binary')) {
    return <BufferMemorySlabInspector />;
  }
  if (topicId.includes('worker') || topicId.includes('thread') || topicId.includes('cluster')) {
    return <WorkerThreadsCpuMatrix />;
  }
  if (topicId.includes('async') || topicId.includes('storage') || topicId.includes('http')) {
    return <AsyncLocalStorageTracerStage />;
  }
  if (topicId.includes('heap') || topicId.includes('leak') || topicId.includes('profiling')) {
    return <HeapSnapshotLeakVault />;
  }
  if (topicId.includes('fastify') || topicId.includes('schema') || topicId.includes('microservice')) {
    return <FastifyAjvCompilerStage />;
  }

  return <UniversalNodeTelemetry topicId={topicId} />;
};

// ==========================================
// 1. EVENT LOOP 6-PHASE RADAR VISUALIZER
// ==========================================
const EventLoopRadarVisualizer: React.FC = () => {
  const [activePhaseIndex, setActivePhaseIndex] = useState<number>(0);
  const [microtasksCount, setMicrotasksCount] = useState<number>(2);

  const phases = [
    { name: '1. Timers', desc: 'setTimeout & setInterval min-heap callbacks execute', color: '#f59e0b' },
    { name: '2. Pending I/O', desc: 'OS system operation errors (ECONNREFUSED, pipe errors)', color: '#c084fc' },
    { name: '3. Idle / Prepare', desc: 'Internal Libuv housekeeping', color: '#64748b' },
    { name: '4. Poll Phase', desc: 'Calculate I/O blocking wait & execute socket read/writes', color: '#22d3ee' },
    { name: '5. Check Phase', desc: 'setImmediate() callbacks run specifically here!', color: '#10b981' },
    { name: '6. Close Phase', desc: 'socket.on("close") cleanup handlers', color: '#f43f5e' }
  ];

  const handleStepPhase = () => {
    sounds.playSwitch();
    setActivePhaseIndex((prev) => (prev + 1) % phases.length);
  };

  const handlePushMicrotask = () => {
    sounds.playClick();
    setMicrotasksCount((c) => c + 1);
  };

  const handleDrainMicrotasks = () => {
    sounds.playSuccess();
    setMicrotasksCount(0);
    confetti({ particleCount: 25, spread: 40 });
  };

  return (
    <div className="p-6 rounded-3xl bg-slate-950/90 border border-emerald-500/30 shadow-2xl space-y-5">
      <div className="flex items-center justify-between flex-wrap gap-2">
        <div className="flex items-center gap-2 text-emerald-400 font-bold text-sm tracking-wide uppercase">
          <Activity className="w-4 h-4 animate-pulse" /> Interactive Architecture Object: Libuv 6-Phase Event Loop
        </div>
        <span className="text-[11px] px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 font-mono">
          Non-Blocking Demultiplexer
        </span>
      </div>

      <p className="text-xs text-slate-300">
        The Event Loop cycles continuously through 6 distinct phases. Between EVERY phase, the VIP microtask queue (process.nextTick &amp; Promise.then) drains completely!
      </p>

      {/* Interactive Controls */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Phase Carousel */}
        <div className="p-4 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-300">Current Phase:</span>
            <button
              onClick={handleStepPhase}
              className="px-3 py-1 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-mono text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer"
            >
              <span>Next Phase</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div
            className="p-3 rounded-xl border text-left transition-all"
            style={{
              backgroundColor: 'rgba(15, 23, 42, 0.9)',
              borderColor: phases[activePhaseIndex].color,
              boxShadow: `0 0 15px ${phases[activePhaseIndex].color}25`
            }}
          >
            <div className="text-sm font-bold text-white mb-1" style={{ color: phases[activePhaseIndex].color }}>
              {phases[activePhaseIndex].name}
            </div>
            <p className="text-xs text-slate-300 leading-relaxed">
              {phases[activePhaseIndex].desc}
            </p>
          </div>

          <div className="flex items-center justify-between text-[10px] font-mono text-slate-400">
            <span>Phase {activePhaseIndex + 1} of 6</span>
            <span className="text-emerald-400">Deterministic Order</span>
          </div>
        </div>

        {/* Microtask VIP Queue Box */}
        <div className="p-4 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-amber-300 flex items-center gap-1.5">
              <Zap className="w-3.5 h-3.5" /> VIP Microtask Queue:
            </span>
            <div className="flex items-center gap-1.5">
              <button
                onClick={handlePushMicrotask}
                className="px-2 py-1 rounded bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-mono cursor-pointer"
              >
                + nextTick()
              </button>
              <button
                onClick={handleDrainMicrotasks}
                className="px-2 py-1 rounded bg-amber-600 hover:bg-amber-500 text-white text-xs font-mono font-bold cursor-pointer"
              >
                Drain ({microtasksCount})
              </button>
            </div>
          </div>

          <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 flex items-center gap-2 overflow-x-auto min-h-[48px]">
            {microtasksCount === 0 ? (
              <span className="text-xs text-slate-500 italic">Queue is clear! Event loop flows smoothly.</span>
            ) : (
              Array.from({ length: microtasksCount }).map((_, i) => (
                <span
                  key={i}
                  className="px-2 py-0.5 rounded-md bg-amber-500/20 border border-amber-500/40 text-amber-300 text-[10px] font-mono whitespace-nowrap animate-pulse"
                >
                  process.nextTick #{i + 1}
                </span>
              ))
            )}
          </div>

          <p className="text-[10px] text-slate-400">
            Microtasks have ultimate priority. If nextTick recurses infinitely, the event loop starves completely!
          </p>
        </div>
      </div>
    </div>
  );
};

// ==========================================
// 2. STREAMS BACKPRESSURE HYDRO STAGE
// ==========================================
const StreamBackpressureHydroStage: React.FC = () => {
  const [highWaterMark, setHighWaterMark] = useState<number>(64);
  const [currentBuffer, setCurrentBuffer] = useState<number>(32);
  const [isDraining, setIsDraining] = useState<boolean>(false);

  const isFull = currentBuffer >= highWaterMark;

  const handleProduceChunk = () => {
    if (isFull) {
      sounds.playError();
      return;
    }
    sounds.playClick();
    setCurrentBuffer((prev) => Math.min(prev + 16, highWaterMark));
  };

  const handleDrain = () => {
    sounds.playSuccess();
    setIsDraining(true);
    setTimeout(() => {
      setCurrentBuffer(0);
      setIsDraining(false);
      confetti({ particleCount: 30, spread: 50 });
    }, 400);
  };

  return (
    <div className="p-6 rounded-3xl bg-slate-950/90 border border-cyan-500/30 shadow-2xl space-y-5">
      <div className="flex items-center justify-between flex-wrap gap-2">
        <div className="flex items-center gap-2 text-cyan-400 font-bold text-sm tracking-wide uppercase">
          <Activity className="w-4 h-4 animate-pulse" /> Interactive Architecture Object: Stream Backpressure Hydraulic Valve
        </div>
        <span className="text-[11px] px-2.5 py-0.5 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 font-mono">
          highWaterMark: {highWaterMark} KB
        </span>
      </div>

      <p className="text-xs text-slate-300">
        When a writable stream buffer hits <code className="text-cyan-300 font-mono">highWaterMark</code>, <code className="text-rose-400 font-mono">write()</code> returns <strong className="text-rose-400">false</strong>. The readable stream must pause until the internal buffer emits <strong className="text-emerald-400">"drain"</strong>!
      </p>

      {/* Hydraulic Meter */}
      <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 space-y-4">
        <div className="flex items-center justify-between text-xs font-mono">
          <span className="text-slate-300">Internal Socket Buffer:</span>
          <span className={`font-bold ${isFull ? 'text-rose-400 animate-pulse' : 'text-cyan-300'}`}>
            {currentBuffer} KB / {highWaterMark} KB {isFull ? '(BACKPRESSURE ACTIVE!)' : ''}
          </span>
        </div>

        {/* Progress Bar */}
        <div className="w-full h-5 rounded-full bg-slate-950 border border-slate-800 overflow-hidden relative">
          <motion.div
            className={`h-full transition-all duration-300 ${
              isFull ? 'bg-rose-500 shadow-[0_0_15px_#f43f5e]' : 'bg-gradient-to-r from-cyan-500 to-emerald-500'
            }`}
            style={{ width: `${(currentBuffer / highWaterMark) * 100}%` }}
          />
        </div>

        <div className="flex items-center justify-between gap-3 pt-2">
          <button
            onClick={handleProduceChunk}
            disabled={isFull}
            className={`px-4 py-2 rounded-xl font-mono text-xs font-bold transition-all cursor-pointer ${
              isFull
                ? 'bg-slate-800 text-slate-500 cursor-not-allowed'
                : 'bg-cyan-600 hover:bg-cyan-500 text-white shadow-lg shadow-cyan-600/30'
            }`}
          >
            {isFull ? 'write() returned FALSE 🛑' : 'writable.write(16KB chunk) ➔'}
          </button>

          <button
            onClick={handleDrain}
            disabled={currentBuffer === 0}
            className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-mono text-xs font-bold transition-all shadow-lg shadow-emerald-600/30 cursor-pointer disabled:opacity-50"
          >
            {isDraining ? 'Flushing wire...' : 'Emit "drain" (Flush to Client) ⚡'}
          </button>
        </div>
      </div>
    </div>
  );
};

// ==========================================
// 3. BUFFER MEMORY SLAB INSPECTOR
// ==========================================
const BufferMemorySlabInspector: React.FC = () => {
  const [sliceStart, setSliceStart] = useState<number>(0);
  const [sliceEnd, setSliceEnd] = useState<number>(4);

  const rawBytes = [
    { hex: '0x4E', char: 'N' },
    { hex: '0x6F', char: 'o' },
    { hex: '0x64', char: 'd' },
    { hex: '0x65', char: 'e' },
    { hex: '0x2E', char: '.' },
    { hex: '0x6A', char: 'j' },
    { hex: '0x73', char: 's' },
    { hex: '0x21', char: '!' }
  ];

  return (
    <div className="p-6 rounded-3xl bg-slate-950/90 border border-emerald-500/30 shadow-2xl space-y-5">
      <div className="flex items-center justify-between flex-wrap gap-2">
        <div className="flex items-center gap-2 text-emerald-400 font-bold text-sm tracking-wide uppercase">
          <Activity className="w-4 h-4 animate-pulse" /> Interactive Architecture Object: 8KB Slab Allocator &amp; Zero-Copy Slices
        </div>
        <span className="text-[11px] px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 font-mono">
          C++ Raw ArrayBuffer
        </span>
      </div>

      <p className="text-xs text-slate-300">
        In Node.js, <code className="text-emerald-300 font-mono">buf.subarray()</code> or <code className="text-emerald-300 font-mono">buf.slice()</code> does NOT copy memory! It creates a new Buffer instance pointing to the EXACT same underlying C++ byte slab.
      </p>

      {/* Byte Cells */}
      <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 space-y-4">
        <div className="grid grid-cols-4 sm:grid-cols-8 gap-2">
          {rawBytes.map((b, idx) => {
            const isInSlice = idx >= sliceStart && idx < sliceEnd;
            return (
              <div
                key={idx}
                className={`p-2.5 rounded-xl text-center border font-mono transition-all ${
                  isInSlice
                    ? 'bg-emerald-950/80 border-emerald-400 text-emerald-200 shadow-md shadow-emerald-500/20 scale-105'
                    : 'bg-slate-950 border-slate-800 text-slate-400'
                }`}
              >
                <div className="text-xs font-bold text-white">{b.char}</div>
                <div className="text-[10px] text-emerald-400/80 mt-1">{b.hex}</div>
                <div className="text-[8px] text-slate-500 mt-0.5">[{idx}]</div>
              </div>
            );
          })}
        </div>

        <div className="flex items-center justify-between text-xs font-mono text-slate-400 pt-2 border-t border-slate-800">
          <span>Slab Pointer: buf.subarray({sliceStart}, {sliceEnd})</span>
          <span className="text-emerald-400 font-bold">
            Zero Allocation Overhead (0 Bytes Copied)
          </span>
        </div>
      </div>
    </div>
  );
};

// ==========================================
// 4. WORKER THREADS CPU MATRIX
// ==========================================
const WorkerThreadsCpuMatrix: React.FC = () => {
  const [workerCount, setWorkerCount] = useState<number>(4);
  const [jobsActive, setJobsActive] = useState<boolean>(false);

  const handleRunBench = () => {
    sounds.playLevelUp();
    setJobsActive(true);
    setTimeout(() => {
      setJobsActive(false);
      confetti({ particleCount: 35, spread: 60 });
    }, 1500);
  };

  return (
    <div className="p-6 rounded-3xl bg-slate-950/90 border border-purple-500/30 shadow-2xl space-y-5">
      <div className="flex items-center justify-between flex-wrap gap-2">
        <div className="flex items-center gap-2 text-purple-400 font-bold text-sm tracking-wide uppercase">
          <Activity className="w-4 h-4 animate-pulse" /> Interactive Architecture Object: Multi-Core Worker Threads Matrix
        </div>
        <span className="text-[11px] px-2.5 py-0.5 rounded-full bg-purple-500/20 text-purple-300 border border-purple-500/40 font-mono">
          SharedArrayBuffer &amp; Atomics
        </span>
      </div>

      <p className="text-xs text-slate-300">
        Worker Threads run independent V8 isolates with separate memory heaps on physical OS threads. The main event loop remains 100% fluid even during heavy cryptographic hashing or image resizing!
      </p>

      {/* Grid of CPU Cores */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {Array.from({ length: workerCount }).map((_, i) => (
          <div
            key={i}
            className={`p-4 rounded-2xl border text-center font-mono space-y-1 transition-all ${
              jobsActive
                ? 'bg-purple-950/60 border-purple-400 text-purple-200 animate-pulse'
                : 'bg-slate-900 border-slate-800 text-slate-400'
            }`}
          >
            <Cpu className="w-5 h-5 mx-auto text-purple-400" />
            <div className="text-xs font-bold text-white">Thread #{i + 1}</div>
            <div className="text-[10px] text-purple-300">
              {jobsActive ? '100% CPU Hashing' : 'Idle (Waiting)'}
            </div>
          </div>
        ))}
      </div>

      <div className="flex items-center justify-between pt-2">
        <span className="text-xs font-mono text-slate-400">
          Main V8 Thread Latency: <strong className="text-emerald-400">0.4ms (Instant)</strong>
        </span>
        <button
          onClick={handleRunBench}
          className="px-4 py-2 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-mono text-xs font-bold transition-all shadow-lg shadow-purple-600/30 cursor-pointer"
        >
          {jobsActive ? 'Computing Parallel Work...' : 'Dispatch CPU Workload ➔'}
        </button>
      </div>
    </div>
  );
};

// ==========================================
// 5. ASYNC LOCAL STORAGE TRACER
// ==========================================
const AsyncLocalStorageTracerStage: React.FC = () => {
  const [currentTraceId, setCurrentTraceId] = useState<string>('trace-7fa19c');

  const handleGenTrace = () => {
    sounds.playClick();
    setCurrentTraceId(`trace-${Math.random().toString(16).substring(2, 8)}`);
  };

  return (
    <div className="p-6 rounded-3xl bg-slate-950/90 border border-cyan-500/30 shadow-2xl space-y-5">
      <div className="flex items-center justify-between flex-wrap gap-2">
        <div className="flex items-center gap-2 text-cyan-400 font-bold text-sm tracking-wide uppercase">
          <Activity className="w-4 h-4 animate-pulse" /> Interactive Architecture Object: AsyncLocalStorage Context Propagation
        </div>
        <button
          onClick={handleGenTrace}
          className="text-[11px] px-2.5 py-0.5 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 font-mono hover:bg-cyan-500/30 cursor-pointer"
        >
          New Ingress Request ➔
        </button>
      </div>

      <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 space-y-3 font-mono text-xs">
        <div className="p-2.5 rounded-xl bg-slate-950 border border-cyan-500/40 flex items-center justify-between">
          <span className="text-slate-400">1. HTTP Middleware:</span>
          <span className="text-cyan-300 font-bold">traceStorage.run(&#123; traceId: "{currentTraceId}" &#125;)</span>
        </div>
        <div className="p-2.5 rounded-xl bg-slate-950 border border-purple-500/40 flex items-center justify-between ml-4">
          <span className="text-slate-400">2. Deep Service Call:</span>
          <span className="text-purple-300 font-bold">await db.query(...)</span>
        </div>
        <div className="p-2.5 rounded-xl bg-slate-950 border border-emerald-500/40 flex items-center justify-between ml-8">
          <span className="text-slate-400">3. Audit Logger:</span>
          <span className="text-emerald-300 font-bold">logger.info() reads traceId: "{currentTraceId}"</span>
        </div>
      </div>
    </div>
  );
};

// ==========================================
// 6. HEAP SNAPSHOT LEAK VAULT
// ==========================================
const HeapSnapshotLeakVault: React.FC = () => {
  return (
    <div className="p-6 rounded-3xl bg-slate-950/90 border border-rose-500/30 shadow-2xl space-y-4">
      <div className="flex items-center justify-between flex-wrap gap-2">
        <div className="flex items-center gap-2 text-rose-400 font-bold text-sm tracking-wide uppercase">
          <Activity className="w-4 h-4 animate-pulse" /> Interactive Architecture Object: V8 Heap Snapshot Retainers
        </div>
        <span className="text-[11px] px-2.5 py-0.5 rounded-full bg-rose-500/20 text-rose-300 border border-rose-500/40 font-mono">
          v8.getHeapSnapshot()
        </span>
      </div>
      <p className="text-xs text-slate-300">
        Memory leaks in Node.js occur when uncollected closures or global arrays keep objects reachable from GC roots. Capture two snapshots and use the "Objects allocated between Snapshot 1 and 2" diff filter!
      </p>
    </div>
  );
};

// ==========================================
// 7. FASTIFY AJV COMPILER STAGE
// ==========================================
const FastifyAjvCompilerStage: React.FC = () => {
  return (
    <div className="p-6 rounded-3xl bg-slate-950/90 border border-emerald-500/30 shadow-2xl space-y-4">
      <div className="flex items-center justify-between flex-wrap gap-2">
        <div className="flex items-center gap-2 text-emerald-400 font-bold text-sm tracking-wide uppercase">
          <Activity className="w-4 h-4 animate-pulse" /> Interactive Architecture Object: Fastify Pre-Compiled Ajv Schema
        </div>
        <span className="text-[11px] px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 font-mono">
          fast-json-stringify
        </span>
      </div>
      <p className="text-xs text-slate-300">
        Fastify compiles validation schemas and serialization functions once at startup, completely eliminating runtime object crawling and achieving over 100,000 req/sec on commodity hardware.
      </p>
    </div>
  );
};

// ==========================================
// UNIVERSAL TELEMETRY OBJECT
// ==========================================
const UniversalNodeTelemetry: React.FC<{ topicId: string }> = ({ topicId }) => {
  return (
    <div className="p-6 rounded-3xl bg-slate-950/90 border border-emerald-500/30 shadow-2xl flex items-center justify-between">
      <div className="space-y-1">
        <div className="text-sm font-bold text-emerald-400 uppercase tracking-wide">
          Node.js Engine Architecture Object
        </div>
        <p className="text-xs text-slate-400 font-mono">
          Active Module: {topicId} • Single-Threaded V8 Core • Asynchronous Non-Blocking I/O
        </p>
      </div>
      <Server className="w-8 h-8 text-emerald-400 animate-pulse" />
    </div>
  );
};
