import React from 'react';
import { useProgress } from '../context/ProgressContext';
import { ViewMode } from '../types';
import {
  Sparkles,
  Volume2,
  VolumeX,
  BookOpen,
  Eye,
  Network,
  RotateCcw,
  Zap,
} from 'lucide-react';

interface NavbarProps {
  totalTopics: number;
  completedCount: number;
  viewMode: ViewMode;
  onToggleViewMode: (mode: ViewMode) => void;
  onOpenCheatSheet: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  totalTopics,
  completedCount,
  viewMode,
  onToggleViewMode,
  onOpenCheatSheet,
}) => {
  const { progress, toggleSound, resetProgress } = useProgress();
  const percent = totalTopics > 0 ? Math.round((completedCount / totalTopics) * 100) : 0;

  return (
    <header className="sticky top-0 z-30 h-16 bg-[#050816]/90 backdrop-blur-xl border-b border-white/10 px-4 md:px-6 flex items-center justify-between gap-4">
      {/* Brand */}
      <div className="flex items-center gap-3">
        <a
          href="https://edxpro.in"
          className="flex items-center gap-2 group cursor-pointer"
        >
          <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-cyan-600 to-indigo-500 flex items-center justify-center text-white shadow-lg group-hover:scale-105 transition-transform">
            <Network className="w-4 h-4" />
          </div>
          <div className="flex flex-col">
            <span className="text-sm font-black tracking-tight text-white leading-none">
              edxpro<span className="text-cyan-400">.in</span>
            </span>
            <span className="text-[10px] font-mono font-semibold text-cyan-400 tracking-wider">
              API DESIGN MASTERCLASS
            </span>
          </div>
        </a>

        {/* Global Hub Backlink */}
        <a
          href="/"
          className="hidden lg:inline-flex items-center gap-1 text-[11px] font-mono text-slate-400 hover:text-cyan-400 px-2 py-0.5 rounded bg-slate-900 border border-white/5 transition-colors ml-2"
        >
          <span>← Skill Atlas</span>
        </a>
      </div>

      {/* Progress & XP Status */}
      <div className="hidden sm:flex items-center gap-4">
        <div className="flex flex-col w-36 md:w-48">
          <div className="flex items-center justify-between text-[11px] font-mono text-slate-400 mb-1">
            <span>Progress</span>
            <span className="text-cyan-400 font-bold">{percent}%</span>
          </div>
          <div className="h-1.5 w-full bg-slate-800 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-cyan-500 to-indigo-400 rounded-full transition-all duration-500"
              style={{ width: `${percent}%` }}
            />
          </div>
        </div>

        <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 text-xs font-mono font-bold shadow-sm">
          <Zap className="w-3.5 h-3.5 text-cyan-400 fill-cyan-400" />
          <span>{progress.xp} XP</span>
        </div>
      </div>

      {/* Action Controls */}
      <div className="flex items-center gap-2">
        <button
          onClick={onOpenCheatSheet}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-900 border border-white/10 hover:border-cyan-400 text-xs font-semibold text-slate-200 hover:text-white transition-all cursor-pointer"
          title="Open API Architecture Cheatsheet"
        >
          <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
          <span className="hidden md:inline">Cheatsheet</span>
        </button>

        <div className="flex items-center p-0.5 rounded-xl bg-slate-900 border border-white/10">
          <button
            onClick={() => onToggleViewMode('visual')}
            className={`flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
              viewMode === 'visual'
                ? 'bg-cyan-600 text-white shadow-sm'
                : 'text-slate-400 hover:text-white'
            }`}
            title="Interactive Visual Studio"
          >
            <Eye className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Studio</span>
          </button>
          <button
            onClick={() => onToggleViewMode('book')}
            className={`flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
              viewMode === 'book'
                ? 'bg-cyan-600 text-white shadow-sm'
                : 'text-slate-400 hover:text-white'
            }`}
            title="Continuous Book Reader View"
          >
            <BookOpen className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Reader</span>
          </button>
        </div>

        <button
          onClick={toggleSound}
          className="p-2 rounded-xl bg-slate-900 border border-white/10 hover:border-white/20 text-slate-400 hover:text-white transition-all cursor-pointer"
          title={progress.soundEnabled ? 'Mute sound effects' : 'Enable sound effects'}
        >
          {progress.soundEnabled ? (
            <Volume2 className="w-4 h-4 text-cyan-400" />
          ) : (
            <VolumeX className="w-4 h-4 text-slate-500" />
          )}
        </button>

        <button
          onClick={() => {
            if (window.confirm('Reset all completed lessons and XP for API Design Masterclass?')) {
              resetProgress();
            }
          }}
          className="p-2 rounded-xl bg-slate-900 border border-white/10 hover:border-rose-400/50 text-slate-400 hover:text-rose-400 transition-all cursor-pointer hidden md:block"
          title="Reset Progress"
        >
          <RotateCcw className="w-4 h-4" />
        </button>
      </div>
    </header>
  );
};
