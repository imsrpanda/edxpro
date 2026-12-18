import React, { useState } from 'react';
import {
  STACK_CLUSTERS,
  SUBDOMAIN_NODES,
  PREREQUISITE_LINKS,
  StackId,
  SubdomainNode,
  getSubdomainById,
} from '../../data/skillGalaxyData';
import {
  ExternalLink,
  BookOpen,
  Clock,
  Award,
  ChevronRight,
  Sparkles,
  ArrowRight,
  Layers,
  CheckCircle2,
  FileText,
} from 'lucide-react';

interface D3RoadmapViewProps {
  selectedNode: SubdomainNode | null;
  selectedStack: StackId | null;
  searchQuery: string;
  onSelectNode: (node: SubdomainNode) => void;
  onSelectStack: (stackId: StackId | null) => void;
}

export const D3RoadmapView: React.FC<D3RoadmapViewProps> = ({
  selectedNode,
  selectedStack,
  searchQuery,
  onSelectNode,
  onSelectStack,
}) => {
  const [activeTab, setActiveTab] = useState<StackId | 'all'>(selectedStack || 'all');

  const filteredStacks = Object.values(STACK_CLUSTERS).filter((cluster) => {
    if (activeTab !== 'all') return cluster.id === activeTab;
    return true;
  });

  return (
    <div className="w-full h-full overflow-y-auto px-4 md:px-8 py-6 max-w-7xl mx-auto custom-scrollbar">
      {/* Roadmap Header */}
      <div className="mb-8 text-center md:text-left flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-white/10 pb-6">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/60 border border-cyan-500/30 text-cyan-300 text-xs font-mono mb-2">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Curriculum Flowchart & Learning Sequences</span>
          </div>
          <h2 className="text-2xl md:text-3xl font-extrabold text-white tracking-tight">
            Engineering Skill Tree & Path Matrix
          </h2>
          <p className="text-slate-400 text-sm mt-1 max-w-2xl">
            Prerequisite-engineered learning tracks from foundation mechanics to advanced production mastery.
            Click any node to explore detailed module syllabi.
          </p>
        </div>

        {/* Controls Container: Resume Link + Stack Quick Filter Pills */}
        <div className="flex flex-wrap items-center gap-2 self-center md:self-auto">
          <a
            href="https://resume.edxpro.in"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 border border-emerald-400/40 text-white font-bold text-xs shadow-md transition-all cursor-pointer group"
            title="Create ATS-Optimized Developer Resume at resume.edxpro.in"
          >
            <FileText className="w-3.5 h-3.5 text-emerald-200 group-hover:scale-110 transition-transform" />
            <span>Create Resume</span>
            <ExternalLink className="w-3 h-3 text-emerald-200/80 group-hover:translate-x-0.5 transition-transform" />
          </a>

          {/* Stack Quick Filter Pills */}
          <div className="flex flex-wrap items-center gap-1.5 p-1 rounded-xl bg-slate-900/80 border border-white/10 backdrop-blur-md">
          <button
            onClick={() => {
              setActiveTab('all');
              onSelectStack(null);
            }}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
              activeTab === 'all'
                ? 'bg-cyan-500 text-white shadow-md'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            All Tracks (5)
          </button>
          {Object.values(STACK_CLUSTERS).map((cluster) => (
            <button
              key={cluster.id}
              onClick={() => {
                setActiveTab(cluster.id);
                onSelectStack(cluster.id);
              }}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all flex items-center gap-1.5 ${
                activeTab === cluster.id
                  ? 'bg-slate-800 text-white border border-white/20 shadow-md'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <span
                className="w-2 h-2 rounded-full"
                style={{ backgroundColor: cluster.color }}
              />
              {cluster.name.replace(' Stack', '')}
            </button>
          ))}
          </div>
        </div>
      </div>

      {/* Render Each Stack Track Section */}
      <div className="space-y-12">
        {filteredStacks.map((cluster) => {
          const nodes = SUBDOMAIN_NODES.filter((n) => n.stackId === cluster.id);
          const isStackLive = cluster.status === 'LIVE';

          return (
            <div
              key={cluster.id}
              className="relative p-5 md:p-7 rounded-2xl border border-white/10 bg-slate-950/60 backdrop-blur-xl shadow-xl overflow-hidden"
              style={{
                boxShadow: `0 10px 30px -10px ${cluster.glowColor}`,
              }}
            >
              {/* Top Accent Strip */}
              <div
                className="absolute top-0 left-0 right-0 h-1"
                style={{ backgroundColor: cluster.color }}
              />

              {/* Stack Header */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
                <div className="flex items-center gap-3">
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center border border-white/10 shadow-inner"
                    style={{ backgroundColor: `${cluster.color}15` }}
                  >
                    <Layers className="w-5 h-5" style={{ color: cluster.color }} />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="text-lg md:text-xl font-bold text-white tracking-wide">
                        {cluster.name}
                      </h3>
                      <span
                        className={`text-[10px] font-mono px-2 py-0.5 rounded-full font-bold uppercase ${
                          isStackLive
                            ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                            : 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
                        }`}
                      >
                        {isStackLive ? `${nodes.length} Subdomains Live` : 'Coming Soon'}
                      </span>
                    </div>
                    <p className="text-xs text-slate-400 mt-0.5">
                      {cluster.tagline}
                    </p>
                  </div>
                </div>

                <div className="text-xs text-slate-400 font-mono flex items-center gap-2">
                  <span>{nodes.length} Specialized Subdomains</span>
                  <span>•</span>
                  <span>
                    {nodes.reduce((acc, curr) => acc + curr.lessonsCount, 0)} Total Lessons
                  </span>
                </div>
              </div>

              {/* Node Cards Horizontal Sequence / Flow */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 relative">
                {nodes.map((node, index) => {
                  const isNodeSelected = selectedNode?.id === node.id;
                  const prereqs = node.prerequisites
                    .map((pid) => getSubdomainById(pid))
                    .filter(Boolean);

                  return (
                    <div
                      key={node.id}
                      onClick={() => onSelectNode(node)}
                      className={`group relative p-5 rounded-xl border transition-all duration-200 cursor-pointer flex flex-col justify-between ${
                        isNodeSelected
                          ? 'bg-slate-900/90 border-cyan-400 shadow-[0_0_20px_rgba(6,182,212,0.4)] scale-[1.01]'
                          : 'bg-slate-900/40 border-white/5 hover:border-white/20 hover:bg-slate-900/70 hover:shadow-lg'
                      }`}
                    >
                      {/* Top Badges */}
                      <div>
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-[10px] font-mono text-cyan-400 font-semibold px-2 py-0.5 rounded bg-cyan-950/60 border border-cyan-800/40">
                            {node.domain}
                          </span>
                          <span
                            className={`text-[9px] font-mono uppercase px-2 py-0.5 rounded font-bold ${
                              node.status === 'LIVE'
                                ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                                : 'bg-slate-800 text-slate-400'
                            }`}
                          >
                            {node.status === 'LIVE' ? 'LIVE' : 'ROADMAP'}
                          </span>
                        </div>

                        {/* Title & Summary */}
                        <h4 className="text-base font-bold text-white group-hover:text-cyan-300 transition-colors leading-snug">
                          {node.title}
                        </h4>
                        <p className="text-xs text-slate-300 mt-2 line-clamp-2 leading-relaxed">
                          {node.summary}
                        </p>

                        {/* Tags */}
                        <div className="flex flex-wrap gap-1 mt-3">
                          {node.tags.slice(0, 4).map((tag) => (
                            <span
                              key={tag}
                              className="text-[10px] px-2 py-0.5 rounded-md bg-slate-800/60 text-slate-400 border border-white/5"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* Bottom Footer Info */}
                      <div className="mt-4 pt-3 border-t border-white/5">
                        {/* Prerequisites indicator if any */}
                        {prereqs.length > 0 && (
                          <div className="flex items-center gap-1.5 mb-2.5 text-[11px] text-slate-400">
                            <span className="text-slate-500">Prereq:</span>
                            <div className="flex items-center gap-1">
                              {prereqs.map((p) => (
                                <span
                                  key={p!.id}
                                  className="text-[10px] px-1.5 py-0.5 rounded bg-slate-800 text-cyan-300 font-mono"
                                >
                                  {p!.shortName}
                                </span>
                              ))}
                            </div>
                          </div>
                        )}

                        <div className="flex items-center justify-between text-xs text-slate-400">
                          <div className="flex items-center gap-3">
                            <span className="flex items-center gap-1 font-mono text-[11px]">
                              <BookOpen className="w-3 h-3 text-cyan-400" />
                              {node.lessonsCount}L
                            </span>
                            <span className="flex items-center gap-1 font-mono text-[11px]">
                              <Clock className="w-3 h-3 text-amber-400" />
                              {node.estimatedHours}
                            </span>
                            <span className="flex items-center gap-1 font-mono text-[11px]">
                              <Award className="w-3 h-3 text-purple-400" />
                              {node.difficulty}
                            </span>
                          </div>

                          <div className="flex items-center gap-1 text-cyan-400 group-hover:translate-x-0.5 transition-transform font-medium text-xs">
                            <span>Inspect</span>
                            <ChevronRight className="w-3.5 h-3.5" />
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
