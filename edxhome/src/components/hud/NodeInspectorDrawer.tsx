import React, { useState } from 'react';
import confetti from 'canvas-confetti';
import {
  SubdomainNode,
  STACK_CLUSTERS,
  getSubdomainById,
  getPrerequisitesForNode,
  getDependentsForNode,
} from '../../data/skillGalaxyData';
import {
  X,
  ExternalLink,
  BookOpen,
  Clock,
  Award,
  Bell,
  CheckCircle,
  ArrowRight,
  Sparkles,
  Layers,
  ChevronRight,
  FileText,
} from 'lucide-react';

interface NodeInspectorDrawerProps {
  node: SubdomainNode | null;
  onClose: () => void;
  onSelectNode: (node: SubdomainNode) => void;
}

export const NodeInspectorDrawer: React.FC<NodeInspectorDrawerProps> = ({
  node,
  onClose,
  onSelectNode,
}) => {
  const [notified, setNotified] = useState(false);

  if (!node) return null;

  const cluster = STACK_CLUSTERS[node.stackId];
  const isLive = node.status === 'LIVE';
  const prerequisites = getPrerequisitesForNode(node.id);
  const dependents = getDependentsForNode(node.id);

  const handleNotifyMe = () => {
    setNotified(true);
    confetti({
      particleCount: 50,
      spread: 60,
      origin: { y: 0.8 },
      colors: ['#06b6d4', '#10b981', '#f59e0b', '#8b5cf6'],
    });
  };

  return (
    <>
      {/* Mobile Backdrop */}
      <div
        className="fixed inset-0 z-[60] bg-black/60 backdrop-blur-sm lg:hidden"
        onClick={onClose}
      />

      {/* Drawer Container (Desktop: Right slide-over; Mobile: Bottom sheet) */}
      <aside
        className="fixed z-[100] isolate bottom-0 left-0 right-0 max-h-[85vh] lg:top-0 lg:bottom-0 lg:right-0 lg:left-auto lg:w-[480px] lg:max-h-none flex flex-col bg-[#050816] border-t lg:border-t-0 lg:border-l border-white/10 shadow-[-25px_0_60px_rgba(0,0,0,0.95)] overflow-hidden animate-in slide-in-from-bottom lg:slide-in-from-right duration-300 pointer-events-auto"
      >
        {/* Drawer Header Accent Line */}
        <div
          className="h-1.5 w-full shrink-0"
          style={{ backgroundColor: cluster?.color || '#06b6d4' }}
        />

        {/* Drawer Navigation Bar */}
        <div className="flex items-center justify-between p-4 md:p-5 border-b border-white/10 shrink-0">
          <div className="flex items-center gap-2">
            <span
              className="w-2.5 h-2.5 rounded-full"
              style={{ backgroundColor: cluster?.color }}
            />
            <span className="text-xs font-mono font-semibold uppercase text-slate-300 tracking-wider">
              {cluster?.name}
            </span>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
            title="Close Drawer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Drawer Body (Scrollable) */}
        <div className="flex-1 overflow-y-auto p-5 md:p-6 space-y-6 custom-scrollbar">
          {/* Main Title & Domain Banner */}
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span
                className={`text-[10px] font-mono uppercase px-2 py-0.5 rounded font-bold ${
                  isLive
                    ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                    : 'bg-amber-500/20 text-amber-300 border border-amber-500/40'
                }`}
              >
                {isLive ? '● LIVE TRACK' : '○ ROADMAP UPCOMING'}
              </span>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-800 text-slate-300 border border-white/5">
                {node.difficulty}
              </span>
            </div>

            <h2 className="text-xl md:text-2xl font-black text-white leading-tight">
              {node.title}
            </h2>

            <a
              href={node.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-mono text-cyan-400 hover:text-cyan-300 mt-2 group"
            >
              <span>{node.domain}</span>
              <ExternalLink className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
            </a>
          </div>

          {/* Quick Metrics Cards */}
          <div className="grid grid-cols-3 gap-2.5">
            <div className="p-3 rounded-xl bg-slate-900/60 border border-white/5 flex flex-col">
              <span className="text-[10px] font-mono text-slate-400 flex items-center gap-1">
                <BookOpen className="w-3 h-3 text-cyan-400" /> Lessons
              </span>
              <span className="text-base font-bold text-white mt-1">
                {node.lessonsCount}
              </span>
            </div>

            <div className="p-3 rounded-xl bg-slate-900/60 border border-white/5 flex flex-col">
              <span className="text-[10px] font-mono text-slate-400 flex items-center gap-1">
                <Clock className="w-3 h-3 text-amber-400" /> Study Time
              </span>
              <span className="text-base font-bold text-white mt-1">
                {node.estimatedHours}
              </span>
            </div>

            <div className="p-3 rounded-xl bg-slate-900/60 border border-white/5 flex flex-col">
              <span className="text-[10px] font-mono text-slate-400 flex items-center gap-1">
                <Award className="w-3 h-3 text-purple-400" /> Tier
              </span>
              <span className="text-xs font-bold text-white mt-1.5 truncate">
                {node.difficulty}
              </span>
            </div>
          </div>

          {/* Detailed Course Description */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
              Curriculum Overview
            </h3>
            <p className="text-sm text-slate-300 leading-relaxed">
              {node.description}
            </p>
          </div>

          {/* Tags */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
              Core Skills & Concepts
            </h3>
            <div className="flex flex-wrap gap-1.5">
              {node.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-2.5 py-1 rounded-lg text-xs font-mono bg-slate-900 border border-white/10 text-cyan-300"
                >
                  #{tag}
                </span>
              ))}
            </div>
          </div>

          {/* Top 5 Featured Modules / Syllabus */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">
                Key Modules & Chapters ({node.featuredModules.length})
              </h3>
            </div>
            <div className="space-y-2.5">
              {node.featuredModules.map((module, i) => (
                <div
                  key={module.title}
                  className="p-3 rounded-xl bg-slate-900/50 border border-white/5 hover:border-white/15 transition-all"
                >
                  <div className="flex items-start justify-between gap-2">
                    <span className="text-xs font-bold text-slate-200">
                      {i + 1}. {module.title}
                    </span>
                    <span className="text-[10px] font-mono text-slate-400 shrink-0 px-1.5 py-0.5 rounded bg-slate-800">
                      {module.lessonCount} lessons
                    </span>
                  </div>
                  <p className="text-xs text-slate-400 mt-1 leading-normal">
                    {module.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Prerequisites Section */}
          {prerequisites.length > 0 && (
            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
                Recommended Prerequisites
              </h3>
              <div className="flex flex-wrap gap-2">
                {prerequisites.map((prereq) => (
                  <button
                    key={prereq.id}
                    onClick={() => onSelectNode(prereq)}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-900 border border-cyan-500/30 hover:border-cyan-400 text-xs font-semibold text-slate-200 hover:text-white transition-all cursor-pointer group shadow-sm"
                  >
                    <span className="text-cyan-400 group-hover:translate-x-0.5 transition-transform">
                      {prereq.shortName}
                    </span>
                    <span className="text-[10px] font-mono text-slate-400">
                      ({prereq.lessonsCount}L)
                    </span>
                    <ChevronRight className="w-3.5 h-3.5 text-slate-500 group-hover:text-cyan-400" />
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Unlocks Next / Dependents */}
          {dependents.length > 0 && (
            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
                Unlocks Next In Learning Path
              </h3>
              <div className="flex flex-wrap gap-2">
                {dependents.map((dep) => (
                  <button
                    key={dep.id}
                    onClick={() => onSelectNode(dep)}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-900 border border-white/10 hover:border-purple-400 text-xs font-semibold text-slate-300 hover:text-white transition-all cursor-pointer group shadow-sm"
                  >
                    <span className="text-purple-300 group-hover:translate-x-0.5 transition-transform">
                      {dep.shortName}
                    </span>
                    <span className="text-[10px] font-mono text-slate-400">
                      ({dep.lessonsCount}L)
                    </span>
                    <ChevronRight className="w-3.5 h-3.5 text-slate-500 group-hover:text-purple-400" />
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Career & Resume Integration Banner */}
          <div className="p-4 rounded-xl bg-gradient-to-r from-emerald-950/40 via-slate-900/60 to-slate-900 border border-emerald-500/20 flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <div className="p-2 rounded-lg bg-emerald-500/10 text-emerald-300">
                <FileText className="w-4 h-4" />
              </div>
              <div>
                <span className="text-xs font-bold text-white block">Ready to showcase these skills?</span>
                <span className="text-[11px] text-slate-400 block">Generate an ATS-tailored developer resume.</span>
              </div>
            </div>
            <a
              href="https://resume.edxpro.in"
              target="_blank"
              rel="noopener noreferrer"
              className="px-2.5 py-1.5 rounded-lg bg-emerald-500/20 hover:bg-emerald-500 text-emerald-300 hover:text-slate-950 border border-emerald-500/40 text-xs font-semibold whitespace-nowrap transition-all flex items-center gap-1 cursor-pointer"
            >
              <span>Build CV</span>
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        </div>

        {/* Drawer Bottom CTA Action Bar */}
        <div className="p-4 md:p-5 border-t border-white/10 bg-slate-950/95 shrink-0">
          {isLive ? (
            <a
              href={node.url}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl font-bold text-sm text-white bg-gradient-to-r from-cyan-500 via-blue-600 to-indigo-600 hover:from-cyan-400 hover:to-indigo-500 shadow-[0_0_25px_rgba(6,182,212,0.5)] hover:shadow-[0_0_35px_rgba(6,182,212,0.7)] transition-all cursor-pointer active:scale-[0.99]"
            >
              <span>Launch Learning Portal</span>
              <ExternalLink className="w-4 h-4" />
            </a>
          ) : (
            <button
              onClick={handleNotifyMe}
              className={`w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl font-bold text-sm transition-all cursor-pointer ${
                notified
                  ? 'bg-emerald-600/30 text-emerald-300 border border-emerald-500/50'
                  : 'bg-slate-800 hover:bg-slate-700 text-white border border-white/15 hover:border-amber-400/50 shadow-lg'
              }`}
            >
              {notified ? (
                <>
                  <CheckCircle className="w-4 h-4 text-emerald-400" />
                  <span>Notification Subscribed!</span>
                </>
              ) : (
                <>
                  <Bell className="w-4 h-4 text-amber-400" />
                  <span>Notify Me On Track Launch</span>
                </>
              )}
            </button>
          )}
        </div>
      </aside>
    </>
  );
};
