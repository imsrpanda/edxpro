import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Activity, Play, Zap, Shield, RotateCcw, AlertTriangle, CheckCircle2, Clock } from 'lucide-react';
import { sounds } from '../../utils/sound';

type Operator = 'switchMap' | 'exhaustMap' | 'concatMap' | 'mergeMap';

interface StreamRequest {
  id: number;
  label: string;
  status: 'PENDING' | 'IN_FLIGHT' | 'COMPLETED' | 'CANCELLED' | 'IGNORED';
  progress: number;
}

export const RxjsFlatteningOperatorsDemo: React.FC = () => {
  const [activeOp, setActiveOp] = useState<Operator>('switchMap');
  const [requests, setRequests] = useState<StreamRequest[]>([]);
  const [reqCounter, setReqCounter] = useState(1);
  const [isProcessing, setIsProcessing] = useState(false);

  const resetAll = () => {
    sounds.playSwitch();
    setRequests([]);
    setReqCounter(1);
    setIsProcessing(false);
  };

  const dispatchRequest = () => {
    sounds.playClick();
    const currentId = reqCounter;
    setReqCounter(c => c + 1);

    const hasInFlight = requests.some(r => r.status === 'IN_FLIGHT');

    if (activeOp === 'exhaustMap') {
      // exhaustMap ignores if an in-flight request is already active!
      if (hasInFlight) {
        sounds.playError();
        const droppedReq: StreamRequest = {
          id: currentId,
          label: `Submit #${currentId} (IGNORED!)`,
          status: 'IGNORED',
          progress: 0,
        };
        setRequests(prev => [droppedReq, ...prev]);
        return;
      }
    }

    if (activeOp === 'switchMap') {
      // switchMap cancels any current in-flight request!
      setRequests(prev =>
        prev.map(r => (r.status === 'IN_FLIGHT' ? { ...r, status: 'CANCELLED' } : r))
      );
    }

    const newReq: StreamRequest = {
      id: currentId,
      label: `Task #${currentId}`,
      status: activeOp === 'concatMap' && hasInFlight ? 'PENDING' : 'IN_FLIGHT',
      progress: 0,
    };

    setRequests(prev => [newReq, ...prev]);

    // Simulate asynchronous work (1.2 seconds)
    simulateProgress(currentId);
  };

  const simulateProgress = (reqId: number) => {
    let p = 0;
    const interval = setInterval(() => {
      p += 25;
      setRequests(prev =>
        prev.map(r => {
          if (r.id === reqId && r.status === 'IN_FLIGHT') {
            if (p >= 100) {
              clearInterval(interval);
              sounds.playSuccess();
              return { ...r, status: 'COMPLETED', progress: 100 };
            }
            return { ...r, progress: p };
          }
          return r;
        })
      );
    }, 250);
  };

  const dispatchRapidClicks = () => {
    sounds.playSuccess();
    for (let i = 0; i < 3; i++) {
      setTimeout(() => {
        dispatchRequest();
      }, i * 150);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 p-4 rounded-xl bg-slate-900/60 border border-slate-800">
        <div>
          <h3 className="text-lg font-bold text-slate-100 flex items-center gap-2">
            <Activity className="w-5 h-5 text-rose-500" /> RxJS Flattening Strategies: switchMap vs exhaustMap vs concatMap vs mergeMap
          </h3>
          <p className="text-xs text-slate-400">
            Master higher-order observable flattening strategies to prevent duplicate payments, search races, and memory leaks.
          </p>
        </div>
        <button
          onClick={resetAll}
          className="px-2.5 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-300 text-xs border border-slate-700 flex items-center gap-1.5"
        >
          <RotateCcw className="w-3.5 h-3.5" /> Reset Streams
        </button>
      </div>

      {/* Operator Selector Pills */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
        <button
          onClick={() => { sounds.playSwitch(); setActiveOp('switchMap'); }}
          className={`p-3 rounded-xl border text-left transition-all ${
            activeOp === 'switchMap'
              ? 'bg-rose-950/60 border-rose-500 text-white shadow-lg shadow-rose-950/30'
              : 'bg-slate-950 border-slate-800 text-slate-400 hover:text-slate-200'
          }`}
        >
          <div className="text-xs font-bold font-mono">1. switchMap</div>
          <div className="text-[10px] text-rose-300 mt-1">Cancels previous request</div>
        </button>

        <button
          onClick={() => { sounds.playSwitch(); setActiveOp('exhaustMap'); }}
          className={`p-3 rounded-xl border text-left transition-all ${
            activeOp === 'exhaustMap'
              ? 'bg-emerald-950/60 border-emerald-500 text-white shadow-lg shadow-emerald-950/30'
              : 'bg-slate-950 border-slate-800 text-slate-400 hover:text-slate-200'
          }`}
        >
          <div className="text-xs font-bold font-mono">2. exhaustMap</div>
          <div className="text-[10px] text-emerald-300 mt-1">Ignores new clicks while busy</div>
        </button>

        <button
          onClick={() => { sounds.playSwitch(); setActiveOp('concatMap'); }}
          className={`p-3 rounded-xl border text-left transition-all ${
            activeOp === 'concatMap'
              ? 'bg-purple-950/60 border-purple-500 text-white shadow-lg shadow-purple-950/30'
              : 'bg-slate-950 border-slate-800 text-slate-400 hover:text-slate-200'
          }`}
        >
          <div className="text-xs font-bold font-mono">3. concatMap</div>
          <div className="text-[10px] text-purple-300 mt-1">Queues in strict sequence</div>
        </button>

        <button
          onClick={() => { sounds.playSwitch(); setActiveOp('mergeMap'); }}
          className={`p-3 rounded-xl border text-left transition-all ${
            activeOp === 'mergeMap'
              ? 'bg-cyan-950/60 border-cyan-500 text-white shadow-lg shadow-cyan-950/30'
              : 'bg-slate-950 border-slate-800 text-slate-400 hover:text-slate-200'
          }`}
        >
          <div className="text-xs font-bold font-mono">4. mergeMap</div>
          <div className="text-[10px] text-cyan-300 mt-1">Runs all in parallel</div>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Left: Dispatch Actions & Request Stream */}
        <div className="p-5 rounded-2xl bg-slate-900/50 border border-slate-800 space-y-4">
          <div className="flex gap-2">
            <button
              onClick={dispatchRequest}
              className="flex-1 py-2.5 px-3 rounded-xl bg-rose-600 hover:bg-rose-500 text-white text-xs font-bold transition-all shadow-lg shadow-rose-600/20"
            >
              + Dispatch 1 Event
            </button>
            <button
              onClick={dispatchRapidClicks}
              className="py-2.5 px-3 rounded-xl bg-amber-600 hover:bg-amber-500 text-white text-xs font-bold transition-all shadow-lg shadow-amber-600/20"
            >
              ⚡ Rapid Click (x3)
            </button>
          </div>

          <div className="space-y-2 min-h-[220px]">
            <span className="text-xs font-mono uppercase tracking-wider text-slate-400 block">
              Active Observable Pipeline Stream
            </span>

            {requests.length > 0 ? (
              <div className="space-y-2 max-h-[260px] overflow-y-auto pr-1">
                {requests.map(req => (
                  <motion.div
                    key={req.id}
                    initial={{ opacity: 0, y: -6 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={`p-3 rounded-xl border flex items-center justify-between text-xs font-mono ${
                      req.status === 'COMPLETED'
                        ? 'bg-emerald-950/30 border-emerald-500/40 text-emerald-300'
                        : req.status === 'CANCELLED'
                        ? 'bg-rose-950/40 border-rose-500/50 text-rose-300 line-through'
                        : req.status === 'IGNORED'
                        ? 'bg-amber-950/30 border-amber-500/40 text-amber-300'
                        : req.status === 'PENDING'
                        ? 'bg-purple-950/30 border-purple-500/40 text-purple-300'
                        : 'bg-slate-950 border-slate-700 text-slate-200'
                    }`}
                  >
                    <div>
                      <div className="font-bold">{req.label}</div>
                      <div className="text-[10px] text-slate-500 mt-0.5">
                        {req.status === 'IN_FLIGHT' && `Processing (${req.progress}%)...`}
                        {req.status === 'COMPLETED' && '✓ Successfully finished!'}
                        {req.status === 'CANCELLED' && '✗ Cancelled by switchMap!'}
                        {req.status === 'IGNORED' && '⚠ Blocked by exhaustMap! (Double-click prevented)'}
                        {req.status === 'PENDING' && '⏳ Waiting in FIFO queue...'}
                      </div>
                    </div>

                    <span className="text-[10px] font-bold px-2 py-0.5 rounded uppercase">
                      {req.status}
                    </span>
                  </motion.div>
                ))}
              </div>
            ) : (
              <div className="p-8 rounded-xl bg-slate-950 border border-dashed border-slate-800 text-center text-xs text-slate-500 font-mono">
                Click "+ Dispatch 1 Event" or "⚡ Rapid Click (x3)" to observe how {activeOp} behaves.
              </div>
            )}
          </div>
        </div>

        {/* Right: Architectural Rules & Code Sample */}
        <div className="p-5 rounded-2xl bg-slate-900/50 border border-slate-800 space-y-4">
          <span className="text-xs font-mono uppercase tracking-wider text-slate-400 block">
            When to Use Which Operator (Production Cheatsheet)
          </span>

          <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2.5 font-mono text-xs">
            <div className="p-2 rounded bg-slate-900/60 border border-slate-800 text-rose-300">
              <strong className="text-white block">switchMap:</strong>
              Ideal for: Search Autocomplete, Route ID changes, Tab switches.<br />
              Behavior: "Cancel whatever was running, only care about newest."
            </div>

            <div className="p-2 rounded bg-slate-900/60 border border-slate-800 text-emerald-300">
              <strong className="text-white block">exhaustMap:</strong>
              Ideal for: "Pay Now" checkout, Login form submission, Refresh tokens.<br />
              Behavior: "Ignore all rapid clicks until current network call completes."
            </div>

            <div className="p-2 rounded bg-slate-900/60 border border-slate-800 text-purple-300">
              <strong className="text-white block">concatMap:</strong>
              Ideal for: Multi-file sequential uploads, chat message delivery.<br />
              Behavior: "Queue items one after another in exact order."
            </div>

            <div className="p-2 rounded bg-slate-900/60 border border-slate-800 text-cyan-300">
              <strong className="text-white block">mergeMap:</strong>
              Ideal for: Concurrent deletions, fetching user profiles in parallel.<br />
              Behavior: "Run everything at the same time without ordering."
            </div>
          </div>

          <div className="p-3.5 rounded-xl bg-slate-950/70 border border-slate-800 text-xs text-slate-400 space-y-1">
            <strong className="text-slate-200 block font-semibold">Zero Memory Leaks with takeUntilDestroyed():</strong>
            <pre className="text-slate-300 font-mono text-[11px] overflow-x-auto mt-1">
{`searchControl.valueChanges.pipe(
  debounceTime(300),
  switchMap(q => this.http.get('/search?q=' + q)),
  takeUntilDestroyed() // Auto-unsubscribes on component teardown!
).subscribe(results => this.results.set(results));`}
            </pre>
          </div>
        </div>
      </div>
    </div>
  );
};
