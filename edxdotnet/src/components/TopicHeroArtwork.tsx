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
    <div className={`relative w-full aspect-video rounded-2xl bg-gradient-to-br from-slate-950 via-[#130924] to-[#0c0d20] border-2 border-purple-500/30 shadow-2xl p-5 flex flex-col justify-between overflow-hidden group ${className}`}>
      {/* Grid Pattern */}
      <div
        className="absolute inset-0 opacity-15 pointer-events-none"
        style={{
          backgroundImage: 'radial-gradient(rgba(168, 85, 247, 0.4) 1px, transparent 1px)',
          backgroundSize: '16px 16px'
        }}
      />

      {/* Top Header */}
      <div className="relative z-10 flex items-center justify-between">
        <span className="text-xs font-mono font-bold uppercase text-purple-400 flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-slate-900/80 border border-purple-500/30">
          <Sparkles className="w-3.5 h-3.5 text-purple-400" />
          .NET 10 CLR & Roslyn Execution Schematic
        </span>
        <span className="text-[11px] font-mono text-indigo-400 bg-indigo-950/60 border border-indigo-500/30 px-2 py-0.5 rounded-full">
          CoreCLR 10.0 (LTS)
        </span>
      </div>

      {/* Schematic Diagram */}
      <div className="relative z-10 flex-1 flex items-center justify-center py-4">
        <div className="flex items-center gap-4 sm:gap-8 max-w-full overflow-x-auto p-2">
          {/* Node 1 */}
          <div className="flex flex-col items-center gap-1.5 text-center min-w-[90px]">
            <div className="w-12 h-12 rounded-xl bg-purple-500/20 border border-purple-400 flex items-center justify-center text-purple-300 shadow-[0_0_15px_rgba(168,85,247,0.3)]">
              <Cpu className="w-6 h-6" />
            </div>
            <span className="text-[11px] font-mono font-bold text-white">Source (.cs)</span>
            <span className="text-[9px] text-slate-400 font-mono">C# 13 / Roslyn</span>
          </div>

          <div className="text-purple-400 text-sm font-bold font-mono">➔</div>

          {/* Node 2 */}
          <div className="flex flex-col items-center gap-1.5 text-center min-w-[90px]">
            <div className="w-12 h-12 rounded-xl bg-indigo-500/20 border border-indigo-400 flex items-center justify-center text-indigo-300 shadow-[0_0_15px_rgba(99,102,241,0.3)]">
              <Layers className="w-6 h-6" />
            </div>
            <span className="text-[11px] font-mono font-bold text-white">IL Bytecode</span>
            <span className="text-[9px] text-slate-400 font-mono">Metadata Tokens</span>
          </div>

          <div className="text-indigo-400 text-sm font-bold font-mono">➔</div>

          {/* Node 3 */}
          <div className="flex flex-col items-center gap-1.5 text-center min-w-[90px]">
            <div className="w-12 h-12 rounded-xl bg-emerald-500/20 border border-emerald-400 flex items-center justify-center text-emerald-300 shadow-[0_0_15px_rgba(16,185,129,0.3)]">
              <Zap className="w-6 h-6" />
            </div>
            <span className="text-[11px] font-mono font-bold text-white">Dynamic PGO</span>
            <span className="text-[9px] text-slate-400 font-mono">Tier 1 Machine Code</span>
          </div>
        </div>
      </div>

      {/* Bottom Telemetry */}
      <div className="relative z-10 flex items-center justify-between text-[10px] font-mono text-slate-400 border-t border-white/10 pt-2">
        <span className="flex items-center gap-1 text-purple-300">
          <Activity className="w-3 h-3 text-purple-400 animate-pulse" />
          Hardware Acceleration: AVX-512 / ARM64 AdvSIMD
        </span>
        <span className="text-slate-500">Tier 0 (QuickJIT) ➔ Tier 1 (Optimized)</span>
      </div>
    </div>
  );
};
