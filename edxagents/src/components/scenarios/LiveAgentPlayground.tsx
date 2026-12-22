import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  Play,
  RotateCcw,
  ShieldAlert,
  ShieldCheck,
  Bot,
  Network,
  Orbit,
  Plug,
  Brain,
  CheckCircle2,
  AlertTriangle,
  Zap,
  GitBranch
} from 'lucide-react';
import { PlaygroundType } from '../../types';
import { sounds } from '../../utils/sound';

interface LiveAgentPlaygroundProps {
  mode: PlaygroundType;
}

const reactTrace = [
  {
    step: 1,
    thought: 'User asks why order #4821 failed payment and wants a retry estimate. First look up the order.',
    action: 'get_order(order_id="4821")',
    observation: '{"status": "payment_failed", "reason": "card_expired", "amount_usd": 149.00, "customer_tier": "pro"}'
  },
  {
    step: 2,
    thought: 'Card expired. Check if the customer has a backup payment method before retrying.',
    action: 'list_payment_methods(order_id="4821")',
    observation: '{"methods": [{"id": "pm_92", "type": "visa_4242", "exp": "08/2028", "default": false}]}'
  },
  {
    step: 3,
    thought: 'Backup card exists! Do NOT auto-charge without explicit HITL policy check — prepare summary and action.',
    action: 'draft_resolution(order_id="4821", backup_pm="pm_92")',
    observation: '{"status": "ready_for_confirmation", "eta_minutes": 2}'
  },
  {
    step: 4,
    thought: 'I have verified facts from 3 tool observations. Stop loop and return grounded final answer.',
    action: 'FINAL_ANSWER',
    observation: 'Order #4821 ($149.00) failed due to an expired card. Backup card Visa •••• 4242 is valid through 08/2028. Approve switch to retry immediately.'
  }
];

const topologies = [
  {
    id: 'single',
    name: 'Single Agent',
    latency: '3.2s',
    tokens: '4.1k',
    isolation: 'Low',
    reliability: 'High (simple tasks)',
    summary: 'One loop, one prompt, all tools attached. Best starting point until tool count or context bloats past ~15 tools.'
  },
  {
    id: 'supervisor',
    name: 'Supervisor (Hub-and-Spoke)',
    latency: '5.8s',
    tokens: '9.4k',
    isolation: 'High',
    reliability: 'High (routed)',
    summary: 'Central planner delegates scoped subtasks to specialists (SQL, Docs, Code) and merges their summaries back.'
  },
  {
    id: 'handoff',
    name: 'Peer Handoffs',
    latency: '4.1s',
    tokens: '5.7k',
    isolation: 'Medium',
    reliability: 'High (support/triage)',
    summary: 'Triage agent transfers full conversation ownership to Billing or Engineering specialist without double-wrapping.'
  },
  {
    id: 'fanout',
    name: 'Parallel Fan-Out / Fan-In',
    latency: '2.9s',
    tokens: '11.2k',
    isolation: 'Very High',
    reliability: 'Best for breadth',
    summary: 'Spawns 4 independent workers simultaneously (security, perf, tests, docs) then runs a barrier + synthesizer merge.'
  }
];

const initialSwarmWorkers = [
  { id: 'backend-1', role: 'API Author', file: 'src/routes/orders.ts', status: 'queued' },
  { id: 'frontend-1', role: 'UI Author', file: 'src/components/OrderCard.tsx', status: 'queued' },
  { id: 'tests-1', role: 'Test Author', file: 'tests/orders.test.ts', status: 'queued' },
  { id: 'verifier-1', role: 'Verifier Gate', file: 'CI suite & diff review', status: 'waiting' }
];

