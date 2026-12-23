import React, { useEffect } from 'react';
import {
  STACK_CLUSTERS,
  StackId,
  getLiveSubdomains,
} from '../../data/skillGalaxyData';
import {
  Search,
  Orbit,
  LayoutGrid,
  Sparkles,
  Command,
  ExternalLink,
  FileText,
  BookOpen,
} from 'lucide-react';

interface NavbarHUDProps {
  viewMode: '3d' | 'roadmap';
  selectedStack: StackId | null;
  onToggleViewMode: (mode: '3d' | 'roadmap') => void;
  onSelectStack: (stackId: StackId | null) => void;
  onOpenSearch: () => void;
}

export const NavbarHUD: React.FC<NavbarHUDProps> = ({
  viewMode,
  selectedStack,
  onToggleViewMode,
  onSelectStack,
  onOpenSearch,
}) => {
  const liveTracksCount = getLiveSubdomains().length;

  // Listen for Cmd+K / Ctrl+K
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        onOpenSearch();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onOpenSearch]);

  return (
    <header className="fixed top-0 left-0 right-0 z-40 px-3 md:px-6 py-3 pointer-events-none">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-3">
        {/* Left: Brand & Live Indicator */}
        <div className="pointer-events-auto flex items-center gap-3">
          <div className="flex items-center gap-2.5 px-3.5 py-2 rounded-2xl bg-slate-950/80 border border-white/10 backdrop-blur-xl shadow-2xl">
            <div className="relative flex items-center justify-center w-7 h-7 rounded-lg bg-gradient-to-tr from-cyan-600 to-blue-500 shadow-md">
              <Sparkles className="w-4 h-4 text-white" />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="font-extrabold text-sm tracking-tight text-white">
                  edxpro<span className="text-cyan-400">.in</span>
                </span>
                <span className="text-[10px] text-slate-500 font-mono hidden sm:inline">
                  // ATLAS
                </span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                </span>
                <span className="text-[10px] font-mono text-emerald-400 font-semibold tracking-wide">
                  {liveTracksCount} Subdomains Live
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Center: Stack Filter Pills (Desktop only) */}
        <div className="pointer-events-auto hidden lg:flex items-center gap-1 p-1 rounded-2xl bg-slate-950/80 border border-white/10 backdrop-blur-xl shadow-2xl">
          <button
            onClick={() => onSelectStack(null)}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all ${
              selectedStack === null
                ? 'bg-cyan-500 text-white shadow-[0_0_15px_rgba(6,182,212,0.4)]'
                : 'text-slate-400 hover:text-white hover:bg-slate-800/50'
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
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold transition-all ${
                  isSelected
                    ? 'bg-slate-800 text-white border border-white/20 shadow-md'
                    : 'text-slate-400 hover:text-white hover:bg-slate-800/40'
                }`}
              >
                <span
                  className="w-2 h-2 rounded-full"
                  style={{ backgroundColor: cluster.color }}
                />
                {cluster.name.replace(' Stack', '')}
              </button>
            );
          })}
        </div>

        {/* Right: Resume Builder + Search + View Mode Toggle */}
        <div className="pointer-events-auto flex items-center gap-2">
          {/* Engineering Blog Link (/blog/) */}
          <a
            href="/blog/"
            className="flex items-center gap-1.5 px-3 py-2 rounded-2xl bg-slate-950/80 border border-cyan-500/35 hover:border-cyan-400/70 text-cyan-300 hover:text-white font-bold text-xs backdrop-blur-xl shadow-2xl transition-all cursor-pointer group"
            title="Read the edxpro.in Engineering Blog"
          >
            <BookOpen className="w-3.5 h-3.5 text-cyan-400 group-hover:scale-110 transition-transform" />
            <span className="hidden sm:inline">Blog</span>
          </a>

          {/* Create Resume Button (Points to resume.edxpro.in) */}
          <a
            href="https://resume.edxpro.in"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 px-3 py-2 rounded-2xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 border border-emerald-400/40 text-white font-bold text-xs shadow-[0_0_20px_rgba(16,185,129,0.35)] hover:shadow-[0_0_25px_rgba(16,185,129,0.6)] backdrop-blur-xl transition-all cursor-pointer group"
            title="Create ATS-Optimized Developer Resume at resume.edxpro.in"
          >
            <FileText className="w-3.5 h-3.5 text-emerald-200 group-hover:scale-110 transition-transform" />
            <span className="hidden sm:inline">Create Resume</span>
            <ExternalLink className="w-3 h-3 text-emerald-200/80 group-hover:translate-x-0.5 transition-transform" />
          </a>

          {/* Quick Search Button */}
          <button
            onClick={onOpenSearch}
            className="flex items-center gap-2 px-3 py-2 rounded-2xl bg-slate-950/80 border border-white/10 hover:border-cyan-500/40 text-slate-400 hover:text-white backdrop-blur-xl shadow-2xl transition-all cursor-pointer group"
            title="Search technologies (Cmd+K)"
          >
            <Search className="w-4 h-4 text-cyan-400 group-hover:scale-110 transition-transform" />
            <span className="text-xs hidden md:inline">Search atlas...</span>
            <kbd className="hidden sm:inline-flex items-center gap-0.5 px-1.5 py-0.5 text-[10px] font-mono font-semibold text-slate-400 bg-slate-800/80 rounded border border-white/10">
              <Command className="w-2.5 h-2.5" />K
            </kbd>
          </button>

          {/* View Mode Segmented Switch */}
          <div className="flex items-center p-1 rounded-2xl bg-slate-950/80 border border-white/10 backdrop-blur-xl shadow-2xl">
            <button
              onClick={() => onToggleViewMode('3d')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold transition-all ${
                viewMode === '3d'
                  ? 'bg-gradient-to-r from-cyan-600 to-blue-600 text-white shadow-[0_0_15px_rgba(6,182,212,0.4)]'
                  : 'text-slate-400 hover:text-white'
              }`}
              title="3D Constellation View"
            >
              <Orbit className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">3D Galaxy</span>
            </button>
            <button
              onClick={() => onToggleViewMode('roadmap')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold transition-all ${
                viewMode === 'roadmap'
                  ? 'bg-gradient-to-r from-cyan-600 to-blue-600 text-white shadow-[0_0_15px_rgba(6,182,212,0.4)]'
                  : 'text-slate-400 hover:text-white'
              }`}
              title="2D Learning Roadmap Flowchart"
            >
              <LayoutGrid className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Roadmap</span>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};
