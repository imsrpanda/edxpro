import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Activity, Play, RotateCcw, CheckCircle2, AlertTriangle, Layers } from 'lucide-react';
import { sounds } from '../../utils/sound';

export const ChangeDetectionOnPushDemo: React.FC = () => {
  const [strategy, setStrategy] = useState<'Default' | 'OnPush'>('OnPush');
  const [mutatedNode, setMutatedNode] = useState<string>('Child 2.1');
  const [sweptNodes, setSweptNodes] = useState<string[]>([]);
  const [isSweeping, setIsSweeping] = useState<boolean>(false);

  // Simulated Component Tree:
  // Root -> [Child 1, Child 2]
  // Child 1 -> [Child 1.1, Child 1.2]
  // Child 2 -> [Child 2.1 (Mutated), Child 2.2]
  const allNodes = ['Root', 'Child 1', 'Child 1.1', 'Child 1.2', 'Child 2', 'Child 2.1', 'Child 2.2'];

  const triggerChange = () => {
    sounds.playSwitch();
    setIsSweeping(true);
    setSweptNodes([]);

    if (strategy === 'Default') {
      // Sweeps all 7 components in the entire tree
      let current = 0;
      const interval = setInterval(() => {
        if (current < allNodes.length) {
          setSweptNodes(prev => [...prev, allNodes[current]]);
          current++;
        } else {
          clearInterval(interval);
          setIsSweeping(false);
          sounds.playError();
        }
      }, 90);
    } else {
      // OnPush only sweeps Child 2 and Child 2.1!
      const onPushNodes = ['Child 2', 'Child 2.1'];
      let current = 0;
      const interval = setInterval(() => {
        if (current < onPushNodes.length) {
          setSweptNodes(prev => [...prev, onPushNodes[current]]);
          current++;
        } else {
          clearInterval(interval);
          setIsSweeping(false);
          sounds.playSuccess();
        }
      }, 100);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 p-4 rounded-xl bg-slate-900/60 border border-slate-800">
        <div>
          <h3 className="text-lg font-bold text-slate-100 flex items-center gap-2">
            <Activity className="w-5 h-5 text-cyan-400" /> Change Detection Tree Sweep Simulator
          </h3>
          <p className="text-xs text-slate-400">
            Compare Default top-down dirty checking vs <code className="text-cyan-400">ChangeDetectionStrategy.OnPush</code> targeted checks.
          </p>
        </div>
        <div className="flex rounded-lg bg-slate-950 p-1 border border-slate-800">
          <button
            onClick={() => { sounds.playClick(); setStrategy('OnPush'); setSweptNodes([]); }}
            className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-all ${
              strategy === 'OnPush' ? 'bg-cyan-500 text-slate-950 font-bold' : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            ⚡ OnPush (Targeted)
          </button>
          <button
            onClick={() => { sounds.playClick(); setStrategy('Default'); setSweptNodes([]); }}
            className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-all ${
              strategy === 'Default' ? 'bg-rose-600 text-white font-bold' : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            📜 Default (Entire Tree)
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Left Side: Visual Component Tree */}
        <div className="p-5 rounded-2xl bg-slate-900/50 border border-slate-800 space-y-4">
          <div className="flex justify-between items-center text-xs font-mono">
            <span className="text-slate-400">Component Hierarchy Tree</span>
            <span className="text-cyan-400 font-bold">Mutated Node: Child 2.1</span>
          </div>

          {/* Tree Diagram */}
          <div className="space-y-3 p-4 rounded-xl bg-slate-950 border border-slate-800 font-mono text-xs">
            {/* Root Node */}
            <div className={`p-2.5 rounded-lg border text-center transition-all ${
              sweptNodes.includes('Root') ? 'bg-rose-950/40 border-rose-500 text-rose-300' : 'bg-slate-900 border-slate-800 text-slate-300'
            }`}>
              &lt;app-root&gt; (Root Component)
            </div>

            {/* Level 1 Children */}
            <div className="grid grid-cols-2 gap-3 pl-4">
              <div className={`p-2 rounded-lg border text-center transition-all ${
                sweptNodes.includes('Child 1') ? 'bg-rose-950/40 border-rose-500 text-rose-300' : 'bg-slate-900 border-slate-800 text-slate-400'
              }`}>
                &lt;app-navbar&gt; (Child 1)
                <div className="grid grid-cols-2 gap-1.5 mt-2">
                  <div className={`p-1.5 rounded text-[10px] border ${
                    sweptNodes.includes('Child 1.1') ? 'bg-rose-950/60 border-rose-500 text-rose-300' : 'bg-slate-950 border-slate-800 text-slate-500'
                  }`}>
                    Logo (1.1)
                  </div>
                  <div className={`p-1.5 rounded text-[10px] border ${
                    sweptNodes.includes('Child 1.2') ? 'bg-rose-950/60 border-rose-500 text-rose-300' : 'bg-slate-950 border-slate-800 text-slate-500'
                  }`}>
                    Links (1.2)
                  </div>
                </div>
              </div>

              <div className={`p-2 rounded-lg border text-center transition-all ${
                sweptNodes.includes('Child 2') ? 'bg-cyan-950/40 border-cyan-500 text-cyan-300' : 'bg-slate-900 border-slate-800 text-slate-400'
              }`}>
                &lt;app-counter&gt; (Child 2)
                <div className="grid grid-cols-2 gap-1.5 mt-2">
                  <div className={`p-1.5 rounded text-[10px] border ${
                    sweptNodes.includes('Child 2.1') ? 'bg-cyan-500 text-slate-950 font-bold' : 'bg-slate-950 border-slate-800 text-slate-500'
                  }`}>
                    ★ Button (2.1)
                  </div>
                  <div className={`p-1.5 rounded text-[10px] border ${
                    sweptNodes.includes('Child 2.2') ? 'bg-rose-950/60 border-rose-500 text-rose-300' : 'bg-slate-950 border-slate-800 text-slate-500'
                  }`}>
                    Display (2.2)
                  </div>
                </div>
              </div>
            </div>
          </div>

          <button
            onClick={triggerChange}
            disabled={isSweeping}
            className="w-full py-2.5 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-slate-950 font-bold text-xs transition-all shadow-lg shadow-cyan-600/20 flex items-center justify-center gap-2"
          >
            <Play className="w-3.5 h-3.5 fill-slate-950" />
            {isSweeping ? 'Sweeping Component Tree...' : 'Simulate Event Click in Child 2.1'}
          </button>
        </div>

        {/* Right Side: Performance Breakdown */}
        <div className="p-5 rounded-2xl bg-slate-900/50 border border-slate-800 space-y-4">
          <span className="text-xs font-mono uppercase tracking-wider text-slate-400">
            Telemetry & CPU Cycles
          </span>

          <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 font-mono text-xs space-y-3">
            <div className="flex justify-between items-center pb-2 border-b border-slate-800">
              <span className="text-slate-400">Current Strategy:</span>
              <span className={`font-bold ${strategy === 'OnPush' ? 'text-cyan-400' : 'text-rose-400'}`}>
                {strategy}
              </span>
            </div>

            <div className="flex justify-between items-center">
              <span className="text-slate-400">Components Checked:</span>
              <span className="font-bold text-slate-100">
                {sweptNodes.length} of {allNodes.length} nodes
              </span>
            </div>

            <div className="flex justify-between items-center">
              <span className="text-slate-400">CPU Savings:</span>
              <span className={`font-bold ${strategy === 'OnPush' ? 'text-emerald-400' : 'text-rose-400'}`}>
                {strategy === 'OnPush' ? '71% fewer checks!' : '0% (Wasteful whole-tree check)'}
              </span>
            </div>
          </div>

          <div className="p-3.5 rounded-xl bg-slate-950/70 border border-slate-800 text-xs text-slate-400 space-y-1.5">
            <strong className="text-slate-200 block font-semibold">Senior Engineer Rule:</strong>
            <p>
              In large production apps with 5,000+ components, running Default strategy on every mousemove drops frame rates below 30 FPS. <code className="text-cyan-400">OnPush</code> paired with Signals guarantees that only dirty components and their direct parents are ever inspected!
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