export const LiveAgentPlayground: React.FC<LiveAgentPlaygroundProps> = ({ mode }) => {
  // Mode 1: ReAct
  const [reactStep, setReactStep] = useState(0);
  const [maxSteps, setMaxSteps] = useState(4);

  // Mode 2: Memory
  const [compacted, setCompacted] = useState(false);
  const [offloadBlobs, setOffloadBlobs] = useState(false);
  const [useEpisodic, setUseEpisodic] = useState(true);

  // Mode 3: MCP
  const [mcpTool, setMcpTool] = useState<'read_file' | 'query_db' | 'delete_branch'>('read_file');
  const [hitlGate, setHitlGate] = useState(true);
  const [sandboxIsolated, setSandboxIsolated] = useState(true);

  // Mode 4: Orchestration
  const [topologyId, setTopologyId] = useState<string>('supervisor');

  // Mode 5: Swarm
  const [swarmWorktrees, setSwarmWorktrees] = useState(true);
  const [swarmTick, setSwarmTick] = useState(0);
  const [swarmRunning, setSwarmRunning] = useState(false);

  // Mode 6: Evals & Security
  const [passRate, setPassRate] = useState(0.8);
  const [trialsK, setTrialsK] = useState(5);
  const [blockExfil, setBlockExfil] = useState(true);
  const [xmlFence, setXmlFence] = useState(true);
  const [leastPriv, setLeastPriv] = useState(false);

  useEffect(() => {
    if (!swarmRunning) return;
    if (swarmTick >= 4) {
      setSwarmRunning(false);
      sounds.playSuccess();
      return;
    }
    const timer = setTimeout(() => setSwarmTick((t) => t + 1), 850);
    return () => clearTimeout(timer);
  }, [swarmRunning, swarmTick]);

  const rawWorkingTokens = 18400;
  const effectiveTokens =
    rawWorkingTokens - (compacted ? 9600 : 0) - (offloadBlobs ? 5200 : 0) + (useEpisodic ? 850 : 0);
  const tokenPct = Math.max(8, Math.min(100, Math.round((effectiveTokens / 24000) * 100)));

  const passAtK = 1 - Math.pow(1 - passRate, trialsK);
  const passCaretK = Math.pow(passRate, trialsK);
  const trifectaBlocked = blockExfil || leastPriv;

  const selectedTopology = topologies.find((t) => t.id === topologyId) || topologies[0];

  const getWorkerState = (idx: number) => {
    if (swarmTick === 0) return idx === 3 ? 'waiting' : 'queued';
    if (swarmTick === 1) return idx < 3 ? 'working' : 'waiting';
    if (swarmTick === 2) {
      if (idx === 1 && !swarmWorktrees) return 'conflict';
      return idx < 3 ? 'done' : 'waiting';
    }
    if (swarmTick === 3) {
      if (!swarmWorktrees && idx === 3) return 'blocked';
      return idx === 3 ? 'working' : idx === 1 && !swarmWorktrees ? 'conflict' : 'done';
    }
    if (!swarmWorktrees) return idx === 3 ? 'blocked' : idx === 1 ? 'conflict' : 'done';
    return 'done';
  };

  return (
    <div className="rounded-2xl border border-slate-800 bg-[#05090f] p-5 sm:p-6 space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800/80 pb-3">
        <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-emerald-400">
          {mode === 'react' && <Bot className="w-4 h-4" />}
          {mode === 'memory' && <Brain className="w-4 h-4" />}
          {mode === 'mcp' && <Plug className="w-4 h-4" />}
          {mode === 'orchestration' && <Network className="w-4 h-4" />}
          {mode === 'swarm' && <Orbit className="w-4 h-4" />}
          {mode === 'evals' && <ShieldCheck className="w-4 h-4" />}
          <span>
            Interactive Lab ·{' '}
            {mode === 'react'
              ? 'ReAct Loop Stepper'
              : mode === 'memory'
              ? 'Memory & Compaction Simulator'
              : mode === 'mcp'
              ? 'MCP JSON-RPC & Sandbox Gate'
              : mode === 'orchestration'
              ? 'Multi-Agent Topology Comparator'
              : mode === 'swarm'
              ? 'Swarm Wave & Worktree Board'
              : 'Trajectory Reliability & Trifecta Guard'}
          </span>
        </div>
        <span className="text-[11px] font-mono text-slate-500">live://edxagents-sandbox</span>
      </div>

      {/* MODE 1: REACT */}
      {mode === 'react' && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3 bg-slate-900/60 border border-slate-800 rounded-xl p-3.5">
            <div className="flex items-center gap-3 text-xs">
              <span className="text-slate-400">Max Steps Budget:</span>
              <input
                type="range"
                min={2}
                max={6}
                value={maxSteps}
                onChange={(e) => setMaxSteps(Number(e.target.value))}
                className="accent-emerald-500"
              />
              <span className="font-mono text-emerald-400 font-bold">{maxSteps}</span>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => {
                  sounds.playClick();
                  setReactStep((s) => Math.min(maxSteps, s + 1));
                }}
                disabled={reactStep >= maxSteps || reactStep >= reactTrace.length}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-500 text-slate-950 font-semibold text-xs hover:bg-emerald-400 disabled:opacity-40 transition"
              >
                <Play className="w-3 h-3" /> Step Loop
              </button>
              <button
                onClick={() => {
                  sounds.playClick();
                  setReactStep(0);
                }}
                className="p-1.5 rounded-lg bg-slate-800 text-slate-300 hover:text-white transition"
              >
                <RotateCcw className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          <div className="space-y-2.5">
            {reactTrace.slice(0, reactStep).map((item) => {
              const hitBudget = item.step === maxSteps && item.action !== 'FINAL_ANSWER';
              return (
                <motion.div
                  key={item.step}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`rounded-xl border p-3.5 space-y-1.5 text-xs ${
                    hitBudget
                      ? 'border-amber-500/50 bg-amber-500/10'
                      : item.action === 'FINAL_ANSWER'
                      ? 'border-emerald-500/50 bg-emerald-500/10'
                      : 'border-slate-800 bg-slate-900/50'
                  }`}
                >
                  <div className="flex items-center justify-between font-mono text-[10px]">
                    <span className="text-cyan-400">ITERATION 0{item.step}</span>
                    <span className="text-slate-400">
                      {item.action === 'FINAL_ANSWER' ? 'STOP CONDITION MET' : 'TOOL CALL'}
                    </span>
                  </div>
                  <p className="text-slate-300">
                    <span className="text-amber-300 font-semibold">Thought: </span>
                    {item.thought}
                  </p>
                  <p className="font-mono text-emerald-300">
                    <span className="text-slate-400">Action: </span>
                    {item.action}
                  </p>
                  <p className="font-mono text-[11px] text-slate-400 bg-slate-950/70 rounded-lg p-2 break-all">
                    Observation: {item.observation}
                  </p>
                  {hitBudget && (
                    <div className="text-amber-300 font-semibold flex items-center gap-1.5 pt-1">
                      <AlertTriangle className="w-3.5 h-3.5" /> Budget reached (max_steps={maxSteps}) — agent stopped cleanly before finishing!
                    </div>
                  )}
                </motion.div>
              );
            })}
            {reactStep === 0 && (
              <div className="text-center py-8 text-xs text-slate-500 border border-dashed border-slate-800 rounded-xl">
                Click <span className="text-emerald-400 font-semibold">Step Loop</span> to watch the agent execute Thought → Action → Observation.
              </div>
            )}
          </div>
        </div>
      )}

      {/* MODE 2: MEMORY */}
      {mode === 'memory' && (
        <div className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {[
              {
                label: 'Context Compaction',
                desc: 'Summarize turns 1–14 into crisp facts',
                active: compacted,
                toggle: () => setCompacted((v) => !v)
              },
              {
                label: 'Offload Large Blobs',
                desc: 'Replace 15KB logs with artifact_id',
                active: offloadBlobs,
                toggle: () => setOffloadBlobs((v) => !v)
              },
              {
                label: 'Episodic Memory',
                desc: 'Inject top-3 relevant past tasks',
                active: useEpisodic,
                toggle: () => setUseEpisodic((v) => !v)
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
                    ? 'border-emerald-500/50 bg-emerald-500/10'
                    : 'border-slate-800 bg-slate-900/50 hover:border-slate-700'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-white">{item.label}</span>
                  <span className={`text-[10px] font-mono ${item.active ? 'text-emerald-400' : 'text-slate-500'}`}>
                    {item.active ? 'ON' : 'OFF'}
                  </span>
                </div>
                <p className="text-[11px] text-slate-400 mt-1">{item.desc}</p>
              </button>
            ))}
          </div>

          <div className="rounded-xl border border-slate-800 bg-slate-900/50 p-4 space-y-2">
            <div className="flex items-center justify-between text-xs">
              <span className="text-slate-300 font-semibold">Active Prompt Context Usage</span>
              <span className="font-mono text-emerald-400 font-bold">
                {effectiveTokens.toLocaleString()} / 24,000 tokens ({tokenPct}%)
              </span>
            </div>
            <div className="h-3 rounded-full bg-slate-800 overflow-hidden">
              <motion.div
                animate={{ width: `${tokenPct}%` }}
                className={`h-full transition-colors ${
                  tokenPct > 70 ? 'bg-rose-500' : tokenPct > 45 ? 'bg-amber-500' : 'bg-emerald-500'
                }`}
              />
            </div>
            <p className="text-[11px] text-slate-400">
              {tokenPct > 65
                ? 'High context bloat! Turn on Compaction and Blob Offloading to reduce drift and latency.'
                : 'Lean, high-signal working memory! Key decisions preserved while saving tokens every turn.'}
            </p>
          </div>
        </div>
      )}

      {/* MODE 3: MCP */}
      {mode === 'mcp' && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center gap-2">
            {(['read_file', 'query_db', 'delete_branch'] as const).map((t) => (
              <button
                key={t}
                onClick={() => {
                  sounds.playClick();
                  setMcpTool(t);
                }}
                className={`px-3 py-1.5 rounded-lg text-xs font-mono border transition ${
                  mcpTool === t
                    ? 'border-cyan-500/60 bg-cyan-500/15 text-cyan-200'
                    : 'border-slate-800 bg-slate-900 text-slate-400 hover:text-white'
                }`}
              >
                {t}
              </button>
            ))}
            <button
              onClick={() => {
                sounds.playSwitch();
                setHitlGate((v) => !v);
              }}
              className={`ml-auto px-3 py-1.5 rounded-lg text-xs font-semibold border transition ${
                hitlGate
                  ? 'border-emerald-500/50 bg-emerald-500/15 text-emerald-300'
                  : 'border-rose-500/50 bg-rose-500/15 text-rose-300'
              }`}
            >
              HITL Gate: {hitlGate ? 'ON' : 'OFF'}
            </button>
            <button
              onClick={() => {
                sounds.playSwitch();
                setSandboxIsolated((v) => !v);
              }}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition ${
                sandboxIsolated
                  ? 'border-emerald-500/50 bg-emerald-500/15 text-emerald-300'
                  : 'border-amber-500/50 bg-amber-500/15 text-amber-300'
              }`}
            >
              Sandbox: {sandboxIsolated ? 'Isolated' : 'Host'}
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div className="rounded-xl border border-slate-800 bg-[#030508] p-3.5">
              <div className="text-[10px] font-mono text-cyan-400 mb-2">JSON-RPC 2.0 REQUEST (Client → MCP Server)</div>
              <pre className="text-[11px] font-mono text-slate-300 overflow-x-auto">{JSON.stringify(
                {
                  jsonrpc: '2.0',
                  id: 7,
                  method: 'tools/call',
                  params: {
                    name: mcpTool,
                    arguments:
                      mcpTool === 'read_file'
                        ? { path: 'src/config.ts' }
                        : mcpTool === 'query_db'
                        ? { sql: 'SELECT count(*) FROM orders;' }
                        : { branch: 'release/v2.1' }
                  }
                },
                null,
                2
              )}</pre>
            </div>
            <div className="rounded-xl border border-slate-800 bg-[#030508] p-3.5">
              <div className="text-[10px] font-mono text-emerald-400 mb-2">POLICY &amp; RESPONSE</div>
              {mcpTool === 'delete_branch' && hitlGate ? (
                <div className="text-xs text-amber-300 bg-amber-500/10 border border-amber-500/30 rounded-lg p-3 space-y-1">
                  <div className="font-bold">⏸ PAUSED FOR HUMAN APPROVAL</div>
                  <p className="text-slate-300">Destructive tool intercepted before reaching MCP server. State persisted safely.</p>
                </div>
              ) : (
                <pre className="text-[11px] font-mono text-emerald-300 overflow-x-auto">{JSON.stringify(
                  {
                    jsonrpc: '2.0',
                    id: 7,
                    result: {
                      sandbox: sandboxIsolated ? 'read-only-microvm' : 'WARNING-host-shell',
                      isError: false,
                      content: [{ type: 'text', text: `Executed ${mcpTool} safely with scoped token.` }]
                    }
                  },
                  null,
                  2
                )}</pre>
              )}
            </div>
          </div>
        </div>
      )}

      {/* MODE 4: ORCHESTRATION */}
      {mode === 'orchestration' && (
        <div className="space-y-4">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {topologies.map((t) => (
              <button
                key={t.id}
                onClick={() => {
                  sounds.playSwitch();
                  setTopologyId(t.id);
                }}
                className={`p-3 rounded-xl border text-left transition ${
                  topologyId === t.id
                    ? 'border-indigo-500/60 bg-indigo-500/15 text-white'
                    : 'border-slate-800 bg-slate-900/50 text-slate-400 hover:text-white'
                }`}
              >
                <div className="text-xs font-bold leading-tight">{t.name}</div>
              </button>
            ))}
          </div>

          <div className="rounded-xl border border-indigo-500/30 bg-indigo-500/5 p-4 space-y-4">
            <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">{selectedTopology.summary}</p>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
              {[
                { label: 'Est. Latency', value: selectedTopology.latency, color: 'text-cyan-300' },
                { label: 'Total Tokens', value: selectedTopology.tokens, color: 'text-amber-300' },
                { label: 'Context Isolation', value: selectedTopology.isolation, color: 'text-emerald-300' },
                { label: 'Best Fit', value: selectedTopology.reliability, color: 'text-indigo-300' }
              ].map((m) => (
                <div key={m.label} className="rounded-lg bg-slate-950/70 border border-slate-800 p-2.5">
                  <div className="text-[10px] font-mono text-slate-500">{m.label}</div>
                  <div className={`text-xs font-bold mt-0.5 ${m.color}`}>{m.value}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* MODE 5: SWARM */}
      {mode === 'swarm' && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3 bg-slate-900/60 border border-slate-800 rounded-xl p-3.5">
            <button
              onClick={() => {
                sounds.playSwitch();
                setSwarmWorktrees((v) => !v);
                setSwarmTick(0);
                setSwarmRunning(false);
              }}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border transition ${
                swarmWorktrees
                  ? 'border-emerald-500/50 bg-emerald-500/15 text-emerald-300'
                  : 'border-rose-500/50 bg-rose-500/15 text-rose-300'
              }`}
            >
              <GitBranch className="w-3.5 h-3.5" />
              Git Worktree Isolation: {swarmWorktrees ? 'ON' : 'OFF'}
            </button>
            <div className="flex items-center gap-2">
              <button
                onClick={() => {
                  sounds.playClick();
                  setSwarmTick(0);
                  setSwarmRunning(true);
                }}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-fuchsia-500 text-slate-950 font-bold text-xs hover:bg-fuchsia-400 transition"
              >
                <Zap className="w-3.5 h-3.5" /> Launch Swarm Wave
              </button>
              <button
                onClick={() => {
                  setSwarmTick(0);
                  setSwarmRunning(false);
                }}
                className="p-1.5 rounded-lg bg-slate-800 text-slate-300 hover:text-white"
              >
                <RotateCcw className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {initialSwarmWorkers.map((w, idx) => {
              const st = getWorkerState(idx);
              const badge =
                st === 'done'
                  ? 'bg-emerald-500/15 text-emerald-300 border-emerald-500/40'
                  : st === 'working'
                  ? 'bg-cyan-500/15 text-cyan-300 border-cyan-500/40'
                  : st === 'conflict' || st === 'blocked'
                  ? 'bg-rose-500/15 text-rose-300 border-rose-500/40'
                  : 'bg-slate-800 text-slate-400 border-slate-700';

              return (
                <div key={w.id} className="rounded-xl border border-slate-800 bg-slate-900/50 p-3.5 space-y-1.5">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-mono font-bold text-white">@{w.id}</span>
                    <span className={`px-2 py-0.5 rounded-full text-[10px] font-mono border uppercase ${badge}`}>
                      {st}
                    </span>
                  </div>
                  <div className="text-xs text-slate-300">{w.role}</div>
                  <div className="text-[11px] font-mono text-slate-500">slice: {w.file}</div>
                  {st === 'conflict' && (
                    <div className="text-[11px] text-rose-400 font-medium">
                      Merge collision! Worker overwrote shared index without worktree isolation.
                    </div>
                  )}
                  {st === 'blocked' && (
                    <div className="text-[11px] text-rose-400 font-medium">
                      Verifier blocked merge until @frontend-1 resolves conflict.
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* MODE 6: EVALS & SECURITY */}
      {mode === 'evals' && (
        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="rounded-xl border border-slate-800 bg-slate-900/50 p-4 space-y-3">
              <div className="text-xs font-bold text-white">pass@k vs pass^k Calculator</div>
              <div className="space-y-2 text-xs">
                <div className="flex justify-between">
                  <span className="text-slate-400">Single-trial success rate (p)</span>
                  <span className="font-mono text-emerald-400">{Math.round(passRate * 100)}%</span>
                </div>
                <input
                  type="range"
                  min={0.5}
                  max={0.99}
                  step={0.01}
                  value={passRate}
                  onChange={(e) => setPassRate(Number(e.target.value))}
                  className="w-full accent-emerald-500"
                />
                <div className="flex justify-between">
                  <span className="text-slate-400">Trials (k)</span>
                  <span className="font-mono text-cyan-400">{trialsK}</span>
                </div>
                <input
                  type="range"
                  min={1}
                  max={10}
                  value={trialsK}
                  onChange={(e) => setTrialsK(Number(e.target.value))}
                  className="w-full accent-cyan-500"
                />
              </div>
              <div className="grid grid-cols-2 gap-2 pt-1 text-center">
                <div className="rounded-lg bg-slate-950 border border-slate-800 p-2.5">
                  <div className="text-[10px] font-mono text-slate-500">pass@{trialsK} (≥1 wins)</div>
                  <div className="text-sm font-bold text-emerald-400">{(passAtK * 100).toFixed(1)}%</div>
                </div>
                <div className="rounded-lg bg-slate-950 border border-slate-800 p-2.5">
                  <div className="text-[10px] font-mono text-slate-500">pass^{trialsK} (ALL win)</div>
                  <div className="text-sm font-bold text-rose-400">{(passCaretK * 100).toFixed(1)}%</div>
                </div>
              </div>
            </div>

            <div className="rounded-xl border border-slate-800 bg-slate-900/50 p-4 space-y-3">
              <div className="text-xs font-bold text-white flex items-center gap-1.5">
                {trifectaBlocked ? (
                  <ShieldCheck className="w-4 h-4 text-emerald-400" />
                ) : (
                  <ShieldAlert className="w-4 h-4 text-rose-400" />
                )}
                Lethal Trifecta Defense
              </div>
              {[
                { label: 'Block External Exfiltration', active: blockExfil, toggle: () => setBlockExfil((v) => !v) },
                { label: 'XML Fence Untrusted Data', active: xmlFence, toggle: () => setXmlFence((v) => !v) },
                { label: 'Drop Private Data Scope', active: leastPriv, toggle: () => setLeastPriv((v) => !v) }
              ].map((d) => (
                <button
                  key={d.label}
                  onClick={() => {
                    sounds.playSwitch();
                    d.toggle();
                  }}
                  className={`w-full px-3 py-2 rounded-lg border text-xs flex items-center justify-between transition ${
                    d.active
                      ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-200'
                      : 'border-slate-800 bg-slate-950 text-slate-400'
                  }`}
                >
                  <span>{d.label}</span>
                  <span className="font-mono text-[10px]">{d.active ? 'ON' : 'OFF'}</span>
                </button>
              ))}
              <div
                className={`text-[11px] rounded-lg p-2.5 border ${
                  trifectaBlocked
                    ? 'border-emerald-500/30 bg-emerald-500/10 text-emerald-300'
                    : 'border-rose-500/40 bg-rose-500/10 text-rose-300'
                }`}
              >
                {trifectaBlocked ? (
                  <span className="flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 shrink-0" /> Indirect prompt injection cannot exfiltrate secrets.
                  </span>
                ) : (
                  <span className="flex items-center gap-1.5">
                    <AlertTriangle className="w-3.5 h-3.5 shrink-0" /> EXPOSED: Untrusted input + private access + exfil active!
                  </span>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
