import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Layers, 
  Cpu, 
  Zap, 
  Activity, 
  CheckCircle2, 
  AlertTriangle, 
  Radio, 
  Lock, 
  RefreshCw, 
  Database, 
  Play, 
  RotateCcw, 
  Binary, 
  Server, 
  ArrowRight,
  Shield,
  Gauge
} from 'lucide-react';
import { sounds } from '../utils/sound';
import confetti from 'canvas-confetti';

interface TopicArchitectureObjectProps {
  topicId: string;
}

export const TopicArchitectureObject: React.FC<TopicArchitectureObjectProps> = ({ topicId }) => {
  if (topicId.includes('jit') || topicId.includes('bytecode') || topicId.includes('vtable')) {
    return <JITExecutionRadarVisualizer />;
  }
  if (topicId.includes('loom') || topicId.includes('thread') || topicId.includes('virtual') || topicId.includes('cas')) {
    return <VirtualThreadsCarrierMatrix />;
  }
  if (topicId.includes('memory') || topicId.includes('gc') || topicId.includes('zgc') || topicId.includes('leak') || topicId.includes('panama')) {
    return <JvmMemorySlabInspector />;
  }
  if (topicId.includes('circuit') || topicId.includes('resilience') || topicId.includes('kafka')) {
    return <CircuitBreakerStateStage />;
  }
  if (topicId.includes('security') || topicId.includes('jwt') || topicId.includes('spring')) {
    return <SpringSecurityFilterChainStage />;
  }

  return <UniversalJavaTelemetry topicId={topicId} />;
};

// ==========================================
// 1. HOTSPOT JIT EXECUTION RADAR
// ==========================================
const JITExecutionRadarVisualizer: React.FC = () => {
  const [iterations, setIterations] = useState<number>(10000);

  const getTier = (count: number) => {
    if (count < 2000) return { tier: 'Tier 0: Interpreter', color: 'text-amber-300', speed: '120ms (Bytecode loop)' };
    if (count < 20000) return { tier: 'Tier 2-3: C1 Client Compiler', color: 'text-cyan-300', speed: '14ms (Client Inlined)' };
    return { tier: 'Tier 4: C2 Server Compiler (OSR)', color: 'text-emerald-400', speed: '0.8ms (Native Assembly)' };
  };

  const activeTier = getTier(iterations);

  return (
    <div className="space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div>
          <h4 className="text-sm font-bold text-white flex items-center gap-2">
            <Cpu className="w-4 h-4 text-amber-400" />
            <span>HotSpot JIT Tiered Compilation Engine</span>
          </h4>
          <p className="text-xs text-slate-400">
            Slide the iteration counter to observe HotSpot transition from Interpreter to C1 and C2 native compilation.
          </p>
        </div>
        <span className={`px-2.5 py-1 rounded-lg text-xs font-mono font-bold bg-slate-950 border border-white/10 ${activeTier.color}`}>
          {activeTier.tier}
        </span>
      </div>

      {/* Progress & Tier Steps */}
      <div className="grid grid-cols-3 gap-2">
        <div className={`p-3 rounded-xl border transition-all ${iterations < 2000 ? 'bg-amber-500/20 border-amber-400 text-white' : 'bg-slate-950/60 border-white/5 text-slate-400'}`}>
          <div className="text-[10px] font-mono font-bold uppercase">Tier 0</div>
          <div className="text-xs font-bold">Interpreter</div>
          <div className="text-[10px] text-slate-400 mt-1">&lt; 2,000 runs</div>
        </div>
        <div className={`p-3 rounded-xl border transition-all ${iterations >= 2000 && iterations < 20000 ? 'bg-cyan-500/20 border-cyan-400 text-white' : 'bg-slate-950/60 border-white/5 text-slate-400'}`}>
          <div className="text-[10px] font-mono font-bold uppercase">Tier 1-3</div>
          <div className="text-xs font-bold">C1 Compiler</div>
          <div className="text-[10px] text-slate-400 mt-1">2,000 - 20,000 runs</div>
        </div>
        <div className={`p-3 rounded-xl border transition-all ${iterations >= 20000 ? 'bg-emerald-500/20 border-emerald-400 text-white shadow-[0_0_15px_rgba(16,185,129,0.3)]' : 'bg-slate-950/60 border-white/5 text-slate-400'}`}>
          <div className="text-[10px] font-mono font-bold uppercase">Tier 4 (HotSpot)</div>
          <div className="text-xs font-bold">C2 Native OSR</div>
          <div className="text-[10px] text-slate-400 mt-1">&gt; 20,000 runs</div>
        </div>
      </div>

      {/* Interactive Slider */}
      <div className="p-4 rounded-2xl bg-slate-950/80 border border-white/5 space-y-2">
        <div className="flex justify-between text-xs font-mono">
          <span className="text-slate-400">Loop Invocations:</span>
          <span className="text-amber-300 font-bold">{iterations.toLocaleString()} calls</span>
        </div>
        <input 
          type="range"
          min="500"
          max="50000"
          step="500"
          value={iterations}
          onChange={(e) => {
            sounds.playClick();
            setIterations(Number(e.target.value));
          }}
          className="w-full accent-amber-500 cursor-pointer"
        />
        <div className="flex justify-between text-[11px] font-mono pt-1 text-slate-400">
          <span>Execution Latency: <strong className="text-white">{activeTier.speed}</strong></span>
          <span>Optimization: <strong className="text-amber-400">{iterations >= 20000 ? 'Aggressive Inlining + Escape Analysis' : 'Interpreted Bytecode'}</strong></span>
        </div>
      </div>
    </div>
  );
};

