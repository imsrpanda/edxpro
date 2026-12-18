import React from 'react';
import { 
  Flame, 
  Coins, 
  Languages, 
  Award, 
  Volume2, 
  Sparkles, 
  BookOpen, 
  Gamepad2, 
  Compass, 
  UserCheck,
  Zap,
  Turtle,
  BookA
} from 'lucide-react';
import { getUserRank } from '../data/curriculum';

export const Navbar = ({
  userState,
  onLanguageChange,
  onToggleAjjiSpeed,
  activeTab,
  onTabChange,
  onOpenPassport
}) => {
  const rank = getUserRank(userState.xp);
  const isHindi = userState.bridgeLanguage === 'hindi';

  return (
    <header className="sticky top-0 z-40 w-full backdrop-blur-xl bg-stone-950/90 border-b border-stone-800">
      <div className="max-w-6xl mx-auto px-3 sm:px-6 h-16 flex items-center justify-between gap-2 sm:gap-4">
        {/* Brand Logo & Bengaluru Badge */}
        <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
          <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-2xl bg-gradient-to-tr from-amber-500 via-yellow-500 to-emerald-600 p-0.5 shadow-lg shadow-amber-500/20">
            <div className="w-full h-full bg-stone-950 rounded-[14px] flex items-center justify-center text-lg sm:text-xl">
              🛺
            </div>
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="font-extrabold text-base sm:text-lg tracking-tight text-white">
                Edx<span className="text-amber-400">Kannada</span>
              </span>
              <span className="text-[10px] font-mono px-1.5 py-0.5 rounded-full bg-amber-500/10 text-amber-300 font-bold border border-amber-500/30 hidden xs:inline-block">
                ಬೆಂಗಳೂರು
              </span>
            </div>
            <p className="text-[10px] sm:text-[11px] text-stone-400 font-medium hidden sm:block">
              {isHindi ? 'हिन्दी और अंग्रेजी से सीखें सम्पूर्ण कन्नड़' : 'Master Complete Kannada: Script, Grammar & Bengaluru Stories'}
            </p>
          </div>
        </div>

        {/* Center: Live Stats (Rank, Streak, XP, Tokens) */}
        <div className="flex items-center gap-1.5 sm:gap-3">
          {/* Rank Badge Button */}
          <button
            type="button"
            onClick={onOpenPassport}
            className="px-2.5 py-1 rounded-xl bg-stone-900 border border-stone-800 hover:border-amber-500/50 flex items-center gap-1.5 transition-all cursor-pointer text-xs group"
            title="View Bengaluru Passport & Rank Progress"
          >
            <span className="text-sm">{rank.avatar}</span>
            <div className="text-left hidden md:block">
              <div className="text-[10px] text-stone-400 leading-none">Rank</div>
              <div className="text-[11px] font-bold text-amber-300 truncate max-w-[120px]">
                {isHindi ? rank.titleHi : rank.title}
              </div>
            </div>
          </button>

          {/* XP Coin Badge */}
          <div className="px-2.5 py-1 rounded-xl bg-amber-950/40 border border-amber-800/60 text-amber-300 text-xs font-mono font-bold flex items-center gap-1.5 shadow-sm">
            <Zap className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
            <span>{userState.xp}</span>
            <span className="text-[10px] text-amber-500 hidden sm:inline">XP</span>
          </div>

          {/* Streak Flame */}
          <div className="px-2 sm:px-2.5 py-1 rounded-xl bg-orange-950/40 border border-orange-800/60 text-orange-300 text-xs font-mono font-bold flex items-center gap-1" title={`${userState.streak} Day Streak`}>
            <Flame className="w-3.5 h-3.5 text-orange-400 fill-orange-400 animate-pulse" />
            <span>{userState.streak}</span>
          </div>

          {/* Adjust Maadi Lifeline Tokens */}
          <div 
            className="px-2 py-1 rounded-xl bg-emerald-950/40 border border-emerald-800/60 text-emerald-300 text-xs font-mono font-bold hidden sm:flex items-center gap-1"
            title="Adjust Maadi Lifeline Tokens"
          >
            <Coins className="w-3.5 h-3.5 text-emerald-400" />
            <span>{userState.lifelines}</span>
          </div>
        </div>

        {/* Right Controls: Bridge Language Toggle & Ajji Speed Toggle */}
        <div className="flex items-center gap-1.5 sm:gap-2">
          {/* Ajji Speed (0.75x Slow Audio) Toggle */}
          <button
            type="button"
            onClick={onToggleAjjiSpeed}
            className={`p-1.5 sm:px-2.5 sm:py-1 rounded-xl border text-xs font-medium flex items-center gap-1.5 transition-all cursor-pointer ${
              userState.ajjiSpeed
                ? 'bg-amber-500 text-stone-950 border-amber-400 font-bold shadow-md shadow-amber-500/20'
                : 'bg-stone-900 border-stone-800 text-stone-400 hover:text-white'
            }`}
            title="Ajji Speed: 0.75x slow audio playback for tricky retroflex sounds (ಳ, ಣ)"
          >
            <Turtle className="w-3.5 h-3.5 shrink-0" />
            <span className="hidden lg:inline text-[11px]">
              {userState.ajjiSpeed ? '👵 Ajji 0.75x' : 'Speed: 1x'}
            </span>
          </button>

          {/* Dual Bridge Language Switcher (English <-> Hindi) */}
          <div className="flex items-center p-0.5 rounded-xl bg-stone-900 border border-stone-800 text-xs font-bold">
            <button
              type="button"
              onClick={() => onLanguageChange('english')}
              className={`px-2 py-1 rounded-lg transition-all cursor-pointer flex items-center gap-1 ${
                userState.bridgeLanguage === 'english'
                  ? 'bg-amber-500 text-stone-950 shadow-sm font-extrabold'
                  : 'text-stone-400 hover:text-white'
              }`}
            >
              <span>🇬🇧</span>
              <span className="hidden sm:inline">English</span>
            </button>
            <button
              type="button"
              onClick={() => onLanguageChange('hindi')}
              className={`px-2 py-1 rounded-lg transition-all cursor-pointer flex items-center gap-1 ${
                userState.bridgeLanguage === 'hindi'
                  ? 'bg-amber-500 text-stone-950 shadow-sm font-extrabold font-devanagari'
                  : 'text-stone-400 hover:text-white font-devanagari'
              }`}
            >
              <span>🇮🇳</span>
              <span>हिन्दी</span>
            </button>
          </div>
        </div>
      </div>

      {/* Primary Tab Navigation Bar */}
      <nav className="max-w-6xl mx-auto px-3 sm:px-6 flex items-center gap-1 overflow-x-auto border-t border-stone-900 text-xs font-semibold py-1.5 custom-scrollbar">
        <button
          type="button"
          onClick={() => onTabChange('story')}
          className={`px-3 py-1.5 rounded-xl flex items-center gap-1.5 whitespace-nowrap transition-all cursor-pointer ${
            activeTab === 'story'
              ? 'bg-amber-500/15 text-amber-300 border border-amber-500/40 font-bold'
              : 'text-stone-400 hover:text-white hover:bg-stone-900'
          }`}
        >
          <BookOpen className="w-3.5 h-3.5" />
          <span>{isHindi ? '📖 स्टोरी मोड (15 एपिसोड)' : '📖 Story Mode (15 Episodes)'}</span>
        </button>

        <button
          type="button"
          onClick={() => onTabChange('academy')}
          className={`px-3 py-1.5 rounded-xl flex items-center gap-1.5 whitespace-nowrap transition-all cursor-pointer ${
            activeTab === 'academy'
              ? 'bg-amber-500/15 text-amber-300 border border-amber-500/40 font-bold'
              : 'text-stone-400 hover:text-white hover:bg-stone-900'
          }`}
        >
          <BookA className="w-3.5 h-3.5 text-emerald-400" />
          <span>{isHindi ? '🏛️ वर्णमाला व व्याकरण' : '🏛️ Script & Grammar Academy'}</span>
        </button>

        <button
          type="button"
          onClick={() => onTabChange('arcade')}
          className={`px-3 py-1.5 rounded-xl flex items-center gap-1.5 whitespace-nowrap transition-all cursor-pointer ${
            activeTab === 'arcade'
              ? 'bg-amber-500/15 text-amber-300 border border-amber-500/40 font-bold'
              : 'text-stone-400 hover:text-white hover:bg-stone-900'
          }`}
        >
          <Gamepad2 className="w-3.5 h-3.5 text-yellow-400" />
          <span>{isHindi ? '🎮 चाय ब्रेक आर्केड' : '🎮 Chai Break Arcade'}</span>
        </button>

        <button
          type="button"
          onClick={() => onTabChange('phrasebook')}
          className={`px-3 py-1.5 rounded-xl flex items-center gap-1.5 whitespace-nowrap transition-all cursor-pointer ${
            activeTab === 'phrasebook'
              ? 'bg-amber-500/15 text-amber-300 border border-amber-500/40 font-bold'
              : 'text-stone-400 hover:text-white hover:bg-stone-900'
          }`}
        >
          <Compass className="w-3.5 h-3.5 text-cyan-400" />
          <span>{isHindi ? '📚 सर्वाइवल फ्रेज़बुक' : '📚 Survival Phrasebook'}</span>
        </button>

        <button
          type="button"
          onClick={() => onTabChange('passport')}
          className={`px-3 py-1.5 rounded-xl flex items-center gap-1.5 whitespace-nowrap transition-all cursor-pointer ${
            activeTab === 'passport'
              ? 'bg-amber-500/15 text-amber-300 border border-amber-500/40 font-bold'
              : 'text-stone-400 hover:text-white hover:bg-stone-900'
          }`}
        >
          <Award className="w-3.5 h-3.5 text-purple-400" />
          <span>{isHindi ? '🏆 पासपोर्ट' : '🏆 Passport'}</span>
        </button>
      </nav>
    </header>
  );
};
