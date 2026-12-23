import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  BookMarked,
  Code2,
  GitBranch,
  Layers,
  Rocket,
  CheckCircle2,
  AlertTriangle,
  Zap,
  RotateCcw
} from 'lucide-react';
import { PlaygroundType } from '../../types';
import { sounds } from '../../utils/sound';

interface LiveCucumberPlaygroundProps {
  mode: PlaygroundType;
}

const gherkinExamples = {
  imperative: {
    label: 'Imperative (Anti-Pattern)',
    score: 28,
    code: `Scenario: Apply coupon at checkout
  Given I navigate to "https://shop.edxpro.in/login"
  And I type "qa@edxpro.in" into "#email"
  And I type "Secret1!" into "#password"
  And I click "#login-btn"
  And I click ".product-card:nth-child(2) button.add"
  When I type "SAVE20" into "#promo-input"
  And I click "button.apply-promo"
  Then "#discount-row" should contain "-$20.00"`,
    note: 'Brittle click-script Gherkin! Duplicates Page Object selectors in prose and breaks whenever a CSS ID or login layout changes.'
  },
  declarative: {
    label: 'Declarative (Clean BDD)',
    score: 96,
    code: `Rule: Valid promo codes reduce the eligible order subtotal
  Scenario: Customer applies a percentage discount coupon
    Given "Maya" is a signed-in customer with a "$100.00" cart
    When she applies the promo code "SAVE20"
    Then the order total should be "$80.00"
    And the invoice should list a "20%" promo discount`,
    note: 'Readable by Product, Dev, and QA! Describes business behavior (WHAT) while hiding clicks, CSS, and API seeding inside step glue & POMs.'
  }
};

const tagScenarios = [
  { name: 'Guest completes checkout', tags: ['@smoke', '@checkout', '@ui'], pass: true },
  { name: 'Refund API validates idempotency', tags: ['@smoke', '@api'], pass: true },
  { name: 'Apply expired coupon shows error', tags: ['@regression', '@checkout', '@ui'], pass: true },
  { name: 'Draft multi-currency tax rule', tags: ['@wip', '@checkout'], pass: false },
  { name: 'Admin bulk CSV export', tags: ['@regression', '@flaky', '@slow'], pass: false }
];

const tagFilters = [
  { expr: '@smoke', label: '@smoke' },
  { expr: '@smoke and not @wip', label: '@smoke and not @wip' },
  { expr: '@checkout and not @wip', label: '@checkout and not @wip' },
  { expr: '@regression and not @flaky', label: '@regression and not @flaky' }
];

function matchesTagFilter(tags: string[], expr: string): boolean {
  if (expr === '@smoke') return tags.includes('@smoke');
  if (expr === '@smoke and not @wip') return tags.includes('@smoke') && !tags.includes('@wip');
  if (expr === '@checkout and not @wip') return tags.includes('@checkout') && !tags.includes('@wip');
  if (expr === '@regression and not @flaky') return tags.includes('@regression') && !tags.includes('@flaky');
  return true;
}

