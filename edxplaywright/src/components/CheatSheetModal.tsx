import React, { useState } from 'react';
import { X, Copy, Check, CheckCircle2 } from 'lucide-react';
import { sounds } from '../utils/sound';

interface CheatSheetModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const sections = [
  {
    title: 'Resilient Locators & Assertions',
    items: [
      { cmd: "page.getByRole('button', { name: 'Save' })", desc: 'Primary accessible locator (Strict Mode)' },
      { cmd: "page.getByRole('row').filter({ hasText: 'Alice' })", desc: 'Scope inside table rows without .nth()' },
      { cmd: 'await expect(loc).toBeVisible()', desc: 'Auto-retrying web-first assertion (no sleep!)' },
      { cmd: 'await expect.poll(async () => ...).toBe("OK")', desc: 'Retry async API/DB checks cleanly' }
    ]
  },
  {
    title: 'Fixtures & Auth Reuse',
    items: [
      { cmd: 'base.extend<{ myPage: MyPage }>({ ... })', desc: 'Lazy DI + guaranteed post-use() cleanup' },
      { cmd: "await page.context().storageState({ path: 'user.json' })", desc: 'Save cookies/localStorage once in setup' },
      { cmd: "storageState({ path: 'user.json', indexedDB: true })", desc: 'Include IndexedDB for Firebase/MSAL' }
    ]
  },
  {
    title: 'Network Interception & Races',
    items: [
      { cmd: 'const p = page.waitForResponse("**/save"); await btn.click(); await p;', desc: 'Arm waitForResponse BEFORE clicking!' },
      { cmd: 'const res = await route.fetch(); await route.fulfill({ response: res, json });', desc: 'Patch 1 JSON field on real API response' },
      { cmd: 'route.fallback()', desc: 'Pass unmatched GraphQL operations cleanly' }
    ]
  },
  {
    title: 'Traces, Flakes & CI Sharding',
    items: [
      { cmd: "trace: 'on-first-retry'", desc: 'Flight-recorder trace on retry, 0ms overhead on pass' },
      { cmd: 'npx playwright test --repeat-each=20', desc: 'Stress-test & squash flaky specs locally' },
      { cmd: 'npx playwright test --shard=1/4', desc: 'Split E2E suite across 4 parallel CI runners' },
      { cmd: 'npx playwright merge-reports --reporter html ./blobs', desc: 'Combine shard blob reports into 1 HTML' }
    ]
  }
];

export const CheatSheetModal: React.FC<CheatSheetModalProps> = ({ isOpen, onClose }) => {
  const [copiedCmd, setCopiedCmd] = useState<string | null>(null);

  if (!isOpen) return null;

  const copy = (cmd: string) => {
    navigator.clipboard.writeText(cmd);
    sounds.playSuccess();
    setCopiedCmd(cmd);
    setTimeout(() => setCopiedCmd(null), 1500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm">
      <div className="w-full max-w-4xl max-h-[85vh] bg-[#120a10] border border-slate-800 rounded-2xl shadow-2xl flex flex-col overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-800 flex items-center justify-between bg-slate-950/70">
          <div className="flex items-center gap-2.5">
            <CheckCircle2 className="w-5 h-5 text-rose-400" />
            <div>
              <h2 className="text-base font-bold text-white">Playwright E2E Field Cheat Sheet</h2>
              <p className="text-xs text-slate-400">Click any snippet to copy directly to clipboard</p>
            </div>
          </div>
          <button
            onClick={() => {
              sounds.playClick();
              onClose();
            }}
            className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 overflow-y-auto grid grid-cols-1 md:grid-cols-2 gap-5">
          {sections.map((sec) => (
            <div
              key={sec.title}
              className="rounded-xl border border-slate-800 bg-slate-900/50 p-4 space-y-3"
            >
              <h3 className="text-xs font-bold uppercase tracking-wider text-rose-400">
                {sec.title}
              </h3>
              <div className="space-y-2.5">
                {sec.items.map((item) => (
                  <button
                    key={item.cmd}
                    onClick={() => copy(item.cmd)}
                    className="w-full text-left group p-2.5 rounded-lg bg-slate-950/80 border border-slate-800/80 hover:border-rose-500/40 transition"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <code className="text-xs font-mono text-emerald-300 break-all">
                        {item.cmd}
                      </code>
                      {copiedCmd === item.cmd ? (
                        <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                      ) : (
                        <Copy className="w-3.5 h-3.5 text-slate-600 group-hover:text-rose-400 shrink-0" />
                      )}
                    </div>
                    <p className="text-[11px] text-slate-400 mt-1">{item.desc}</p>
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
