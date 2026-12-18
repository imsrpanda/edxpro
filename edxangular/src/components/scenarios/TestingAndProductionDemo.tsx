import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, Play, Activity, PackageCheck, AlertTriangle, ShieldCheck, Terminal, Cpu } from 'lucide-react';
import { sounds } from '../../utils/sound';

interface TestSpec {
  id: string;
  title: string;
  status: 'PENDING' | 'PASS' | 'RUNNING';
  durationMs: number;
}

export const TestingAndProductionDemo: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'testRunner' | 'bundleBudget'>('testRunner');
  const [isRunningTests, setIsRunningTests] = useState(false);
  const [specs, setSpecs] = useState<TestSpec[]>([
    { id: 't1', title: 'CounterComponent: should increment count signal on button click', status: 'PENDING', durationMs: 12 },
    { id: 't2', title: 'UserHttpService: should mock HTTP GET with HttpTestingController', status: 'PENDING', durationMs: 28 },
    { id: 't3', title: 'AuthInterceptor: should inject Bearer JWT from mock AuthService', status: 'PENDING', durationMs: 15 },
    { id: 't4', title: 'ProductionBudget: bundle initial size must be under 350KB', status: 'PENDING', durationMs: 8 },
  ]);

  const runTestBedSuite = () => {
    sounds.playClick();
    setIsRunningTests(true);

    // Reset specs
    setSpecs(prev => prev.map(s => ({ ...s, status: 'RUNNING' })));

    let index = 0;
    const interval = setInterval(() => {
      if (index < specs.length) {
        const currentIndex = index;
        setSpecs(prev =>
          prev.map((s, i) => (i === currentIndex ? { ...s, status: 'PASS' } : s))
        );
        sounds.playSuccess();
        index++;
      } else {
        clearInterval(interval);
        setIsRunningTests(false);
      }
    }, 400);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 p-4 rounded-xl bg-slate-900/60 border border-slate-800">
        <div>
          <h3 className="text-lg font-bold text-slate-100 flex items-center gap-2">
            <PackageCheck className="w-5 h-5 text-emerald-400" /> Production Testing & Shipping: TestBed, HttpTestingController & Budgets
          </h3>
          <p className="text-xs text-slate-400">
            Unit test modern Signal components, mock network streams with HttpTestingController, and analyze production bundle budgets.
          </p>
        </div>
        <div className="flex rounded-lg bg-slate-950 p-1 border border-slate-800">
          <button
            onClick={() => { sounds.playSwitch(); setActiveTab('testRunner'); }}
            className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-all ${
              activeTab === 'testRunner' ? 'bg-emerald-600 text-white font-bold' : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            1. TestBed Runner
          </button>
          <button
            onClick={() => { sounds.playSwitch(); setActiveTab('bundleBudget'); }}
            className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-all ${
              activeTab === 'bundleBudget' ? 'bg-rose-600 text-white font-bold' : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            2. Bundle Budget & Stats
          </button>
        </div>
      </div>

      {activeTab === 'testRunner' ? (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Left: Interactive TestBed Suite */}
          <div className="p-5 rounded-2xl bg-slate-900/50 border border-slate-800 space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono uppercase tracking-wider text-slate-400">
                Karma / Jasmine / Jest TestBed Runner
              </span>
              <button
                onClick={runTestBedSuite}
                disabled={isRunningTests}
                className="px-4 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs transition-all shadow-lg shadow-emerald-600/20 flex items-center gap-1.5"
              >
                <Play className="w-3.5 h-3.5 fill-white" />
                {isRunningTests ? 'Running Specs...' : 'Run TestBed Suite'}
              </button>
            </div>

            <div className="space-y-2 font-mono text-xs">
              {specs.map(spec => (
                <div
                  key={spec.id}
                  className={`p-3 rounded-xl border flex items-center justify-between transition-all ${
                    spec.status === 'PASS'
                      ? 'bg-emerald-950/40 border-emerald-500/40 text-emerald-300'
                      : spec.status === 'RUNNING'
                      ? 'bg-amber-950/30 border-amber-500/40 text-amber-300 animate-pulse'
                      : 'bg-slate-950 border-slate-800 text-slate-400'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    {spec.status === 'PASS' ? (
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                    ) : (
                      <div className="w-4 h-4 rounded-full border border-slate-600 shrink-0" />
                    )}
                    <span>{spec.title}</span>
                  </div>
                  <span className="text-[10px] text-slate-500">
                    {spec.status === 'PASS' ? `${spec.durationMs}ms` : spec.status}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Code Sample for Testing Signals with TestBed */}
          <div className="p-5 rounded-2xl bg-slate-900/50 border border-slate-800 space-y-4">
            <span className="text-xs font-mono uppercase tracking-wider text-slate-400 block">
              Modern Signal Unit Test Code
            </span>

            <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 font-mono text-xs overflow-x-auto text-emerald-300 space-y-1">
              <pre><code>{`describe('CounterComponent (Signals)', () => {
  let component: CounterComponent;
  let fixture: ComponentFixture<CounterComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CounterComponent] // Standalone component!
    }).compileComponents();

    fixture = TestBed.createComponent(CounterComponent);
    component = fixture.componentInstance;
  });

  it('should increment signal state', () => {
    expect(component.count()).toBe(0);
    component.increment();
    expect(component.count()).toBe(1); // Synchronous & instant!
  });
});`}</code></pre>
            </div>
          </div>
        </div>
      ) : (
        /* Bundle Budget Tab */
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="p-5 rounded-2xl bg-slate-900/50 border border-slate-800 space-y-4">
            <span className="text-xs font-mono uppercase tracking-wider text-slate-400 block">
              Production Build Budget Telemetry
            </span>

            <div className="space-y-3 font-mono text-xs">
              <div>
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-slate-300">Initial Bundle: 142 KB</span>
                  <span className="text-emerald-400 font-bold">28% of 500 KB Limit</span>
                </div>
                <div className="w-full bg-slate-950 h-2.5 rounded-full overflow-hidden border border-slate-800">
                  <div className="h-full bg-emerald-500 w-[28%]" />
                </div>
              </div>

              <div>
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-slate-300">Component Styles CSS: 18 KB</span>
                  <span className="text-emerald-400 font-bold">Safe (&lt; 25 KB)</span>
                </div>
                <div className="w-full bg-slate-950 h-2.5 rounded-full overflow-hidden border border-slate-800">
                  <div className="h-full bg-cyan-500 w-[18%]" />
                </div>
              </div>

              <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 space-y-1.5 text-slate-300">
                <div className="text-rose-400 font-bold">// angular.json Production Budget Config:</div>
                <pre className="text-[11px] text-slate-400">
{`"budgets": [
  { "type": "initial", "maximumWarning": "300kB", "maximumError": "500kB" },
  { "type": "anyComponentStyle", "maximumWarning": "10kB", "maximumError": "25kB" }
]`}
                </pre>
              </div>
            </div>
          </div>

          <div className="p-5 rounded-2xl bg-slate-900/50 border border-slate-800 space-y-3 font-mono text-xs">
            <span className="text-xs uppercase tracking-wider text-slate-400 block">
              Shipping Checklist for Senior Engineers
            </span>
            <ul className="space-y-2 text-slate-300 list-disc list-inside">
              <li>Use <code className="text-emerald-400">ng build --configuration production</code> (minifies and treeshakes with esbuild).</li>
              <li>Prune unused polyfills (remove <code className="text-rose-400">zone.js</code> when using Zoneless mode).</li>
              <li>Use environment file replacements for API URLs and JWT secrets.</li>
              <li>Verify Core Web Vitals with Lighthouse CI before merging PRs.</li>
            </ul>
          </div>
        </div>
      )}
    </div>
  );
};
