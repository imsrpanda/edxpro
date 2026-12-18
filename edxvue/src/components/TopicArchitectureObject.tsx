import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Layers, 
  Eye, 
  Shield, 
  Sparkles, 
  Sliders, 
  Cpu, 
  Zap, 
  Activity, 
  CheckCircle2, 
  AlertTriangle,
  Radio,
  Lock,
  RefreshCw,
  Search,
  Code,
  Database,
  Play,
  RotateCcw,
  Palette
} from 'lucide-react';
import { sounds } from '../utils/sound';
import confetti from 'canvas-confetti';

interface TopicArchitectureObjectProps {
  topicId: string;
}

export const TopicArchitectureObject: React.FC<TopicArchitectureObjectProps> = ({ topicId }) => {
  if (topicId.includes('ref-vs-reactive') || topicId.includes('reactivity') || topicId.includes('proxy')) {
    return <ProxyReactivityLaserChamber />;
  }
  if (topicId.includes('options-vs-script') || topicId.includes('mental-model')) {
    return <ScriptSetupColocationWorkbench />;
  }
  if (topicId.includes('model') || topicId.includes('binding') || topicId.includes('props')) {
    return <DefineModelMacroVisualizer />;
  }
  if (topicId.includes('template-ref') || topicId.includes('expose')) {
    return <TemplateRefsEncapsulationLab />;
  }
  if (topicId.includes('transition') || topicId.includes('teleport') || topicId.includes('keepalive')) {
    return <TransitionFlipVisualizer />;
  }
  if (topicId.includes('pinia') || topicId.includes('store') || topicId.includes('state')) {
    return <PiniaStateVaultVisualizer />;
  }
  if (topicId.includes('router') || topicId.includes('route') || topicId.includes('navigation')) {
    return <VueRouterTypedNavigator />;
  }
  if (topicId.includes('memo') || topicId.includes('vapor') || topicId.includes('performance')) {
    return <VaporModeCompilerGauge />;
  }

  return <UniversalVueTelemetryPipeline topicId={topicId} />;
};

// ==========================================
// 1. PROXY REACTIVITY LASER TRIPWIRE CHAMBER
// ==========================================
const ProxyReactivityLaserChamber: React.FC = () => {
  const [mode, setMode] = useState<'ref' | 'reactive' | 'destructured'>('ref');
  const [val, setVal] = useState<number>(42);

  return (
    <div className="p-6 rounded-3xl bg-slate-950/90 border border-emerald-500/30 shadow-2xl space-y-5">
      <div className="flex items-center justify-between flex-wrap gap-2">
        <div className="flex items-center gap-2 text-emerald-400 font-bold text-sm tracking-wide uppercase">
          <Activity className="w-4 h-4 animate-pulse" /> Interactive Architecture Object: Vue 3.5+ Proxy Reactivity Chamber
        </div>
        <span className="text-[11px] px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 font-mono">
          ES6 Proxy Traps
        </span>
      </div>

      <div className="flex gap-2 font-mono text-xs">
        <button
          onClick={() => { sounds.playSwitch(); setMode('ref'); }}
          className={`flex-1 py-2 rounded-xl border transition-all ${
            mode === 'ref' ? 'bg-emerald-600 text-slate-950 font-bold shadow-md shadow-emerald-500/30' : 'bg-slate-900 border-slate-800 text-slate-400'
          }`}
        >
          ref(val) (.value Pointer)
        </button>
        <button
          onClick={() => { sounds.playSwitch(); setMode('reactive'); }}
          className={`flex-1 py-2 rounded-xl border transition-all ${
            mode === 'reactive' ? 'bg-teal-600 text-slate-950 font-bold shadow-md shadow-teal-500/30' : 'bg-slate-900 border-slate-800 text-slate-400'
          }`}
        >
          reactive({'{ count }'}) (Proxy Trap)
        </button>
        <button
          onClick={() => { sounds.playError(); setMode('destructured'); }}
          className={`flex-1 py-2 rounded-xl border transition-all ${
            mode === 'destructured' ? 'bg-rose-600 text-white font-bold' : 'bg-slate-900 border-slate-800 text-slate-400'
          }`}
        >
          {'{ count }'} = state (Broken!)
        </button>
      </div>

      <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 font-mono text-xs space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-slate-400">Memory Cell State:</span>
          <div className="flex items-center gap-2">
            <button
              onClick={() => {
                if (mode !== 'destructured') {
                  sounds.playSuccess();
                  setVal(v => v + 1);
                } else {
                  sounds.playError();
                }
              }}
              className="px-3 py-1 rounded-lg bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 hover:bg-emerald-500/30"
            >
              Mutate Value (+)
            </button>
            <span className="text-white font-bold text-base">{val}</span>
          </div>
        </div>

        <div className={`p-3 rounded-xl border ${
          mode === 'destructured' 
            ? 'bg-rose-950/30 border-rose-500/40 text-rose-300' 
            : 'bg-emerald-950/30 border-emerald-500/40 text-emerald-300'
        }`}>
          {mode === 'ref' && (
            <div>✅ <strong>RefImpl Object:</strong> Mutating <code>count.value++</code> triggers the setter trap reliably across any function boundary!</div>
          )}
          {mode === 'reactive' && (
            <div>✅ <strong>ES6 Proxy Handler:</strong> <code>set(target, key, val)</code> intercepts write and dispatches dep.trigger() to all subscribers.</div>
          )}
          {mode === 'destructured' && (
            <div>❌ <strong>Reactivity Severed!</strong> Destructuring extracted raw primitive <code>42</code>, bypassing the Proxy wrapper. UI will never update!</div>
          )}
        </div>
      </div>
    </div>
  );
};

