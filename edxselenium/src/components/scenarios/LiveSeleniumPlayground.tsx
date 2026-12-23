import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  Globe,
  Clock,
  Layers,
  Radio,
  Server,
  Play,
  RotateCcw,
  CheckCircle2,
  AlertTriangle,
  Zap
} from 'lucide-react';
import { PlaygroundType } from '../../types';
import { sounds } from '../../utils/sound';

interface LiveSeleniumPlaygroundProps {
  mode: PlaygroundType;
}

const locatorChoices = [
  {
    id: 'abs-xpath',
    label: 'Absolute XPath',
    code: '/html/body/div[2]/main/form/div[3]/button',
    score: 18,
    verdict: 'Fragile! Any wrapper div or layout tweak breaks this immediately.'
  },
  {
    id: 'css-class',
    label: 'Tailwind CSS Classes',
    code: 'button.bg-green-500.px-4.py-2.rounded-lg',
    score: 42,
    verdict: 'Brittle! Styling refactors break tests even when behavior is unchanged.'
  },
  {
    id: 'relative',
    label: 'Selenium 4 Relative Locator',
    code: 'RelativeLocator.with(By.tagName("input")).below(By.id("email-label"))',
    score: 84,
    verdict: 'Great when elements lack direct IDs, though still sensitive to drastic grid reflows.'
  },
  {
    id: 'id-testid',
    label: 'ID / data-testid',
    code: 'By.cssSelector("[data-testid=\'checkout-submit\']")',
    score: 98,
    verdict: 'Gold standard! Fast, unique, refactor-proof, and explicit test contract.'
  }
];

const gridNodes = [
  { id: 'node-chrome-1', browser: 'Chrome 131', maxSessions: 2, vncPort: 7900 },
  { id: 'node-firefox-1', browser: 'Firefox 133', maxSessions: 2, vncPort: 7901 },
  { id: 'node-edge-1', browser: 'Edge 131', maxSessions: 2, vncPort: 7902 }
];

