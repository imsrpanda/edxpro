import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Flame, ShieldCheck, ShieldAlert, Sparkles, Building2 } from 'lucide-react';
import { sounds } from '../../utils/sound';

export const RerenderMemoCascade: React.FC = () => {
  const [ceoNote, setCeoNote] = useState<string>('Quarterly Target: 100% Uptime');
  const [useMemoization, setUseMemoization] = useState<boolean>(true);
  const [frontendBudget, setFrontendBudget] = useState<number>(45000);

  // Independent counters tracking renders
  const [renderCountCeo, setRenderCountCeo] = useState<number>(1);
  const [renderCountEngVp, setRenderCountEngVp] = useState<number>(1);
  const [renderCountSalesVp, setRenderCountSalesVp] = useState<number>(1);
  const [renderCountFrontend, setRenderCountFrontend] = useState<number>(1);
  const [renderCountBackend, setRenderCountBackend] = useState<number>(1);

  const handleCeoType = (text: string) => {
    sounds.playClick();
    setCeoNote(text);
    setRenderCountCeo(c => c + 1);

    if (!useMemoization) {
      // Cascade to all branches!
      setRenderCountEngVp(c => c + 1);
      setRenderCountSalesVp(c => c + 1);
      setRenderCountFrontend(c => c + 1);
      setRenderCountBackend(c => c + 1);
      sounds.playRenderPop();
    } else {
      // With memoization, only nodes whose props change re-render
      // Sales VP has no changing props -> skipped!
      // Eng VP has no changing props -> skipped!
    }
  };

  const handleUpdateFrontendBudget = () => {
    sounds.playSwitch();
    setFrontendBudget(b => b + 5000);
    setRenderCountFrontend(c => c + 1);
  };

  const handleResetCounters = () => {
    sounds.playClick();
    setRenderCountCeo(1);
    setRenderCountEngVp(1);
    setRenderCountSalesVp(1);
    setRenderCountFrontend(1);
    setRenderCountBackend(1);
  };

  return (
    <div className="space-y-6">
      {/* Controls */}
      <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h4 className="text-sm font-semibold text-slate-200 flex items-center gap-2">
              <Building2 className="w-4 h-4 text-cyan-400" /> Organization Hierarchy Flamegraph Heatmap
            </h4>
            <p className="text-xs text-slate-400">
              Type into the root CEO input: watch wasted renders ripple down the entire tree unless guarded by <code className="text-cyan-300">React.memo</code>.
            </p>
          </div>

          <div className="flex items-center gap-2 bg-slate-950 p-1.5 rounded-xl border border-slate-800">
            <button
              onClick={() => {
                sounds.playSwitch();
                setUseMemoization(true);
              }}
              className={`px-3 py-1 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 ${
                useMemoization ? 'bg-emerald-500 text-slate-950' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <ShieldCheck className="w-3.5 h-3.5" /> React.memo Enabled
            </button>
            <button
              onClick={() => {
                sounds.playSwitch();
                setUseMemoization(false);
              }}
              className={`px-3 py-1 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 ${
                !useMemoization ? 'bg-rose-500 text-white' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <ShieldAlert className="w-3.5 h-3.5" /> No Memo (Default Cascade)
            </button>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3 pt-2 border-t border-slate-800">
          <div className="flex-1 min-w-[240px]">
            <label className="text-xs text-slate-400 block mb-1">Type in Root CEO Component State:</label>
            <input
              type="text"
              value={ceoNote}
              onChange={e => handleCeoType(e.target.value)}
              className="w-full px-3 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-xs text-cyan-300 font-mono focus:outline-none focus:border-cyan-500"
            />
          </div>

          <button
            onClick={handleUpdateFrontendBudget}
            className="px-3 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-medium self-end"
          >
            Update Frontend Prop ($+{5000})
          </button>

          <button
            onClick={handleResetCounters}
            className="px-3 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-400 text-xs font-medium self-end"
          >
            Reset Heatmap
          </button>
        </div>
      </div>

      {/* Interactive Tree Nodes */}
      <div className="p-6 rounded-2xl bg-slate-950 border border-slate-800 flex flex-col items-center gap-6">
        {/* CEO Node */}
        <motion.div
          animate={{ scale: [1, 1.02, 1] }}
          className="p-3.5 rounded-xl bg-slate-900 border border-cyan-500/50 text-center w-72 shadow-lg shadow-cyan-950/30"
        >
          <div className="flex justify-between items-center mb-1">
            <span className="text-xs font-bold text-cyan-400">🏢 &lt;ChiefExecutiveOfficer /&gt;</span>
            <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-cyan-950 text-cyan-300 border border-cyan-800">
              Renders: {renderCountCeo}
            </span>
          </div>
          <div className="text-[11px] font-mono text-slate-300 truncate">Note: "{ceoNote}"</div>
        </motion.div>

        {/* Tree Branch line */}
        <div className="w-0.5 h-6 bg-slate-800" />

        {/* VP Level */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 w-full max-w-2xl">
          {/* Engineering VP */}
          <div className={`p-3.5 rounded-xl border text-center transition-all ${
            renderCountEngVp > 1 && !useMemoization ? 'bg-rose-950/30 border-rose-500/60 shadow-lg shadow-rose-950/30' : 'bg-slate-900/60 border-slate-800'
          }`}>
            <div className="flex justify-between items-center mb-1">
              <span className="text-xs font-bold text-slate-200">&lt;VP_Engineering /&gt;</span>
              <span className={`text-[10px] font-mono px-1.5 py-0.5 rounded ${
                renderCountEngVp > 1 && !useMemoization ? 'bg-rose-900 text-rose-300' : 'bg-slate-800 text-emerald-400'
              }`}>
                Renders: {renderCountEngVp}
              </span>
            </div>
            <div className="text-[11px] font-mono text-slate-400">
              {useMemoization ? '✅ Skipped (Props unchanged)' : '🔥 Wasted Parent Re-render!'}
            </div>

            {/* Sub-level Developers */}
            <div className="mt-4 pt-3 border-t border-slate-800/80 grid grid-cols-2 gap-2 text-left">
              <div className="p-2 rounded bg-slate-950 border border-slate-800">
                <div className="text-[10px] font-semibold text-indigo-400">&lt;FrontendLead /&gt;</div>
                <div className="text-[10px] font-mono text-slate-400">Budget: ${frontendBudget}</div>
                <div className="text-[9px] font-mono text-cyan-400 mt-1">Renders: {renderCountFrontend}</div>
              </div>

              <div className="p-2 rounded bg-slate-950 border border-slate-800">
                <div className="text-[10px] font-semibold text-slate-400">&lt;BackendLead /&gt;</div>
                <div className="text-[10px] font-mono text-slate-500">Unchanged</div>
                <div className="text-[9px] font-mono text-cyan-400 mt-1">Renders: {renderCountBackend}</div>
              </div>
            </div>
          </div>

          {/* Sales VP */}
          <div className={`p-3.5 rounded-xl border text-center transition-all ${
            renderCountSalesVp > 1 && !useMemoization ? 'bg-rose-950/30 border-rose-500/60 shadow-lg shadow-rose-950/30' : 'bg-slate-900/60 border-slate-800'
          }`}>
            <div className="flex justify-between items-center mb-1">
              <span className="text-xs font-bold text-slate-200">&lt;VP_Sales /&gt;</span>
              <span className={`text-[10px] font-mono px-1.5 py-0.5 rounded ${
                renderCountSalesVp > 1 && !useMemoization ? 'bg-rose-900 text-rose-300' : 'bg-slate-800 text-emerald-400'
              }`}>
                Renders: {renderCountSalesVp}
              </span>
            </div>
            <div className="text-[11px] font-mono text-slate-400">
              {useMemoization ? '✅ Skipped (Zero renders)' : '🔥 Wasted Cascade Render!'}
            </div>

            <div className="mt-4 p-4 rounded-lg bg-slate-950 border border-slate-800 text-[11px] text-slate-500 font-mono">
              Unrelated branch stays completely dormant when protected by React.memo.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
