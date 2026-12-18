import React, { useState, useId } from 'react';
import { motion } from 'framer-motion';
import { Split, Download, Package, Layers, Hash, CheckCircle2, ShieldCheck, RefreshCw } from 'lucide-react';
import { sounds } from '../../utils/sound';

// Accessible form field using useId
const AccessibleFormField: React.FC<{ label: string; placeholder: string }> = ({ label, placeholder }) => {
  const generatedId = useId();

  return (
    <div className="space-y-1">
      <div className="flex justify-between items-center text-xs">
        <label htmlFor={generatedId} className="font-semibold text-slate-300">
          {label}
        </label>
        <span className="font-mono text-[10px] text-cyan-400 bg-cyan-950/60 px-1.5 py-0.5 rounded border border-cyan-800">
          id="{generatedId}"
        </span>
      </div>
      <input
        id={generatedId}
        type="text"
        placeholder={placeholder}
        className="w-full px-3 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-xs text-slate-200 focus:outline-none focus:border-cyan-500 font-mono"
      />
    </div>
  );
};

export const CodeSplittingAndUseId: React.FC = () => {
  const [chunkLoaded, setChunkLoaded] = useState(false);
  const [isLoadingChunk, setIsLoadingChunk] = useState(false);

  const handleLoadChunk = () => {
    sounds.playSwitch();
    setIsLoadingChunk(true);
    setTimeout(() => {
      setIsLoadingChunk(false);
      setChunkLoaded(true);
      sounds.playSuccess();
    }, 1200);
  };

  return (
    <div className="space-y-6">
      <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800">
        <h4 className="text-sm font-semibold text-slate-200 flex items-center gap-2">
          <Package className="w-4 h-4 text-cyan-400" /> Bundle Splitting (React.lazy) & Accessible useId()
        </h4>
        <p className="text-xs text-slate-400 mt-1">
          Keep initial JavaScript bundle sizes small via dynamic chunk imports and generate collision-free accessibility IDs with <code className="text-cyan-300">useId()</code>.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Sub-demo 1: React.lazy & Dynamic Imports */}
        <div className="p-5 rounded-2xl bg-slate-900/40 border border-slate-800 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-mono font-bold text-slate-200 flex items-center gap-1.5">
                <Split className="w-4 h-4 text-cyan-400" /> 1. On-Demand Chunk Loading (React.lazy)
              </span>
              <span className={`text-[10px] font-mono px-2 py-0.5 rounded ${
                chunkLoaded ? 'bg-emerald-950 text-emerald-400 border border-emerald-800' : 'bg-slate-800 text-slate-400'
              }`}>
                {chunkLoaded ? 'CHUNK MOUNTED' : 'NOT DOWNLOADED'}
              </span>
            </div>

            <p className="text-xs text-slate-400 mb-4">
              Don't force users on mobile to download 1 MB of heavy charts on initial page load. Split heavy components into independent dynamic bundles!
            </p>

            {/* Bundle comparison bar */}
            <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 space-y-2 mb-4 font-mono text-xs">
              <div className="flex justify-between text-[11px]">
                <span className="text-slate-400">Initial Main Bundle:</span>
                <span className="text-emerald-400 font-bold">142 kB (Fast 3G Ready)</span>
              </div>
              <div className="flex justify-between text-[11px]">
                <span className="text-slate-400">Heavy Analytics Chunk:</span>
                <span className="text-indigo-400 font-bold">580 kB (Deferred)</span>
              </div>
            </div>

            {/* Simulated lazy component */}
            <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 min-h-[110px] flex items-center justify-center text-center">
              {isLoadingChunk ? (
                <div className="flex items-center gap-2 text-xs font-mono text-cyan-400">
                  <RefreshCw className="w-4 h-4 animate-spin" />
                  <span>&lt;Suspense fallback=&gt; Fetching analytics.chunk.js (1.2s)...</span>
                </div>
              ) : chunkLoaded ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="space-y-1 text-xs font-mono"
                >
                  <div className="text-emerald-400 font-bold flex items-center justify-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4" /> HeavyAnalyticsEngine Mounted!
                  </div>
                  <div className="text-slate-500 text-[11px]">Dynamic import() resolved successfully.</div>
                </motion.div>
              ) : (
                <span className="text-xs text-slate-500 italic">Heavy module not yet downloaded into browser memory.</span>
              )}
            </div>
          </div>

          <div className="pt-4">
            <button
              onClick={handleLoadChunk}
              disabled={isLoadingChunk || chunkLoaded}
              className="w-full py-2.5 rounded-lg bg-cyan-600 hover:bg-cyan-500 disabled:opacity-40 text-white text-xs font-bold transition-all shadow-md shadow-cyan-600/20"
            >
              {chunkLoaded ? 'Chunk Loaded & Cached' : 'Trigger React.lazy() Download'}
            </button>
          </div>
        </div>

        {/* Sub-demo 2: useId for Accessibility */}
        <div className="p-5 rounded-2xl bg-slate-900/40 border border-slate-800 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-mono font-bold text-slate-200 flex items-center gap-1.5">
                <Hash className="w-4 h-4 text-indigo-400" /> 2. Unique Accessibility IDs (useId)
              </span>
              <span className="text-[10px] font-mono text-indigo-400">Hydration-Safe</span>
            </div>

            <p className="text-xs text-slate-400 mb-4">
              When reusing the same component twice on a page, hardcoding <code className="text-slate-200">id="email"</code> creates duplicate HTML IDs, breaking screen readers. <code className="text-indigo-300">useId()</code> guarantees unique IDs across client & server!
            </p>

            <div className="space-y-3 p-3 rounded-xl bg-slate-950 border border-slate-800">
              <div className="text-[10px] font-mono text-slate-500 uppercase">Instance A (Primary Contact):</div>
              <AccessibleFormField label="Full Name" placeholder="Alex Mercer" />

              <div className="text-[10px] font-mono text-slate-500 uppercase pt-2 border-t border-slate-900">Instance B (Emergency Contact):</div>
              <AccessibleFormField label="Full Name" placeholder="Elena Rostova" />
            </div>
          </div>

          <div className="pt-3 text-[11px] font-mono text-slate-500">
            notice how IDs like `:r0:`, `:r1:` match labels and inputs perfectly without collisions!
          </div>
        </div>
      </div>
    </div>
  );
};
