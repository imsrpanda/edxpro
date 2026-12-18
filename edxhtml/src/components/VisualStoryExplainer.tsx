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
  Flame,
  Globe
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
        className="relative overflow-hidden rounded-3xl p-6 sm:p-8 bg-gradient-to-br from-orange-500/15 via-amber-500/10 to-slate-950/20 border border-orange-500/30 shadow-2xl shadow-orange-950/30"
      >
        <div className="absolute top-0 right-0 -mr-12 -mt-12 w-64 h-64 bg-orange-500/10 rounded-full blur-3xl pointer-events-none" />
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center relative z-10">
          <div className="lg:col-span-7 space-y-4 text-left min-w-0">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-500/20 border border-orange-500/40 text-orange-300 text-xs font-bold uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5 text-orange-400" /> Story &amp; Intuition First
            </div>
            <h2 className="text-2xl sm:text-3xl xl:text-4xl font-black text-white tracking-tight leading-tight">
              {story.title}
            </h2>
            <p className="text-sm sm:text-base text-orange-200/90 leading-relaxed">
              {story.tagline}
            </p>
            <div className="text-xs sm:text-sm text-slate-300 leading-relaxed italic bg-slate-950/60 p-4 rounded-2xl border border-orange-500/20 shadow-inner">
              "{story.storyScenario}"
            </div>
          </div>

          {/* Meaningful Illustrated Concept Graphic Artwork or 3D Mascot Artwork */}
          <div className="lg:col-span-5 w-full flex justify-center lg:justify-end">
            <div className="relative w-full max-w-[440px]">
              {/* Outer Pulsing Glow Aura */}
              <div className="absolute -inset-1 bg-gradient-to-tr from-orange-500/25 to-amber-600/25 rounded-3xl blur-2xl animate-pulse" />
              <TopicHeroArtwork topicId={topicId} story={story} />
            </div>
          </div>
        </div>
      </motion.div>

      {/* 2. Interactive Animated Architecture Object & D3 Telemetry Stage */}
      <TopicArchitectureObject topicId={topicId} />

      {/* 3. Interactive Animated Comic & Visual Story Stage */}
      <ComicStoryAnimator story={story} topicId={topicId} />

      {/* 3. Section: The Problem Without It */}
      <div className="p-6 rounded-2xl bg-slate-900/80 border border-red-500/30 space-y-4 shadow-xl">
        <div className="flex items-center justify-between flex-wrap gap-2">
          <div className="flex items-center gap-2 text-rose-400 font-bold text-sm tracking-wide uppercase">
            <AlertTriangle className="w-4 h-4" /> 2. The Real-Life Problem Without It
          </div>
          <span className="text-[11px] px-2.5 py-0.5 rounded-full bg-rose-950/80 text-rose-300 border border-rose-500/40 font-mono font-semibold">
            The Architectural Trap
          </span>
        </div>

        {story.problemImageUrl && (
          <div className="relative rounded-2xl overflow-hidden border border-rose-500/40 shadow-xl max-h-80 group">
            <img 
              src={story.problemImageUrl} 
              alt="The Problem Illustration" 
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" 
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-transparent to-transparent" />
            <div className="absolute bottom-3 left-4 text-xs font-mono font-bold text-rose-300 bg-rose-950/90 px-3 py-1 rounded-full border border-rose-500/40 flex items-center gap-1.5 shadow-lg">
              <AlertTriangle className="w-3.5 h-3.5 text-rose-400" /> Visual Chaos: The Problem in Action
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 items-center">
          <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 font-mono text-xs overflow-x-auto text-rose-200/90 leading-relaxed">
            <pre><code>{story.theProblemWithoutIt.codeSnippet}</code></pre>
          </div>

          <div className="p-4 rounded-xl bg-rose-950/30 border border-rose-500/30 text-rose-200 text-xs sm:text-sm leading-relaxed space-y-2">
            <strong className="text-rose-300 flex items-center gap-1.5 font-bold">
              <span>🤦‍♂️</span> Why It Failed:
            </strong>
            <p>{story.theProblemWithoutIt.description}</p>
          </div>
        </div>
      </div>

      {/* 4. Section: Enter The Solution Hook */}
      <div className="p-6 rounded-2xl bg-slate-900/80 border border-orange-500/30 space-y-4 shadow-xl">
        <div className="flex items-center justify-between flex-wrap gap-2">
          <div className="flex items-center gap-2 text-orange-400 font-bold text-sm tracking-wide uppercase">
            <CheckCircle2 className="w-4 h-4" /> 3. Enter The Solution — The Modern Architecture
          </div>
          <span className="text-[11px] px-2.5 py-0.5 rounded-full bg-orange-950/80 text-orange-300 border border-orange-500/40 font-mono font-semibold">
            Clean Native Primitives
          </span>
        </div>

        {story.solutionImageUrl && (
          <div className="relative rounded-2xl overflow-hidden border border-emerald-500/40 shadow-xl max-h-80 group">
            <img 
              src={story.solutionImageUrl} 
              alt="The Solution Illustration" 
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" 
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-transparent to-transparent" />
            <div className="absolute bottom-3 left-4 text-xs font-mono font-bold text-emerald-300 bg-emerald-950/90 px-3 py-1 rounded-full border border-emerald-500/40 flex items-center gap-1.5 shadow-lg">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" /> Clean Structure: The Modern Architecture
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 items-center">
          <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 font-mono text-xs overflow-x-auto text-orange-300 leading-relaxed">
            <pre><code>{story.theSolution.codeSnippet}</code></pre>
          </div>

          <div className="p-4 rounded-xl bg-orange-950/30 border border-orange-500/30 text-orange-200 text-xs sm:text-sm leading-relaxed space-y-2">
            <strong className="text-orange-300 flex items-center gap-1.5 font-bold">
              <span>🪄</span> How It Works In Plain English:
            </strong>
            <p>{story.theSolution.description}</p>
          </div>
        </div>
      </div>

      {/* 5. Section: Visual Step Pipeline */}
      <div className="p-6 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-4 shadow-xl">
        <div className="flex items-center gap-2 text-amber-400 font-bold text-sm tracking-wide uppercase">
          <Layers className="w-4 h-4" /> 4. Step-by-Step Internal Execution Flow
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {story.visualSteps.map((step, idx) => (
            <div
              key={idx}
              onClick={() => sounds.playClick()}
              className="p-4 rounded-xl bg-slate-950 border border-slate-800 relative group hover:border-orange-500/50 hover:bg-slate-900/40 cursor-pointer transition-all"
            >
              <div className="text-[10px] font-mono font-bold text-slate-500 mb-1 flex items-center justify-between">
                <span>STEP 0{idx + 1}</span>
                <span className="text-[9px] text-orange-500 opacity-0 group-hover:opacity-100 transition-opacity">Inspect ➔</span>
              </div>
              <div className="font-bold text-xs sm:text-sm text-slate-100 mb-1">
                {step.label}
              </div>
              <div className="text-xs text-orange-400 font-mono">
                {step.sublabel}
              </div>
              {idx < story.visualSteps.length - 1 && (
                <div className="hidden lg:block absolute -right-2 top-1/2 -translate-y-1/2 z-10 text-slate-600">
                  <ArrowRight className="w-4 h-4" />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* 6. Section: Real-Life Metaphors */}
      <div className="p-6 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-4 shadow-xl">
        <div className="flex items-center gap-2 text-amber-400 font-bold text-sm tracking-wide uppercase">
          <Lightbulb className="w-4 h-4" /> 5. Real-World Metaphors &amp; Mental Models
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {story.realLifeExamples.map((ex, idx) => (
            <div
              key={idx}
              className="p-4 rounded-xl bg-slate-950 border border-slate-800/80 hover:border-amber-500/30 transition-all flex items-start gap-3.5"
            >
              <span className="text-2xl select-none shrink-0 p-2 rounded-lg bg-slate-900">
                {ex.icon}
              </span>
              <div className="space-y-1">
                <h4 className="text-xs sm:text-sm font-bold text-slate-200">
                  {ex.title}
                </h4>
                <p className="text-xs text-slate-400 leading-relaxed">
                  {ex.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 7. Section: Key Architectural Takeaway */}
      <div className="p-5 rounded-2xl bg-gradient-to-r from-orange-950/40 via-amber-950/30 to-slate-950 border border-orange-500/30 text-orange-200 text-xs sm:text-sm flex items-start gap-3.5 shadow-xl">
        <span className="text-2xl shrink-0">💡</span>
        <div className="space-y-1">
          <strong className="text-orange-300 font-bold block">
            Senior Web Platform Architect's Golden Rule:
          </strong>
          <p className="leading-relaxed text-slate-300">
            {story.teachingTakeaway}
          </p>
        </div>
      </div>
    </div>
  );
};
