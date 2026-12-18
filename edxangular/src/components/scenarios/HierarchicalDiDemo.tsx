import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Cpu, Building2, Key, ShieldCheck, Plus, Trash2, ArrowUpRight } from 'lucide-react';
import { sounds } from '../../utils/sound';

export const HierarchicalDiDemo: React.FC = () => {
  // Global Singleton (Root Injector)
  const [globalUser, setGlobalUser] = useState<{ name: string; role: string }>({
    name: 'Sarah Connor',
    role: 'Lead Architect',
  });

  // Component A Scoped Tasks (Element Injector A)
  const [tasksA, setTasksA] = useState<string[]>([
    'Refactor Angular Router to Standalone',
    'Enable Zoneless Change Detection',
  ]);

  // Component B Scoped Tasks (Element Injector B - Completely isolated!)
  const [tasksB, setTasksB] = useState<string[]>([
    'Optimize Image LCP with ngSrc',
  ]);

  const [activeInspector, setActiveInspector] = useState<'root' | 'componentA' | 'componentB'>('root');

  const addTaskA = () => {
    sounds.playClick();
    setTasksA(prev => [...prev, `Component A Task #${prev.length + 1}`]);
  };

  const addTaskB = () => {
    sounds.playClick();
    setTasksB(prev => [...prev, `Component B Task #${prev.length + 1}`]);
  };

  const changeGlobalRole = () => {
    sounds.playSuccess();
    setGlobalUser(prev => ({
      ...prev,
      role: prev.role === 'Lead Architect' ? 'Chief Technology Officer' : 'Lead Architect',
    }));
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 p-4 rounded-xl bg-slate-900/60 border border-slate-800">
        <div>
          <h3 className="text-lg font-bold text-slate-100 flex items-center gap-2">
            <Building2 className="w-5 h-5 text-purple-400" /> Hierarchical Injector Resolution Simulator
          </h3>
          <p className="text-xs text-slate-400">
            Witness how Angular DI resolves singleton vs isolated component-scoped service instances.
          </p>
        </div>
        <div className="flex items-center gap-2 text-xs font-mono px-3 py-1.5 rounded-full bg-purple-950/60 border border-purple-500/30 text-purple-300">
          <Key className="w-3.5 h-3.5" /> Scoped vs Singleton
        </div>
      </div>

      {/* Corporate Building Visual Diagram */}
      <div className="p-5 rounded-2xl bg-slate-900/50 border border-slate-800 space-y-4">
        {/* Tier 1: Root Injector Banner */}
        <div 
          onClick={() => { sounds.playSwitch(); setActiveInspector('root'); }}
          className={`p-4 rounded-xl border cursor-pointer transition-all ${
            activeInspector === 'root' ? 'bg-purple-950/40 border-purple-500 shadow-lg shadow-purple-950/40' : 'bg-slate-950 border-slate-800'
          }`}
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-2">
            <div className="flex items-center gap-2">
              <span className="p-1.5 rounded-lg bg-purple-500/20 text-purple-400 font-bold text-xs">
                LEVEL 1: ROOT ENVIRONMENT INJECTOR
              </span>
              <span className="text-xs font-mono text-slate-400">providedIn: 'root'</span>
            </div>
            <button
              onClick={(e) => { e.stopPropagation(); changeGlobalRole(); }}
              className="px-2.5 py-1 rounded bg-purple-600 hover:bg-purple-500 text-white text-xs font-semibold"
            >
              Update Global Role
            </button>
          </div>
          <div className="flex items-center gap-4 text-xs font-mono text-slate-300">
            <div>Global AuthService: <strong>{globalUser.name}</strong> ({globalUser.role})</div>
            <span className="text-slate-600">|</span>
            <span className="text-emerald-400">Singleton (Single instance shared app-wide)</span>
          </div>
        </div>

        {/* Tier 2: Component Scoped Instances (Side-by-side) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Component Instance A */}
          <div 
            onClick={() => { sounds.playSwitch(); setActiveInspector('componentA'); }}
            className={`p-4 rounded-xl border cursor-pointer transition-all ${
              activeInspector === 'componentA' ? 'bg-purple-950/30 border-purple-500 shadow-md' : 'bg-slate-950 border-slate-800'
            }`}
          >
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-bold text-rose-400 font-mono">
                Component A: &lt;app-task-board&gt;
              </span>
              <span className="text-[10px] font-mono bg-slate-900 px-2 py-0.5 rounded text-slate-400">
                providers: [TaskStore]
              </span>
            </div>

            <div className="text-[11px] text-slate-400 mb-2">
              Shared Global User: <strong className="text-slate-200">{globalUser.name}</strong>
            </div>

            <div className="space-y-1.5 mb-3 min-h-[70px]">
              {tasksA.map((t, idx) => (
                <div key={idx} className="text-xs p-1.5 rounded bg-slate-900 border border-slate-800 text-slate-300">
                  • {t}
                </div>
              ))}
            </div>

            <button
              onClick={(e) => { e.stopPropagation(); addTaskA(); }}
              className="w-full py-1.5 rounded bg-rose-600 hover:bg-rose-500 text-white text-xs font-semibold flex items-center justify-center gap-1"
            >
              <Plus className="w-3.5 h-3.5" /> Add Task to Board A (Private State)
            </button>
          </div>

          {/* Component Instance B */}
          <div 
            onClick={() => { sounds.playSwitch(); setActiveInspector('componentB'); }}
            className={`p-4 rounded-xl border cursor-pointer transition-all ${
              activeInspector === 'componentB' ? 'bg-purple-950/30 border-purple-500 shadow-md' : 'bg-slate-950 border-slate-800'
            }`}
          >
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-bold text-cyan-400 font-mono">
                Component B: &lt;app-task-board&gt;
              </span>
              <span className="text-[10px] font-mono bg-slate-900 px-2 py-0.5 rounded text-slate-400">
                providers: [TaskStore]
              </span>
            </div>

            <div className="text-[11px] text-slate-400 mb-2">
              Shared Global User: <strong className="text-slate-200">{globalUser.name}</strong>
            </div>

            <div className="space-y-1.5 mb-3 min-h-[70px]">
              {tasksB.map((t, idx) => (
                <div key={idx} className="text-xs p-1.5 rounded bg-slate-900 border border-slate-800 text-slate-300">
                  • {t}
                </div>
              ))}
            </div>

            <button
              onClick={(e) => { e.stopPropagation(); addTaskB(); }}
              className="w-full py-1.5 rounded bg-cyan-600 hover:bg-cyan-500 text-white text-xs font-semibold flex items-center justify-center gap-1"
            >
              <Plus className="w-3.5 h-3.5" /> Add Task to Board B (Private State)
            </button>
          </div>
        </div>
      </div>

      {/* Telemetry Inspection Banner */}
      <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 text-xs font-mono space-y-2">
        <span className="text-purple-400 font-bold block">
          🔍 Dependency Resolution Inspector ({activeInspector === 'root' ? 'Root Singleton' : activeInspector}):
        </span>
        <p className="text-slate-400 leading-relaxed">
          {activeInspector === 'root' ? (
            'GlobalAuthService has providedIn: "root". Both Component A and Component B point to the identical memory reference in JavaScript heap. When you update the role, both boards update synchronously.'
          ) : (
            `TaskStore is declared in providers: [TaskStore] of the component. Component A and Component B each receive completely independent, isolated memory instances. Adding tasks in A will never mutate B!`
          )}
        </p>
      </div>
    </div>
  );
};
