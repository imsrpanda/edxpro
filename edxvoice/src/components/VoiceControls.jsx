import React, { useState } from 'react';
import { 
  Volume2, 
  Globe, 
  SlidersHorizontal,
  ChevronDown,
  Gauge,
  Activity,
  PlayCircle,
  Square,
  Sparkles,
  Search,
  Volume1
} from 'lucide-react';
import { 
  EMOTION_PRESETS, 
  REGIONAL_GROUPS,
  getLanguageDisplayName 
} from '../utils/speechProfiles';

export const VoiceControls = ({
  webVoices,
  selectedLanguage,
  onLanguageChange,
  availableLanguages,
  selectedWebVoice,
  onWebVoiceChange,
  selectedEmotion,
  onEmotionChange,
  speed,
  onSpeedChange,
  pitch,
  onPitchChange,
  volume,
  onVolumeChange,
  isGenerating,
  onPreviewVoice,
  isPreviewingVoice,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const currentEmotion = EMOTION_PRESETS.find(e => e.id === selectedEmotion) || EMOTION_PRESETS[0];

  // Filter voices further by search query if user typed something
  const displayVoices = webVoices.filter(v => {
    if (!searchQuery.trim()) return true;
    const q = searchQuery.toLowerCase();
    return (
      (v.name || '').toLowerCase().includes(q) ||
      (v.lang || '').toLowerCase().includes(q)
    );
  });

  return (
    <div className="bg-slate-900/60 border border-slate-800 rounded-2xl p-4 sm:p-5 space-y-4 sm:space-y-5">
      {/* Studio Header */}
      <div className="flex items-center justify-between pb-2 border-b border-slate-800 flex-wrap gap-2">
        <div className="flex items-center gap-2">
          <SlidersHorizontal className="w-4 h-4 text-emerald-400" />
          <h3 className="text-sm font-bold text-white">Voice &amp; Prosody Studio</h3>
        </div>
        <span className="text-[11px] font-mono text-emerald-400/90 font-medium flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          {webVoices.length} System Voices Ready &bull; Zero API Key
        </span>
      </div>

      {/* Row 1: Regional Quick Filters */}
      <div className="space-y-2.5">
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold text-slate-300 flex items-center gap-1.5">
            <Globe className="w-3.5 h-3.5 text-emerald-400" />
            <span>Regional Voice Filter</span>
          </span>
          <span className="text-[10px] font-mono text-slate-500">
            Click to narrow language
          </span>
        </div>

        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 text-xs custom-scrollbar">
          {REGIONAL_GROUPS.map((grp) => {
            const isSelected = selectedLanguage === grp.id;
            return (
              <button
                key={grp.id}
                type="button"
                onClick={() => onLanguageChange(grp.id)}
                disabled={isGenerating}
                className={`px-3 py-1.5 rounded-xl border text-xs font-semibold cursor-pointer whitespace-nowrap transition-all flex items-center gap-1.5 ${
                  isSelected
                    ? grp.id === 'in'
                      ? 'bg-amber-950/80 border-amber-500 text-amber-300 ring-2 ring-amber-500/20 shadow-md font-bold'
                      : 'bg-emerald-950/80 border-emerald-500 text-emerald-300 ring-2 ring-emerald-500/20 shadow-md font-bold'
                    : 'bg-slate-950 border-slate-800 text-slate-400 hover:text-white hover:border-slate-700'
                } ${isGenerating ? 'opacity-50 cursor-not-allowed' : ''}`}
              >
                <span>{grp.icon}</span>
                <span>{grp.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Row 2: Language Code Dropdown & Voice Selector */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-1">
        {/* Language Selection */}
        <div className="space-y-1.5">
          <label className="text-xs font-semibold text-slate-300 flex items-center justify-between">
            <span className="flex items-center gap-1.5">
              <Globe className="w-3.5 h-3.5 text-emerald-400" /> Language Code
            </span>
            <span className="text-[10px] font-mono text-slate-500">
              {availableLanguages.length} Languages Detected
            </span>
          </label>
          <div className="relative">
            <select
              value={selectedLanguage}
              onChange={(e) => onLanguageChange(e.target.value)}
              disabled={isGenerating}
              className="w-full appearance-none px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white text-xs font-medium focus:outline-none focus:border-emerald-500 cursor-pointer pr-9"
            >
              <option value="in">🇮🇳 India (English, Hindi, Bengali, Tamil, etc.)</option>
              <option value="all">🌍 All Detected Languages ({availableLanguages.length})</option>
              <optgroup label="Detected Languages">
                {availableLanguages.map((lang) => (
                  <option key={lang} value={lang}>
                    {getLanguageDisplayName(lang)} ({lang})
                  </option>
                ))}
              </optgroup>
            </select>
            <ChevronDown className="w-4 h-4 text-slate-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          </div>
        </div>

        {/* Voice Selection with Live Search & Preview */}
        <div className="space-y-1.5">
          <div className="flex items-center justify-between">
            <label className="text-xs font-semibold text-slate-300 flex items-center gap-1.5">
              <Volume2 className="w-3.5 h-3.5 text-emerald-400" /> Selected Voice
            </label>
            <div className="flex items-center gap-2">
              {/* Voice Preview Button */}
              <button
                type="button"
                onClick={onPreviewVoice}
                disabled={isGenerating && !isPreviewingVoice}
                className="px-2.5 py-0.5 rounded-lg bg-emerald-950/80 hover:bg-emerald-900 border border-emerald-700/60 text-emerald-300 hover:text-emerald-200 text-[11px] font-medium flex items-center gap-1 transition-all cursor-pointer active:scale-95"
                title="Preview voice tone"
              >
                {isPreviewingVoice ? (
                  <>
                    <Square className="w-3 h-3 fill-current text-rose-400" />
                    <span className="text-rose-300">Stop Preview</span>
                  </>
                ) : (
                  <>
                    <PlayCircle className="w-3 h-3 text-emerald-400" />
                    <span>Test Voice</span>
                  </>
                )}
              </button>
              <span className="text-[10px] font-mono text-slate-500">
                {displayVoices.length} Voices
              </span>
            </div>
          </div>

          <div className="relative">
            <select
              value={selectedWebVoice?.name || ''}
              onChange={(e) => {
                const match = webVoices.find(v => v.name === e.target.value);
                if (match) onWebVoiceChange(match);
              }}
              disabled={isGenerating || webVoices.length === 0}
              className="w-full appearance-none px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white text-xs font-medium focus:outline-none focus:border-emerald-500 cursor-pointer pr-9 truncate"
            >
              {displayVoices.length === 0 ? (
                <option value="">No voices match filter</option>
              ) : (
                displayVoices.map((v) => {
                  const isIndian = (v.lang || '').includes('IN') || (v.name || '').toLowerCase().includes('india') || (v.lang || '').startsWith('hi');
                  return (
                    <option key={v.name} value={v.name}>
                      {isIndian ? '🇮🇳 ' : ''}{v.name} &bull; {v.lang} {v.default ? '★ Default' : ''}
                    </option>
                  );
                })
              )}
            </select>
            <ChevronDown className="w-4 h-4 text-slate-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          </div>
        </div>
      </div>

      {/* Row 3: Emotion Presets */}
      <div className="space-y-2 pt-1 border-t border-slate-800/80">
        <div className="flex items-center justify-between">
          <label className="text-xs font-semibold text-slate-300 flex items-center gap-1.5">
            <span>🎭 Baseline Emotion Preset</span>
            <span className="text-[10px] text-slate-500">(Adjusts baseline pitch &amp; pace)</span>
          </label>
          <span className="text-[11px] font-mono text-emerald-400">
            {currentEmotion.icon} {currentEmotion.label}
          </span>
        </div>

        <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
          {EMOTION_PRESETS.map((emo) => {
            const isSelected = selectedEmotion === emo.id;
            return (
              <button
                key={emo.id}
                type="button"
                onClick={() => onEmotionChange(emo.id)}
                disabled={isGenerating}
                className={`py-2 px-2.5 rounded-xl border text-center transition-all cursor-pointer flex flex-col items-center justify-center gap-1 ${
                  isSelected
                    ? `${emo.badgeColor} border-current ring-2 ring-current/20 shadow-md font-bold scale-[1.02]`
                    : 'bg-slate-950/70 border-slate-800 text-slate-400 hover:text-white hover:bg-slate-900'
                } ${isGenerating ? 'opacity-50 cursor-not-allowed' : ''}`}
                title={emo.description}
              >
                <span className="text-base leading-none">{emo.icon}</span>
                <span className="text-[11px] truncate w-full">{emo.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Row 4: Speed, Pitch & Volume Fine-Tuning */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 pt-1 border-t border-slate-800/80">
        {/* Speed Slider */}
        <div className="space-y-1.5">
          <div className="flex items-center justify-between text-xs">
            <label className="font-semibold text-slate-300 flex items-center gap-1">
              <Gauge className="w-3.5 h-3.5 text-emerald-400" /> Speed
            </label>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => onSpeedChange(1.0)}
                className="text-[10px] text-slate-500 hover:text-slate-300 underline cursor-pointer"
              >
                1.0x
              </button>
              <span className="font-mono font-bold text-xs px-1.5 py-0.2 rounded bg-slate-950 border border-slate-800 text-emerald-400">
                {speed.toFixed(2)}x
              </span>
            </div>
          </div>
          <input
            type="range"
            min="0.5"
            max="2.0"
            step="0.05"
            value={speed}
            onChange={(e) => onSpeedChange(parseFloat(e.target.value))}
            disabled={isGenerating}
            className="w-full h-1.5 bg-slate-950 rounded-lg appearance-none cursor-pointer accent-emerald-500 disabled:opacity-50"
          />
        </div>

        {/* Pitch Slider */}
        <div className="space-y-1.5">
          <div className="flex items-center justify-between text-xs">
            <label className="font-semibold text-slate-300 flex items-center gap-1">
              <Activity className="w-3.5 h-3.5 text-teal-400" /> Pitch
            </label>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => onPitchChange(1.0)}
                className="text-[10px] text-slate-500 hover:text-slate-300 underline cursor-pointer"
              >
                1.0x
              </button>
              <span className="font-mono font-bold text-xs px-1.5 py-0.2 rounded bg-slate-950 border border-slate-800 text-teal-400">
                {pitch.toFixed(2)}x
              </span>
            </div>
          </div>
          <input
            type="range"
            min="0.5"
            max="1.8"
            step="0.05"
            value={pitch}
            onChange={(e) => onPitchChange(parseFloat(e.target.value))}
            disabled={isGenerating}
            className="w-full h-1.5 bg-slate-950 rounded-lg appearance-none cursor-pointer accent-teal-500 disabled:opacity-50"
          />
        </div>

        {/* Volume Slider */}
        <div className="space-y-1.5">
          <div className="flex items-center justify-between text-xs">
            <label className="font-semibold text-slate-300 flex items-center gap-1">
              <Volume1 className="w-3.5 h-3.5 text-blue-400" /> Volume
            </label>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => onVolumeChange(1.0)}
                className="text-[10px] text-slate-500 hover:text-slate-300 underline cursor-pointer"
              >
                100%
              </button>
              <span className="font-mono font-bold text-xs px-1.5 py-0.2 rounded bg-slate-950 border border-slate-800 text-blue-400">
                {Math.round(volume * 100)}%
              </span>
            </div>
          </div>
          <input
            type="range"
            min="0"
            max="1"
            step="0.05"
            value={volume}
            onChange={(e) => onVolumeChange(parseFloat(e.target.value))}
            disabled={isGenerating}
            className="w-full h-1.5 bg-slate-950 rounded-lg appearance-none cursor-pointer accent-blue-500 disabled:opacity-50"
          />
        </div>
      </div>
    </div>
  );
};
