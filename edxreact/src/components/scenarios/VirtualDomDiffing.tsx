import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { GitCompare, Plus, Trash2, ArrowUpDown, Shuffle, AlertCircle, CheckCircle2 } from 'lucide-react';
import { sounds } from '../../utils/sound';

interface TreeItem {
  id: string;
  name: string;
  color: string;
  inputVal: string;
}

const initialItems: TreeItem[] = [
  { id: 'node-alpha', name: 'Alpha Telemetry', color: 'bg-cyan-500', inputVal: 'Reading: 98.4%' },
  { id: 'node-beta', name: 'Beta Sensor', color: 'bg-indigo-500', inputVal: 'Status: OK' },
  { id: 'node-gamma', name: 'Gamma Thruster', color: 'bg-emerald-500', inputVal: 'Fuel: 76%' },
];

export const VirtualDomDiffing: React.FC = () => {
  const [items, setItems] = useState<TreeItem[]>(initialItems);
  const [useIndexAsKey, setUseIndexAsKey] = useState<boolean>(false);
  const [diffLog, setDiffLog] = useState<string>('Reconciler initialized. Ready for operations.');
  const [opCounter, setOpCounter] = useState(1);

  const handlePrepend = () => {
    sounds.playSwitch();
    const newItem: TreeItem = {
      id: `node-${Date.now().toString().slice(-4)}`,
      name: `New Sensor #${opCounter}`,
      color: 'bg-amber-500',
      inputVal: `Init #${opCounter}`,
    };
    setOpCounter(c => c + 1);
    setItems(prev => [newItem, ...prev]);

    if (useIndexAsKey) {
      setDiffLog('⚠️ Index as key used! Prepending shifted all indices: EVERY single node had its key changed, destroying DOM state!');
      sounds.playError();
    } else {
      setDiffLog('✅ Unique key used! Reconciler identified that only 1 new node was inserted at the top. Remaining nodes were retained intact.');
    }
  };

  const handleRemove = (id: string) => {
    sounds.playClick();
    setItems(prev => prev.filter(i => i.id !== id));
    setDiffLog(`Node ${id} removed. Reconciler computed minimal deletion patch.`);
  };

  const handleReverse = () => {
    sounds.playSwitch();
    setItems(prev => [...prev].reverse());
    if (useIndexAsKey) {
      setDiffLog('⚠️ Reversed with index keys! DOM inputs were mismatched with data!');
      sounds.playError();
    } else {
      setDiffLog('✅ Reversed with stable keys! Reconciler simply re-ordered existing DOM nodes via insertBefore without destroying state.');
    }
  };

  const handleReset = () => {
    sounds.playClick();
    setItems(initialItems);
    setDiffLog('Reset to default tree state.');
  };

  return (
    <div className="space-y-6">
      {/* Control Toolbar */}
      <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h4 className="text-sm font-semibold text-slate-200 flex items-center gap-2">
              <GitCompare className="w-4 h-4 text-cyan-400" /> Virtual DOM Diffing Engine
            </h4>
            <p className="text-xs text-slate-400">
              Experiment with tree mutations and observe how key selection alters the reconciliation algorithm.
            </p>
          </div>

          {/* Key strategy switch */}
          <div className="flex items-center gap-2 bg-slate-950 p-1.5 rounded-xl border border-slate-800">
            <span className="text-xs text-slate-400 pl-2">Key Strategy:</span>
            <button
              onClick={() => {
                sounds.playSwitch();
                setUseIndexAsKey(false);
              }}
              className={`px-3 py-1 rounded-lg text-xs font-medium transition-all ${
                !useIndexAsKey ? 'bg-cyan-500 text-slate-950 font-bold' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              Unique IDs (key=item.id)
            </button>
            <button
              onClick={() => {
                sounds.playSwitch();
                setUseIndexAsKey(true);
              }}
              className={`px-3 py-1 rounded-lg text-xs font-medium transition-all ${
                useIndexAsKey ? 'bg-rose-500 text-white font-bold' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              Index Keys (key=index)
            </button>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-slate-800/80">
          <button
            onClick={handlePrepend}
            className="px-3 py-1.5 rounded-lg bg-cyan-600 hover:bg-cyan-500 text-white text-xs font-medium flex items-center gap-1.5 shadow-md shadow-cyan-600/20"
          >
            <Plus className="w-3.5 h-3.5" /> Prepend Item to Top
          </button>
          <button
            onClick={handleReverse}
            className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-medium flex items-center gap-1.5"
          >
            <ArrowUpDown className="w-3.5 h-3.5" /> Reverse List
          </button>
          <button
            onClick={handleReset}
            className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-400 text-xs font-medium"
          >
            Reset Items
          </button>
        </div>
      </div>

      {/* Diff Log Feedback */}
      <div className={`p-3 rounded-xl border text-xs font-mono flex items-center gap-2 transition-colors ${
        useIndexAsKey ? 'bg-rose-950/20 border-rose-800/50 text-rose-300' : 'bg-cyan-950/20 border-cyan-800/50 text-cyan-300'
      }`}>
        {useIndexAsKey ? <AlertCircle className="w-4 h-4 shrink-0 text-rose-400" /> : <CheckCircle2 className="w-4 h-4 shrink-0 text-cyan-400" />}
        <span>{diffLog}</span>
      </div>

      {/* Interactive Visual Tree Nodes */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Virtual DOM Representation */}
        <div className="p-4 rounded-xl bg-slate-900/40 border border-slate-800">
          <div className="flex justify-between items-center mb-3">
            <span className="text-xs font-mono font-semibold text-slate-300">
              1. Virtual DOM VNode Tree (In Memory)
            </span>
            <span className="text-[10px] font-mono text-cyan-400 bg-cyan-950 px-2 py-0.5 rounded border border-cyan-800">
              {items.length} Nodes
            </span>
          </div>

          <div className="space-y-2.5">
            {items.map((item, idx) => {
              const activeKey = useIndexAsKey ? idx : item.id;
              return (
                <div
                  key={`vdom-${item.id}`}
                  className="p-3 rounded-lg bg-slate-950 border border-slate-800/80 flex items-center justify-between text-xs font-mono"
                >
                  <div className="flex items-center gap-2.5">
                    <span className={`w-2.5 h-2.5 rounded-full ${item.color}`} />
                    <div>
                      <div className="text-slate-200 font-semibold">{item.name}</div>
                      <div className="text-[10px] text-slate-400">
                        key: <span className={useIndexAsKey ? 'text-rose-400 font-bold' : 'text-emerald-400 font-bold'}>"{activeKey}"</span>
                      </div>
                    </div>
                  </div>
                  <span className="text-[10px] text-slate-500">type: &lt;SensorCard /&gt;</span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Real Browser DOM Tree */}
        <div className="p-4 rounded-xl bg-slate-900/40 border border-slate-800">
          <div className="flex justify-between items-center mb-3">
            <span className="text-xs font-mono font-semibold text-slate-300">
              2. Real DOM Elements (Interactive Inputs)
            </span>
            <span className="text-[10px] font-mono text-emerald-400 bg-emerald-950 px-2 py-0.5 rounded border border-emerald-800">
              Patched Live
            </span>
          </div>

          <div className="space-y-2.5">
            <AnimatePresence>
              {items.map((item, idx) => {
                // If index key is used, key is idx which causes React to treat the element at position idx as the same DOM node!
                const renderKey = useIndexAsKey ? idx : item.id;

                return (
                  <motion.div
                    key={renderKey}
                    layout
                    initial={{ opacity: 0, y: -10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.8 }}
                    transition={{ duration: 0.25 }}
                    className="p-3 rounded-lg bg-slate-950 border border-slate-800 flex items-center justify-between gap-3 shadow-md"
                  >
                    <div className="flex items-center gap-2 flex-1">
                      <span className={`w-2 h-2 rounded-full shrink-0 ${item.color}`} />
                      <div className="flex-1">
                        <div className="text-xs font-medium text-slate-200">{item.name}</div>
                        {/* Notice: Uncontrolled input reveals key identity retention bug! */}
                        <input
                          type="text"
                          defaultValue={item.inputVal}
                          className="mt-1 w-full px-2 py-0.5 bg-slate-900 border border-slate-800 rounded text-xs text-slate-300 focus:outline-none focus:border-cyan-500"
                        />
                      </div>
                    </div>

                    <button
                      onClick={() => handleRemove(item.id)}
                      className="p-1 rounded text-slate-500 hover:text-rose-400 hover:bg-rose-950/30 transition-colors"
                      title="Delete Node"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
};
