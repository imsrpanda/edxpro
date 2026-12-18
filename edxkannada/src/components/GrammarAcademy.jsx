import React, { useState } from 'react';
import { 
  BookA, 
  Volume2, 
  Sparkles, 
  ArrowRight, 
  Table, 
  CheckCircle2, 
  Layers, 
  HelpCircle,
  Lightbulb,
  Zap,
  Info
} from 'lucide-react';
import { 
  KANNADA_VOWELS, 
  KANNADA_CONSONANTS, 
  KAGUNITHA_SAMPLE 
} from '../data/varnamale';
import { 
  PRONOUNS_DECLENSION, 
  VERB_CONJUGATIONS, 
  QUESTION_WORDS, 
  ESSENTIAL_MODALS 
} from '../data/grammar';
import { playKannadaSpeech } from '../utils/audioSpeech';

export const GrammarAcademy = ({
  bridgeLanguage,
  isAjjiSpeed
}) => {
  const [activeTab, setActiveTab] = useState('alphabet'); // 'alphabet' | 'pronouns' | 'verbs' | 'questions'
  const [alphabetCategory, setAlphabetCategory] = useState('vowels'); // 'vowels' | 'consonants' | 'kagunitha'
  const isHindi = bridgeLanguage === 'hindi';

  return (
    <div className="space-y-6 animate-in fade-in duration-200">
      {/* Academy Banner */}
      <div className="p-5 sm:p-6 rounded-3xl bg-gradient-to-r from-emerald-950/70 via-stone-900 to-amber-950/60 border border-emerald-500/30 space-y-2">
        <div className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs font-mono font-bold">
          <BookA className="w-3.5 h-3.5" />
          <span>ಅಕ್ಷರ &amp; ವ್ಯಾಕರಣ &bull; Complete Script &amp; Grammar Academy</span>
        </div>
        <h2 className="text-xl sm:text-2xl font-black text-white">
          {isHindi ? 'कन्नड़ वर्णमाला, सर्वनाम और व्याकरण' : 'Complete Kannada Alphabet, Pronouns & Verb Conjugations'}
        </h2>
        <p className="text-xs sm:text-sm text-stone-300 leading-relaxed">
          {isHindi 
            ? 'स्वर (ಸ್ವರಗಳು), व्यंजन (ವ್ಯಂಜನಗಳು), कागुणिता (ಬಳ್ಳಿಗಳು), काल (Tenses), और सर्वनाम सीखकर पूर्ण कन्नड़ में महारत हासिल करें।'
            : 'From the 49 letters of the Varnamale and Kagunitha matras to pronouns and 3-tense verb conjugations. Master complete spoken and written Kannada!'}
        </p>
      </div>

      {/* Main Academy Subtabs */}
      <div className="flex items-center gap-2 p-1.5 rounded-2xl bg-stone-900 border border-stone-800 overflow-x-auto custom-scrollbar">
        <button
          type="button"
          onClick={() => setActiveTab('alphabet')}
          className={`flex-1 min-w-[150px] py-2.5 px-3 rounded-xl text-xs font-bold flex items-center justify-center gap-2 transition-all cursor-pointer ${
            activeTab === 'alphabet'
              ? 'bg-amber-500 text-stone-950 shadow-md font-black'
              : 'text-stone-400 hover:text-white hover:bg-stone-800'
          }`}
        >
          <BookA className="w-4 h-4" />
          <span>{isHindi ? 'ವರ್ಣಮಾಲೆ (वर्णमाला)' : 'Varnamale (Alphabet)'}</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('pronouns')}
          className={`flex-1 min-w-[150px] py-2.5 px-3 rounded-xl text-xs font-bold flex items-center justify-center gap-2 transition-all cursor-pointer ${
            activeTab === 'pronouns'
              ? 'bg-amber-500 text-stone-950 shadow-md font-black'
              : 'text-stone-400 hover:text-white hover:bg-stone-800'
          }`}
        >
          <Layers className="w-4 h-4" />
          <span>{isHindi ? 'ಸರ್ವನಾಮ (सर्वनाम)' : 'Pronouns (Cases)'}</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('verbs')}
          className={`flex-1 min-w-[150px] py-2.5 px-3 rounded-xl text-xs font-bold flex items-center justify-center gap-2 transition-all cursor-pointer ${
            activeTab === 'verbs'
              ? 'bg-amber-500 text-stone-950 shadow-md font-black'
              : 'text-stone-400 hover:text-white hover:bg-stone-800'
          }`}
        >
          <Table className="w-4 h-4" />
          <span>{isHindi ? 'ಕ್ರಿಯಾಪದ (क्रिया व काल)' : 'Verbs & 3-Tenses'}</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('questions')}
          className={`flex-1 min-w-[150px] py-2.5 px-3 rounded-xl text-xs font-bold flex items-center justify-center gap-2 transition-all cursor-pointer ${
            activeTab === 'questions'
              ? 'bg-amber-500 text-stone-950 shadow-md font-black'
              : 'text-stone-400 hover:text-white hover:bg-stone-800'
          }`}
        >
          <HelpCircle className="w-4 h-4" />
          <span>{isHindi ? 'ಪ್ರಶ್ನೆ (प्रश्न व Modals)' : 'Questions & Modals'}</span>
        </button>
      </div>

      {/* 1. ALPHABET TAB (Swaragalu, Vyanjanagalu, Kagunitha) */}
      {activeTab === 'alphabet' && (
        <div className="space-y-5">
          {/* Alphabet Sub-category pills */}
          <div className="flex items-center justify-between flex-wrap gap-2">
            <div className="flex items-center gap-1.5 p-1 bg-stone-900 rounded-xl border border-stone-800 text-xs">
              <button
                type="button"
                onClick={() => setAlphabetCategory('vowels')}
                className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer font-bold ${
                  alphabetCategory === 'vowels'
                    ? 'bg-emerald-600 text-white shadow-sm'
                    : 'text-stone-400 hover:text-white'
                }`}
              >
                ಸ್ವರಗಳು (14 Vowels)
              </button>
              <button
                type="button"
                onClick={() => setAlphabetCategory('consonants')}
                className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer font-bold ${
                  alphabetCategory === 'consonants'
                    ? 'bg-emerald-600 text-white shadow-sm'
                    : 'text-stone-400 hover:text-white'
                }`}
              >
                ವ್ಯಂಜನಗಳು (34 Consonants)
              </button>
              <button
                type="button"
                onClick={() => setAlphabetCategory('kagunitha')}
                className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer font-bold ${
                  alphabetCategory === 'kagunitha'
                    ? 'bg-emerald-600 text-white shadow-sm'
                    : 'text-stone-400 hover:text-white'
                }`}
              >
                ಕಾಗುಣಿತ (Matras Matrix)
              </button>
            </div>

            <span className="text-[11px] font-mono text-stone-400">
              Click any card to hear native pronunciation
            </span>
          </div>

          {/* Special Spotlight: The Secret of Retroflex ಳ (La) vs ಲ (la) & Short e/o */}
          <div className="p-4 rounded-2xl bg-amber-950/30 border border-amber-500/30 flex items-start gap-3 text-xs text-amber-200">
            <Lightbulb className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
            <div className="space-y-1">
              <span className="font-bold text-amber-300">
                {isHindi ? 'विशेष उच्चारण रहस्य:' : 'Crucial Pronunciation Pro-Tip:'}
              </span>
              <p className="leading-relaxed">
                {isHindi 
                  ? 'कन्नड़ में दो प्रकार के "ल" होते हैं: "ಲ" (दांतों को छूकर साधारण ल) और "ಳ" (जीभ को तालू पर पीछे मोड़कर ळ, जैसे ಬೆಂಗಳುರು). साथ ही, कन्नड़ में छोटा "ಎ" (e) और लंबा "ಏ" (ae) अलग-अलग अक्षर होते हैं!'
                  : 'Kannada has two distinct L sounds: "ಲ" (dental la as in laddu) and retroflex "ಳ" (curled tongue as in Bengaluru / Makkalu). It also distinguishes short "ಎ" (e as in bed) from long "ಏ" (ae as in late)!'}
              </p>
            </div>
          </div>

          {/* Vowels Grid */}
          {alphabetCategory === 'vowels' && (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
              {KANNADA_VOWELS.map((v) => (
                <div
                  key={v.letter}
                  onClick={() => playKannadaSpeech(v.letter, v.transliteration, isAjjiSpeed)}
                  className="p-4 rounded-2xl bg-stone-900/90 border border-stone-800 hover:border-amber-500 hover:bg-stone-850 transition-all cursor-pointer group space-y-2 flex flex-col justify-between shadow-md active:scale-95"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-3xl sm:text-4xl font-black text-amber-300 font-kannada group-hover:scale-105 transition-transform">
                      {v.letter}
                    </span>
                    <button
                      type="button"
                      className="p-1 rounded-lg bg-stone-950 text-stone-400 group-hover:text-amber-300"
                    >
                      <Volume2 className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="text-xs font-mono font-bold text-emerald-400 flex items-center justify-between pt-1 border-t border-stone-800/80">
                    <span>/{v.transliteration}/</span>
                    <span className="font-devanagari text-stone-300">{v.hindiEquiv}</span>
                  </div>

                  <div className="space-y-0.5 text-[11px]">
                    <div className="font-bold text-stone-200 font-kannada">{v.exampleKn}</div>
                    <div className="text-stone-400">{isHindi ? v.exampleHi : v.exampleEn}</div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Consonants Grid */}
          {alphabetCategory === 'consonants' && (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
              {KANNADA_CONSONANTS.map((c) => (
                <div
                  key={c.letter}
                  onClick={() => playKannadaSpeech(c.letter, c.transliteration, isAjjiSpeed)}
                  className="p-4 rounded-2xl bg-stone-900/90 border border-stone-800 hover:border-emerald-500 hover:bg-stone-850 transition-all cursor-pointer group space-y-2 flex flex-col justify-between shadow-md active:scale-95"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-3xl sm:text-4xl font-black text-emerald-400 font-kannada group-hover:scale-105 transition-transform">
                      {c.letter}
                    </span>
                    <button
                      type="button"
                      className="p-1 rounded-lg bg-stone-950 text-stone-400 group-hover:text-emerald-400"
                    >
                      <Volume2 className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="text-xs font-mono font-bold text-amber-300 flex items-center justify-between pt-1 border-t border-stone-800/80">
                    <span>/{c.transliteration}/</span>
                    <span className="font-devanagari text-stone-300">{c.hindi}</span>
                  </div>

                  <div className="space-y-0.5 text-[11px]">
                    <div className="text-[10px] text-stone-500 font-mono">{c.varga}</div>
                    <div className="font-bold text-stone-200 font-kannada truncate">{c.exampleKn}</div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Kagunitha (Gunithakshara Matras) */}
          {alphabetCategory === 'kagunitha' && (
            <div className="space-y-4">
              <div className="p-3.5 rounded-2xl bg-stone-900 border border-stone-800 text-xs text-stone-300">
                <span className="font-bold text-amber-300">How Kagunitha Works: </span>
                Every consonant combines with 14 vowels to create Gunithakshara syllables (like Barakhadi in Hindi: क, का, कि, की...).
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
                {KAGUNITHA_SAMPLE.map((k) => (
                  <div
                    key={k.sign}
                    onClick={() => playKannadaSpeech(k.sign, k.translit, isAjjiSpeed)}
                    className="p-4 rounded-2xl bg-stone-900 border border-stone-800 hover:border-amber-500 transition-all cursor-pointer group text-center space-y-1.5 shadow-md active:scale-95"
                  >
                    <span className="text-4xl font-black text-amber-300 font-kannada block">
                      {k.sign}
                    </span>
                    <div className="text-xs font-mono font-bold text-emerald-400">
                      /{k.translit}/
                    </div>
                    <div className="text-[10px] text-stone-400 font-mono">
                      {k.name}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* 2. PRONOUNS & CASE DECLENSION TAB */}
      {activeTab === 'pronouns' && (
        <div className="space-y-4">
          <div className="p-4 rounded-2xl bg-stone-900 border border-stone-800 text-xs text-stone-300 leading-relaxed">
            <span className="font-bold text-amber-400">Vibhakti (Case Endings): </span>
            In Kannada, adding suffixes changes pronouns: <strong className="text-white">Naanu</strong> (I) &rarr; <strong className="text-emerald-400">Nanna</strong> (My) &rarr; <strong className="text-amber-400">Nanage</strong> (To me) &rarr; <strong className="text-rose-400">Nanninda</strong> (From me).
          </div>

          <div className="space-y-3">
            {PRONOUNS_DECLENSION.map((p, idx) => (
              <div
                key={idx}
                className="p-4 rounded-2xl bg-stone-900/90 border border-stone-800 space-y-3"
              >
                <div className="flex items-center justify-between pb-2 border-b border-stone-800 flex-wrap gap-2">
                  <div className="flex items-center gap-2">
                    <span className="text-xl font-black text-amber-300 font-kannada">
                      {p.pronounKn}
                    </span>
                    <span className="text-xs font-mono text-stone-400">
                      ({p.pronoun})
                    </span>
                  </div>

                  <span className="text-xs font-bold text-stone-200">
                    {isHindi ? p.hindi : p.english}
                  </span>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs font-mono">
                  <div className="p-2 rounded-xl bg-stone-950 border border-stone-800">
                    <span className="text-[10px] text-stone-500 block">Possessive (My/Your)</span>
                    <span className="font-bold text-amber-300 font-kannada text-xs">{p.possessive}</span>
                  </div>
                  <div className="p-2 rounded-xl bg-stone-950 border border-stone-800">
                    <span className="text-[10px] text-stone-500 block">Dative (To me/you)</span>
                    <span className="font-bold text-emerald-400 font-kannada text-xs">{p.dative}</span>
                  </div>
                  <div className="p-2 rounded-xl bg-stone-950 border border-stone-800">
                    <span className="text-[10px] text-stone-500 block">Accusative (Me/You)</span>
                    <span className="font-bold text-cyan-400 font-kannada text-xs">{p.accusative}</span>
                  </div>
                  <div className="p-2 rounded-xl bg-stone-950 border border-stone-800">
                    <span className="text-[10px] text-stone-500 block">Ablative (From me)</span>
                    <span className="font-bold text-purple-400 font-kannada text-xs">{p.ablative}</span>
                  </div>
                </div>

                {/* Example sentence with Audio */}
                <div className="flex items-center justify-between p-2.5 rounded-xl bg-stone-950/70 border border-stone-800/80 text-xs">
                  <div className="space-y-0.5">
                    <div className="font-kannada font-bold text-stone-200">{p.exampleKn}</div>
                    <div className="text-stone-400 italic text-[11px]">{isHindi ? p.exampleHi : p.exampleEn}</div>
                  </div>
                  <button
                    type="button"
                    onClick={() => playKannadaSpeech(p.exampleKn, '', isAjjiSpeed)}
                    className="p-1.5 rounded-lg bg-stone-900 border border-stone-800 text-amber-400 hover:text-white transition-colors cursor-pointer shrink-0 ml-2"
                  >
                    <Volume2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 3. VERBS & 3-TENSE CONJUGATIONS */}
      {activeTab === 'verbs' && (
        <div className="space-y-4">
          <div className="p-4 rounded-2xl bg-stone-900 border border-stone-800 text-xs text-stone-300">
            <span className="font-bold text-amber-400">Mastering Kannada Verbs: </span>
            In spoken Kannada, verb roots take simple suffixes: <strong className="text-emerald-400">-ide</strong> (Past: did), <strong className="text-amber-400">-thiddeeni</strong> (Present Continuous: doing), and <strong className="text-cyan-400">-theeni</strong> (Future: will do). Polite command adds <strong className="text-purple-400">-i</strong> or <strong className="text-purple-400">-iri</strong> (e.g., Maadi, Banni, Hogi)!
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {VERB_CONJUGATIONS.map((vb) => (
              <div
                key={vb.root}
                className="p-4 sm:p-5 rounded-2xl bg-stone-900/90 border border-stone-800 space-y-3"
              >
                <div className="flex items-center justify-between pb-2 border-b border-stone-800">
                  <div>
                    <span className="text-lg font-black text-amber-300 font-kannada">
                      {vb.verbKn} ({vb.root})
                    </span>
                    <p className="text-xs text-stone-400">{vb.meaning}</p>
                  </div>

                  <button
                    type="button"
                    onClick={() => playKannadaSpeech(vb.verbKn, vb.root, isAjjiSpeed)}
                    className="p-1.5 rounded-lg bg-stone-950 border border-stone-800 text-amber-400 hover:text-white cursor-pointer"
                  >
                    <Volume2 className="w-4 h-4" />
                  </button>
                </div>

                <div className="space-y-1.5 text-xs font-mono">
                  <div className="flex items-center justify-between p-2 rounded-xl bg-stone-950 border border-stone-800/80">
                    <span className="text-stone-400 text-[11px]">Past (भूतकाल):</span>
                    <span className="font-bold text-emerald-400 font-kannada">{vb.past}</span>
                  </div>

                  <div className="flex items-center justify-between p-2 rounded-xl bg-stone-950 border border-stone-800/80">
                    <span className="text-stone-400 text-[11px]">Present Cont (वर्तमान):</span>
                    <span className="font-bold text-amber-400 font-kannada">{vb.presentCont}</span>
                  </div>

                  <div className="flex items-center justify-between p-2 rounded-xl bg-stone-950 border border-stone-800/80">
                    <span className="text-stone-400 text-[11px]">Future (भविष्यकाल):</span>
                    <span className="font-bold text-cyan-400 font-kannada">{vb.futureHabitual}</span>
                  </div>

                  <div className="flex items-center justify-between p-2 rounded-xl bg-stone-950 border border-stone-800/80">
                    <span className="text-stone-400 text-[11px]">Polite Command (आदर):</span>
                    <span className="font-bold text-purple-300 font-kannada">{vb.imperativePolite}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 4. QUESTIONS & MODALS TAB */}
      {activeTab === 'questions' && (
        <div className="space-y-6">
          {/* Question Words Grid */}
          <div className="space-y-3">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <HelpCircle className="w-4 h-4 text-amber-400" />
              <span>Essential Question Words (ಪ್ರಶ್ನಾರ್ಥಕಗಳು)</span>
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3">
              {QUESTION_WORDS.map((q) => (
                <div
                  key={q.word}
                  className="p-3.5 rounded-2xl bg-stone-900 border border-stone-800 space-y-2 hover:border-amber-500/60 transition-all flex flex-col justify-between"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-lg font-black text-amber-300 font-kannada">
                      {q.wordKn}
                    </span>
                    <button
                      type="button"
                      onClick={() => playKannadaSpeech(q.wordKn, q.word, isAjjiSpeed)}
                      className="p-1 rounded-lg bg-stone-950 text-stone-400 hover:text-amber-300 cursor-pointer"
                    >
                      <Volume2 className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <div className="text-xs font-bold text-stone-200">
                    {isHindi ? q.meaningHi : q.meaningEn} ({q.word})
                  </div>

                  <div className="text-[11px] p-2 rounded-xl bg-stone-950 text-stone-400 font-kannada">
                    {q.exampleKn}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Essential Modals & Opposites */}
          <div className="space-y-3 pt-2">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-emerald-400" />
              <span>Crucial Auxiliary Verb Pairs</span>
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {ESSENTIAL_MODALS.map((m, idx) => (
                <div
                  key={idx}
                  className="p-4 rounded-2xl bg-stone-900 border border-stone-800 space-y-2"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-bold text-emerald-300 font-kannada">
                      {m.pair}
                    </span>
                    <button
                      type="button"
                      onClick={() => playKannadaSpeech(m.exampleKn, '', isAjjiSpeed)}
                      className="p-1.5 rounded-lg bg-stone-950 text-stone-400 hover:text-emerald-300 cursor-pointer"
                    >
                      <Volume2 className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <div className="text-xs text-stone-300">
                    {isHindi ? m.meaningHi : m.meaningEn}
                  </div>

                  <div className="p-2.5 rounded-xl bg-stone-950 border border-stone-800 text-xs font-kannada text-amber-200">
                    &ldquo;{m.exampleKn}&rdquo;
                    <div className="text-stone-400 font-sans text-[11px] mt-0.5 italic">
                      {isHindi ? m.exampleHi : m.exampleEn}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
