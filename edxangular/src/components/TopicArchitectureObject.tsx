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
  RotateCcw
} from 'lucide-react';
import { sounds } from '../utils/sound';
import confetti from 'canvas-confetti';

interface TopicArchitectureObjectProps {
  topicId: string;
}

export const TopicArchitectureObject: React.FC<TopicArchitectureObjectProps> = ({ topicId }) => {
  if (topicId.includes('signal') || topicId.includes('computed') || topicId.includes('effect')) {
    return <AngularSignalsGraphVisualizer />;
  }
  if (topicId.includes('zoneless') || topicId.includes('zone') || topicId.includes('change-detection')) {
    return <ZonelessTurboEngine />;
  }
  if (topicId.includes('standalone') || topicId.includes('module')) {
    return <StandaloneModularInspector />;
  }
  if (topicId.includes('dependency') || topicId.includes('di') || topicId.includes('inject') || topicId.includes('service')) {
    return <HierarchicalDiTreeVisualizer />;
  }
  if (topicId.includes('defer') || topicId.includes('control-flow') || topicId.includes('syntax')) {
    return <ControlFlowDeferVisualizer />;
  }
  if (topicId.includes('projection') || topicId.includes('content') || topicId.includes('pipe') || topicId.includes('let')) {
    return <ContentProjectionSlotMatrix />;
  }
  if (topicId.includes('store') || topicId.includes('ngrx') || topicId.includes('state')) {
    return <SignalStoreAtomicVault />;
  }

  return <UniversalAngularTelemetry topicId={topicId} />;
};

// ==========================================
// 1. ANGULAR SIGNALS DEPENDENCY GRAPH
// ==========================================
const AngularSignalsGraphVisualizer: React.FC = () => {
  const [count, setCount] = useState<number>(5);

  const double = count * 2;
  const isEven = double % 4 === 0;

  return (
    <div className="p-6 rounded-3xl bg-slate-950/90 border border-rose-500/30 shadow-2xl space-y-5">
      <div className="flex items-center justify-between flex-wrap gap-2">
        <div className="flex items-center gap-2 text-rose-400 font-bold text-sm tracking-wide uppercase">
          <Activity className="w-4 h-4 animate-pulse" /> Interactive Architecture Object: Angular 19+ Fine-Grained Signals Graph
        </div>
        <span className="text-[11px] px-2.5 py-0.5 rounded-full bg-rose-500/20 text-rose-300 border border-rose-500/40 font-mono">
          Push-Pull Reactivity
        </span>
      </div>

      <p className="text-xs text-slate-300">
        Angular Signals form an exact dependency graph. When a writable signal changes, dirty flags push downstream, but computed values are pulled lazily only when read!
      </p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-3 font-mono text-xs">
        {/* Node 1: Writable Signal */}
        <div className="p-4 rounded-2xl bg-slate-900 border border-rose-500/40 space-y-2">
          <div className="flex justify-between items-center">
            <span className="text-[10px] text-rose-400 uppercase font-bold">1. Writable Signal</span>
            <button
              onClick={() => { sounds.playSuccess(); setCount(c => c + 1); }}
              className="px-2 py-0.5 rounded bg-rose-600 text-white font-bold hover:bg-rose-500"
            >
              count.set() +1
            </button>
          </div>
          <div className="text-sm font-bold text-white">const count = signal({count});</div>
          <p className="text-[10px] text-slate-400">Source of truth node in memory.</p>
        </div>

        {/* Node 2: Computed Signal */}
        <div className="p-4 rounded-2xl bg-slate-900 border border-purple-500/40 space-y-2">
          <div className="text-[10px] text-purple-400 uppercase font-bold">2. Computed Node (Memoized)</div>
          <div className="text-sm font-bold text-white">double() = {double}</div>
          <p className="text-[10px] text-slate-400">Lazy memoized derivation. Recalculates only when count changes.</p>
        </div>

        {/* Node 3: Effect Observer */}
        <div className="p-4 rounded-2xl bg-slate-900 border border-emerald-500/40 space-y-2">
          <div className="text-[10px] text-emerald-400 uppercase font-bold">3. Reactive Effect</div>
          <div className="text-sm font-bold text-white">isEven: {isEven ? 'TRUE' : 'FALSE'}</div>
          <p className="text-[10px] text-slate-400">Scheduled side-effect executing cleanly in microtask queue.</p>
        </div>
      </div>
    </div>
  );
};

