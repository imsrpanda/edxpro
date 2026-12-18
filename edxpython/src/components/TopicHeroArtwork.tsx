import React from 'react';
import { VisualStory } from '../types';
import { Sparkles, Cpu, Layers, Zap, Activity } from 'lucide-react';

interface TopicHeroArtworkProps {
  topicId: string;
  story: VisualStory;
  className?: string;
}

export const TopicHeroArtwork: React.FC<TopicHeroArtworkProps> = ({ topicId, story, className = '' }) => {
  return (
    <div className={`relative w-full aspect-video rounded-2xl bg-gradient-to-br from-slate-950 via-[#0a122c] to-[#121c0e] border-2 border-yellow-500/30 shadow-2xl p-5 flex flex-col justify-between overflow-hidden group ${className}`}>
      {/* Grid Pattern */}
      <div
        className="absolute inset-0 opacity-15 pointer-events-none"
        style={{
          backgroundImage: 'radial-gradient(rgba(250, 204, 21, 0.4) 1px, transparent 1px)',
          backgroundSize: '16px 16px'
        }}
      />

      {/* Top Header */}
      <div className="relative z-10 flex items-center justify-between">
        <span className="text-xs font-mono font-bold uppercase text-yellow-400 flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-slate-900/80 border border-yellow-500/30">
          <Sparkles className="w-3.5 h-3.5 text-yellow-400" />
          CPython 3.12-3.13 Runtime Schematic
        </span>
        <span className="text-[11px] font-mono text-sky-400 bg-sky-950/60 border border-sky-500/30 px-2 py-0.5 rounded-full">
          Python Core
        </span>
      </div>

      {/* Schematic Diagram */}
      <div className="relative z-10 flex-1 flex items-center justify-center py-4">
        <div className="flex items-center gap-4 sm:gap-8 max-w-full overflow-x-auto p-2">
          {/* Node 1 */}
          <div className="flex flex-col items-center gap-1.5 text-center min-w-[90px]">
            <div className="w-12 h-12 rounded-xl bg-yellow-500/20 border border-yellow-400 flex items-center justify-center text-yellow-300 shadow-[0_0_15px_rgba(250,204,21,0.3)]">
              <Cpu className="w-6 h-6" />
            </div>
            <span className="text-[11px] font-mono font-bold text-white">Source (.py)</span>
            <span className="text-[9px] text-slate-400 font-mono">AST &amp; Grammar</span>
          </div>

          <div className="text-yellow-400 text-sm font-bold font-mono">➔</div>

          {/* Node 2 */}
          <div className="flex flex-col items-center gap-1.5 text-center min-w-[90px]">
            <div className="w-12 h-12 rounded-xl bg-sky-500/20 border border-sky-400 flex items-center justify-center text-sky-300 shadow-[0_0_15px_rgba(56,189,248,0.3)]">
              <Layers className="w-6 h-6" />
            </div>
            <span className="text-[11px] font-mono font-bold text-white">Bytecode</span>
            <span className="text-[9px] text-slate-400 font-mono">PyCodeObject</span>
          </div>

          <div className="text-sky-400 text-sm font-bold font-mono">➔</div>

          {/* Node 3 */}
          <div className="flex flex-col items-center gap-1.5 text-center min-w-[90px]">
            <div className="w-12 h-12 rounded-xl bg-emerald-500/20 border border-emerald-400 flex items-center justify-center text-emerald-300 shadow-[0_0_15px_rgba(16,185,129,0.3)]">
              <Zap className="w-6 h-6" />
            </div>
            <span className="text-[11px] font-mono font-bold text-white">CEval Loop</span>
            <span className="text-[9px] text-slate-400 font-mono">PyObject Heap</span>
          </div>
        </div>
      </div>

      {/* Bottom Telemetry */}
      <div className="relative z-10 flex items-center justify-between pt-2 border-t border-white/10 text-[10px] font-mono text-slate-400">
        <span className="flex items-center gap-1 text-emerald-400">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          Active Execution Architecture
        </span>
        <span>Python 3.12-3.13 LTS</span>
      </div>
    </div>
  );
};