// ==========================================
// 2. SCRIPT SETUP COLOCATION WORKBENCH
// ==========================================
const ScriptSetupColocationWorkbench: React.FC = () => {
  const [style, setStyle] = useState<'options' | 'setup'>('setup');

  return (
    <div className="p-6 rounded-3xl bg-slate-950/90 border border-emerald-500/30 shadow-2xl space-y-5">
      <div className="flex items-center justify-between flex-wrap gap-2">
        <div className="flex items-center gap-2 text-emerald-400 font-bold text-sm tracking-wide uppercase">
          <Layers className="w-4 h-4 animate-pulse" /> Interactive Architecture Object: Options API vs &lt;script setup&gt;
        </div>
        <span className="text-[11px] px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 font-mono">
          Code Locality
        </span>
      </div>

      <div className="flex gap-2 font-mono text-xs">
        <button
          onClick={() => { sounds.playSwitch(); setStyle('options'); }}
          className={`flex-1 py-2 rounded-xl border transition-all ${
            style === 'options' ? 'bg-slate-800 text-white font-bold' : 'bg-slate-900 border-slate-800 text-slate-400'
          }`}
        >
          Legacy Options API (Fractured)
        </button>
        <button
          onClick={() => { sounds.playLevelUp(); setStyle('setup'); confetti({ particleCount: 20, spread: 40 }); }}
          className={`flex-1 py-2 rounded-xl border transition-all ${
            style === 'setup' ? 'bg-emerald-600 text-slate-950 font-bold shadow-md shadow-emerald-500/30' : 'bg-slate-900 border-slate-800 text-slate-400'
          }`}
        >
          Modern &lt;script setup&gt; (Colocated)
        </button>
      </div>

      <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 font-mono text-xs space-y-2">
        {style === 'options' ? (
          <div className="text-slate-400 space-y-1">
            <div className="text-rose-400">data() {'{ count: 0 }'}</div>
            <div className="text-amber-400">computed: {'{ double() { return this.count * 2 } }'}</div>
            <div className="text-cyan-400">methods: {'{ inc() { this.count++ } }'}</div>
            <p className="text-[10px] text-slate-500 pt-1">Code for 1 feature is scattered across 3 separate drawers. High cognitive overhead!</p>
          </div>
        ) : (
          <div className="text-emerald-300 space-y-1">
            <div className="text-white font-bold">// Feature: Counter (100% Colocated in TypeScript scope)</div>
            <div>const count = ref(0);</div>
            <div>const double = computed(() =&gt; count.value * 2);</div>
            <div>function inc() {'{ count.value++; }'}</div>
            <p className="text-[10px] text-emerald-400 pt-1">Zero boilerplate! No "this" context bugs and 100% natural type inference.</p>
          </div>
        )}
      </div>
    </div>
  );
};

