import React, { useState } from 'react';
import {
  Crosshair,
  Boxes,
  KeyRound,
  Globe,
  Film,
  Play,
  RotateCcw,
  CheckCircle2,
  AlertTriangle,
  ShieldCheck,
  Terminal,
  Cpu,
} from 'lucide-react';
import { sounds } from '../../utils/sound';

export type PlaywrightPlaygroundMode = 'locators' | 'fixtures' | 'auth' | 'network' | 'traces';

interface Props {
  mode: PlaywrightPlaygroundMode;
}

/* ---------------- LAB 1: LOCATORS & AUTO-WAIT SIMULATOR ---------------- */
const LocatorsLab: React.FC = () => {
  const [strategy, setStrategy] = useState<'role' | 'css' | 'sleep'>('role');
  const [hydratingMs, setHydratingMs] = useState(1200);
  const [strictDuplicate, setStrictDuplicate] = useState(false);
  const [runLog, setRunLog] = useState<string[]>([
    'Ready. Pick a locator strategy and click "Run Actionability Check".',
  ]);
  const [status, setStatus] = useState<'idle' | 'pass' | 'fail'>('idle');

  const runCheck = () => {
    sounds.playClick();
    if (strategy === 'sleep') {
      if (hydratingMs > 500) {
        sounds.playError();
        setStatus('fail');
        setRunLog([
          `[0ms] page.waitForTimeout(500) started...`,
          `[500ms] Woke up early! Button still hydrating (${hydratingMs}ms needed).`,
          `[505ms] ❌ TimeoutError / Element is disabled — FLAKY CI FAILURE!`,
        ]);
      } else {
        sounds.playSuccess();
        setStatus('pass');
        setRunLog([
          `[0ms] page.waitForTimeout(500) wasted 500ms even though DOM was ready at ${hydratingMs}ms.`,
          `[500ms] ⚠️ Passed by luck, but burned unnecessary CI seconds.`,
        ]);
      }
      return;
    }

    if (strategy === 'css' && strictDuplicate) {
      sounds.playError();
      setStatus('fail');
      setRunLog([
        `[0ms] page.locator('.btn-primary').click()`,
        `[12ms] ❌ Error: strict mode violation: locator('.btn-primary') resolved to 2 elements!`,
        `Hint: Use getByRole('button', { name: 'Checkout' }) or filter({ hasText }).`,
      ]);
      return;
    }

    sounds.playSuccess();
    setStatus('pass');
    const checks = [
      `[0ms] Locator: ${strategy === 'role' ? "getByRole('button', { name: 'Checkout' })" : "locator('.btn-primary')"}`,
      `[15ms] Actionability: attached=true, visible=false (waiting for hydration ${hydratingMs}ms)...`,
      `[${hydratingMs}ms] Actionability: visible=true, stable=true, receivesEvents=true, enabled=true`,
      `[${hydratingMs + 4}ms] ✅ Clicked cleanly with 0ms of hardcoded sleep!`,
    ];
    setRunLog(checks);
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-rose-300 text-xs font-bold uppercase tracking-wider">
          <Crosshair size={15} />
          Lab 1: Auto-Waiting & Strict Mode Simulator
        </div>
        <div className="flex gap-1.5">
          {(['role', 'css', 'sleep'] as const).map((s) => (
            <button
              key={s}
              onClick={() => {
                sounds.playSwitch();
                setStrategy(s);
              }}
              className={`px-2.5 py-1 rounded text-xs font-mono border ${
                strategy === s
                  ? 'bg-rose-500/20 border-rose-400 text-rose-200'
                  : 'bg-black/30 border-white/10 text-slate-400'
              }`}
            >
              {s === 'role' ? 'getByRole()' : s === 'css' ? '.btn-primary' : 'waitForTimeout(500)'}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        <div className="bg-black/35 border border-white/10 rounded-lg p-3 space-y-2">
          <div className="flex justify-between text-xs text-slate-300">
            <span>Hydration / Animation Delay</span>
            <span className="font-mono text-rose-300">{hydratingMs}ms</span>
          </div>
          <input
            type="range"
            min={200}
            max={2000}
            step={200}
            value={hydratingMs}
            onChange={(e) => setHydratingMs(Number(e.target.value))}
            className="w-full accent-rose-500"
          />
        </div>

        <label className="bg-black/35 border border-white/10 rounded-lg p-3 flex items-center justify-between cursor-pointer">
          <div>
            <div className="text-xs font-semibold text-white">Duplicate `.btn-primary` in DOM</div>
            <div className="text-[11px] text-slate-400">Tests Playwright Strict Mode</div>
          </div>
          <input
            type="checkbox"
            checked={strictDuplicate}
            onChange={(e) => setStrictDuplicate(e.target.checked)}
            className="accent-rose-500 w-4 h-4"
          />
        </label>
      </div>

      <div className="flex items-center gap-2">
        <button
          onClick={runCheck}
          className="flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-rose-600 hover:bg-rose-500 text-white text-xs font-bold"
        >
          <Play size={13} />
          Run Actionability Check
        </button>
        {status === 'pass' && (
          <span className="text-xs text-emerald-400 flex items-center gap-1 font-mono">
            <CheckCircle2 size={14} /> Deterministic Pass
          </span>
        )}
        {status === 'fail' && (
          <span className="text-xs text-red-400 flex items-center gap-1 font-mono">
            <AlertTriangle size={14} /> Flake / Strict Error
          </span>
        )}
      </div>

      <div className="bg-[#090508] border border-white/10 rounded-lg p-3 font-mono text-xs space-y-1 text-slate-300">
        {runLog.map((line, i) => (
          <div key={i}>{line}</div>
        ))}
      </div>
    </div>
  );
};

/* ---------------- LAB 2: POM & FIXTURE DEPENDENCY GRAPH ---------------- */
const FixturesLab: React.FC = () => {
  const [scope, setScope] = useState<'test' | 'worker'>('test');
  const [failMidTest, setFailMidTest] = useState(false);
  const [timeline, setTimeline] = useState<string[]>([
    'Click "Simulate Fixture Lifecycle" to watch setup -> use() -> teardown.',
  ]);

  const simulate = () => {
    sounds.playClick();
    const events: string[] = [];
    if (scope === 'worker') {
      events.push('[Worker #0 Boot] dbSeed fixture setup -> seeded 500 catalog rows once.');
      events.push('[Test 1] Received shared dbSeed -> ran checkout spec (0ms re-seed).');
      events.push('[Test 2] Received shared dbSeed -> ran search spec (0ms re-seed).');
    } else {
      events.push('[Test 1 Setup] created fresh CartPage + testUser -> await use(cartPage)');
    }

    if (failMidTest) {
      sounds.playError();
      events.push('[Test Execution] ❌ expect(total).toBe("$42") threw AssertionError!');
      events.push('[Auto Teardown] `finally` after `use()` STILL ran -> deleted testUser cleanly!');
    } else {
      sounds.playSuccess();
      events.push('[Test Execution] ✅ All assertions passed!');
      events.push(
        scope === 'worker'
          ? '[Worker #0 Shutdown] truncated DB after all worker tests finished.'
          : '[Test 1 Teardown] code after `await use()` deleted testUser cleanly.'
      );
    }
    setTimeline(events);
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-rose-300 text-xs font-bold uppercase tracking-wider">
          <Boxes size={15} />
          Lab 2: Fixture Scope & Guaranteed Teardown
        </div>
        <div className="flex gap-1.5">
          {(['test', 'worker'] as const).map((s) => (
            <button
              key={s}
              onClick={() => {
                sounds.playSwitch();
                setScope(s);
              }}
              className={`px-2.5 py-1 rounded text-xs font-mono border ${
                scope === s
                  ? 'bg-rose-500/20 border-rose-400 text-rose-200'
                  : 'bg-black/30 border-white/10 text-slate-400'
              }`}
            >
              scope: &apos;{s}&apos;
            </button>
          ))}
        </div>
      </div>

      <label className="bg-black/35 border border-white/10 rounded-lg p-3 flex items-center justify-between cursor-pointer">
        <div>
          <div className="text-xs font-semibold text-white">Simulate Mid-Test Assertion Failure</div>
          <div className="text-[11px] text-slate-400">
            Verify whether fixture teardown still cleans up orphan test data
          </div>
        </div>
        <input
          type="checkbox"
          checked={failMidTest}
          onChange={(e) => setFailMidTest(e.target.checked)}
          className="accent-rose-500 w-4 h-4"
        />
      </label>

      <button
        onClick={simulate}
        className="flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-rose-600 hover:bg-rose-500 text-white text-xs font-bold"
      >
        <Play size={13} />
        Simulate Fixture Lifecycle
      </button>

      <div className="bg-[#090508] border border-white/10 rounded-lg p-3 font-mono text-xs space-y-1.5 text-slate-300">
        {timeline.map((line, i) => (
          <div key={i}>{line}</div>
        ))}
      </div>
    </div>
  );
};

/* ---------------- LAB 3: STORAGE STATE & MULTI-ROLE AUTH ---------------- */
const AuthLab: React.FC = () => {
  const [authMode, setAuthMode] = useState<'ui-per-test' | 'storage-state'>('storage-state');
  const [testCount, setTestCount] = useState(40);
  const [result, setResult] = useState<{
    totalSeconds: number;
    logins: number;
    note: string;
  } | null>(null);

  const calculate = () => {
    sounds.playClick();
    if (authMode === 'ui-per-test') {
      sounds.playError();
      setResult({
        totalSeconds: testCount * 6,
        logins: testCount,
        note: `Typed email + password + waited for MFA/redirect ${testCount} times. Huge flake surface!`,
      });
    } else {
      sounds.playSuccess();
      setResult({
        totalSeconds: 4 + Math.ceil(testCount * 0.15),
        logins: 1,
        note: 'auth.setup.ts logged in ONCE, saved playwright/.auth/user.json, and all 40 tests booted pre-authenticated.',
      });
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-rose-300 text-xs font-bold uppercase tracking-wider">
          <KeyRound size={15} />
          Lab 3: storageState & Multi-Role Auth Calculator
        </div>
        <div className="flex gap-1.5">
          <button
            onClick={() => {
              sounds.playSwitch();
              setAuthMode('ui-per-test');
            }}
            className={`px-2.5 py-1 rounded text-xs font-mono border ${
              authMode === 'ui-per-test'
                ? 'bg-rose-500/20 border-rose-400 text-rose-200'
                : 'bg-black/30 border-white/10 text-slate-400'
            }`}
          >
            UI Login in beforeEach
          </button>
          <button
            onClick={() => {
              sounds.playSwitch();
              setAuthMode('storage-state');
            }}
            className={`px-2.5 py-1 rounded text-xs font-mono border ${
              authMode === 'storage-state'
                ? 'bg-rose-500/20 border-rose-400 text-rose-200'
                : 'bg-black/30 border-white/10 text-slate-400'
            }`}
          >
            Setup + storageState
          </button>
        </div>
      </div>

      <div className="bg-black/35 border border-white/10 rounded-lg p-3 space-y-2">
        <div className="flex justify-between text-xs text-slate-300">
          <span>Specs Requiring Logged-In User</span>
          <span className="font-mono text-rose-300">{testCount} tests</span>
        </div>
        <input
          type="range"
          min={10}
          max={120}
          step={10}
          value={testCount}
          onChange={(e) => setTestCount(Number(e.target.value))}
          className="w-full accent-rose-500"
        />
      </div>

      <button
        onClick={calculate}
        className="flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-rose-600 hover:bg-rose-500 text-white text-xs font-bold"
      >
        <ShieldCheck size={14} />
        Benchmark Auth Overhead
      </button>

      {result && (
        <div className="bg-[#090508] border border-white/10 rounded-lg p-4 space-y-2">
          <div className="grid grid-cols-2 gap-3 font-mono text-xs">
            <div className="bg-white/5 rounded p-2.5">
              <div className="text-slate-400">Auth Overhead</div>
              <div className="text-lg font-bold text-rose-300">{result.totalSeconds}s</div>
            </div>
            <div className="bg-white/5 rounded p-2.5">
              <div className="text-slate-400">Total Login Flows</div>
              <div className="text-lg font-bold text-emerald-300">{result.logins}x</div>
            </div>
          </div>
          <p className="text-xs text-slate-300">{result.note}</p>
        </div>
      )}
    </div>
  );
};

/* ---------------- LAB 4: NETWORK INTERCEPTION & HAR ---------------- */
const NetworkLab: React.FC = () => {
  const [action, setAction] = useState<'fulfill500' | 'patchJson' | 'abort' | 'har'>('fulfill500');
  const [output, setOutput] = useState<string[]>([
    'Intercepting GET **/api/checkout/summary — choose a route action.',
  ]);

  const triggerRequest = () => {
    sounds.playClick();
    if (action === 'fulfill500') {
      setOutput([
        '-> Browser requested GET /api/checkout/summary',
        '<- Intercepted by page.route(): route.fulfill({ status: 500, json: { error: "Gateway Timeout" } })',
        '✅ UI rendered <ErrorBanner message="Payment service unavailable. Retry?" />',
      ]);
    } else if (action === 'patchJson') {
      setOutput([
        '-> Browser requested GET /api/checkout/summary',
        '-> route.fetch() forwarded request to real staging server (200 OK)',
        '<- Patched response: json.discountPercent = 50; route.fulfill({ response, json })',
        '✅ Verified VIP 50% discount UI without corrupting staging DB!',
      ]);
    } else if (action === 'abort') {
      setOutput([
        '-> Browser requested https://analytics.example.com/pixel.js',
        '<- Intercepted by page.route(): route.abort()',
        '✅ Blocked external tracker in 0ms. Page load time dropped by 1.4s.',
      ]);
    } else {
      setOutput([
        '-> Browser requested GET /api/checkout/summary',
        '<- Replayed deterministically from tests/fixtures/checkout.har.zip',
        '✅ 0 external network calls. Works completely offline in CI!',
      ]);
    }
    sounds.playSuccess();
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-rose-300 text-xs font-bold uppercase tracking-wider">
          <Globe size={15} />
          Lab 4: page.route() & HAR Interception Workbench
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
        {(
          [
            ['fulfill500', 'Stub 500 Error'],
            ['patchJson', 'route.fetch() Patch'],
            ['abort', 'route.abort()'],
            ['har', 'routeFromHAR()'],
          ] as const
        ).map(([key, label]) => (
          <button
            key={key}
            onClick={() => {
              sounds.playSwitch();
              setAction(key);
            }}
            className={`px-2.5 py-2 rounded-lg text-xs font-mono border ${
              action === key
                ? 'bg-rose-500/20 border-rose-400 text-rose-200'
                : 'bg-black/35 border-white/10 text-slate-400'
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      <button
        onClick={triggerRequest}
        className="flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-rose-600 hover:bg-rose-500 text-white text-xs font-bold"
      >
        <Play size={13} />
        Fire Browser Request
      </button>

      <div className="bg-[#090508] border border-white/10 rounded-lg p-3 font-mono text-xs space-y-1 text-slate-300">
        {output.map((line, i) => (
          <div key={i}>{line}</div>
        ))}
      </div>
    </div>
  );
};

/* ---------------- LAB 5: TRACE VIEWER & CI SHARDING ---------------- */
const TracesLab: React.FC = () => {
  const [shards, setShards] = useState(4);
  const [suiteMinutes, setSuiteMinutes] = useState(24);
  const [traceMode, setTraceMode] = useState<'on' | 'on-first-retry'>('on-first-retry');

  const wallTime = Math.max(1, Math.ceil(suiteMinutes / shards));
  const artifactSizeMb = traceMode === 'on' ? 420 : 18;

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-rose-300 text-xs font-bold uppercase tracking-wider">
          <Film size={15} />
          Lab 5: CI Sharding & Trace Artifact Planner
        </div>
        <div className="flex gap-1.5">
          {(['on-first-retry', 'on'] as const).map((m) => (
            <button
              key={m}
              onClick={() => {
                sounds.playSwitch();
                setTraceMode(m);
              }}
              className={`px-2.5 py-1 rounded text-xs font-mono border ${
                traceMode === m
                  ? 'bg-rose-500/20 border-rose-400 text-rose-200'
                  : 'bg-black/30 border-white/10 text-slate-400'
              }`}
            >
              trace: &apos;{m}&apos;
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        <div className="bg-black/35 border border-white/10 rounded-lg p-3 space-y-2">
          <div className="flex justify-between text-xs text-slate-300">
            <span>Sequential Suite Duration</span>
            <span className="font-mono text-rose-300">{suiteMinutes} min</span>
          </div>
          <input
            type="range"
            min={8}
            max={48}
            step={4}
            value={suiteMinutes}
            onChange={(e) => setSuiteMinutes(Number(e.target.value))}
            className="w-full accent-rose-500"
          />
        </div>

        <div className="bg-black/35 border border-white/10 rounded-lg p-3 space-y-2">
          <div className="flex justify-between text-xs text-slate-300">
            <span>GitHub Actions Matrix Shards</span>
            <span className="font-mono text-emerald-300">{shards} runners</span>
          </div>
          <input
            type="range"
            min={1}
            max={8}
            step={1}
            value={shards}
            onChange={(e) => setShards(Number(e.target.value))}
            className="w-full accent-emerald-500"
          />
        </div>
      </div>

      <div className="grid grid-cols-3 gap-3 font-mono text-xs">
        <div className="bg-[#090508] border border-white/10 rounded-lg p-3">
          <div className="text-slate-400 flex items-center gap-1">
            <Cpu size={12} /> CI Wall Time
          </div>
          <div className="text-lg font-bold text-emerald-300 mt-1">{wallTime} min</div>
        </div>
        <div className="bg-[#090508] border border-white/10 rounded-lg p-3">
          <div className="text-slate-400 flex items-center gap-1">
            <Terminal size={12} /> CLI Flag
          </div>
          <div className="text-sm font-bold text-rose-300 mt-1.5">--shard=1/{shards}</div>
        </div>
        <div className="bg-[#090508] border border-white/10 rounded-lg p-3">
          <div className="text-slate-400">Trace Zip Size</div>
          <div
            className={`text-lg font-bold mt-1 ${
              traceMode === 'on' ? 'text-amber-300' : 'text-emerald-300'
            }`}
          >
            {artifactSizeMb} MB
          </div>
        </div>
      </div>

      <div className="bg-black/30 border border-white/10 rounded-lg p-3 text-xs font-mono text-slate-300 flex items-center justify-between">
        <span>npx playwright merge-reports --reporter html ./all-blob-reports</span>
        <button
          onClick={() => {
            sounds.playClick();
            setShards(4);
            setSuiteMinutes(24);
            setTraceMode('on-first-retry');
          }}
          className="text-slate-400 hover:text-white flex items-center gap-1"
        >
          <RotateCcw size={12} /> Reset
        </button>
      </div>
    </div>
  );
};

export const LivePlaywrightPlayground: React.FC<Props> = ({ mode }) => {
  return (
    <div className="bg-[#120b10] border border-rose-500/25 rounded-xl p-5">
      {mode === 'locators' && <LocatorsLab />}
      {mode === 'fixtures' && <FixturesLab />}
      {mode === 'auth' && <AuthLab />}
      {mode === 'network' && <NetworkLab />}
      {mode === 'traces' && <TracesLab />}
    </div>
  );
};
