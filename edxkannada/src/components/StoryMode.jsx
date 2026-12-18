import React from 'react';
import { 
  Play, 
  CheckCircle2, 
  Lock, 
  Sparkles, 
  Award, 
  Zap, 
  Clock, 
  ChevronRight,
  ShieldCheck
} from 'lucide-react';
import { CURRICULUM_TIERS } from '../data/curriculum';

export const StoryMode = ({
  userState,
  onStartEpisode,
  bridgeLanguage
}) => {
  const isHindi = bridgeLanguage === 'hindi';

  return (
    <div className="space-y-6 sm:space-y-8 animate-in fade-in duration-200">
      {/* Banner */}
      <div className="p-5 sm:p-7 rounded-3xl bg-gradient-to-r from-amber-950/70 via-stone-900 to-emerald-950/60 border border-amber-500/30 shadow-2xl relative overflow-hidden">
        <div className="max-w-xl space-y-2 relative z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-mono font-bold">
            <span>🛺 Namma Bengaluru Street Episodes</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-black text-white tracking-tight">
            {isHindi ? 'कहानियों और हास्य के साथ कन्नड़ सीखें' : 'Learn Real Spoken Kannada via Bengaluru Episodes'}
          </h2>
          <p className="text-xs sm:text-sm text-stone-300 leading-relaxed">
            {isHindi 
              ? 'सिल्क बोर्ड के ऑटो वालों से मोलभाव, दर्शनी में गर्मा-गर्म मसाला दोसे का ऑर्डर, और मकान मालिक से सिक्योरिटी डिपॉज़िट बचाने के मज़ेदार एपिसोड्स!'
              : 'From Silk Board auto negotiations and Darshini dosa rushes to landlord deposit face-offs. Laugh, speak, and level up!'}
          </p>
        </div>

        {/* Big subtle background graphic */}
        <div className="absolute right-4 -bottom-6 text-7xl sm:text-9xl opacity-15 pointer-events-none select-none">
          🛺
        </div>
      </div>

      {/* 5-Tier Roadmap Cards */}
      <div className="space-y-6">
        {CURRICULUM_TIERS.map((tier) => {
          return (
            <div 
              key={tier.id}
              className="p-4 sm:p-6 rounded-3xl bg-stone-900/60 border border-stone-800 space-y-4"
            >
              {/* Tier Header */}
              <div className="flex items-center justify-between flex-wrap gap-2 pb-3 border-b border-stone-800">
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 rounded-2xl bg-gradient-to-tr ${tier.color} flex items-center justify-center text-xl shadow-lg shadow-amber-500/10`}>
                    {tier.icon}
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-[11px] font-mono font-bold text-amber-400 uppercase tracking-wider">
                        Tier {tier.tierNumber} &bull; {tier.badge}
                      </span>
                    </div>
                    <h3 className="text-base sm:text-lg font-bold text-white">
                      {isHindi ? tier.titleHi : tier.title}
                    </h3>
                  </div>
                </div>

                <span className="text-xs font-mono text-stone-400 font-medium">
                  {tier.episodes.length} Episode{tier.episodes.length > 1 ? 's' : ''}
                </span>
              </div>

              {/* Episode Cards Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {tier.episodes.map((ep) => {
                  const isCompleted = userState.completedEpisodes.includes(ep.id);

                  return (
                    <div
                      key={ep.id}
                      className={`p-4 sm:p-5 rounded-2xl border transition-all space-y-3 flex flex-col justify-between ${
                        isCompleted
                          ? 'bg-emerald-950/20 border-emerald-500/40 hover:border-emerald-500'
                          : 'bg-stone-950 border-stone-800 hover:border-amber-500/60'
                      }`}
                    >
                      <div className="space-y-2.5">
                        <div className="flex items-start justify-between gap-2">
                          <div className="flex items-center gap-2">
                            <span className="text-2xl">{ep.character.avatar}</span>
                            <div>
                              <span className="text-xs font-bold text-white flex items-center gap-1.5">
                                {isHindi ? ep.titleHi : ep.title}
                              </span>
                              <span className="text-[11px] font-kannada text-amber-300 font-bold">
                                {ep.titleKn}
                              </span>
                            </div>
                          </div>

                          {isCompleted ? (
                            <span className="px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 text-[10px] font-mono font-bold border border-emerald-500/40 flex items-center gap-1 shrink-0">
                              <CheckCircle2 className="w-3 h-3 text-emerald-400" /> Completed
                            </span>
                          ) : (
                            <span className="px-2 py-0.5 rounded-full bg-amber-500/10 text-amber-300 text-[10px] font-mono font-bold border border-amber-500/30 shrink-0">
                              Playable
                            </span>
                          )}
                        </div>

                        <p className="text-xs text-stone-300 line-clamp-2 leading-relaxed">
                          {isHindi ? ep.descriptionHi : ep.description}
                        </p>

                        <div className="flex items-center gap-2 pt-1 text-[11px] font-mono text-stone-400">
                          <span className="px-2 py-0.5 rounded-lg bg-stone-900 border border-stone-800 text-stone-300">
                            ⚙️ {ep.mechanicTitle}
                          </span>
                          <span>&bull;</span>
                          <span>{ep.dialogues.length} dialogues</span>
                        </div>
                      </div>

                      {/* Launch Button */}
                      <div className="pt-3 border-t border-stone-900 flex items-center justify-between">
                        <span className="text-[11px] text-stone-500 font-mono">
                          Character: <strong className="text-stone-300">{ep.character.name}</strong>
                        </span>

                        <button
                          type="button"
                          onClick={() => onStartEpisode(ep, tier)}
                          className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer active:scale-95 ${
                            isCompleted
                              ? 'bg-stone-800 hover:bg-stone-700 text-stone-200'
                              : 'bg-amber-500 hover:bg-amber-400 text-stone-950 shadow-md shadow-amber-500/20 font-black'
                          }`}
                        >
                          <Play className="w-3.5 h-3.5 fill-current" />
                          <span>{isCompleted ? 'Replay Episode' : 'Start Episode'}</span>
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
