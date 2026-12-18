import React from 'react';
import { Volume2, VolumeX, Search, HelpCircle, Award, BookOpen, RotateCcw, Sparkles } from 'lucide-react';
import { useProgress } from '../context/ProgressContext';
import { chapters } from '../data/chaptersData';
import { sounds } from '../utils/sound';

interface NavbarProps {
  onOpenSearch: () => void;
  onOpenCheatSheet: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenSearch, onOpenCheatSheet }) => {
  const { progress, toggleSound, resetProgress, viewMode, setViewMode } = useProgress();

  const totalTopics = chapters.reduce((acc, c) => acc + c.topics.length, 0);
  const completedCount = progress.completedTopicIds.length;
  const progressPercent = Math.round((completedCount / totalTopics) * 100);

  // Compute Level
  const getLevel = (xp: number) => {
    if (xp >= 1500) return { name: 'React Grandmaster', rank: 4, color: 'text-rose-400 border-rose-500/50 bg-rose-950/40' };
    if (xp >= 900) return { name: 'Fiber Architect', rank: 3, color: 'text-purple-400 border-purple-500/50 bg-purple-950/40' };
    if (xp >= 400) return { name: 'Hook Engineer', rank: 2, color: 'text-cyan-400 border-cyan-500/50 bg-cyan-950/40' };
    return { name: 'React Explorer', rank: 1, color: 'text-emerald-400 border-emerald-500/50 bg-emerald-950/40' };
  };

  const level = getLevel(progress.xp);

  return (
    <header className="sticky top-0 z-40 w-full backdrop-blur-xl bg-slate-950/80 border-b border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
        {/* Brand */}
        <div className="flex items-center gap-3">
          <div className="relative flex items-center justify-center w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-500/30">
            <svg
              className="w-6 h-6 animate-spin-slow text-cyan-400"
              viewBox="-11.5 -10.23174 23 20.46348"
            >
              <circle cx="0" cy="0" r="2.05" fill="#38bdf8" />
              <g stroke="#38bdf8" strokeWidth="1" fill="none">
                <ellipse rx="11" ry="4.2" />
                <ellipse rx="11" ry="4.2" transform="rotate(60)" />
                <ellipse rx="11" ry="4.2" transform="rotate(120)" />
              </g>
            </svg>
          </div>

          <div>
            <div className="flex items-center gap-2">
              <span className="font-extrabold text-base tracking-tight text-white">
                React<span className="text-cyan-400">Verse</span>
              </span>
              <span className="hidden sm:inline-block text-[10px] font-mono uppercase tracking-wider px-2 py-0.5 rounded-full bg-cyan-950 text-cyan-300 border border-cyan-800/60">
                Masterclass
              </span>
            </div>
            <p className="text-[11px] text-slate-400 hidden sm:block">
              Beginner to Master (React 19) • Interactive Scenarios & Visualizers
            </p>
          </div>
        </div>

        {/* Global Progress Bar in Center */}
        <div className="hidden lg:flex items-center gap-3 flex-1 max-w-xs mx-4">
          <div className="flex-1 bg-slate-900 rounded-full h-2 p-0.5 border border-slate-800">
            <div
              className="h-full rounded-full bg-gradient-to-r from-cyan-500 via-indigo-500 to-emerald-400 transition-all duration-500"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
          <span className="text-xs font-mono text-slate-400 whitespace-nowrap">
            {completedCount}/{totalTopics} ({progressPercent}%)
          </span>
        </div>

        {/* Right side actions */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Mode Switcher: Visual Story vs Book Mode */}
          <div className="flex items-center p-0.5 rounded-xl bg-slate-900 border border-slate-800 text-xs font-bold shadow-inner">
            <button
              onClick={() => setViewMode('visual')}
              className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg transition-all cursor-pointer ${
                viewMode === 'visual'
                  ? 'bg-cyan-500 text-slate-950 font-extrabold shadow-sm'
                  : 'text-slate-400 hover:text-white'
              }`}
              title="Visual Story Mode (Atom mascot, interactive visualizers & labs)"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span className="hidden md:inline">Visual Story</span>
            </button>
            <button
              onClick={() => setViewMode('book')}
              className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg transition-all cursor-pointer ${
                viewMode === 'book'
                  ? 'bg-cyan-400 text-slate-950 font-extrabold shadow-sm'
                  : 'text-slate-400 hover:text-white'
              }`}
              title="Book Mode (Clean, formal textbook reading without cartoons or analogies)"
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span className="hidden md:inline">Book Mode</span>
            </button>
          </div>

          {/* XP & Level Badge */}
          <div className={`hidden md:flex items-center gap-2 px-3 py-1 rounded-xl border text-xs font-mono ${level.color}`}>
            <Award className="w-3.5 h-3.5" />
            <span>{level.name}</span>
            <span className="text-white font-bold ml-1">{progress.xp} XP</span>
          </div>

          {/* Quick Search Shortcut */}
          <button
            onClick={() => {
              sounds.playClick();
              onOpenSearch();
            }}
            className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-800 text-xs text-slate-400 hover:text-slate-200 transition-colors"
            title="Search Topics (Ctrl+K)"
          >
            <Search className="w-3.5 h-3.5 text-cyan-400" />
            <span className="hidden sm:inline">Search</span>
            <kbd className="hidden sm:inline px-1.5 py-0.5 text-[10px] font-mono bg-slate-950 rounded border border-slate-700">
              Ctrl+K
            </kbd>
          </button>

          {/* Cheat Sheet */}
          <button
            onClick={() => {
              sounds.playSwitch();
              onOpenCheatSheet();
            }}
            className="p-2 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-300 hover:text-cyan-400 transition-colors"
            title="React Hooks Cheatsheet & Matrix"
          >
            <BookOpen className="w-4 h-4" />
          </button>

          {/* Audio Sound Toggle */}
          <button
            onClick={toggleSound}
            className={`p-2 rounded-xl border transition-colors ${
              progress.soundEnabled
                ? 'bg-cyan-950/40 border-cyan-800 text-cyan-400'
                : 'bg-slate-900 border-slate-800 text-slate-500'
            }`}
            title={progress.soundEnabled ? 'Mute Sound Effects' : 'Enable Sound Effects'}
          >
            {progress.soundEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
          </button>

          {/* Reset button */}
          <button
            onClick={resetProgress}
            className="p-2 rounded-xl bg-slate-900 hover:bg-rose-950/40 border border-slate-800 hover:border-rose-800 text-slate-500 hover:text-rose-400 transition-colors"
            title="Reset Learning Progress"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>
      </div>
    </header>
  );
};