// ==========================================
// 2. ZONELESS TURBO ENGINE
// ==========================================
const ZonelessTurboEngine: React.FC = () => {
  const [isZoneless, setIsZoneless] = useState(true);

  return (
    <div className="p-6 rounded-3xl bg-slate-950/90 border border-rose-500/30 shadow-2xl space-y-5">
      <div className="flex items-center justify-between flex-wrap gap-2">
        <div className="flex items-center gap-2 text-rose-400 font-bold text-sm tracking-wide uppercase">
          <Zap className="w-4 h-4 animate-pulse" /> Interactive Architecture Object: Zoneless vs Zone.js Monkey-Patching
        </div>
        <span className="text-[11px] px-2.5 py-0.5 rounded-full bg-rose-500/20 text-rose-300 border border-rose-500/40 font-mono">
          Angular 19+ Zoneless
        </span>
      </div>

      <div className="flex gap-2 font-mono text-xs">
        <button
          onClick={() => { sounds.playSwitch(); setIsZoneless(false); }}
          className={`flex-1 py-2 rounded-xl border transition-all ${
            !isZoneless ? 'bg-slate-800 text-white font-bold' : 'bg-slate-900 border-slate-800 text-slate-400'
          }`}
        >
          Legacy Zone.js (Global Dirty-Check)
        </button>
        <button
          onClick={() => { sounds.playLevelUp(); setIsZoneless(true); confetti({ particleCount: 20, spread: 40 }); }}
          className={`flex-1 py-2 rounded-xl border transition-all ${
            isZoneless ? 'bg-rose-600 text-white font-bold shadow-md shadow-rose-500/30' : 'bg-slate-900 border-slate-800 text-slate-400'
          }`}
        >
          provideExperimentalZonelessChangeDetection()
        </button>
      </div>

      <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 font-mono text-xs space-y-2">
        {isZoneless ? (
          <div className="text-emerald-300 space-y-1">
            <span className="text-white font-bold block">⚡ 0 KB Zone.js Bundle Overhead &bull; Direct Signal Notifications:</span>
            <p>Components notify the scheduler directly when their signals change. Zero monkey-patching of setTimeout, addEventListener, or Promise!</p>
          </div>
        ) : (
          <div className="text-slate-400 space-y-1">
            <span className="text-white font-bold block">Legacy Zone.js Monkey-Patching:</span>
            <p>Every single asynchronous event triggers a top-to-bottom re-check of the entire component tree. 35 KB extra bundle size.</p>
          </div>
        )}
      </div>
    </div>
  );
};

// ==========================================
// 3. STANDALONE MODULAR INSPECTOR
// ==========================================
const StandaloneModularInspector: React.FC = () => {
  return (
    <div className="p-6 rounded-3xl bg-slate-950/90 border border-rose-500/30 shadow-2xl space-y-5">
      <div className="flex items-center justify-between flex-wrap gap-2">
        <div className="flex items-center gap-2 text-rose-400 font-bold text-sm tracking-wide uppercase">
          <Layers className="w-4 h-4 animate-pulse" /> Interactive Architecture Object: Standalone Components Architecture
        </div>
        <span className="text-[11px] px-2.5 py-0.5 rounded-full bg-rose-500/20 text-rose-300 border border-rose-500/40 font-mono">
          standalone: true (Default)
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 font-mono text-xs">
        <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-1">
          <span className="text-rose-400 font-bold block">@Component({'{ standalone: true }'})</span>
          <p className="text-slate-400 text-[11px]">Carries its own dependencies in <code>imports: [Card, Button]</code> without central NgModule registration.</p>
        </div>
        <div className="p-4 rounded-xl bg-slate-900 border border-rose-500/40 space-y-1">
          <span className="text-emerald-400 font-bold block">Instant Lazy Loading</span>
          <p className="text-slate-400 text-[11px]">Route chunks bundle in 1 line: <code>loadComponent: () =&gt; import('./user.component')</code>.</p>
        </div>
      </div>
    </div>
  );
};

