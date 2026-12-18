import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Cpu, 
  Zap, 
  Activity, 
  RotateCcw, 
  CheckCircle2, 
  AlertTriangle,
  Play,
  Layers,
  Sparkles,
  ArrowRight,
  Terminal,
  Shield,
  Clock
} from 'lucide-react';
import { sounds } from '../utils/sound';
import confetti from 'canvas-confetti';

interface TopicArchitectureObjectProps {
  topicId: string;
}

export const TopicArchitectureObject: React.FC<TopicArchitectureObjectProps> = ({ topicId }) => {
  if (topicId.includes('event-loop') || topicId.includes('call-stack') || topicId.includes('async') || topicId.includes('promise')) {
    return <EventLoopInteractiveLab />;
  }
  if (topicId.includes('closure') || topicId.includes('scope') || topicId.includes('backpack')) {
    return <ClosureBackpackVisualizer />;
  }
  if (topicId.includes('prototype') || topicId.includes('inheritance') || topicId.includes('class')) {
    return <PrototypeChainInspector />;
  }
  if (topicId.includes('v8') || topicId.includes('engine') || topicId.includes('jit') || topicId.includes('compiler')) {
    return <V8JitCompilerGauge />;
  }

  return <UniversalJsTelemetryPipeline topicId={topicId} />;
};

// ==========================================
// 1. EVENT LOOP & CALL STACK INTERACTIVE LAB
// ==========================================
function EventLoopInteractiveLab() {
  const [step, setStep] = useState<number>(0);
  const steps = [
    { title: '1. Call Stack Executes Synchronous Code', desc: 'console.log("Start") executes immediately and pops off the stack.', stack: 'console.log("Start")', webApi: 'idle', microtask: 'empty', macrotask: 'empty', active: 'stack' },
    { title: '2. setTimeout Hands Off to Web APIs', desc: 'setTimeout is offloaded to the browser timer thread. Call stack is not blocked!', stack: 'setTimeout(cb, 0)', webApi: 'Timer (0ms) Running...', microtask: 'empty', macrotask: 'empty', active: 'webapi' },
    { title: '3. Promise Queues into Microtask VIP Line', desc: 'Promise.resolve().then() bypasses regular queues and enters Microtask VIP line!', stack: 'Promise.resolve()', webApi: 'Timer Finished -> Macrotask', microtask: 'VIP: Promise.then()', macrotask: 'Timer Callback', active: 'micro' },
    { title: '4. Call Stack Empties -> Microtasks Drain FIRST', desc: 'Event loop sees stack is clear. It drains ALL Microtasks before touching normal tasks!', stack: '⚡ Promise.then() Running', webApi: 'idle', microtask: 'DRAINING (VIP)', macrotask: 'Timer Callback (Waiting)', active: 'micro' },
    { title: '5. Macrotask Finally Runs', desc: 'With the VIP Microtask line empty, the Event Loop pulls the setTimeout callback!', stack: 'setTimeout Callback Running', webApi: 'idle', microtask: 'empty', macrotask: 'Drained', active: 'macro' }
  ];

  const current = steps[step];

  const handleNext = () => {
    sounds.playSwitch();
    setStep(s => (s + 1) % steps.length);
    if (step === steps.length - 2) {
      sounds.playSuccess();
      confetti({ particleCount: 40, spread: 50 });
    }
  };

  return (
    <div className="p-6 rounded-3xl bg-slate-900/90 border border-amber-500/30 shadow-2xl space-y-5">
      <div className="flex items-center justify-between flex-wrap gap-2">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-xl bg-amber-500/20 border border-amber-400/40 flex items-center justify-center text-amber-300">
            <Zap className="w-4 h-4 animate-pulse" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-white">Event Loop &amp; Concurrency Engine</h3>
            <p className="text-[11px] text-amber-200/80">Interactive V8 Single-Threaded Step Debugger</p>
          </div>
        </div>

        <button
          onClick={handleNext}
          className="px-3.5 py-1.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs flex items-center gap-1.5 shadow-md shadow-amber-500/20 active:scale-95 transition-all"
        >
          <Play className="w-3.5 h-3.5 fill-current" /> Next Event Loop Tick ({step + 1}/{steps.length})
        </button>
      </div>

      <div className="p-3.5 rounded-2xl bg-slate-950 border border-amber-500/20 text-xs">
        <span className="font-bold text-amber-300 block mb-1">{current.title}</span>
        <span className="text-slate-300">{current.desc}</span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
        {/* Call Stack */}
        <div className={`p-3 rounded-2xl border transition-all ${current.active === 'stack' ? 'bg-amber-950/40 border-amber-400 ring-2 ring-amber-400/20' : 'bg-slate-950/60 border-slate-800'}`}>
          <span className="text-[10px] font-mono uppercase text-amber-400 font-bold block mb-1">Call Stack</span>
          <span className="text-xs font-mono text-slate-200">{current.stack}</span>
        </div>

        {/* Web APIs */}
        <div className={`p-3 rounded-2xl border transition-all ${current.active === 'webapi' ? 'bg-cyan-950/40 border-cyan-400 ring-2 ring-cyan-400/20' : 'bg-slate-950/60 border-slate-800'}`}>
          <span className="text-[10px] font-mono uppercase text-cyan-400 font-bold block mb-1">Web APIs Thread</span>
          <span className="text-xs font-mono text-slate-200">{current.webApi}</span>
        </div>

        {/* Microtask Queue */}
        <div className={`p-3 rounded-2xl border transition-all ${current.active === 'micro' ? 'bg-rose-950/40 border-rose-400 ring-2 ring-rose-400/20' : 'bg-slate-950/60 border-slate-800'}`}>
          <span className="text-[10px] font-mono uppercase text-rose-400 font-bold block mb-1">Microtasks (VIP)</span>
          <span className="text-xs font-mono text-slate-200">{current.microtask}</span>
        </div>

        {/* Macrotask Queue */}
        <div className={`p-3 rounded-2xl border transition-all ${current.active === 'macro' ? 'bg-emerald-950/40 border-emerald-400 ring-2 ring-emerald-400/20' : 'bg-slate-950/60 border-slate-800'}`}>
          <span className="text-[10px] font-mono uppercase text-emerald-400 font-bold block mb-1">Task Queue</span>
          <span className="text-xs font-mono text-slate-200">{current.macrotask}</span>
        </div>
      </div>
    </div>
  );
}

