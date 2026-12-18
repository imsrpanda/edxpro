import React, { useState } from 'react';
import { 
  ArrowLeft, 
  Volume2, 
  Sparkles, 
  CheckCircle2, 
  XCircle, 
  HelpCircle, 
  Flame, 
  Bookmark, 
  BookmarkCheck,
  ChevronRight,
  RotateCcw,
  Gauge,
  Thermometer,
  ShieldAlert,
  Zap,
  Coins
} from 'lucide-react';
import { playKannadaSpeech } from '../utils/audioSpeech';
import confetti from 'canvas-confetti';

export const EpisodePlayer = ({
  episode,
  tier,
  bridgeLanguage,
  isAjjiSpeed,
  userState,
  onCompleteEpisode,
  onBack,
  onSaveWord,
  onSpendLifeline
}) => {
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [meterValue, setMeterValue] = useState(episode.initialMeter);
  const [selectedChoiceId, setSelectedChoiceId] = useState(null);
  const [showFeedback, setShowFeedback] = useState(false);
  const [feedbackData, setFeedbackData] = useState(null);
  const [hintRevealed, setHintRevealed] = useState(false);
  const [isEpisodeDone, setIsEpisodeDone] = useState(false);
  const [earnedXpTotal, setEarnedXpTotal] = useState(0);

  const isHindi = bridgeLanguage === 'hindi';
  const currentDialogue = episode.dialogues[currentStepIndex];
  const isLastStep = currentStepIndex === episode.dialogues.length - 1;

  // Handle choice selection
  const handleSelectChoice = (choice) => {
    setSelectedChoiceId(choice.id);
    setShowFeedback(true);
    setFeedbackData(choice);

    // Play speech audio of chosen phrase
    playKannadaSpeech(
      choice.kannada,
      choice.transliteration,
      isAjjiSpeed
    );

    if (choice.isCorrect) {
      // Update dynamic meter
      const newMeter = Math.max(0, meterValue + choice.meterImpact);
      setMeterValue(newMeter);
      setEarnedXpTotal(prev => prev + choice.xp);

      confetti({
        particleCount: 25,
        spread: 60,
        origin: { y: 0.7 }
      });
    } else {
      // Penalty on wrong choice
      const newMeter = meterValue + choice.meterImpact;
      setMeterValue(newMeter);
    }
  };

  // Move to next step or complete episode
  const handleNextStep = () => {
    if (isLastStep) {
      setIsEpisodeDone(true);
      confetti({
        particleCount: 80,
        spread: 90,
        origin: { y: 0.5 }
      });
      onCompleteEpisode(episode.id, earnedXpTotal);
    } else {
      setCurrentStepIndex(prev => prev + 1);
      setSelectedChoiceId(null);
      setShowFeedback(false);
      setFeedbackData(null);
      setHintRevealed(false);
    }
  };

  // Retry on wrong choice
  const handleRetryChoice = () => {
    setSelectedChoiceId(null);
    setShowFeedback(false);
    setFeedbackData(null);
  };

  // Reveal hint using an Adjust Maadi token
  const handleUseLifeline = () => {
    if (userState.lifelines > 0 && !hintRevealed) {
      onSpendLifeline();
      setHintRevealed(true);
    }
  };

  return (
    <div className="max-w-3xl mx-auto space-y-4 sm:space-y-6 animate-in fade-in duration-200">
      {/* Top Header Bar */}
      <div className="flex items-center justify-between gap-3 p-3 sm:p-4 rounded-2xl bg-stone-900/80 border border-stone-800">
        <button
          type="button"
          onClick={onBack}
          className="p-2 rounded-xl bg-stone-950 border border-stone-800 hover:border-stone-700 text-stone-300 hover:text-white flex items-center gap-1.5 text-xs font-semibold cursor-pointer transition-all active:scale-95"
        >
          <ArrowLeft className="w-4 h-4" />
          <span className="hidden sm:inline">Back to Map</span>
        </button>

        <div className="text-center">
          <span className="text-[10px] font-mono uppercase tracking-wider text-amber-400 font-bold">
            {tier.badge} &bull; Step {currentStepIndex + 1} of {episode.dialogues.length}
          </span>
          <h2 className="text-sm sm:text-base font-bold text-white truncate max-w-xs sm:max-w-md">
            {isHindi ? episode.titleHi : episode.title}
          </h2>
        </div>

        {/* Adjust Maadi Hint Button */}
        <button
          type="button"
          onClick={handleUseLifeline}
          disabled={hintRevealed || userState.lifelines <= 0}
          className={`px-2.5 py-1.5 rounded-xl border text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer active:scale-95 ${
            hintRevealed
              ? 'bg-emerald-950/80 border-emerald-500 text-emerald-300'
              : userState.lifelines > 0
                ? 'bg-stone-950 border-stone-800 text-amber-300 hover:border-amber-500'
                : 'bg-stone-950 border-stone-800 text-stone-600 cursor-not-allowed'
          }`}
          title="Use 1 Adjust Maadi token to reveal hint"
        >
          <Coins className="w-3.5 h-3.5 text-amber-400" />
          <span className="hidden sm:inline">Hint ({userState.lifelines})</span>
          <span className="sm:hidden">Hint</span>
        </button>
      </div>

      {/* Episode Interactive Mechanic Widget */}
      <div className="p-4 rounded-2xl bg-gradient-to-r from-stone-950 via-stone-900 to-stone-950 border border-stone-800 shadow-xl">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-2">
            <span className="text-lg">{episode.character.avatar}</span>
            <span className="text-xs font-bold text-stone-300 font-mono">
              {episode.mechanicTitle}:
            </span>
          </div>
          <span className="text-[11px] font-mono text-stone-400">
            Target: <strong className="text-amber-400 font-bold">{episode.targetMeter}</strong>
          </span>
        </div>

        {/* Auto Fare Meter Widget Style */}
        {episode.mechanicType === 'auto-meter' && (
          <div className="flex items-center justify-between p-3 rounded-xl bg-black border-2 border-yellow-500/80 shadow-inner">
            <div className="flex items-center gap-2">
              <span className="text-xs font-mono font-bold text-yellow-500">FARE:</span>
              <span className="text-2xl font-mono font-extrabold text-amber-400 tracking-wider">
                ₹{meterValue}
              </span>
            </div>
            <div className="text-right">
              <span className={`text-[11px] font-mono px-2 py-0.5 rounded-full font-bold ${
                meterValue <= 60 
                  ? 'bg-emerald-950 text-emerald-300 border border-emerald-500'
                  : meterValue <= 150
                    ? 'bg-amber-950 text-amber-300 border border-amber-500'
                    : 'bg-rose-950 text-rose-300 border border-rose-500 animate-pulse'
              }`}>
                {meterValue <= 60 ? 'Honest Meter (Fair!)' : meterValue <= 150 ? 'Getting Closer' : 'One-and-Half (Expensive!)'}
              </span>
            </div>
          </div>
        )}

        {/* Coffee Heat Widget */}
        {episode.mechanicType === 'coffee-heat' && (
          <div className="flex items-center justify-between p-3 rounded-xl bg-black border border-amber-800">
            <div className="flex items-center gap-2">
              <span className="text-xs font-mono text-amber-400 font-bold">COFFEE TEMP:</span>
              <span className="text-xl font-mono font-bold text-amber-300">
                {meterValue}% HOT ♨️
              </span>
            </div>
            <span className="text-xs text-stone-400 font-mono">
              {meterValue >= 80 ? 'Steaming & Fresh' : 'Getting Lukewarm!'}
            </span>
          </div>
        )}

        {/* Deposit Health Widget */}
        {episode.mechanicType === 'deposit-health' && (
          <div className="flex items-center justify-between p-3 rounded-xl bg-black border border-emerald-800">
            <div className="flex items-center gap-2">
              <span className="text-xs font-mono text-emerald-400 font-bold">DEPOSIT SAVED:</span>
              <span className="text-xl font-mono font-bold text-emerald-300">
                ₹{meterValue.toLocaleString('en-IN')}
              </span>
            </div>
            <span className="text-xs text-stone-400 font-mono">
              {meterValue === 50000 ? '100% Intact' : 'Deductions Made!'}
            </span>
          </div>
        )}

        {/* Slang Cred Widget */}
        {episode.mechanicType === 'slang-score' && (
          <div className="flex items-center justify-between p-3 rounded-xl bg-black border border-purple-800">
            <div className="flex items-center gap-2">
              <span className="text-xs font-mono text-purple-400 font-bold">STREET CRED:</span>
              <span className="text-xl font-mono font-bold text-purple-300">
                {meterValue}%
              </span>
            </div>
            <span className="text-xs text-stone-400 font-mono">
              {meterValue >= 100 ? 'True Bengaluru Local!' : 'Learning the slang'}
            </span>
          </div>
        )}

        {/* Bus Departure Countdown */}
        {episode.mechanicType === 'bus-sprint' && (
          <div className="flex items-center justify-between p-3 rounded-xl bg-black border border-rose-800">
            <div className="flex items-center gap-2">
              <span className="text-xs font-mono text-rose-400 font-bold">BOARD DECODER:</span>
              <span className="text-xl font-mono font-bold text-rose-300">
                BMTC Red Volvo 335-E
              </span>
            </div>
            <span className="text-xs text-stone-400 font-mono">
              Conductor Whistling 🏁
            </span>
          </div>
        )}
      </div>

      {/* Episode Complete Screen */}
      {isEpisodeDone ? (
        <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-b from-stone-900 to-stone-950 border border-amber-500/40 text-center space-y-6 shadow-2xl">
          <div className="w-16 h-16 sm:w-20 sm:h-20 mx-auto rounded-3xl bg-gradient-to-tr from-amber-500 to-yellow-400 flex items-center justify-center text-3xl sm:text-4xl shadow-xl shadow-amber-500/30">
            🏆
          </div>

          <div className="space-y-2">
            <h3 className="text-xl sm:text-2xl font-black text-white">
              {isHindi ? 'एपिसोड पूरा हुआ! मस्त जीत!' : 'Episode Conquered! Bengaluru Approved!'}
            </h3>
            <p className="text-xs sm:text-sm text-stone-300 max-w-md mx-auto leading-relaxed">
              {isHindi 
                ? `आपने ${episode.character.name} से सफलतापूर्वक बात की और ${earnedXpTotal} XP अर्जित किए!` 
                : `You successfully handled ${episode.character.name} with real street Kannada and earned +${earnedXpTotal} XP!`}
            </p>
          </div>

          <div className="flex items-center justify-center gap-3">
            <div className="px-4 py-2 rounded-2xl bg-amber-950/60 border border-amber-500/40 font-mono text-sm font-bold text-amber-300 flex items-center gap-2">
              <Zap className="w-4 h-4 text-amber-400" />
              <span>+{earnedXpTotal} Total XP</span>
            </div>
            <div className="px-4 py-2 rounded-2xl bg-emerald-950/60 border border-emerald-500/40 font-mono text-sm font-bold text-emerald-300 flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <span>Rank Upgraded!</span>
            </div>
          </div>

          <div className="pt-2">
            <button
              type="button"
              onClick={onBack}
              className="w-full sm:w-auto px-8 py-3.5 rounded-2xl bg-gradient-to-r from-amber-500 to-yellow-500 hover:from-amber-400 hover:to-yellow-400 text-stone-950 font-black text-sm transition-all shadow-xl shadow-amber-500/25 cursor-pointer active:scale-95"
            >
              Continue to Episodes Map &rarr;
            </button>
          </div>
        </div>
      ) : (
        /* Active Dialogue Comic Interaction */
        <div className="space-y-4 sm:space-y-5">
          {/* Character Speech Bubble */}
          <div className="p-4 sm:p-5 rounded-2xl bg-stone-900 border border-stone-800 space-y-3 shadow-lg relative">
            <div className="flex items-center justify-between pb-2 border-b border-stone-800/80">
              <div className="flex items-center gap-2.5">
                <span className="text-2xl">{currentDialogue.speakerAvatar}</span>
                <div>
                  <span className="text-xs font-bold text-white">{currentDialogue.speaker}</span>
                  <p className="text-[10px] text-stone-400 font-mono">{episode.character.role}</p>
                </div>
              </div>

              {/* Speak Character's Dialogue */}
              <button
                type="button"
                onClick={() => playKannadaSpeech(currentDialogue.kannadaText, currentDialogue.transliteration, isAjjiSpeed)}
                className="p-2 rounded-xl bg-stone-950 border border-stone-800 hover:border-amber-500 text-amber-400 hover:text-amber-300 flex items-center gap-1.5 text-xs transition-all cursor-pointer active:scale-95"
                title="Listen to dialogue pronunciation"
              >
                <Volume2 className="w-4 h-4" />
                <span className="hidden sm:inline text-[11px] font-semibold">Listen</span>
              </button>
            </div>

            {/* Kannada Script & Transliteration */}
            <div className="space-y-1.5">
              <p className="text-base sm:text-lg font-bold text-amber-300 font-kannada leading-relaxed">
                &ldquo;{currentDialogue.kannadaText}&rdquo;
              </p>
              <p className="text-xs sm:text-sm text-stone-300 font-medium italic">
                {currentDialogue.transliteration}
              </p>
            </div>

            {/* Bridge Translation */}
            <div className="p-2.5 rounded-xl bg-stone-950/80 border border-stone-800/60 text-xs text-stone-400">
              <span className="font-semibold text-stone-300">
                {isHindi ? 'अर्थ (Hindi): ' : 'Meaning: '}
              </span>
              <span className={isHindi ? 'font-devanagari text-stone-200' : 'text-stone-200'}>
                {isHindi ? currentDialogue.hindiTranslation : currentDialogue.englishTranslation}
              </span>
            </div>

            {/* Hint Box (If user unlocked it) */}
            {hintRevealed && (
              <div className="p-3 rounded-xl bg-amber-950/30 border border-amber-500/40 text-xs text-amber-200 space-y-1 animate-in fade-in">
                <div className="flex items-center gap-1 font-bold text-amber-400">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Strategic Bengaluru Tip:</span>
                </div>
                <p>{isHindi ? currentDialogue.hintHi : currentDialogue.hintEn}</p>
              </div>
            )}
          </div>

          {/* Feedback & Phrase Learned Card */}
          {showFeedback && feedbackData && (
            <div className={`p-4 sm:p-5 rounded-2xl border space-y-3 animate-in zoom-in-95 duration-150 ${
              feedbackData.isCorrect
                ? 'bg-emerald-950/40 border-emerald-500/60'
                : 'bg-rose-950/40 border-rose-500/60'
            }`}>
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-2">
                  {feedbackData.isCorrect ? (
                    <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
                  ) : (
                    <XCircle className="w-5 h-5 text-rose-400 shrink-0" />
                  )}
                  <span className="text-xs sm:text-sm font-bold text-white">
                    {feedbackData.isCorrect 
                      ? (isHindi ? feedbackData.feedbackHi : feedbackData.feedbackEn)
                      : (isHindi ? feedbackData.feedbackHi : feedbackData.feedbackEn)}
                  </span>
                </div>

                {feedbackData.isCorrect && (
                  <span className="text-xs font-mono font-bold px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 shrink-0">
                    +{feedbackData.xp} XP
                  </span>
                )}
              </div>

              {/* Phrase Learned Card Breakdown (If correct) */}
              {feedbackData.isCorrect && feedbackData.phraseLearned && (
                <div className="p-3 rounded-xl bg-stone-950 border border-stone-800 space-y-2 text-xs">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-mono text-amber-400 uppercase font-bold flex items-center gap-1">
                      <Sparkles className="w-3 h-3" /> Phrase Mastered
                    </span>
                    <button
                      type="button"
                      onClick={() => onSaveWord(feedbackData.phraseLearned.kannada)}
                      className="text-[11px] text-stone-400 hover:text-amber-300 flex items-center gap-1 cursor-pointer"
                    >
                      <Bookmark className="w-3 h-3" /> Save to Cheat Codes
                    </button>
                  </div>

                  <div className="space-y-1">
                    <div className="text-sm font-bold text-white font-kannada">
                      {feedbackData.phraseLearned.kannada} &bull; <span className="font-sans text-xs text-stone-300 font-normal italic">{feedbackData.phraseLearned.transliteration}</span>
                    </div>
                    <div className="text-stone-300">
                      {isHindi ? feedbackData.phraseLearned.hindi : feedbackData.phraseLearned.english}
                    </div>
                  </div>

                  {feedbackData.phraseLearned.sharedNote && (
                    <div className="p-2 rounded-lg bg-amber-950/30 border border-amber-800/40 text-[11px] text-amber-300 font-medium">
                      💡 {feedbackData.phraseLearned.sharedNote}
                    </div>
                  )}
                </div>
              )}

              {/* Action Buttons: Continue or Retry */}
              <div className="flex justify-end pt-1">
                {feedbackData.isCorrect ? (
                  <button
                    type="button"
                    onClick={handleNextStep}
                    className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs flex items-center gap-1.5 shadow-md shadow-emerald-600/30 cursor-pointer active:scale-95"
                  >
                    <span>{isLastStep ? 'Finish Episode' : 'Next Dialogue'}</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={handleRetryChoice}
                    className="px-4 py-2 rounded-xl bg-stone-800 hover:bg-stone-700 text-stone-200 font-bold text-xs flex items-center gap-1.5 cursor-pointer active:scale-95"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>Try Another Option</span>
                  </button>
                )}
              </div>
            </div>
          )}

          {/* Player Response Choices */}
          {!showFeedback && (
            <div className="space-y-2.5 pt-1">
              <span className="text-xs font-bold text-stone-400 font-mono flex items-center gap-1.5">
                <span>Your Response Choice:</span>
              </span>

              <div className="space-y-2.5">
                {currentDialogue.choices.map((choice, idx) => (
                  <button
                    key={choice.id}
                    type="button"
                    onClick={() => handleSelectChoice(choice)}
                    className="w-full p-3.5 sm:p-4 rounded-2xl bg-stone-900 border border-stone-800 hover:border-amber-500/70 hover:bg-stone-850 text-left transition-all cursor-pointer group active:scale-[0.99] space-y-1.5"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-sm sm:text-base font-bold text-white group-hover:text-amber-300 font-kannada">
                        {choice.kannada}
                      </span>
                      <span className="text-[10px] font-mono text-stone-500 group-hover:text-stone-300">
                        Option #{idx + 1}
                      </span>
                    </div>

                    <p className="text-xs text-stone-400 italic">
                      {choice.transliteration}
                    </p>

                    <div className="text-xs text-stone-300 pt-0.5 border-t border-stone-800/80">
                      <span className="text-stone-400 font-medium">
                        {isHindi ? 'अर्थ: ' : 'Meaning: '}
                      </span>
                      <span className={isHindi ? 'font-devanagari text-amber-200' : 'text-stone-200'}>
                        {isHindi ? choice.hindiMeaning : choice.english}
                      </span>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
