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
          <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-purple-500 via-violet-600 to-indigo-500 flex items-center justify-center text-white font-black shadow-lg group-hover:scale-105 transition-transform shadow-purple-500/20">
            ⚡
          </div>
          <div className="flex flex-col">
            <span className="text-sm font-black tracking-tight text-white leading-none">
              edxpro<span className="text-purple-400">.in</span>
            </span>
            <span className="text-[10px] font-mono font-semibold text-purple-300 tracking-wider">
              .NET 10 LTS & C# 14/15 MASTERCLASS
            </span>
          </div>
        </a>

        {/* Global Hub Backlink */}
        <a
          href="http://localhost:5173"
          className="hidden lg:inline-flex items-center gap-1 text-[11px] font-mono text-slate-400 hover:text-purple-400 px-2 py-0.5 rounded bg-slate-900 border border-white/5 transition-colors ml-2"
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
            <span className="text-purple-400 font-bold">{percent}%</span>
          </div>
          <div className="h-1.5 w-full bg-slate-800 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-purple-500 via-violet-500 to-indigo-400 rounded-full transition-all duration-500"
              style={{ width: `${percent}%` }}
            />
          </div>
        </div>

        {/* XP Badge */}
        <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/30 text-purple-300 text-xs font-mono font-bold shadow-sm">
          <Zap className="w-3.5 h-3.5 text-purple-400 fill-purple-400" />
          <span>{progress.xp} XP</span>
        </div>
      </div>

      {/* Action Controls */}
      <div className="flex items-center gap-2">
        {/* Cheatsheet Button */}
        <button
          onClick={onOpenCheatSheet}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-900 border border-white/10 hover:border-purple-400 text-xs font-semibold text-slate-200 hover:text-white transition-all cursor-pointer"
          title="Open .NET 10 LTS Cheatsheet"
        >
          <Sparkles className="w-3.5 h-3.5 text-purple-400" />
          <span className="hidden md:inline">Cheatsheet</span>
        </button>

        {/* View Mode Toggle */}
        <div className="flex items-center p-0.5 rounded-xl bg-slate-900 border border-white/10">
          <button
            onClick={() => onToggleViewMode('visual')}
            className={`flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
              viewMode === 'visual'
                ? 'bg-purple-600 text-white shadow-sm'
                : 'text-slate-400 hover:text-white'
            }`}
            title="Interactive Studio Mode"
          >
            <Eye className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Studio</span>
          </button>
          <button
            onClick={() => onToggleViewMode('book')}
            className={`flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
              viewMode === 'book'
                ? 'bg-purple-600 text-white shadow-sm'
                : 'text-slate-400 hover:text-white'
            }`}
            title="Continuous Book Reader View"
          >
            <BookOpen className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Book</span>
          </button>
        </div>

        {/* Audio Mute/Unmute */}
        <button
          onClick={toggleSound}
          className="p-2 rounded-xl bg-slate-900 border border-white/10 hover:border-white/20 text-slate-300 hover:text-white transition-colors cursor-pointer"
          title={progress.soundEnabled ? 'Mute Sounds' : 'Enable Sounds'}
        >
          {progress.soundEnabled ? (
            <Volume2 className="w-4 h-4 text-purple-400" />
          ) : (
            <VolumeX className="w-4 h-4 text-slate-500" />
          )}
        </button>

        {/* Reset Progress */}
        <button
          onClick={() => {
            if (window.confirm('Reset all .NET 9 learning progress and XP?')) {
              resetProgress();
            }
          }}
          className="p-2 rounded-xl bg-slate-900 border border-white/10 hover:border-red-500/30 text-slate-400 hover:text-red-400 transition-colors cursor-pointer"
          title="Reset Progress"
        >
          <RotateCcw className="w-4 h-4" />
        </button>
      </div>
    </header>
  );
};
