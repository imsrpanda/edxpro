import React from 'react';
import { 
  Menu, 
  Search, 
  Volume2, 
  VolumeX, 
  Sparkles, 
  FileText, 
  Flame, 
  Award,
  Github,
  BookOpen
} from 'lucide-react';
import { useProgress } from '../context/ProgressContext';
import { sounds } from '../utils/sound';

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
            className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-900 border border-slate-800 lg:hidden transition-colors"
            aria-label="Toggle Navigation"
          >
            <Menu className="w-5 h-5" />
          </button>

          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-emerald-500 to-teal-500 flex items-center justify-center text-slate-950 font-black shadow-md shadow-emerald-500/20">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 221" className="w-4 h-4">
                <path fill="#35495e" d="M0 0l128 220.8L256 0h-51.2L128 132.48L49.92 0H0Z"/>
                <path fill="#42b883" d="M204.8 0H256L128 220.8L0 0h97.92L128 51.2L157.44 0h47.36Z"/>
              </svg>
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-extrabold text-base tracking-tight text-white">
                  Vue<span className="text-emerald-400">verse</span>
                </span>
                <span className="hidden sm:inline-block text-[10px] font-mono uppercase tracking-wider px-2 py-0.5 rounded-full bg-emerald-950 text-emerald-300 border border-emerald-800/60 font-bold">
                  Masterclass
                </span>
                <span className="text-[10px] font-mono px-1.5 py-0.2 rounded bg-emerald-500/20 text-emerald-400 font-bold border border-emerald-500/30">
                  Vue 3.5+
                </span>
              </div>
              <p className="text-[11px] text-slate-400 hidden sm:block">
                Modern Vue 3 Architecture • Composition API, Proxies &amp; Pinia
              </p>
            </div>
          </div>
        </div>

      {/* Center: Command Palette Trigger */}
      <button
        onClick={onOpenCommandPalette}
        className="hidden md:flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-slate-900/80 hover:bg-slate-900 border border-slate-800 hover:border-slate-700 text-slate-400 text-xs transition-colors w-64 justify-between shadow-inner"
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
                ? 'bg-emerald-500 text-slate-950 font-extrabold shadow-sm'
                : 'text-slate-400 hover:text-white'
            }`}
            title="Visual Story Mode (Vuelie mascot, comic strips & interactive labs)"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span className="hidden md:inline">Visual Story</span>
          </button>
          <button
            onClick={() => setViewMode('book')}
            className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg transition-all cursor-pointer ${
              viewMode === 'book'
                ? 'bg-emerald-400 text-slate-950 font-extrabold shadow-sm'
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
          className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-900 md:hidden border border-slate-800 transition-colors"
          aria-label="Search"
        >
          <Search className="w-4 h-4" />
        </button>

        {/* Cheat Sheet Button */}
        <button
          onClick={onOpenCheatSheet}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-800 text-xs font-bold text-slate-200 transition-colors shadow-sm"
        >
          <FileText className="w-3.5 h-3.5 text-emerald-400" />
          <span className="hidden sm:inline">Cheat Sheet</span>
        </button>

        {/* Sound Toggle */}
        <button
          onClick={toggleSound}
          className={`p-2 rounded-xl border transition-colors ${
            progress.soundEnabled
              ? 'bg-emerald-950/40 border-emerald-500/40 text-emerald-400 hover:bg-emerald-900/40'
              : 'bg-slate-900 border-slate-800 text-slate-500 hover:text-slate-300'
          }`}
          title={progress.soundEnabled ? 'Mute Sounds' : 'Enable Futuristic Audio'}
        >
          {progress.soundEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
        </button>

        {/* XP Badge */}
        <div 
          onClick={triggerCelebration}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-gradient-to-r from-emerald-950/60 to-teal-950/60 border border-emerald-500/30 text-emerald-300 text-xs font-mono font-bold cursor-pointer hover:border-emerald-500/60 transition-all select-none shadow-md shadow-emerald-950/20 active:scale-95"
          title="Click for celebration fanfare!"
        >
          <Flame className="w-3.5 h-3.5 text-emerald-400 fill-emerald-400 animate-pulse" />
          <span>{progress.xp} XP</span>
        </div>
      </div>
    </div>
  </header>
  );
};
