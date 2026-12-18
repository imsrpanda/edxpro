import React, { useState } from 'react';
import {
  STACK_CLUSTERS,
  SUBDOMAIN_NODES,
  StackId,
  SubdomainNode,
  StackCluster,
} from '../../data/skillGalaxyData';
import {
  Compass,
  ChevronDown,
  ChevronUp,
  Layers,
  Sparkles,
  ExternalLink,
  RotateCcw,
  CheckCircle,
} from 'lucide-react';

interface ConstellationLegendProps {
  selectedStack: StackId | null;
  selectedNode: SubdomainNode | null;
  onSelectStack: (stackId: StackId | null) => void;
  onSelectNode: (node: SubdomainNode) => void;
  onResetCamera: () => void;
}

export const ConstellationLegend: React.FC<ConstellationLegendProps> = ({
  selectedStack,
  selectedNode,
  onSelectStack,
  onSelectNode,
  onResetCamera,
}) => {
  const [isCollapsed, setIsCollapsed] = useState(false);

  return (
    <aside
      aria-label="Constellation Legend"
      className="fixed bottom-16 left-3 md:left-6 lg:top-20 lg:bottom-3 lg:right-4 xl:right-6 lg:left-auto z-30 max-w-[340px] lg:max-w-none lg:w-[376px] xl:w-[404px] pointer-events-auto select-none transition-all duration-300"
    >
      <div className="rounded-2xl bg-slate-950/90 border border-white/10 backdrop-blur-2xl shadow-2xl overflow-hidden lg:h-full lg:flex lg:flex-col">
        {/* Legend Header */}
        <div className="flex items-center justify-between px-3.5 py-2.5 lg:px-4 lg:py-3 bg-slate-900/80 border-b border-white/10 shrink-0">
          <div
            onClick={() => setIsCollapsed((prev) => !prev)}
            className="flex items-center gap-2 cursor-pointer lg:cursor-default group"
          >
            <Compass className="w-4 h-4 text-cyan-400 group-hover:rotate-45 lg:group-hover:rotate-0 transition-transform duration-300" />
            <span className="text-xs lg:text-sm font-bold text-white tracking-wide">
              Constellation Legend
            </span>
          </div>

          <div className="flex items-center gap-1.5">
            {selectedStack && (
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onSelectStack(null);
                  onResetCamera();
                }}
                className="flex items-center gap-1 px-2 py-0.5 lg:px-2.5 lg:py-1 rounded-lg text-[10px] lg:text-[11px] font-mono font-semibold bg-slate-800 text-cyan-300 hover:bg-slate-700 transition-colors cursor-pointer"
                title="Reset to Full Galaxy View"
              >
                <RotateCcw className="w-2.5 h-2.5 lg:w-3 lg:h-3" />
                <span>Show All</span>
              </button>
            )}

            <button
              onClick={() => setIsCollapsed((prev) => !prev)}
              className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer lg:hidden"
              title={isCollapsed ? 'Expand Legend' : 'Collapse Legend'}
            >
              {isCollapsed ? (
                <ChevronUp className="w-4 h-4" />
              ) : (
                <ChevronDown className="w-4 h-4" />
              )}
            </button>
          </div>
        </div>

        {/* Legend Body (Collapsible on Mobile, Always Visible & Scrollable on Desktop) */}
        <div
          className={`${
            isCollapsed ? 'hidden lg:flex' : 'flex'
          } flex-col lg:flex-1 lg:min-h-0`}
        >
          <div className="p-2.5 lg:p-3.5 space-y-1.5 lg:space-y-2.5 max-h-[50vh] lg:max-h-none lg:flex-1 overflow-y-auto custom-scrollbar">
            <p className="text-[10px] lg:text-xs text-slate-400 px-1 mb-1">
              Click any stack or planet to fly camera & inspect:
            </p>

            {Object.values(STACK_CLUSTERS).map((cluster) => {
              const isSelected = selectedStack === cluster.id;
              const stackNodes = SUBDOMAIN_NODES.filter(
                (n) => n.stackId === cluster.id
              );
              const isLive = cluster.status === 'LIVE';

              return (
                <div
                  key={cluster.id}
                  className={`rounded-xl border transition-all duration-200 overflow-hidden ${
                    isSelected
                      ? 'bg-slate-900/90 border-cyan-400 shadow-[0_0_15px_rgba(6,182,212,0.3)]'
                      : 'bg-slate-900/40 border-white/5 hover:border-white/20 hover:bg-slate-900/70'
                  }`}
                >
                  {/* Stack Row Button */}
                  <button
                    onClick={() => {
                      onSelectStack(isSelected ? null : cluster.id);
                    }}
                    className="w-full flex items-center justify-between p-2 lg:p-2.5 text-left cursor-pointer group"
                  >
                    <div className="flex items-center gap-2 lg:gap-2.5 min-w-0">
                      <span
                        className="w-3 h-3 rounded-full shrink-0 shadow-sm transition-transform group-hover:scale-125"
                        style={{
                          backgroundColor: cluster.color,
                          boxShadow: `0 0 8px ${cluster.color}`,
                        }}
                      />
                      <div className="min-w-0">
                        <span className="text-xs lg:text-[13px] font-bold text-white group-hover:text-cyan-300 transition-colors block truncate">
                          {cluster.name}
                        </span>
                        <span className="text-[10px] lg:text-[11px] text-slate-400 block truncate">
                          {stackNodes.length} Planets
                          <span className="hidden lg:inline text-slate-500">
                            {' '}
                            • {cluster.tagline}
                          </span>
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center gap-1.5 shrink-0 ml-2">
                      <span
                        className={`text-[9px] lg:text-[10px] font-mono px-1.5 py-0.5 rounded font-bold uppercase ${
                          isLive
                            ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                            : 'bg-slate-800 text-slate-400'
                        }`}
                      >
                        {isLive
                          ? `${stackNodes.filter((n) => n.status === 'LIVE').length} LIVE`
                          : 'ROADMAP'}
                      </span>
                    </div>
                  </button>

                  {/* Subdomain Planet Quick-Jump Chips (Mobile: active/live stacks; Desktop: all stacks visible) */}
                  <div
                    className={`p-2 lg:p-2.5 pt-1.5 flex-wrap gap-1 lg:gap-1.5 border-t border-white/5 bg-slate-950/40 ${
                      isSelected || isLive ? 'flex' : 'hidden lg:flex'
                    }`}
                  >
                    {stackNodes.map((node) => {
                      const isNodeSelected = selectedNode?.id === node.id;
                      return (
                        <button
                          key={node.id}
                          onPointerDown={(e) => {
                            e.stopPropagation();
                            onSelectNode(node);
                          }}
                          onClick={(e) => {
                            e.stopPropagation();
                            onSelectNode(node);
                          }}
                          className={`px-2 py-0.5 lg:px-2.5 lg:py-1 rounded-md text-[10px] lg:text-[11px] font-mono font-semibold transition-all cursor-pointer flex items-center gap-1 ${
                            isNodeSelected
                              ? 'bg-cyan-500 text-white shadow-sm'
                              : 'bg-slate-800/80 hover:bg-slate-700 text-slate-300 hover:text-white border border-white/5 hover:border-cyan-400/50'
                          }`}
                          title={`Inspect ${node.title}`}
                        >
                          <span
                            className="w-1.5 h-1.5 rounded-full"
                            style={{ backgroundColor: cluster.color }}
                          />
                          <span>{node.shortName}</span>
                          {node.status === 'LIVE' && (
                            <span className="text-[8px] text-cyan-300">•</span>
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Bottom Visual Symbols Guide */}
          <div className="px-3.5 py-2.5 border-t border-white/10 bg-slate-900/50 flex items-center justify-between text-[10px] lg:text-[11px] font-mono text-slate-400 shrink-0">
            <span className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-cyan-400 shadow-[0_0_5px_#22d3ee]"></span>
              Live Planet
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-slate-500"></span>
              Roadmap
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-3 h-0.5 bg-cyan-400"></span>
              Prereq Flow
            </span>
          </div>
        </div>
      </div>
    </aside>
  );
};
