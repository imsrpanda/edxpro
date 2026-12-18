import React, { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Compass, Focus, Play, Square, RefreshCw, Zap } from 'lucide-react';
import { sounds } from '../../utils/sound';

export const UseRefEscapeHatch: React.FC = () => {
  // 1. Stopwatch state & refs
  const [elapsedMs, setElapsedMs] = useState<number>(0);
  const [isRunning, setIsRunning] = useState<boolean>(false);
  const timerRef = useRef<number | null>(null);
  const startTimeRef = useRef<number>(0);

  // 2. DOM Access Ref
  const searchInputRef = useRef<HTMLInputElement>(null);

  // 3. Previous Value Tracker Ref
  const [counter, setCounter] = useState<number>(10);
  const prevCounterRef = useRef<number>(10);

  // Render tracker
  const renderCountRef = useRef<number>(1);
  renderCountRef.current += 1;

  // Stopwatch handlers
  const startStopwatch = () => {
    if (isRunning) return;
    sounds.playSwitch();
    setIsRunning(true);
    startTimeRef.current = Date.now() - elapsedMs;

    timerRef.current = window.setInterval(() => {
      setElapsedMs(Date.now() - startTimeRef.current);
    }, 10);
  };

  const stopStopwatch = () => {
    sounds.playSwitch();
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
    setIsRunning(false);
  };

  const resetStopwatch = () => {
    sounds.playClick();
    stopStopwatch();
    setElapsedMs(0);
  };

  // Direct DOM Focus
  const handleFocusInput = () => {
    sounds.playClick();
    if (searchInputRef.current) {
      searchInputRef.current.focus();
      searchInputRef.current.select();
    }
  };

  // Update counter and capture previous value in ref
  const handleStepCounter = (delta: number) => {
    sounds.playClick();
    prevCounterRef.current = counter; // Captured silently before render!
    setCounter(c => c + delta);
  };

  useEffect(() => {
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, []);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 p-4 rounded-xl bg-slate-900/60 border border-slate-800">
        <div>
          <h4 className="text-sm font-semibold text-slate-200 flex items-center gap-2">
            <Compass className="w-4 h-4 text-cyan-400" /> useRef: The Silent Memory & DOM Lens
          </h4>
          <p className="text-xs text-slate-400">
            Mutating <code className="text-cyan-300">ref.current</code> does not trigger a re-render. Ideal for timers, DOM nodes, and previous values.
          </p>
        </div>
        <div className="px-3 py-1.5 rounded-lg bg-slate-950 border border-cyan-500/30 flex items-center gap-2">
          <RefreshCw className="w-3.5 h-3.5 text-cyan-400 animate-spin-slow" />
          <span className="text-xs font-mono text-slate-300">
            Render Count: <strong className="text-cyan-400">{renderCountRef.current}</strong>
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Sub-demo 1: Stopwatch with intervalRef */}
        <div className="p-4 rounded-xl bg-slate-900/40 border border-slate-800 flex flex-col justify-between">
          <div>
            <span className="text-xs font-bold text-cyan-400 block mb-1">1. Interval Reference Container</span>
            <p className="text-xs text-slate-400 mb-3">
              Timer ID is stored in <code className="text-cyan-300">timerRef.current</code> without forcing extra renders.
            </p>

            <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 text-center my-2">
              <div className="font-mono text-2xl font-bold text-cyan-400 tracking-wider">
                {(elapsedMs / 1000).toFixed(2)}s
              </div>
              <span className="text-[10px] font-mono text-slate-500">
                ref.current: {timerRef.current ? `#${timerRef.current}` : 'null'}
              </span>
            </div>
          </div>

          <div className="flex gap-2 pt-2">
            <button
              onClick={isRunning ? stopStopwatch : startStopwatch}
              className={`flex-1 py-2 rounded-lg text-xs font-bold flex items-center justify-center gap-1.5 transition-all ${
                isRunning ? 'bg-amber-500 text-slate-950' : 'bg-cyan-500 text-slate-950'
              }`}
            >
              {isRunning ? <Square className="w-3 h-3 fill-current" /> : <Play className="w-3 h-3 fill-current" />}
              {isRunning ? 'Pause' : 'Start'}
            </button>
            <button
              onClick={resetStopwatch}
              className="px-3 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-slate-300"
            >
              Reset
            </button>
          </div>
        </div>

        {/* Sub-demo 2: Direct DOM Focus */}
        <div className="p-4 rounded-xl bg-slate-900/40 border border-slate-800 flex flex-col justify-between">
          <div>
            <span className="text-xs font-bold text-indigo-400 block mb-1">2. Direct DOM Access Lens</span>
            <p className="text-xs text-slate-400 mb-3">
              Imperatively focus the input with <code className="text-indigo-300">searchInputRef.current.focus()</code>.
            </p>

            <div className="space-y-2 my-2">
              <input
                ref={searchInputRef}
                type="text"
                defaultValue="Auto-focus target query"
                className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-slate-800 text-xs text-slate-200 focus:outline-none focus:border-indigo-500 transition-colors"
              />
              <span className="text-[10px] font-mono text-slate-500 block">
                Ref points to: HTMLInputElement
              </span>
            </div>
          </div>

          <button
            onClick={handleFocusInput}
            className="w-full py-2 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold flex items-center justify-center gap-1.5 transition-all shadow-md shadow-indigo-600/20"
          >
            <Focus className="w-3.5 h-3.5" /> Trigger DOM Focus & Select
          </button>
        </div>

        {/* Sub-demo 3: Tracking Previous Props/State */}
        <div className="p-4 rounded-xl bg-slate-900/40 border border-slate-800 flex flex-col justify-between">
          <div>
            <span className="text-xs font-bold text-emerald-400 block mb-1">3. Silent Previous State Memory</span>
            <p className="text-xs text-slate-400 mb-3">
              Holds previous value without causing a double re-render loop.
            </p>

            <div className="p-3 rounded-lg bg-slate-950 border border-slate-800 font-mono text-xs space-y-1.5 my-2">
              <div className="flex justify-between">
                <span className="text-slate-400">Current Value:</span>
                <span className="text-emerald-400 font-bold">{counter}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Previous Value (in Ref):</span>
                <span className="text-slate-300 font-bold">{prevCounterRef.current}</span>
              </div>
              <div className="flex justify-between border-t border-slate-800/80 pt-1 text-[11px]">
                <span className="text-slate-500">Delta Shift:</span>
                <span className={counter >= prevCounterRef.current ? 'text-cyan-400' : 'text-rose-400'}>
                  {counter - prevCounterRef.current >= 0 ? `+${counter - prevCounterRef.current}` : counter - prevCounterRef.current}
                </span>
              </div>
            </div>
          </div>

          <div className="flex gap-2">
            <button
              onClick={() => handleStepCounter(+5)}
              className="flex-1 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-slate-950 text-xs font-bold"
            >
              Step +5
            </button>
            <button
              onClick={() => handleStepCounter(-3)}
              className="flex-1 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold"
            >
              Step -3
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
