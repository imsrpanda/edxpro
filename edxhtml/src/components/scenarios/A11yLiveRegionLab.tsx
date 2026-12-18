import React, { useState, useEffect, useRef } from 'react';
import { soundEffects } from '../../utils/sound';

interface VoiceAnnouncement {
  id: string;
  text: string;
  mode: 'polite' | 'assertive';
  timestamp: string;
}

export const A11yLiveRegionLab: React.FC = () => {
  const [liveMode, setLiveMode] = useState<'polite' | 'assertive'>('polite');
  const [isAtomic, setIsAtomic] = useState<boolean>(true);
  const [announcements, setAnnouncements] = useState<VoiceAnnouncement[]>([
    {
      id: 'init-1',
      text: 'Screen reader initialized. Page landmarks parsed: 1 banner, 1 main, 1 complementary.',
      mode: 'polite',
      timestamp: '12:00:00',
    },
  ]);
  const [isSpeaking, setIsSpeaking] = useState<boolean>(false);
  const [currentSpeech, setCurrentSpeech] = useState<string>('Screen reader ready.');
  const speechQueueRef = useRef<{ text: string; mode: 'polite' | 'assertive' }[]>([]);

  // Simulate screen reader speech synthesis queue
  const triggerAnnouncement = (text: string, mode: 'polite' | 'assertive') => {
    const newEntry: VoiceAnnouncement = {
      id: Math.random().toString(36).substring(7),
      text,
      mode,
      timestamp: new Date().toLocaleTimeString(),
    };

    setAnnouncements((prev) => [newEntry, ...prev.slice(0, 19)]);

    if (mode === 'assertive') {
      soundEffects.error();
      // Assertive interrupts current speech immediately!
      speechQueueRef.current = [];
      setCurrentSpeech(`⚡ INTERRUPT: "${text}"`);
      setIsSpeaking(true);
      setTimeout(() => setIsSpeaking(false), 2200);
    } else {
      soundEffects.tap();
      if (!isSpeaking) {
        setCurrentSpeech(`📢 "${text}"`);
        setIsSpeaking(true);
        setTimeout(() => setIsSpeaking(false), 2200);
      } else {
        speechQueueRef.current.push({ text, mode });
      }
    }
  };

  useEffect(() => {
    if (!isSpeaking && speechQueueRef.current.length > 0) {
      const next = speechQueueRef.current.shift();
      if (next) {
        setCurrentSpeech(`📢 (Queued) "${next.text}"`);
        setIsSpeaking(true);
        setTimeout(() => setIsSpeaking(false), 2200);
      }
    }
  }, [isSpeaking]);

  return (
    <div className="space-y-6">
      {/* Intro Header */}
      <div className="bg-slate-900/80 border border-orange-500/30 rounded-xl p-5 shadow-lg relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-orange-500/5 rounded-full blur-3xl pointer-events-none" />
        <div className="flex items-center gap-3 mb-2">
          <span className="px-2.5 py-1 text-xs font-bold uppercase tracking-wider rounded-md bg-orange-500/20 text-orange-400 border border-orange-500/30">
            A11y Living Standard
          </span>
          <span className="text-slate-400 text-xs font-mono">aria-live &bull; polite vs assertive &bull; aria-atomic</span>
        </div>
        <h3 className="text-lg font-bold text-white mb-1">
          Accessibility Tree Live Region & Screen Reader Announcer
        </h3>
        <p className="text-sm text-slate-300 leading-relaxed">
          Dynamic client updates (chat messages, toasts, timers) are completely invisible to blind users unless placed in an <code className="text-orange-300">aria-live</code> region. Experience how assistive technologies queue polite updates vs interrupting for emergencies.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Interactive Triggers */}
        <div className="lg:col-span-7 bg-slate-900/90 border border-slate-800 rounded-xl p-6 shadow-xl space-y-5">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <h4 className="text-sm font-semibold text-slate-200 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
              Live Region Dispatcher Controls
            </h4>
            <div className="flex items-center gap-2">
              <button
                onClick={() => {
                  soundEffects.click();
                  setLiveMode(m => m === 'polite' ? 'assertive' : 'polite');
                }}
                className={`px-3 py-1 rounded text-xs font-mono font-bold transition-all ${
                  liveMode === 'polite'
                    ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                    : 'bg-rose-500/20 text-rose-300 border border-rose-500/40'
                }`}
              >
                mode="{liveMode}"
              </button>
              <button
                onClick={() => {
                  soundEffects.tap();
                  setIsAtomic(a => !a);
                }}
                className={`px-2.5 py-1 rounded text-xs font-mono transition-all ${
                  isAtomic ? 'bg-orange-500/20 text-orange-400 border border-orange-500/30' : 'bg-slate-800 text-slate-400'
                }`}
              >
                atomic="{String(isAtomic)}"
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <button
              onClick={() => triggerAnnouncement('New message received from Team Architect: "Production deploy successful."', liveMode)}
              className="p-3.5 bg-slate-950/70 hover:bg-slate-800/80 border border-slate-700/80 rounded-xl text-left transition-all hover:border-orange-500/50 group"
            >
              <div className="flex items-center justify-between mb-1">
                <span className="text-xs font-semibold text-white group-hover:text-orange-400">💬 Incoming Chat Message</span>
                <span className="text-[10px] text-slate-500 font-mono">polite/assertive</span>
              </div>
              <p className="text-[11px] text-slate-400">Simulates async chat notifications arriving from web sockets.</p>
            </button>

            <button
              onClick={() => triggerAnnouncement('Item added to shopping cart. Subtotal: $450.00 USD (3 items).', liveMode)}
              className="p-3.5 bg-slate-950/70 hover:bg-slate-800/80 border border-slate-700/80 rounded-xl text-left transition-all hover:border-orange-500/50 group"
            >
              <div className="flex items-center justify-between mb-1">
                <span className="text-xs font-semibold text-white group-hover:text-orange-400">🛒 Add to Cart Toast</span>
                <span className="text-[10px] text-slate-500 font-mono">role="status"</span>
              </div>
              <p className="text-[11px] text-slate-400">Announces cart count updates without grabbing keyboard focus.</p>
            </button>

            <button
              onClick={() => triggerAnnouncement('CRITICAL: Network connection dropped! Changes not saved.', 'assertive')}
              className="p-3.5 bg-rose-950/20 hover:bg-rose-950/40 border border-rose-500/30 rounded-xl text-left transition-all group col-span-1 sm:col-span-2"
            >
              <div className="flex items-center justify-between mb-1">
                <span className="text-xs font-semibold text-rose-300 flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-rose-500"></span>
                  🚨 Trigger Critical Alert (role="alert" / assertive)
                </span>
                <span className="text-[10px] text-rose-400 font-mono">INTERRUPTS SPEECH</span>
              </div>
              <p className="text-[11px] text-rose-300/80">Forces screen readers to stop speaking current sentence and shout immediately.</p>
            </button>
          </div>

          {/* Actual HTML DOM Live Region Element */}
          <div className="p-4 bg-slate-950/90 rounded-xl border border-slate-800">
            <div className="text-[10px] text-slate-500 font-mono mb-1.5 flex items-center justify-between">
              <span>REAL DOM LIVE NODE:</span>
              <span>&lt;div aria-live="{liveMode}" aria-atomic="{String(isAtomic)}"&gt;</span>
            </div>
            <div
              aria-live={liveMode}
              aria-atomic={isAtomic}
              className="p-3 bg-slate-900 border border-orange-500/30 rounded-lg text-xs font-mono text-orange-300"
            >
              {announcements[0]?.text || 'No active announcement'}
            </div>
          </div>
        </div>

        {/* Screen Reader Voice Audio Queue Simulator */}
        <div className="lg:col-span-5 space-y-4">
          <div className="bg-slate-900/90 border border-slate-800 rounded-xl p-5 shadow-xl">
            <h4 className="text-xs font-bold uppercase tracking-wider text-orange-400 mb-3 flex items-center gap-2">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 100-6 3 3 0 000 6z" />
              </svg>
              Synthetic Voice Output (NVDA / VoiceOver)
            </h4>

            {/* Speaking Status Pill */}
            <div className={`p-3.5 rounded-lg border transition-all ${
              isSpeaking
                ? 'bg-emerald-950/40 border-emerald-500/50 text-emerald-200'
                : 'bg-slate-950/60 border-slate-800 text-slate-400'
            }`}>
              <div className="flex items-center gap-2 text-xs font-semibold mb-1">
                <span className={`w-2.5 h-2.5 rounded-full ${isSpeaking ? 'bg-emerald-400 animate-ping' : 'bg-slate-600'}`} />
                <span>{isSpeaking ? 'Screen Reader Speaking Audio Stream...' : 'Audio Stream Idle (Awaiting DOM mutation)'}</span>
              </div>
              <p className="text-xs font-mono pl-4 italic">
                {currentSpeech}
              </p>
            </div>

            {/* Speech Log */}
            <div className="mt-4">
              <span className="text-[11px] font-semibold text-slate-400 block mb-2">Accessibility Announcement Buffer:</span>
              <div className="space-y-1.5 max-h-44 overflow-y-auto pr-1 text-[11px] font-mono">
                {announcements.map((a) => (
                  <div key={a.id} className="p-2 rounded bg-slate-950/70 border border-slate-800/80 flex items-start gap-2">
                    <span className={a.mode === 'assertive' ? 'text-rose-400 font-bold' : 'text-emerald-400'}>
                      [{a.timestamp}]
                    </span>
                    <span className="text-slate-300 leading-snug break-words flex-1">
                      {a.text}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
