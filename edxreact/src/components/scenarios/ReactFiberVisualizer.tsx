import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Network, Play, RotateCcw, ArrowRight, CornerDownRight, CheckCircle2, RefreshCw } from 'lucide-react';
import { sounds } from '../../utils/sound';

interface FiberNode {
  id: string;
  tag: string;
  lane: string;
  child?: string;
  sibling?: string;
  returnId?: string;
  status: 'PENDING' | 'WORKING' | 'COMPLETED';
}

const initialFibers: Record<string, FiberNode> = {
  root: { id: 'root', tag: 'HostRoot', lane: 'SyncLane', child: 'app', status: 'PENDING' },
  app: { id: 'app', tag: '<App />', lane: 'DefaultLane', child: 'nav', returnId: 'root', status: 'PENDING' },
  nav: { id: 'nav', tag: '<Navbar />', lane: 'DefaultLane', sibling: 'main', returnId: 'app', status: 'PENDING' },
  main: { id: 'main', tag: '<MainContent />', lane: 'DefaultLane', child: 'feed', returnId: 'app', status: 'PENDING' },
  feed: { id: 'feed', tag: '<FeedList />', lane: 'DefaultLane', returnId: 'main', status: 'PENDING' },
};

const workSteps = [
  { fiberId: 'root', phase: 'beginWork(HostRoot)', note: 'Starting work on HostRoot Fiber. Traversing to first child.' },
  { fiberId: 'app', phase: 'beginWork(<App />)', note: 'Executing App component function. Diffing children.' },
  { fiberId: 'nav', phase: 'beginWork(<Navbar />)', note: 'Processing Navbar fiber. No children found.' },
  { fiberId: 'nav', phase: 'completeWork(<Navbar />)', note: 'Completing Navbar work. Moving to sibling.' },
  { fiberId: 'main', phase: 'beginWork(<MainContent />)', note: 'Processing MainContent. Traversing to child.' },
  { fiberId: 'feed', phase: 'beginWork(<FeedList />)', note: 'Rendering FeedList.' },
  { fiberId: 'feed', phase: 'completeWork(<FeedList />)', note: 'No children. Backtracking via return pointer to parent.' },
  { fiberId: 'main', phase: 'completeWork(<MainContent />)', note: 'Completed MainContent.' },
  { fiberId: 'app', phase: 'completeWork(<App />)', note: 'Completed App.' },
  { fiberId: 'root', phase: 'commitRoot() (Double Buffering Swap!)', note: 'Reconciliation complete! Synchronously swapping workInProgress tree pointer into current tree!' },
];

