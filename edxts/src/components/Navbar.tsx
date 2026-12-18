import React from 'react';
import { 
  Menu, 
  Search, 
  Volume2, 
  VolumeX, 
  FileText, 
  Flame, 
  Sparkles,
  BookOpen
} from 'lucide-react';
import { useProgress } from '../context/ProgressContext';

interface NavbarProps {
  onToggleSidebar: () => void;
  onOpenCommandPalette: () => void;
  onOpenCheatSheet: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  onToggleSidebar,
  onOpenCommandPalette,
  onOpenCheatSheet,
}) => {
  const { progress, toggleSound, triggerCelebration, viewMode, setViewMode } = useProgress();

  return (
    <header className="sticky top-0 z-40 w-full backdrop-blur-xl bg-slate-950/80 border-b border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        {/* Left: Mobile Menu Toggle & Title */}
        <div className="flex items-center gap-3">
          <button
            onClick={onToggleSidebar}
            className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-900 border border-slate-800 lg:hidden transition-colors cursor-pointer"
            aria-label="Toggle Navigation"
          >
            <Menu className="w-5 h-5" />
          </button>

          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-blue-600 flex items-center justify-center text-white font-black shadow-md shadow-blue-500/20 text-sm tracking-tight">
              TS
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-extrabold text-base tracking-tight text-white">
                  TS<span className="text-blue-400">verse</span>
                </span>
                <span className="hidden sm:inline-block text-[10px] font-mono uppercase tracking-wider px-2 py-0.5 rounded-full bg-blue-950 text-blue-300 border border-blue-800/60 font-bold">
                  Masterclass
                </span>
                <span className="text-[10px] font-mono px-1.5 py-0.2 rounded bg-blue-500/20 text-blue-400 font-bold border border-blue-500/30">
                  TS 5.8+ Ready
                </span>
              </div>
              <p className="text-[11px] text-slate-400 hidden sm:block">
                Static Typing, Generics, infer, Mapped Types, satisfies &amp; Compiler Architecture
              </p>
            </div>
          </div>
        </div>

        {/* Center: Command Palette Trigger */}
        <button
          onClick={onOpenCommandPalette}
          className="hidden md:flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-slate-900/80 hover:bg-slate-900 border border-slate-800 hover:border-slate-700 text-slate-400 text-xs transition-colors w-64 justify-between shadow-inner cursor-pointer"
        >
          <span className="flex items-center gap-2">
            <Search className="w-3.5 h-3.5 text-slate-500" />
            <span>Search topics, codes...</span>
          </span>
          <kbd className="px-1.5 py-0.5 rounded bg-slate-950 border border-slate-800 text-[10px] font-mono text-slate-400">
            ⌘K
          </kbd>
        </button>

        {/* Right Controls: Mode Toggle, CheatSheet, Sound, XP */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Mode Switcher: Visual Story vs Book Mode */}
          <div className="flex items-center p-0.5 rounded-xl bg-slate-900 border border-slate-800 text-xs font-bold shadow-inner">
            <button
              onClick={() => setViewMode('visual')}
              className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg transition-all cursor-pointer ${
                viewMode === 'visual'
                  ? 'bg-blue-600 text-white font-extrabold shadow-sm'
                  : 'text-slate-400 hover:text-white'
              }`}
              title="Visual Story Mode (Illustrated mental models & interactive labs)"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span className="hidden md:inline">Visual Story</span>
            </button>
            <button
              onClick={() => setViewMode('book')}
              className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg transition-all cursor-pointer ${
                viewMode === 'book'
                  ? 'bg-blue-400 text-slate-950 font-extrabold shadow-sm'
                  : 'text-slate-400 hover:text-white'
              }`}
              title="Book Mode (Clean, formal textbook reading without cartoons or analogies)"
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span className="hidden md:inline">Book Mode</span>
            </button>
          </div>

          {/* Mobile Search Button */}
          <button
            onClick={onOpenCommandPalette}
            className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-900 md:hidden border border-slate-800 transition-colors cursor-pointer"
            aria-label="Search"
          >
            <Search className="w-4 h-4" />
          </button>

          {/* Cheat Sheet Button */}
          <button
            onClick={onOpenCheatSheet}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-800 text-xs font-bold text-slate-200 transition-colors shadow-sm cursor-pointer"
          >
            <FileText className="w-3.5 h-3.5 text-blue-400" />
            <span className="hidden sm:inline">Cheat Sheet</span>
          </button>

          {/* Sound Toggle */}
          <button
            onClick={toggleSound}
            className={`p-2 rounded-xl border transition-colors cursor-pointer ${
              progress.soundEnabled
                ? 'bg-blue-950/40 border-blue-400/40 text-blue-400 hover:bg-blue-900/40'
                : 'bg-slate-900 border-slate-800 text-slate-500 hover:text-slate-300'
            }`}
            title={progress.soundEnabled ? 'Mute Sounds' : 'Enable Web Audio Synth'}
          >
            {progress.soundEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
          </button>

          {/* XP Badge */}
          <div 
            onClick={triggerCelebration}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-gradient-to-r from-blue-950/60 to-indigo-950/60 border border-blue-400/30 text-blue-300 text-xs font-mono font-bold cursor-pointer hover:border-blue-400/60 transition-all select-none shadow-md shadow-blue-950/20 active:scale-95"
            title="Click for celebration fanfare!"
          >
            <Flame className="w-3.5 h-3.5 text-blue-400 fill-blue-400 animate-pulse" />
            <span>{progress.xp} XP</span>
          </div>
        </div>
      </div>
    </header>
  );
};
