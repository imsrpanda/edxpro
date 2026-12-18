import React from 'react';
import {
  Terminal,
  BookOpen,
  Eye,
  FileCode2,
  Volume2,
  VolumeX,
  Menu,
  X,
  Sparkles,
  Flame,
  Trophy,
  Home
} from 'lucide-react';
import { useProgress } from '../context/ProgressContext';
import { getAllTopics } from '../data/chaptersData';
import { sounds } from '../utils/sound';

interface NavbarProps {
  onToggleSidebar: () => void;
  isSidebarOpen: boolean;
  onOpenCheatSheet: () => void;
  isBookMode: boolean;
  onToggleBookMode: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  onToggleSidebar,
  isSidebarOpen,
  onOpenCheatSheet,
  isBookMode,
  onToggleBookMode
}) => {
  const { progress, toggleSound } = useProgress();
  const totalTopics = getAllTopics().length;
  const completedCount = progress.completedTopicIds.length;
  const pct = totalTopics > 0 ? Math.round((completedCount / totalTopics) * 100) : 0;

  return (
    <header className="sticky top-0 z-40 h-16 border-b border-slate-800/80 bg-[#070a09]/90 backdrop-blur-xl px-4 lg:px-6 flex items-center justify-between gap-4">
      <div className="flex items-center gap-3">
        <button
          onClick={() => {
            sounds.playClick();
            onToggleSidebar();
          }}
          className="lg:hidden p-2 rounded-lg border border-slate-800 bg-slate-900/80 text-slate-300 hover:text-amber-400 hover:border-amber-500/40 transition"
          aria-label="Toggle Menu"
        >
          {isSidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>

        <a
          href="https://edxpro.in"
          className="hidden sm:flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-slate-900/80 border border-slate-800 text-xs font-medium text-slate-400 hover:text-amber-300 hover:border-amber-500/40 transition"
          title="Back to edxpro.in Skill Atlas"
        >
          <Home className="w-3.5 h-3.5" />
          <span>Atlas</span>
        </a>

        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-amber-500 to-emerald-600 flex items-center justify-center shadow-lg shadow-amber-500/20 border border-amber-400/30">
            <Terminal className="w-5 h-5 text-slate-950 stroke-[2.4]" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-bold text-base tracking-tight text-white">
                edx<span className="text-amber-400">linux</span>
              </span>
              <span className="hidden md:inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold bg-amber-500/15 text-amber-300 border border-amber-500/30">
                <Sparkles className="w-2.5 h-2.5" /> Kernel Studio
              </span>
            </div>
            <p className="text-[11px] text-slate-400 hidden sm:block">
              Linux Systems, systemd & Kernel Tuning
            </p>
          </div>
        </div>
      </div>

      {/* Progress Pill */}
      <div className="hidden md:flex items-center gap-4 bg-slate-900/80 border border-slate-800 rounded-full px-4 py-1.5">
        <div className="flex items-center gap-1.5 text-xs">
          <Trophy className="w-3.5 h-3.5 text-amber-400" />
          <span className="font-semibold text-white">{completedCount}</span>
          <span className="text-slate-500">/ {totalTopics}</span>
        </div>
        <div className="w-24 h-1.5 bg-slate-800 rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-amber-500 to-emerald-500 transition-all duration-500"
            style={{ width: `${pct}%` }}
          />
        </div>
        <span className="text-xs font-mono text-amber-400 font-semibold">{pct}%</span>
        <div className="h-3.5 w-px bg-slate-800" />
        <div className="flex items-center gap-1 text-xs text-emerald-400 font-medium">
          <Flame className="w-3.5 h-3.5" />
          <span>{progress.xp} XP</span>
        </div>
      </div>

      {/* Actions */}
      <div className="flex items-center gap-2">
        <div className="flex items-center p-0.5 rounded-xl bg-slate-900 border border-slate-800">
          <button
            onClick={() => {
              sounds.playSwitch();
              if (isBookMode) onToggleBookMode();
            }}
            className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
              !isBookMode
                ? 'bg-amber-500 text-slate-950 shadow-sm'
                : 'text-slate-400 hover:text-white'
            }`}
            title="Interactive Visual Studio"
          >
            <Eye className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Studio</span>
          </button>
          <button
            onClick={() => {
              sounds.playSwitch();
              if (!isBookMode) onToggleBookMode();
            }}
            className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
              isBookMode
                ? 'bg-amber-500 text-slate-950 shadow-sm'
                : 'text-slate-400 hover:text-white'
            }`}
            title="Continuous Book Reader View"
          >
            <BookOpen className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Reader</span>
          </button>
        </div>

        <button
          onClick={() => {
            sounds.playClick();
            onOpenCheatSheet();
          }}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-slate-900/80 text-slate-300 border border-slate-800 hover:border-amber-500/40 hover:text-amber-300 transition"
        >
          <FileCode2 className="w-3.5 h-3.5 text-amber-400" />
          <span className="hidden sm:inline">Cheat Sheet</span>
        </button>

        <button
          onClick={() => {
            toggleSound();
            if (!progress.soundEnabled) sounds.playClick();
          }}
          className="p-2 rounded-lg bg-slate-900/80 border border-slate-800 text-slate-400 hover:text-white transition"
          title={progress.soundEnabled ? 'Mute sound effects' : 'Enable sound effects'}
        >
          {progress.soundEnabled ? (
            <Volume2 className="w-4 h-4 text-emerald-400" />
          ) : (
            <VolumeX className="w-4 h-4" />
          )}
        </button>
      </div>
    </header>
  );
};
