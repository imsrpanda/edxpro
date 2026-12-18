import React, { useState, useEffect, useRef } from 'react';
import { 
  Bus, 
  Sparkles, 
  Timer, 
  CheckCircle2, 
  XCircle, 
  RotateCcw, 
  Zap, 
  Smile, 
  BookOpen, 
  Volume2, 
  Trophy, 
  HelpCircle,
  ArrowRight,
  Flame
} from 'lucide-react';
import { BUS_STATIONS } from '../data/busStations';
import { SLANG_MEMES } from '../data/slangMemes';
import { SHARED_WORDS } from '../data/sharedWords';
import { playKannadaSpeech } from '../utils/audioSpeech';
import confetti from 'canvas-confetti';

export const ArcadeMode = ({
  bridgeLanguage,
  isAjjiSpeed,
  onAddXp
}) => {
  const [activeSubTab, setActiveSubTab] = useState('bus'); // 'bus' | 'memes' | 'vault'
  const isHindi = bridgeLanguage === 'hindi';

  // 1. BMTC Bus Board Decoder Game State
  const [busRound, setBusRound] = useState(0);
  const [busScore, setBusScore] = useState(0);
  const [busStreak, setBusStreak] = useState(0);
  const [timeLeft, setTimeLeft] = useState(10);
  const [isBusRunning, setIsBusRunning] = useState(true);
  const [busFeedback, setBusFeedback] = useState(null); // { correct: boolean, text: string }

  // 2. Meme Match Game State
  const [currentMemeIndex, setCurrentMemeIndex] = useState(0);
  const [memeFeedback, setMemeFeedback] = useState(null);
  const [memeScore, setMemeScore] = useState(0);

  // 3. Shared Vault Filter
  const [vaultCategory, setVaultCategory] = useState('all');

  // Shuffle BMTC questions
  const currentBusStation = BUS_STATIONS[busRound % BUS_STATIONS.length];
  
  // Generate 4 randomized choices for BMTC
  const busChoices = React.useMemo(() => {
    const wrongOptions = BUS_STATIONS.filter(s => s.id !== currentBusStation.id)
      .sort(() => 0.5 - Math.random())
      .slice(0, 3);
    const combined = [currentBusStation, ...wrongOptions];
    return combined.sort(() => 0.5 - Math.random());
  }, [busRound, currentBusStation.id]);

  // BMTC 10-Second Timer Effect
  useEffect(() => {
    if (activeSubTab !== 'bus' || !isBusRunning || busFeedback) return;

    if (timeLeft <= 0) {
      // Time up! Bus departed!
      setBusFeedback({
        correct: false,
        text: isHindi 
          ? `⏰ बस छूट गई! सही स्टेशन था: ${currentBusStation.hindi}` 
          : `⏰ The bus whistled and departed! Correct destination was: ${currentBusStation.english}`
      });
      setBusStreak(0);
      return;
    }

    const timer = setInterval(() => {
      setTimeLeft(prev => prev - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [timeLeft, isBusRunning, activeSubTab, busFeedback, currentBusStation]);

  const handleSelectBusStation = (station) => {
    if (busFeedback) return;

    const isCorrect = station.id === currentBusStation.id;

    // Play pronunciation of the station in Kannada
    playKannadaSpeech(currentBusStation.kannada, currentBusStation.transliteration, isAjjiSpeed);

    if (isCorrect) {
      setBusScore(prev => prev + 25);
      setBusStreak(prev => prev + 1);
      onAddXp(25);
      confetti({ particleCount: 20, spread: 60 });
      setBusFeedback({
        correct: true,
        text: isHindi ? `🎯 सही पकड़ा! ${station.hindi}` : `🎯 Bullseye! ${station.english}`
      });
    } else {
      setBusStreak(0);
      setBusFeedback({
        correct: false,
        text: isHindi 
          ? `❌ गलत बोर्ड! सही था: ${currentBusStation.hindi}` 
          : `❌ Missed the stop! Correct was: ${currentBusStation.english}`
      });
    }
  };

  const handleNextBusRound = () => {
    setBusRound(prev => prev + 1);
    setTimeLeft(10);
    setBusFeedback(null);
  };

  // Meme Game Choice Handler
  const handleSelectMemeOption = (opt) => {
    playKannadaSpeech(opt.kannada, opt.transliteration, isAjjiSpeed);
    if (opt.isCorrect) {
      setMemeScore(prev => prev + 30);
      onAddXp(30);
      confetti({ particleCount: 30, spread: 60 });
    }
    setMemeFeedback(opt);
  };

  const handleNextMeme = () => {
    setCurrentMemeIndex(prev => (prev + 1) % SLANG_MEMES.length);
    setMemeFeedback(null);
  };

  const currentMeme = SLANG_MEMES[currentMemeIndex];

  // Vault Filtered list
  const filteredVault = vaultCategory === 'all'
    ? SHARED_WORDS
    : SHARED_WORDS.filter(w => w.category === vaultCategory);

  return (
    <div className="space-y-6 animate-in fade-in duration-200">
      {/* Sub Tabs Bar */}
      <div className="flex items-center gap-2 p-1.5 rounded-2xl bg-stone-900 border border-stone-800 overflow-x-auto custom-scrollbar">
        <button
          type="button"
          onClick={() => setActiveSubTab('bus')}
          className={`flex-1 min-w-[160px] py-2.5 px-3 rounded-xl text-xs font-bold flex items-center justify-center gap-2 transition-all cursor-pointer ${
            activeSubTab === 'bus'
              ? 'bg-amber-500 text-stone-950 shadow-md shadow-amber-500/20 font-black'
              : 'text-stone-400 hover:text-white hover:bg-stone-800'
          }`}
        >
          <Bus className="w-4 h-4" />
          <span>{isHindi ? '🚌 बीएमटीसी बस बोर्ड' : '🚌 BMTC Bus Decoder'}</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveSubTab('memes')}
          className={`flex-1 min-w-[160px] py-2.5 px-3 rounded-xl text-xs font-bold flex items-center justify-center gap-2 transition-all cursor-pointer ${
            activeSubTab === 'memes'
              ? 'bg-amber-500 text-stone-950 shadow-md shadow-amber-500/20 font-black'
              : 'text-stone-400 hover:text-white hover:bg-stone-800'
          }`}
        >
          <Smile className="w-4 h-4" />
          <span>{isHindi ? '😎 मीम और स्लैंग मैच' : '😎 Meme & Slang Match'}</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveSubTab('vault')}
          className={`flex-1 min-w-[160px] py-2.5 px-3 rounded-xl text-xs font-bold flex items-center justify-center gap-2 transition-all cursor-pointer ${
            activeSubTab === 'vault'
              ? 'bg-amber-500 text-stone-950 shadow-md shadow-amber-500/20 font-black'
              : 'text-stone-400 hover:text-white hover:bg-stone-800'
          }`}
        >
          <Zap className="w-4 h-4 text-amber-500" />
          <span>{isHindi ? '⚡ फ़्री XP शब्द (संस्कृत/हिंदी)' : '⚡ Free XP Words (Vault)'}</span>
        </button>
      </div>

      {/* 1. BMTC Bus Board Decoder */}
      {activeSubTab === 'bus' && (
        <div className="space-y-4 max-w-2xl mx-auto">
          {/* Header & Score */}
          <div className="flex items-center justify-between p-3.5 rounded-2xl bg-stone-900 border border-stone-800">
            <div className="flex items-center gap-2">
              <Bus className="w-5 h-5 text-amber-400" />
              <div>
                <span className="text-xs font-bold text-white">BMTC Board Sprint</span>
                <p className="text-[10px] text-stone-400">Match the Kannada board before departure!</p>
              </div>
            </div>

            <div className="flex items-center gap-3 text-xs font-mono">
              <span className="flex items-center gap-1 text-orange-400 font-bold">
                <Flame className="w-3.5 h-3.5 fill-current" /> {busStreak} Streak
              </span>
              <span className="text-amber-400 font-bold">
                +{busScore} XP
              </span>
            </div>
          </div>

          {/* Bus Board Card (Classic BMTC Display) */}
          <div className="p-6 sm:p-8 rounded-3xl bg-black border-4 border-yellow-500/90 text-center space-y-4 shadow-2xl relative overflow-hidden">
            <div className="flex items-center justify-between text-[11px] font-mono text-yellow-400 pb-2 border-b border-yellow-900/60">
              <span>ROUTE: {currentBusStation.busRoute}</span>
              <span className="flex items-center gap-1 text-rose-400 font-bold">
                <Timer className="w-3.5 h-3.5 animate-spin" /> {timeLeft}s remaining
              </span>
              <span>ZONE: {currentBusStation.zone}</span>
            </div>

            {/* Giant Kannada Script Destination Board */}
            <div className="py-2">
              <h2 className="text-3xl sm:text-5xl font-black text-yellow-400 font-kannada tracking-wide animate-pulse">
                [ {currentBusStation.kannada} ]
              </h2>
              <button
                type="button"
                onClick={() => playKannadaSpeech(currentBusStation.kannada, currentBusStation.transliteration, isAjjiSpeed)}
                className="mt-3 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-yellow-500/10 border border-yellow-500/30 text-yellow-300 text-xs font-medium hover:bg-yellow-500/20 transition-colors cursor-pointer"
              >
                <Volume2 className="w-3.5 h-3.5" />
                <span>Hear Destination Sound</span>
              </button>
            </div>

            {/* Timer Progress Bar */}
            <div className="w-full h-2 bg-stone-900 rounded-full overflow-hidden">
              <div 
                className={`h-full transition-all duration-1000 ${
                  timeLeft > 5 ? 'bg-amber-400' : 'bg-rose-500'
                }`}
                style={{ width: `${(timeLeft / 10) * 100}%` }}
              />
            </div>
          </div>

          {/* Feedback banner if answered or timed out */}
          {busFeedback && (
            <div className={`p-4 rounded-2xl border text-xs sm:text-sm font-bold flex items-center justify-between gap-2 animate-in zoom-in-95 ${
              busFeedback.correct
                ? 'bg-emerald-950/60 border-emerald-500 text-emerald-300'
                : 'bg-rose-950/60 border-rose-500 text-rose-300'
            }`}>
              <span>{busFeedback.text}</span>
              <button
                type="button"
                onClick={handleNextBusRound}
                className="px-4 py-2 rounded-xl bg-white text-stone-950 font-black text-xs cursor-pointer shadow-md active:scale-95 shrink-0"
              >
                Next Board &rarr;
              </button>
            </div>
          )}

          {/* 4 Choices Grid */}
          {!busFeedback && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
              {busChoices.map((stn) => (
                <button
                  key={stn.id}
                  type="button"
                  onClick={() => handleSelectBusStation(stn)}
                  className="p-4 rounded-2xl bg-stone-900 border border-stone-800 hover:border-amber-500 hover:bg-stone-850 text-left transition-all cursor-pointer group active:scale-95 space-y-1"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-bold text-white group-hover:text-amber-300">
                      {isHindi ? stn.hindi : stn.english}
                    </span>
                    <span className="text-[10px] font-mono text-stone-500">
                      {stn.busRoute}
                    </span>
                  </div>
                  <p className="text-[11px] text-stone-400 line-clamp-1">
                    {stn.trivia}
                  </p>
                </button>
              ))}
            </div>
          )}
        </div>
      )}

      {/* 2. Meme & Slang Match */}
      {activeSubTab === 'memes' && (
        <div className="space-y-4 max-w-2xl mx-auto">
          {/* Header */}
          <div className="flex items-center justify-between p-3.5 rounded-2xl bg-stone-900 border border-stone-800">
            <div className="flex items-center gap-2">
              <Smile className="w-5 h-5 text-amber-400" />
              <div>
                <span className="text-xs font-bold text-white">Bengaluru Meme &amp; Slang Match</span>
                <p className="text-[10px] text-stone-400">Match real situations to the local punchline</p>
              </div>
            </div>

            <span className="text-xs font-mono font-bold text-amber-400">
              +{memeScore} XP
            </span>
          </div>

          {/* Meme Scenario Card */}
          <div className="p-5 sm:p-6 rounded-3xl bg-stone-900 border border-stone-800 space-y-3 shadow-xl">
            <span className="text-[10px] font-mono uppercase text-amber-400 font-bold">
              Situation #{currentMemeIndex + 1} of {SLANG_MEMES.length}
            </span>
            <h3 className="text-base sm:text-lg font-bold text-white leading-relaxed">
              &ldquo;{isHindi ? currentMeme.situationHi : currentMeme.situation}&rdquo;
            </h3>
            <p className="text-xs text-stone-400">
              {currentMeme.context}
            </p>
          </div>

          {/* Feedback Card */}
          {memeFeedback && (
            <div className={`p-4 sm:p-5 rounded-2xl border space-y-3 animate-in zoom-in-95 ${
              memeFeedback.isCorrect 
                ? 'bg-emerald-950/40 border-emerald-500 text-emerald-200' 
                : 'bg-rose-950/40 border-rose-500 text-rose-200'
            }`}>
              <div className="flex items-center gap-2 text-sm font-bold">
                {memeFeedback.isCorrect ? <CheckCircle2 className="w-5 h-5 text-emerald-400" /> : <XCircle className="w-5 h-5 text-rose-400" />}
                <span>{memeFeedback.reaction}</span>
              </div>

              <div className="p-3 rounded-xl bg-stone-950 border border-stone-800 space-y-1 text-xs">
                <div className="font-kannada text-amber-300 font-bold text-sm">
                  {memeFeedback.kannada}
                </div>
                <div className="italic text-stone-400">
                  {memeFeedback.transliteration}
                </div>
                <div className="text-stone-300">
                  {isHindi ? memeFeedback.meaningHi : memeFeedback.meaningEn}
                </div>
              </div>

              <div className="flex justify-end pt-1">
                <button
                  type="button"
                  onClick={handleNextMeme}
                  className="px-5 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-stone-950 font-black text-xs cursor-pointer shadow-md active:scale-95"
                >
                  Next Situation &rarr;
                </button>
              </div>
            </div>
          )}

          {/* Options */}
          {!memeFeedback && (
            <div className="space-y-2.5">
              {currentMeme.options.map((opt, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => handleSelectMemeOption(opt)}
                  className="w-full p-4 rounded-2xl bg-stone-900 border border-stone-800 hover:border-amber-500/70 hover:bg-stone-850 text-left transition-all cursor-pointer group active:scale-[0.99] space-y-1"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-sm sm:text-base font-bold text-white group-hover:text-amber-300 font-kannada">
                      {opt.kannada}
                    </span>
                    <span className="text-[10px] font-mono text-stone-500">
                      Option #{idx + 1}
                    </span>
                  </div>
                  <p className="text-xs text-stone-400 italic">
                    {opt.transliteration}
                  </p>
                  <p className="text-xs text-stone-300">
                    {isHindi ? opt.meaningHi : opt.meaningEn}
                  </p>
                </button>
              ))}
            </div>
          )}
        </div>
      )}

      {/* 3. Shared Vocabulary Vault ("Free XP Words") */}
      {activeSubTab === 'vault' && (
        <div className="space-y-4 max-w-3xl mx-auto">
          {/* Header Banner */}
          <div className="p-4 sm:p-5 rounded-2xl bg-amber-950/40 border border-amber-500/40 space-y-1.5">
            <div className="flex items-center gap-2 text-amber-400 font-bold text-sm">
              <Zap className="w-4 h-4 fill-current" />
              <span>Free XP Words: Sanskrit &amp; Hindi Cognates in Kannada</span>
            </div>
            <p className="text-xs text-stone-300 leading-relaxed">
              {isHindi
                ? 'क्या आप जानते हैं? कन्नड़ में 40% से अधिक दैनिक शब्द संस्कृत और हिंदी के समान हैं! इन शब्दों को याद करने में आपको 0 सेकंड लगेंगे।'
                : 'Did you know? Over 40% of everyday Kannada vocabulary comes from shared Sanskrit/Hindi roots. Zero-effort vocabulary head start!'}
            </p>
          </div>

          {/* Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            {filteredVault.map((w) => (
              <div
                key={w.id}
                className="p-4 rounded-2xl bg-stone-900 border border-stone-800 hover:border-amber-500/50 transition-all space-y-2.5"
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <span className="text-lg font-bold text-amber-300 font-kannada">
                      {w.kannada}
                    </span>
                    <span className="text-xs font-mono text-stone-400 ml-2">
                      ({w.transliteration})
                    </span>
                  </div>

                  {/* Audio Button */}
                  <button
                    type="button"
                    onClick={() => playKannadaSpeech(w.kannada, w.transliteration, isAjjiSpeed)}
                    className="p-1.5 rounded-lg bg-stone-950 border border-stone-800 hover:border-amber-500 text-amber-400 transition-colors cursor-pointer"
                    title="Hear word"
                  >
                    <Volume2 className="w-3.5 h-3.5" />
                  </button>
                </div>

                <div className="p-2 rounded-xl bg-stone-950 border border-stone-800/80 text-xs flex items-center justify-between font-mono">
                  <span className="text-emerald-400 font-bold font-devanagari">
                    {w.hindi}
                  </span>
                  <span className="text-stone-300">
                    &bull; {w.meaningEn}
                  </span>
                </div>

                <p className="text-xs text-stone-300 font-kannada">
                  Ex: &ldquo;{w.exampleKn}&rdquo;
                </p>
                <p className="text-[11px] text-stone-400 italic">
                  {isHindi ? w.exampleHi : w.exampleEn}
                </p>

                <div className="text-[10px] text-amber-400/90 pt-1 border-t border-stone-800/80">
                  💡 {w.trivia}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