// ==========================================
// 4. HIERARCHICAL DI TREE
// ==========================================
const HierarchicalDiTreeVisualizer: React.FC = () => {
  const [level, setLevel] = useState<'root' | 'element'>('root');

  return (
    <div className="p-6 rounded-3xl bg-slate-950/90 border border-rose-500/30 shadow-2xl space-y-5">
      <div className="flex items-center justify-between flex-wrap gap-2">
        <div className="flex items-center gap-2 text-rose-400 font-bold text-sm tracking-wide uppercase">
          <Shield className="w-4 h-4 animate-pulse" /> Interactive Architecture Object: Hierarchical Dependency Injection Tree
        </div>
        <span className="text-[11px] px-2.5 py-0.5 rounded-full bg-rose-500/20 text-rose-300 border border-rose-500/40 font-mono">
          inject() Function
        </span>
      </div>

      <div className="flex gap-2 font-mono text-xs">
        <button
          onClick={() => { sounds.playSwitch(); setLevel('root'); }}
          className={`flex-1 py-2 rounded-xl border transition-all ${
            level === 'root' ? 'bg-rose-600 text-white font-bold' : 'bg-slate-900 border-slate-800 text-slate-400'
          }`}
        >
          providedIn: 'root' (Global Singleton)
        </button>
        <button
          onClick={() => { sounds.playSwitch(); setLevel('element'); }}
          className={`flex-1 py-2 rounded-xl border transition-all ${
            level === 'element' ? 'bg-purple-600 text-white font-bold' : 'bg-slate-900 border-slate-800 text-slate-400'
          }`}
        >
          providers: [LocalService] (Scoped Instance)
        </button>
      </div>

      <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 font-mono text-xs">
        {level === 'root' ? (
          <p className="text-rose-300">
            <strong>Environment Injector:</strong> Single shared instance across the entire application lifecycle. Tree-shakable if unreferenced.
          </p>
        ) : (
          <p className="text-purple-300">
            <strong>Element Node Injector:</strong> A new independent service instance is created for each component instance and destroyed on component teardown.
          </p>
        )}
      </div>
    </div>
  );
};

// ==========================================
// 5. CONTROL FLOW & @DEFER VISUALIZER
// ==========================================
const ControlFlowDeferVisualizer: React.FC = () => {
  const [isDeferred, setIsDeferred] = useState(false);

  return (
    <div className="p-6 rounded-3xl bg-slate-950/90 border border-rose-500/30 shadow-2xl space-y-5">
      <div className="flex items-center justify-between flex-wrap gap-2">
        <div className="flex items-center gap-2 text-rose-400 font-bold text-sm tracking-wide uppercase">
          <Sliders className="w-4 h-4 animate-pulse" /> Interactive Architecture Object: @defer (on viewport) Lazy Hydration
        </div>
        <span className="text-[11px] px-2.5 py-0.5 rounded-full bg-rose-500/20 text-rose-300 border border-rose-500/40 font-mono">
          Built-in Chunking
        </span>
      </div>

      <button
        onClick={() => { sounds.playLevelUp(); setIsDeferred(!isDeferred); if (!isDeferred) confetti({ particleCount: 20, spread: 40 }); }}
        className={`w-full py-2.5 rounded-xl border font-mono text-xs font-bold transition-all ${
          isDeferred ? 'bg-emerald-600 text-slate-950 shadow-md shadow-emerald-500/30' : 'bg-rose-600 text-white'
        }`}
      >
        {isDeferred ? '⚡ Viewport Entered: @defer Chunk Downloaded & Hydrated!' : '📜 Scroll Trigger: @placeholder State (Zero JS Downloaded)'}
      </button>

      <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 font-mono text-xs space-y-1">
        <span className="text-slate-400 block text-[10px] uppercase">Template Directives:</span>
        <div className="text-purple-300">@defer (on viewport; prefetch on idle) {'{ <heavy-analytics-chart /> }'}</div>
        <div className="text-slate-400">@placeholder {'{ <skeleton-card /> }'}</div>
      </div>
    </div>
  );
};

// ==========================================
// 6. CONTENT PROJECTION & @LET
// ==========================================
const ContentProjectionSlotMatrix: React.FC = () => {
  return (
    <div className="p-6 rounded-3xl bg-slate-950/90 border border-rose-500/30 shadow-2xl space-y-5">
      <div className="flex items-center justify-between flex-wrap gap-2">
        <div className="flex items-center gap-2 text-rose-400 font-bold text-sm tracking-wide uppercase">
          <Code className="w-4 h-4 animate-pulse" /> Interactive Architecture Object: Multi-Slot Projection &amp; @let
        </div>
        <span className="text-[11px] px-2.5 py-0.5 rounded-full bg-rose-500/20 text-rose-300 border border-rose-500/40 font-mono">
          Angular 18+ @let
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 font-mono text-xs">
        <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-1">
          <span className="text-rose-400 font-bold block">&lt;ng-content select="[card-header]"&gt;</span>
          <p className="text-slate-400 text-[11px]">Multi-slot projected template slot targeting custom CSS selectors.</p>
        </div>
        <div className="p-4 rounded-xl bg-slate-900 border border-rose-500/40 space-y-1">
          <span className="text-cyan-400 font-bold block">@let total = price() * 1.08;</span>
          <p className="text-slate-400 text-[11px]">Template-local memoized variable. Computed once per render, avoiding duplicate expressions!</p>
        </div>
      </div>
    </div>
  );
};

