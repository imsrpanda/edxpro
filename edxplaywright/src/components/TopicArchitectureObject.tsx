import React, { useState } from 'react';
import { Topic } from '../types';
import { sounds } from '../utils/sound';

interface Props {
  topic: Topic;
  accentColor: string;
}

const getArchitectureForTopic = (topicId: string) => {
  if (topicId.includes('browser') || topicId.includes('locator') || topicId.includes('auto-wait') || topicId.includes('iframe') || topicId.includes('web-first')) {
    return {
      systemName: 'PLAYWRIGHT AUTO-WAIT & CDP PIPELINE',
      nodes: [
        { id: 'test', title: 'Test Runner', subtitle: 'Async Spec', role: 'Orchestrator', x: 8, y: 38, color: '#f43f5e' },
        { id: 'cdp', title: 'WebSocket / CDP', subtitle: '0-Sleep Protocol', role: 'Transport', x: 35, y: 18, color: '#fb7185' },
        { id: 'ctx', title: 'BrowserContext', subtitle: 'Incognito Sandbox', role: 'Isolation', x: 35, y: 62, color: '#fda4af' },
        { id: 'check', title: 'Actionability', subtitle: 'Visible + Stable', role: 'Gatekeeper', x: 64, y: 38, color: '#10b981' },
        { id: 'dom', title: 'Shadow / DOM', subtitle: 'Target Element', role: 'Browser', x: 86, y: 38, color: '#38bdf8' },
      ],
      links: [
        ['test', 'cdp'],
        ['test', 'ctx'],
        ['cdp', 'check'],
        ['ctx', 'check'],
        ['check', 'dom'],
      ],
      inspectorNotes: [
        'Every BrowserContext is a clean incognito profile (~15ms spin-up) with zero shared cookies.',
        'Actionability checks verify attached, visible, stable, receives-events, and enabled before clicking.',
        'Web-first assertions (expect(loc).toBeVisible()) poll automatically instead of reading stale booleans.',
      ],
    };
  }

  if (topicId.includes('pom') || topicId.includes('fixture') || topicId.includes('worker') || topicId.includes('component') || topicId.includes('tag')) {
    return {
      systemName: 'FIXTURE DEPENDENCY GRAPH & POM',
      nodes: [
        { id: 'config', title: 'playwright.config', subtitle: 'Projects & Retries', role: 'Config', x: 8, y: 38, color: '#f43f5e' },
        { id: 'worker', title: 'Worker Fixture', subtitle: 'Once Per Worker', role: 'Shared', x: 34, y: 18, color: '#a855f7' },
        { id: 'testfix', title: 'Test Fixture', subtitle: 'Fresh Per Test', role: 'DI Container', x: 34, y: 62, color: '#38bdf8' },
        { id: 'pom', title: 'Page Object', subtitle: 'Locators + Actions', role: 'Abstraction', x: 62, y: 38, color: '#10b981' },
        { id: 'teardown', title: 'Auto Teardown', subtitle: 'After use()', role: 'Cleanup', x: 86, y: 38, color: '#f59e0b' },
      ],
      links: [
        ['config', 'worker'],
        ['config', 'testfix'],
        ['worker', 'pom'],
        ['testfix', 'pom'],
        ['pom', 'teardown'],
      ],
      inspectorNotes: [
        'Fixtures invert control: setup runs before `await use(value)` and teardown always runs after.',
        'POMs expose semantic domain actions (`loginAs()`) and keep `expect()` assertions inside spec files.',
        'Worker-scoped fixtures (`{ scope: "worker" }`) seed databases once per worker process.',
      ],
    };
  }

  if (topicId.includes('storage') || topicId.includes('auth') || topicId.includes('multi') || topicId.includes('oauth') || topicId.includes('session')) {
    return {
      systemName: 'MULTI-ROLE AUTH & STORAGE STATE',
      nodes: [
        { id: 'setup', title: 'auth.setup.ts', subtitle: 'Login Once', role: 'Dependency', x: 8, y: 38, color: '#f59e0b' },
        { id: 'json', title: '.auth/*.json', subtitle: 'Cookies + LS', role: 'Snapshot', x: 34, y: 38, color: '#f43f5e' },
        { id: 'admin', title: 'Admin Context', subtitle: 'admin.json', role: 'Role A', x: 62, y: 18, color: '#10b981' },
        { id: 'buyer', title: 'Buyer Context', subtitle: 'buyer.json', role: 'Role B', x: 62, y: 62, color: '#38bdf8' },
        { id: 'chat', title: 'Live Interaction', subtitle: 'Dual Browser', role: 'Verification', x: 86, y: 38, color: '#a855f7' },
      ],
      links: [
        ['setup', 'json'],
        ['json', 'admin'],
        ['json', 'buyer'],
        ['admin', 'chat'],
        ['buyer', 'chat'],
      ],
      inspectorNotes: [
        'Setup project logs in once and writes `storageState({ path })` before feature tests run.',
        'Two `browser.newContext({ storageState })` calls let Admin and Buyer chat live in one test.',
        'API `request.post("/login")` skips slow UI login forms and injects session cookies in <50ms.',
      ],
    };
  }

  if (topicId.includes('route') || topicId.includes('network') || topicId.includes('har') || topicId.includes('websocket') || topicId.includes('mock') || topicId.includes('abort')) {
    return {
      systemName: 'NETWORK INTERCEPTION & HAR ENGINE',
      nodes: [
        { id: 'page', title: 'Browser Fetch', subtitle: 'XHR / GraphQL / WS', role: 'Client', x: 8, y: 38, color: '#38bdf8' },
        { id: 'router', title: 'page.route()', subtitle: 'Glob / Regex', role: 'Interceptor', x: 34, y: 38, color: '#f43f5e' },
        { id: 'fulfill', title: 'route.fulfill()', subtitle: 'Stub 200 / 500', role: 'Mock', x: 62, y: 16, color: '#10b981' },
        { id: 'har', title: 'routeFromHAR()', subtitle: 'ZIP Replay', role: 'Deterministic', x: 62, y: 42, color: '#a855f7' },
        { id: 'abort', title: 'route.abort()', subtitle: 'Block Analytics', role: 'Speedup', x: 62, y: 68, color: '#f59e0b' },
      ],
      links: [
        ['page', 'router'],
        ['router', 'fulfill'],
        ['router', 'har'],
        ['router', 'abort'],
      ],
      inspectorNotes: [
        '`route.fetch()` + `route.fulfill({ response, json })` patches real API payloads without faking the backend.',
        'Aborting third-party trackers/fonts cuts E2E flake and speeds up page loads significantly.',
        'Deterministic `routeFromHAR()` replays recorded traffic offline so CI never depends on flaky third parties.',
      ],
    };
  }

  return {
    systemName: 'TRACE VIEWER, ARTIFACTS & CI SHARDING',
    nodes: [
      { id: 'ci', title: 'GitHub Matrix', subtitle: '--shard=1/4..4/4', role: 'Parallelism', x: 8, y: 38, color: '#f43f5e' },
      { id: 'worker', title: 'Shard Runners', subtitle: 'Blob Reports', role: 'Execution', x: 35, y: 38, color: '#38bdf8' },
      { id: 'trace', title: 'on-first-retry', subtitle: 'DOM Snapshots', role: 'Forensics', x: 62, y: 18, color: '#10b981' },
      { id: 'merge', title: 'merge-reports', subtitle: 'Unified HTML', role: 'Aggregator', x: 62, y: 62, color: '#a855f7' },
      { id: 'viewer', title: 'Trace Viewer', subtitle: 'Network + Console', role: 'Time-Travel', x: 86, y: 38, color: '#f59e0b' },
    ],
    links: [
      ['ci', 'worker'],
      ['worker', 'trace'],
      ['worker', 'merge'],
      ['trace', 'viewer'],
      ['merge', 'viewer'],
    ],
    inspectorNotes: [
      '`trace: "on-first-retry"` records full DOM snapshots, network waterfall, and console logs only on flakes.',
      'Sharding splits the suite across N runners and `npx playwright merge-reports` combines all blob reports.',
      'Visual regression (`toHaveScreenshot`) uses `animations: "disabled"` and consistent Linux Docker fonts.',
    ],
  };
};

