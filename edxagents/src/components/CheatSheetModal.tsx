import React, { useState, useEffect, useRef } from 'react';
import { X, Copy, Check, Bot } from 'lucide-react';
import { sounds } from '../utils/sound';

interface CheatSheetModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const sections = [
  {
    title: 'Core Agent Loops & Tooling',
    items: [
      { cmd: 'while step < max_steps and not done:', desc: 'Always bound ReAct loops with step + token budgets' },
      { cmd: 'return {"error": "Date must be YYYY-MM-DD", "retry": True}', desc: 'Return actionable error hints so agents self-correct' },
      { cmd: 'Workflow (DAG) -> Agent (Loop) -> Swarm', desc: 'Start simple; only add autonomy when branching is open-ended' },
      { cmd: 'hash(tool_name + args) seen >= 3 -> break', desc: 'Detect repeated identical tool calls to stop stuck loops' }
    ]
  },
  {
    title: 'Memory, MCP, A2A & Sandboxes',
    items: [
      { cmd: 'Working -> Episodic -> Semantic Memory', desc: 'Separate current window, past episodes, and stable facts' },
      { cmd: 'Offload blobs > 4KB -> artifact_id', desc: 'Prevent massive logs/JSON from bloating the prompt window' },
      { cmd: 'MCP: Host <-> Client <-> Server (JSON-RPC 2.0)', desc: 'Standardize Tools, Resources & Prompts across apps' },
      { cmd: 'A2A: /.well-known/agent.json (Agent Card)', desc: 'Cross-vendor agent discovery, tasks & streaming artifacts' },
      { cmd: 'docker run --network=none --read-only sandbox', desc: 'Isolate untrusted agent-generated code execution' }
    ]
  },
  {
    title: 'Multi-Agent & Swarm Topologies',
    items: [
      { cmd: 'Sub-Agent Call (RPC) vs Handoff (Transfer)', desc: 'Use sub-agents for scoped tasks; handoffs for ownership shifts' },
      { cmd: 'Fan-Out (parallel) -> Barrier -> Fan-In (merge)', desc: 'Cut latency on independent research/review subtasks' },
      { cmd: 'git worktree add ../agent-worker-1 -b feat/a', desc: 'Isolate parallel coding agents to eliminate file conflicts' },
      { cmd: 'Cap live workers & run in waves', desc: 'Prevent token storms, rate limits, and runaway fan-out' }
    ]
  },
  {
    title: 'Production Evals & Security',
    items: [
      { cmd: 'pass@k (capability) vs pass^k (consistency)', desc: 'Track whether an agent succeeds every time, not just once' },
      { cmd: 'OTel Span: trace -> turn -> llm_call -> tool_call', desc: 'Measure cost, latency & error rates at every agent step' },
      { cmd: 'Untrusted Data + Private Access + Exfil = Risk', desc: 'Break at least one leg of the Lethal Trifecta' },
      { cmd: 'HITL interrupt on delete / refund / deploy', desc: 'Persist graph state and require approval on side effects' }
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
        aria-labelledby="cheatsheet-modal-title"
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-4xl max-h-[85vh] bg-[#090f16] border border-slate-800 rounded-2xl shadow-2xl flex flex-col overflow-hidden"
      >
        <div className="px-6 py-4 border-b border-slate-800 flex items-center justify-between bg-slate-950/70 shrink-0">
          <div className="flex items-center gap-2.5">
            <Bot className="w-5 h-5 text-emerald-400" />
            <div>
              <h2 id="cheatsheet-modal-title" className="text-base font-bold text-white">
                Agents &amp; Swarms Production Cheat Sheet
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
              <h3 className="text-xs font-bold uppercase tracking-wider text-emerald-400">
                {sec.title}
              </h3>
              <div className="space-y-2.5">
                {sec.items.map((item) => (
                  <button
                    key={item.cmd}
                    type="button"
                    onClick={() => copy(item.cmd)}
                    className="w-full text-left group p-2.5 rounded-lg bg-slate-950/80 border border-slate-800/80 hover:border-emerald-500/40 transition"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <code className="text-xs font-mono text-cyan-300 break-all">
                        {item.cmd}
                      </code>
                      {copiedCmd === item.cmd ? (
                        <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                      ) : (
                        <Copy className="w-3.5 h-3.5 text-slate-600 group-hover:text-emerald-400 shrink-0" />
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