// ==========================================
// 7. SIGNALSTORE ATOMIC VAULT
// ==========================================
const SignalStoreAtomicVault: React.FC = () => {
  const [users, setUsers] = useState(['Alex', 'Sam']);

  return (
    <div className="p-6 rounded-3xl bg-slate-950/90 border border-rose-500/30 shadow-2xl space-y-5">
      <div className="flex items-center justify-between flex-wrap gap-2">
        <div className="flex items-center gap-2 text-rose-400 font-bold text-sm tracking-wide uppercase">
          <Database className="w-4 h-4 animate-pulse" /> Interactive Architecture Object: NgRx SignalStore Atomic Vault
        </div>
        <span className="text-[11px] px-2.5 py-0.5 rounded-full bg-rose-500/20 text-rose-300 border border-rose-500/40 font-mono">
          signalStore()
        </span>
      </div>

      <div className="flex items-center justify-between p-4 rounded-2xl bg-slate-900 border border-slate-800 font-mono text-xs">
        <div>
          <span className="text-slate-400 block text-[10px] uppercase">Active Entities:</span>
          <div className="text-white font-bold">{users.join(', ')} ({users.length})</div>
        </div>
        <button
          onClick={() => { sounds.playSuccess(); setUsers([...users, `User_${users.length + 1}`]); }}
          className="px-3 py-1.5 rounded-xl bg-rose-600 text-white font-bold hover:bg-rose-500"
        >
          patchState() Add
        </button>
      </div>
    </div>
  );
};

// ==========================================
// DEFAULT UNIVERSAL ANGULAR TELEMETRY
// ==========================================
const UniversalAngularTelemetry: React.FC<{ topicId: string }> = ({ topicId }) => {
  const [pulse, setPulse] = useState(1);

  return (
    <div className="p-6 rounded-3xl bg-slate-950/90 border border-rose-500/30 shadow-2xl space-y-5">
      <div className="flex items-center justify-between flex-wrap gap-2">
        <div className="flex items-center gap-2 text-rose-400 font-bold text-sm tracking-wide uppercase">
          <Activity className="w-4 h-4 animate-pulse" /> Animated Architecture Object: Angular 19+ Engine Pipeline
        </div>
        <button
          onClick={() => { sounds.playLevelUp(); setPulse(p => p + 1); confetti({ particleCount: 15, spread: 35 }); }}
          className="px-2.5 py-1 rounded-full bg-rose-500/20 hover:bg-rose-500/30 text-rose-300 border border-rose-500/40 font-mono text-xs flex items-center gap-1.5"
        >
          <Sparkles className="w-3 h-3 text-rose-400" /> Pulse Telemetry (#{pulse})
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-4 gap-3 font-mono text-xs">
        <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 space-y-1">
          <span className="text-[10px] text-slate-500 uppercase">Input Signal</span>
          <div className="font-bold text-rose-400">signal.set()</div>
          <p className="text-[10px] text-slate-400">Value written</p>
        </div>
        <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 space-y-1">
          <span className="text-[10px] text-slate-500 uppercase">Graph Mark</span>
          <div className="font-bold text-purple-400">Consumer Dirty</div>
          <p className="text-[10px] text-slate-400">Pushed to nodes</p>
        </div>
        <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 space-y-1">
          <span className="text-[10px] text-slate-500 uppercase">Scheduler</span>
          <div className="font-bold text-cyan-400">Zoneless Loop</div>
          <p className="text-[10px] text-slate-400">Microtask queue</p>
        </div>
        <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 space-y-1">
          <span className="text-[10px] text-slate-500 uppercase">Targeted Update</span>
          <div className="font-bold text-emerald-400">DOM Sync</div>
          <p className="text-[10px] text-slate-400">Surgical DOM update</p>
        </div>
      </div>
    </div>
  );
};
