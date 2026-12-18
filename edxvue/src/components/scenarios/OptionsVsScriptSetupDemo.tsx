import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Zap, CheckCircle2, RotateCcw, Shield, Layers, HelpCircle } from 'lucide-react';
import { sounds } from '../../utils/sound';

export const OptionsVsScriptSetupDemo: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'scriptSetup' | 'options'>('scriptSetup');
  const [counter, setCounter] = useState<number>(0);

  const handleIncrement = () => {
    sounds.playSuccess();
    setCounter(c => c + 1);
  };

  return (
    <div className="space-y-6">
      <div className="p-4 rounded-2xl bg-slate-900/40 border border-slate-800 flex items-center justify-between flex-wrap gap-3">
        <div>
          <span className="text-xs font-mono font-bold text-emerald-400 uppercase">
            Options API vs &lt;script setup&gt; Lab
          </span>
          <p className="text-xs text-slate-300">
            Compare developer experience, readability, and bundle compilation.
          </p>
        </div>

        <div className="flex items-center gap-1.5 p-1 rounded-xl bg-slate-950 border border-slate-800">
          <button
            onClick={() => {
              sounds.playClick();
              setActiveTab('options');
            }}
            className={`px-3 py-1 rounded-lg text-xs font-mono font-bold transition-all ${
              activeTab === 'options' ? 'bg-rose-600 text-white shadow-md' : 'text-slate-400'
            }`}
          >
            Options API
          </button>
          <button
            onClick={() => {
              sounds.playClick();
              setActiveTab('scriptSetup');
            }}
            className={`px-3 py-1 rounded-lg text-xs font-mono font-bold transition-all ${
              activeTab === 'scriptSetup' ? 'bg-emerald-500 text-slate-950 shadow-md' : 'text-slate-400'
            }`}
          >
            &lt;script setup&gt;
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Code Panel */}
        <div className="p-5 rounded-2xl bg-slate-950 border border-slate-800 space-y-2">
          <span className="text-xs font-mono font-bold text-emerald-400 uppercase">
            {activeTab === 'options' ? 'Options API File Layout (Vue 2/3 Legacy)' : '<script setup> File Layout (Modern Vue 3)'}
          </span>
          <div className="p-4 rounded-xl bg-slate-900 font-mono text-xs text-slate-300 leading-relaxed overflow-x-auto">
            {activeTab === 'options' ? (
              <pre><code>{`export default {
  data() {
    return { count: ${counter} };
  },
  computed: {
    double() { return this.count * 2; }
  },
  methods: {
    increment() {
      this.count++; // "this" context needed
    }
  }
};`}</code></pre>
            ) : (
              <pre><code>{`<script setup lang="ts">
import { ref, computed } from 'vue';

// Clean colocation!
const count = ref(${counter});
const double = computed(() => count.value * 2);

function increment() {
  count.value++; // No "this", pure JS scope!
}
</script>`}</code></pre>
            )}
          </div>
        </div>

        {/* Live Interactive Counter Box */}
        <div className="p-5 rounded-2xl bg-slate-950 border border-emerald-500/30 space-y-4 flex flex-col justify-between">
          <div className="space-y-2 text-center">
            <span className="text-[10px] font-mono text-slate-500 uppercase">Rendered Template</span>
            <div className="text-4xl font-mono font-black text-emerald-400">
              Count: {counter}
            </div>
            <div className="text-sm font-mono text-cyan-300">
              Double: {counter * 2}
            </div>
          </div>

          <button
            onClick={handleIncrement}
            className="w-full py-2.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-slate-950 font-bold text-xs shadow-lg shadow-emerald-500/20 active:scale-95 transition-all"
          >
            + Increment Counter
          </button>

          <div className="text-[11px] font-mono text-slate-400 border-t border-slate-900 pt-3">
            {activeTab === 'options' 
              ? '❌ In Options API, refactoring logic across components is difficult because code is divided by option type.' 
              : '✅ In <script setup>, logic can be extracted into composables in seconds!'}
          </div>
        </div>
      </div>
    </div>
  );
};
