import { useState, useEffect, useMemo, useCallback, useRef } from 'react';
import {
  Music,
  Volume2,
  VolumeX,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  BookOpen,
  PlayCircle,
  Hand,
  Home,
  SlidersHorizontal,
} from 'lucide-react';
import { InstrumentVoice, PlayMode, Song } from './types';
import { BASIC_SONGS } from './data/songsData';
import {
  buildKeysForRange,
  detectChordName,
  getKeyboardMapping,
  noteToMidi,
} from './utils/musicTheory';
import { pianoAudio } from './utils/pianoAudio';
import { PianoKeyboard, LabelMode } from './components/PianoKeyboard';
import { SongTimeline } from './components/SongTimeline';

export function App() {
  const [isMobile, setIsMobile] = useState<boolean>(() =>
    typeof window !== 'undefined' ? window.innerWidth < 768 : false
  );

  // Octave range state
  const [startOctave, setStartOctave] = useState<number>(4);
  const [octaveSpan, setOctaveSpan] = useState<number>(() =>
    typeof window !== 'undefined' && window.innerWidth < 768 ? 1 : 2
  );

  // Audio settings
  const [voice, setVoice] = useState<InstrumentVoice>('grand');
  const [sustain, setSustain] = useState<boolean>(true);
  const [volume, setVolume] = useState<number>(0.8);
  const [muted, setMuted] = useState<boolean>(false);
  const [labelMode, setLabelMode] = useState<LabelMode>('notes');

  // Active pressed keys & recent trail ("which keys are pressing")
  const [activeNotes, setActiveNotes] = useState<Set<string>>(new Set());
  const [recentTrail, setRecentTrail] = useState<string[]>([]);

  // Song & Mode state
  const [playMode, setPlayMode] = useState<PlayMode>('practice');
  const [songCategory, setSongCategory] = useState<'All' | 'Bollywood' | 'Classic'>('All');
  const [selectedSong, setSelectedSong] = useState<Song>(BASIC_SONGS[0]);
  const [currentNoteIndex, setCurrentNoteIndex] = useState<number>(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState<boolean>(false);
  const [speed, setSpeed] = useState<number>(1);
  const [mistakes, setMistakes] = useState<number>(0);
  const [wrongNote, setWrongNote] = useState<string | null>(null);
  const [songCompleted, setSongCompleted] = useState<boolean>(false);

  const autoPlayTimerRef = useRef<number | null>(null);

  useEffect(() => {
    const onResize = () => {
      const mobile = window.innerWidth < 768;
      setIsMobile(mobile);
      setOctaveSpan((prev) => (mobile && prev > 1 ? 1 : !mobile && prev < 2 ? 2 : prev));
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  useEffect(() => {
    pianoAudio.setVoice(voice);
  }, [voice]);

  useEffect(() => {
    pianoAudio.setSustain(sustain);
  }, [sustain]);

  useEffect(() => {
    pianoAudio.setVolume(muted ? 0 : volume);
  }, [volume, muted]);

  const keys = useMemo(
    () => buildKeysForRange(startOctave, startOctave + octaveSpan - 1),
    [startOctave, octaveSpan]
  );

  const targetNote = useMemo(() => {
    if (playMode === 'free' || songCompleted) return null;
    return selectedSong.notes[currentNoteIndex]?.note ?? null;
  }, [playMode, songCompleted, selectedSong, currentNoteIndex]);

  // Auto-shift octave on mobile if the target song note is outside the visible keys
  useEffect(() => {
    if (playMode === 'free' || !targetNote) return;
    const isVisible = keys.some((k) => k.note === targetNote);
    if (!isVisible) {
      const match = /(\d)$/.exec(targetNote);
      if (match) {
        const noteOctave = Number(match[1]);
        const clamped = Math.max(2, Math.min(5, noteOctave));
        setStartOctave(clamped);
      }
    }
  }, [targetNote, keys, playMode]);

  const stopAutoPlayTimer = useCallback(() => {
    if (autoPlayTimerRef.current !== null) {
      window.clearTimeout(autoPlayTimerRef.current);
      autoPlayTimerRef.current = null;
    }
  }, []);

  const resetSongProgress = useCallback(
    (autoStart = false) => {
      stopAutoPlayTimer();
      pianoAudio.stopAll();
      setActiveNotes(new Set());
      setCurrentNoteIndex(0);
      setMistakes(0);
      setSongCompleted(false);
      setWrongNote(null);
      setIsAutoPlaying(autoStart);
    },
    [stopAutoPlayTimer]
  );

  const handleNoteOn = useCallback(
    (note: string, fromAutoPlay = false) => {
      pianoAudio.playNote(note);

      setActiveNotes((prev) => {
        const next = new Set(prev);
        next.add(note);
        return next;
      });

      setRecentTrail((prev) => [note, ...prev].slice(0, 8));

      // Practice mode evaluation (ignore autoplay triggers)
      if (!fromAutoPlay && playMode === 'practice' && !songCompleted) {
        const expected = selectedSong.notes[currentNoteIndex]?.note;
        if (note === expected) {
          setWrongNote(null);
          if (currentNoteIndex + 1 >= selectedSong.notes.length) {
            setCurrentNoteIndex(selectedSong.notes.length);
            setSongCompleted(true);
          } else {
            setCurrentNoteIndex((idx) => idx + 1);
          }
        } else {
          setMistakes((m) => m + 1);
          setWrongNote(note);
          window.setTimeout(() => setWrongNote(null), 260);
        }
      }
    },
    [playMode, songCompleted, selectedSong, currentNoteIndex]
  );

  const handleNoteOff = useCallback((note: string) => {
    pianoAudio.stopNote(note);
    setActiveNotes((prev) => {
      if (!prev.has(note)) return prev;
      const next = new Set(prev);
      next.delete(note);
      return next;
    });
  }, []);

  // Auto-play demo loop
  useEffect(() => {
    if (playMode !== 'autoplay' || !isAutoPlaying || songCompleted) {
      stopAutoPlayTimer();
      return;
    }

    const item = selectedSong.notes[currentNoteIndex];
    if (!item) {
      setSongCompleted(true);
      setIsAutoPlaying(false);
      return;
    }

    const beatMs = (60 / selectedSong.bpm / speed) * 1000;
    const durationMs = Math.max(140, item.beats * beatMs);

    handleNoteOn(item.note, true);

    const releaseTimer = window.setTimeout(() => {
      handleNoteOff(item.note);
    }, durationMs * 0.85);

    autoPlayTimerRef.current = window.setTimeout(() => {
      if (currentNoteIndex + 1 >= selectedSong.notes.length) {
        setCurrentNoteIndex(selectedSong.notes.length);
        setSongCompleted(true);
        setIsAutoPlaying(false);
      } else {
        setCurrentNoteIndex((idx) => idx + 1);
      }
    }, durationMs);

    return () => {
      window.clearTimeout(releaseTimer);
      stopAutoPlayTimer();
    };
  }, [
    playMode,
    isAutoPlaying,
    songCompleted,
    selectedSong,
    currentNoteIndex,
    speed,
    handleNoteOn,
    handleNoteOff,
    stopAutoPlayTimer,
  ]);

  // Computer keyboard support
  useEffect(() => {
    const keyMap = getKeyboardMapping(startOctave);
    const pressedKeys = new Set<string>();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.repeat) return;
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLSelectElement) return;
      const k = e.key.toLowerCase();
      if (k === 'z') {
        setStartOctave((o) => Math.max(2, o - 1));
        return;
      }
      if (k === 'x') {
        setStartOctave((o) => Math.min(5, o + 1));
        return;
      }
      const note = keyMap[k];
      if (note && !pressedKeys.has(k)) {
        pressedKeys.add(k);
        handleNoteOn(note);
      }
    };

    const onKeyUp = (e: KeyboardEvent) => {
      const k = e.key.toLowerCase();
      const note = keyMap[k];
      if (note) {
        pressedKeys.delete(k);
        handleNoteOff(note);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
    };
  }, [startOctave, handleNoteOn, handleNoteOff]);

  const sortedActiveNotes = useMemo(
    () => Array.from(activeNotes).sort((a, b) => noteToMidi(a) - noteToMidi(b)),
    [activeNotes]
  );

  const detectedChord = useMemo(
    () => detectChordName(sortedActiveNotes),
    [sortedActiveNotes]
  );

  const handleSelectSong = (song: Song) => {
    setSelectedSong(song);
    resetSongProgress(playMode === 'autoplay');
  };

  const filteredSongs = useMemo(() => {
    if (songCategory === 'All') return BASIC_SONGS;
    return BASIC_SONGS.filter((s) => (s.category || 'Classic') === songCategory);
  }, [songCategory]);

  return (
    <div className="min-h-screen bg-[#09090f] text-slate-100 flex flex-col">
      {/* Top Navbar */}
      <header className="sticky top-0 z-30 border-b border-white/10 bg-[#09090f]/90 backdrop-blur-md">
        <div className="max-w-6xl mx-auto px-3 sm:px-6 h-14 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <a
              href="https://edxpro.in"
              className="p-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white border border-white/10"
              title="Back to edxpro.in"
            >
              <Home size={15} />
            </a>
            <div className="flex items-center gap-2">
              <span className="text-xl">🎹</span>
              <div>
                <h1 className="text-sm sm:text-base font-extrabold tracking-tight text-white leading-none">
                  piano.<span className="text-indigo-400">edxpro.in</span>
                </h1>
                <p className="text-[10px] font-mono text-slate-400 hidden sm:block">
                  Mobile-Friendly Interactive Piano Studio
                </p>
              </div>
            </div>
          </div>

          {/* Mode Switcher */}
          <div className="flex items-center bg-[#12121c] border border-white/10 rounded-xl p-1 gap-1">
            {(
              [
                ['practice', 'Learn', Hand],
                ['autoplay', 'Demo', PlayCircle],
                ['free', 'Free Play', Music],
              ] as const
            ).map(([mode, label, Icon]) => (
              <button
                key={mode}
                type="button"
                onClick={() => {
                  setPlayMode(mode);
                  resetSongProgress(mode === 'autoplay');
                }}
                className={`flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                  playMode === mode
                    ? 'bg-indigo-600 text-white shadow-sm'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <Icon size={13} />
                <span>{label}</span>
              </button>
            ))}
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-6xl w-full mx-auto px-3 sm:px-6 py-4 sm:py-6 space-y-4 sm:space-y-5">
        {/* Controls Toolbar */}
        <section className="bg-[#12121c] border border-white/10 rounded-2xl p-3 sm:p-4 flex flex-wrap items-center justify-between gap-3">
          {/* Voice & Sustain */}
          <div className="flex flex-wrap items-center gap-2">
            <div className="flex items-center gap-1.5 bg-black/40 border border-white/10 rounded-lg px-2.5 py-1.5">
              <SlidersHorizontal size={13} className="text-indigo-400" />
              <select
                value={voice}
                onChange={(e) => setVoice(e.target.value as InstrumentVoice)}
                className="bg-transparent text-xs font-semibold text-white focus:outline-none cursor-pointer"
                aria-label="Instrument sound"
              >
                <option value="grand" className="bg-[#12121c]">Grand Piano</option>
                <option value="electric" className="bg-[#12121c]">Electric Rhodes</option>
                <option value="synth" className="bg-[#12121c]">Warm Synth</option>
                <option value="musicbox" className="bg-[#12121c]">Music Box</option>
              </select>
            </div>

            <button
              type="button"
              onClick={() => setSustain((s) => !s)}
              className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold border transition-colors ${
                sustain
                  ? 'bg-emerald-500/15 border-emerald-500/40 text-emerald-300'
                  : 'bg-black/40 border-white/10 text-slate-400'
              }`}
            >
              Sustain: {sustain ? 'ON' : 'OFF'}
            </button>

            <select
              value={labelMode}
              onChange={(e) => setLabelMode(e.target.value as LabelMode)}
              className="bg-black/40 border border-white/10 rounded-lg px-2.5 py-1.5 text-xs font-semibold text-slate-200 focus:outline-none cursor-pointer"
              aria-label="Key label style"
            >
              <option value="notes" className="bg-[#12121c]">Labels: C4 D4 E4</option>
              <option value="solfege" className="bg-[#12121c]">Labels: Do Re Mi</option>
              <option value="keys" className="bg-[#12121c]">Labels: Keyboard</option>
              <option value="none" className="bg-[#12121c]">Labels: Hidden</option>
            </select>
          </div>

          {/* Octave & Volume */}
          <div className="flex flex-wrap items-center gap-2 sm:gap-3">
            <div className="flex items-center gap-1 bg-black/40 border border-white/10 rounded-lg p-1">
              <button
                type="button"
                onClick={() => setStartOctave((o) => Math.max(2, o - 1))}
                disabled={startOctave <= 2}
                className="p-1 rounded hover:bg-white/10 disabled:opacity-30 text-slate-300"
                title="Octave Down (Z)"
              >
                <ChevronLeft size={14} />
              </button>
              <span className="text-xs font-mono px-1.5 text-indigo-300">
                Oct {startOctave}–{startOctave + octaveSpan}
              </span>
              <button
                type="button"
                onClick={() => setStartOctave((o) => Math.min(5, o + 1))}
                disabled={startOctave >= 5}
                className="p-1 rounded hover:bg-white/10 disabled:opacity-30 text-slate-300"
                title="Octave Up (X)"
              >
                <ChevronRight size={14} />
              </button>
            </div>

            {!isMobile && (
              <div className="flex items-center gap-1 bg-black/40 border border-white/10 rounded-lg p-1 text-[11px] font-mono">
                {[1, 2, 3].map((span) => (
                  <button
                    key={span}
                    type="button"
                    onClick={() => setOctaveSpan(span)}
                    className={`px-2 py-0.5 rounded ${
                      octaveSpan === span
                        ? 'bg-indigo-600 text-white'
                        : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    {span} Oct
                  </button>
                ))}
              </div>
            )}

            <div className="flex items-center gap-1.5 bg-black/40 border border-white/10 rounded-lg px-2.5 py-1.5">
              <button
                type="button"
                onClick={() => setMuted((m) => !m)}
                className="text-slate-300 hover:text-white"
                aria-label="Toggle mute"
              >
                {muted ? <VolumeX size={14} className="text-rose-400" /> : <Volume2 size={14} />}
              </button>
              <input
                type="range"
                min={0}
                max={1}
                step={0.05}
                value={muted ? 0 : volume}
                onChange={(e) => {
                  setMuted(false);
                  setVolume(Number(e.target.value));
                }}
                className="w-16 sm:w-20 accent-indigo-500"
                aria-label="Volume"
              />
            </div>
          </div>
        </section>

        {/* Song Timeline (shown in Learn or Demo mode) */}
        {playMode !== 'free' && (
          <SongTimeline
            song={selectedSong}
            playMode={playMode}
            currentNoteIndex={currentNoteIndex}
            isAutoPlaying={isAutoPlaying}
            speed={speed}
            mistakes={mistakes}
            completed={songCompleted}
            onToggleAutoPlay={() => {
              if (songCompleted) {
                resetSongProgress(true);
              } else {
                setIsAutoPlaying((p) => !p);
              }
            }}
            onRestart={() => resetSongProgress(playMode === 'autoplay')}
            onChangeSpeed={setSpeed}
          />
        )}

        {/* Live "Which Keys Are Pressing" Visualizer Bar */}
        <section className="bg-[#12121c] border border-white/10 rounded-2xl px-4 py-3 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 flex-wrap">
            <span className="text-[11px] font-mono uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
              <Sparkles size={13} className="text-cyan-400" />
              Pressing Now:
            </span>

            {sortedActiveNotes.length > 0 ? (
              <div className="flex items-center gap-1.5 flex-wrap">
                {sortedActiveNotes.map((note) => (
                  <span
                    key={note}
                    className="px-2.5 py-0.5 rounded-full bg-indigo-500/25 border border-indigo-400 text-white text-xs font-mono font-bold shadow-[0_0_12px_rgba(99,102,241,0.4)]"
                  >
                    {note.replace('#', '♯')}
                  </span>
                ))}
                {detectedChord && (
                  <span className="px-2.5 py-0.5 rounded-full bg-cyan-500/20 border border-cyan-400/50 text-cyan-200 text-xs font-bold">
                    🎵 {detectedChord}
                  </span>
                )}
              </div>
            ) : (
              <span className="text-xs text-slate-500 italic">
                Tap any key below or use keyboard (A–K / W–U)...
              </span>
            )}
          </div>

          {recentTrail.length > 0 && (
            <div className="hidden sm:flex items-center gap-1.5 text-[11px] font-mono text-slate-400">
              <span>Recent:</span>
              {recentTrail.slice(0, 5).map((n, i) => (
                <span
                  key={`${n}-${i}`}
                  className="px-1.5 py-0.5 rounded bg-white/5 text-slate-300"
                >
                  {n.replace('#', '♯')}
                </span>
              ))}
            </div>
          )}
        </section>

        {/* Interactive Mobile-Friendly Piano Keyboard */}
        <PianoKeyboard
          keys={keys}
          activeNotes={activeNotes}
          targetNote={targetNote}
          wrongNote={wrongNote}
          baseOctave={startOctave}
          labelMode={labelMode}
          onNoteOn={(note) => handleNoteOn(note, false)}
          onNoteOff={handleNoteOff}
        />

        {/* Built-In Basic Songs Library */}
        <section className="space-y-3 pt-2">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <BookOpen size={16} className="text-indigo-400" />
              <h2 className="text-sm sm:text-base font-bold text-white">
                Songs Library ({filteredSongs.length} Songs)
              </h2>
            </div>
            <div className="flex items-center gap-1 bg-[#12121c] border border-white/10 rounded-xl p-1 text-xs">
              {(['All', 'Bollywood', 'Classic'] as const).map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSongCategory(cat)}
                  className={`px-2.5 py-1 rounded-lg font-semibold transition-colors ${
                    songCategory === cat
                      ? 'bg-indigo-600 text-white'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  {cat === 'Bollywood' ? '🎬 Bollywood' : cat === 'Classic' ? '🎼 Classics' : 'All'}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {filteredSongs.map((song) => {
              const isSelected = selectedSong.id === song.id && playMode !== 'free';
              return (
                <button
                  key={song.id}
                  type="button"
                  onClick={() => {
                    if (playMode === 'free') setPlayMode('practice');
                    handleSelectSong(song);
                  }}
                  className={`text-left p-4 rounded-2xl border transition-all flex flex-col justify-between gap-2 ${
                    isSelected
                      ? 'bg-indigo-500/15 border-indigo-400 shadow-[0_0_20px_rgba(99,102,241,0.2)]'
                      : 'bg-[#12121c] border-white/10 hover:border-white/25'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <span className="text-2xl">{song.emoji}</span>
                    <span
                      className={`text-[10px] font-mono px-2 py-0.5 rounded-full ${
                        song.difficulty === 'Beginner'
                          ? 'bg-emerald-500/15 text-emerald-300'
                          : song.difficulty === 'Easy'
                          ? 'bg-cyan-500/15 text-cyan-300'
                          : 'bg-amber-500/15 text-amber-300'
                      }`}
                    >
                      {song.difficulty}
                    </span>
                  </div>
                  <div>
                    <div className="text-sm font-bold text-white">{song.title}</div>
                    <div className="text-[11px] text-slate-400 mt-0.5">{song.composer}</div>
                    <p className="text-xs text-slate-400 mt-1.5 line-clamp-2">{song.description}</p>
                  </div>
                </button>
              );
            })}
          </div>
        </section>
      </main>
    </div>
  );
}

export default App;
