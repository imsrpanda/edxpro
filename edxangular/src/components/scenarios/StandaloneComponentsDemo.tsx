import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Shield, CheckCircle2, AlertTriangle, Layers, Zap, Package, RefreshCw } from 'lucide-react';
import { sounds } from '../../utils/sound';

export const StandaloneComponentsDemo: React.FC = () => {
  const [mode, setMode] = useState<'standalone' | 'ngmodule'>('standalone');
  const [componentCount, setComponentCount] = useState<number>(3);
  const [isExportMissing, setIsExportMissing] = useState<boolean>(false);

  const toggleMode = (m: 'standalone' | 'ngmodule') => {
    sounds.playSwitch();
    setMode(m);
    setIsExportMissing(false);
  };

  const simulateMissingExport = () => {
    sounds.playError();
    setIsExportMissing(true);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 p-4 rounded-xl bg-slate-900/60 border border-slate-800">
        <div>
          <h3 className="text-lg font-bold text-slate-100 flex items-center gap-2">
            <Shield className="w-5 h-5 text-rose-500" /> Standalone vs NgModule Architecture Simulator
          </h3>
          <p className="text-xs text-slate-400">
            Compare modern autonomous components vs legacy module declaration bureaucracy.
          </p>
        </div>
        <div className="flex rounded-lg bg-slate-950 p-1 border border-slate-800">
          <button
            onClick={() => toggleMode('standalone')}
            className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-all ${
              mode === 'standalone' ? 'bg-rose-500 text-white shadow-lg shadow-rose-500/30' : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            ⚡ Modern Standalone
          </button>
          <button
            onClick={() => toggleMode('ngmodule')}
            className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-all ${
              mode === 'ngmodule' ? 'bg-amber-600 text-white shadow-lg shadow-amber-600/30' : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            📜 Legacy NgModule
          </button>
        </div>
      </div>

      {/* Main Interactive Comparison Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Left Side: Visual Architecture */}
        <div className="p-5 rounded-2xl bg-slate-900/50 border border-slate-800 space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono uppercase tracking-wider text-slate-400">
              Compilation Context
            </span>
            <span className={`px-2.5 py-0.5 rounded-full text-[11px] font-mono font-bold ${
              mode === 'standalone' ? 'bg-emerald-950 text-emerald-400 border border-emerald-500/30' : 'bg-amber-950 text-amber-400 border border-amber-500/30'
            }`}>
              {mode === 'standalone' ? 'Tree-Shakable • Direct' : 'Monolithic • Indirection'}
            </span>
          </div>

          {mode === 'standalone' ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="space-y-3"
            >
              <div className="p-4 rounded-xl bg-slate-950 border border-rose-500/30 space-y-2">
                <div className="flex items-center justify-between">
                  <div className="font-bold text-rose-400 text-sm flex items-center gap-2">
                    <Package className="w-4 h-4" /> UserProfileComponent
                  </div>
                  <span className="text-[10px] font-mono bg-rose-950 px-2 py-0.5 rounded text-rose-300">
                    standalone: true
                  </span>
                </div>
                <p className="text-xs text-slate-400">
                  Carries its own dependencies directly in <code className="text-rose-300">imports: [Avatar, Badge]</code>. No central registry required!
                </p>
                <div className="flex gap-2 pt-2">
                  <span className="text-xs px-2.5 py-1 rounded bg-slate-900 border border-slate-700 text-slate-300">
                    imports: AvatarComponent
                  </span>
                  <span className="text-xs px-2.5 py-1 rounded bg-slate-900 border border-slate-700 text-slate-300">
                    imports: CommonModule
                  </span>
                </div>
              </div>

              <div className="p-3 rounded-xl bg-emerald-950/20 border border-emerald-500/20 text-xs text-emerald-300 flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Zero circular module dependencies. Bundlers can tree-shake unused code down to the byte.</span>
              </div>
            </motion.div>
          ) : (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="space-y-3"
            >
              <div className="p-4 rounded-xl bg-slate-950 border border-amber-500/30 space-y-3">
                <div className="flex items-center justify-between">
                  <div className="font-bold text-amber-400 text-sm flex items-center gap-2">
                    <Layers className="w-4 h-4" /> SharedModule (Registry)
                  </div>
                  <span className="text-[10px] font-mono bg-amber-950 px-2 py-0.5 rounded text-amber-300">
                    @NgModule
                  </span>
                </div>
                
                <div className="text-xs space-y-1.5 font-mono text-slate-300 bg-slate-900 p-2.5 rounded-lg border border-slate-800">
                  <div>declarations: [UserProfileComponent, AvatarComponent]</div>
                  <div>imports: [CommonModule, FormsModule]</div>
                  <div className={isExportMissing ? 'text-rose-400 line-through' : 'text-emerald-400'}>
                    exports: [UserProfileComponent, AvatarComponent]
                  </div>
                </div>

                {isExportMissing && (
                  <div className="p-2.5 rounded-lg bg-rose-950/50 border border-rose-500/50 text-rose-300 text-xs flex items-center gap-2">
                    <AlertTriangle className="w-4 h-4 text-rose-400 shrink-0" />
                    <span>Error: 'app-avatar' is not a known element. Did you forget to add it to exports?</span>
                  </div>
                )}
              </div>

              <button
                onClick={simulateMissingExport}
                className="w-full py-2 px-3 rounded-lg bg-amber-950 hover:bg-amber-900/60 border border-amber-500/40 text-amber-300 text-xs font-semibold transition-all flex items-center justify-center gap-1.5"
              >
                Simulate "Forgot to export from NgModule" Bug
              </button>
            </motion.div>
          )}
        </div>

        {/* Right Side: Metrics & Bundle Size Comparison */}
        <div className="p-5 rounded-2xl bg-slate-900/50 border border-slate-800 space-y-4">
          <span className="text-xs font-mono uppercase tracking-wider text-slate-400">
            Developer Experience & Performance Telemetry
          </span>

          <div className="space-y-3">
            <div>
              <div className="flex justify-between text-xs mb-1">
                <span className="text-slate-300">Boilerplate Lines per Component</span>
                <span className="font-mono text-rose-400">{mode === 'standalone' ? '3 lines' : '28 lines'}</span>
              </div>
              <div className="w-full bg-slate-950 h-2 rounded-full overflow-hidden">
                <motion.div
                  className={`h-full ${mode === 'standalone' ? 'bg-emerald-500' : 'bg-rose-500'}`}
                  animate={{ width: mode === 'standalone' ? '15%' : '90%' }}
                  transition={{ duration: 0.5 }}
                />
              </div>
            </div>

            <div>
              <div className="flex justify-between text-xs mb-1">
                <span className="text-slate-300">Tree-Shaking Dead Code Elimination</span>
                <span className="font-mono text-emerald-400">{mode === 'standalone' ? '98% Aggressive' : '62% Monolithic'}</span>
              </div>
              <div className="w-full bg-slate-950 h-2 rounded-full overflow-hidden">
                <motion.div
                  className="h-full bg-cyan-500"
                  animate={{ width: mode === 'standalone' ? '98%' : '62%' }}
                  transition={{ duration: 0.5 }}
                />
              </div>
            </div>

            <div>
              <div className="flex justify-between text-xs mb-1">
                <span className="text-slate-300">Lazy Loading Complexity</span>
                <span className="font-mono text-purple-400">
                  {mode === 'standalone' ? '1-line loadComponent()' : 'loadChildren() + Module file'}
                </span>
              </div>
            </div>
          </div>

          <div className="pt-2 border-t border-slate-800/80">
            <div className="text-xs font-mono bg-slate-950 p-3 rounded-xl border border-slate-800 text-slate-300">
              <span className="text-slate-500">// Modern Lazy Load:</span><br />
              <code className="text-rose-400">
                {`{ path: 'profile', loadComponent: () => import('./profile.component') }`}
              </code>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