// ==========================================
// 2. PROJECT LOOM VIRTUAL THREADS MATRIX
// ==========================================
const VirtualThreadsCarrierMatrix: React.FC = () => {
  const [virtualThreads, setVirtualThreads] = useState<number>(50000);
  const [isBlocking, setIsBlocking] = useState<boolean>(false);

  return (
    <div className="space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div>
          <h4 className="text-sm font-bold text-white flex items-center gap-2">
            <Zap className="w-4 h-4 text-purple-400" />
            <span>Project Loom: Virtual Thread Carrier Multiplexer</span>
          </h4>
          <p className="text-xs text-slate-400">
            Millions of virtual threads mount and unmount seamlessly across 8 OS carrier threads.
          </p>
        </div>
        <span className="px-2.5 py-1 rounded-lg text-xs font-mono font-bold bg-purple-950/80 border border-purple-500/40 text-purple-200">
          {virtualThreads.toLocaleString()} Virtual Threads Active
        </span>
      </div>

      {/* 8 Carrier Threads Physical Matrix */}
      <div className="grid grid-cols-4 sm:grid-cols-8 gap-2">
        {[1, 2, 3, 4, 5, 6, 7, 8].map(cpu => (
          <div key={cpu} className={`p-2 rounded-xl border text-center transition-all ${
            isBlocking 
              ? 'bg-purple-950/40 border-purple-500/30 text-purple-300' 
              : 'bg-emerald-950/40 border-emerald-500/40 text-emerald-300 shadow-sm'
          }`}>
            <span className="text-[10px] font-mono font-bold block">Carrier #{cpu}</span>
            <span className="text-[9px] text-slate-400 block mt-0.5">
              {isBlocking ? 'Unmounted (I/O)' : '100% Active'}
            </span>
          </div>
        ))}
      </div>

      {/* Simulator Controls */}
      <div className="p-4 rounded-2xl bg-slate-950/80 border border-white/5 space-y-3">
        <div className="flex justify-between items-center text-xs font-mono">
          <span className="text-slate-400">Virtual Thread Volume:</span>
          <span className="text-purple-300 font-bold">{virtualThreads.toLocaleString()} threads</span>
        </div>
        <input 
          type="range"
          min="1000"
          max="500000"
          step="5000"
          value={virtualThreads}
          onChange={(e) => {
            sounds.playClick();
            setVirtualThreads(Number(e.target.value));
          }}
          className="w-full accent-purple-500 cursor-pointer"
        />

        <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-white/5">
          <button
            onClick={() => {
              sounds.playSwitch();
              setIsBlocking(!isBlocking);
              if (!isBlocking) {
                confetti({ particleCount: 25, spread: 45 });
              }
            }}
            className={`px-3 py-1.5 rounded-xl font-mono text-xs font-bold transition-all cursor-pointer ${
              isBlocking 
                ? 'bg-purple-500 text-slate-950 hover:bg-purple-400 shadow-lg' 
                : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
            }`}
          >
            {isBlocking ? '🔄 Resume Virtual Threads' : '⏸️ Trigger 100ms Blocking Socket I/O'}
          </button>
          <span className="text-[11px] font-mono text-slate-400">
            Memory Footprint: <strong className="text-emerald-400">~{Math.round(virtualThreads * 0.0004)} MB (Heap only)</strong>
          </span>
        </div>
      </div>
    </div>
  );
};

