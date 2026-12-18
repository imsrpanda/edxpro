import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Play, 
  Pause, 
  RotateCcw, 
  Zap, 
  CheckCircle2, 
  AlertTriangle, 
  ArrowRight, 
  Layers, 
  Sparkles,
  Shield,
  Eye,
  Radio,
  Cpu,
  Flame,
  ChevronRight,
  ChevronLeft,
  Terminal,
  Globe
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { VisualStory } from '../types';
import { sounds } from '../utils/sound';

interface ComicStoryAnimatorProps {
  story: VisualStory;
  topicId: string;
}

export const ComicStoryAnimator: React.FC<ComicStoryAnimatorProps> = ({ story, topicId }) => {
  const [activeSceneIndex, setActiveSceneIndex] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);

  // Dedicated interactive simulation states for HTML5 scenes
  const [semanticMode, setSemanticMode] = useState<'divSoup' | 'semantic'>('semantic');
  const [dialogState, setDialogState] = useState<'closed' | 'openModal' | 'popover'>('closed');
  const [imgFormat, setImgFormat] = useState<'avif' | 'webp' | 'jpeg'>('avif');
  const [a11yVoiceText, setA11yVoiceText] = useState<string>('Landmark "main" focused via Rotor key (D)');

  // Auto-play timer
  useEffect(() => {
    let timer: ReturnType<typeof setInterval>;
    if (isPlaying) {
      timer = setInterval(() => {
        setActiveSceneIndex(prev => {
          const next = (prev + 1) % 4;
          if (next === 3) {
            sounds.playLevelUp();
            confetti({ particleCount: 35, spread: 60 });
          } else {
            sounds.playSwitch();
          }
          return next;
        });
      }, 4500);
    }
    return () => clearInterval(timer);
  }, [isPlaying]);

  const handleSceneSelect = (idx: number) => {
    sounds.playClick();
    setActiveSceneIndex(idx);
    setIsPlaying(false);
  };

  const handleTogglePlay = () => {
    sounds.playSwitch();
    setIsPlaying(!isPlaying);
  };

  const handleReset = () => {
    sounds.playClick();
    setActiveSceneIndex(0);
    setIsPlaying(false);
    setSemanticMode('semantic');
    setDialogState('closed');
    setImgFormat('avif');
  };

  // Scene metadata
  const scenes = [
    {
      title: 'Scene 1: The Div Soup & Tag Soup Trap',
      subtitle: 'Unlabeled generic containers destroy accessibility, SEO indexing, and browser performance',
      badge: '⚠️ Chaos & Friction',
      color: 'from-rose-500/20 to-red-500/10',
      border: 'border-rose-500/40',
      tag: 'The Problem'
    },
    {
      title: 'Scene 2: WHATWG Living Standard Breakthrough',
      subtitle: 'Native HTML5 primitives provide built-in semantics, keyboard focus, and browser optimizations',
      badge: '💡 The Solution',
      color: 'from-amber-500/20 to-orange-500/10',
      border: 'border-amber-500/40',
      tag: 'HTML5 Standard'
    },
    {
      title: 'Scene 3: Under The Hood: The Browser Engine',
      subtitle: 'Tokenization, Preload Scanner, Accessibility Tree (accname), and Top Layer promotion',
      badge: '⚙️ Blink & Gecko Engine',
      color: 'from-orange-500/20 to-red-500/10',
      border: 'border-orange-500/40',
      tag: 'Engine Architecture'
    },
    {
      title: 'Scene 4: Production-Ready Ship',
      subtitle: '100/100 Lighthouse performance, WCAG AAA accessibility, zero JavaScript overhead',
      badge: '🏆 Production Ship',
      color: 'from-orange-500/20 to-amber-500/10',
      border: 'border-orange-500/40',
      tag: 'Ship to Prod'
    }
  ];

  const currentScene = scenes[activeSceneIndex];

  return (
    <div className="rounded-3xl bg-slate-950/90 border border-slate-800 shadow-2xl overflow-hidden relative">
      {/* Top Theater Header & Controls */}
      <div className="p-4 sm:p-5 bg-gradient-to-r from-slate-900 via-slate-950 to-slate-900 border-b border-slate-800 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-orange-500 to-amber-600 flex items-center justify-center text-slate-950 shadow-lg shadow-orange-500/30">
            <Radio className="w-5 h-5 animate-pulse" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-black uppercase tracking-wider text-orange-400">
                Interactive Animated Comic Theater
              </span>
              <span className="text-[10px] px-2 py-0.5 rounded-full bg-orange-500/20 text-orange-300 font-mono border border-orange-500/30">
                HTML Living Standard
              </span>
            </div>
            <h3 className="text-sm sm:text-base font-bold text-white">
              {story.title}
            </h3>
          </div>
        </div>

        {/* Playback Controls */}
        <div className="flex items-center gap-2">
          <button
            onClick={handleTogglePlay}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all shadow-md ${
              isPlaying 
                ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40' 
                : 'bg-orange-500 hover:bg-orange-400 text-slate-950 shadow-orange-500/20'
            }`}
          >
            {isPlaying ? (
              <>
                <Pause className="w-3.5 h-3.5 fill-current" />
                <span>Pause Auto-Play</span>
              </>
            ) : (
              <>
                <Play className="w-3.5 h-3.5 fill-current" />
                <span>Auto-Play Story</span>
              </>
            )}
          </button>

          <button
            onClick={handleReset}
            className="p-2 rounded-xl bg-slate-800/80 hover:bg-slate-700/80 text-slate-300 hover:text-white border border-slate-700/60 transition-all"
            title="Reset to Scene 1"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* 4 Scene Stepper Pills */}
      <div className="grid grid-cols-2 md:grid-cols-4 p-2.5 sm:p-3 bg-slate-900/60 border-b border-slate-800/80 gap-2">
        {scenes.map((s, idx) => (
          <button
            key={idx}
            onClick={() => handleSceneSelect(idx)}
            className={`p-2 sm:p-2.5 rounded-xl text-left transition-all relative overflow-hidden flex items-center gap-2.5 ${
              activeSceneIndex === idx
                ? 'bg-orange-500/15 border border-orange-500/40 text-orange-300 shadow-md'
                : 'bg-slate-950/40 border border-slate-800/60 text-slate-400 hover:bg-slate-900/60 hover:text-slate-200'
            }`}
          >
            <span className={`w-5 h-5 rounded-lg flex items-center justify-center text-[10px] font-mono font-bold shrink-0 ${
              activeSceneIndex === idx
                ? 'bg-orange-500 text-slate-950'
                : 'bg-slate-800 text-slate-400'
            }`}>
              0{idx + 1}
            </span>
            <div className="min-w-0">
              <span className="text-[10px] uppercase font-bold tracking-wider block opacity-75">
                {s.tag}
              </span>
              <span className="text-xs font-semibold truncate block">
                {s.title.split(':')[1]?.trim() || s.title}
              </span>
            </div>
            {activeSceneIndex === idx && (
              <motion.div
                layoutId="activeSceneIndicator"
                className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-orange-500 to-amber-400"
              />
            )}
          </button>
        ))}
      </div>

      {/* Main Animated Stage Area */}
      <div className="p-5 sm:p-8 min-h-[420px] flex flex-col justify-between relative overflow-hidden">
        {/* Dynamic Scene Visual Content */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeSceneIndex}
            initial={{ opacity: 0, y: 12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.98 }}
            transition={{ duration: 0.35 }}
            className="space-y-6"
          >
            {/* Scene Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-slate-800">
              <div>
                <span className="text-xs font-mono font-bold text-orange-400 uppercase tracking-wider block mb-1">
                  {currentScene.badge}
                </span>
                <h4 className="text-lg sm:text-xl font-black text-white">
                  {currentScene.title}
                </h4>
                <p className="text-xs sm:text-sm text-slate-300 mt-0.5">
                  {currentScene.subtitle}
                </p>
              </div>

              <div className="flex items-center gap-1.5 self-start sm:self-auto">
                <button
                  disabled={activeSceneIndex === 0}
                  onClick={() => handleSceneSelect(Math.max(0, activeSceneIndex - 1))}
                  className="p-1.5 rounded-lg bg-slate-900 border border-slate-800 text-slate-400 hover:text-white disabled:opacity-30 disabled:pointer-events-none transition-all"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <span className="text-xs font-mono text-slate-400 px-2">
                  {activeSceneIndex + 1} / 4
                </span>
                <button
                  disabled={activeSceneIndex === 3}
                  onClick={() => handleSceneSelect(Math.min(3, activeSceneIndex + 1))}
                  className="p-1.5 rounded-lg bg-slate-900 border border-slate-800 text-slate-400 hover:text-white disabled:opacity-30 disabled:pointer-events-none transition-all"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* SCENE 1: The Trap */}
            {activeSceneIndex === 0 && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
                <div className="lg:col-span-6 space-y-4">
                  <div className="p-4 rounded-2xl bg-rose-950/20 border border-rose-500/30 text-rose-200 text-xs sm:text-sm leading-relaxed space-y-2">
                    <div className="flex items-center gap-2 text-rose-400 font-bold uppercase text-xs">
                      <AlertTriangle className="w-4 h-4" />
                      The Div Soup / Modal / Form Failure Mode
                    </div>
                    <p>
                      When developers build components using nested <code className="text-white">&lt;div&gt;</code> tags and custom JavaScript event listeners, the browser engine treats the UI as unstructured text blobs.
                    </p>
                    <ul className="list-disc pl-5 space-y-1 text-xs text-rose-300/80">
                      <li>Screen readers announce every section as generic "group"</li>
                      <li>Keyboard focus easily escapes into background tabs</li>
                      <li>High Cumulative Layout Shift (CLS) from missing image dimensions</li>
                    </ul>
                  </div>

                  <div className="p-4 rounded-2xl bg-slate-900/60 border border-slate-800">
                    <div className="text-xs text-slate-400 mb-2 font-semibold">Test Failure State:</div>
                    <button
                      onClick={() => {
                        sounds.playError();
                        setSemanticMode('divSoup');
                      }}
                      className="w-full py-2 px-3 rounded-xl bg-rose-500/10 hover:bg-rose-500/20 text-rose-300 border border-rose-500/30 text-xs font-mono font-bold flex items-center justify-between transition-all"
                    >
                      <span>Simulate Screen Reader in Div Soup</span>
                      <span className="text-[10px] bg-rose-950 px-2 py-0.5 rounded">Rotor Fails ❌</span>
                    </button>
                  </div>
                </div>

                <div className="lg:col-span-6">
                  <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 font-mono text-xs overflow-x-auto text-rose-200">
                    <div className="text-[10px] text-slate-500 pb-2 border-b border-slate-800 flex justify-between">
                      <span>ANTIPATTERN CODE</span>
                      <span className="text-rose-400">Zero ARIA Semantics</span>
                    </div>
                    <pre className="pt-2"><code>{story.theProblemWithoutIt.codeSnippet}</code></pre>
                  </div>
                </div>
              </div>
            )}

            {/* SCENE 2: The Solution */}
            {activeSceneIndex === 1 && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
                <div className="lg:col-span-6 space-y-4">
                  <div className="p-4 rounded-2xl bg-amber-950/20 border border-amber-500/30 text-amber-200 text-xs sm:text-sm leading-relaxed space-y-2">
                    <div className="flex items-center gap-2 text-amber-400 font-bold uppercase text-xs">
                      <Sparkles className="w-4 h-4" />
                      Standardized WHATWG HTML5 Living Standard
                    </div>
                    <p>
                      Using native elements like <code className="text-white">&lt;main&gt;</code>, <code className="text-white">&lt;dialog&gt;</code>, <code className="text-white">&lt;picture&gt;</code>, and <code className="text-white">popover="auto"</code> gives you rock-solid native accessibility and automatic browser optimizations without custom JavaScript libraries.
                    </p>
                  </div>

                  <div className="p-4 rounded-2xl bg-slate-900/60 border border-slate-800">
                    <div className="text-xs text-slate-400 mb-2 font-semibold">Test Native Primitive:</div>
                    <button
                      onClick={() => {
                        sounds.playSuccess();
                        setSemanticMode('semantic');
                        setA11yVoiceText('Landmark "main" found! Jumped in 1 keypress.');
                      }}
                      className="w-full py-2 px-3 rounded-xl bg-amber-500/10 hover:bg-amber-500/20 text-amber-300 border border-amber-500/30 text-xs font-mono font-bold flex items-center justify-between transition-all"
                    >
                      <span>Enable HTML5 Semantic Landmarks</span>
                      <span className="text-[10px] bg-amber-950 px-2 py-0.5 rounded text-amber-400">AccName Active ✅</span>
                    </button>
                  </div>
                </div>

                <div className="lg:col-span-6">
                  <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 font-mono text-xs overflow-x-auto text-amber-200">
                    <div className="text-[10px] text-slate-500 pb-2 border-b border-slate-800 flex justify-between">
                      <span>MODERN HTML5 PRIMITIVE</span>
                      <span className="text-amber-400">Native Top Layer &amp; A11y</span>
                    </div>
                    <pre className="pt-2"><code>{story.theSolution.codeSnippet}</code></pre>
                  </div>
                </div>
              </div>
            )}

            {/* SCENE 3: Engine Pipeline */}
            {activeSceneIndex === 2 && (
              <div className="space-y-4">
                <div className="p-4 rounded-2xl bg-orange-950/20 border border-orange-500/30 text-orange-200 text-xs sm:text-sm">
                  <span className="font-bold text-orange-400 flex items-center gap-1.5 mb-1">
                    <Cpu className="w-4 h-4" /> Blink &amp; Gecko Rendering Pipeline Execution:
                  </span>
                  Raw bytes &rarr; UTF-8 characters &rarr; HTML Tokenizer &rarr; DOM Tree Node Emission &rarr; Accessibility Tree Computation &rarr; Compositor Top Layer.
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                  {story.visualSteps.map((step, idx) => (
                    <div
                      key={idx}
                      onClick={() => sounds.playClick()}
                      className="p-4 rounded-2xl bg-slate-950 border border-slate-800 hover:border-orange-500/50 hover:bg-slate-900/60 transition-all cursor-pointer group"
                    >
                      <div className="text-[10px] font-mono text-orange-400 font-bold mb-1">
                        PHASE 0{idx + 1}
                      </div>
                      <div className="text-sm font-bold text-white mb-1 group-hover:text-orange-300 transition-colors">
                        {step.label}
                      </div>
                      <div className="text-xs text-slate-400 font-mono">
                        {step.sublabel}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* SCENE 4: Production Ship */}
            {activeSceneIndex === 3 && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
                <div className="lg:col-span-7 space-y-4">
                  <div className="p-4 rounded-2xl bg-gradient-to-r from-orange-950/40 to-amber-950/30 border border-orange-500/40 text-orange-200 text-xs sm:text-sm space-y-2">
                    <div className="flex items-center gap-2 text-orange-400 font-bold uppercase text-xs">
                      <Shield className="w-4 h-4" /> Production Architecture Verification
                    </div>
                    <p className="leading-relaxed">
                      By adopting semantic landmarks, native dialogs, and constraint validation, your web application achieves near-zero bundle weight, instant parsing, and WCAG AAA compliance.
                    </p>
                  </div>

                  <div className="grid grid-cols-3 gap-3 text-center">
                    <div className="p-3 rounded-xl bg-slate-900/80 border border-slate-800">
                      <div className="text-lg font-bold font-mono text-emerald-400">100/100</div>
                      <div className="text-[10px] text-slate-400 uppercase font-semibold">Lighthouse A11y</div>
                    </div>
                    <div className="p-3 rounded-xl bg-slate-900/80 border border-slate-800">
                      <div className="text-lg font-bold font-mono text-orange-400">0.00 CLS</div>
                      <div className="text-[10px] text-slate-400 uppercase font-semibold">Zero Layout Shift</div>
                    </div>
                    <div className="p-3 rounded-xl bg-slate-900/80 border border-slate-800">
                      <div className="text-lg font-bold font-mono text-amber-400">0 KB JS</div>
                      <div className="text-[10px] text-slate-400 uppercase font-semibold">Native Browser Engine</div>
                    </div>
                  </div>
                </div>

                <div className="lg:col-span-5 p-5 rounded-2xl bg-slate-900/60 border border-slate-800 text-center space-y-3">
                  <span className="text-4xl block select-none">🎉</span>
                  <h5 className="text-sm font-bold text-white">
                    Mastery Pattern Mastered!
                  </h5>
                  <p className="text-xs text-slate-300">
                    "{story.teachingTakeaway}"
                  </p>
                  <button
                    onClick={() => {
                      sounds.playLevelUp();
                      confetti({ particleCount: 50, spread: 70 });
                    }}
                    className="px-4 py-2 rounded-xl bg-gradient-to-r from-orange-500 to-amber-500 text-slate-950 font-bold text-xs shadow-lg shadow-orange-500/25 hover:from-orange-400 hover:to-amber-400 transition-all cursor-pointer"
                  >
                    Celebrate Milestone 🚀
                  </button>
                </div>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
};
