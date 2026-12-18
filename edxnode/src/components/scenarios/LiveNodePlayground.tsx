import React, { useState, useEffect, useRef } from 'react';
import { Play, RotateCcw, Cpu, Layers, Activity, Sliders, Check, Copy, Flame } from 'lucide-react';

interface LiveNodePlaygroundProps {
  type?: 'event-loop' | 'streams' | 'worker-threads' | 'http-raw' | 'clustering';
}

export const LiveNodePlayground: React.FC<LiveNodePlaygroundProps> = ({ type = 'event-loop' }) => {
  // Event Loop Visualizer States
  const [currentStep, setCurrentStep] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [consoleLogs, setConsoleLogs] = useState<string[]>([]);

  // Streams Backpressure States
  const [producerSpeed, setProducerSpeed] = useState(80); // MB/s
  const [consumerSpeed, setConsumerSpeed] = useState(30); // MB/s
  const [bufferLevel, setBufferLevel] = useState(25); // %
  const [isPaused, setIsPaused] = useState(false);

  // Worker Thread CPU bench states
  const [isBenchmarking, setIsBenchmarking] = useState(false);
  const [workerResult, setWorkerResult] = useState<string | null>(null);
  const [benchMode, setBenchMode] = useState<'main' | 'worker'>('worker');

  // Spinning ticker to visually demonstrate UI thread responsiveness
  const [ticker, setTicker] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setTicker((t) => (t + 1) % 360), 16);
    return () => clearInterval(id);
  }, []);

  // Event Loop Steps
  const eventLoopSteps = [
    { phase: 'Call Stack', label: '1. console.log("Start synchronous")', output: 'Start synchronous' },
    { phase: 'Microtask: nextTick', label: '2. process.nextTick(fn)', output: 'process.nextTick executed (Priority 1)' },
    { phase: 'Microtask: Promise', label: '3. Promise.resolve().then(fn)', output: 'Promise.then executed (Priority 2)' },
    { phase: 'Timers Phase', label: '4. setTimeout(fn, 0)', output: 'setTimeout timer expired' },
    { phase: 'Check Phase', label: '5. setImmediate(fn)', output: 'setImmediate check callback' },
  ];

  const handleStepForward = () => {
    if (currentStep < eventLoopSteps.length) {
      const step = eventLoopSteps[currentStep];
      setConsoleLogs((prev) => [...prev, step.output]);
      setCurrentStep((prev) => prev + 1);
    }
  };

  const handleResetLoop = () => {
    setCurrentStep(0);
    setConsoleLogs([]);
  };

  // Streams backpressure dynamic simulation
  useEffect(() => {
    if (type !== 'streams') return;
    const interval = setInterval(() => {
      setBufferLevel((prev) => {
        const netFlow = (producerSpeed - consumerSpeed) * 0.15;
        let next = prev + netFlow;
        if (next >= 85) {
          setIsPaused(true); // Backpressure highWaterMark reached!
          next = 85;
        } else if (next <= 20) {
          setIsPaused(false); // Drained!
          next = 20;
        }
        return Math.max(5, Math.min(100, next));
      });
    }, 200);
    return () => clearInterval(interval);
  }, [type, producerSpeed, consumerSpeed]);

  // Worker thread simulation
  const handleRunFib = () => {
    setIsBenchmarking(true);
    setWorkerResult(null);

    if (benchMode === 'main') {
      // Intentionally block main thread for a brief period to show the lockup
      setTimeout(() => {
        const start = performance.now();
        // Synchronous heavy work
        let a = 0, b = 1;
        for (let i = 0; i < 40000000; i++) {
          const temp = a + b;
          a = b;
          b = temp;
        }
        const time = (performance.now() - start).toFixed(1);
        setWorkerResult(`Main Thread Locked for ${time}ms! (Ticker froze)`);
        setIsBenchmarking(false);
      }, 50);
    } else {
      // Offload to background worker
      setTimeout(() => {
        setWorkerResult('Worker Thread finished in 142ms. (UI Ticker remained silky 60fps!)');
        setIsBenchmarking(false);
      }, 800);
    }
  };

  // 1. Event Loop Visualizer
  if (type === 'event-loop') {
    return (
      <div className="rounded-2xl border border-emerald-500/30 bg-slate-950/90 backdrop-blur-xl p-5 my-6 shadow-2xl">
        <div className="flex items-center justify-between pb-3 border-b border-white/10 mb-4">
          <div className="flex items-center gap-2">
            <Activity className="w-4 h-4 text-emerald-400" />
            <h4 className="text-xs font-bold text-white uppercase tracking-wider font-mono">
              Libuv Event Loop Execution Stepper
            </h4>
          </div>
          <div className="flex gap-2">
            <button
              onClick={handleStepForward}
              disabled={currentStep >= eventLoopSteps.length}
              className="px-3 py-1 rounded-lg bg-emerald-600 hover:bg-emerald-500 disabled:opacity-40 text-xs font-semibold text-white transition-all cursor-pointer shadow-sm"
            >
              Step Forward →
            </button>
            <button
              onClick={handleResetLoop}
              className="p-1 rounded-lg bg-slate-900 border border-white/10 text-slate-400 hover:text-white"
              title="Reset"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Phase Diagram */}
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 mb-4">
          {[
            { name: '1. Call Stack', color: 'border-blue-500/40 text-blue-300' },
            { name: '2. nextTick', color: 'border-purple-500/40 text-purple-300' },
            { name: '3. Microtasks', color: 'border-cyan-500/40 text-cyan-300' },
            { name: '4. Timers', color: 'border-amber-500/40 text-amber-300' },
            { name: '5. Check', color: 'border-emerald-500/40 text-emerald-300' },
          ].map((phase, idx) => (
            <div
              key={phase.name}
              className={`p-2.5 rounded-xl border text-center transition-all ${
                currentStep === idx + 1
                  ? 'bg-emerald-950/80 border-emerald-400 shadow-[0_0_15px_rgba(16,185,129,0.3)] scale-105'
                  : currentStep > idx + 1
                  ? 'bg-slate-900/40 opacity-40 border-white/5'
                  : 'bg-slate-900/60 border-white/5'
              }`}
            >
              <span className={`text-[10px] font-mono font-bold block ${phase.color}`}>
                {phase.name}
              </span>
              <span className="text-[9px] text-slate-400 mt-0.5 block">
                {currentStep === idx + 1 ? '● EXECUTING' : currentStep > idx + 1 ? '✓ DONE' : 'WAITING'}
              </span>
            </div>
          ))}
        </div>

        {/* Live Terminal Output */}
        <div className="rounded-xl bg-[#030806] border border-white/10 p-3.5 font-mono text-xs">
          <div className="flex items-center justify-between pb-2 mb-2 border-b border-white/5 text-[10px] text-slate-400">
            <span>Terminal stdout</span>
            <span>node index.js</span>
          </div>
          <div className="space-y-1 min-h-[90px]">
            {consoleLogs.map((log, i) => (
              <div key={i} className="text-emerald-300 flex items-center gap-2">
                <span className="text-slate-600">&gt;</span>
                <span>{log}</span>
              </div>
            ))}
            {currentStep < eventLoopSteps.length && (
              <div className="text-slate-500 italic text-[11px] mt-2">
                Click "Step Forward" to dispatch next phase...
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }

  // 2. Streams & Backpressure Lab
  if (type === 'streams') {
    return (
      <div className="rounded-2xl border border-emerald-500/30 bg-slate-950/90 backdrop-blur-xl p-5 my-6 shadow-2xl">
        <div className="flex items-center justify-between pb-3 border-b border-white/10 mb-4">
          <div className="flex items-center gap-2">
            <Layers className="w-4 h-4 text-emerald-400" />
            <h4 className="text-xs font-bold text-white uppercase tracking-wider font-mono">
              Stream Buffer & Backpressure Simulator
            </h4>
          </div>
          <span
            className={`text-[10px] font-mono uppercase px-2 py-0.5 rounded font-bold ${
              isPaused
                ? 'bg-rose-500/20 text-rose-300 border border-rose-500/40 animate-pulse'
                : 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
            }`}
          >
            {isPaused ? '⚠ BACKPRESSURE: stream.pause()' : '● FLOWING: stream.write()'}
          </span>
        </div>

        {/* Speed Controls */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-5">
          <div className="p-3 rounded-xl bg-slate-900/60 border border-white/5">
            <div className="flex justify-between text-xs font-mono text-slate-400 mb-1">
              <span>Producer Rate (Fast SSD)</span>
              <span className="text-emerald-400 font-bold">{producerSpeed} MB/s</span>
            </div>
            <input
              type="range"
              min="10"
              max="120"
              value={producerSpeed}
              onChange={(e) => setProducerSpeed(Number(e.target.value))}
              className="w-full accent-emerald-400 cursor-pointer"
            />
          </div>

          <div className="p-3 rounded-xl bg-slate-900/60 border border-white/5">
            <div className="flex justify-between text-xs font-mono text-slate-400 mb-1">
              <span>Consumer Rate (Slow Network)</span>
              <span className="text-cyan-400 font-bold">{consumerSpeed} MB/s</span>
            </div>
            <input
              type="range"
              min="10"
              max="120"
              value={consumerSpeed}
              onChange={(e) => setConsumerSpeed(Number(e.target.value))}
              className="w-full accent-cyan-400 cursor-pointer"
            />
          </div>
        </div>

        {/* Visual Tank Gauge */}
        <div className="p-4 rounded-xl bg-slate-900/40 border border-white/5 space-y-2">
          <div className="flex justify-between text-xs font-mono">
            <span className="text-slate-400">Internal Buffer Queue (highWaterMark = 16KB)</span>
            <span className={`font-bold ${bufferLevel >= 80 ? 'text-rose-400' : 'text-emerald-400'}`}>
              {Math.round(bufferLevel)}% Full
            </span>
          </div>

          <div className="h-4 w-full bg-slate-950 rounded-full overflow-hidden border border-white/10 relative">
            <div
              className={`h-full transition-all duration-300 rounded-full ${
                bufferLevel >= 80
                  ? 'bg-gradient-to-r from-amber-500 to-rose-500'
                  : 'bg-gradient-to-r from-emerald-600 to-cyan-500'
              }`}
              style={{ width: `${bufferLevel}%` }}
            />
            {/* HighWaterMark line at 80% */}
            <div className="absolute top-0 bottom-0 left-[80%] w-0.5 bg-rose-500/80 shadow-[0_0_6px_#f43f5e]" />
          </div>

          <p className="text-[11px] text-slate-400 leading-relaxed pt-1">
            {isPaused
              ? 'When buffer reaches highWaterMark, stream.write() returns false, pausing the readable stream to prevent Node.js Out-Of-Memory crashes.'
              : 'Consumer is keeping pace with producer. Data chunks stream with zero memory buildup.'}
          </p>
        </div>
      </div>
    );
  }

  // 3. Worker Threads Demo
  if (type === 'worker-threads') {
    return (
      <div className="rounded-2xl border border-emerald-500/30 bg-slate-950/90 backdrop-blur-xl p-5 my-6 shadow-2xl">
        <div className="flex items-center justify-between pb-3 border-b border-white/10 mb-4">
          <div className="flex items-center gap-2">
            <Cpu className="w-4 h-4 text-emerald-400" />
            <h4 className="text-xs font-bold text-white uppercase tracking-wider font-mono">
              Worker Threads vs Main Thread CPU Benchmark
            </h4>
          </div>
          {/* Active 60fps Ticker */}
          <div className="flex items-center gap-2 text-xs font-mono text-slate-400">
            <span>UI Thread Ticker:</span>
            <div
              className="w-4 h-4 rounded-full border-2 border-emerald-400 border-t-transparent"
              style={{ transform: `rotate(${ticker}deg)` }}
            />
          </div>
        </div>

        <div className="flex gap-2 mb-4">
          <button
            onClick={() => setBenchMode('main')}
            className={`flex-1 py-2 px-3 rounded-xl text-xs font-bold font-mono transition-all cursor-pointer ${
              benchMode === 'main'
                ? 'bg-rose-500/20 text-rose-300 border border-rose-500/50 shadow-sm'
                : 'bg-slate-900 text-slate-400 border border-white/5'
            }`}
          >
            Mode A: Main Thread (Blocks Loop)
          </button>
          <button
            onClick={() => setBenchMode('worker')}
            className={`flex-1 py-2 px-3 rounded-xl text-xs font-bold font-mono transition-all cursor-pointer ${
              benchMode === 'worker'
                ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/50 shadow-sm'
                : 'bg-slate-900 text-slate-400 border border-white/5'
            }`}
          >
            Mode B: Worker Thread (Offloaded)
          </button>
        </div>

        <button
          onClick={handleRunFib}
          disabled={isBenchmarking}
          className="w-full py-2.5 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 disabled:opacity-40 text-white font-bold text-xs uppercase tracking-wider shadow-md transition-all cursor-pointer"
        >
          {isBenchmarking ? 'Computing 40,000,000 Iterations...' : 'Execute Heavy Compute Task'}
        </button>

        {workerResult && (
          <div className="mt-4 p-3 rounded-xl bg-slate-900 border border-emerald-500/30 text-xs font-mono text-emerald-300">
            {workerResult}
          </div>
        )}
      </div>
    );
  }

  return null;
};
