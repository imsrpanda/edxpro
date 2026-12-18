import React from 'react';
import {
  Mic2,
  Sparkles,
  Volume2,
  RotateCcw,
  Globe,
  Radio,
  Download
} from 'lucide-react';

export const Navbar = ({
  onResetScript,
  onOpenSamples,
  isGenerating
}) => {
  return (
    <header className="sticky top-0 z-40 w-full backdrop-blur-xl bg-slate-950/85 border-b border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        {/* Brand Logo */}
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-emerald-600 via-teal-600 to-cyan-500 flex items-center justify-center text-white shadow-lg shadow-emerald-500/25 shrink-0">
            <Mic2 className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-extrabold text-base sm:text-lg tracking-tight text-white">
                Edx<span className="text-emerald-400">Voice</span>
              </span>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-emerald-950/80 text-emerald-300 font-bold border border-emerald-800/60 hidden sm:inline-block">
                Studio
              </span>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-slate-900 text-slate-300 font-semibold border border-slate-800">
                Zero API Key
              </span>
            </div>
            <p className="text-[11px] text-slate-400 hidden md:block">
              Instant Multi-Language TTS &bull; Indian English, Hindi &amp; Audio Downloader
            </p>
          </div>
        </div>

        {/* Center Engine Indicator */}
        <div className="hidden lg:flex items-center gap-2 bg-slate-900/90 px-3.5 py-1.5 rounded-xl border border-slate-800 text-xs">
          <Globe className="w-3.5 h-3.5 text-emerald-400" />
          <span className="text-slate-400">Engine:</span>
          <span className="font-bold text-emerald-300 font-mono">Instant Multi-Language (Web Speech)</span>
          <span className="text-slate-600">&bull;</span>
          <span className="text-slate-400 flex items-center gap-1">
            <Download className="w-3 h-3 text-cyan-400" />
            <span className="text-cyan-300 font-semibold font-mono">WAV Export Ready</span>
          </span>
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-2">
          {/* Sample Scripts Modal Trigger */}
          <button
            onClick={onOpenSamples}
            className="px-3 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-200 hover:text-white text-xs font-semibold border border-slate-800 flex items-center gap-1.5 transition-all cursor-pointer shadow-sm hover:border-slate-700 active:scale-95"
            title="Load sample scripts with emotion and pauses"
          >
            <Sparkles className="w-3.5 h-3.5 text-amber-400" />
            <span className="hidden xs:inline">Sample Scripts</span>
          </button>

          {/* Reset Script Button */}
          <button
            onClick={onResetScript}
            disabled={isGenerating}
            className="p-2 sm:px-3 sm:py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-rose-400 text-xs font-semibold border border-slate-800 flex items-center gap-1.5 transition-all cursor-pointer disabled:opacity-40 active:scale-95"
            title="Clear text & reset editor"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Reset</span>
          </button>
        </div>
      </div>
    </header>
  );
};