export const TopicArchitectureObject: React.FC<Props> = ({ topic, accentColor }) => {
  const arch = getArchitectureForTopic(topic.id);
  const [selectedId, setSelectedId] = useState(arch.nodes[0].id);

  const selectedNode = arch.nodes.find((n) => n.id === selectedId) || arch.nodes[0];

  return (
    <div className="bg-[#120b10] border border-white/10 rounded-xl p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <span className="text-[10px] font-mono uppercase tracking-widest text-rose-400">
            Interactive Architecture Blueprint
          </span>
          <h4 className="text-sm font-bold text-white">{arch.systemName}</h4>
        </div>
        <span className="text-[11px] text-slate-400 font-mono">Click any node to inspect</span>
      </div>

      <div className="relative bg-[#0b060a] border border-white/10 rounded-xl p-4 overflow-x-auto">
        <div className="min-w-[560px] h-56 relative">
          <svg className="absolute inset-0 w-full h-full pointer-events-none">
            {arch.links.map(([fromId, toId], idx) => {
              const from = arch.nodes.find((n) => n.id === fromId);
              const to = arch.nodes.find((n) => n.id === toId);
              if (!from || !to) return null;
              return (
                <line
                  key={idx}
                  x1={`${from.x + 7}%`}
                  y1={`${from.y + 12}%`}
                  x2={`${to.x + 7}%`}
                  y2={`${to.y + 12}%`}
                  stroke={accentColor}
                  strokeOpacity={0.35}
                  strokeWidth={2}
                  strokeDasharray="4 4"
                />
              );
            })}
          </svg>

          {arch.nodes.map((node) => {
            const active = node.id === selectedNode.id;
            return (
              <button
                key={node.id}
                onClick={() => {
                  sounds.playClick();
                  setSelectedId(node.id);
                }}
                style={{ left: `${node.x}%`, top: `${node.y}%` }}
                className={`absolute -translate-y-1/2 w-32 text-left p-2.5 rounded-lg border transition-all ${
                  active
                    ? 'bg-rose-500/15 border-rose-400 shadow-[0_0_20px_rgba(244,63,94,0.25)] scale-105 z-10'
                    : 'bg-[#170f15] border-white/10 hover:border-white/25'
                }`}
              >
                <div className="flex items-center justify-between gap-1 mb-1">
                  <span
                    className="w-2 h-2 rounded-full shrink-0"
                    style={{ backgroundColor: node.color }}
                  />
                  <span className="text-[9px] font-mono uppercase text-slate-400 truncate">
                    {node.role}
                  </span>
                </div>
                <div className="text-xs font-bold text-white truncate">{node.title}</div>
                <div className="text-[10px] font-mono text-slate-400 truncate">{node.subtitle}</div>
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        {arch.inspectorNotes.map((note, idx) => (
          <div
            key={idx}
            className="bg-black/30 border border-white/10 rounded-lg p-3 text-xs text-slate-300 leading-relaxed"
          >
            <span className="text-rose-400 font-mono font-bold mr-1.5">0{idx + 1}.</span>
            {note}
          </div>
        ))}
      </div>
    </div>
  );
};
