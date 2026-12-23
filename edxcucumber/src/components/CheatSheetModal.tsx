import React, { useState, useEffect, useRef } from 'react';
import { X, Copy, Check, FileCheck2 } from 'lucide-react';
import { sounds } from '../utils/sound';

interface CheatSheetModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const sections = [
  {
    title: 'Declarative Gherkin & Structure',
    items: [
      { cmd: 'Feature -> Rule -> Scenario (Given/When/Then)', desc: 'Group examples under clear business rules' },
      { cmd: 'Describe WHAT, never HOW (no #css click steps)', desc: 'Declarative Gherkin outlives UI refactors' },
      { cmd: 'Background: Shared preconditions only', desc: 'Keep short (<= 3 steps) so scenarios stay readable' },
      { cmd: 'Scenario Outline: + Examples:', desc: 'Parameterize boundary matrices without duplication' }
    ]
  },
  {
    title: 'Expressions, Tables & Custom Types',
    items: [
      { cmd: '@When("I add {int} {string} to cart")', desc: 'Use Cucumber Expressions before falling back to regex' },
      { cmd: '@DataTableType public Item map(Map<String,String> r)', desc: 'Convert inline tables into strongly typed records' },
      { cmd: '""" (Doc String) for JSON / GraphQL / SQL blobs', desc: 'Keep multi-line payloads readable in features' },
      { cmd: '@ParameterType("USD|EUR|INR")', desc: 'Restrict custom enum values cleanly at parse time' }
    ]
  },
  {
    title: 'Hooks, Tags & State Sharing (DI)',
    items: [
      { cmd: '--tags "@smoke and not @wip"', desc: 'Filter fast PR gates and exclude unfinished specs' },
      { cmd: '@Before(order = 1) / @After(order = 1)', desc: 'Low order runs FIRST in @Before, LAST in @After' },
      { cmd: 'PicoContainer / Spring / Playwright World DI', desc: 'Share scenario state safely — zero static globals!' },
      { cmd: 'scenario.attach(pngBytes, "image/png", "fail")', desc: 'Attach failure screenshots before closing browser' }
    ]
  },
  {
    title: 'Hybrid Architecture, Parallel & CI',
    items: [
      { cmd: 'Given (API Seed) -> When (Action) -> Then (Verify)', desc: 'Fast hybrid BDD keeps suites resilient and snappy' },
      { cmd: 'npx cucumber-js --parallel 4 --retry 1', desc: 'Run independent scenarios concurrently in CI' },
      { cmd: '--format rerun:@target/rerun.txt', desc: 'Re-execute only failed scenarios for fast triage' },
      { cmd: 'Allure + Cucumber HTML Living Docs (if: always())', desc: 'Publish browsable specs & screenshots on failure' }
    ]
  }
];

export const CheatSheetModal: React.FC<CheatSheetModalProps> = ({ isOpen, onClose }) => {
  const [copiedCmd, setCopiedCmd] = useState<string | null>(null);
  const copyTimerRef = useRef<number | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        sounds.playClick();
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  if (!isOpen) return null;

  const copy = async (cmd: string) => {
    try {
      await navigator.clipboard.writeText(cmd);
      sounds.playSuccess();
      setCopiedCmd(cmd);
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
      copyTimerRef.current = window.setTimeout(() => {
        setCopiedCmd(null);
        copyTimerRef.current = null;
      }, 1500);
    } catch {
      sounds.playError();
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm"
      onClick={() => {
        sounds.playClick();
        onClose();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="bdd-cheatsheet-title"
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-4xl max-h-[85vh] bg-[#0b1109] border border-slate-800 rounded-2xl shadow-2xl flex flex-col overflow-hidden"
      >
        <div className="px-6 py-4 border-b border-slate-800 flex items-center justify-between bg-slate-950/70 shrink-0">
          <div className="flex items-center gap-2.5">
            <FileCheck2 className="w-5 h-5 text-lime-400" />
            <div>
              <h2 id="bdd-cheatsheet-title" className="text-base font-bold text-white">
                Cucumber BDD &amp; Gherkin Cheat Sheet
              </h2>
              <p className="text-xs text-slate-400">Click any pattern to copy directly to clipboard</p>
            </div>
          </div>
          <button
            type="button"
            aria-label="Close cheat sheet"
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
              <h3 className="text-xs font-bold uppercase tracking-wider text-lime-400">
                {sec.title}
              </h3>
              <div className="space-y-2.5">
                {sec.items.map((item) => (
                  <button
                    key={item.cmd}
                    type="button"
                    onClick={() => copy(item.cmd)}
                    className="w-full text-left group p-2.5 rounded-lg bg-slate-950/80 border border-slate-800/80 hover:border-lime-500/40 transition"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <code className="text-xs font-mono text-emerald-300 break-all">
                        {item.cmd}
                      </code>
                      {copiedCmd === item.cmd ? (
                        <Check className="w-3.5 h-3.5 text-lime-400 shrink-0" />
                      ) : (
                        <Copy className="w-3.5 h-3.5 text-slate-600 group-hover:text-lime-400 shrink-0" />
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
