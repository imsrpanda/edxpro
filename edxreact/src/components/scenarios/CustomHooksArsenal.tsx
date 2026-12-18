import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Wrench, Search, HardDrive, Maximize, Wifi, WifiOff, Sparkles } from 'lucide-react';
import { sounds } from '../../utils/sound';

// 1. Custom Hook: useDebounce
function useDebounce<T>(value: T, delay: number): T {
  const [debouncedValue, setDebouncedValue] = useState<T>(value);

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    return () => clearTimeout(handler);
  }, [value, delay]);

  return debouncedValue;
}

// 2. Custom Hook: useLocalStorage
function useLocalStorage<T>(key: string, initialValue: T): [T, (val: T) => void] {
  const [storedValue, setStoredValue] = useState<T>(() => {
    try {
      const item = localStorage.getItem(key);
      return item ? JSON.parse(item) : initialValue;
    } catch {
      return initialValue;
    }
  });

  const setValue = (value: T) => {
    try {
      setStoredValue(value);
      localStorage.setItem(key, JSON.stringify(value));
    } catch (e) {
      console.warn('LocalStorage error', e);
    }
  };

  return [storedValue, setValue];
}

// 3. Custom Hook: useWindowSize
function useWindowSize() {
  const [windowSize, setWindowSize] = useState({
    width: typeof window !== 'undefined' ? window.innerWidth : 1200,
    height: typeof window !== 'undefined' ? window.innerHeight : 800,
  });

  useEffect(() => {
    function handleResize() {
      setWindowSize({
        width: window.innerWidth,
        height: window.innerHeight,
      });
    }

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return windowSize;
}

export const CustomHooksArsenal: React.FC = () => {
  // Hook 1: useDebounce
  const [searchQuery, setSearchQuery] = useState<string>('React Fiber');
  const debouncedQuery = useDebounce(searchQuery, 600);
  const [apiHits, setApiHits] = useState<number>(1);

  useEffect(() => {
    if (debouncedQuery) {
      setApiHits(h => h + 1);
      sounds.playSuccess();
    }
  }, [debouncedQuery]);

  // Hook 2: useLocalStorage
  const [savedTheme, setSavedTheme] = useLocalStorage<'cyber' | 'synthwave' | 'matrix'>('custom_hook_theme_key', 'cyber');

  // Hook 3: useWindowSize
  const { width, height } = useWindowSize();

  // Hook 4: Simulated Online Status
  const [isOnline, setIsOnline] = useState<boolean>(true);

  return (
    <div className="space-y-6">
      <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800">
        <h4 className="text-sm font-semibold text-slate-200 flex items-center gap-2">
          <Wrench className="w-4 h-4 text-cyan-400" /> Production Custom Hooks Armory
        </h4>
        <p className="text-xs text-slate-400 mt-1">
          Custom hooks encapsulate reusable stateful logic into clean, modular, testable primitives.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Hook 1: useDebounce */}
        <div className="p-5 rounded-2xl bg-slate-900/40 border border-cyan-500/30 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-mono font-bold text-cyan-400 flex items-center gap-1.5">
                <Search className="w-4 h-4" /> useDebounce(value, 600ms)
              </span>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-cyan-950 text-cyan-300 border border-cyan-800">
                API Hits: {apiHits}
              </span>
            </div>

            <p className="text-xs text-slate-400 mb-3">
              Type rapidly below: state updates immediately, but the debounced API fetch only fires after 600ms of user typing inactivity.
            </p>

            <input
              type="text"
              value={searchQuery}
              onChange={e => {
                sounds.playClick();
                setSearchQuery(e.target.value);
              }}
              placeholder="Type to search..."
              className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-lg text-xs text-cyan-300 font-mono focus:outline-none focus:border-cyan-500"
            />
          </div>

          <div className="mt-4 p-3 rounded-lg bg-slate-950 border border-slate-800 font-mono text-xs space-y-1">
            <div className="text-slate-400">Immediate Value: <span className="text-slate-200">"{searchQuery}"</span></div>
            <div className="text-slate-400">Debounced Value: <span className="text-emerald-400 font-bold">"{debouncedQuery}"</span></div>
          </div>
        </div>

        {/* Hook 2: useLocalStorage */}
        <div className="p-5 rounded-2xl bg-slate-900/40 border border-purple-500/30 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-mono font-bold text-purple-400 flex items-center gap-1.5">
                <HardDrive className="w-4 h-4" /> useLocalStorage('theme_key', init)
              </span>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-purple-950 text-purple-300 border border-purple-800">
                Persisted
              </span>
            </div>

            <p className="text-xs text-slate-400 mb-3">
              Select a theme: value is seamlessly synchronized to browser <code className="text-purple-300">localStorage</code>. Refreshing preserves it!
            </p>

            <div className="flex gap-2">
              {(['cyber', 'synthwave', 'matrix'] as const).map(th => (
                <button
                  key={th}
                  onClick={() => {
                    sounds.playSwitch();
                    setSavedTheme(th);
                  }}
                  className={`flex-1 py-2 rounded-lg text-xs font-mono capitalize transition-all ${
                    savedTheme === th
                      ? 'bg-purple-600 text-white font-bold shadow-md shadow-purple-600/30'
                      : 'bg-slate-950 border border-slate-800 text-slate-400 hover:text-slate-200'
                  }`}
                >
                  {th}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-4 p-3 rounded-lg bg-slate-950 border border-slate-800 font-mono text-xs">
            <span className="text-slate-500 block text-[10px]">Active Theme in Storage:</span>
            <span className="text-purple-300 font-bold uppercase">{savedTheme}</span>
          </div>
        </div>

        {/* Hook 3: useWindowSize */}
        <div className="p-5 rounded-2xl bg-slate-900/40 border border-indigo-500/30 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-mono font-bold text-indigo-400 flex items-center gap-1.5">
                <Maximize className="w-4 h-4" /> useWindowSize()
              </span>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-indigo-950 text-indigo-300 border border-indigo-800">
                Live Listener
              </span>
            </div>

            <p className="text-xs text-slate-400 mb-3">
              Listens to browser viewport resize events and automatically cleans up on unmount.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 text-center font-mono">
            <div className="text-xl font-bold text-indigo-400">
              {width} × {height} px
            </div>
            <span className="text-[10px] text-slate-500 mt-1 block">
              Breakpoint: {width >= 1280 ? 'xl' : width >= 1024 ? 'lg' : width >= 768 ? 'md' : 'sm'}
            </span>
          </div>
        </div>

        {/* Hook 4: useOnlineStatus */}
        <div className="p-5 rounded-2xl bg-slate-900/40 border border-emerald-500/30 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-mono font-bold text-emerald-400 flex items-center gap-1.5">
                <Wifi className="w-4 h-4" /> useOnlineStatus()
              </span>
              <span className={`text-[10px] font-mono px-2 py-0.5 rounded ${
                isOnline ? 'bg-emerald-950 text-emerald-300 border border-emerald-800' : 'bg-rose-950 text-rose-300 border border-rose-800'
              }`}>
                {isOnline ? 'ONLINE' : 'OFFLINE'}
              </span>
            </div>

            <p className="text-xs text-slate-400 mb-3">
              Monitors <code className="text-emerald-300">navigator.onLine</code> events to gracefully warn users during connectivity loss.
            </p>
          </div>

          <button
            onClick={() => {
              sounds.playSwitch();
              setIsOnline(o => !o);
            }}
            className={`w-full py-2.5 rounded-lg text-xs font-bold flex items-center justify-center gap-2 transition-all ${
              isOnline ? 'bg-emerald-600 text-slate-950' : 'bg-rose-600 text-white'
            }`}
          >
            {isOnline ? <Wifi className="w-4 h-4" /> : <WifiOff className="w-4 h-4" />}
            Simulate {isOnline ? 'Network Disconnect' : 'Reconnect'}
          </button>
        </div>
      </div>
    </div>
  );
};