// ==========================================
// 2. CLOSURE BACKPACK VISUALIZER
// ==========================================
function ClosureBackpackVisualizer() {
  const [counter, setCounter] = useState<number>(10);
  const [backpackOpen, setBackpackOpen] = useState<boolean>(true);

  return (
    <div className="p-6 rounded-3xl bg-slate-900/90 border border-amber-500/30 shadow-2xl space-y-4">
      <div className="flex items-center justify-between flex-wrap gap-2">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-xl bg-amber-500/20 border border-amber-400/40 flex items-center justify-center text-amber-300">
            🎒
          </div>
          <div>
            <h3 className="text-sm font-bold text-white">The Closure Variable Backpack</h3>
            <p className="text-[11px] text-amber-200/80">Closed-over Lexical Scope on V8 Heap</p>
          </div>
        </div>

        <button
          onClick={() => {
            sounds.playClick();
            setCounter(c => c + 1);
          }}
          className="px-3 py-1.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs"
        >
          InnerFunction() ➔ increment()
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-center">
        <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 text-xs font-mono text-amber-200 space-y-1">
          <div className="text-slate-500">// Parent function has returned and is GONE from stack!</div>
          <div>const counterFn = createCounter(10);</div>
          <div className="text-emerald-400 font-bold">counterFn(); // Returns: {counter}</div>
        </div>

        <div className="p-4 rounded-2xl bg-amber-950/40 border border-amber-500/40 text-center">
          <span className="text-[10px] font-mono text-amber-400 font-bold uppercase block mb-1">
            Heap Backpack Memory
          </span>
          <div className="text-2xl font-black text-white font-mono">{counter}</div>
          <span className="text-[10px] text-slate-400">Preserved in lexical environment</span>
        </div>
      </div>
    </div>
  );
}

