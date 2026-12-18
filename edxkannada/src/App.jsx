import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { StoryMode } from './components/StoryMode';
import { EpisodePlayer } from './components/EpisodePlayer';
import { ArcadeMode } from './components/ArcadeMode';
import { Phrasebook } from './components/Phrasebook';
import { GrammarAcademy } from './components/GrammarAcademy';
import { PassportModal } from './components/PassportModal';
import { loadUserState, saveUserState, resetUserState } from './utils/storage';
import { CURRICULUM_TIERS } from './data/curriculum';
import { 
  BookOpen, 
  Gamepad2, 
  Compass, 
  Award,
  Sparkles,
  BookA
} from 'lucide-react';
import confetti from 'canvas-confetti';

export const App = () => {
  const [userState, setUserState] = useState(loadUserState);
  const [activeTab, setActiveTab] = useState('story'); // 'story' | 'academy' | 'arcade' | 'phrasebook' | 'passport'
  const [activeEpisodeData, setActiveEpisodeData] = useState(null); // { episode, tier }
  const [isPassportOpen, setIsPassportOpen] = useState(false);

  // Sync state to localStorage
  useEffect(() => {
    saveUserState(userState);
  }, [userState]);

  // Handle Dual Bridge Language Switch (English <-> Hindi)
  const handleLanguageChange = (newLang) => {
    setUserState(prev => ({ ...prev, bridgeLanguage: newLang }));
  };

  // Toggle 0.75x Ajji Speed Mode
  const handleToggleAjjiSpeed = () => {
    setUserState(prev => ({ ...prev, ajjiSpeed: !prev.ajjiSpeed }));
  };

  // Start Episode
  const handleStartEpisode = (episode, tier) => {
    setActiveEpisodeData({ episode, tier });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Complete Episode
  const handleCompleteEpisode = (episodeId, xpEarned) => {
    setUserState(prev => {
      const alreadyCompleted = prev.completedEpisodes.includes(episodeId);
      const updatedEpisodes = alreadyCompleted 
        ? prev.completedEpisodes 
        : [...prev.completedEpisodes, episodeId];

      return {
        ...prev,
        xp: prev.xp + xpEarned,
        completedEpisodes: updatedEpisodes
      };
    });
  };

  // Add XP from Arcade mini-games
  const handleAddXp = (amount) => {
    setUserState(prev => ({ ...prev, xp: prev.xp + amount }));
  };

  // Spend 1 Adjust Maadi Lifeline Token for hints
  const handleSpendLifeline = () => {
    setUserState(prev => ({
      ...prev,
      lifelines: Math.max(0, prev.lifelines - 1)
    }));
  };

  // Toggle saving phrase to Secret Cheat Codes
  const handleToggleSaveWord = (wordId) => {
    setUserState(prev => {
      const isSaved = prev.savedWords.includes(wordId);
      const updated = isSaved 
        ? prev.savedWords.filter(w => w !== wordId) 
        : [...prev.savedWords, wordId];
      return { ...prev, savedWords: updated };
    });
  };

  // Reset Progress
  const handleResetProgress = () => {
    const fresh = resetUserState();
    setUserState(fresh);
    setActiveEpisodeData(null);
  };

  return (
    <div className="min-h-screen bg-stone-950 text-stone-100 flex flex-col font-sans selection:bg-amber-500 selection:text-stone-950 pb-20 sm:pb-12">
      {/* Top Navbar */}
      <Navbar
        userState={userState}
        onLanguageChange={handleLanguageChange}
        onToggleAjjiSpeed={handleToggleAjjiSpeed}
        activeTab={activeTab}
        onTabChange={(tab) => {
          setActiveTab(tab);
          setActiveEpisodeData(null);
        }}
        onOpenPassport={() => setIsPassportOpen(true)}
      />

      {/* Main Container */}
      <main className="flex-1 max-w-6xl w-full mx-auto p-3.5 sm:p-6 lg:p-8">
        {/* If an episode is actively playing */}
        {activeEpisodeData ? (
          <EpisodePlayer
            episode={activeEpisodeData.episode}
            tier={activeEpisodeData.tier}
            bridgeLanguage={userState.bridgeLanguage}
            isAjjiSpeed={userState.ajjiSpeed}
            userState={userState}
            onCompleteEpisode={handleCompleteEpisode}
            onBack={() => setActiveEpisodeData(null)}
            onSaveWord={handleToggleSaveWord}
            onSpendLifeline={handleSpendLifeline}
          />
        ) : (
          /* Primary Tabs */
          <>
            {activeTab === 'story' && (
              <StoryMode
                userState={userState}
                onStartEpisode={handleStartEpisode}
                bridgeLanguage={userState.bridgeLanguage}
              />
            )}

            {activeTab === 'academy' && (
              <GrammarAcademy
                bridgeLanguage={userState.bridgeLanguage}
                isAjjiSpeed={userState.ajjiSpeed}
              />
            )}

            {activeTab === 'arcade' && (
              <ArcadeMode
                bridgeLanguage={userState.bridgeLanguage}
                isAjjiSpeed={userState.ajjiSpeed}
                onAddXp={handleAddXp}
              />
            )}

            {activeTab === 'phrasebook' && (
              <Phrasebook
                bridgeLanguage={userState.bridgeLanguage}
                isAjjiSpeed={userState.ajjiSpeed}
                savedWords={userState.savedWords}
                onToggleSaveWord={handleToggleSaveWord}
              />
            )}

            {activeTab === 'passport' && (
              <div className="max-w-2xl mx-auto py-6">
                <PassportModal
                  isOpen={true}
                  onClose={() => setActiveTab('story')}
                  userState={userState}
                  onResetProgress={handleResetProgress}
                />
              </div>
            )}
          </>
        )}
      </main>

      {/* Passport Modal (When opened via rank badge button) */}
      <PassportModal
        isOpen={isPassportOpen}
        onClose={() => setIsPassportOpen(false)}
        userState={userState}
        onResetProgress={handleResetProgress}
      />

      {/* Mobile Bottom Navigation Bar */}
      <nav className="sm:hidden fixed bottom-0 left-0 right-0 z-40 bg-stone-950/95 backdrop-blur-xl border-t border-stone-800 flex items-center justify-around py-2 px-1">
        <button
          type="button"
          onClick={() => { setActiveTab('story'); setActiveEpisodeData(null); }}
          className={`flex flex-col items-center gap-1 py-1 px-2.5 rounded-xl transition-all cursor-pointer ${
            activeTab === 'story' && !activeEpisodeData
              ? 'text-amber-400 font-bold'
              : 'text-stone-400 hover:text-white'
          }`}
        >
          <BookOpen className="w-4 h-4" />
          <span className="text-[10px]">Story</span>
        </button>

        <button
          type="button"
          onClick={() => { setActiveTab('academy'); setActiveEpisodeData(null); }}
          className={`flex flex-col items-center gap-1 py-1 px-2.5 rounded-xl transition-all cursor-pointer ${
            activeTab === 'academy'
              ? 'text-amber-400 font-bold'
              : 'text-stone-400 hover:text-white'
          }`}
        >
          <BookA className="w-4 h-4" />
          <span className="text-[10px]">Academy</span>
        </button>

        <button
          type="button"
          onClick={() => { setActiveTab('arcade'); setActiveEpisodeData(null); }}
          className={`flex flex-col items-center gap-1 py-1 px-2.5 rounded-xl transition-all cursor-pointer ${
            activeTab === 'arcade'
              ? 'text-amber-400 font-bold'
              : 'text-stone-400 hover:text-white'
          }`}
        >
          <Gamepad2 className="w-4 h-4" />
          <span className="text-[10px]">Arcade</span>
        </button>

        <button
          type="button"
          onClick={() => { setActiveTab('phrasebook'); setActiveEpisodeData(null); }}
          className={`flex flex-col items-center gap-1 py-1 px-2.5 rounded-xl transition-all cursor-pointer ${
            activeTab === 'phrasebook'
              ? 'text-amber-400 font-bold'
              : 'text-stone-400 hover:text-white'
          }`}
        >
          <Compass className="w-4 h-4" />
          <span className="text-[10px]">Phrases</span>
        </button>

        <button
          type="button"
          onClick={() => setIsPassportOpen(true)}
          className="flex flex-col items-center gap-1 py-1 px-2.5 rounded-xl text-stone-400 hover:text-white transition-all cursor-pointer"
        >
          <Award className="w-4 h-4 text-purple-400" />
          <span className="text-[10px]">Passport</span>
        </button>
      </nav>

      {/* Footer */}
      <footer className="mt-auto py-6 border-t border-stone-900 text-center text-xs text-stone-500 space-y-1">
        <p className="font-kannada text-stone-400">
          ಕನ್ನಡ ಕಲಿಯಿರಿ &bull; ನಗು ನಗುತ್ತಾ ಮಾತನಾಡಿ &bull; ನಮ್ಮ ಬೆಂಗಳೂರು
        </p>
        <p>
          EdxKannada &bull; Complete Spoken &amp; Written Kannada &bull; Zero API Keys &bull; edxpro.in
        </p>
      </footer>
    </div>
  );
};

export default App;
