import React, { useState } from 'react';
import { X, Copy, Check, Sparkles } from 'lucide-react';
import { sounds } from '../utils/sound';

interface CheatSheetModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const sections = [
  {
    title: 'Tokens, KV Cache & Cost',
    items: [
      { cmd: 'tiktoken.get_encoding("o200k_base")', desc: 'Measure exact BPE token count before API calls' },
      { cmd: 'STATIC_PREFIX + dynamic_user_suffix', desc: 'Unlock 50–90% KV Prefix Caching discounts' },
      { cmd: 'temperature=0.0', desc: 'Deterministic JSON/SQL/classification sampling' },
      { cmd: 'reasoning_effort="low" | "medium" | "high"', desc: 'Allocate hidden test-time compute per task' }
    ]
  },
  {
    title: 'Structured Outputs & Tools',
    items: [
      { cmd: 'additionalProperties: false, strict: true', desc: 'Guarantee 100% schema adherence via Constrained Decoding' },
      { cmd: 'reasoning: str -> verdict: Literal[...]', desc: 'Put reasoning BEFORE classification in Pydantic/Zod' },
      { cmd: 'str | None', desc: 'Nullable fields prevent forced hallucinated strings' },
      { cmd: 'session.user_id (server-injected)', desc: 'Never let the LLM supply auth/tenant IDs in tool args' }
    ]
  },
  {
    title: 'Evals & Prompt Security',
    items: [
      { cmd: '<context>...</context>', desc: 'Fence untrusted retrieved docs & user text with XML' },
      { cmd: 'Layer 1: Code Asserts -> Layer 2: Binary Judge', desc: 'Fail fast on $0 deterministic checks before LLM judges' },
      { cmd: 'eval(A, B) + eval(B, A)', desc: 'Swap pairwise order to cancel Position Bias' },
      { cmd: 'HITL confirm on HIGH_RISK_TOOLS', desc: 'Require human click before send_email / refund / delete' }
    ]
  },
  {
    title: 'LoRA Fine-Tuning & vLLM Serving',
    items: [
      { cmd: 'RAG for Facts | Fine-Tune for Style/Distill', desc: 'Never fine-tune to memorize mutable docs' },
      { cmd: 'r=16, lora_alpha=32, all linear layers', desc: 'Balanced QLoRA adapter capacity' },
      { cmd: 'num_train_epochs=1..3 + watch eval_loss', desc: 'Stop before overfitting ruins generalization' },
      { cmd: 'vllm serve ./merged --quantization fp8', desc: 'PagedAttention + continuous batching in prod' }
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
      <div className="w-full max-w-4xl max-h-[85vh] bg-[#0d0a16] border border-slate-800 rounded-2xl shadow-2xl flex flex-col overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-800 flex items-center justify-between bg-slate-950/70">
          <div className="flex items-center gap-2.5">
            <Sparkles className="w-5 h-5 text-amber-400" />
            <div>
              <h2 className="text-base font-bold text-white">LLM Engineering Production Cheat Sheet</h2>
              <p className="text-xs text-slate-400">Click any pattern to copy directly to clipboard</p>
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
              <h3 className="text-xs font-bold uppercase tracking-wider text-amber-400">
                {sec.title}
              </h3>
              <div className="space-y-2.5">
                {sec.items.map((item) => (
                  <button
                    key={item.cmd}
                    onClick={() => copy(item.cmd)}
                    className="w-full text-left group p-2.5 rounded-lg bg-slate-950/80 border border-slate-800/80 hover:border-amber-500/40 transition"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <code className="text-xs font-mono text-fuchsia-300 break-all">
                        {item.cmd}
                      </code>
                      {copiedCmd === item.cmd ? (
                        <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                      ) : (
                        <Copy className="w-3.5 h-3.5 text-slate-600 group-hover:text-amber-400 shrink-0" />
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
