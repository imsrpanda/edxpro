import React from 'react';
import { useProgress } from '../context/ProgressContext';
import { ViewMode } from '../types';
import {
  Sparkles,
  Volume2,
  VolumeX,
  BookOpen,
  Eye,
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
    <header className="sticky top-0 z-30 h-16 bg-[#060a17]/90 backdrop-blur-xl border-b border-white/10 px-4 md:px-6 flex items-center justify-between gap-4">
      {/* Brand */}
      <div className="flex items-center gap-3">
        <a
          href="https://edxpro.in"
          className="flex items-center gap-2.5 group cursor-pointer"
        >
          <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-yellow-400 via-amber-500 to-sky-500 flex items-center justify-center text-slate-950 font-black shadow-lg group-hover:scale-105 transition-transform">
            🐍
          </div>
          <div className="flex flex-col">
            <span className="text-sm font-black tracking-tight text-white leading-none">
              edxpro<span className="text-yellow-400">.in</span>
            </span>
            <span className="text-[10px] font-mono font-semibold text-sky-400 tracking-wider">
              PYTHON 3.12-3.13 MASTERCLASS
            </span>
          </div>
        </a>

        {/* Global Hub Backlink */}
        <a
          href="http://localhost:5173"
          className="hidden lg:inline-flex items-center gap-1 text-[11px] font-mono text-slate-400 hover:text-yellow-400 px-2 py-0.5 rounded bg-slate-900 border border-white/5 transition-colors ml-2"
        >
          <span>← Skill Atlas</span>
        </a>
      </div>

      {/* Progress & XP Status */}
      <div className="hidden sm:flex items-center gap-4">
        {/* Progress Bar */}
        <div className="flex flex-col w-36 md:w-48">
          <div className="flex items-center justify-between text-[11px] font-mono text-slate-400 mb-1">
            <span>Progress</span>
            <span className="text-yellow-400 font-bold">{percent}%</span>
          </div>
          <div className="h-1.5 w-full bg-slate-800 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-yellow-400 via-amber-400 to-sky-400 rounded-full transition-all duration-500"
              style={{ width: `${percent}%` }}
            />
          </div>
        </div>

        {/* XP Badge */}
        <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-yellow-500/10 border border-yellow-500/30 text-yellow-300 text-xs font-mono font-bold shadow-sm">
          <Zap className="w-3.5 h-3.5 text-yellow-400 fill-yellow-400" />
          <span>{progress.xp} XP</span>
        </div>
      </div>

      {/* Action Controls */}
      <div className="flex items-center gap-2">
        {/* Cheatsheet Button */}
        <button
          onClick={onOpenCheatSheet}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-900 border border-white/10 hover:border-yellow-400 text-xs font-semibold text-slate-200 hover:text-white transition-all cursor-pointer"
          title="Open Python Cheatsheet"
        >
          <Sparkles className="w-3.5 h-3.5 text-yellow-400" />
          <span className="hidden md:inline">Cheatsheet</span>
        </button>

        {/* View Mode Toggle */}
        <div className="flex items-center p-0.5 rounded-xl bg-slate-900 border border-white/10">
          <button
            onClick={() => onToggleViewMode('visual')}
            className={`flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
              viewMode === 'visual'
                ? 'bg-yellow-500 text-slate-950 font-bold shadow-sm'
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
                ? 'bg-yellow-500 text-slate-950 font-bold shadow-sm'
                : 'text-slate-400 hover:text-white'
            }`}
            title="Continuous Book Reader View"
          >
            <BookOpen className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Reader</span>
          </button>
        </div>

        {/* Sound Toggle */}
        <button
          onClick={toggleSound}
          className="p-2 rounded-xl bg-slate-900 border border-white/10 hover:border-white/20 text-slate-400 hover:text-white transition-all cursor-pointer"
          title={progress.soundEnabled ? 'Mute sound effects' : 'Enable sound effects'}
        >
          {progress.soundEnabled ? (
            <Volume2 className="w-4 h-4 text-emerald-400" />
          ) : (
            <VolumeX className="w-4 h-4 text-slate-500" />
          )}
        </button>

        {/* Reset Progress */}
        <button
          onClick={() => {
            if (window.confirm('Reset all completed lessons and XP for Python Masterclass?')) {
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
