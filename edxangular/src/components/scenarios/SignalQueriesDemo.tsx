import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Eye, Code2, Plus, Trash2, CheckCircle2, Box, Sparkles, Layers } from 'lucide-react';
import { sounds } from '../../utils/sound';

interface DynamicCard {
  id: number;
  title: string;
  badge: string;
}

export const SignalQueriesDemo: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('Signal');
  const [cards, setCards] = useState<DynamicCard[]>([
    { id: 1, title: 'Zoneless Microtask Scheduler', badge: 'Signal Query' },
    { id: 2, title: 'Dynamic ViewContainerRef', badge: 'Dynamic' },
  ]);
  const [activeQueryMode, setActiveQueryMode] = useState<'viewChild' | 'viewChildren'>('viewChild');
  const [measuredDimensions, setMeasuredDimensions] = useState<{ width: number; height: number }>({ width: 320, height: 180 });

  const addDynamicComponent = () => {
    sounds.playClick();
    const nextId = cards.length + 1;
    const newCard: DynamicCard = {
      id: Date.now(),
      title: `Dynamic Widget Component #${nextId}`,
      badge: 'Dynamic Instantiation',
    };
    setCards(prev => [...prev, newCard]);
  };

  const removeComponent = (id: number) => {
    sounds.playClick();
    setCards(prev => prev.filter(c => c.id !== id));
  };

  const measureDomNode = () => {
    sounds.playSuccess();
    setMeasuredDimensions({
      width: Math.floor(300 + Math.random() * 80),
      height: Math.floor(160 + Math.random() * 40),
    });
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 p-4 rounded-xl bg-slate-900/60 border border-slate-800">
        <div>
          <h3 className="text-lg font-bold text-slate-100 flex items-center gap-2">
            <Eye className="w-5 h-5 text-rose-500" /> Signal Queries (viewChild / contentChild) & Dynamic Components Lab
          </h3>
          <p className="text-xs text-slate-400">
            Compare modern Signal Queries vs legacy @ViewChild decorators and inspect dynamic runtime instantiation with <code className="text-rose-400">ViewContainerRef</code>.
          </p>
        </div>
        <button
          onClick={measureDomNode}
          className="px-3 py-1.5 rounded-lg bg-rose-600 hover:bg-rose-500 text-white text-xs font-bold transition-all shadow-md flex items-center gap-1.5"
        >
          <Sparkles className="w-3.5 h-3.5" /> Measure DOM (afterNextRender)
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Left: Interactive DOM Slot & Dynamic Components */}
        <div className="p-5 rounded-2xl bg-slate-900/50 border border-slate-800 space-y-4">
          <div className="flex justify-between items-center text-xs font-mono">
            <span className="text-slate-400 uppercase">Interactive Host View</span>
            <button
              onClick={addDynamicComponent}
              className="px-2.5 py-1 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold flex items-center gap-1"
            >
              <Plus className="w-3.5 h-3.5" /> + createComponent()
            </button>
          </div>

          {/* Measured Target Canvas / Box */}
          <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2">
            <div className="flex justify-between items-center text-xs font-mono">
              <span className="text-rose-400 font-bold">#targetBox = viewChild.required&lt;ElementRef&gt;('targetBox')</span>
              <span className="text-emerald-400">{measuredDimensions.width}px × {measuredDimensions.height}px</span>
            </div>
            <div
              style={{ height: `${measuredDimensions.height}px` }}
              className="rounded-lg bg-slate-900 border border-dashed border-rose-500/40 p-4 flex flex-col items-center justify-center text-center transition-all duration-300"
            >
              <Box className="w-8 h-8 text-rose-400 mb-2" />
              <div className="text-xs font-mono text-slate-200">Live Measured DOM Element</div>
              <div className="text-[10px] text-slate-500 font-mono">Safe SSR access via afterNextRender()</div>
            </div>
          </div>

          {/* Dynamic Component Slots */}
          <div className="space-y-2">
            <span className="text-xs font-mono text-slate-400 uppercase">
              viewChildren query: {cards.length} Dynamic Components Active
            </span>
            <div className="space-y-2 max-h-[180px] overflow-y-auto">
              {cards.map((c, i) => (
                <div
                  key={c.id}
                  className="p-2.5 rounded-lg bg-slate-950 border border-slate-800 flex items-center justify-between text-xs font-mono"
                >
                  <div className="flex items-center gap-2">
                    <span className="w-5 h-5 rounded-full bg-slate-900 text-slate-400 flex items-center justify-center text-[10px]">
                      {i + 1}
                    </span>
                    <span className="text-slate-200">{c.title}</span>
                  </div>
                  <button
                    onClick={() => removeComponent(c.id)}
                    className="text-slate-500 hover:text-rose-400 transition-colors"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right: Code Comparison & Timing Safety */}
        <div className="p-5 rounded-2xl bg-slate-900/50 border border-slate-800 space-y-4">
          <span className="text-xs font-mono uppercase tracking-wider text-slate-400 block">
            Signal Queries vs Legacy Decorators
          </span>

          <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 font-mono text-xs overflow-x-auto text-rose-300 space-y-2">
            <div className="text-slate-500">// 1. Modern Signal Query (Angular 17.2+):</div>
            <pre><code>{`// Read-only Signal representation of the query!
boxRef = viewChild.required<ElementRef>('targetBox');
childWidgets = viewChildren(ChildWidgetComponent);

constructor() {
  // SSR-Safe DOM inspection:
  afterNextRender(() => {
    const el = this.boxRef().nativeElement;
    console.log('DOM Width:', el.offsetWidth);
  });
}`}</code></pre>

            <div className="text-slate-500 pt-2">// 2. Dynamic Component Instantiation:</div>
            <pre><code>{`const container = this.slotRef(); // ViewContainerRef
const comp = container.createComponent(DynamicModalComponent);
comp.setInput('title', 'Welcome to Signals!');
// Clean teardown:
comp.destroy();`}</code></pre>
          </div>

          <div className="p-3.5 rounded-xl bg-slate-950/70 border border-slate-800 text-xs text-slate-400 space-y-1">
            <strong className="text-slate-200 block font-semibold">Zero ngAfterViewInit Timing Glitches:</strong>
            <p>
              In legacy Angular, accessing <code className="text-rose-300">@ViewChild</code> before <code className="text-slate-300">ngAfterViewInit</code> threw undefined errors, and updating state inside it caused dreaded <code className="text-amber-400">ExpressionChangedAfterItHasBeenCheckedError</code>. Modern Signal Queries evaluate seamlessly in the reactive graph.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
