import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Cpu, 
  Zap, 
  Activity, 
  RotateCcw, 
  CheckCircle2, 
  AlertTriangle,
  Play,
  Layers,
  Sparkles,
  ArrowRight,
  Terminal,
  Shield,
  Clock,
  Code2
} from 'lucide-react';
import { sounds } from '../utils/sound';
import confetti from 'canvas-confetti';

interface TopicArchitectureObjectProps {
  topicId: string;
}

export const TopicArchitectureObject: React.FC<TopicArchitectureObjectProps> = ({ topicId }) => {
  if (topicId.includes('zod') || topicId.includes('schema') || topicId.includes('validation')) {
    return <RuntimeSchemaBridgeLab />;
  }
  if (topicId.includes('union') || topicId.includes('guard') || topicId.includes('narrowing') || topicId.includes('predicate')) {
    return <TypeNarrowingLab />;
  }
  if (topicId.includes('generic') || topicId.includes('keyof') || topicId.includes('constraint')) {
    return <GenericConstraintLab />;
  }
  if (topicId.includes('conditional') || topicId.includes('infer') || topicId.includes('template') || topicId.includes('mapped')) {
    return <ConditionalInferLab />;
  }
  if (topicId.includes('compiler') || topicId.includes('tsc') || topicId.includes('diagnostics') || topicId.includes('tsconfig')) {
    return <TscCompilerArchitecturePipeline />;
  }

  return <UniversalTsTelemetryPipeline topicId={topicId} />;
};