// ==========================================
// 3. DEFINEMODEL() MACRO VISUALIZER
// ==========================================
const DefineModelMacroVisualizer: React.FC = () => {
  const [modelVal, setModelVal] = useState('Production Release');

  return (
    <div className="p-6 rounded-3xl bg-slate-950/90 border border-emerald-500/30 shadow-2xl space-y-5">
      <div className="flex items-center justify-between flex-wrap gap-2">
        <div className="flex items-center gap-2 text-emerald-400 font-bold text-sm tracking-wide uppercase">
          <Zap className="w-4 h-4 animate-pulse" /> Interactive Architecture Object: defineModel() Macro (Vue 3.4+)
        </div>
        <span className="text-[11px] px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 font-mono">
          Zero-Boilerplate v-model
        </span>
      </div>

      <div className="space-y-2 font-mono text-xs">
        <label className="text-emerald-400 font-bold block">Parent Component: v-model="title"</label>
        <input
          type="text"
          value={modelVal}
          onChange={(e) => setModelVal(e.target.value)}
          className="w-full px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-white font-mono text-xs focus:border-emerald-500 outline-none"
        />
      </div>

      <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 font-mono text-xs space-y-1">
        <span className="text-slate-400 block text-[10px] uppercase">Inside Child Component:</span>
        <div className="text-cyan-300 font-bold">const title = defineModel&lt;string&gt;();</div>
        <div className="text-emerald-400">Current Value: "{modelVal}"</div>
        <p className="text-[10px] text-slate-500 pt-1">
          Replaces manual <code>defineProps(['modelValue'])</code> and <code>defineEmits(['update:modelValue'])</code> with 1 clean ref!
        </p>
      </div>
    </div>
  );
};

// ==========================================
// 4. TEMPLATE REFS & DEFINEEXPOSE() LAB
// ==========================================
const TemplateRefsEncapsulationLab: React.FC = () => {
  const [hasExposed, setHasExposed] = useState(false);

  return (
    <div className="p-6 rounded-3xl bg-slate-950/90 border border-emerald-500/30 shadow-2xl space-y-5">
      <div className="flex items-center justify-between flex-wrap gap-2">
        <div className="flex items-center gap-2 text-emerald-400 font-bold text-sm tracking-wide uppercase">
          <Shield className="w-4 h-4 animate-pulse" /> Interactive Architecture Object: useTemplateRef() &amp; defineExpose()
        </div>
        <span className="text-[11px] px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 font-mono">
          Closed by Default
        </span>
      </div>

      <button
        onClick={() => { sounds.playSwitch(); setHasExposed(!hasExposed); }}
        className={`w-full py-2.5 rounded-xl border font-mono text-xs font-bold transition-all ${
          hasExposed ? 'bg-emerald-600 text-slate-950 shadow-md shadow-emerald-500/30' : 'bg-rose-600 text-white'
        }`}
      >
        {hasExposed ? '🔓 defineExpose({ focus, reset }) (Parent Can Call Child Methods)' : '🔒 Closed by Default (Parent Cannot Access Child Internals)'}
      </button>

      <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 font-mono text-xs space-y-2">
        <p className="text-slate-300">
          In Vue 3 <code>&lt;script setup&gt;</code>, components are <strong>closed by default</strong>. Even if a parent grabs a ref via <code>useTemplateRef('childRef')</code>, it cannot call internal functions unless the child explicitly opts in via <code>defineExpose()</code>!
        </p>
      </div>
    </div>
  );
};

// ==========================================
// 5. TRANSITION & FLIP ANIMATOR
// ==========================================
const TransitionFlipVisualizer: React.FC = () => {
  const [items, setItems] = useState(['Vue 3.5 Signals', 'Proxy Reactivity', 'Pinia Store', 'Vite HMR']);

  const shuffle = () => {
    sounds.playLevelUp();
    setItems([...items].sort(() => Math.random() - 0.5));
  };

  return (
    <div className="p-6 rounded-3xl bg-slate-950/90 border border-emerald-500/30 shadow-2xl space-y-5">
      <div className="flex items-center justify-between flex-wrap gap-2">
        <div className="flex items-center gap-2 text-emerald-400 font-bold text-sm tracking-wide uppercase">
          <Sliders className="w-4 h-4 animate-pulse" /> Interactive Architecture Object: &lt;TransitionGroup&gt; FLIP Animations
        </div>
        <button
          onClick={shuffle}
          className="px-3 py-1 rounded-full bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-300 border border-emerald-500/40 font-mono text-xs"
        >
          Shuffle Items (FLIP)
        </button>
      </div>

      <div className="grid grid-cols-2 gap-2 font-mono text-xs">
        {items.map((it) => (
          <motion.div
            key={it}
            layout
            transition={{ type: 'spring', damping: 20, stiffness: 300 }}
            className="p-3 rounded-xl bg-slate-900 border border-emerald-500/30 text-white font-bold flex items-center gap-2"
          >
            <span className="w-2 h-2 rounded-full bg-emerald-400" />
            {it}
          </motion.div>
        ))}
      </div>
    </div>
  );
};

