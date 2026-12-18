import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Database, Clock, History, CheckCircle2, Sliders, Layers, RefreshCw, Zap, Play } from 'lucide-react';
import { sounds } from '../../utils/sound';

interface ActionLog {
  type: string;
  payload: any;
  timestamp: string;
  snapshotState: { cartCount: number; userRole: string; theme: string };
}

export const ZustandVsReduxToolkit: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'zustand' | 'redux'>('zustand');

  // Zustand State Simulation
  const [zCartCount, setZCartCount] = useState(2);
  const [zTheme, setZTheme] = useState<'dark' | 'synthwave'>('dark');
  const [zRendersCartWidget, setZRendersCartWidget] = useState(1);
  const [zRendersThemeWidget, setZRendersThemeWidget] = useState(1);

  // Redux Toolkit Time-Travel Simulation
  const [rtkHistory, setRtkHistory] = useState<ActionLog[]>([
    { type: '@@INIT', payload: null, timestamp: '12:00:00', snapshotState: { cartCount: 0, userRole: 'GUEST', theme: 'dark' } },
    { type: 'user/loginSuccess', payload: { role: 'COMMANDER' }, timestamp: '12:00:05', snapshotState: { cartCount: 0, userRole: 'COMMANDER', theme: 'dark' } },
    { type: 'cart/itemAdded', payload: { id: 'telemetry-pkg' }, timestamp: '12:00:12', snapshotState: { cartCount: 1, userRole: 'COMMANDER', theme: 'dark' } },
    { type: 'cart/itemAdded', payload: { id: 'drone-key' }, timestamp: '12:00:24', snapshotState: { cartCount: 2, userRole: 'COMMANDER', theme: 'dark' } },
  ]);
  const [timeTravelIndex, setTimeTravelIndex] = useState<number>(3);

  // Zustand Actions
  const handleZustandAddCart = () => {
    sounds.playClick();
    setZCartCount(c => c + 1);
    setZRendersCartWidget(r => r + 1);
    // Notice: Theme widget does NOT re-render because it uses selector state => state.theme!
  };

  const handleZustandToggleTheme = () => {
    sounds.playSwitch();
    setZTheme(t => t === 'dark' ? 'synthwave' : 'dark');
    setZRendersThemeWidget(r => r + 1);
    // Notice: Cart widget does NOT re-render!
  };

  // Redux Dispatch Action
  const handleReduxDispatch = (actionType: string, payload: any) => {
    sounds.playClick();
    const currentSnapshot = rtkHistory[rtkHistory.length - 1].snapshotState;
    const newSnapshot = { ...currentSnapshot };

    if (actionType === 'cart/itemAdded') newSnapshot.cartCount += 1;
    if (actionType === 'cart/clear') newSnapshot.cartCount = 0;
    if (actionType === 'user/promote') newSnapshot.userRole = 'ADMIRAL';

    const newLog: ActionLog = {
      type: actionType,
      payload,
      timestamp: new Date().toLocaleTimeString(),
      snapshotState: newSnapshot,
    };

    setRtkHistory(prev => [...prev, newLog]);
    setTimeTravelIndex(rtkHistory.length);
  };

  const currentRtkState = rtkHistory[timeTravelIndex]?.snapshotState || rtkHistory[0].snapshotState;

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-cyan-950 text-cyan-400 border border-cyan-800 font-bold">
                Production Ecosystem
              </span>
              <h4 className="text-sm font-semibold text-slate-200 flex items-center gap-2">
                <Database className="w-4 h-4 text-cyan-400" /> Global State at Scale: Zustand vs. Redux Toolkit
              </h4>
            </div>
            <p className="text-xs text-slate-400">
              When frequent global state causes React Context to thrash: discover Zustand’s zero-boilerplate selector subscriptions vs Redux Toolkit’s strict time-travel audit trails.
            </p>
          </div>

          <div className="flex items-center gap-2 bg-slate-950 p-1.5 rounded-xl border border-slate-800">
            <button
              onClick={() => {
                sounds.playSwitch();
                setActiveTab('zustand');
              }}
              className={`px-3 py-1 rounded-lg text-xs font-bold transition-all ${
                activeTab === 'zustand' ? 'bg-cyan-500 text-slate-950 shadow-sm' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              Zustand (Micro-Store & Selectors)
            </button>
            <button
              onClick={() => {
                sounds.playSwitch();
                setActiveTab('redux');
              }}
              className={`px-3 py-1 rounded-lg text-xs font-bold transition-all ${
                activeTab === 'redux' ? 'bg-purple-600 text-white shadow-sm' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              Redux Toolkit (Slices & DevTools)
            </button>
          </div>
        </div>
      </div>

      {/* Tab 1: Zustand Store */}
      {activeTab === 'zustand' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Widget A: Cart Consumer */}
            <div className="p-5 rounded-2xl bg-slate-900/40 border border-cyan-500/30 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-mono font-bold text-cyan-400">
                    &lt;CartWidget /&gt; (Selector: state.cartCount)
                  </span>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-950 border border-slate-800 text-cyan-300">
                    Renders: {zRendersCartWidget}
                  </span>
                </div>

                <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 text-center space-y-1 mb-4">
                  <span className="text-xs text-slate-500 font-mono">Subscribed Slice:</span>
                  <div className="text-3xl font-mono font-bold text-cyan-400">{zCartCount} Items</div>
                </div>
              </div>

              <button
                onClick={handleZustandAddCart}
                className="w-full py-2.5 rounded-lg bg-cyan-600 hover:bg-cyan-500 text-white text-xs font-bold transition-all shadow-md shadow-cyan-600/20"
              >
                useCartStore.getState().addItem() (+1)
              </button>
            </div>

            {/* Widget B: Theme Consumer */}
            <div className="p-5 rounded-2xl bg-slate-900/40 border border-indigo-500/30 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-mono font-bold text-indigo-400">
                    &lt;ThemeWidget /&gt; (Selector: state.theme)
                  </span>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-950 border border-slate-800 text-indigo-300">
                    Renders: {zRendersThemeWidget}
                  </span>
                </div>

                <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 text-center space-y-1 mb-4">
                  <span className="text-xs text-slate-500 font-mono">Subscribed Slice:</span>
                  <div className="text-xl font-mono font-bold text-indigo-400 uppercase">{zTheme} Theme</div>
                </div>
              </div>

              <button
                onClick={handleZustandToggleTheme}
                className="w-full py-2.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold transition-all shadow-md shadow-indigo-600/20"
              >
                useCartStore.getState().toggleTheme()
              </button>
            </div>
          </div>

          <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 font-mono text-xs text-slate-300 flex items-center justify-between">
            <span>
              💡 <strong>Selector Precision:</strong> Clicking "addItem" updates only CartWidget; ThemeWidget renders stay at {zRendersThemeWidget}. Unlike Context, unselected components never re-render!
            </span>
          </div>
        </div>
      )}

      {/* Tab 2: Redux Toolkit (RTK) with DevTools Time-Travel */}
      {activeTab === 'redux' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Live State Inspector */}
            <div className="p-5 rounded-2xl bg-slate-900/40 border border-purple-500/40 flex flex-col justify-between shadow-lg shadow-purple-950/20">
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-mono font-bold text-purple-400">
                    Redux Store State (At Step #{timeTravelIndex})
                  </span>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-purple-950 text-purple-300 border border-purple-800">
                    Immer Frozen
                  </span>
                </div>

                <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 font-mono text-xs space-y-2 mb-4">
                  <div className="flex justify-between">
                    <span className="text-slate-400">cart.itemsCount:</span>
                    <strong className="text-cyan-400">{currentRtkState.cartCount}</strong>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">auth.userRole:</span>
                    <strong className="text-purple-300">{currentRtkState.userRole}</strong>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">ui.theme:</span>
                    <strong className="text-emerald-400">{currentRtkState.theme}</strong>
                  </div>
                </div>

                {/* Dispatch Buttons */}
                <div className="space-y-2">
                  <span className="text-[11px] font-mono text-slate-500 block">Dispatch Actions:</span>
                  <div className="flex gap-2">
                    <button
                      onClick={() => handleReduxDispatch('cart/itemAdded', { id: `item-${Date.now()}` })}
                      className="flex-1 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-mono text-slate-200"
                    >
                      + dispatch(addItem)
                    </button>
                    <button
                      onClick={() => handleReduxDispatch('user/promote', { role: 'ADMIRAL' })}
                      className="flex-1 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-mono text-slate-200"
                    >
                      dispatch(promote)
                    </button>
                  </div>
                </div>
              </div>

              <div className="pt-3 text-[11px] font-mono text-slate-500">
                Action pattern: dispatch(&#123; type: 'slice/reducer', payload &#125;)
              </div>
            </div>

            {/* Redux DevTools Time-Travel Slider */}
            <div className="p-5 rounded-2xl bg-slate-900/40 border border-slate-800 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-mono font-bold text-slate-200 flex items-center gap-1.5">
                    <History className="w-4 h-4 text-purple-400" /> Redux DevTools: Time-Travel Slider
                  </span>
                  <span className="text-[10px] font-mono text-purple-400 bg-purple-950 px-2 py-0.5 rounded">
                    Action {timeTravelIndex + 1} of {rtkHistory.length}
                  </span>
                </div>

                <p className="text-xs text-slate-400 mb-3">
                  Drag the slider backwards to travel back in time and replay action history:
                </p>

                <input
                  type="range"
                  min="0"
                  max={rtkHistory.length - 1}
                  value={timeTravelIndex}
                  onChange={e => {
                    sounds.playSwitch();
                    setTimeTravelIndex(Number(e.target.value));
                  }}
                  className="w-full accent-purple-400 cursor-pointer mb-4"
                />

                {/* Action Log History */}
                <div className="space-y-1.5 max-h-36 overflow-y-auto font-mono text-xs pr-1">
                  {rtkHistory.map((item, idx) => (
                    <div
                      key={idx}
                      onClick={() => setTimeTravelIndex(idx)}
                      className={`p-2 rounded-lg cursor-pointer flex justify-between items-center transition-all ${
                        timeTravelIndex === idx
                          ? 'bg-purple-950/70 border border-purple-500 text-purple-200'
                          : 'bg-slate-950 border border-slate-900 text-slate-500 hover:text-slate-300'
                      }`}
                    >
                      <span className="truncate">{idx + 1}. {item.type}</span>
                      <span className="text-[10px] opacity-75">{item.timestamp}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-3 text-[11px] font-mono text-slate-500">
                Time-travel debugging makes reproduction of complex enterprise user bugs effortless.
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