export const ReactFiberVisualizer: React.FC = () => {
  const [currentStepIndex, setCurrentStepIndex] = useState<number>(0);
  const [isCommitted, setIsCommitted] = useState<boolean>(false);

  const activeStep = workSteps[currentStepIndex];

  const handleStepForward = () => {
    sounds.playSwitch();
    if (currentStepIndex < workSteps.length - 1) {
      setCurrentStepIndex(i => i + 1);
      if (currentStepIndex + 1 === workSteps.length - 1) {
        setIsCommitted(true);
        sounds.playLevelUp();
      }
    }
  };

  const handleReset = () => {
    sounds.playClick();
    setCurrentStepIndex(0);
    setIsCommitted(false);
  };

  return (
    <div className="space-y-6">
      <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h4 className="text-sm font-semibold text-slate-200 flex items-center gap-2">
              <Network className="w-4 h-4 text-cyan-400" /> React Fiber Architecture: Linked-List Work Loop
            </h4>
            <p className="text-xs text-slate-400">
              Step through the Fiber scheduler: observe child, sibling, and return backtracking without holding up the JavaScript call stack.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleStepForward}
              disabled={isCommitted}
              className="px-3.5 py-1.5 rounded-lg bg-cyan-500 hover:bg-cyan-400 disabled:opacity-40 text-slate-950 text-xs font-bold flex items-center gap-1.5 shadow-md shadow-cyan-500/20"
            >
              <Play className="w-3.5 h-3.5 fill-current" /> Next Work Unit
            </button>
            <button
              onClick={handleReset}
              className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-medium flex items-center gap-1"
            >
              <RotateCcw className="w-3 h-3" /> Reset
            </button>
          </div>
        </div>

        {/* Current Work Unit Banner */}
        <div className="pt-2 border-t border-slate-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 font-mono text-xs">
          <div>
            <span className="text-slate-500">Step {currentStepIndex + 1} of {workSteps.length}: </span>
            <strong className="text-cyan-400">{activeStep.phase}</strong>
          </div>
          <span className="text-[11px] text-slate-400">
            {activeStep.note}
          </span>
        </div>
      </div>

      {/* Fiber Linked-List Nodes Diagram */}
      <div className="p-6 rounded-2xl bg-slate-950 border border-slate-800 flex flex-col items-center gap-6">
        {/* HostRoot */}
        <div className={`p-3.5 rounded-xl border text-center w-64 transition-all ${
          activeStep.fiberId === 'root'
            ? 'bg-cyan-950/70 border-cyan-400 shadow-lg shadow-cyan-500/30 scale-105'
            : 'bg-slate-900 border-slate-800'
        }`}>
          <div className="text-xs font-bold text-slate-200">HostRoot (Fiber)</div>
          <div className="text-[10px] font-mono text-cyan-400">child → App</div>
        </div>

        {/* Arrow to Child */}
        <div className="text-[10px] font-mono text-slate-500 flex items-center gap-1">
          <span>↓ child pointer</span>
        </div>

        {/* App Fiber */}
        <div className={`p-3.5 rounded-xl border text-center w-64 transition-all ${
          activeStep.fiberId === 'app'
            ? 'bg-cyan-950/70 border-cyan-400 shadow-lg shadow-cyan-500/30 scale-105'
            : 'bg-slate-900 border-slate-800'
        }`}>
          <div className="text-xs font-bold text-slate-200">&lt;App /&gt; (Fiber)</div>
          <div className="text-[10px] font-mono text-slate-400">child: Navbar | return: HostRoot</div>
        </div>

        {/* Sibling Level */}
        <div className="flex flex-col sm:flex-row items-center gap-4">
          {/* Navbar */}
          <div className={`p-3.5 rounded-xl border text-center w-48 transition-all ${
            activeStep.fiberId === 'nav'
              ? 'bg-cyan-950/70 border-cyan-400 shadow-lg shadow-cyan-500/30 scale-105'
              : 'bg-slate-900 border-slate-800'
          }`}>
            <div className="text-xs font-bold text-slate-200">&lt;Navbar /&gt;</div>
            <div className="text-[10px] font-mono text-indigo-400">sibling → MainContent</div>
          </div>

          <div className="text-[10px] font-mono text-slate-500 flex items-center gap-1">
            <span>→ sibling pointer</span>
          </div>

          {/* MainContent */}
          <div className={`p-3.5 rounded-xl border text-center w-48 transition-all ${
            activeStep.fiberId === 'main'
              ? 'bg-cyan-950/70 border-cyan-400 shadow-lg shadow-cyan-500/30 scale-105'
              : 'bg-slate-900 border-slate-800'
          }`}>
            <div className="text-xs font-bold text-slate-200">&lt;MainContent /&gt;</div>
            <div className="text-[10px] font-mono text-emerald-400">child → FeedList</div>
          </div>
        </div>

        {/* FeedList */}
        <div className={`p-3.5 rounded-xl border text-center w-48 transition-all ${
          activeStep.fiberId === 'feed'
            ? 'bg-cyan-950/70 border-cyan-400 shadow-lg shadow-cyan-500/30 scale-105'
            : 'bg-slate-900 border-slate-800'
        }`}>
          <div className="text-xs font-bold text-slate-200">&lt;FeedList /&gt;</div>
          <div className="text-[10px] font-mono text-slate-400">return: MainContent</div>
        </div>
      </div>

      {/* Double Buffering Pointer Indicator */}
      <div className="p-4 rounded-xl bg-slate-900/40 border border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>
          <span className="text-xs font-mono font-bold text-slate-300">
            Double Buffering Tree Pointer:
          </span>
          <p className="text-xs text-slate-400">
            {isCommitted
              ? '✅ Atomic pointer swap finished! The browser DOM was updated in the synchronous Commit phase.'
              : 'WorkInProgress tree is being assembled in memory without touching the real screen.'}
          </p>
        </div>

        <div className="px-3 py-1.5 rounded-lg bg-slate-950 border border-slate-800 font-mono text-xs">
          Pointer: <strong className={isCommitted ? 'text-emerald-400' : 'text-amber-400'}>
            {isCommitted ? 'current = workInProgress' : 'current (Rendering in bg)'}
          </strong>
        </div>
      </div>
    </div>
  );
};