// ==========================================
// 3. JVM MEMORY SLAB INSPECTOR
// ==========================================
const JvmMemorySlabInspector: React.FC = () => {
  const [allocationMb, setAllocationMb] = useState<number>(420);
  const maxHeap = 1024;

  const eden = Math.min(256, allocationMb * 0.4);
  const survivors = Math.min(128, allocationMb * 0.2);
  const tenured = Math.min(640, allocationMb * 0.4);

  return (
    <div className="space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div>
          <h4 className="text-sm font-bold text-white flex items-center gap-2">
            <Database className="w-4 h-4 text-emerald-400" />
            <span>JVM Memory Slab Inspector &amp; ZGC Generations</span>
          </h4>
          <p className="text-xs text-slate-400">
            Observe object lifecycles: Eden allocation, Survivor aging, and Tenured promotion.
          </p>
        </div>
        <span className="px-2.5 py-1 rounded-lg text-xs font-mono font-bold bg-emerald-950 border border-emerald-500/40 text-emerald-300">
          ZGC Pause: 0.3ms (Sub-millisecond)
        </span>
      </div>

      {/* Visual Memory Blocks */}
      <div className="space-y-2">
        <div className="flex justify-between text-xs font-mono text-slate-400">
          <span>Eden: {Math.round(eden)} MB</span>
          <span>Survivors (S0/S1): {Math.round(survivors)} MB</span>
          <span>Tenured (Old Gen): {Math.round(tenured)} MB</span>
        </div>
        <div className="h-6 w-full rounded-xl bg-slate-950 overflow-hidden flex border border-white/10 p-0.5">
          <div style={{ width: `${(eden / maxHeap) * 100}%` }} className="bg-amber-500/80 h-full rounded-l transition-all" title="Eden" />
          <div style={{ width: `${(survivors / maxHeap) * 100}%` }} className="bg-teal-500/80 h-full transition-all" title="Survivors" />
          <div style={{ width: `${(tenured / maxHeap) * 100}%` }} className="bg-blue-500/80 h-full rounded-r transition-all" title="Tenured" />
        </div>
      </div>

      {/* Allocation Controls */}
      <div className="p-4 rounded-2xl bg-slate-950/80 border border-white/5 space-y-2">
        <div className="flex justify-between text-xs font-mono">
          <span className="text-slate-400">Heap Utilization:</span>
          <span className="text-emerald-400 font-bold">{allocationMb} MB / {maxHeap} MB</span>
        </div>
        <input 
          type="range"
          min="100"
          max="1000"
          step="20"
          value={allocationMb}
          onChange={(e) => {
            sounds.playClick();
            setAllocationMb(Number(e.target.value));
          }}
          className="w-full accent-emerald-500 cursor-pointer"
        />
        <div className="flex justify-between text-[11px] font-mono text-slate-400 pt-1">
          <button 
            onClick={() => {
              sounds.playSuccess();
              setAllocationMb(150);
              confetti({ particleCount: 20, spread: 30 });
            }}
            className="px-2.5 py-1 rounded bg-emerald-500/20 text-emerald-300 hover:bg-emerald-500/30 font-bold border border-emerald-500/40 cursor-pointer"
          >
            Trigger ZGC Concurrent Collection
          </button>
          <span>Metaspace: <strong className="text-white">68 MB (Native OS RAM)</strong></span>
        </div>
      </div>
    </div>
  );
};

