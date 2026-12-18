import React from 'react';
import { motion } from 'framer-motion';
import { 
  Sparkles, 
  AlertTriangle, 
  CheckCircle2, 
  ArrowRight, 
  Lightbulb, 
  Layers,
  Zap,
  ExternalLink
} from 'lucide-react';
import { VisualStory } from '../types';
import { sounds } from '../utils/sound';
import { ComicStoryAnimator } from './ComicStoryAnimator';
import { TopicArchitectureObject } from './TopicArchitectureObject';
import { TopicHeroArtwork } from './TopicHeroArtwork';

interface VisualStoryExplainerProps {
  story: VisualStory;
  topicId: string;
}

export const VisualStoryExplainer: React.FC<VisualStoryExplainerProps> = ({ story, topicId }) => {
  return (
    <div className="space-y-8 my-4">
      {/* 1. Hero Story Banner with Animated Graphic Artwork */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative overflow-hidden rounded-3xl p-6 sm:p-8 bg-gradient-to-br from-amber-500/15 via-orange-500/10 to-amber-950/20 border border-amber-500/30 shadow-2xl shadow-amber-950/30"
      >
        <div className="absolute top-0 right-0 -mr-12 -mt-12 w-64 h-64 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center relative z-10">
          <div className="lg:col-span-7 space-y-4 text-left min-w-0">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/20 border border-amber-500/40 text-amber-300 text-xs font-bold uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5 text-amber-400" /> Story &amp; Intuition First
            </div>
            <h2 className="text-2xl sm:text-3xl xl:text-4xl font-black text-white tracking-tight leading-tight">
              {story.title}
            </h2>
            <p className="text-sm sm:text-base text-amber-200/90 leading-relaxed">
              {story.tagline}
            </p>
            <div className="text-xs sm:text-sm text-slate-300 leading-relaxed italic bg-slate-950/60 p-4 rounded-2xl border border-amber-500/20 shadow-inner">
              "{story.storyScenario}"
            </div>
          </div>

          {/* Illustrated Concept Graphic Artwork */}
          <div className="lg:col-span-5 w-full flex justify-center lg:justify-end">
            <div className="relative w-full max-w-[440px]">
              <div className="absolute -inset-1 bg-gradient-to-tr from-amber-600/25 to-orange-600/25 rounded-3xl blur-2xl animate-pulse" />
              <TopicHeroArtwork topicId={topicId} story={story} />
            </div>
          </div>
        </div>
      </motion.div>

      {/* 2. Interactive Architecture Inspection Object */}
      <div className="rounded-3xl border border-white/10 bg-slate-900/40 p-5 sm:p-6 backdrop-blur-xl space-y-3">
        <div className="flex items-center justify-between pb-3 border-b border-white/5">
          <div className="flex items-center gap-2">
            <span className="p-1.5 rounded-lg bg-amber-500/20 text-amber-300">
              <Layers className="w-4 h-4" />
            </span>
            <span className="text-sm font-bold text-white uppercase tracking-wider font-mono">
              Interactive Architectural Object &amp; JVM Telemetry
            </span>
          </div>
          <span className="text-[10px] font-mono text-amber-300/80 bg-slate-950 px-2 py-0.5 rounded border border-white/10">
            Real-time Telemetry
          </span>
        </div>
        <TopicArchitectureObject topicId={topicId} />
      </div>

      {/* 3. 4-Act Animated Comic Strip Player */}
      <ComicStoryAnimator story={story} topicId={topicId} />

      {/* 4. The Problem vs The Solution Side-by-Side */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left">
        {/* The Problem Without It */}
        <div className="rounded-3xl p-6 bg-slate-900/60 border border-rose-500/25 shadow-xl space-y-4">
          <div className="flex items-center gap-2.5 text-rose-400 font-bold text-base">
            <AlertTriangle className="w-5 h-5 shrink-0" />
            <span>The Anti-Pattern Trap</span>
          </div>
          <div className="rounded-2xl bg-slate-950 p-4 border border-rose-500/20 overflow-x-auto text-xs font-mono custom-scrollbar">
            <pre className="text-rose-200/90 whitespace-pre">{story.theProblemWithoutIt.codeSnippet}</pre>
          </div>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
            {story.theProblemWithoutIt.description}
          </p>
        </div>

        {/* The Solution With Modern Java */}
        <div className="rounded-3xl p-6 bg-slate-900/60 border border-emerald-500/25 shadow-xl space-y-4">
          <div className="flex items-center gap-2.5 text-emerald-400 font-bold text-base">
            <CheckCircle2 className="w-5 h-5 shrink-0" />
            <span>The Modern Java Solution</span>
          </div>
          <div className="rounded-2xl bg-slate-950 p-4 border border-emerald-500/20 overflow-x-auto text-xs font-mono custom-scrollbar">
            <pre className="text-emerald-200/90 whitespace-pre">{story.theSolution.codeSnippet}</pre>
          </div>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
            {story.theSolution.description}
          </p>
        </div>
      </div>

      {/* 5. Real-World Metaphors & Anchors */}
      <div className="rounded-3xl border border-white/10 bg-slate-900/40 p-6 space-y-4 text-left">
        <h3 className="text-base font-bold text-white flex items-center gap-2">
          <Lightbulb className="w-5 h-5 text-amber-400" />
          <span>Real-World Mental Models &amp; Analogies</span>
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {story.realLifeExamples.map((ex, idx) => (
            <div 
              key={idx}
              className="p-4 rounded-2xl bg-slate-950/60 border border-white/5 space-y-2 hover:border-amber-400/40 transition-colors"
            >
              <div className="text-2xl">{ex.icon}</div>
              <h4 className="text-sm font-bold text-white">{ex.title}</h4>
              <p className="text-xs text-slate-300 leading-relaxed">{ex.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
