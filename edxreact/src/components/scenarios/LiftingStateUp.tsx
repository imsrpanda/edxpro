import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Sliders, Music, Disc3, Radio, Link2, Unlink } from 'lucide-react';
import { sounds } from '../../utils/sound';

export const LiftingStateUp: React.FC = () => {
  // Shared state held in the parent studio
  const [bpm, setBpm] = useState<number>(128);
  const [isPlayingA, setIsPlayingA] = useState<boolean>(true);
  const [isPlayingB, setIsPlayingB] = useState<boolean>(true);
  const [crossfade, setCrossfade] = useState<number>(50); // 0 = Deck A, 100 = Deck B
  const [synced, setSynced] = useState<boolean>(true);

  // Sibling local state when un-synced (simulating drift)
  const [deckBBpm, setDeckBBpm] = useState<number>(120);

  const handleBpmChange = (newBpm: number) => {
    sounds.playClick();
    setBpm(newBpm);
    if (!synced) {
      // Sibling state drifts
    }
  };

  const toggleSync = () => {
    sounds.playSwitch();
    setSynced(s => !s);
    if (!synced) {
      setDeckBBpm(bpm);
    }
  };

  return (
    <div className="space-y-6">
      {/* Shared Parent Master Console */}
      <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h4 className="text-sm font-semibold text-slate-200 flex items-center gap-2">
              <Sliders className="w-4 h-4 text-cyan-400" /> Master DJ Studio (Closest Common Ancestor)
            </h4>
            <p className="text-xs text-slate-400">
              State <code className="text-cyan-300">bpm = {bpm}</code> is held in this parent component and passed down to both decks.
            </p>
          </div>

          <button
            onClick={toggleSync}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-2 transition-all ${
              synced ? 'bg-cyan-500 text-slate-950 shadow-md shadow-cyan-500/20' : 'bg-slate-800 text-slate-400 hover:text-slate-200'
            }`}
          >
            {synced ? <Link2 className="w-4 h-4" /> : <Unlink className="w-4 h-4" />}
            {synced ? 'Master Clock Sync [ACTIVE]' : 'Unlinked Decks [DRIFT]'}
          </button>
        </div>

        {/* Master Crossfader */}
        <div className="pt-2 border-t border-slate-800">
          <div className="flex justify-between text-xs text-slate-400 mb-1">
            <span>Deck A Volume ({100 - crossfade}%)</span>
            <span className="font-mono text-cyan-400 font-bold">Crossfader</span>
            <span>Deck B Volume ({crossfade}%)</span>
          </div>
          <input
            type="range"
            min="0"
            max="100"
            value={crossfade}
            onChange={e => {
              setCrossfade(Number(e.target.value));
              sounds.playClick();
            }}
            className="w-full accent-cyan-400 cursor-pointer"
          />
        </div>
      </div>

      {/* Sibling Components: Deck A & Deck B */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Deck A */}
        <div className="p-5 rounded-2xl bg-slate-900/40 border border-cyan-500/40 flex flex-col justify-between shadow-lg shadow-cyan-950/20">
          <div>
            <div className="flex items-center justify-between mb-3">
              <span className="text-sm font-bold text-cyan-400 flex items-center gap-2">
                <Disc3 className={`w-5 h-5 ${isPlayingA ? 'animate-spin-slow text-cyan-400' : 'text-slate-600'}`} />
                Deck Alpha
              </span>
              <span className="text-xs font-mono font-bold px-2 py-0.5 rounded bg-cyan-950 text-cyan-300 border border-cyan-800">
                {bpm} BPM
              </span>
            </div>

            {/* Visualizer Waveform */}
            <div className="h-16 flex items-end gap-1.5 p-2 rounded-lg bg-slate-950 border border-slate-800 mb-4 overflow-hidden">
              {[40, 75, 20, 90, 60, 30, 85, 100, 45, 70, 95, 35].map((h, i) => (
                <motion.div
                  key={i}
                  animate={{
                    height: isPlayingA ? [`${h * 0.3}%`, `${h}%`, `${h * 0.4}%`] : '10%',
                  }}
                  transition={{
                    repeat: Infinity,
                    duration: 60 / bpm,
                    delay: i * 0.05,
                    ease: 'easeInOut',
                  }}
                  className="flex-1 bg-gradient-to-t from-cyan-600 to-cyan-400 rounded-t"
                />
              ))}
            </div>

            <div className="space-y-2">
              <div className="flex justify-between text-xs text-slate-400">
                <span>Tempo Adjust (Calls parent onBpmChange):</span>
                <span className="font-mono text-cyan-400">{bpm}</span>
              </div>
              <input
                type="range"
                min="90"
                max="175"
                value={bpm}
                onChange={e => handleBpmChange(Number(e.target.value))}
                className="w-full accent-cyan-400 cursor-pointer"
              />
            </div>
          </div>

          <div className="pt-4 flex gap-2">
            <button
              onClick={() => {
                sounds.playSwitch();
                setIsPlayingA(p => !p);
              }}
              className="flex-1 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-slate-200"
            >
              {isPlayingA ? 'Pause Deck A' : 'Play Deck A'}
            </button>
          </div>
        </div>

        {/* Deck B */}
        <div className="p-5 rounded-2xl bg-slate-900/40 border border-indigo-500/40 flex flex-col justify-between shadow-lg shadow-indigo-950/20">
          <div>
            <div className="flex items-center justify-between mb-3">
              <span className="text-sm font-bold text-indigo-400 flex items-center gap-2">
                <Disc3 className={`w-5 h-5 ${isPlayingB ? 'animate-spin-slow text-indigo-400' : 'text-slate-600'}`} />
                Deck Beta
              </span>
              <span className="text-xs font-mono font-bold px-2 py-0.5 rounded bg-indigo-950 text-indigo-300 border border-indigo-800">
                {synced ? bpm : deckBBpm} BPM
              </span>
            </div>

            {/* Visualizer Waveform */}
            <div className="h-16 flex items-end gap-1.5 p-2 rounded-lg bg-slate-950 border border-slate-800 mb-4 overflow-hidden">
              {[60, 30, 85, 100, 40, 75, 20, 90, 45, 95, 35, 70].map((h, i) => (
                <motion.div
                  key={i}
                  animate={{
                    height: isPlayingB ? [`${h * 0.3}%`, `${h}%`, `${h * 0.4}%`] : '10%',
                  }}
                  transition={{
                    repeat: Infinity,
                    duration: 60 / (synced ? bpm : deckBBpm),
                    delay: i * 0.05,
                    ease: 'easeInOut',
                  }}
                  className="flex-1 bg-gradient-to-t from-indigo-600 to-indigo-400 rounded-t"
                />
              ))}
            </div>

            <div className="space-y-2">
              <div className="flex justify-between text-xs text-slate-400">
                <span>{synced ? 'Synced with Deck A via Parent State:' : 'Local Independent BPM (Drifting):'}</span>
                <span className="font-mono text-indigo-400">{synced ? bpm : deckBBpm}</span>
              </div>
              <input
                type="range"
                min="90"
                max="175"
                value={synced ? bpm : deckBBpm}
                onChange={e => {
                  if (synced) {
                    handleBpmChange(Number(e.target.value));
                  } else {
                    sounds.playClick();
                    setDeckBBpm(Number(e.target.value));
                  }
                }}
                className="w-full accent-indigo-400 cursor-pointer"
              />
            </div>
          </div>

          <div className="pt-4 flex gap-2">
            <button
              onClick={() => {
                sounds.playSwitch();
                setIsPlayingB(p => !p);
              }}
              className="flex-1 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-slate-200"
            >
              {isPlayingB ? 'Pause Deck B' : 'Play Deck B'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
