import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Zap, ShoppingBag, Plus, Trash2, RotateCcw, CheckCircle2 } from 'lucide-react';
import { sounds } from '../../utils/sound';
import confetti from 'canvas-confetti';

interface CartItem {
  id: string;
  name: string;
  price: number;
  qty: number;
}

export const PiniaStoreDemo: React.FC = () => {
  const [items, setItems] = useState<CartItem[]>([
    { id: 'p1', name: 'Vue 3 T-Shirt', price: 25, qty: 1 },
    { id: 'p2', name: 'Pinia Enamel Pin', price: 8, qty: 2 }
  ]);
  const [auditLog, setAuditLog] = useState<string[]>([
    'Initial Store State Loaded: 2 products in cart'
  ]);

  const totalPrice = items.reduce((sum, item) => sum + item.price * item.qty, 0);
  const totalCount = items.reduce((sum, item) => sum + item.qty, 0);

  const handleAddItem = (name: string, price: number) => {
    sounds.playSuccess();
    const existing = items.find(i => i.name === name);
    if (existing) {
      setItems(prev => prev.map(i => i.id === existing.id ? { ...i, qty: i.qty + 1 } : i));
    } else {
      setItems(prev => [...prev, { id: String(Date.now()), name, price, qty: 1 }]);
    }
    setAuditLog(prev => [
      `$onAction: "addItem('${name}', ${price})" -> Total items: ${totalCount + 1}`,
      ...prev.slice(0, 4)
    ]);
  };

  const handleRemoveItem = (id: string) => {
    sounds.playClick();
    setItems(prev => prev.filter(i => i.id !== id));
    setAuditLog(prev => [
      `$onAction: "removeItem('${id}')" -> State mutated`,
      ...prev.slice(0, 4)
    ]);
  };

  const handleClear = () => {
    sounds.playClick();
    setItems([]);
    setAuditLog(prev => [
      `$onAction: "clearCart()" -> All items wiped`,
      ...prev.slice(0, 4)
    ]);
  };

  const handleCheckout = () => {
    if (items.length === 0) return;
    sounds.playLevelUp();
    confetti({ particleCount: 50, spread: 70 });
    setAuditLog(prev => [
      `🎉 Checkout Success! Paid $${totalPrice} for ${totalCount} items!`,
      ...prev.slice(0, 4)
    ]);
    setItems([]);
  };

  return (
    <div className="space-y-6">
      <div className="p-4 rounded-2xl bg-slate-900/40 border border-slate-800 flex items-center justify-between flex-wrap gap-3">
        <div>
          <span className="text-xs font-mono font-bold text-emerald-400 uppercase">
            Pinia Setup Store Cockpit
          </span>
          <p className="text-xs text-slate-300">
            Reactive getters (<code className="text-emerald-400">totalPrice</code>, <code className="text-emerald-400">totalCount</code>) recalculate automatically on action dispatches.
          </p>
        </div>

        <button
          onClick={handleClear}
          className="px-3 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-slate-400 hover:text-white text-xs font-mono flex items-center gap-1.5"
        >
          <RotateCcw className="w-3.5 h-3.5" /> Clear Cart
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Products Available to Add */}
        <div className="p-5 rounded-2xl bg-slate-950 border border-slate-800 space-y-3">
          <span className="text-xs font-mono font-bold text-slate-400 uppercase">Available Store Products</span>
          <div className="space-y-2">
            {[
              { name: 'Vue 3 T-Shirt', price: 25 },
              { name: 'Pinia Enamel Pin', price: 8 },
              { name: 'Vite Lightning Mug', price: 15 },
              { name: 'Nuxt 3 Hoodie', price: 55 }
            ].map(prod => (
              <div key={prod.name} className="p-3 rounded-xl bg-slate-900/60 border border-slate-800 flex items-center justify-between">
                <div>
                  <h4 className="text-xs font-bold text-white">{prod.name}</h4>
                  <span className="text-[11px] text-emerald-400 font-mono font-bold">${prod.price}</span>
                </div>
                <button
                  onClick={() => handleAddItem(prod.name, prod.price)}
                  className="px-3 py-1 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-slate-950 text-xs font-bold flex items-center gap-1"
                >
                  <Plus className="w-3.5 h-3.5" /> Add
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Live Cart Telemetry */}
        <div className="p-5 rounded-2xl bg-slate-950 border border-emerald-500/30 space-y-4 flex flex-col justify-between">
          <div className="space-y-3">
            <div className="flex items-center justify-between border-b border-slate-800 pb-2">
              <span className="text-xs font-mono font-bold text-emerald-400 uppercase">
                Active Cart (Computed Getters)
              </span>
              <span className="text-[11px] font-mono text-slate-400">
                {totalCount} items
              </span>
            </div>

            {items.length === 0 ? (
              <p className="text-xs text-slate-500 text-center py-6">Your Pinia cart is empty.</p>
            ) : (
              <div className="space-y-2 max-h-40 overflow-y-auto">
                {items.map(item => (
                  <div key={item.id} className="p-2.5 rounded-lg bg-slate-900 border border-slate-800 flex items-center justify-between text-xs font-mono">
                    <span>{item.name} × {item.qty}</span>
                    <div className="flex items-center gap-3">
                      <span className="text-emerald-400 font-bold">${item.price * item.qty}</span>
                      <button onClick={() => handleRemoveItem(item.id)} className="text-slate-500 hover:text-rose-400">
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="space-y-3 pt-3 border-t border-slate-800">
            <div className="flex items-center justify-between text-sm font-bold font-mono">
              <span className="text-slate-300">Total Price:</span>
              <span className="text-emerald-400 text-base">${totalPrice}</span>
            </div>

            <button
              onClick={handleCheckout}
              disabled={items.length === 0}
              className="w-full py-2.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-slate-950 font-black text-xs shadow-lg shadow-emerald-500/20 disabled:opacity-40 transition-all"
            >
              Checkout (${totalPrice}) ➔
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