// ==========================================
// 6. PINIA STATE VAULT
// ==========================================
const PiniaStateVaultVisualizer: React.FC = () => {
  const [count, setCount] = useState(1);

  return (
    <div className="p-6 rounded-3xl bg-slate-950/90 border border-emerald-500/30 shadow-2xl space-y-5">
      <div className="flex items-center justify-between flex-wrap gap-2">
        <div className="flex items-center gap-2 text-emerald-400 font-bold text-sm tracking-wide uppercase">
          <Database className="w-4 h-4 animate-pulse" /> Interactive Architecture Object: Pinia Atomic Store &amp; DevTools
        </div>
        <span className="text-[11px] px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 font-mono">
          useStore()
        </span>
      </div>

      <div className="grid grid-cols-3 gap-2 font-mono text-xs">
        <div className="p-3 rounded-xl bg-slate-900 border border-slate-800">
          <span className="text-[10px] text-slate-500 uppercase block">State:</span>
          <span className="text-emerald-400 font-bold text-sm">count: {count}</span>
        </div>
        <div className="p-3 rounded-xl bg-slate-900 border border-slate-800">
          <span className="text-[10px] text-slate-500 uppercase block">Getter (Memoized):</span>
          <span className="text-cyan-400 font-bold text-sm">double: {count * 2}</span>
        </div>
        <div className="p-3 rounded-xl bg-slate-900 border border-slate-800">
          <span className="text-[10px] text-slate-500 uppercase block">Action:</span>
          <button
            onClick={() => { sounds.playSuccess(); setCount(c => c + 1); }}
            className="mt-1 px-2.5 py-0.5 rounded bg-emerald-500 text-slate-950 font-bold"
          >
            patch() +1
          </button>
        </div>
      </div>
    </div>
  );
};

// ==========================================
// 7. VUE ROUTER TYPED NAVIGATOR
// ==========================================
const VueRouterTypedNavigator: React.FC = () => {
  const [activeRoute, setActiveRoute] = useState('/dashboard');

  return (
    <div className="p-6 rounded-3xl bg-slate-950/90 border border-emerald-500/30 shadow-2xl space-y-5">
      <div className="flex items-center justify-between flex-wrap gap-2">
        <div className="flex items-center gap-2 text-emerald-400 font-bold text-sm tracking-wide uppercase">
          <Layers className="w-4 h-4 animate-pulse" /> Interactive Architecture Object: Vue Router Typed File-Based Routing
        </div>
        <span className="text-[11px] px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 font-mono">
          Zero Magic Strings
        </span>
      </div>

      <div className="flex gap-2 font-mono text-xs">
        {['/dashboard', '/users/:id', '/settings'].map(r => (
          <button
            key={r}
            onClick={() => { sounds.playClick(); setActiveRoute(r); }}
            className={`flex-1 py-2 rounded-xl border transition-all ${
              activeRoute === r ? 'bg-emerald-600 text-slate-950 font-bold' : 'bg-slate-900 border-slate-800 text-slate-400'
            }`}
          >
            {r}
          </button>
        ))}
      </div>

      <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 font-mono text-xs">
        <span className="text-slate-400 block mb-1">TypeScript Compiler Verification:</span>
        <div className="text-emerald-300 font-bold">
          router.push('{activeRoute}') &bull; Validated by unplugin-vue-router with full param autocompletion!
        </div>
      </div>
    </div>
  );
};

