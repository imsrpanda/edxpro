import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Sparkles, 
  AlertTriangle, 
  CheckCircle2, 
  ArrowDown, 
  Lightbulb, 
  Play, 
  RotateCcw, 
  Flame, 
  Layers,
  Zap,
  ShoppingBag,
  ExternalLink
} from 'lucide-react';
import { VisualStory } from '../types';
import { sounds } from '../utils/sound';
import confetti from 'canvas-confetti';
import { ComicStoryAnimator } from './ComicStoryAnimator';
import { TopicArchitectureObject } from './TopicArchitectureObject';
import { TopicHeroArtwork } from './TopicHeroArtwork';

interface VisualStoryExplainerProps {
  story: VisualStory;
  topicId: string;
}

export const VisualStoryExplainer: React.FC<VisualStoryExplainerProps> = ({ story, topicId }) => {
  // Mini interactive state for Biryani Shop
  const [biryaniStock, setBiryaniStock] = useState<number>(10);
  const [biryaniOrders, setBiryaniOrders] = useState<number>(0);
  const [biryaniMessage, setBiryaniMessage] = useState<string>('Fresh biryani available! 🍲');

  // Mini interactive state for Microwave Pizza (Declarative vs Imperative)
  const [pizzaTimer, setPizzaTimer] = useState<number>(0);
  const [isPizzaBaking, setIsPizzaBaking] = useState<boolean>(false);
  const [pizzaDone, setPizzaDone] = useState<boolean>(false);

  // Mini interactive state for Xerox Copy (Immutability)
  const [contractOriginal, setContractOriginal] = useState<string>('Original Price: $100');
  const [contractCopy, setContractCopy] = useState<string | null>(null);

  // Handle Biryani Order
  const handleOrderBiryani = () => {
    if (biryaniStock > 0) {
      sounds.playSuccess();
      const nextStock = biryaniStock - 1;
      const nextOrders = biryaniOrders + 1;
      setBiryaniStock(nextStock);
      setBiryaniOrders(nextOrders);

      if (nextStock === 0) {
        setBiryaniMessage('Sorry! Sold out 😭 All pots empty!');
        sounds.playError();
      } else {
        setBiryaniMessage(`Order served! ${nextStock} plates left in the giant pot.`);
      }

      if (nextOrders === 1 || nextStock === 0) {
        confetti({
          particleCount: 40,
          spread: 60,
          origin: { y: 0.7 }
        });
      }
    } else {
      sounds.playError();
    }
  };

  const handleResetBiryani = () => {
    sounds.playClick();
    setBiryaniStock(10);
    setBiryaniOrders(0);
    setBiryaniMessage('Fresh biryani available! 🍲');
  };

  // Handle Pizza Cook
  const handleBakePizza = () => {
    sounds.playSuccess();
    setIsPizzaBaking(true);
    setPizzaDone(false);
    setPizzaTimer(3);
    const interval = setInterval(() => {
      setPizzaTimer(prev => {
        if (prev <= 1) {
          clearInterval(interval);
          setIsPizzaBaking(false);
          setPizzaDone(true);
          sounds.playLevelUp();
          confetti({ particleCount: 50, spread: 70 });
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  };

  return (
    <div className="space-y-8 my-4">
      {/* 1. Hero Story Banner with Animated Graphic Artwork */}
      <motion.div 
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative overflow-hidden rounded-3xl p-6 sm:p-8 bg-gradient-to-br from-cyan-500/15 via-blue-500/10 to-indigo-950/20 border border-cyan-500/30 shadow-2xl shadow-cyan-950/30"
      >
        <div className="absolute top-0 right-0 -mr-12 -mt-12 w-64 h-64 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center relative z-10">
          <div className="lg:col-span-7 space-y-4 text-left min-w-0">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/20 border border-cyan-500/40 text-cyan-300 text-xs font-bold uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5 text-cyan-400" /> Story &amp; Intuition First
            </div>
            <h2 className="text-2xl sm:text-3xl xl:text-4xl font-black text-white tracking-tight leading-tight">
              {story.title}
            </h2>
            <p className="text-sm sm:text-base text-cyan-200/90 leading-relaxed">
              {story.tagline}
            </p>
            <div className="text-xs sm:text-sm text-slate-300 leading-relaxed italic bg-slate-950/60 p-4 rounded-2xl border border-cyan-500/20 shadow-inner">
              "{story.storyScenario}"
            </div>
          </div>

          {/* Meaningful Illustrated Concept Graphic Artwork or 3D Mascot Artwork */}
          <div className="lg:col-span-5 w-full flex justify-center lg:justify-end">
            <div className="relative w-full max-w-[440px]">
              {/* Outer Pulsing Glow Aura */}
              <div className="absolute -inset-1 bg-gradient-to-tr from-cyan-500/25 to-blue-600/25 rounded-3xl blur-2xl animate-pulse" />
              <TopicHeroArtwork topicId={topicId} story={story} />
            </div>
          </div>
        </div>
      </motion.div>

      {/* 2. Interactive Animated Architecture Object & D3 Telemetry Stage */}
      <TopicArchitectureObject topicId={topicId} />

      {/* 3. Interactive Animated Comic & Architecture Stage */}
      <ComicStoryAnimator story={story} topicId={topicId} />

      {/* 3. Section: The Problem Without It */}
      <div className="p-6 rounded-2xl bg-slate-900/80 border border-red-500/30 space-y-4 shadow-xl">
        <div className="flex items-center justify-between flex-wrap gap-2">
          <div className="flex items-center gap-2 text-rose-400 font-bold text-sm tracking-wide uppercase">
            <AlertTriangle className="w-4 h-4" /> 2. The Real-Life Problem Without It
          </div>
          <span className="text-[11px] px-2.5 py-0.5 rounded-full bg-rose-950/80 text-rose-300 border border-rose-500/40 font-mono font-semibold">
            The Silent Failure
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 items-center">
          <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 font-mono text-xs overflow-x-auto text-rose-200/90 leading-relaxed">
            <pre><code>{story.theProblemWithoutIt.codeSnippet}</code></pre>
          </div>

          <div className="p-4 rounded-xl bg-rose-950/30 border border-rose-500/30 text-rose-200 text-xs sm:text-sm leading-relaxed space-y-2">
            <strong className="text-rose-300 flex items-center gap-1.5 font-bold">
              <span>😂</span> The Hilarious Bug:
            </strong>
            <p>{story.theProblemWithoutIt.description}</p>
          </div>
        </div>
      </div>

      {/* 4. Section: Enter The Solution Hook */}
      <div className="p-6 rounded-2xl bg-slate-900/80 border border-emerald-500/30 space-y-4 shadow-xl">
        <div className="flex items-center justify-between flex-wrap gap-2">
          <div className="flex items-center gap-2 text-emerald-400 font-bold text-sm tracking-wide uppercase">
            <CheckCircle2 className="w-4 h-4" /> 3. Enter The Solution — The Magic Manager
          </div>
          <span className="text-[11px] px-2.5 py-0.5 rounded-full bg-emerald-950/80 text-emerald-300 border border-emerald-500/40 font-mono font-semibold">
            Deterministic Sync
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 items-center">
          <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 font-mono text-xs overflow-x-auto text-emerald-300 leading-relaxed">
            <pre><code>{story.theSolution.codeSnippet}</code></pre>
          </div>

          <div className="p-4 rounded-xl bg-emerald-950/30 border border-emerald-500/30 text-emerald-200 text-xs sm:text-sm leading-relaxed space-y-2">
            <strong className="text-emerald-300 flex items-center gap-1.5 font-bold">
              <span>🪄</span> How It Works In Plain English:
            </strong>
            <p>{story.theSolution.description}</p>
          </div>
        </div>
      </div>

      {/* 5. Interactive Micro-Simulator */}
      {(topicId === 'usestate-and-batching' || story.title.includes('Biryani')) && (
        <motion.div 
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          className="p-6 rounded-2xl bg-gradient-to-b from-slate-900 via-slate-900/90 to-slate-950 border border-cyan-500/30 space-y-5 shadow-2xl"
        >
          <div className="flex items-center justify-between flex-wrap gap-2 border-b border-slate-800 pb-3">
            <div className="flex items-center gap-2 text-cyan-400 font-bold text-sm">
              <Play className="w-4 h-4 fill-cyan-400" /> 4. Hands-On Sandbox: Panda's Biryani Counter 🍛
            </div>
            <span className={`px-2.5 py-0.5 rounded-full text-[11px] font-mono font-bold uppercase tracking-wider ${
              biryaniStock > 0 ? 'bg-emerald-950 border border-emerald-500/40 text-emerald-300' : 'bg-rose-950 border border-rose-500/40 text-rose-300 animate-pulse'
            }`}>
              {biryaniStock > 0 ? 'OPEN FOR ORDERS' : 'SOLD OUT!'}
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-center">
            <div className="p-4 rounded-xl bg-slate-950 border border-slate-800">
              <span className="text-[10px] font-mono uppercase text-slate-400 tracking-wider">Live Display Board</span>
              <div className="text-4xl sm:text-5xl my-2">🍛</div>
              <div className="text-xs text-slate-400">{biryaniMessage}</div>
            </div>

            <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 flex flex-col justify-center">
              <span className="text-[10px] font-mono uppercase text-slate-400 tracking-wider">Current Stock (State)</span>
              <div className={`text-3xl sm:text-4xl font-extrabold my-1 ${biryaniStock > 0 ? 'text-emerald-400' : 'text-rose-400'}`}>
                {biryaniStock} {biryaniStock === 1 ? 'Plate' : 'Plates'}
              </div>
              <span className="text-[11px] text-slate-500">const [stock, setStock] = useState(10)</span>
            </div>

            <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 flex flex-col justify-center">
              <span className="text-[10px] font-mono uppercase text-slate-400 tracking-wider">Total Orders Served</span>
              <div className="text-3xl sm:text-4xl font-extrabold my-1 text-cyan-400">
                {biryaniOrders}
              </div>
              <span className="text-[11px] text-slate-500">const [orders, setOrders] = useState(0)</span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <button
              onClick={handleOrderBiryani}
              disabled={biryaniStock === 0}
              className={`flex-1 py-3 px-5 rounded-xl font-bold text-sm transition-all flex items-center justify-center gap-2 shadow-lg ${
                biryaniStock > 0 
                  ? 'bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-slate-950 shadow-emerald-500/20 active:scale-95' 
                  : 'bg-slate-800 text-slate-500 cursor-not-allowed'
              }`}
            >
              🍽️ Order 1 Plate of Hot Biryani
            </button>

            <button
              onClick={handleResetBiryani}
              className="py-3 px-4 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold flex items-center gap-1.5 transition-colors border border-slate-700"
            >
              <RotateCcw className="w-3.5 h-3.5" /> Refill Pot (Reset)
            </button>
          </div>
          <p className="text-[11px] text-slate-400 text-center">
            Notice: Clicking the button triggers <code className="text-cyan-300">setStock</code> $\rightarrow$ React notifies the shopkeeper $\rightarrow$ the display updates automatically!
          </p>
        </motion.div>
      )}

      {/* 6. The Concept in One Visual Comic Flow */}
      <div className="p-6 rounded-2xl bg-slate-900/80 border border-indigo-500/30 space-y-6 shadow-xl">
        <div className="flex items-center justify-between flex-wrap gap-2">
          <div className="flex items-center gap-2 text-indigo-400 font-bold text-sm tracking-wide uppercase">
            <Layers className="w-4 h-4" /> 5. The Mental Model in One Visual Flow
          </div>
          <span className="text-[11px] px-2.5 py-0.5 rounded-full bg-indigo-950/80 text-indigo-300 border border-indigo-500/40 font-mono font-semibold">
            Comic Pipeline
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-3 relative">
          {story.visualSteps.map((step, idx) => (
            <React.Fragment key={idx}>
              <motion.div 
                whileHover={{ scale: 1.02 }}
                onClick={() => sounds.playClick()}
                className={`p-4 rounded-xl border flex flex-col justify-center text-center space-y-1 relative cursor-pointer transition-all ${
                  step.accent === 'green' 
                    ? 'bg-emerald-950/40 border-emerald-500/40 text-emerald-200'
                    : step.accent === 'blue'
                    ? 'bg-cyan-950/40 border-cyan-500/40 text-cyan-200'
                    : step.accent === 'purple'
                    ? 'bg-purple-950/40 border-purple-500/40 text-purple-200'
                    : 'bg-amber-950/40 border-amber-500/40 text-amber-200'
                }`}
              >
                <div className="text-[10px] font-mono uppercase tracking-wider opacity-75">
                  Step {idx + 1}
                </div>
                <div className="text-sm font-extrabold">{step.label}</div>
                <div className="text-xs font-mono opacity-90">{step.sublabel}</div>
              </motion.div>
              {idx < story.visualSteps.length - 1 && (
                <div className="hidden md:flex items-center justify-center -mx-2 text-slate-500 pointer-events-none">
                  <span className="text-lg">➔</span>
                </div>
              )}
            </React.Fragment>
          ))}
        </div>
      </div>

      {/* 7. Where Else Can You Use This? (4 Real-Life Everyday Cases) */}
      <div className="p-6 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-4 shadow-xl">
        <div className="flex items-center justify-between flex-wrap gap-2">
          <div className="flex items-center gap-2 text-cyan-400 font-bold text-sm tracking-wide uppercase">
            <ShoppingBag className="w-4 h-4" /> 6. Where You Will Use This Daily in Real Apps
          </div>
          <span className="text-[11px] px-2.5 py-0.5 rounded-full bg-slate-800 text-slate-300 font-mono font-semibold">
            Industry Patterns
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
          {story.realLifeExamples.map((item, idx) => (
            <motion.div
              key={idx}
              whileHover={{ y: -3 }}
              className="p-4 rounded-xl bg-slate-950/60 border border-slate-800 hover:border-cyan-500/40 transition-colors space-y-2"
            >
              <div className="text-3xl">{item.icon}</div>
              <div className="text-xs font-bold text-white">{item.title}</div>
              <p className="text-[11px] text-slate-400 leading-relaxed">
                {item.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* 8. Golden Teaching Takeaway */}
      <div className="p-5 rounded-2xl bg-gradient-to-r from-amber-500/20 via-amber-600/10 to-orange-500/20 border-l-4 border-l-amber-400 border border-amber-500/30 text-amber-200 space-y-1.5 shadow-lg">
        <div className="flex items-center gap-2 text-amber-300 font-bold text-xs uppercase tracking-wider">
          <Lightbulb className="w-4 h-4 text-amber-400" /> Senior Architect's Golden Rule 💡
        </div>
        <p className="text-xs sm:text-sm text-slate-200 leading-relaxed font-medium">
          {story.teachingTakeaway}
        </p>
      </div>
    </div>
  );
};
