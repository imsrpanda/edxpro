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
  Shield
} from 'lucide-react';
import { VisualStory } from '../types';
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
      {/* 1. Hero Story Banner with 12-Column Balanced Grid */}
      <motion.div 
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative overflow-hidden rounded-3xl p-6 sm:p-8 bg-gradient-to-br from-blue-600/15 via-indigo-600/10 to-slate-950/20 border border-blue-500/30 shadow-2xl shadow-blue-950/30"
      >
        <div className="absolute top-0 right-0 -mr-12 -mt-12 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center relative z-10">
          {/* Left: Text Intuition Content (7 of 12 columns) */}
          <div className="lg:col-span-7 space-y-4 text-left min-w-0">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/20 border border-blue-500/40 text-blue-300 text-xs font-bold uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5 text-blue-400" /> Story &amp; Mental Model First
            </div>
            
            <h2 className="text-2xl sm:text-3xl xl:text-4xl font-black text-white tracking-tight leading-tight">
              {story.title}
            </h2>
            
            <p className="text-sm sm:text-base text-blue-200/90 leading-relaxed">
              {story.tagline}
            </p>
            
            <div className="text-xs sm:text-sm text-slate-300 leading-relaxed italic bg-slate-950/60 p-4 rounded-2xl border border-blue-500/20 shadow-inner">
              "{story.storyScenario}"
            </div>
          </div>

          {/* Right: Artwork / Image Container (5 of 12 columns) */}
          <div className="lg:col-span-5 w-full flex justify-center lg:justify-end">
            <div className="relative w-full max-w-[440px]">
              {/* Outer Pulsing Glow Aura */}
              <div className="absolute -inset-1 bg-gradient-to-tr from-blue-500/25 to-indigo-600/25 rounded-3xl blur-2xl animate-pulse" />
              <TopicHeroArtwork topicId={topicId} story={story} />
            </div>
          </div>
        </div>
      </motion.div>

      {/* 2. Interactive Animated Architecture Object & Diagnostic Stage */}
      <TopicArchitectureObject topicId={topicId} />

      {/* 3. Interactive Animated Comic & Visual Story Stage */}
      <ComicStoryAnimator story={story} topicId={topicId} />

      {/* 4. Section: The Problem Without It */}
      <div className="p-6 rounded-2xl bg-slate-900/80 border border-red-500/30 space-y-4 shadow-xl">
        <div className="flex items-center justify-between flex-wrap gap-2">
          <div className="flex items-center gap-2 text-rose-400 font-bold text-sm tracking-wide uppercase">
            <AlertTriangle className="w-4 h-4" /> 2. The Real-Life Problem Without It
          </div>
          <span className="text-[11px] px-2.5 py-0.5 rounded-full bg-rose-950/80 text-rose-300 border border-rose-500/40 font-mono font-semibold">
            The Untyped Trap
          </span>
        </div>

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

      {/* 5. Section: Enter The Solution Hook */}
      <div className="p-6 rounded-2xl bg-slate-900/80 border border-blue-500/30 space-y-4 shadow-xl">
        <div className="flex items-center justify-between flex-wrap gap-2">
          <div className="flex items-center gap-2 text-blue-400 font-bold text-sm tracking-wide uppercase">
            <CheckCircle2 className="w-4 h-4" /> 3. Enter The Solution — The Type Architecture
          </div>
          <span className="text-[11px] px-2.5 py-0.5 rounded-full bg-blue-950/80 text-blue-300 border border-blue-500/40 font-mono font-semibold">
            TypeScript 5.8+ Standard
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 items-center">
          <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 font-mono text-xs overflow-x-auto text-blue-200/90 leading-relaxed">
            <pre><code>{story.theSolution.codeSnippet}</code></pre>
          </div>

          <div className="p-4 rounded-xl bg-blue-950/30 border border-blue-500/30 text-blue-200 text-xs sm:text-sm leading-relaxed space-y-2">
            <strong className="text-blue-300 flex items-center gap-1.5 font-bold">
              <span>🛡️</span> The Architectural Win:
            </strong>
            <p>{story.theSolution.description}</p>
          </div>
        </div>
      </div>

      {/* 6. Visual Step-by-Step Flow */}
      <div className="p-6 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-4">
        <div className="text-xs font-mono font-bold uppercase tracking-wider text-slate-400 flex items-center gap-2">
          <Layers className="w-4 h-4 text-blue-400" /> 4. How It Works Under The Hood (Step-by-Step)
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {story.visualSteps.map((step, idx) => (
            <div 
              key={idx}
              className="p-4 rounded-xl bg-slate-950/70 border border-slate-800 flex flex-col justify-between space-y-2 relative group hover:border-blue-500/40 transition-colors"
            >
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-mono font-bold text-slate-500 group-hover:text-blue-400 transition-colors">
                  0{idx + 1}
                </span>
                <div className="w-2 h-2 rounded-full bg-blue-400/80" />
              </div>
              <div>
                <h4 className="text-xs font-bold text-white mb-0.5">{step.label}</h4>
                <p className="text-[11px] text-slate-400 leading-snug">{step.sublabel}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 7. Real-Life Production Scenarios */}
      <div className="p-6 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-4">
        <div className="text-xs font-mono font-bold uppercase tracking-wider text-slate-400 flex items-center gap-2">
          <Lightbulb className="w-4 h-4 text-blue-400" /> 5. Real-World Production Battlefields
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {story.realLifeExamples.map((ex, idx) => (
            <div 
              key={idx}
              className="p-4 rounded-xl bg-slate-950/60 border border-slate-800/80 hover:border-slate-700 transition-all space-y-2"
            >
              <div className="text-2xl">{ex.icon}</div>
              <h4 className="text-xs font-bold text-blue-200">{ex.title}</h4>
              <p className="text-[11px] text-slate-400 leading-relaxed">{ex.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* 8. Takeaway Summary Banner */}
      <div className="p-5 rounded-2xl bg-gradient-to-r from-blue-950/40 via-slate-900 to-indigo-950/40 border border-blue-500/30 flex items-center gap-4">
        <div className="w-10 h-10 rounded-xl bg-blue-500/20 border border-blue-400/30 flex items-center justify-center shrink-0 text-blue-300">
          <Shield className="w-5 h-5" />
        </div>
        <div className="space-y-0.5">
          <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-blue-400 block">
            Typer's Production Golden Rule
          </span>
          <p className="text-xs sm:text-sm text-slate-200 font-medium">
            {story.teachingTakeaway}
          </p>
        </div>
      </div>
    </div>
  );
};