export const LiveSeleniumPlayground: React.FC<LiveSeleniumPlaygroundProps> = ({ mode }) => {
  // Mode 1: Locator
  const [locId, setLocId] = useState('id-testid');

  // Mode 2: Waits
  const [waitStrategy, setWaitStrategy] = useState<'sleep' | 'mixed' | 'explicit' | 'fluent'>('explicit');
  const [domDelayMs, setDomDelayMs] = useState(1400);

  // Mode 3: POM & ThreadLocal
  const [threadLocalOn, setThreadLocalOn] = useState(true);
  const [pomStyle, setPomStyle] = useState<'clean-pom' | 'page-factory'>('clean-pom');

  // Mode 4: BiDi & Auth Bypass
  const [apiAuthBypass, setApiAuthBypass] = useState(true);
  const [interceptAds, setInterceptAds] = useState(true);
  const [captureConsole, setCaptureConsole] = useState(true);

  // Mode 5: Grid 4
  const [gridRunning, setGridRunning] = useState(false);
  const [gridTick, setGridTick] = useState(0);
  const [parallelCount, setParallelCount] = useState(6);

  useEffect(() => {
    if (!gridRunning) return;
    if (gridTick >= 3) {
      setGridRunning(false);
      sounds.playSuccess();
      return;
    }
    const timer = setTimeout(() => setGridTick((t) => t + 1), 850);
    return () => clearTimeout(timer);
  }, [gridRunning, gridTick]);

  const selectedLoc = locatorChoices.find((l) => l.id === locId) || locatorChoices[3];

  const waitMetrics = {
    sleep: { time: '5000ms (always)', status: domDelayMs > 5000 ? 'FAIL (NoSuchElement)' : 'WASTED 3.6s+', tone: 'rose' },
    mixed: { time: 'Up to 20,000ms+', status: 'TRAP (10s implicit + 10s explicit!)', tone: 'amber' },
    explicit: { time: `${domDelayMs}ms (exact)`, status: 'PASS (exits immediately)', tone: 'emerald' },
    fluent: { time: `${Math.ceil(domDelayMs / 250) * 250}ms (250ms poll)`, status: 'PASS (ignores StaleElement)', tone: 'teal' }
  }[waitStrategy];

  const loginTimeMs = apiAuthBypass ? 240 : 4800;
  const pageLoadMs = interceptAds ? 620 : 2950;
  const totalBidiMs = loginTimeMs + pageLoadMs;

  const estGridMinutes = parallelCount === 1 ? '18 min' : parallelCount <= 3 ? '6.5 min' : '3.2 min';

  return (
    <div className="rounded-2xl border border-slate-800 bg-[#040907] p-5 sm:p-6 space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800/80 pb-3">
        <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-green-400">
          {mode === 'locator' && <Globe className="w-4 h-4" />}
          {mode === 'waits' && <Clock className="w-4 h-4" />}
          {mode === 'pom' && <Layers className="w-4 h-4" />}
          {mode === 'bidi' && <Radio className="w-4 h-4" />}
          {mode === 'grid' && <Server className="w-4 h-4" />}
          <span>
            Interactive Lab ·{' '}
            {mode === 'locator'
              ? 'Locator Resilience Lab'
              : mode === 'waits'
              ? 'Synchronization & Wait Simulator'
              : mode === 'pom'
              ? 'ThreadLocal & POM Architecture'
              : mode === 'bidi'
              ? 'WebDriver BiDi & Hybrid Auth Lab'
              : 'Selenium Grid 4 Parallel Simulator'}
          </span>
        </div>
        <span className="text-[11px] font-mono text-slate-500">live://edxselenium-sandbox</span>
      </div>

      {/* MODE 1: LOCATOR */}
      {mode === 'locator' && (
        <div className="space-y-4">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {locatorChoices.map((c) => (
              <button
                key={c.id}
                onClick={() => {
                  sounds.playClick();
                  setLocId(c.id);
                }}
                className={`p-3 rounded-xl border text-left transition text-xs font-semibold ${
                  locId === c.id
                    ? 'border-green-500/60 bg-green-500/15 text-green-200'
                    : 'border-slate-800 bg-slate-900/50 text-slate-400 hover:text-white'
                }`}
              >
                {c.label}
              </button>
            ))}
          </div>

          <div className="rounded-xl border border-slate-800 bg-slate-900/50 p-4 space-y-3">
            <pre className="rounded-lg bg-[#020503] border border-slate-800 p-3 text-xs font-mono text-teal-300 overflow-x-auto">
              <code>{selectedLoc.code}</code>
            </pre>
            <div className="flex items-center justify-between text-xs">
              <span className="text-slate-300">Resilience Score</span>
              <span
                className={`font-mono font-bold ${
                  selectedLoc.score >= 80
                    ? 'text-green-400'
                    : selectedLoc.score >= 40
                    ? 'text-amber-400'
                    : 'text-rose-400'
                }`}
              >
                {selectedLoc.score} / 100
              </span>
            </div>
            <div className="h-2.5 rounded-full bg-slate-800 overflow-hidden">
              <motion.div
                animate={{ width: `${selectedLoc.score}%` }}
                className={`h-full ${
                  selectedLoc.score >= 80
                    ? 'bg-green-500'
                    : selectedLoc.score >= 40
                    ? 'bg-amber-500'
                    : 'bg-rose-500'
                }`}
              />
            </div>
            <p className="text-xs text-slate-300">{selectedLoc.verdict}</p>
          </div>
        </div>
      )}

      {/* MODE 2: WAITS */}
      {mode === 'waits' && (
        <div className="space-y-4">
          <div className="bg-slate-900/60 border border-slate-800 rounded-xl p-3.5 flex flex-wrap items-center justify-between gap-3 text-xs">
            <span className="text-slate-300">Simulated Async API / Render Delay:</span>
            <div className="flex items-center gap-3">
              <input
                type="range"
                min={300}
                max={6000}
                step={100}
                value={domDelayMs}
                onChange={(e) => setDomDelayMs(Number(e.target.value))}
                className="accent-green-500"
              />
              <span className="font-mono text-green-400 font-bold w-14 text-right">{domDelayMs}ms</span>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {[
              { id: 'sleep', label: 'Thread.sleep(5000)' },
              { id: 'mixed', label: 'Implicit + Explicit' },
              { id: 'explicit', label: 'WebDriverWait' },
              { id: 'fluent', label: 'FluentWait (250ms)' }
            ].map((w) => (
              <button
                key={w.id}
                onClick={() => {
                  sounds.playSwitch();
                  setWaitStrategy(w.id as typeof waitStrategy);
                }}
                className={`p-3 rounded-xl border text-xs font-semibold transition ${
                  waitStrategy === w.id
                    ? 'border-green-500/60 bg-green-500/15 text-white'
                    : 'border-slate-800 bg-slate-900/50 text-slate-400 hover:text-white'
                }`}
              >
                {w.label}
              </button>
            ))}
          </div>

          <div className="rounded-xl border border-slate-800 bg-slate-900/50 p-4 grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
            <div className="rounded-lg bg-slate-950 border border-slate-800 p-3">
              <div className="text-[10px] font-mono text-slate-500">ACTUAL WAIT DURATION</div>
              <div className="text-sm font-bold text-white mt-0.5">{waitMetrics.time}</div>
            </div>
            <div className="rounded-lg bg-slate-950 border border-slate-800 p-3">
              <div className="text-[10px] font-mono text-slate-500">TEST OUTCOME</div>
              <div
                className={`text-sm font-bold mt-0.5 ${
                  waitMetrics.tone === 'rose'
                    ? 'text-rose-400'
                    : waitMetrics.tone === 'amber'
                    ? 'text-amber-400'
                    : 'text-green-400'
                }`}
              >
                {waitMetrics.status}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* MODE 3: POM & THREADLOCAL */}
      {mode === 'pom' && (
        <div className="space-y-4">
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => {
                sounds.playSwitch();
                setThreadLocalOn((v) => !v);
              }}
              className={`px-3.5 py-2 rounded-xl border text-xs font-semibold transition ${
                threadLocalOn
                  ? 'border-green-500/50 bg-green-500/15 text-green-300'
                  : 'border-rose-500/50 bg-rose-500/15 text-rose-300'
              }`}
            >
              ThreadLocal&lt;WebDriver&gt;: {threadLocalOn ? 'ON (Thread-Safe)' : 'OFF (Static Collision!)'}
            </button>
            <button
              onClick={() => {
                sounds.playSwitch();
                setPomStyle((s) => (s === 'clean-pom' ? 'page-factory' : 'clean-pom'));
              }}
              className="px-3.5 py-2 rounded-xl border border-slate-700 bg-slate-900 text-xs font-semibold text-teal-300"
            >
              Pattern: {pomStyle === 'clean-pom' ? 'Clean By-Locator POM' : 'Legacy @FindBy PageFactory'}
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
            <div
              className={`rounded-xl border p-4 space-y-1.5 ${
                threadLocalOn
                  ? 'border-green-500/30 bg-green-500/5'
                  : 'border-rose-500/40 bg-rose-500/10'
              }`}
            >
              <div className="font-bold text-white flex items-center gap-1.5">
                {threadLocalOn ? (
                  <CheckCircle2 className="w-4 h-4 text-green-400" />
                ) : (
                  <AlertTriangle className="w-4 h-4 text-rose-400" />
                )}
                Parallel Threads (4 Workers)
              </div>
              <p className="text-slate-300 leading-relaxed">
                {threadLocalOn
                  ? 'Each worker thread owns an isolated WebDriver session and quits cleanly in @AfterMethod.'
                  : 'NoSuchSessionException! Thread #2 called driver.quit() while Thread #1 was mid-checkout.'}
              </p>
            </div>
            <div className="rounded-xl border border-slate-800 bg-slate-900/50 p-4 space-y-1.5">
              <div className="font-bold text-teal-300">
                {pomStyle === 'clean-pom' ? 'Clean By-Locator POM' : 'PageFactory (@FindBy)'}
              </div>
              <p className="text-slate-300 leading-relaxed">
                {pomStyle === 'clean-pom'
                  ? 'Stores immutable By locators and resolves fresh elements inside WebDriverWait — works with dynamic SPAs and parameterized rows.'
                  : 'Lazy dynamic proxies hide stale element bugs, cannot parameterize dynamic IDs cleanly, and require extra initElements boilerplate.'}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* MODE 4: BIDI */}
      {mode === 'bidi' && (
        <div className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {[
              {
                label: 'REST API Auth Bypass',
                desc: 'Inject cookie/localStorage token directly',
                active: apiAuthBypass,
                toggle: () => setApiAuthBypass((v) => !v)
              },
              {
                label: 'BiDi Block Slow 3rd-Party',
                desc: 'Abort ads/analytics during E2E runs',
                active: interceptAds,
                toggle: () => setInterceptAds((v) => !v)
              },
              {
                label: 'Capture Console Errors',
                desc: 'Fail test on uncaught JS exceptions',
                active: captureConsole,
                toggle: () => setCaptureConsole((v) => !v)
              }
            ].map((item) => (
              <button
                key={item.label}
                onClick={() => {
                  sounds.playSwitch();
                  item.toggle();
                }}
                className={`rounded-xl border p-3.5 text-left transition ${
                  item.active
                    ? 'border-green-500/50 bg-green-500/10'
                    : 'border-slate-800 bg-slate-900/50'
                }`}
              >
                <div className="flex items-center justify-between text-xs font-bold text-white">
                  <span>{item.label}</span>
                  <span className={`text-[10px] font-mono ${item.active ? 'text-green-400' : 'text-slate-500'}`}>
                    {item.active ? 'ON' : 'OFF'}
                  </span>
                </div>
                <p className="text-[11px] text-slate-400 mt-1">{item.desc}</p>
              </button>
            ))}
          </div>

          <div className="rounded-xl border border-slate-800 bg-slate-900/50 p-4 flex flex-wrap items-center justify-between gap-4">
            <div>
              <div className="text-xs font-semibold text-white">Per-Test Setup + Load Latency</div>
              <p className="text-[11px] text-slate-400">
                Auth: {loginTimeMs}ms · Page Load: {pageLoadMs}ms · Console Listener: {captureConsole ? 'Active' : 'Blind'}
              </p>
            </div>
            <div className="text-lg font-mono font-extrabold text-green-400">
              {(totalBidiMs / 1000).toFixed(2)}s
            </div>
          </div>
        </div>
      )}

      {/* MODE 5: GRID 4 */}
      {mode === 'grid' && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3 bg-slate-900/60 border border-slate-800 rounded-xl p-3.5 text-xs">
            <div className="flex items-center gap-3">
              <span className="text-slate-300">Parallel Sessions:</span>
              <input
                type="range"
                min={1}
                max={6}
                value={parallelCount}
                onChange={(e) => setParallelCount(Number(e.target.value))}
                className="accent-green-500"
              />
              <span className="font-mono text-green-400 font-bold">{parallelCount}</span>
              <span className="text-slate-500">Est. suite: <strong className="text-teal-300">{estGridMinutes}</strong></span>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => {
                  sounds.playClick();
                  setGridTick(0);
                  setGridRunning(true);
                }}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-green-500 text-slate-950 font-bold text-xs hover:bg-green-400 transition"
              >
                <Zap className="w-3.5 h-3.5" /> Dispatch Grid Run
              </button>
              <button
                onClick={() => {
                  setGridTick(0);
                  setGridRunning(false);
                }}
                className="p-1.5 rounded-lg bg-slate-800 text-slate-300 hover:text-white"
              >
                <RotateCcw className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {gridNodes.map((n, idx) => {
              const active = gridTick === 1 || gridTick === 2;
              const done = gridTick >= 3;
              const sessionsUsed = idx * 2 < parallelCount ? Math.min(2, parallelCount - idx * 2) : 0;
              return (
                <div key={n.id} className="rounded-xl border border-slate-800 bg-slate-900/50 p-3.5 space-y-1.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-mono font-bold text-white">{n.browser}</span>
                    <span
                      className={`px-2 py-0.5 rounded-full text-[10px] font-mono border ${
                        done
                          ? 'border-green-500/40 bg-green-500/15 text-green-300'
                          : active && sessionsUsed > 0
                          ? 'border-teal-500/40 bg-teal-500/15 text-teal-300'
                          : 'border-slate-700 bg-slate-800 text-slate-400'
                      }`}
                    >
                      {done ? 'PASSED' : active && sessionsUsed > 0 ? `${sessionsUsed}/${n.maxSessions} BUSY` : 'READY'}
                    </span>
                  </div>
                  <div className="text-[11px] font-mono text-slate-500">
                    node: {n.id} · VNC :{n.vncPort}
                  </div>
                </div>
              );
            })}
          </div>
          {gridTick >= 1 && (
            <div className="text-[11px] font-mono text-teal-300 bg-teal-500/10 border border-teal-500/30 rounded-lg px-3 py-2 flex items-center gap-2">
              <Play className="w-3 h-3 shrink-0" />
              Router → Distributor → Session Map routed {parallelCount} concurrent session(s) across Docker nodes (shm_size: 2gb).
            </div>
          )}
        </div>
      )}
    </div>
  );
};
