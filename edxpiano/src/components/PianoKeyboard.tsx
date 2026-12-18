import React, { useMemo } from 'react';
import { PianoKeyDef } from '../types';
import { getShortcutForNote } from '../utils/musicTheory';

export type LabelMode = 'notes' | 'solfege' | 'keys' | 'none';

interface PianoKeyboardProps {
  keys: PianoKeyDef[];
  activeNotes: Set<string>;
  targetNote?: string | null;
  wrongNote?: string | null;
  baseOctave: number;
  labelMode: LabelMode;
  onNoteOn: (note: string) => void;
  onNoteOff: (note: string) => void;
}

export const PianoKeyboard: React.FC<PianoKeyboardProps> = ({
  keys,
  activeNotes,
  targetNote,
  wrongNote,
  baseOctave,
  labelMode,
  onNoteOn,
  onNoteOff,
}) => {
  const whiteKeys = useMemo(() => keys.filter((k) => !k.isBlack), [keys]);

  // Map each black key to its horizontal percentage position across the white keys
  const blackKeysWithPos = useMemo(() => {
    const totalWhites = whiteKeys.length;
    const result: { key: PianoKeyDef; leftPercent: number }[] = [];

    let whiteIndex = -1;
    for (const k of keys) {
      if (!k.isBlack) {
        whiteIndex++;
      } else {
        // Position black key centered on the boundary between current whiteIndex and next
        const leftPercent = ((whiteIndex + 1) / totalWhites) * 100;
        result.push({ key: k, leftPercent });
      }
    }
    return result;
  }, [keys, whiteKeys.length]);

  const blackKeyWidthPercent = useMemo(() => {
    return (0.64 / whiteKeys.length) * 100;
  }, [whiteKeys.length]);

  const renderLabel = (k: PianoKeyDef) => {
    if (labelMode === 'none') return null;
    if (labelMode === 'solfege') return k.solfege;
    if (labelMode === 'keys') return getShortcutForNote(k.note, baseOctave) || k.note;
    return k.note;
  };

  return (
    <div className="w-full overflow-x-auto pb-2">
      <div
        className="relative mx-auto select-none touch-none rounded-2xl bg-[#13131d] p-2 sm:p-3 border border-white/10 shadow-[0_20px_50px_rgba(0,0,0,0.65)]"
        style={{
          minWidth: whiteKeys.length > 11 ? `${whiteKeys.length * 44}px` : '100%',
        }}
      >
        {/* Top felt strip */}
        <div className="h-2 w-full rounded-t-lg bg-gradient-to-r from-rose-900/80 via-red-700/80 to-rose-900/80 mb-1 shadow-inner" />

        {/* Keys Stage */}
        <div className="relative flex h-52 sm:h-64 md:h-72 w-full">
          {/* White Keys */}
          {whiteKeys.map((k) => {
            const isActive = activeNotes.has(k.note);
            const isTarget = targetNote === k.note;
            const isWrong = wrongNote === k.note;
            const label = renderLabel(k);
            const shortcut = getShortcutForNote(k.note, baseOctave);

            return (
              <button
                key={k.note}
                type="button"
                aria-label={`Piano key ${k.note}`}
                onPointerDown={(e) => {
                  e.preventDefault();
                  onNoteOn(k.note);
                }}
                onPointerUp={() => onNoteOff(k.note)}
                onPointerLeave={() => {
                  if (isActive) onNoteOff(k.note);
                }}
                onPointerCancel={() => onNoteOff(k.note)}
                className={`relative flex-1 mx-[1.5px] rounded-b-xl border transition-all duration-75 flex flex-col justify-end items-center pb-2.5 sm:pb-3 cursor-pointer ${
                  isActive
                    ? 'bg-gradient-to-b from-indigo-400 via-indigo-500 to-indigo-600 border-indigo-300 translate-y-1 shadow-[0_0_24px_rgba(99,102,241,0.75)] text-white z-10'
                    : isWrong
                    ? 'bg-gradient-to-b from-rose-200 to-rose-400 border-rose-500 text-rose-950 translate-y-0.5'
                    : isTarget
                    ? 'bg-gradient-to-b from-emerald-50 via-emerald-100 to-emerald-200 border-emerald-400 ring-2 ring-emerald-400/80 text-emerald-950 shadow-[0_0_20px_rgba(16,185,129,0.45)]'
                    : 'bg-gradient-to-b from-slate-50 via-white to-slate-200 border-slate-300 text-slate-700 hover:from-white hover:to-slate-100 shadow-[0_6px_0_#94a3b8]'
                }`}
              >
                {isTarget && !isActive && (
                  <span className="mb-auto mt-3 px-1.5 py-0.5 rounded-full bg-emerald-500 text-white text-[9px] font-bold uppercase tracking-wider animate-bounce shadow">
                    Play
                  </span>
                )}

                {isActive && (
                  <span className="mb-auto mt-3 w-2.5 h-2.5 rounded-full bg-white shadow-[0_0_10px_#fff]" />
                )}

                {shortcut && labelMode === 'notes' && (
                  <span
                    className={`hidden md:inline-block text-[9px] font-mono mb-0.5 px-1 rounded ${
                      isActive ? 'bg-white/20 text-white' : 'text-slate-400'
                    }`}
                  >
                    {shortcut}
                  </span>
                )}

                {label && (
                  <span
                    className={`text-[11px] sm:text-xs font-bold tracking-tight ${
                      isActive
                        ? 'text-white'
                        : isTarget
                        ? 'text-emerald-900'
                        : k.pitchClass === 'C'
                        ? 'text-indigo-600'
                        : 'text-slate-600'
                    }`}
                  >
                    {label}
                  </span>
                )}
              </button>
            );
          })}

          {/* Black Keys Overlay */}
          {blackKeysWithPos.map(({ key: k, leftPercent }) => {
            const isActive = activeNotes.has(k.note);
            const isTarget = targetNote === k.note;
            const isWrong = wrongNote === k.note;
            const label = renderLabel(k);

            return (
              <button
                key={k.note}
                type="button"
                aria-label={`Piano key ${k.note}`}
                style={{
                  left: `${leftPercent}%`,
                  width: `${blackKeyWidthPercent}%`,
                  transform: 'translateX(-50%)',
                }}
                onPointerDown={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  onNoteOn(k.note);
                }}
                onPointerUp={(e) => {
                  e.stopPropagation();
                  onNoteOff(k.note);
                }}
                onPointerLeave={() => {
                  if (isActive) onNoteOff(k.note);
                }}
                onPointerCancel={() => onNoteOff(k.note)}
                className={`absolute top-0 h-[61%] z-20 rounded-b-lg border transition-all duration-75 flex flex-col justify-end items-center pb-2 cursor-pointer ${
                  isActive
                    ? 'bg-gradient-to-b from-cyan-400 via-indigo-500 to-indigo-700 border-cyan-300 translate-y-1 shadow-[0_0_22px_rgba(34,211,238,0.8)] text-white'
                    : isWrong
                    ? 'bg-gradient-to-b from-rose-500 to-rose-700 border-rose-300 text-white'
                    : isTarget
                    ? 'bg-gradient-to-b from-emerald-500 to-emerald-700 border-emerald-300 ring-2 ring-emerald-300 text-white shadow-[0_0_18px_rgba(16,185,129,0.75)]'
                    : 'bg-gradient-to-b from-slate-800 via-slate-900 to-black border-slate-700 text-slate-300 shadow-[0_5px_0_#020617]'
                }`}
              >
                {isTarget && !isActive && (
                  <span className="mb-auto mt-2 w-2 h-2 rounded-full bg-emerald-200 animate-ping" />
                )}
                {label && (
                  <span className="text-[9px] sm:text-[10px] font-mono font-semibold leading-none">
                    {label.replace('#', '♯')}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