// ==========================================
// 3. PROTOTYPE CHAIN INSPECTOR
// ==========================================
function PrototypeChainInspector() {
  const [level, setLevel] = useState<number>(0);
  const chain = [
    { title: 'Level 0: warriorInstance', own: 'name: "Javy", level: 99', desc: 'Own properties found directly on the object instance.' },
    { title: 'Level 1: Warrior.prototype', own: 'attack(), defend()', desc: 'Methods shared across all warrior instances without duplication.' },
    { title: 'Level 2: Object.prototype', own: 'hasOwnProperty(), toString(), valueOf()', desc: 'Universal base object prototype.' },
    { title: 'Level 3: null (End of Chain)', own: 'null', desc: 'Terminal point. If a property is not found here, returns undefined.' }
  ];

  return (
    <div className="p-6 rounded-3xl bg-slate-900/90 border border-amber-500/30 shadow-2xl space-y-4">
      <div className="flex items-center justify-between flex-wrap gap-2">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-xl bg-amber-500/20 border border-amber-400/40 flex items-center justify-center text-amber-300">
            <Layers className="w-4 h-4" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-white">Prototype Delegation Chain</h3>
            <p className="text-[11px] text-amber-200/80">Walk up the [[Prototype]] ladder</p>
          </div>
        </div>

        <div className="flex gap-1.5">
          {chain.map((_, i) => (
            <button
              key={i}
              onClick={() => {
                sounds.playSwitch();
                setLevel(i);
              }}
              className={`px-2.5 py-1 rounded-lg text-xs font-mono font-bold transition-all ${level === i ? 'bg-amber-500 text-slate-950' : 'bg-slate-950 text-slate-400 hover:text-white'}`}
            >
              Step {i}
            </button>
          ))}
        </div>
      </div>

      <div className="p-4 rounded-2xl bg-slate-950 border border-amber-500/20 space-y-2">
        <span className="text-xs font-bold text-amber-300 block">{chain[level].title}</span>
        <div className="text-sm font-mono text-white bg-slate-900 p-2.5 rounded-xl border border-slate-800">
          {chain[level].own}
        </div>
        <p className="text-xs text-slate-400">{chain[level].desc}</p>
      </div>
    </div>
  );
}

// ==========================================
// 4. V8 JIT COMPILER GAUGE
// ==========================================
function V8JitCompilerGauge() {
  const [runs, setRuns] = useState<number>(100);

  const isJit = runs >= 5000;

  return (
    <div className="p-6 rounded-3xl bg-slate-900/90 border border-amber-500/30 shadow-2xl space-y-4">
      <div className="flex items-center justify-between flex-wrap gap-2">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-xl bg-amber-500/20 border border-amber-400/40 flex items-center justify-center text-amber-300">
            <Cpu className="w-4 h-4 animate-pulse" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-white">V8 JIT Engine Telemetry</h3>
            <p className="text-[11px] text-amber-200/80">Ignition Bytecode vs TurboFan Machine Code</p>
          </div>
        </div>

        <button
          onClick={() => {
            sounds.playSuccess();
            setRuns(r => r + 2500);
          }}
          className="px-3 py-1.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs"
        >
          Call Function +2,500x
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-center">
        <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-2">
          <span className="text-xs font-mono text-slate-400">Invocations: <strong className="text-white">{runs.toLocaleString()}</strong></span>
          <div className="w-full h-3 bg-slate-900 rounded-full overflow-hidden border border-slate-800">
            <motion.div 
              className={`h-full ${isJit ? 'bg-gradient-to-r from-amber-500 to-yellow-300' : 'bg-amber-600'}`}
              style={{ width: `${Math.min(100, (runs / 10000) * 100)}%` }}
            />
          </div>
          <span className="text-[10px] text-slate-500">Threshold for TurboFan JIT: 5,000 runs</span>
        </div>

        <div className={`p-4 rounded-2xl border text-center transition-all ${isJit ? 'bg-gradient-to-tr from-amber-950 to-yellow-900/60 border-amber-400' : 'bg-slate-950 border-slate-800'}`}>
          <span className="text-[10px] font-mono uppercase text-amber-400 font-bold block mb-1">
            Active V8 Tier
          </span>
          <span className="text-lg font-black text-white">
            {isJit ? '⚡ TurboFan Machine Code (300mph)' : '🏎️ Ignition Bytecode (Interpreter)'}
          </span>
        </div>
      </div>
    </div>
  );
}

// ==========================================
// 5. UNIVERSAL JS TELEMETRY PIPELINE
// ==========================================
function UniversalJsTelemetryPipeline({ topicId }: { topicId: string }) {
  return (
    <div className="p-6 rounded-3xl bg-slate-900/80 border border-amber-500/20 shadow-xl flex items-center justify-between flex-wrap gap-4">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-2xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400">
          <Zap className="w-5 h-5 animate-pulse" />
        </div>
        <div>
          <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-amber-300">
            Modern ECMAScript Engine Active
          </h4>
          <p className="text-xs text-slate-400">
            Zero-lag execution verified with ES2026 baseline runtime standards.
          </p>
        </div>
      </div>

      <div className="flex items-center gap-2">
        <span className="px-2.5 py-1 rounded-full bg-slate-950 border border-amber-500/30 text-[10px] font-mono text-amber-300">
          Call Stack: Idle
        </span>
        <span className="px-2.5 py-1 rounded-full bg-slate-950 border border-amber-500/30 text-[10px] font-mono text-emerald-400">
          Heap: Healthy
        </span>
      </div>
    </div>
  );
}
