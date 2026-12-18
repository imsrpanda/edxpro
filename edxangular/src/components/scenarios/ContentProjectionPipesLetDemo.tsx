import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Layers, Sparkles, Sliders, CheckCircle2, Calculator, Tag } from 'lucide-react';
import { sounds } from '../../utils/sound';

export const ContentProjectionPipesLetDemo: React.FC = () => {
  const [headerTitle, setHeaderTitle] = useState('Enterprise Analytics Card');
  const [cardTheme, setCardTheme] = useState<'cyan' | 'rose' | 'amber'>('rose');
  const [quantity, setQuantity] = useState(4);
  const [unitPrice, setUnitPrice] = useState(149.99);
  const [discountPercent, setDiscountPercent] = useState(15);
  const [rawDate, setRawDate] = useState('2026-11-19T14:30:00Z');

  // Simulated @let template expressions
  const subtotal = quantity * unitPrice;
  const discountAmount = +(subtotal * (discountPercent / 100)).toFixed(2);
  const total = +(subtotal - discountAmount).toFixed(2);

  // Pure Pipe simulations
  const formattedCurrency = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(total);
  const formattedDate = new Date(rawDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 p-4 rounded-xl bg-slate-900/60 border border-slate-800">
        <div>
          <h3 className="text-lg font-bold text-slate-100 flex items-center gap-2">
            <Layers className="w-5 h-5 text-rose-500" /> Content Projection (&lt;ng-content&gt;), Pipes & @let Laboratory
          </h3>
          <p className="text-xs text-slate-400">
            Experiment with multi-slot content projection, pure pipe transforms, and Angular's modern <code className="text-rose-400">@let</code> variable declaration.
          </p>
        </div>
        <div className="flex items-center gap-2 text-xs font-mono px-3 py-1.5 rounded-full bg-rose-950/60 border border-rose-500/30 text-rose-300">
          <Sparkles className="w-3.5 h-3.5" /> Modern Template Ergonomics
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Left: Interactive Controls & Projected Card */}
        <div className="p-5 rounded-2xl bg-slate-900/50 border border-slate-800 space-y-4">
          <span className="text-xs font-mono uppercase tracking-wider text-slate-400 block">
            1. Multi-Slot Projection & Template @let Controls
          </span>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
            <div>
              <label className="text-[11px] font-mono text-slate-400 block mb-1">Quantity</label>
              <input
                type="number"
                min="1"
                max="20"
                value={quantity}
                onChange={e => {
                  sounds.playClick();
                  setQuantity(Math.max(1, Number(e.target.value)));
                }}
                className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2 text-xs font-mono text-slate-100 focus:outline-none focus:border-rose-500"
              />
            </div>
            <div>
              <label className="text-[11px] font-mono text-slate-400 block mb-1">Unit Price ($)</label>
              <input
                type="number"
                step="10"
                value={unitPrice}
                onChange={e => {
                  sounds.playClick();
                  setUnitPrice(Number(e.target.value));
                }}
                className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2 text-xs font-mono text-slate-100 focus:outline-none focus:border-rose-500"
              />
            </div>
            <div>
              <label className="text-[11px] font-mono text-slate-400 block mb-1">Discount %</label>
              <input
                type="number"
                min="0"
                max="50"
                value={discountPercent}
                onChange={e => {
                  sounds.playClick();
                  setDiscountPercent(Number(e.target.value));
                }}
                className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2 text-xs font-mono text-slate-100 focus:outline-none focus:border-rose-500"
              />
            </div>
          </div>

          {/* Simulated Component with Multi-slot Projection */}
          <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-3">
            <div className="text-[10px] font-mono text-slate-500 uppercase flex justify-between items-center">
              <span>&lt;app-card&gt; Host Component</span>
              <span className="text-rose-400 font-bold">Multi-Slot Projected</span>
            </div>

            {/* Slot 1: Header */}
            <div className="p-2.5 rounded-lg bg-slate-900 border border-rose-500/30 flex items-center justify-between">
              <span className="text-xs font-bold text-rose-300">
                &lt;ng-content select="[card-header]" /&gt;
              </span>
              <span className="text-xs font-mono text-slate-200">{headerTitle}</span>
            </div>

            {/* Slot 2: Body with @let & Pipes */}
            <div className="p-3 rounded-lg bg-slate-900 border border-cyan-500/30 space-y-2">
              <span className="text-[11px] font-mono text-cyan-400 block">
                &lt;ng-content select="[card-body]" /&gt;
              </span>
              
              <div className="p-2.5 rounded bg-slate-950 border border-slate-800 space-y-1 font-mono text-xs">
                <div className="text-slate-400 flex justify-between">
                  <span>@let subtotal = qty() * price:</span>
                  <span className="text-slate-200">${subtotal.toFixed(2)}</span>
                </div>
                <div className="text-slate-400 flex justify-between">
                  <span>@let discount = subtotal * 15%:</span>
                  <span className="text-amber-400">-${discountAmount}</span>
                </div>
                <div className="text-slate-100 font-bold flex justify-between pt-1 border-t border-slate-800">
                  <span className="text-emerald-400">Total with currency pipe:</span>
                  <span className="text-emerald-400">{formattedCurrency}</span>
                </div>
                <div className="text-[10px] text-slate-500 pt-1 flex justify-between">
                  <span>Date Pipe: rawDate | date:'mediumDate'</span>
                  <span>{formattedDate}</span>
                </div>
              </div>
            </div>

            {/* Slot 3: Actions Fallback */}
            <div className="p-2 rounded-lg bg-slate-900/60 border border-slate-800 flex justify-end gap-2">
              <button
                onClick={() => {
                  sounds.playSuccess();
                  alert(`Order confirmed for ${formattedCurrency}!`);
                }}
                className="px-3 py-1 rounded bg-rose-600 hover:bg-rose-500 text-white text-xs font-bold transition-all"
              >
                Checkout Now
              </button>
            </div>
          </div>
        </div>

        {/* Right: Code Syntax & Mental Model */}
        <div className="p-5 rounded-2xl bg-slate-900/50 border border-slate-800 space-y-4">
          <span className="text-xs font-mono uppercase tracking-wider text-slate-400 block">
            Modern Angular 18+ Template Syntax
          </span>

          <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 font-mono text-xs overflow-x-auto text-rose-300 space-y-2">
            <div className="text-slate-500">// 1. Multi-Slot Content Projection in CardComponent:</div>
            <pre><code>{`@Component({
  selector: 'app-card',
  template: \`
    <header class="card-header">
      <ng-content select="[card-header]">
        Default Title <!-- Fallback if slot empty! -->
      </ng-content>
    </header>
    <section class="card-body">
      <ng-content select="[card-body]" />
    </section>
  \`
})`}</code></pre>

            <div className="text-slate-500 pt-2">// 2. Template @let Variable Declaration (Angular 18.1+):</div>
            <pre><code>{`<!-- No TS property needed! Inline memoized @let declaration -->
@let sub = quantity() * unitPrice();
@let disc = sub * 0.15;
@let finalTotal = sub - disc;

<p>Grand Total: {{ finalTotal | currency:'USD' }}</p>
<p>Order Placed: {{ orderDate | date:'mediumDate' }}</p>`}</code></pre>
          </div>

          <div className="p-3.5 rounded-xl bg-slate-950/70 border border-slate-800 text-xs text-slate-400 space-y-1">
            <strong className="text-slate-200 block font-semibold">Why `@let` is a Game Changer:</strong>
            <p>
              Before <code className="text-rose-400">@let</code>, developers had to clutter component classes with duplicate getters or use clunky <code className="text-amber-300">*ngIf="expr as val"</code> wrappers. With <code className="text-rose-400">@let</code>, template-scoped variables are strictly typed, read-only, and evaluated with 0 boilerplate!
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
