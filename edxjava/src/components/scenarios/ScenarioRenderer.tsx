import React, { useState } from 'react';
import { Topic } from '../../types';
import { 
  FlaskConical, 
  Cpu, 
  Database, 
  Terminal, 
  Zap, 
  Activity, 
  ShieldCheck, 
  Layers, 
  ArrowRight,
  Sparkles,
  Lock,
  Play,
  RotateCcw,
  Binary
} from 'lucide-react';
import { sounds } from '../../utils/sound';
import confetti from 'canvas-confetti';

interface ScenarioRendererProps {
  topic: Topic;
}

export const ScenarioRenderer: React.FC<ScenarioRendererProps> = ({ topic }) => {
  if (topic.id.includes('hashmap') || topic.id.includes('collection')) {
    return <HashMapTreeificationLab topic={topic} />;
  }

  if (topic.id.includes('validation') || topic.id.includes('rest') || topic.id.includes('problem')) {
    return <SpringRESTValidationLab topic={topic} />;
  }

  if (topic.id.includes('jit') || topic.id.includes('bytecode') || topic.id.includes('vtable')) {
    return <JITInteractiveLab topic={topic} />;
  }

  if (topic.id.includes('loom') || topic.id.includes('thread') || topic.id.includes('virtual') || topic.id.includes('cas')) {
    return <VirtualThreadsInteractiveLab topic={topic} />;
  }

  if (topic.id.includes('buffer') || topic.id.includes('nio') || topic.id.includes('memory') || topic.id.includes('panama')) {
    return <DirectByteBufferInteractiveLab topic={topic} />;
  }

  if (topic.id.includes('circuit') || topic.id.includes('resilience') || topic.id.includes('kafka')) {
    return <CircuitBreakerInteractiveLab topic={topic} />;
  }

  return <UniversalJavaLab topic={topic} />;
};

// ==========================================
// 1. JIT COMPILATION BENCHMARK LAB
// ==========================================
const JITInteractiveLab: React.FC<{ topic: Topic }> = ({ topic }) => {
  const [runs, setRuns] = useState(1000);
  const [isRunning, setIsRunning] = useState(false);
  const [logs, setLogs] = useState<string[]>([
    '[INIT] HotSpot 64-Bit Server VM initialized',
    '[JIT] Tiered compilation enabled: Tier 0-4'
  ]);

  const handleBenchmark = () => {
    sounds.playClick();
    setIsRunning(true);
    setTimeout(() => {
      let tierMsg = '';
      if (runs < 5000) {
        tierMsg = `[Tier 0 Interpreter] ${runs} loops executed in ${(runs * 0.008).toFixed(2)}ms`;
      } else if (runs < 25000) {
        tierMsg = `[Tier 2 C1 Client] Inlined method, ${runs} loops in ${(runs * 0.0012).toFixed(2)}ms`;
      } else {
        tierMsg = `[Tier 4 C2 Server OSR] Native Assembly compiled, ${runs} loops in ${(runs * 0.00008).toFixed(2)}ms`;
        confetti({ particleCount: 25, spread: 45 });
      }

      setLogs(prev => [...prev.slice(-4), tierMsg]);
      setIsRunning(false);
      sounds.playSuccess();
    }, 400);
  };

  return (
    <div className="space-y-5 text-left">
      <div className="p-5 rounded-2xl bg-slate-900/80 border border-amber-500/30 space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Cpu className="w-5 h-5 text-amber-400" />
            <h3 className="text-base font-bold text-white">HotSpot Tiered JIT Compiler Lab</h3>
          </div>
          <span className="text-xs font-mono text-amber-300 font-bold bg-slate-950 px-2.5 py-1 rounded-lg border border-white/5">
            -XX:+PrintCompilation
          </span>
        </div>
        <p className="text-xs text-slate-300">
          Run iterative mathematical loops to trigger HotSpot C1 inlining and C2 On-Stack Replacement (OSR).
        </p>

        <div className="space-y-2 pt-2">
          <div className="flex justify-between text-xs font-mono">
            <span className="text-slate-400">Iterations:</span>
            <span className="text-amber-400 font-bold">{runs.toLocaleString()} runs</span>
          </div>
          <input 
            type="range"
            min="1000"
            max="100000"
            step="5000"
            value={runs}
            onChange={(e) => setRuns(Number(e.target.value))}
            className="w-full accent-amber-500 cursor-pointer"
          />
        </div>

        <button
          disabled={isRunning}
          onClick={handleBenchmark}
          className="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs font-mono transition-colors cursor-pointer shadow-md flex items-center gap-2"
        >
          <Play className="w-3.5 h-3.5 fill-current" />
          {isRunning ? 'Compiling in JIT...' : 'Execute Loop Benchmark'}
        </button>
      </div>

      {/* Terminal Output */}
      <div className="rounded-2xl bg-slate-950 p-4 border border-white/10 font-mono text-xs space-y-1.5">
        <div className="text-[10px] text-slate-500 border-b border-white/5 pb-1 flex items-center gap-1.5">
          <Terminal className="w-3 h-3 text-amber-400" /> HotSpot Compiler Console
        </div>
        {logs.map((log, i) => (
          <div key={i} className="text-amber-300/90 leading-relaxed font-mono">
            {log}
          </div>
        ))}
      </div>
    </div>
  );
};

