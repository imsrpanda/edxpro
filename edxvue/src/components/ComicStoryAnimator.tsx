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
  RefreshCw,
  Eye,
  Radio,
  Cpu,
  Flame,
  Lock,
  Unlock,
  Terminal,
  Activity,
  ChevronRight,
  ChevronLeft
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

  // Dedicated interactive simulation states for Vue scenes
  // 1. Reactivity Proxy state
  const [refCount, setRefCount] = useState<number>(5);
  const [proxyPulse, setProxyPulse] = useState<boolean>(false);
  const [destructureBroken, setDestructureBroken] = useState<boolean>(false);

  // 2. Options vs Script Setup state
  const [setupMode, setSetupMode] = useState<'options' | 'scriptSetup'>('scriptSetup');

  // 3. Provide / Inject Conduit state
  const [injectedTheme, setInjectedTheme] = useState<'emerald' | 'teal' | 'navy'>('emerald');

  // 4. KeepAlive & Teleport state
  const [activeTab, setActiveTab] = useState<'form' | 'settings'>('form');
  const [formInput, setFormInput] = useState<string>('Vue 3 Masterclass Student');
  const [teleportOpen, setTeleportOpen] = useState<boolean>(false);

  // 5. Pinia Store state
  const [piniaItems, setPiniaItems] = useState<{ id: string; name: string; price: number }[]>([
    { id: '1', name: 'Vue 3 T-Shirt', price: 25 },
    { id: '2', name: 'Pinia Sticker Pack', price: 10 }
  ]);
  const [piniaLog, setPiniaLog] = useState<string>('Store initialized: 2 items');

  // 6. v-memo List state
  const [selectedRowId, setSelectedRowId] = useState<string>('row-2');
  const [vMemoDiffCount, setVMemoDiffCount] = useState<number>(1);

  // Auto-play timer
  useEffect(() => {
    let timer: ReturnType<typeof setInterval>;
    if (isPlaying) {
      timer = setInterval(() => {
        setActiveSceneIndex(prev => {
          const next = (prev + 1) % 4;
          if (next === 3) {
            sounds.playLevelUp();
            confetti({ particleCount: 30, spread: 50 });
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
    setRefCount(5);
    setDestructureBroken(false);
    setTeleportOpen(false);
    setPiniaItems([
      { id: '1', name: 'Vue 3 T-Shirt', price: 25 },
      { id: '2', name: 'Pinia Sticker Pack', price: 10 }
    ]);
  };

  // Interactive triggers
  const triggerProxyPulse = () => {
    sounds.playSuccess();
    setProxyPulse(true);
    setRefCount(c => c + 1);
    setTimeout(() => setProxyPulse(false), 800);
  };

  const triggerDestructureTest = () => {
    sounds.playError();
    setDestructureBroken(true);
    setTimeout(() => setDestructureBroken(false), 2000);
  };

  const triggerPiniaAdd = () => {
    sounds.playSuccess();
    const newItem = { id: String(Date.now()), name: `Vue Pin Item #${piniaItems.length + 1}`, price: 15 };
    setPiniaItems(prev => [...prev, newItem]);
    setPiniaLog(`$subscribe: Mutation "addItem" -> Total items: ${piniaItems.length + 1}`);
  };

  // Scene metadata
  const scenes = [
    {
      title: 'Scene 1: The JavaScript Anti-Pattern Trap',
      subtitle: 'The painful boilerplate, proxy severing, or desync before this pattern',
      badge: '⚠️ Chaos & Friction',
      color: 'from-rose-500/20 to-red-500/10',
      border: 'border-rose-500/40',
      tag: 'The Problem'
    },
    {
      title: 'Scene 2: The Modern Breakthrough',
      subtitle: 'How Vue 3 introduces clean Composition API and compiler macros',
      badge: '💡 The Solution',
      color: 'from-teal-500/20 to-emerald-500/10',
      border: 'border-teal-500/40',
      tag: 'The Primitive'
    },
    {
      title: 'Scene 3: Under The Hood Mechanics',
      subtitle: 'ES6 Proxy traps, track() & trigger() WeakMaps, or VDOM compiler optimization',
      badge: '⚙️ Internal Engine',
      color: 'from-cyan-500/20 to-blue-500/10',
      border: 'border-cyan-500/40',
      tag: 'Proxy & Engine'
    },
    {
      title: 'Scene 4: Production-Ready Result',
      subtitle: 'Sub-millisecond reactive updates, 100% type safety, and optimal bundle size',
      badge: '🏆 Production Ship',
      color: 'from-emerald-500/20 to-teal-500/10',
      border: 'border-emerald-500/40',
      tag: 'Ship to Prod'
    }
  ];

  const currentScene = scenes[activeSceneIndex];

  return (
    <div className="rounded-3xl bg-slate-950/90 border border-slate-800 shadow-2xl overflow-hidden relative">
      {/* Top Theater Header & Controls */}
      <div className="p-4 sm:p-5 bg-gradient-to-r from-slate-900 via-slate-950 to-slate-900 border-b border-slate-800 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-emerald-500 to-teal-600 flex items-center justify-center text-slate-950 shadow-lg shadow-emerald-500/30">
            <Radio className="w-5 h-5 animate-pulse" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-black uppercase tracking-wider text-emerald-400">
                Interactive Animated Comic Theater
              </span>
              <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 font-mono border border-emerald-500/30">
                Vue 3 Engine Live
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
                : 'bg-emerald-500 hover:bg-emerald-400 text-slate-950 shadow-emerald-500/20'
            }`}
          >
            {isPlaying ? (
              <>
                <Pause className="w-3.5 h-3.5" /> Pause
              </>
            ) : (
              <>
                <Play className="w-3.5 h-3.5 fill-slate-950" /> Auto-Play Story
              </>
            )}
          </button>

          <button
            onClick={handleReset}
            title="Reset Animation"
            className="p-2 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-400 hover:text-slate-200 transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Scene Navigation Tabs */}
      <div className="grid grid-cols-2 sm:grid-cols-4 bg-slate-900/60 border-b border-slate-800 text-xs">
        {scenes.map((scene, idx) => {
          const isActive = activeSceneIndex === idx;
          return (
            <button
              key={idx}
              onClick={() => handleSceneSelect(idx)}
              className={`p-3 text-left transition-all border-b-2 sm:border-b-0 sm:border-r border-slate-800/80 relative flex flex-col gap-0.5 ${
                isActive 
                  ? 'bg-slate-900/90 text-white border-emerald-400 sm:border-emerald-400' 
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900/40 border-transparent'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-slate-500">
                  Part 0{idx + 1}
                </span>
                {isActive && (
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                )}
              </div>
              <span className="font-bold text-xs truncate">
                {scene.tag}
              </span>
            </button>
          );
        })}
      </div>

      {/* Main Animated Stage Area */}
      <div className="p-5 sm:p-8 space-y-6">
        {/* Scene Banner Summary */}
        <div className={`p-4 rounded-2xl bg-gradient-to-r ${currentScene.color} border ${currentScene.border} flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 shadow-lg`}>
          <div>
            <span className="text-[10px] uppercase font-mono font-bold tracking-wider px-2 py-0.5 rounded-full bg-slate-950/60 text-slate-300 border border-slate-800 inline-block mb-1">
              {currentScene.badge}
            </span>
            <h4 className="text-base sm:text-lg font-black text-white">
              {currentScene.title}
            </h4>
            <p className="text-xs text-slate-300 max-w-2xl leading-relaxed mt-0.5">
              {currentScene.subtitle}
            </p>
          </div>
          
          <div className="flex items-center gap-1.5 self-end sm:self-center shrink-0">
            <button
              disabled={activeSceneIndex === 0}
              onClick={() => handleSceneSelect(Math.max(0, activeSceneIndex - 1))}
              className="p-1.5 rounded-lg bg-slate-900 border border-slate-800 text-slate-400 hover:text-white disabled:opacity-30 disabled:pointer-events-none transition-colors"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <span className="text-xs font-mono font-bold text-slate-400 px-1">
              {activeSceneIndex + 1} / 4
            </span>
            <button
              disabled={activeSceneIndex === 3}
              onClick={() => handleSceneSelect(Math.min(3, activeSceneIndex + 1))}
              className="p-1.5 rounded-lg bg-slate-900 border border-slate-800 text-slate-400 hover:text-white disabled:opacity-30 disabled:pointer-events-none transition-colors"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* DYNAMIC ANIMATED SCENE RENDERER */}
        <div className="min-h-[300px] flex items-center justify-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={`${topicId}-scene-${activeSceneIndex}`}
              initial={{ opacity: 0, scale: 0.96, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: -10 }}
              transition={{ duration: 0.3 }}
              className="w-full"
            >
              {/* Specialized Interactive Scene for Reactivity Proxy */}
              {(topicId.includes('ref-vs-reactive') || topicId.includes('track-trigger') || topicId.includes('reactivity')) ? (
                <VueReactivityProxyScene 
                  sceneIndex={activeSceneIndex}
                  count={refCount}
                  pulse={proxyPulse}
                  destructureBroken={destructureBroken}
                  onTriggerPulse={triggerProxyPulse}
                  onTestDestructure={triggerDestructureTest}
                />
              ) : (topicId.includes('options-vs-script-setup')) ? (
                <OptionsVsScriptSetupScene 
                  sceneIndex={activeSceneIndex}
                  mode={setupMode}
                  onToggleMode={(m) => {
                    sounds.playClick();
                    setSetupMode(m);
                  }}
                />
              ) : (topicId.includes('provide-inject') || topicId.includes('dependency-tree')) ? (
                <ProvideInjectConduitScene 
                  sceneIndex={activeSceneIndex}
                  theme={injectedTheme}
                  onSelectTheme={(t) => {
                    sounds.playSuccess();
                    setInjectedTheme(t);
                  }}
                />
              ) : (topicId.includes('keepalive') || topicId.includes('teleport')) ? (
                <KeepAliveTeleportScene 
                  sceneIndex={activeSceneIndex}
                  activeTab={activeTab}
                  formInput={formInput}
                  teleportOpen={teleportOpen}
                  onSelectTab={(tab) => {
                    sounds.playClick();
                    setActiveTab(tab);
                  }}
                  onChangeInput={setFormInput}
                  onToggleTeleport={() => {
                    sounds.playSuccess();
                    setTeleportOpen(!teleportOpen);
                  }}
                />
              ) : (topicId.includes('pinia')) ? (
                <PiniaSetupStoreScene 
                  sceneIndex={activeSceneIndex}
                  items={piniaItems}
                  log={piniaLog}
                  onAddItem={triggerPiniaAdd}
                  onClear={() => {
                    sounds.playClick();
                    setPiniaItems([]);
                    setPiniaLog('$subscribe: Mutation "clearCart" -> Cart empty');
                  }}
                />
              ) : (topicId.includes('memo') || topicId.includes('performance')) ? (
                <VMemoExtremePerformanceScene 
                  sceneIndex={activeSceneIndex}
                  selectedId={selectedRowId}
                  diffCount={vMemoDiffCount}
                  onSelectRow={(id) => {
                    sounds.playClick();
                    setSelectedRowId(id);
                    setVMemoDiffCount(1); // Only 1 row diffed!
                  }}
                />
              ) : (
                /* Universal High-Tech Visual Storyboard for All Vue Topics */
                <UniversalVueComicStoryScene 
                  story={story}
                  sceneIndex={activeSceneIndex}
                />
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};

/* =========================================================================
   SCENE 1: VUE 3 ES6 PROXY & TRACK / TRIGGER DAG STAGE
   ========================================================================= */
interface ReactivityProxyProps {
  sceneIndex: number;
  count: number;
  pulse: boolean;
  destructureBroken: boolean;
  onTriggerPulse: () => void;
  onTestDestructure: () => void;
}

const VueReactivityProxyScene: React.FC<ReactivityProxyProps> = ({
  sceneIndex,
  count,
  pulse,
  destructureBroken,
  onTriggerPulse,
  onTestDestructure
}) => {
  return (
    <div className="p-6 rounded-2xl bg-slate-900/50 border border-slate-800 space-y-6">
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="space-y-1 text-center sm:text-left">
          <div className="text-xs font-mono font-bold text-emerald-400 flex items-center gap-1.5 justify-center sm:justify-start">
            <Cpu className="w-3.5 h-3.5" />
            Vue 3 ES6 Proxy Reactivity Engine (track &amp; trigger)
          </div>
          <p className="text-xs text-slate-300">
            {sceneIndex === 0 && '❌ Destructuring Trap: Pulling raw primitives out of reactive() severs proxy traps.'}
            {sceneIndex === 1 && '💡 ref(val) & toRefs(): Stable RefImpl pointer objects with explicit .value getter/setter.'}
            {sceneIndex === 2 && '⚙️ track() & trigger(): Global WeakMap associates target properties with Effect Sets.'}
            {sceneIndex === 3 && '🏆 Surgical DOM Updates: Microtask batching re-renders only affected DOM nodes.'}
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={onTriggerPulse}
            className="px-4 py-2 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 text-slate-950 font-bold text-xs shadow-lg shadow-emerald-500/20 flex items-center gap-2 active:scale-95 transition-all shrink-0"
          >
            <Zap className="w-3.5 h-3.5 fill-slate-950" /> Mutate: count.value++ ({count + 1})
          </button>
          <button
            onClick={onTestDestructure}
            className="px-3 py-2 rounded-xl bg-rose-950/60 border border-rose-500/40 text-rose-300 hover:bg-rose-900 text-xs font-mono transition-all"
          >
            Test Destructure Trap 💥
          </button>
        </div>
      </div>

      {destructureBroken && (
        <motion.div
          initial={{ opacity: 0, y: -5 }}
          animate={{ opacity: 1, y: 0 }}
          className="p-3 rounded-xl bg-rose-950/80 border border-rose-500 text-rose-200 text-xs font-mono flex items-center gap-2"
        >
          <AlertTriangle className="w-4 h-4 text-rose-400 shrink-0" />
          <span>❌ const &#123; count &#125; = state extracted raw primitive number {count}! Proxy get/set traps severed!</span>
        </motion.div>
      )}

      {/* Visual DAG Circuit */}
      <div className="p-6 rounded-xl bg-slate-950 border border-slate-800 space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-center text-center">
          {/* Node 1: Target Ref */}
          <motion.div
            animate={{ 
              scale: pulse ? [1, 1.08, 1] : 1,
              borderColor: pulse ? '#10b981' : '#334155'
            }}
            className="p-4 rounded-xl bg-slate-900 border-2 border-slate-700 space-y-2 shadow-lg"
          >
            <div className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 font-bold">
              REF OBJECT (RefImpl)
            </div>
            <div className="font-mono text-sm font-bold text-white">
              count = ref({count})
            </div>
            <p className="text-[11px] text-slate-400">
              Accessing .value invokes get value() (track). Mutating invokes set value() (trigger).
            </p>
          </motion.div>

          {/* Connection Wire */}
          <div className="hidden md:flex flex-col items-center justify-center relative">
            <div className="w-full h-0.5 bg-slate-800 relative overflow-hidden">
              <motion.div 
                animate={{ 
                  x: pulse ? ['-100%', '100%'] : '0%' 
                }}
                transition={{ duration: 0.6, repeat: pulse ? 1 : 0 }}
                className="w-1/2 h-full bg-gradient-to-r from-transparent via-emerald-400 to-transparent"
              />
            </div>
            <span className="text-[10px] font-mono text-emerald-400/80 mt-1">
              trigger(target, 'value') ➔
            </span>
          </div>

          {/* Node 2: Computed & DOM Subscriber */}
          <motion.div
            animate={{ 
              scale: pulse ? [1, 1.08, 1] : 1,
              borderColor: pulse ? '#06b6d4' : '#334155'
            }}
            className="p-4 rounded-xl bg-slate-900 border-2 border-slate-700 space-y-2 shadow-lg"
          >
            <div className="text-[10px] font-mono px-2 py-0.5 rounded bg-cyan-500/20 text-cyan-300 font-bold">
              ACTIVE EFFECT (DOM)
            </div>
            <div className="font-mono text-sm font-bold text-cyan-300">
              &lt;h3&gt;Count: {count} | Double: {count * 2}&lt;/h3&gt;
            </div>
            <p className="text-[11px] text-slate-400">
              Template automatically unwraps .value. Microtask scheduler paints the exact DOM text node.
            </p>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

/* =========================================================================
   SCENE 2: OPTIONS API VS SCRIPT SETUP WORKBENCH
   ========================================================================= */
interface OptionsSetupProps {
  sceneIndex: number;
  mode: 'options' | 'scriptSetup';
  onToggleMode: (m: 'options' | 'scriptSetup') => void;
}

const OptionsVsScriptSetupScene: React.FC<OptionsSetupProps> = ({
  sceneIndex,
  mode,
  onToggleMode
}) => {
  return (
    <div className="p-6 rounded-2xl bg-slate-900/50 border border-slate-800 space-y-6">
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div>
          <span className="text-xs font-mono font-bold text-emerald-400 uppercase">
            Architectural Evolution
          </span>
          <p className="text-xs text-slate-300">
            Compare Options API (divided by lifecycle options) vs &lt;script setup&gt; (colocated by feature).
          </p>
        </div>

        <div className="flex items-center gap-2 p-1 rounded-xl bg-slate-950 border border-slate-800">
          <button
            onClick={() => onToggleMode('options')}
            className={`px-3 py-1.5 rounded-lg text-xs font-mono font-bold transition-all ${
              mode === 'options' ? 'bg-rose-600 text-white shadow-md' : 'text-slate-400'
            }`}
          >
            ❌ Options API (Legacy)
          </button>
          <button
            onClick={() => onToggleMode('scriptSetup')}
            className={`px-3 py-1.5 rounded-lg text-xs font-mono font-bold transition-all ${
              mode === 'scriptSetup' ? 'bg-emerald-500 text-slate-950 shadow-md' : 'text-slate-400'
            }`}
          >
            ✅ &lt;script setup&gt; (Modern)
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Left: Code Box */}
        <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2">
          <div className="text-[11px] font-mono text-emerald-400 font-bold">
            {mode === 'options' ? 'Options API Structure:' : '<script setup> Structure:'}
          </div>
          <div className="p-3 rounded-lg bg-slate-900 font-mono text-xs text-slate-300 leading-relaxed overflow-x-auto">
            {mode === 'options' ? (
              <>
                export default &#123;<br/>
                &nbsp;&nbsp;data() &#123; return &#123; user: 'Alice' &#125;; &#125;,<br/>
                &nbsp;&nbsp;computed: &#123; greeting() &#123; return 'Hi ' + this.user; &#125; &#125;,<br/>
                &nbsp;&nbsp;methods: &#123; update() &#123; this.user = 'Bob'; &#125; &#125;<br/>
                &#125;;
              </>
            ) : (
              <>
                &lt;script setup lang="ts"&gt;<br/>
                const user = ref('Alice');<br/>
                const greeting = computed(() =&gt; 'Hi ' + user.value);<br/>
                function update() &#123; user.value = 'Bob'; &#125;<br/>
                &lt;/script&gt;
              </>
            )}
          </div>
        </div>

        {/* Right: Architectural Comparison */}
        <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-3 flex flex-col justify-between">
          <div>
            <div className="text-[11px] font-mono text-slate-400 mb-1">Feature Organization</div>
            <h4 className="text-sm font-bold text-white">
              {mode === 'options' ? 'Scattered Across 4 Object Drawers' : 'Colocated Directly by Feature Logic'}
            </h4>
            <p className="text-xs text-slate-400 mt-1 leading-relaxed">
              {mode === 'options' 
                ? 'Adding a new feature requires touching data, methods, computed, and mounted separately. Heavy cognitive load on large files.' 
                : 'All logic for user authentication or search stays together in one contiguous code block. 100% TypeScript inference.'}
            </p>
          </div>

          <div className="text-[10px] font-mono text-emerald-400 flex items-center gap-1.5 pt-2 border-t border-slate-900">
            <CheckCircle2 className="w-3.5 h-3.5" />
            {mode === 'options' ? 'Legacy this context confusion' : 'Zero "this", zero return boilerplate ✓'}
          </div>
        </div>
      </div>
    </div>
  );
};

/* =========================================================================
   SCENE 3: PROVIDE / INJECT CONDUIT
   ========================================================================= */
interface ProvideInjectProps {
  sceneIndex: number;
  theme: 'emerald' | 'teal' | 'navy';
  onSelectTheme: (t: 'emerald' | 'teal' | 'navy') => void;
}

const ProvideInjectConduitScene: React.FC<ProvideInjectProps> = ({
  sceneIndex,
  theme,
  onSelectTheme
}) => {
  return (
    <div className="p-6 rounded-2xl bg-slate-900/50 border border-slate-800 space-y-6">
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>
          <span className="text-xs font-mono font-bold text-emerald-400 uppercase">
            provide() &amp; inject() InjectionKey Conduit
          </span>
          <p className="text-xs text-slate-300">
            Transmit dependencies directly down the component tree without prop drilling through intermediate nodes.
          </p>
        </div>

        <div className="flex items-center gap-2">
          {(['emerald', 'teal', 'navy'] as const).map(t => (
            <button
              key={t}
              onClick={() => onSelectTheme(t)}
              className={`px-3 py-1.5 rounded-lg text-xs font-mono capitalize transition-all ${
                theme === t ? 'bg-emerald-500 text-slate-950 font-bold shadow-md' : 'bg-slate-950 text-slate-400 border border-slate-800'
              }`}
            >
              {t} Theme
            </button>
          ))}
        </div>
      </div>

      <div className="p-6 rounded-xl bg-slate-950 border border-slate-800 space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-4 gap-3 text-center text-xs font-mono items-center">
          <div className="p-3 rounded-lg bg-emerald-950/50 border border-emerald-500/50 text-emerald-300">
            &lt;AppRoot&gt;<br/>
            <span className="text-[10px] text-slate-400">provide(ThemeKey, '{theme}')</span>
          </div>

          <div className="p-3 rounded-lg bg-slate-900/40 border border-slate-800 text-slate-600 line-through">
            &lt;DashboardLayout&gt;<br/>
            <span className="text-[10px]">Zero Prop Drilling</span>
          </div>

          <div className="p-3 rounded-lg bg-slate-900/40 border border-slate-800 text-slate-600 line-through">
            &lt;SidebarMenu&gt;<br/>
            <span className="text-[10px]">Zero Prop Drilling</span>
          </div>

          <div className="p-3 rounded-lg bg-cyan-950/50 border border-cyan-500/50 text-cyan-300 font-bold">
            &lt;UserAvatar&gt;<br/>
            <span className="text-[10px] text-emerald-400">inject(ThemeKey) ✓</span>
          </div>
        </div>

        <p className="text-[11px] text-slate-400 text-center font-mono">
          ⚡ Intermediate components are completely untouched. Only UserAvatar re-renders when the theme changes!
        </p>
      </div>
    </div>
  );
};

/* =========================================================================
   SCENE 4: KEEPALIVE & TELEPORT STAGE
   ========================================================================= */
interface KeepAliveProps {
  sceneIndex: number;
  activeTab: 'form' | 'settings';
  formInput: string;
  teleportOpen: boolean;
  onSelectTab: (tab: 'form' | 'settings') => void;
  onChangeInput: (val: string) => void;
  onToggleTeleport: () => void;
}

const KeepAliveTeleportScene: React.FC<KeepAliveProps> = ({
  sceneIndex,
  activeTab,
  formInput,
  teleportOpen,
  onSelectTab,
  onChangeInput,
  onToggleTeleport
}) => {
  return (
    <div className="p-6 rounded-2xl bg-slate-900/50 border border-slate-800 space-y-6">
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>
          <span className="text-xs font-mono font-bold text-emerald-400 uppercase">
            &lt;KeepAlive&gt; Caching &amp; &lt;Teleport to="body"&gt;
          </span>
          <p className="text-xs text-slate-300">
            Keep form state alive between tab switches and escape parent CSS overflow directly to document body.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => onSelectTab(activeTab === 'form' ? 'settings' : 'form')}
            className="px-3.5 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-xs font-mono text-emerald-300 hover:border-emerald-500 transition-colors"
          >
            Switch Tab: {activeTab === 'form' ? 'Settings ➔' : 'Form ➔'}
          </button>
          <button
            onClick={onToggleTeleport}
            className="px-3.5 py-1.5 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs shadow-md shadow-emerald-500/20"
          >
            {teleportOpen ? 'Close Teleport Modal' : 'Launch Teleport Modal 🚀'}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* KeepAlive Tab Box */}
        <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-3">
          <div className="flex items-center justify-between text-[11px] font-mono">
            <span className="text-emerald-400 font-bold">&lt;KeepAlive :max="5"&gt;</span>
            <span className="text-slate-500">Active: {activeTab}</span>
          </div>

          {activeTab === 'form' ? (
            <div className="space-y-2">
              <label className="text-[11px] text-slate-400 block font-mono">Form Tab (Cached in memory)</label>
              <input 
                value={formInput} 
                onChange={e => onChangeInput(e.target.value)}
                className="w-full p-2.5 rounded-lg bg-slate-900 border border-slate-700 text-xs text-white"
              />
              <span className="text-[10px] text-emerald-400 block">
                Type here, switch to Settings, and switch back. Your text remains 100% preserved!
              </span>
            </div>
          ) : (
            <div className="p-4 rounded-lg bg-slate-900 border border-slate-800 text-center space-y-1">
              <div className="text-xl">⚙️</div>
              <div className="font-bold text-xs text-white">Settings Tab Active</div>
              <p className="text-[10px] text-slate-400">The Form Tab is sleeping in memory via onDeactivated().</p>
            </div>
          )}
        </div>

        {/* Teleport Box */}
        <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-3 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between text-[11px] font-mono mb-2">
              <span className="text-cyan-400 font-bold">&lt;Teleport to="body"&gt;</span>
              <span className="text-slate-500">Escapes CSS Overflow</span>
            </div>

            {teleportOpen ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="p-4 rounded-xl bg-cyan-950/60 border border-cyan-500/60 text-center space-y-2 shadow-2xl"
              >
                <div className="text-2xl">🚀</div>
                <div className="font-bold text-xs text-cyan-200">Rendered in &lt;body&gt;!</div>
                <p className="text-[10px] text-slate-300">Completely immune to parent overflow: hidden or z-index constraints!</p>
              </motion.div>
            ) : (
              <div className="p-4 rounded-xl bg-slate-900/40 border border-dashed border-slate-800 text-center space-y-1">
                <div className="text-slate-600">Click "Launch Teleport Modal" to test escape mechanism.</div>
              </div>
            )}
          </div>

          <div className="text-[10px] font-mono text-emerald-400 flex items-center gap-1.5 pt-2 border-t border-slate-900">
            <CheckCircle2 className="w-3.5 h-3.5" />
            Zero z-index fighting bugs ✓
          </div>
        </div>
      </div>
    </div>
  );
};

/* =========================================================================
   SCENE 5: PINIA SETUP STORE COCKPIT
   ========================================================================= */
interface PiniaSceneProps {
  sceneIndex: number;
  items: { id: string; name: string; price: number }[];
  log: string;
  onAddItem: () => void;
  onClear: () => void;
}

const PiniaSetupStoreScene: React.FC<PiniaSceneProps> = ({
  sceneIndex,
  items,
  log,
  onAddItem,
  onClear
}) => {
  const totalPrice = items.reduce((sum, item) => sum + item.price, 0);

  return (
    <div className="p-6 rounded-2xl bg-slate-900/50 border border-slate-800 space-y-6">
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>
          <span className="text-xs font-mono font-bold text-emerald-400 uppercase">
            Pinia Setup Store (Composition API Style)
          </span>
          <p className="text-xs text-slate-300">
            Direct action mutations, reactive computed getters, and live $subscribe telemetry.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={onAddItem}
            className="px-3.5 py-1.5 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs shadow-md shadow-emerald-500/20"
          >
            + addItem() (Action) 🍍
          </button>
          <button
            onClick={onClear}
            className="px-3 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-slate-400 hover:text-white text-xs font-mono"
          >
            clearCart()
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Cart Display */}
        <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2">
          <div className="flex items-center justify-between text-[11px] font-mono">
            <span className="text-slate-400">Cart Items: {items.length}</span>
            <span className="text-emerald-400 font-bold">Total: ${totalPrice}</span>
          </div>

          <div className="space-y-1.5 max-h-36 overflow-y-auto">
            {items.map(item => (
              <div key={item.id} className="p-2 rounded bg-slate-900 text-xs font-mono flex items-center justify-between text-slate-300">
                <span>{item.name}</span>
                <span className="text-emerald-400 font-bold">${item.price}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Telemetry Log */}
        <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2 flex flex-col justify-between">
          <div>
            <span className="text-[10px] font-mono text-slate-500 uppercase">Pinia $subscribe Log</span>
            <div className="p-3 rounded-lg bg-slate-900 font-mono text-xs text-emerald-300 border border-slate-800 mt-1">
              {log}
            </div>
          </div>
          <p className="text-[10px] text-slate-400">
            Zero mutations boilerplate. Actions modify state directly with full Vue DevTools timeline recording.
          </p>
        </div>
      </div>
    </div>
  );
};

/* =========================================================================
   SCENE 6: V-MEMO EXTREME PERFORMANCE STAGE
   ========================================================================= */
interface VMemoProps {
  sceneIndex: number;
  selectedId: string;
  diffCount: number;
  onSelectRow: (id: string) => void;
}

const VMemoExtremePerformanceScene: React.FC<VMemoProps> = ({
  sceneIndex,
  selectedId,
  diffCount,
  onSelectRow
}) => {
  const rows = [
    { id: 'row-1', symbol: 'BTC/USD', price: 92450 },
    { id: 'row-2', symbol: 'ETH/USD', price: 3420 },
    { id: 'row-3', symbol: 'SOL/USD', price: 215 },
    { id: 'row-4', symbol: 'VUE/USD', price: 88 },
  ];

  return (
    <div className="p-6 rounded-2xl bg-slate-900/50 border border-slate-800 space-y-6">
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>
          <span className="text-xs font-mono font-bold text-emerald-400 uppercase">
            v-memo="[row.id === selectedId, row.price]"
          </span>
          <p className="text-xs text-slate-300">
            Click any row. Notice how Vue completely skips Virtual DOM diffing for the other rows!
          </p>
        </div>

        <div className="px-3 py-1.5 rounded-lg bg-emerald-950/80 border border-emerald-500/40 text-emerald-300 font-mono text-xs">
          VDOM Rows Diffed: {diffCount} / 4 ✓
        </div>
      </div>

      <div className="space-y-2">
        {rows.map(row => {
          const isSelected = row.id === selectedId;
          return (
            <div
              key={row.id}
              onClick={() => onSelectRow(row.id)}
              className={`p-3 rounded-xl border font-mono text-xs flex items-center justify-between cursor-pointer transition-all ${
                isSelected 
                  ? 'bg-emerald-950/60 border-emerald-500 text-emerald-200 ring-2 ring-emerald-500/30' 
                  : 'bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-700'
              }`}
            >
              <span>{row.symbol}</span>
              <span>${row.price.toLocaleString()}</span>
              <span className="text-[10px] px-2 py-0.5 rounded bg-slate-900">
                {isSelected ? 'DIFFED & RE-RENDERED' : 'MEMOIZED (SKIPPED)'}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
};

/* =========================================================================
   SCENE 7: UNIVERSAL COMIC STORYBOARD FOR ALL OTHER VUE TOPICS
   ========================================================================= */
interface UniversalVueSceneProps {
  story: VisualStory;
  sceneIndex: number;
}

const UniversalVueComicStoryScene: React.FC<UniversalVueSceneProps> = ({
  story,
  sceneIndex
}) => {
  const steps = story.visualSteps;
  const currentStep = steps[sceneIndex] || steps[0];

  return (
    <div className="p-6 rounded-2xl bg-slate-900/50 border border-slate-800 space-y-6">
      {/* Visual Pipeline Bar */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {steps.map((step, idx) => {
          const isCurrent = sceneIndex === idx;
          return (
            <div
              key={idx}
              className={`p-3 rounded-xl border transition-all text-center ${
                isCurrent 
                  ? 'bg-emerald-950/50 border-emerald-400 text-white ring-2 ring-emerald-500/30' 
                  : 'bg-slate-950/60 border-slate-800/80 text-slate-500'
              }`}
            >
              <div className="text-[10px] font-mono font-bold mb-1">
                STEP 0{idx + 1}
              </div>
              <div className="font-bold text-xs truncate">
                {step.label}
              </div>
              <div className="text-[10px] text-slate-400 truncate font-mono mt-0.5">
                {step.sublabel}
              </div>
            </div>
          );
        })}
      </div>

      {/* Comic Dialogue / Architecture Panel */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-center">
        {/* Left: Animated Architecture Diagram */}
        <div className="p-6 rounded-2xl bg-slate-950 border border-slate-800 relative overflow-hidden space-y-4">
          <div className="flex items-center justify-between text-xs font-mono">
            <span className="text-emerald-400 font-bold">Vue Runtime Phase {sceneIndex + 1}</span>
            <span className="text-slate-500">SFC Compiler &amp; Proxy</span>
          </div>

          <div className="py-6 flex flex-col items-center justify-center text-center space-y-3">
            <motion.div
              animate={{ 
                scale: [1, 1.1, 1],
                rotate: [0, 3, -3, 0]
              }}
              transition={{ duration: 3, repeat: Infinity }}
              className="text-6xl select-none filter drop-shadow-[0_8px_16px_rgba(66,184,131,0.3)]"
            >
              {sceneIndex === 0 ? '⚠️' : sceneIndex === 1 ? '💡' : sceneIndex === 2 ? '⚙️' : '🚀'}
            </motion.div>

            <h5 className="text-sm font-bold text-white">
              {currentStep.label}
            </h5>
            <div className="text-xs font-mono text-cyan-400 bg-slate-900 px-3 py-1 rounded-full border border-slate-800">
              {currentStep.sublabel}
            </div>
          </div>
        </div>

        {/* Right: Comic Dialogue Narrative */}
        <div className="p-5 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-3">
          <div className="flex items-center gap-2 text-emerald-300 font-mono text-xs font-bold uppercase">
            <Sparkles className="w-4 h-4 text-emerald-400" />
            Senior Architect's Narrative
          </div>
          <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
            {sceneIndex === 0 && story.theProblemWithoutIt.description}
            {sceneIndex === 1 && story.theSolution.description}
            {sceneIndex === 2 && `Under the hood, Vue's compiler and reactivity engine optimize "${currentStep.label}" ensuring zero memory leaks and 60fps responsiveness.`}
            {sceneIndex === 3 && story.teachingTakeaway}
          </p>

          <div className="pt-2 border-t border-slate-800/80 flex items-center justify-between text-[11px] text-slate-400 font-mono">
            <span>SFC Composition API</span>
            <span className="text-emerald-400 font-bold">100% Type-Safe ✓</span>
          </div>
        </div>
      </div>
    </div>
  );
};