// ==========================================
// 0. RUNTIME SCHEMA VALIDATION BRIDGE (ZOD)
// ==========================================
function RuntimeSchemaBridgeLab() {
  const [mode, setMode] = useState<'blindCast' | 'zodParse'>('zodParse');

  return (
    <div className="p-6 rounded-3xl bg-slate-900/90 border border-blue-500/30 shadow-2xl space-y-5">
      <div className="flex items-center justify-between flex-wrap gap-2">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-xl bg-blue-500/20 border border-blue-400/40 flex items-center justify-center text-blue-300">
            <Shield className="w-4 h-4 animate-pulse" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-white">Runtime Validation Bridge Inspector</h3>
            <p className="text-[11px] text-blue-200/80">Zod Schema vs. Erased Blind Casting (as User)</p>
          </div>
        </div>

        <div className="flex items-center gap-1.5 bg-slate-950 p-1 rounded-xl border border-slate-800">
          <button
            onClick={() => {
              sounds.playClick();
              setMode('blindCast');
            }}
            className={`px-3 py-1 rounded-lg text-xs font-mono font-bold transition-all cursor-pointer ${
              mode === 'blindCast'
                ? 'bg-rose-600 text-white shadow-md shadow-rose-500/20'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            Blind Casting (as User)
          </button>
          <button
            onClick={() => {
              sounds.playClick();
              setMode('zodParse');
            }}
            className={`px-3 py-1 rounded-lg text-xs font-mono font-bold transition-all cursor-pointer ${
              mode === 'zodParse'
                ? 'bg-blue-600 text-white shadow-md shadow-blue-500/20'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            Zod Schema Bridge
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {/* Incoming Payload */}
        <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-2">
          <span className="text-[10px] font-mono uppercase text-slate-400 font-bold block">
            Incoming Network Payload (Backend Drift)
          </span>
          <pre className="text-xs font-mono text-amber-300 bg-slate-900 p-2.5 rounded-xl border border-slate-800 overflow-x-auto">
{`// API returned renamed property:
{
  "id": "usr_99",
  "profilePicture": null // Expected avatarUrl!
}`}
          </pre>
        </div>

        {/* Evaluation Outcome */}
        <div className={`p-4 rounded-2xl border space-y-2 ${
          mode === 'blindCast'
            ? 'bg-rose-950/30 border-rose-500/40 text-rose-200'
            : 'bg-emerald-950/30 border-emerald-500/40 text-emerald-200'
        }`}>
          <span className="text-[10px] font-mono uppercase font-bold block">
            {mode === 'blindCast' ? '💥 RUNTIME EXECUTION OUTCOME' : '🛡️ RUNTIME BOUNDARY VERIFICATION'}
          </span>
          <div className="text-xs font-mono font-bold">
            {mode === 'blindCast'
              ? 'TypeError: Cannot read properties of undefined (reading \'trim\')'
              : '✓ ZodError: avatarUrl: Required. Intercepted before state corruption!'}
          </div>
          <p className="text-[11px] leading-relaxed opacity-90">
            {mode === 'blindCast'
              ? 'Because "as UserProfile" was completely erased at build-time, JavaScript executed with missing fields and crashed in production.'
              : 'Zod parsed the payload at runtime, prevented undefined access, and kept types 100% in sync with z.infer.'}
          </p>
        </div>
      </div>
    </div>
  );
}

// ==========================================
// 1. TYPE NARROWING & CONTROL FLOW LAB
// ==========================================
function TypeNarrowingLab() {
  const [selectedTag, setSelectedTag] = useState<'success' | 'error' | 'loading'>('success');

  const states = {
    loading: {
      type: '{ status: "loading" }',
      availableKeys: ['status'],
      dataAccess: '❌ Property "data" does not exist on type \'{ status: "loading" }\'',
      isValid: false
    },
    success: {
      type: '{ status: "success"; data: User[]; timestamp: number }',
      availableKeys: ['status', 'data', 'timestamp'],
      dataAccess: '✅ response.data.map(u => u.name) (Safe to invoke!)',
      isValid: true
    },
    error: {
      type: '{ status: "error"; error: Error; code: number }',
      availableKeys: ['status', 'error', 'code'],
      dataAccess: '✅ console.error(response.error.message)',
      isValid: true
    }
  };

  const current = states[selectedTag];

  return (
    <div className="p-6 rounded-3xl bg-slate-900/90 border border-blue-500/30 shadow-2xl space-y-5">
      <div className="flex items-center justify-between flex-wrap gap-2">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-xl bg-blue-500/20 border border-blue-400/40 flex items-center justify-center text-blue-300">
            <Shield className="w-4 h-4 animate-pulse" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-white">Control Flow Type Narrowing Inspector</h3>
            <p className="text-[11px] text-blue-200/80">Interactive Discriminated Union &amp; Exhaustiveness Visualizer</p>
          </div>
        </div>

        <div className="flex items-center gap-1.5 bg-slate-950 p-1 rounded-xl border border-slate-800">
          {(['loading', 'success', 'error'] as const).map(tag => (
            <button
              key={tag}
              onClick={() => {
                sounds.playClick();
                setSelectedTag(tag);
              }}
              className={`px-3 py-1 rounded-lg text-xs font-mono font-bold transition-all cursor-pointer ${
                selectedTag === tag
                  ? 'bg-blue-600 text-white shadow-md shadow-blue-500/20'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              status: '{tag}'
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {/* Union Type Resolution */}
        <div className="p-4 rounded-2xl bg-slate-950 border border-blue-500/20 space-y-2">
          <span className="text-[10px] font-mono uppercase text-blue-400 font-bold block">
            Narrowed Type in Branch
          </span>
          <pre className="text-xs font-mono text-emerald-400 bg-slate-900 p-2.5 rounded-xl border border-slate-800 overflow-x-auto">
            {current.type}
          </pre>
          <div className="text-[11px] text-slate-300 font-mono">
            Accessible Keys: {current.availableKeys.map(k => (
              <span key={k} className="inline-block px-1.5 py-0.5 mx-0.5 rounded bg-blue-950/60 border border-blue-800 text-blue-300">
                .{k}
              </span>
            ))}
          </div>
        </div>

        {/* Compiler Check Result */}
        <div className="p-4 rounded-2xl bg-slate-950 border border-blue-500/20 space-y-2">
          <span className="text-[10px] font-mono uppercase text-indigo-400 font-bold block">
            Property Access Safety
          </span>
          <div className={`p-2.5 rounded-xl text-xs font-mono border ${current.isValid ? 'bg-emerald-950/30 border-emerald-500/40 text-emerald-300' : 'bg-rose-950/30 border-rose-500/40 text-rose-300'}`}>
            {current.dataAccess}
          </div>
          <p className="text-[11px] text-slate-400">
            TypeScript eliminates invalid property access at compile time before any JS code runs in the browser.
          </p>
        </div>
      </div>
    </div>
  );
}

// ==========================================
// 2. GENERIC CONSTRAINTS & KEYOF LAB
// ==========================================
function GenericConstraintLab() {
  const [selectedKey, setSelectedKey] = useState<'id' | 'name' | 'role'>('name');

  const userModel = {
    id: 1042,
    name: 'Sarah Connor',
    role: 'Cybersecurity Architect'
  };

  const keyTypes = {
    id: 'number',
    name: 'string',
    role: '"Cybersecurity Architect"'
  };

  return (
    <div className="p-6 rounded-3xl bg-slate-900/90 border border-indigo-500/30 shadow-2xl space-y-5">
      <div className="flex items-center justify-between flex-wrap gap-2">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-xl bg-indigo-500/20 border border-indigo-400/40 flex items-center justify-center text-indigo-300">
            <Code2 className="w-4 h-4" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-white">Generic Constraint Resolver</h3>
            <p className="text-[11px] text-indigo-200/80">function getProp&lt;T, K extends keyof T&gt;(obj: T, key: K): T[K]</p>
          </div>
        </div>

        <div className="flex items-center gap-1.5 bg-slate-950 p-1 rounded-xl border border-slate-800">
          {(['id', 'name', 'role'] as const).map(k => (
            <button
              key={k}
              onClick={() => {
                sounds.playClick();
                setSelectedKey(k);
              }}
              className={`px-3 py-1 rounded-lg text-xs font-mono font-bold transition-all cursor-pointer ${
                selectedKey === k
                  ? 'bg-indigo-600 text-white shadow-md shadow-indigo-500/20'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              key: '{k}'
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <div className="p-3.5 rounded-2xl bg-slate-950 border border-slate-800">
          <span className="text-[10px] font-mono text-slate-400 uppercase block mb-1">Target Object T</span>
          <pre className="text-xs font-mono text-blue-300">{`{\n  id: number,\n  name: string,\n  role: string\n}`}</pre>
        </div>

        <div className="p-3.5 rounded-2xl bg-slate-950 border border-indigo-500/40">
          <span className="text-[10px] font-mono text-indigo-400 uppercase block mb-1">Inferred Key K</span>
          <div className="text-xs font-mono text-white bg-slate-900 p-2 rounded-xl border border-slate-800">
            '{selectedKey}'
          </div>
          <span className="text-[10px] text-emerald-400 block mt-2">✓ Matches 'keyof User'</span>
        </div>

        <div className="p-3.5 rounded-2xl bg-slate-950 border border-slate-800">
          <span className="text-[10px] font-mono text-slate-400 uppercase block mb-1">Return Type T[K]</span>
          <div className="text-xs font-mono font-bold text-amber-300 bg-slate-900 p-2 rounded-xl border border-slate-800">
            {keyTypes[selectedKey]}
          </div>
          <span className="text-[10px] text-slate-400 block mt-2">Value: {String(userModel[selectedKey])}</span>
        </div>
      </div>
    </div>
  );
}

// ==========================================
// 3. CONDITIONAL TYPES & INFER LAB
// ==========================================
function ConditionalInferLab() {
  const [selectedType, setSelectedType] = useState<'promise' | 'array' | 'primitive'>('promise');

  const mapping = {
    promise: {
      input: 'Promise<User>',
      evalExpr: 'T extends Promise<infer U> ? U : T',
      extracted: 'User',
      desc: 'Extracted unwrapped type inside Promise via infer U'
    },
    array: {
      input: 'string[]',
      evalExpr: 'T extends (infer U)[] ? U : T',
      extracted: 'string',
      desc: 'Extracted array element type via infer U'
    },
    primitive: {
      input: 'number',
      evalExpr: 'T extends Promise<infer U> ? U : T',
      extracted: 'number',
      desc: 'Condition is false; returns fallback branch (T as-is)'
    }
  };

  const curr = mapping[selectedType];

  return (
    <div className="p-6 rounded-3xl bg-slate-900/90 border border-sky-500/30 shadow-2xl space-y-5">
      <div className="flex items-center justify-between flex-wrap gap-2">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-xl bg-sky-500/20 border border-sky-400/40 flex items-center justify-center text-sky-300">
            <Zap className="w-4 h-4" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-white">Conditional Type &amp; Pattern Matching Engine</h3>
            <p className="text-[11px] text-sky-200/80">T extends U ? TrueBranch : FalseBranch with 'infer'</p>
          </div>
        </div>

        <div className="flex items-center gap-1.5 bg-slate-950 p-1 rounded-xl border border-slate-800">
          {(['promise', 'array', 'primitive'] as const).map(t => (
            <button
              key={t}
              onClick={() => {
                sounds.playClick();
                setSelectedType(t);
              }}
              className={`px-3 py-1 rounded-lg text-xs font-mono font-bold transition-all cursor-pointer ${
                selectedType === t
                  ? 'bg-sky-600 text-white shadow-md shadow-sky-500/20'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      <div className="p-4 rounded-2xl bg-slate-950 border border-sky-500/20 grid grid-cols-1 sm:grid-cols-3 gap-3 font-mono text-xs">
        <div>
          <span className="text-[10px] text-slate-400 uppercase block mb-1">Input Type T</span>
          <div className="p-2.5 rounded-xl bg-slate-900 border border-slate-800 text-sky-300 font-bold">
            {curr.input}
          </div>
        </div>

        <div>
          <span className="text-[10px] text-slate-400 uppercase block mb-1">Evaluation Logic</span>
          <div className="p-2.5 rounded-xl bg-slate-900 border border-slate-800 text-slate-300">
            {curr.evalExpr}
          </div>
        </div>

        <div>
          <span className="text-[10px] text-emerald-400 uppercase block mb-1">Resulting Evaluated Type</span>
          <div className="p-2.5 rounded-xl bg-slate-900 border border-emerald-500/40 text-emerald-400 font-bold">
            {curr.extracted}
          </div>
        </div>
      </div>

      <p className="text-[11px] text-slate-400 font-mono">
        💡 {curr.desc}
      </p>
    </div>
  );
}

// ==========================================
// 4. TSC COMPILER ARCHITECTURE PIPELINE
// ==========================================
function TscCompilerArchitecturePipeline() {
  const [step, setStep] = useState<number>(0);
  const steps = [
    { title: '1. Scanner (Lexer)', desc: 'Converts raw TypeScript source characters into a stream of syntax tokens.', icon: 'Tokens', phase: 'tokens' },
    { title: '2. Parser', desc: 'Constructs the Abstract Syntax Tree (AST) representing statements and expressions.', icon: 'AST Tree', phase: 'ast' },
    { title: '3. Binder', desc: 'Builds the Symbol Table and associates AST identifiers with their lexical scopes.', icon: 'Symbols', phase: 'symbols' },
    { title: '4. TypeChecker', desc: 'Enforces type assignability, structural compatibility, and generic constraints.', icon: '0 Errors', phase: 'checker' },
    { title: '5. Emitter', desc: 'Erases all type annotations and outputs clean ECMAScript .js and declaration .d.ts files.', icon: '.js + .d.ts', phase: 'emitter' }
  ];

  const current = steps[step];

  const handleNext = () => {
    sounds.playSwitch();
    setStep(s => (s + 1) % steps.length);
    if (step === steps.length - 2) {
      sounds.playSuccess();
      confetti({ particleCount: 40, spread: 50 });
    }
  };

  return (
    <div className="p-6 rounded-3xl bg-slate-900/90 border border-blue-500/30 shadow-2xl space-y-5">
      <div className="flex items-center justify-between flex-wrap gap-2">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-xl bg-blue-500/20 border border-blue-400/40 flex items-center justify-center text-blue-300">
            <Cpu className="w-4 h-4" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-white">TypeScript Compiler (tsc) Architecture</h3>
            <p className="text-[11px] text-blue-200/80">Interactive 5-Stage Compilation Pipeline</p>
          </div>
        </div>

        <button
          onClick={handleNext}
          className="px-3.5 py-1.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs flex items-center gap-1.5 shadow-md shadow-blue-500/20 active:scale-95 transition-all cursor-pointer"
        >
          <Play className="w-3.5 h-3.5 fill-current" /> Next Stage ({step + 1}/{steps.length})
        </button>
      </div>

      <div className="p-3.5 rounded-2xl bg-slate-950 border border-blue-500/20 text-xs">
        <span className="font-bold text-blue-300 block mb-1">{current.title}</span>
        <span className="text-slate-300">{current.desc}</span>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
        {steps.map((st, i) => (
          <div
            key={i}
            className={`p-2.5 rounded-xl border text-center transition-all ${
              step === i
                ? 'bg-blue-950/60 border-blue-400 ring-2 ring-blue-400/20'
                : 'bg-slate-950/40 border-slate-800 text-slate-500'
            }`}
          >
            <div className="text-[10px] font-mono font-bold mb-1">{st.phase.toUpperCase()}</div>
            <div className="text-[11px] font-mono text-white truncate">{st.icon}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ==========================================
// 5. UNIVERSAL TELEMETRY PIPELINE FALLBACK
// ==========================================
function UniversalTsTelemetryPipeline({ topicId }: { topicId: string }) {
  return (
    <div className="p-5 rounded-3xl bg-slate-900/60 border border-slate-800 space-y-3">
      <div className="flex items-center justify-between text-xs font-mono">
        <span className="text-blue-400 font-bold flex items-center gap-1.5">
          <Layers className="w-3.5 h-3.5" /> TypeScript Architectural Contract &bull; {topicId}
        </span>
        <span className="text-slate-500 text-[10px]">Strict Mode Enabled</span>
      </div>
      <p className="text-xs text-slate-300 leading-relaxed">
        This topic adheres to modern TypeScript 5.8+ architectural guarantees: zero runtime overhead, complete type erasure, and deterministic compile-time safety.
      </p>
    </div>
  );
}