export const LiveCucumberPlayground: React.FC<LiveCucumberPlaygroundProps> = ({ mode }) => {
  // Mode 1: Gherkin
  const [gherkinStyle, setGherkinStyle] = useState<'imperative' | 'declarative'>('declarative');

  // Mode 2: Expressions
  const [exprInput, setExprInput] = useState('I add 3 "Mechanical Keyboards" for 249.50 USD');

  // Mode 3: Hooks & Tags
  const [tagFilter, setTagFilter] = useState('@smoke and not @wip');

  // Mode 4: Layers & DI
  const [diMode, setDiMode] = useState<'pico' | 'static'>('pico');
  const [hybridGiven, setHybridGiven] = useState(true);

  // Mode 5: Parallel Runner
  const [workers, setWorkers] = useState(4);
  const [runTick, setRunTick] = useState(0);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    if (!running) return;
    if (runTick >= 3) {
      setRunning(false);
      sounds.playSuccess();
      return;
    }
    const timer = setTimeout(() => setRunTick((t) => t + 1), 750);
    return () => clearTimeout(timer);
  }, [running, runTick]);

  const exprRegex = /^I add (\d+) "([^"]+)" for (\d+(?:\.\d{1,2})?) (USD|EUR|INR)$/;
  const exprMatch = exprInput.trim().match(exprRegex);

  const selectedGherkin = gherkinExamples[gherkinStyle];
  const matchedScenarios = tagScenarios.filter((s) => matchesTagFilter(s.tags, tagFilter));
  const estDuration = workers === 1 ? '12.4m' : workers === 2 ? '6.5m' : workers === 4 ? '3.4m' : '2.6m';

  return (
    <div className="rounded-2xl border border-slate-800 bg-[#050904] p-5 sm:p-6 space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800/80 pb-3">
        <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-lime-400">
          {mode === 'gherkin' && <BookMarked className="w-4 h-4" />}
          {mode === 'expressions' && <Code2 className="w-4 h-4" />}
          {mode === 'hooks' && <GitBranch className="w-4 h-4" />}
          {mode === 'layers' && <Layers className="w-4 h-4" />}
          {mode === 'parallel' && <Rocket className="w-4 h-4" />}
          <span>
            Interactive Lab ·{' '}
            {mode === 'gherkin'
              ? 'Declarative vs Imperative Gherkin'
              : mode === 'expressions'
              ? 'Cucumber Expression Parser'
              : mode === 'hooks'
              ? 'Tag Filter & Hook Lifecycle'
              : mode === 'layers'
              ? 'BDD Layering & DI State Safety'
              : 'Parallel Runner & Rerun Simulator'}
          </span>
        </div>
        <span className="text-[11px] font-mono text-slate-500">live://edxcucumber-sandbox</span>
      </div>

      {/* MODE 1: GHERKIN */}
      {mode === 'gherkin' && (
        <div className="space-y-4">
          <div className="flex gap-2">
            {(['imperative', 'declarative'] as const).map((k) => (
              <button
                key={k}
                onClick={() => {
                  sounds.playSwitch();
                  setGherkinStyle(k);
                }}
                className={`px-3.5 py-2 rounded-xl border text-xs font-semibold transition ${
                  gherkinStyle === k
                    ? k === 'declarative'
                      ? 'border-lime-500/60 bg-lime-500/15 text-lime-200'
                      : 'border-rose-500/60 bg-rose-500/15 text-rose-200'
                    : 'border-slate-800 bg-slate-900/50 text-slate-400 hover:text-white'
                }`}
              >
                {gherkinExamples[k].label}
              </button>
            ))}
          </div>

          <div className="rounded-xl border border-slate-800 bg-slate-900/50 p-4 space-y-3">
            <pre className="rounded-lg bg-[#030502] border border-slate-800 p-3.5 text-xs font-mono text-lime-200 overflow-x-auto whitespace-pre-wrap">
              {selectedGherkin.code}
            </pre>
            <div className="flex items-center justify-between text-xs">
              <span className="text-slate-300">BDD Maintainability Score</span>
              <span className={`font-mono font-bold ${gherkinStyle === 'declarative' ? 'text-lime-400' : 'text-rose-400'}`}>
                {selectedGherkin.score} / 100
              </span>
            </div>
            <div className="h-2.5 rounded-full bg-slate-800 overflow-hidden">
              <motion.div
                animate={{ width: `${selectedGherkin.score}%` }}
                className={`h-full ${gherkinStyle === 'declarative' ? 'bg-lime-500' : 'bg-rose-500'}`}
              />
            </div>
            <p className="text-xs text-slate-300">{selectedGherkin.note}</p>
          </div>
        </div>
      )}

      {/* MODE 2: EXPRESSIONS */}
      {mode === 'expressions' && (
        <div className="space-y-4">
          <div className="rounded-xl border border-slate-800 bg-slate-900/50 p-3.5 space-y-2">
            <div className="text-[10px] font-mono text-slate-400">STEP DEFINITION PATTERN</div>
            <code className="text-xs font-mono text-emerald-300">
              @When("I add {'{int}'} {'{string}'} for {'{float}'} {'{currency}'}")
            </code>
          </div>
          <div className="space-y-1.5">
            <label className="text-xs text-slate-300 font-medium">Try editing a Gherkin step:</label>
            <input
              type="text"
              value={exprInput}
              onChange={(e) => setExprInput(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-xs font-mono text-white focus:outline-none focus:border-lime-500/60"
            />
          </div>
          {exprMatch ? (
            <div className="rounded-xl border border-lime-500/40 bg-lime-500/10 p-4 grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
              {[
                { label: '{int}', val: exprMatch[1] },
                { label: '{string}', val: `"${exprMatch[2]}"` },
                { label: '{float}', val: exprMatch[3] },
                { label: '{currency}', val: exprMatch[4] }
              ].map((p) => (
                <div key={p.label} className="rounded-lg bg-slate-950/80 border border-slate-800 p-2.5">
                  <div className="text-[10px] font-mono text-lime-400">{p.label}</div>
                  <div className="font-mono font-bold text-white truncate">{p.val}</div>
                </div>
              ))}
            </div>
          ) : (
            <div className="rounded-xl border border-rose-500/40 bg-rose-500/10 p-3.5 text-xs text-rose-200 flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 shrink-0" />
              No match! Expected pattern: <code>I add 3 "Item" for 249.50 USD</code> (currency: USD | EUR | INR).
            </div>
          )}
        </div>
      )}

      {/* MODE 3: HOOKS & TAGS */}
      {mode === 'hooks' && (
        <div className="space-y-4">
          <div className="flex flex-wrap gap-2">
            {tagFilters.map((f) => (
              <button
                key={f.expr}
                onClick={() => {
                  sounds.playClick();
                  setTagFilter(f.expr);
                }}
                className={`px-3 py-1.5 rounded-lg border text-xs font-mono transition ${
                  tagFilter === f.expr
                    ? 'border-lime-500/60 bg-lime-500/15 text-lime-200'
                    : 'border-slate-800 bg-slate-900 text-slate-400 hover:text-white'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>

          <div className="space-y-2">
            {matchedScenarios.map((s) => (
              <div
                key={s.name}
                className="rounded-xl border border-slate-800 bg-slate-900/50 px-4 py-2.5 flex flex-wrap items-center justify-between gap-2 text-xs"
              >
                <span className="text-slate-200 font-medium">{s.name}</span>
                <div className="flex gap-1.5">
                  {s.tags.map((t) => (
                    <span key={t} className="px-2 py-0.5 rounded-full text-[10px] font-mono bg-emerald-500/10 text-emerald-300 border border-emerald-500/30">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="rounded-xl border border-slate-800 bg-[#030502] p-3 text-[11px] font-mono text-slate-400">
            Execution order: <span className="text-lime-400">@Before(order=1)</span> → <span className="text-emerald-400">@Before(order=2)</span> → Background → Step → <span className="text-amber-400">@After(order=2)</span> → <span className="text-rose-400">@After(order=1)</span>
          </div>
        </div>
      )}

      {/* MODE 4: LAYERS & DI */}
      {mode === 'layers' && (
        <div className="space-y-4">
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => {
                sounds.playSwitch();
                setDiMode((m) => (m === 'pico' ? 'static' : 'pico'));
              }}
              className={`px-3.5 py-2 rounded-xl border text-xs font-semibold transition ${
                diMode === 'pico'
                  ? 'border-lime-500/50 bg-lime-500/15 text-lime-300'
                  : 'border-rose-500/50 bg-rose-500/15 text-rose-300'
              }`}
            >
              State Sharing: {diMode === 'pico' ? 'PicoContainer / World DI (Safe)' : 'Static Globals (Race!)'}
            </button>
            <button
              onClick={() => {
                sounds.playSwitch();
                setHybridGiven((v) => !v);
              }}
              className={`px-3.5 py-2 rounded-xl border text-xs font-semibold transition ${
                hybridGiven
                  ? 'border-emerald-500/50 bg-emerald-500/15 text-emerald-300'
                  : 'border-amber-500/50 bg-amber-500/15 text-amber-300'
              }`}
            >
              Given Preconditions: {hybridGiven ? 'API Seed (240ms)' : 'Full UI Clicks (6.8s)'}
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
            <div className={`rounded-xl border p-4 space-y-1 ${diMode === 'pico' ? 'border-lime-500/30 bg-lime-500/5' : 'border-rose-500/40 bg-rose-500/10'}`}>
              <div className="font-bold text-white flex items-center gap-1.5">
                {diMode === 'pico' ? <CheckCircle2 className="w-4 h-4 text-lime-400" /> : <AlertTriangle className="w-4 h-4 text-rose-400" />}
                Parallel Scenario Isolation
              </div>
              <p className="text-slate-300 leading-relaxed">
                {diMode === 'pico'
                  ? 'Every scenario receives its own fresh ScenarioContext / Playwright World — zero state bleed.'
                  : 'Scenario B overwrote Scenario A’s static `orderId` mid-run! Fails unpredictably in CI.'}
              </p>
            </div>
            <div className="rounded-xl border border-slate-800 bg-slate-900/50 p-4 space-y-1">
              <div className="font-bold text-emerald-300">Setup Speed</div>
              <p className="text-slate-300 leading-relaxed">
                {hybridGiven
                  ? 'Hybrid BDD seeds auth/cart via REST API in ~240ms and reserves the browser for the core assertion.'
                  : 'UI-only setup burns ~6.8s per scenario repeating login and catalog clicks.'}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* MODE 5: PARALLEL */}
      {mode === 'parallel' && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3 bg-slate-900/60 border border-slate-800 rounded-xl p-3.5 text-xs">
            <div className="flex items-center gap-3">
              <span className="text-slate-300">Parallel Workers:</span>
              <input
                type="range"
                min={1}
                max={6}
                value={workers}
                onChange={(e) => setWorkers(Number(e.target.value))}
                className="accent-lime-500"
              />
              <span className="font-mono text-lime-400 font-bold">{workers}</span>
              <span className="text-slate-500">Est. CI time: <strong className="text-emerald-300">{estDuration}</strong></span>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => {
                  sounds.playClick();
                  setRunTick(0);
                  setRunning(true);
                }}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-lime-500 text-slate-950 font-bold text-xs hover:bg-lime-400 transition"
              >
                <Zap className="w-3.5 h-3.5" /> Run Scenarios
              </button>
              <button
                onClick={() => {
                  setRunTick(0);
                  setRunning(false);
                }}
                className="p-1.5 rounded-lg bg-slate-800 text-slate-300 hover:text-white"
              >
                <RotateCcw className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          <div className="rounded-xl border border-slate-800 bg-[#030502] p-4 font-mono text-xs space-y-1.5">
            <div className="text-slate-400">$ npx cucumber-js --parallel {workers} --format rerun:@target/rerun.txt</div>
            {runTick >= 1 && <div className="text-emerald-300">Executing 48 scenarios across {workers} isolated worker(s)...</div>}
            {runTick >= 2 && <div className="text-amber-300">47 passed · 1 failed (checkout.feature:42) → written to target/rerun.txt</div>}
            {runTick >= 3 && <div className="text-lime-400">✓ Allure &amp; Cucumber HTML living docs published (if: always())</div>}
          </div>
        </div>
      )}
    </div>
  );
};