// ==========================================
// 4. RESILIENCE4J CIRCUIT BREAKER STAGE
// ==========================================
const CircuitBreakerStateStage: React.FC = () => {
  const [failureRate, setFailureRate] = useState<number>(20);

  const getState = (rate: number) => {
    if (rate >= 50) return { state: 'OPEN (Tripped)', color: 'bg-rose-500/20 text-rose-300 border-rose-500/50', desc: 'Failing fast: returning fallback instantly without calling remote API' };
    if (rate >= 35) return { state: 'HALF-OPEN (Trial)', color: 'bg-amber-500/20 text-amber-300 border-amber-500/50', desc: 'Permitting 3 trial requests to test if provider recovered' };
    return { state: 'CLOSED (Healthy)', color: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/50', desc: 'All requests executing normally; tracking sliding window metrics' };
  };

  const current = getState(failureRate);

  return (
    <div className="space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div>
          <h4 className="text-sm font-bold text-white flex items-center gap-2">
            <Shield className="w-4 h-4 text-amber-400" />
            <span>Resilience4j Circuit Breaker State Machine</span>
          </h4>
          <p className="text-xs text-slate-400">
            Simulate downstream provider failure rates to watch the circuit breaker trip and recover.
          </p>
        </div>
        <span className={`px-2.5 py-1 rounded-lg text-xs font-mono font-bold border ${current.color}`}>
          {current.state}
        </span>
      </div>

      <div className="p-3.5 rounded-xl bg-slate-950/80 border border-white/5 text-xs text-slate-300">
        {current.desc}
      </div>

      {/* Failure Rate Slider */}
      <div className="p-4 rounded-2xl bg-slate-950/80 border border-white/5 space-y-2">
        <div className="flex justify-between text-xs font-mono">
          <span className="text-slate-400">Downstream Provider Error Rate:</span>
          <span className={`font-bold ${failureRate >= 50 ? 'text-rose-400' : 'text-emerald-400'}`}>
            {failureRate}% (Threshold: 50%)
          </span>
        </div>
        <input 
          type="range"
          min="0"
          max="100"
          step="5"
          value={failureRate}
          onChange={(e) => {
            sounds.playClick();
            setFailureRate(Number(e.target.value));
          }}
          className="w-full accent-amber-500 cursor-pointer"
        />
        <div className="flex justify-between text-[11px] font-mono text-slate-400 pt-1">
          <span>Sliding Window: <strong>Count-Based (100 calls)</strong></span>
          <span>Wait in Open: <strong>5000 ms</strong></span>
        </div>
      </div>
    </div>
  );
};

// ==========================================
// 5. SPRING SECURITY FILTER CHAIN
// ==========================================
const SpringSecurityFilterChainStage: React.FC = () => {
  const filters = [
    { name: 'CorsFilter', role: 'Validates Origin' },
    { name: 'CsrfFilter', role: 'Disabled for Stateless REST' },
    { name: 'JwtAuthFilter', role: 'Extracts Bearer Token & Verifies Signature' },
    { name: 'UsernamePasswordAuth', role: 'Establishes SecurityContext' },
    { name: 'AuthorizationFilter', role: 'Evaluates @PreAuthorize Roles' }
  ];

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h4 className="text-sm font-bold text-white flex items-center gap-2">
            <Lock className="w-4 h-4 text-amber-400" />
            <span>Spring Security 6: SecurityFilterChain Pipeline</span>
          </h4>
          <p className="text-xs text-slate-400">
            Request execution flow through the stateless filter chain.
          </p>
        </div>
        <span className="text-xs font-mono text-emerald-400 font-bold bg-slate-950 px-2.5 py-1 rounded-lg border border-white/5">
          Stateless JWT
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-5 gap-2">
        {filters.map((f, idx) => (
          <div key={idx} className="p-3 rounded-xl bg-slate-950/80 border border-white/10 text-center space-y-1">
            <span className="text-[10px] font-mono font-bold text-amber-400 block">Step {idx + 1}</span>
            <div className="text-xs font-bold text-white truncate">{f.name}</div>
            <p className="text-[9px] text-slate-400 leading-tight">{f.role}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

// ==========================================
// 6. DEFAULT UNIVERSAL TELEMETRY
// ==========================================
const UniversalJavaTelemetry: React.FC<{ topicId: string }> = ({ topicId }) => {
  return (
    <div className="p-4 rounded-2xl bg-slate-950/80 border border-white/5 flex items-center justify-between">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl bg-amber-500/20 border border-amber-400/40 flex items-center justify-center">
          <Server className="w-5 h-5 text-amber-300" />
        </div>
        <div>
          <h4 className="text-xs font-bold text-white font-mono">Live JVM Telemetry Stage</h4>
          <p className="text-[11px] text-slate-400">Runtime: Java 21 LTS | HotSpot 64-Bit Server VM</p>
        </div>
      </div>
      <div className="text-right font-mono text-xs">
        <span className="text-emerald-400 font-bold block">100% Operational</span>
        <span className="text-[10px] text-slate-500">P99: 0.6ms</span>
      </div>
    </div>
  );
};
