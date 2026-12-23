import React from 'react';
import { Play, Pause, RotateCcw, MousePointer } from 'lucide-react';
import { STACK_CLUSTERS, StackId } from '../../data/skillGalaxyData';

interface TelemetryBarProps {
  autoRotate: boolean;
  selectedStack: StackId | null;
  onToggleAutoRotate: () => void;
  onResetCamera: () => void;
  onSelectStack: (stackId: StackId | null) => void;
}

export const TelemetryBar: React.FC<TelemetryBarProps> = ({
  autoRotate,
  selectedStack,
  onToggleAutoRotate,
  onResetCamera,
  onSelectStack,
}) => {
  return (
    <div className="absolute bottom-3 left-0 right-0 z-20 px-3 md:px-6 pointer-events-none">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between lg:justify-center gap-2.5">
        {/* Left: Clickable Quick Stack Legend Pills (Mobile/Tablet; Desktop uses side-by-side Constellation Legend) */}
        <div className="pointer-events-auto flex lg:hidden items-center gap-1.5 p-1 rounded-2xl bg-slate-950/85 border border-white/10 backdrop-blur-xl shadow-2xl overflow-x-auto max-w-full">
          <button
            onClick={() => onSelectStack(null)}
            className={`px-2.5 py-1 rounded-xl text-[11px] font-mono font-semibold transition-all cursor-pointer whitespace-nowrap ${
              selectedStack === null
                ? 'bg-cyan-500 text-white shadow-sm'
                : 'text-slate-400 hover:text-white hover:bg-slate-800/60'
            }`}
          >
            All Stacks
          </button>

          {Object.values(STACK_CLUSTERS).map((cluster) => {
            const isSelected = selectedStack === cluster.id;
            return (
              <button
                key={cluster.id}
                onClick={() => onSelectStack(isSelected ? null : cluster.id)}
                className={`flex items-center gap-1.5 px-2.5 py-1 rounded-xl text-[11px] font-mono font-semibold transition-all cursor-pointer whitespace-nowrap ${
                  isSelected
                    ? 'bg-slate-800 text-white border border-white/20 shadow-md'
                    : 'text-slate-400 hover:text-white hover:bg-slate-800/40'
                }`}
                title={`Focus on ${cluster.name}`}
              >
                <span
                  className="w-2 h-2 rounded-full shrink-0"
                  style={{
                    backgroundColor: cluster.color,
                    boxShadow: isSelected ? `0 0 6px ${cluster.color}` : 'none',
                  }}
                />
                <span>{cluster.name.replace(' Stack', '')}</span>
                {cluster.status === 'LIVE' && (
                  <span className="text-[9px] text-emerald-400 font-bold">●</span>
                )}
              </button>
            );
          })}
        </div>

        {/* Right: Quick Camera & Orbit Controls */}
        <div className="pointer-events-auto flex items-center gap-2 p-1 rounded-2xl bg-slate-950/85 border border-white/10 backdrop-blur-xl shadow-2xl">
          {/* Interaction hint */}
          <div className="hidden lg:flex items-center gap-2 px-2.5 text-[11px] font-mono text-slate-400 border-r border-white/10 mr-1">
            <MousePointer className="w-3 h-3 text-cyan-400" />
            <span>Drag Orbit • Scroll Zoom • Click Planet</span>
          </div>

          {/* Auto Rotate Toggle */}
          <button
            onClick={onToggleAutoRotate}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
              autoRotate
                ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 shadow-sm'
                : 'text-slate-400 hover:text-white hover:bg-slate-800'
            }`}
            title={autoRotate ? 'Pause Auto-Orbit' : 'Start Auto-Orbit'}
          >
            {autoRotate ? (
              <>
                <Pause className="w-3 h-3 text-cyan-400" />
                <span>Orbiting</span>
              </>
            ) : (
              <>
                <Play className="w-3 h-3" />
                <span>Auto-Orbit</span>
              </>
            )}
          </button>

          {/* Reset Camera View */}
          <button
            onClick={onResetCamera}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold text-slate-400 hover:text-white hover:bg-slate-800 transition-all cursor-pointer"
            title="Reset Camera to Galaxy Overview"
          >
            <RotateCcw className="w-3 h-3 text-slate-400" />
            <span className="hidden sm:inline">Reset View</span>
          </button>
        </div>

        {/* Policy & Info Links */}
        <nav
          aria-label="Site policies and contact"
          className="pointer-events-auto flex items-center gap-2.5 px-3 py-1.5 rounded-2xl bg-slate-950/85 border border-white/10 backdrop-blur-xl shadow-2xl text-[11px] text-slate-400"
        >
          <a href="/about/" className="hover:text-emerald-400 transition-colors">
            About
          </a>
          <span className="text-slate-700" aria-hidden="true">·</span>
          <a href="/privacy-policy/" className="hover:text-emerald-400 transition-colors">
            Privacy Policy
          </a>
          <span className="text-slate-700" aria-hidden="true">·</span>
          <a href="/terms/" className="hover:text-emerald-400 transition-colors">
            Terms
          </a>
          <span className="text-slate-700" aria-hidden="true">·</span>
          <a href="/contact/" className="hover:text-emerald-400 transition-colors">
            Contact
          </a>
        </nav>
      </div>
    </div>
  );
};