// ==========================================
// 2. VIRTUAL THREADS LAB
// ==========================================
const VirtualThreadsInteractiveLab: React.FC<{ topic: Topic }> = ({ topic }) => {
  const [activeThreads, setActiveThreads] = useState<number>(10000);
  const [unmountedCount, setUnmountedCount] = useState<number>(0);

  const triggerIO = () => {
    sounds.playSwitch();
    setUnmountedCount(activeThreads);
    setTimeout(() => {
      setUnmountedCount(0);
      sounds.playSuccess();
      confetti({ particleCount: 20, spread: 40 });
    }, 1200);
  };

  return (
    <div className="space-y-5 text-left">
      <div className="p-5 rounded-2xl bg-slate-900/80 border border-purple-500/30 space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Zap className="w-5 h-5 text-purple-400" />
            <h3 className="text-base font-bold text-white">Project Loom: Virtual Thread Carrier Dispatcher</h3>
          </div>
          <span className="text-xs font-mono text-purple-300 font-bold bg-slate-950 px-2.5 py-1 rounded-lg border border-purple-500/40">
            Loom Engine
          </span>
        </div>
        <p className="text-xs text-slate-300">
          Spawn tens of thousands of Virtual Threads and test their automatic unmounting during socket I/O.
        </p>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
          <div className="p-3 rounded-xl bg-slate-950 border border-white/5">
            <span className="text-[10px] font-mono text-slate-400 block">Total Virtual Threads</span>
            <span className="text-lg font-bold text-purple-400 font-mono">{activeThreads.toLocaleString()}</span>
          </div>
          <div className="p-3 rounded-xl bg-slate-950 border border-white/5">
            <span className="text-[10px] font-mono text-slate-400 block">Carrier OS Threads</span>
            <span className="text-lg font-bold text-white font-mono">8 Cores</span>
          </div>
          <div className="p-3 rounded-xl bg-slate-950 border border-white/5">
            <span className="text-[10px] font-mono text-slate-400 block">I/O Unmounted (Heap)</span>
            <span className="text-lg font-bold text-amber-400 font-mono">{unmountedCount.toLocaleString()}</span>
          </div>
          <div className="p-3 rounded-xl bg-slate-950 border border-white/5">
            <span className="text-[10px] font-mono text-slate-400 block">OS Native Stack RAM</span>
            <span className="text-lg font-bold text-emerald-400 font-mono">8 MB total!</span>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
          <button
            onClick={triggerIO}
            className="px-4 py-2 rounded-xl bg-purple-500 hover:bg-purple-400 text-slate-950 font-bold text-xs font-mono transition-colors cursor-pointer shadow-md flex items-center gap-2"
          >
            <Play className="w-3.5 h-3.5 fill-current" />
            Simulate 1-Second Blocking Network I/O
          </button>
          <span className="text-xs font-mono text-slate-400">
            Carrier thread remains 100% free while I/O completes!
          </span>
        </div>
      </div>
    </div>
  );
};

