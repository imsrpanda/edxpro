import React, { useState } from 'react';
import { 
  X, 
  Award, 
  Flame, 
  Zap, 
  Coins, 
  CheckCircle2, 
  Bookmark, 
  Volume2, 
  RotateCcw,
  ShieldCheck,
  Sparkles
} from 'lucide-react';
import { getUserRank, USER_RANKS } from '../data/curriculum';
import { PHRASEBOOK_ITEMS } from '../data/phrasebook';
import { playKannadaSpeech } from '../utils/audioSpeech';

export const PassportModal = ({
  isOpen,
  onClose,
  userState,
  onResetProgress
}) => {
  const [showConfirmReset, setShowConfirmReset] = useState(false);

  if (!isOpen) return null;

  const currentRank = getUserRank(userState.xp);
  const isHindi = userState.bridgeLanguage === 'hindi';

  // Calculate XP progress towards next rank
  const nextRank = USER_RANKS.find(r => r.minXp > userState.xp);
  const xpNeeded = nextRank ? nextRank.minXp - userState.xp : 0;
  const rankPercent = nextRank 
    ? Math.min(100, Math.round(((userState.xp - currentRank.minXp) / (nextRank.minXp - currentRank.minXp)) * 100))
    : 100;

  // Retrieve saved cheat code phrases
  const savedPhraseObjects = PHRASEBOOK_ITEMS.filter(
    item => userState.savedWords.includes(item.id) || userState.savedWords.includes(item.kannada)
  );

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/80 backdrop-blur-md animate-in fade-in">
      <div 
        className="w-full max-w-xl bg-stone-950 border border-stone-800 rounded-3xl p-5 sm:p-6 space-y-5 max-h-[90vh] flex flex-col shadow-2xl overflow-y-auto custom-scrollbar"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header & Official Seal */}
        <div className="flex items-center justify-between pb-3 border-b border-stone-800">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-amber-500 to-yellow-500 flex items-center justify-center text-xl shadow-md">
              🛂
            </div>
            <div>
              <h2 className="text-base sm:text-lg font-bold text-white flex items-center gap-1.5">
                <span>Namma Bengaluru Passport</span>
              </h2>
              <p className="text-[10px] font-mono text-emerald-400">
                Official Linguistic Survival Clearance
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-xl text-stone-400 hover:text-white hover:bg-stone-800 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Rank Showcase Card */}
        <div className="p-5 rounded-3xl bg-gradient-to-br from-amber-950/60 via-stone-900 to-stone-950 border-2 border-amber-500/40 space-y-3 shadow-xl">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-mono uppercase tracking-wider text-amber-400 font-bold px-2 py-0.5 rounded-full bg-amber-500/10 border border-amber-500/30">
              CURRENT OFFICIAL STATUS
            </span>
            <span className="text-3xl">{currentRank.avatar}</span>
          </div>

          <div>
            <h3 className="text-xl sm:text-2xl font-black text-white">
              {isHindi ? currentRank.titleHi : currentRank.title}
            </h3>
            <p className="text-xs text-stone-300 leading-relaxed mt-1">
              {isHindi ? currentRank.descriptionHi : currentRank.descriptionEn}
            </p>
          </div>

          {/* XP Progress to Next Rank */}
          <div className="space-y-1.5 pt-2 border-t border-stone-800/80">
            <div className="flex items-center justify-between text-xs font-mono">
              <span className="text-stone-400">Level Progress:</span>
              <span className="text-amber-300 font-bold">
                {nextRank ? `${xpNeeded} XP to ${nextRank.badge}` : 'Max Legend Rank!'}
              </span>
            </div>
            <div className="w-full h-2.5 bg-stone-950 rounded-full overflow-hidden border border-stone-800">
              <div 
                className="h-full bg-gradient-to-r from-amber-500 to-yellow-400 transition-all duration-500"
                style={{ width: `${rankPercent}%` }}
              />
            </div>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
          <div className="p-3 rounded-2xl bg-stone-900 border border-stone-800 text-center space-y-0.5">
            <Zap className="w-4 h-4 text-amber-400 mx-auto" />
            <div className="text-lg font-black text-white font-mono">{userState.xp}</div>
            <div className="text-[10px] text-stone-400 font-mono">Total XP</div>
          </div>

          <div className="p-3 rounded-2xl bg-stone-900 border border-stone-800 text-center space-y-0.5">
            <Flame className="w-4 h-4 text-orange-400 mx-auto" />
            <div className="text-lg font-black text-white font-mono">{userState.streak} Days</div>
            <div className="text-[10px] text-stone-400 font-mono">Streak</div>
          </div>

          <div className="p-3 rounded-2xl bg-stone-900 border border-stone-800 text-center space-y-0.5">
            <Coins className="w-4 h-4 text-emerald-400 mx-auto" />
            <div className="text-lg font-black text-white font-mono">{userState.lifelines}</div>
            <div className="text-[10px] text-stone-400 font-mono">Adjust Tokens</div>
          </div>

          <div className="p-3 rounded-2xl bg-stone-900 border border-stone-800 text-center space-y-0.5">
            <CheckCircle2 className="w-4 h-4 text-purple-400 mx-auto" />
            <div className="text-lg font-black text-white font-mono">{userState.completedEpisodes.length}</div>
            <div className="text-[10px] text-stone-400 font-mono">Episodes Done</div>
          </div>
        </div>

        {/* Saved "Secret Cheat Codes" */}
        <div className="space-y-2.5 pt-1">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-stone-300 flex items-center gap-1.5 font-mono">
              <Bookmark className="w-3.5 h-3.5 text-amber-400" />
              <span>Saved Secret Cheat Codes ({savedPhraseObjects.length}):</span>
            </span>
          </div>

          {savedPhraseObjects.length === 0 ? (
            <p className="text-xs text-stone-500 italic p-3 rounded-xl bg-stone-900/50 text-center">
              Bookmark phrases in the Phrasebook or Story Mode to pin them here!
            </p>
          ) : (
            <div className="space-y-2 max-h-48 overflow-y-auto custom-scrollbar pr-1">
              {savedPhraseObjects.map((item) => (
                <div 
                  key={item.id}
                  className="flex items-center justify-between p-2.5 rounded-xl bg-stone-900 border border-stone-800 text-xs"
                >
                  <div className="space-y-0.5">
                    <span className="font-bold text-amber-300 font-kannada text-sm">
                      {item.kannada}
                    </span>
                    <span className="text-[11px] text-stone-400 ml-2 italic">
                      ({item.transliteration})
                    </span>
                    <div className="text-[11px] text-stone-300">
                      {isHindi ? item.hindi.meaning : item.english.meaning}
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => playKannadaSpeech(item.kannada, item.transliteration, userState.ajjiSpeed)}
                    className="p-1.5 rounded-lg bg-stone-950 border border-stone-800 text-amber-400 hover:text-white transition-colors cursor-pointer shrink-0 ml-2"
                  >
                    <Volume2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Reset Progress Section */}
        <div className="pt-3 border-t border-stone-800 flex items-center justify-between flex-wrap gap-2">
          {showConfirmReset ? (
            <div className="flex items-center gap-2 text-xs">
              <span className="text-rose-400">Are you sure?</span>
              <button
                type="button"
                onClick={() => { onResetProgress(); setShowConfirmReset(false); }}
                className="px-2.5 py-1 rounded-lg bg-rose-600 text-white font-bold cursor-pointer hover:bg-rose-500"
              >
                Yes, Reset Everything
              </button>
              <button
                type="button"
                onClick={() => setShowConfirmReset(false)}
                className="px-2.5 py-1 rounded-lg bg-stone-800 text-stone-300 cursor-pointer"
              >
                Cancel
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => setShowConfirmReset(true)}
              className="text-[11px] text-stone-500 hover:text-rose-400 flex items-center gap-1 cursor-pointer transition-colors"
            >
              <RotateCcw className="w-3 h-3" />
              <span>Reset All Progress</span>
            </button>
          )}

          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-xl bg-stone-900 hover:bg-stone-800 text-stone-200 text-xs font-bold cursor-pointer transition-colors"
          >
            Close Passport
          </button>
        </div>
      </div>
    </div>
  );
};
