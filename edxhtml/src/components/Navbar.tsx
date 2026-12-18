import React from 'react';
import { 
  Menu, 
  Search, 
  Volume2, 
  VolumeX, 
  FileText, 
  Flame, 
  Globe,
  BookOpen,
  Sparkles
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
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-orange-500 to-amber-500 flex items-center justify-center text-slate-950 font-black shadow-md shadow-orange-500/20">
              <svg viewBox="0 0 512 512" className="w-5 h-5 fill-slate-950" aria-hidden="true">
                <path d="M413.5 91.1L375.3 421 255.8 454.4 136.5 421 98.3 91.1h315.2zM337 172.3H175.2l7.2 81.3h147.3l-5.6 62.6-68.3 18.5-68.3-18.5-4.4-49.4H147l8.2 92.5 100.6 27.9 100.6-27.9 13.9-156.4L373 135H139.1l-3.8-43.9h243.6l-5.9 81.2z"/>
              </svg>
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-extrabold text-base tracking-tight text-white">
                  HTML<span className="text-orange-400">verse</span>
                </span>
                <span className="hidden sm:inline-block text-[10px] font-mono uppercase tracking-wider px-2 py-0.5 rounded-full bg-orange-950 text-orange-300 border border-orange-800/60 font-bold">
                  Masterclass
                </span>
                <span className="text-[10px] font-mono px-1.5 py-0.2 rounded bg-orange-500/20 text-orange-400 font-bold border border-orange-500/30">
                  WHATWG 2026
                </span>
              </div>
              <p className="text-[11px] text-slate-400 hidden sm:block">
                Web Platform Architecture • Semantics, Native Dialog, Popover &amp; Web Components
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
                  ? 'bg-orange-500 text-slate-950 font-extrabold shadow-sm'
                  : 'text-slate-400 hover:text-white'
              }`}
              title="Visual Story Mode (Taggy, comic strips, and interactive labs)"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span className="hidden md:inline">Visual Story</span>
            </button>
            <button
              onClick={() => setViewMode('book')}
              className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg transition-all cursor-pointer ${
                viewMode === 'book'
                  ? 'bg-amber-400 text-slate-950 font-extrabold shadow-sm'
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
            <FileText className="w-3.5 h-3.5 text-orange-400" />
            <span className="hidden sm:inline">Cheat Sheet</span>
          </button>

          {/* Sound Toggle */}
          <button
            onClick={toggleSound}
            className={`p-2 rounded-xl border transition-colors cursor-pointer ${
              progress.soundEnabled
                ? 'bg-orange-950/40 border-orange-500/40 text-orange-400 hover:bg-orange-900/40'
                : 'bg-slate-900 border-slate-800 text-slate-500 hover:text-slate-300'
            }`}
            title={progress.soundEnabled ? 'Mute Sounds' : 'Enable Web Audio Synth'}
          >
            {progress.soundEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
          </button>

          {/* XP Badge */}
          <div 
            onClick={triggerCelebration}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-gradient-to-r from-orange-950/60 to-amber-950/60 border border-orange-500/30 text-orange-300 text-xs font-mono font-bold cursor-pointer hover:border-orange-500/60 transition-all select-none shadow-md shadow-orange-950/20 active:scale-95"
            title="Click for celebration fanfare!"
          >
            <Flame className="w-3.5 h-3.5 text-orange-400 fill-orange-400 animate-pulse" />
            <span>{progress.xp} XP</span>
          </div>
        </div>
      </div>
    </header>
  );
};