// ==========================================
// 3. DIRECT BYTEBUFFER LAB
// ==========================================
const DirectByteBufferInteractiveLab: React.FC<{ topic: Topic }> = ({ topic }) => {
  const [inputText, setInputText] = useState('Java 21 Enterprise');
  const encoder = new TextEncoder();
  const bytes = Array.from(encoder.encode(inputText));

  return (
    <div className="space-y-5 text-left">
      <div className="p-5 rounded-2xl bg-slate-900/80 border border-amber-500/30 space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Binary className="w-5 h-5 text-amber-400" />
            <h3 className="text-base font-bold text-white">NIO Direct ByteBuffer Inspector</h3>
          </div>
          <span className="text-xs font-mono text-emerald-400 font-bold bg-slate-950 px-2.5 py-1 rounded-lg border border-white/5">
            Off-Heap Direct Buffer
          </span>
        </div>
        <p className="text-xs text-slate-300">
          Inspect how string characters translate into raw binary bytes inside an off-heap DirectByteBuffer.
        </p>

        <div className="space-y-2">
          <label className="text-xs font-mono text-slate-400">Input String Payload:</label>
          <input 
            type="text"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-white/10 text-white font-mono text-sm focus:border-amber-400 outline-none"
          />
        </div>

        {/* Byte Inspection Table */}
        <div className="space-y-1.5">
          <span className="text-xs font-mono text-slate-400">Off-Heap Byte Representation (Hex &amp; Decimal):</span>
          <div className="flex flex-wrap gap-1.5 p-3 rounded-xl bg-slate-950 border border-white/10 max-h-48 overflow-y-auto">
            {bytes.map((b, i) => (
              <div key={i} className="px-2 py-1 rounded bg-slate-900 border border-white/10 text-center font-mono">
                <div className="text-[10px] text-amber-400 font-bold">0x{b.toString(16).toUpperCase().padStart(2, '0')}</div>
                <div className="text-[9px] text-slate-400">{b}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

// ==========================================
// 4. CIRCUIT BREAKER LAB
// ==========================================
const CircuitBreakerInteractiveLab: React.FC<{ topic: Topic }> = ({ topic }) => {
  const [calls, setCalls] = useState<{ id: number; success: boolean }[]>([]);

  const handleSimulateCall = (success: boolean) => {
    sounds.playClick();
    setCalls(prev => [...prev.slice(-9), { id: Date.now(), success }]);
  };

  const failureCount = calls.filter(c => !c.success).length;
  const failureRate = calls.length === 0 ? 0 : Math.round((failureCount / calls.length) * 100);

  return (
    <div className="space-y-5 text-left">
      <div className="p-5 rounded-2xl bg-slate-900/80 border border-rose-500/30 space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-rose-400" />
            <h3 className="text-base font-bold text-white">Resilience4j Sliding Window Simulator</h3>
          </div>
          <span className={`text-xs font-mono font-bold px-2.5 py-1 rounded-lg border ${
            failureRate >= 50 ? 'bg-rose-500/20 text-rose-300 border-rose-500/40' : 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
          }`}>
            {failureRate >= 50 ? 'State: OPEN (Failing Fast)' : 'State: CLOSED (Normal)'}
          </span>
        </div>

        <p className="text-xs text-slate-300">
          Simulate incoming remote HTTP calls. If failure rate exceeds 50% in the last 10 calls, the circuit trips OPEN.
        </p>

        <div className="flex gap-2">
          <button
            onClick={() => handleSimulateCall(true)}
            className="px-3.5 py-1.5 rounded-xl bg-emerald-500/20 text-emerald-300 hover:bg-emerald-500/30 font-bold font-mono text-xs border border-emerald-500/40 cursor-pointer"
          >
            + Record Success (200 OK)
          </button>
          <button
            onClick={() => handleSimulateCall(false)}
            className="px-3.5 py-1.5 rounded-xl bg-rose-500/20 text-rose-300 hover:bg-rose-500/30 font-bold font-mono text-xs border border-rose-500/40 cursor-pointer"
          >
            + Record Failure (503 Error)
          </button>
          <button
            onClick={() => setCalls([])}
            className="p-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white cursor-pointer ml-auto"
            title="Reset"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>

        {/* Sliding Ring Buffer */}
        <div className="space-y-2">
          <div className="flex justify-between text-xs font-mono text-slate-400">
            <span>Sliding Ring Window (Last 10 calls):</span>
            <span className="font-bold text-white">Failure Rate: {failureRate}%</span>
          </div>
          <div className="flex gap-1.5">
            {Array.from({ length: 10 }).map((_, idx) => {
              const call = calls[idx];
              return (
                <div 
                  key={idx}
                  className={`flex-1 h-7 rounded-lg border transition-all flex items-center justify-center text-[10px] font-mono font-bold ${
                    !call 
                      ? 'bg-slate-950 border-white/5 text-slate-600' 
                      : call.success 
                      ? 'bg-emerald-500/30 border-emerald-500/60 text-emerald-200' 
                      : 'bg-rose-500/30 border-rose-500/60 text-rose-200 animate-pulse'
                  }`}
                >
                  {call ? (call.success ? 'OK' : 'ERR') : '-'}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

// ==========================================
// 5. HASHMAP TREEIFICATION & COLLISION LAB
// ==========================================
const HashMapTreeificationLab: React.FC<{ topic: Topic }> = ({ topic }) => {
  const [bucketCount, setBucketCount] = useState<number>(4);
  const [isTreeified, setIsTreeified] = useState(false);

  const addCollision = () => {
    sounds.playClick();
    setBucketCount((prev) => {
      const next = prev + 1;
      if (next >= 8) {
        setIsTreeified(true);
        sounds.playSuccess();
        confetti({ particleCount: 30, spread: 50 });
      }
      return next;
    });
  };

  const resetBucket = () => {
    sounds.playSwitch();
    setBucketCount(1);
    setIsTreeified(false);
  };

  return (
    <div className="space-y-6 text-left">
      <div className="p-6 rounded-2xl bg-slate-900/80 border border-white/10 space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Database className="w-5 h-5 text-amber-400" />
            <h4 className="font-bold text-base text-white">HashMap Bucket Collision & Treeification Inspector</h4>
          </div>
          <span className={`px-2.5 py-1 rounded-full text-xs font-mono font-bold ${
            isTreeified ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40' : 'bg-amber-500/20 text-amber-300 border border-amber-500/40'
          }`}>
            {isTreeified ? '🌳 TREEIFIED (Red-Black TreeNode: O(log N))' : '🔗 LINKED LIST (Node<K,V>: O(N))'}
          </span>
        </div>

        <p className="text-xs text-slate-300">
          Simulating hash collisions inside <code>bucket[4]</code>. Watch what happens when collisions reach threshold 8!
        </p>

        <div className="flex items-center gap-3">
          <button
            onClick={addCollision}
            disabled={bucketCount >= 12}
            className="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs flex items-center gap-2 transition-all cursor-pointer disabled:opacity-40"
          >
            <span>+ Insert Hash-Colliding Key (Current: {bucketCount})</span>
          </button>
          <button
            onClick={resetBucket}
            className="px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs transition-all cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5 inline mr-1" /> Reset
          </button>
        </div>

        {/* Visual Bucket Chain */}
        <div className="p-4 rounded-xl bg-slate-950 border border-white/5 space-y-3">
          <div className="text-[11px] font-mono text-slate-400 flex items-center justify-between">
            <span>Bucket[4] Structure ({isTreeified ? 'TreeNode Balanced BST' : 'Singly-Linked List Chain'})</span>
            <span>Treeify Threshold: 8 Items</span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {Array.from({ length: bucketCount }).map((_, i) => (
              <React.Fragment key={i}>
                <div className={`px-3 py-1.5 rounded-lg border text-xs font-mono font-bold transition-all ${
                  isTreeified 
                    ? 'bg-emerald-950/80 border-emerald-400 text-emerald-300 shadow-[0_0_10px_rgba(16,185,129,0.3)]' 
                    : 'bg-slate-900 border-amber-500/40 text-amber-300'
                }`}>
                  {isTreeified ? `TreeNode[${i}]` : `Node[${i}]`}
                </div>
                {i < bucketCount - 1 && (
                  <span className="text-slate-600 text-xs font-mono font-bold">
                    {isTreeified ? '⇄' : '➔'}
                  </span>
                )}
              </React.Fragment>
            ))}
          </div>

          {isTreeified && (
            <div className="p-3 rounded-lg bg-emerald-950/40 border border-emerald-500/30 text-xs text-emerald-300">
              ⚡ <strong>Automatic Optimization Active:</strong> Bucket depth reached 8! HashMap replaced the O(N) linked list with a balanced Red-Black Tree, preventing Denial-of-Service hash collision slowdowns.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

// ==========================================
// 6. SPRING REST & RFC 9457 VALIDATION LAB
// ==========================================
const SpringRESTValidationLab: React.FC<{ topic: Topic }> = ({ topic }) => {
  const [totalAmount, setTotalAmount] = useState<string>('-45.00');
  const [customerId, setCustomerId] = useState<string>('');
  const [responseStatus, setResponseStatus] = useState<number | null>(null);
  const [responseBody, setResponseBody] = useState<string | null>(null);

  const handleTestPost = () => {
    sounds.playClick();
    const num = parseFloat(totalAmount);
    if (!customerId || isNaN(num) || num <= 0) {
      setResponseStatus(400);
      sounds.playError();
      const problemDetail = {
        type: "https://edxpro.in/errors/constraint-violation",
        title: "Bad Request: Jakarta Validation Failed",
        status: 400,
        detail: !customerId 
          ? "Field 'customerId' must not be blank" 
          : "Field 'totalAmount' must be strictly positive (greater than 0.00)",
        instance: "/api/v1/orders/validation-err-492"
      };
      setResponseBody(JSON.stringify(problemDetail, null, 2));
    } else {
      setResponseStatus(201);
      sounds.playSuccess();
      confetti({ particleCount: 25, spread: 45 });
      setResponseBody(JSON.stringify({
        orderId: "ord_99812",
        customerId,
        totalAmount: num,
        status: "CONFIRMED",
        timestamp: new Date().toISOString()
      }, null, 2));
    }
  };

  return (
    <div className="space-y-6 text-left">
      <div className="p-6 rounded-2xl bg-slate-900/80 border border-white/10 space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Zap className="w-5 h-5 text-cyan-400" />
            <h4 className="font-bold text-base text-white">Jakarta Validation & RFC 9457 ProblemDetail Playground</h4>
          </div>
          <span className="px-2.5 py-1 rounded-full text-xs font-mono font-bold bg-cyan-500/20 text-cyan-300 border border-cyan-500/40">
            Spring Boot 3 Web MVC
          </span>
        </div>

        <p className="text-xs text-slate-300">
          Try sending invalid payloads (blank customerId or negative amount) to observe Jakarta Validation blocking the request and returning standardized RFC 9457 ProblemDetail specifications.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label className="text-[11px] font-mono text-slate-400 block mb-1">Customer ID (@NotBlank)</label>
            <input
              type="text"
              value={customerId}
              onChange={(e) => setCustomerId(e.target.value)}
              placeholder="e.g. usr_101 (leave blank to test error)"
              className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-white/10 text-white text-xs font-mono focus:border-cyan-400 focus:outline-none"
            />
          </div>
          <div>
            <label className="text-[11px] font-mono text-slate-400 block mb-1">Total Amount (@Positive)</label>
            <input
              type="text"
              value={totalAmount}
              onChange={(e) => setTotalAmount(e.target.value)}
              placeholder="e.g. -45.00 vs 150.00"
              className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-white/10 text-white text-xs font-mono focus:border-cyan-400 focus:outline-none"
            />
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={handleTestPost}
            className="px-4 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs flex items-center gap-2 transition-all cursor-pointer"
          >
            <span>POST /api/v1/orders</span>
          </button>
        </div>

        {responseStatus && (
          <div className="p-4 rounded-xl bg-slate-950 border border-white/10 space-y-2">
            <div className="flex items-center justify-between text-xs font-mono">
              <span className="text-slate-400">HTTP Response Status:</span>
              <span className={`font-bold px-2 py-0.5 rounded ${
                responseStatus === 201 
                  ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40' 
                  : 'bg-rose-500/20 text-rose-300 border border-rose-500/40'
              }`}>
                {responseStatus} {responseStatus === 201 ? 'CREATED' : 'BAD REQUEST (RFC 9457)'}
              </span>
            </div>
            <pre className="text-[11px] font-mono text-slate-300 bg-slate-900/90 p-3 rounded-lg overflow-x-auto">
              {responseBody}
            </pre>
          </div>
        )}
      </div>
    </div>
  );
};

// ==========================================
// 7. UNIVERSAL LAB
// ==========================================
const UniversalJavaLab: React.FC<{ topic: Topic }> = ({ topic }) => {
  return (
    <div className="p-6 rounded-2xl bg-slate-900/60 border border-white/10 text-left space-y-4">
      <div className="flex items-center gap-2 text-amber-400 font-bold text-base">
        <FlaskConical className="w-5 h-5" />
        <span>Enterprise Java Scenario Lab: {topic.title}</span>
      </div>
      <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
        {topic.realWorldScenarioDescription}
      </p>
      <div className="p-4 rounded-xl bg-slate-950 border border-amber-500/20 text-xs font-mono text-amber-300">
        💡 Architectural Takeaway: {topic.keyTakeaways[0]}
      </div>
    </div>
  );
};
