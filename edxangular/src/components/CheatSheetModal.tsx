import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { X, BookOpen, Check, Layers, Cpu, Zap, Shield, Sparkles, Activity } from 'lucide-react';
import { sounds } from '../utils/sound';

interface CheatSheetModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const CheatSheetModal: React.FC<CheatSheetModalProps> = ({ isOpen, onClose }) => {
  const [activeTab, setActiveTab] = useState<'decisionTree' | 'rxjsFlattening' | 'signalsMatrix' | 'controlFlow'>('decisionTree');

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-md">
      <div className="fixed inset-0" onClick={onClose} />

      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        className="relative z-10 w-full max-w-4xl rounded-2xl bg-slate-900 border border-slate-700/80 shadow-2xl overflow-hidden flex flex-col max-h-[85vh]"
      >
        {/* Header */}
        <div className="p-4 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <span className="p-1.5 rounded-lg bg-rose-500/10 text-rose-400">
              <BookOpen className="w-5 h-5" />
            </span>
            <div>
              <h3 className="text-base font-bold text-slate-100">Modern Angular Architecture Cheatsheet</h3>
              <p className="text-xs text-slate-400">Angular 19/20+ Decision Trees, RxJS Operators, Signals & Security</p>
            </div>
          </div>
          <button
            onClick={() => {
              sounds.playClick();
              onClose();
            }}
            className="p-1 rounded-lg text-slate-500 hover:text-slate-300"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab Selector */}
        <div className="flex items-center gap-2 p-3 border-b border-slate-800 bg-slate-950/60 overflow-x-auto text-xs font-semibold">
          <button
            onClick={() => {
              sounds.playSwitch();
              setActiveTab('decisionTree');
            }}
            className={`px-3 py-1.5 rounded-lg transition-all ${
              activeTab === 'decisionTree' ? 'bg-rose-600 text-white font-bold' : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            1. Reactive Decision Tree
          </button>
          <button
            onClick={() => {
              sounds.playSwitch();
              setActiveTab('rxjsFlattening');
            }}
            className={`px-3 py-1.5 rounded-lg transition-all ${
              activeTab === 'rxjsFlattening' ? 'bg-rose-600 text-white font-bold' : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            2. RxJS Flattening Matrix
          </button>
          <button
            onClick={() => {
              sounds.playSwitch();
              setActiveTab('signalsMatrix');
            }}
            className={`px-3 py-1.5 rounded-lg transition-all ${
              activeTab === 'signalsMatrix' ? 'bg-rose-600 text-white font-bold' : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            3. Signals & Queries Matrix
          </button>
          <button
            onClick={() => {
              sounds.playSwitch();
              setActiveTab('controlFlow');
            }}
            className={`px-3 py-1.5 rounded-lg transition-all ${
              activeTab === 'controlFlow' ? 'bg-rose-600 text-white font-bold' : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            4. Control Flow, @let & @defer
          </button>
        </div>

        {/* Modal Content */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6 text-xs text-slate-300">
          {activeTab === 'decisionTree' && (
            <div className="space-y-4">
              <h4 className="font-bold text-rose-400 text-sm">Angular Reactivity Decision Flow:</h4>
              <div className="space-y-3 font-mono">
                <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 space-y-1">
                  <div className="text-rose-300 font-bold">Q: Is the value synchronous state needed for UI template display?</div>
                  <div className="pl-4 text-emerald-400">↳ Direct state → Use <code className="text-white bg-slate-800 px-1 py-0.5 rounded">signal(initialValue)</code>.</div>
                  <div className="pl-4 text-cyan-400">↳ Derived calculation from other signals → Use <code className="text-white bg-slate-800 px-1 py-0.5 rounded">computed(() =&gt; formula)</code> (Memoized).</div>
                  <div className="pl-4 text-amber-400">↳ State linked to input that must reset on change → Use <code className="text-white bg-slate-800 px-1 py-0.5 rounded">linkedSignal()</code>.</div>
                  <div className="pl-4 text-purple-400">↳ Two-way parent-child sync → Use <code className="text-white bg-slate-800 px-1 py-0.5 rounded">model()</code>.</div>
                </div>

                <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 space-y-1">
                  <div className="text-rose-300 font-bold">Q: Is the operation asynchronous or time-coordinated (debouncing, websockets, cancellation)?</div>
                  <div className="pl-4 text-purple-400">↳ Time streams, aborts, websocket events → Use <code className="text-white bg-slate-800 px-1 py-0.5 rounded">RxJS Observable</code> with operators.</div>
                  <div className="pl-4 text-emerald-400">↳ Convert stream to Signal for HTML display → Use <code className="text-white bg-slate-800 px-1 py-0.5 rounded">toSignal(stream$)</code>.</div>
                  <div className="pl-4 text-rose-400">↳ Destroy subscriptions automatically → Use <code className="text-white bg-slate-800 px-1 py-0.5 rounded">takeUntilDestroyed()</code>.</div>
                </div>

                <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 space-y-1">
                  <div className="text-rose-300 font-bold">Q: How should I query DOM elements or child components?</div>
                  <div className="pl-4 text-cyan-400">↳ DOM or Component query → Use <code className="text-white bg-slate-800 px-1 py-0.5 rounded">viewChild()</code> / <code className="text-white bg-slate-800 px-1 py-0.5 rounded">contentChild()</code> (Signal Queries).</div>
                  <div className="pl-4 text-emerald-400">↳ Safe DOM measurements → Use <code className="text-white bg-slate-800 px-1 py-0.5 rounded">afterNextRender()</code> (SSR safe).</div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'rxjsFlattening' && (
            <div className="space-y-4">
              <h4 className="font-bold text-rose-400 text-sm">RxJS Higher-Order Flattening Operators Matrix:</h4>
              <div className="overflow-x-auto">
                <table className="w-full text-left font-mono border-collapse text-xs">
                  <thead>
                    <tr className="border-b border-slate-800 text-slate-400 text-[11px]">
                      <th className="py-2 pr-4">Operator</th>
                      <th className="py-2 pr-4">Concurrency Strategy</th>
                      <th className="py-2 pr-4">Primary Production Use-Case</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800/80">
                    <tr>
                      <td className="py-2.5 pr-4 text-rose-400 font-bold">switchMap</td>
                      <td className="py-2.5 pr-4 text-slate-300">Cancels previous active inner observable; switches to newest</td>
                      <td className="py-2.5 text-slate-400">Search typeahead, autocomplete, route parameter switches</td>
                    </tr>
                    <tr>
                      <td className="py-2.5 pr-4 text-emerald-400 font-bold">exhaustMap</td>
                      <td className="py-2.5 pr-4 text-slate-300">Ignores/drops new emissions until current inner completes</td>
                      <td className="py-2.5 text-slate-400">Login button, checkout "Pay Now", double-submit protection</td>
                    </tr>
                    <tr>
                      <td className="py-2.5 pr-4 text-purple-400 font-bold">concatMap</td>
                      <td className="py-2.5 pr-4 text-slate-300">Queues inner observables; executes sequentially in strict order</td>
                      <td className="py-2.5 text-slate-400">File upload queues, strictly sequenced database writes</td>
                    </tr>
                    <tr>
                      <td className="py-2.5 pr-4 text-cyan-400 font-bold">mergeMap</td>
                      <td className="py-2.5 pr-4 text-slate-300">Executes all inner observables concurrently in parallel</td>
                      <td className="py-2.5 text-slate-400">Independent parallel entity fetches, bulk batch deletes</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeTab === 'signalsMatrix' && (
            <div className="space-y-4">
              <h4 className="font-bold text-rose-400 text-sm">Angular Signals & Queries vs Legacy Decorators:</h4>
              <div className="overflow-x-auto">
                <table className="w-full text-left font-mono border-collapse">
                  <thead>
                    <tr className="border-b border-slate-800 text-slate-400 text-[11px]">
                      <th className="py-2 pr-4">Legacy Decorator</th>
                      <th className="py-2 pr-4">Modern Angular 17-19</th>
                      <th className="py-2 pr-4">Primary Advantage</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800/80">
                    <tr>
                      <td className="py-2 pr-4 text-rose-400">@Input() prop: string</td>
                      <td className="py-2 pr-4 text-emerald-400 font-bold">prop = input.required&lt;string&gt;()</td>
                      <td className="py-2 text-slate-400">Auto-participates in computed(); zero ngOnChanges</td>
                    </tr>
                    <tr>
                      <td className="py-2 pr-4 text-rose-400">@Output() ev = new EventEmitter()</td>
                      <td className="py-2 pr-4 text-emerald-400 font-bold">ev = output&lt;string&gt;()</td>
                      <td className="py-2 text-slate-400">Lighter callback without RxJS overhead</td>
                    </tr>
                    <tr>
                      <td className="py-2 pr-4 text-rose-400">@ViewChild('box') box!: ElementRef</td>
                      <td className="py-2 pr-4 text-emerald-400 font-bold">box = viewChild&lt;ElementRef&gt;('box')</td>
                      <td className="py-2 text-slate-400">Signal-based query; zero ngAfterViewInit timing bugs</td>
                    </tr>
                    <tr>
                      <td className="py-2 pr-4 text-rose-400">@ContentChild(Tab) tab!: Tab</td>
                      <td className="py-2 pr-4 text-emerald-400 font-bold">tab = contentChild(TabComponent)</td>
                      <td className="py-2 text-slate-400">Signal-based slot projected query</td>
                    </tr>
                    <tr>
                      <td className="py-2 pr-4 text-rose-400">constructor(private svc: MyService)</td>
                      <td className="py-2 pr-4 text-emerald-400 font-bold">private svc = inject(MyService)</td>
                      <td className="py-2 text-slate-400">Composable DI utilities; no super() prop-drilling</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeTab === 'controlFlow' && (
            <div className="space-y-4">
              <h4 className="font-bold text-rose-400 text-sm">Control Flow, Template @let & @defer:</h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 font-mono text-xs">
                <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 space-y-2">
                  <span className="text-cyan-400 font-bold block">Modern Template @let Variables:</span>
                  <pre className="text-slate-300">
{`<!-- Inline memoized template variable! -->
@let total = price() * quantity();
@let discount = total > 100 ? total * 0.1 : 0;

<p>Subtotal: {{ total | currency }}</p>
<p>Discount: {{ discount | currency }}</p>`}
                  </pre>
                </div>

                <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 space-y-2">
                  <span className="text-amber-400 font-bold block">Multi-Slot Content Projection:</span>
                  <pre className="text-slate-300">
{`<div class="card">
  <ng-content select="[card-header]">
    Default Header
  </ng-content>
  <ng-content select="[card-body]" />
</div>`}
                  </pre>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-slate-950 border border-rose-500/30 font-mono text-xs space-y-2">
                <span className="text-rose-400 font-bold block">@defer Trigger Summary:</span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-slate-300">
                  <div>• <code className="text-white">on viewport</code>: Enters browser screen (IntersectionObserver)</div>
                  <div>• <code className="text-white">on interaction</code>: Clicked by user</div>
                  <div>• <code className="text-white">on hover</code>: Mouse hovered over placeholder</div>
                  <div>• <code className="text-white">prefetch on idle</code>: Downloads chunk when browser is idle</div>
                </div>
              </div>
            </div>
          )}
        </div>
      </motion.div>
    </div>
  );
};
