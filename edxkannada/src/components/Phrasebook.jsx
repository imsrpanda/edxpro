import React, { useState } from 'react';
import { 
  Volume2, 
  Bookmark, 
  BookmarkCheck, 
  Search, 
  Sparkles, 
  Filter, 
  Compass, 
  Info,
  Check
} from 'lucide-react';
import { PHRASEBOOK_CATEGORIES, PHRASEBOOK_ITEMS } from '../data/phrasebook';
import { playKannadaSpeech } from '../utils/audioSpeech';

export const Phrasebook = ({
  bridgeLanguage,
  isAjjiSpeed,
  savedWords,
  onToggleSaveWord
}) => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [showSavedOnly, setShowSavedOnly] = useState(false);
  const isHindi = bridgeLanguage === 'hindi';

  // Filter items
  const filteredItems = PHRASEBOOK_ITEMS.filter((item) => {
    // Category match
    if (selectedCategory !== 'all' && item.category !== selectedCategory) {
      return false;
    }

    // Saved only filter
    if (showSavedOnly && !savedWords.includes(item.id) && !savedWords.includes(item.kannada)) {
      return false;
    }

    // Search query match
    if (!searchQuery.trim()) return true;
    const q = searchQuery.toLowerCase();
    return (
      item.kannada.toLowerCase().includes(q) ||
      item.transliteration.toLowerCase().includes(q) ||
      item.english.meaning.toLowerCase().includes(q) ||
      item.hindi.meaning.toLowerCase().includes(q) ||
      item.hindi.devanagari.toLowerCase().includes(q)
    );
  });

  return (
    <div className="space-y-6 animate-in fade-in duration-200">
      {/* Banner */}
      <div className="p-5 sm:p-6 rounded-3xl bg-stone-900 border border-stone-800 space-y-3">
        <div className="flex items-center justify-between flex-wrap gap-2">
          <div className="flex items-center gap-2">
            <Compass className="w-5 h-5 text-emerald-400" />
            <h2 className="text-base sm:text-lg font-bold text-white">
              {isHindi ? 'बेंगलुरु सर्वाइवल फ्रेज़बुक' : 'Namma Bengaluru Survival Phrasebook'}
            </h2>
          </div>

          <span className="text-[11px] font-mono text-stone-400">
            {PHRASEBOOK_ITEMS.length} Real Bengaluru Phrases &bull; 4-Layer Breakdown
          </span>
        </div>

        {/* Search & Saved Toggle */}
        <div className="flex items-center gap-2 flex-wrap">
          <div className="flex-1 min-w-[240px] relative">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={isHindi ? "खोजें (जैसे 'adjust', 'दोसा', 'मीटर', 'ಊಟ')..." : "Search phrases (e.g. 'adjust', 'meter', 'dosa', 'oota')..."}
              className="w-full pl-9 pr-4 py-2.5 rounded-xl bg-stone-950 border border-stone-800 text-stone-100 placeholder-stone-500 text-xs focus:outline-none focus:border-emerald-500 font-sans"
            />
            <Search className="w-4 h-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2" />
          </div>

          <button
            type="button"
            onClick={() => setShowSavedOnly(!showSavedOnly)}
            className={`px-3 py-2.5 rounded-xl border text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer ${
              showSavedOnly
                ? 'bg-amber-500 text-stone-950 border-amber-400 shadow-sm'
                : 'bg-stone-950 border-stone-800 text-stone-400 hover:text-white'
            }`}
          >
            {showSavedOnly ? <BookmarkCheck className="w-3.5 h-3.5 fill-current" /> : <Bookmark className="w-3.5 h-3.5" />}
            <span>Secret Cheat Codes ({savedWords.length})</span>
          </button>
        </div>

        {/* Category Pills */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 text-xs custom-scrollbar">
          {PHRASEBOOK_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-3 py-1.5 rounded-xl border text-xs font-semibold cursor-pointer whitespace-nowrap transition-all ${
                selectedCategory === cat.id
                  ? 'bg-emerald-950 border-emerald-500 text-emerald-300 shadow-sm font-bold'
                  : 'bg-stone-950 border-stone-800 text-stone-400 hover:text-white'
              }`}
            >
              <span>{isHindi ? cat.labelHi : cat.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Phrases Grid (Four-Layer Cards) */}
      {filteredItems.length === 0 ? (
        <div className="p-8 text-center text-stone-500 space-y-2">
          <p className="text-sm">No phrases found matching your search.</p>
          <button
            type="button"
            onClick={() => { setSearchQuery(''); setSelectedCategory('all'); setShowSavedOnly(false); }}
            className="text-xs text-amber-400 underline cursor-pointer"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredItems.map((item) => {
            const isSaved = savedWords.includes(item.id) || savedWords.includes(item.kannada);

            return (
              <div
                key={item.id}
                className="p-4 sm:p-5 rounded-2xl bg-stone-900/90 border border-stone-800 hover:border-emerald-500/50 transition-all space-y-3.5 flex flex-col justify-between shadow-md"
              >
                <div className="space-y-2.5">
                  {/* Layer 1: Kannada Script & Audio Button */}
                  <div className="flex items-start justify-between gap-2">
                    <div className="space-y-0.5">
                      <span className="text-[10px] font-mono uppercase text-emerald-400 font-bold px-2 py-0.5 rounded-full bg-emerald-950/80 border border-emerald-800/60 inline-block mb-1">
                        {item.tag}
                      </span>
                      <h3 className="text-xl sm:text-2xl font-black text-amber-300 font-kannada tracking-wide">
                        {item.kannada}
                      </h3>
                    </div>

                    <div className="flex items-center gap-1.5">
                      {/* Audio Button */}
                      <button
                        type="button"
                        onClick={() => playKannadaSpeech(item.kannada, item.transliteration, isAjjiSpeed)}
                        className="p-2 rounded-xl bg-stone-950 border border-stone-800 hover:border-amber-500 text-amber-400 hover:text-amber-300 transition-colors cursor-pointer shadow-sm active:scale-95"
                        title="Listen to phrase (Zero-API Audio)"
                      >
                        <Volume2 className="w-4 h-4" />
                      </button>

                      {/* Bookmark Button */}
                      <button
                        type="button"
                        onClick={() => onToggleSaveWord(item.id)}
                        className={`p-2 rounded-xl border transition-colors cursor-pointer active:scale-95 ${
                          isSaved
                            ? 'bg-amber-950 border-amber-500 text-amber-400'
                            : 'bg-stone-950 border-stone-800 text-stone-500 hover:text-stone-300'
                        }`}
                        title={isSaved ? 'Remove from cheat codes' : 'Save to cheat codes'}
                      >
                        <Bookmark className={`w-4 h-4 ${isSaved ? 'fill-current' : ''}`} />
                      </button>
                    </div>
                  </div>

                  {/* Layer 2: Latin Transliteration */}
                  <p className="text-xs sm:text-sm font-semibold text-stone-300 italic font-mono">
                    {item.transliteration}
                  </p>

                  {/* Layer 3: Bridge Translation & Phonetic Guide */}
                  {isHindi ? (
                    <div className="p-3 rounded-xl bg-stone-950 border border-stone-800/80 space-y-1.5 text-xs font-devanagari">
                      <div className="flex items-center gap-2">
                        <span className="text-amber-400 font-bold">उच्चारण (Phonetic):</span>
                        <span className="text-stone-200 font-bold">{item.hindi.devanagari}</span>
                      </div>
                      <div className="text-stone-300">
                        <strong className="text-stone-400">अर्थ:</strong> {item.hindi.meaning}
                      </div>
                      <div className="text-[11px] text-stone-400">
                        <strong>विच्छेद:</strong> {item.hindi.breakdown}
                      </div>
                      {item.hindi.sharedRoot && (
                        <div className="p-1.5 rounded-lg bg-emerald-950/40 border border-emerald-800/40 text-[11px] text-emerald-300 font-medium font-sans">
                          ⚡ {item.hindi.sharedRoot}
                        </div>
                      )}
                    </div>
                  ) : (
                    <div className="p-3 rounded-xl bg-stone-950 border border-stone-800/80 space-y-1.5 text-xs font-sans">
                      <div className="text-stone-200 font-bold text-sm">
                        {item.english.meaning}
                      </div>
                      <div className="text-stone-400 text-[11px]">
                        <strong>Breakdown:</strong> {item.english.breakdown}
                      </div>
                      <div className="p-1.5 rounded-lg bg-amber-950/30 border border-amber-800/40 text-[11px] text-amber-300/90 leading-relaxed">
                        💡 {item.english.culturalTip}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