// ==========================================
// 8. VUE VAPOR MODE COMPILER GAUGE
// ==========================================
const VaporModeCompilerGauge: React.FC = () => {
  const [useVapor, setUseVapor] = useState(true);

  return (
    <div className="p-6 rounded-3xl bg-slate-950/90 border border-emerald-500/30 shadow-2xl space-y-5">
      <div className="flex items-center justify-between flex-wrap gap-2">
        <div className="flex items-center gap-2 text-emerald-400 font-bold text-sm tracking-wide uppercase">
          <Zap className="w-4 h-4 animate-pulse" /> Interactive Architecture Object: Vue Vapor Mode (No Virtual DOM)
        </div>
        <span className="text-[11px] px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 font-mono">
          Vue 3.6+ Vapor Engine
        </span>
      </div>

      <div className="flex gap-2 font-mono text-xs">
        <button
          onClick={() => { sounds.playSwitch(); setUseVapor(false); }}
          className={`flex-1 py-2 rounded-xl border transition-all ${
            !useVapor ? 'bg-slate-800 text-white font-bold' : 'bg-slate-900 border-slate-800 text-slate-400'
          }`}
        >
          Standard Virtual DOM (Patch Tree)
        </button>
        <button
          onClick={() => { sounds.playLevelUp(); setUseVapor(true); confetti({ particleCount: 20, spread: 40 }); }}
          className={`flex-1 py-2 rounded-xl border transition-all ${
            useVapor ? 'bg-emerald-600 text-slate-950 font-bold shadow-md shadow-emerald-500/30' : 'bg-slate-900 border-slate-800 text-slate-400'
          }`}
        >
          Vapor Mode (Direct DOM Mutations)
        </button>
      </div>

      <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 font-mono text-xs space-y-2">
        {useVapor ? (
          <div className="text-emerald-300 space-y-1">
            <span className="text-white font-bold block">⚡ Direct Surgical DOM Update:</span>
            <p>Vapor mode compiles templates into direct element mutations without creating virtual node objects. 0 KB VDOM diffing overhead, lightning performance!</p>
          </div>
        ) : (
          <div className="text-slate-400 space-y-1">
            <span className="text-white font-bold block">Standard VDOM Render Loop:</span>
            <p>Constructs new VNode tree on state change, performs diff against previous VNode tree, and applies DOM patches.</p>
          </div>
        )}
      </div>
    </div>
  );
};

// ==========================================
// DEFAULT UNIVERSAL VUE TELEMETRY PIPELINE
// ==========================================
const UniversalVueTelemetryPipeline: React.FC<{ topicId: string }> = ({ topicId }) => {
  const [pulse, setPulse] = useState(1);

  return (
    <div className="p-6 rounded-3xl bg-slate-950/90 border border-emerald-500/30 shadow-2xl space-y-5">
      <div className="flex items-center justify-between flex-wrap gap-2">
        <div className="flex items-center gap-2 text-emerald-400 font-bold text-sm tracking-wide uppercase">
          <Activity className="w-4 h-4 animate-pulse" /> Animated Architecture Object: Vue 3.5+ Reactivity Engine Pipeline
        </div>
        <button
          onClick={() => { sounds.playLevelUp(); setPulse(p => p + 1); confetti({ particleCount: 15, spread: 35 }); }}
          className="px-2.5 py-1 rounded-full bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-300 border border-emerald-500/40 font-mono text-xs flex items-center gap-1.5"
        >
          <Sparkles className="w-3 h-3 text-emerald-400" /> Trigger Reactive Pulse (#{pulse})
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-4 gap-3 font-mono text-xs">
        <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 space-y-1">
          <span className="text-[10px] text-slate-500 uppercase">State Mutation</span>
          <div className="font-bold text-emerald-400">ref.value++</div>
          <p className="text-[10px] text-slate-400">Setter trap intercepted</p>
        </div>
        <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 space-y-1">
          <span className="text-[10px] text-slate-500 uppercase">Dep Tracking</span>
          <div className="font-bold text-teal-400">dep.trigger()</div>
          <p className="text-[10px] text-slate-400">Subscribers notified</p>
        </div>
        <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 space-y-1">
          <span className="text-[10px] text-slate-500 uppercase">Scheduler</span>
          <div className="font-bold text-cyan-400">queueJob()</div>
          <p className="text-[10px] text-slate-400">Microtask batched</p>
        </div>
        <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 space-y-1">
          <span className="text-[10px] text-slate-500 uppercase">DOM Patch</span>
          <div className="font-bold text-green-400">60 FPS Render</div>
          <p className="text-[10px] text-slate-400">Hardware accelerated</p>
        </div>
      </div>
    </div>
  );
};
