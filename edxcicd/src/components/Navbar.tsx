import React from 'react';
import {
  Workflow,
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
    <header className="sticky top-0 z-40 h-16 border-b border-slate-800/80 bg-[#06070d]/90 backdrop-blur-xl px-4 lg:px-6 flex items-center justify-between gap-4">
      <div className="flex items-center gap-3">
        <button
          onClick={() => {
            sounds.playClick();
            onToggleSidebar();
          }}
          className="lg:hidden p-2 rounded-lg border border-slate-800 bg-slate-900/80 text-slate-300 hover:text-indigo-400 hover:border-indigo-500/40 transition"
          aria-label="Toggle Menu"
        >
          {isSidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>

        <a
          href="https://edxpro.in"
          className="hidden sm:flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-slate-900/80 border border-slate-800 text-xs font-medium text-slate-400 hover:text-indigo-300 hover:border-indigo-500/40 transition"
          title="Back to edxpro.in Skill Atlas"
        >
          <Home className="w-3.5 h-3.5" />
          <span>Atlas</span>
        </a>

        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-500 to-cyan-500 flex items-center justify-center shadow-lg shadow-indigo-500/20 border border-indigo-400/30">
            <Workflow className="w-5 h-5 text-white stroke-[2.2]" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-bold text-base tracking-tight text-white">
                edx<span className="text-indigo-400">cicd</span>
              </span>
              <span className="hidden md:inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold bg-indigo-500/15 text-indigo-300 border border-indigo-500/30">
                <Sparkles className="w-2.5 h-2.5" /> GitOps Studio
              </span>
            </div>
            <p className="text-[11px] text-slate-400 hidden sm:block">
              GitHub Actions, OIDC &amp; ArgoCD GitOps
            </p>
          </div>
        </div>
      </div>

      {/* Progress Pill */}
      <div className="hidden md:flex items-center gap-4 bg-slate-900/80 border border-slate-800 rounded-full px-4 py-1.5">
        <div className="flex items-center gap-1.5 text-xs">
          <Trophy className="w-3.5 h-3.5 text-indigo-400" />
          <span className="font-semibold text-white">{completedCount}</span>
          <span className="text-slate-500">/ {totalTopics}</span>
        </div>
        <div className="w-24 h-1.5 bg-slate-800 rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-indigo-500 to-cyan-400 transition-all duration-500"
            style={{ width: `${pct}%` }}
          />
        </div>
        <span className="text-xs font-mono text-indigo-400 font-semibold">{pct}%</span>
        <div className="h-3.5 w-px bg-slate-800" />
        <div className="flex items-center gap-1 text-xs text-cyan-400 font-medium">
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
                ? 'bg-indigo-500 text-white shadow-sm'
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
                ? 'bg-indigo-500 text-white shadow-sm'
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
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-slate-900/80 text-slate-300 border border-slate-800 hover:border-indigo-500/40 hover:text-indigo-300 transition"
        >
          <FileCode2 className="w-3.5 h-3.5 text-indigo-400" />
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
            <Volume2 className="w-4 h-4 text-cyan-400" />
          ) : (
            <VolumeX className="w-4 h-4" />
          )}
        </button>
      </div>
    </header>
  );
};
