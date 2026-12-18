import React, { useEffect, useRef } from 'react';
import { Play, Pause, RotateCcw, Award, Sparkles } from 'lucide-react';
import { PlayMode, Song } from '../types';

interface SongTimelineProps {
  song: Song;
  playMode: PlayMode;
  currentNoteIndex: number;
  isAutoPlaying: boolean;
  speed: number;
  mistakes: number;
  completed: boolean;
  onToggleAutoPlay: () => void;
  onRestart: () => void;
  onChangeSpeed: (s: number) => void;
}

export const SongTimeline: React.FC<SongTimelineProps> = ({
  song,
  playMode,
  currentNoteIndex,
  isAutoPlaying,
  speed,
  mistakes,
  completed,
  onToggleAutoPlay,
  onRestart,
  onChangeSpeed,
}) => {
  const activeChipRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    activeChipRef.current?.scrollIntoView({
      behavior: 'smooth',
      inline: 'center',
      block: 'nearest',
    });
  }, [currentNoteIndex]);

  const total = song.notes.length;
  const progressPct = completed ? 100 : Math.round((currentNoteIndex / total) * 100);

  return (
    <div className="bg-[#12121c] border border-white/10 rounded-2xl p-4 space-y-3">
      {/* Header Row */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5 min-w-0">
          <span className="text-2xl">{song.emoji}</span>
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <h2 className="text-sm sm:text-base font-bold text-white truncate">{song.title}</h2>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
                {song.difficulty}
              </span>
            </div>
            <p className="text-xs text-slate-400 truncate">
              {song.composer} • {song.bpm} BPM • {total} notes
            </p>
          </div>
        </div>

        {/* Playback Controls */}
        <div className="flex items-center gap-2">
          {playMode === 'autoplay' && (
            <>
              <div className="flex items-center bg-black/40 border border-white/10 rounded-lg p-0.5 text-[11px] font-mono">
                {[0.75, 1, 1.25].map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => onChangeSpeed(s)}
                    className={`px-2 py-1 rounded ${
                      speed === s
                        ? 'bg-indigo-500 text-white'
                        : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    {s}x
                  </button>
                ))}
              </div>
              <button
                type="button"
                onClick={onToggleAutoPlay}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold shadow-sm"
              >
                {isAutoPlaying ? <Pause size={14} /> : <Play size={14} />}
                <span>{isAutoPlaying ? 'Pause' : completed ? 'Replay' : 'Play Demo'}</span>
              </button>
            </>
          )}

          <button
            type="button"
            onClick={onRestart}
            className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-slate-300 text-xs border border-white/10"
            title="Restart song"
          >
            <RotateCcw size={13} />
            <span className="hidden sm:inline">Restart</span>
          </button>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="space-y-1">
        <div className="flex justify-between text-[11px] font-mono text-slate-400">
          <span>
            {playMode === 'practice'
              ? completed
                ? 'Song Completed!'
                : `Tap highlighted key (${currentNoteIndex + 1} / ${total})`
              : `Demo Progress: ${Math.min(currentNoteIndex, total)} / ${total}`}
          </span>
          <span className="text-indigo-300">{progressPct}%</span>
        </div>
        <div className="h-1.5 w-full bg-black/50 rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-indigo-500 via-cyan-400 to-emerald-400 transition-all duration-200"
            style={{ width: `${progressPct}%` }}
          />
        </div>
      </div>

      {/* Completed Banner */}
      {completed ? (
        <div className="bg-emerald-500/15 border border-emerald-500/30 rounded-xl px-4 py-3 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-emerald-300 text-xs sm:text-sm font-semibold">
            <Award size={18} />
            <span>
              Bravo! You finished <span className="text-white">{song.title}</span>
              {playMode === 'practice' && ` (${mistakes === 0 ? 'Perfect 100%!' : `${mistakes} missed taps`})`}
            </span>
          </div>
          <button
            type="button"
            onClick={onRestart}
            className="flex items-center gap-1 px-3 py-1 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-emerald-950 text-xs font-bold"
          >
            <Sparkles size={13} />
            Play Again
          </button>
        </div>
      ) : (
        /* Scrolling Note Strip */
        <div className="flex items-center gap-1.5 overflow-x-auto py-1.5 px-1">
          {song.notes.map((n, idx) => {
            const isPast = idx < currentNoteIndex;
            const isCurrent = idx === currentNoteIndex;
            return (
              <div
                key={idx}
                ref={isCurrent ? activeChipRef : null}
                className={`shrink-0 min-w-[46px] px-2 py-1.5 rounded-lg border text-center transition-all ${
                  isCurrent
                    ? 'bg-emerald-500/20 border-emerald-400 text-white scale-105 shadow-[0_0_12px_rgba(16,185,129,0.35)]'
                    : isPast
                    ? 'bg-white/5 border-white/5 text-slate-500 opacity-50'
                    : 'bg-black/35 border-white/10 text-slate-300'
                }`}
              >
                <div className="text-xs font-mono font-bold">{n.note.replace('#', '♯')}</div>
                {n.lyric && (
                  <div className="text-[10px] text-slate-400 leading-tight truncate max-w-[44px]">
                    {n.lyric}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
