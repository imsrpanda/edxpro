const fs = require('fs');
const path = require('path');

const compDir = path.resolve(__dirname, '../edxpython/src/components');

// 3. CheatSheetModal.tsx
const cheatsheetCode = `import React, { useState } from 'react';
import { X, Copy, Check, Terminal, Sparkles, BookOpen, Layers } from 'lucide-react';

interface CheatSheetModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const CheatSheetModal: React.FC<CheatSheetModalProps> = ({ isOpen, onClose }) => {
  const [copiedSection, setCopiedSection] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleCopy = (key: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedSection(key);
    setTimeout(() => setCopiedSection(null), 2000);
  };

  const sections = [
    {
      id: 'syntax-py312',
      title: 'Python 3.12-3.13 Modern Syntax & Types',
      code: \`# PEP 695 Type Parameters & Type Alias (Python 3.12+)
type Matrix[T] = list[list[T]]
type Result[T, E] = Ok[T] | Err[E]

class Stack[T]:
    def __init__(self) -> None:
        self._items: list[T] = []
    def push(self, item: T) -> None:
        self._items.append(item)

# Structural Pattern Matching (PEP 634)
match event:
    case {"type": "click", "x": int(x), "y": int(y)}:
        handle_click(x, y)
    case ["start" | "go", *rest]:
        run_process(rest)
    case _:
        raise ValueError("Unknown event")\`
    },
    {
      id: 'nogil-py313',
      title: 'Python 3.13 Free-Threaded (No-GIL)',
      code: \`# Verify Python 3.13 Free-Threaded build
import sys
print(sys._is_gil_enabled())  # False in python3.13t

# Run multi-threaded CPU task without GIL contention:
from concurrent.futures import ThreadPoolExecutor

def heavy_compute(n: int) -> int:
    return sum(i * i for i in range(n))

# Executes across ALL hardware CPU cores simultaneously!
with ThreadPoolExecutor(max_workers=8) as pool:
    results = list(pool.map(heavy_compute, [10_000_000] * 8))\`
    },
    {
      id: 'asyncio-taskgroup',
      title: 'Structured Concurrency: TaskGroups',
      code: \`import asyncio

async def fetch_service(name: str, delay: float) -> dict:
    await asyncio.sleep(delay)
    return {"service": name, "status": 200}

async def main():
    # Structured concurrency: All tasks auto-cancelled on any exception
    async with asyncio.TaskGroup() as tg:
        task1 = tg.create_task(fetch_service("auth", 0.1))
        task2 = tg.create_task(fetch_service("orders", 0.2))
        task3 = tg.create_task(fetch_service("billing", 0.15))
    
    # All tasks guaranteed finished here
    print(task1.result(), task2.result(), task3.result())

asyncio.run(main())\`
    },
    {
      id: 'fastapi-pydantic',
      title: 'FastAPI & Pydantic V2 Architecture',
      code: \`from fastapi import FastAPI, Depends, HTTPException, status
from pydantic import BaseModel, EmailStr, Field

app = FastAPI(title="High-Concurrency Engine")

class UserCreate(BaseModel):
    username: str = Field(min_length=3, max_length=50)
    email: EmailStr
    age: int = Field(ge=18, le=120)

@app.post("/api/v1/users", status_code=status.HTTP_201_CREATED)
async def create_user(payload: UserCreate):
    # Pydantic V2 Rust core deserialization is 5-10x faster
    user = await db.insert_user(payload.model_dump())
    return user\`
    },
    {
      id: 'polars-arrow',
      title: 'Polars Columnar & LazyFrame Queries',
      code: \`import polars as pl

# Lazy query pipeline (Predicate Pushdown & Projection Pruning)
q = (
    pl.scan_parquet("s3://data-lake/transactions/*.parquet")
    .filter(pl.col("amount") > 1000.0)
    .with_columns(
        fee = pl.col("amount") * 0.025,
        timestamp_day = pl.col("timestamp").dt.date()
    )
    .group_by("timestamp_day", "currency")
    .agg([
        pl.col("amount").sum().alias("total_volume"),
        pl.col("fee").sum().alias("total_fees"),
        pl.len().alias("tx_count")
    ])
    .sort("total_volume", descending=True)
)

# Compiles AST and streams results with SIMD multi-threading
df = q.collect(streaming=True)\`
    },
    {
      id: 'uv-packaging',
      title: 'Modern Tooling: uv, pytest & ruff',
      code: \`# Lightning-fast package management with uv (written in Rust)
uv venv
uv pip install -r requirements.txt
uv add fastapi "pydantic>=2.0" polars

# Instant lockfile resolution
uv lock
uv sync

# Blazing linting and formatting
ruff check . --fix
ruff format .

# Pytest with async and coverage
pytest -v --cov=app --cov-report=term-missing\`
    }
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md animate-in fade-in">
      <div className="relative w-full max-w-4xl max-h-[85vh] bg-[#070b1a] border border-yellow-500/30 rounded-2xl shadow-2xl flex flex-col overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between p-4 md:p-5 border-b border-white/10 bg-slate-900/60 shrink-0">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-yellow-500/20 border border-yellow-500/40 flex items-center justify-center text-yellow-300">
              <Sparkles className="w-4 h-4" />
            </div>
            <div>
              <h2 className="text-base font-bold text-white leading-tight">
                Modern Python 3.12-3.13 Production Cheat Sheet
              </h2>
              <p className="text-xs text-slate-400">
                Type parameters, free-threaded nogil, TaskGroups, Polars & uv recipes
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Body */}
        <div className="flex-1 overflow-y-auto p-4 md:p-6 space-y-6 custom-scrollbar">
          {sections.map((sec) => (
            <div key={sec.id} className="rounded-xl border border-white/10 bg-slate-900/40 overflow-hidden">
              <div className="flex items-center justify-between px-4 py-2.5 bg-slate-900/80 border-b border-white/5">
                <span className="text-xs font-bold text-yellow-300 font-mono tracking-wide">
                  {sec.title}
                </span>
                <button
                  onClick={() => handleCopy(sec.id, sec.code)}
                  className="flex items-center gap-1 text-[11px] font-mono text-slate-400 hover:text-white px-2 py-1 rounded bg-slate-800 hover:bg-slate-700 transition-colors cursor-pointer"
                >
                  {copiedSection === sec.id ? (
                    <>
                      <Check className="w-3 h-3 text-emerald-400" />
                      <span className="text-emerald-400">Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3 h-3" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
              <pre className="p-4 text-xs font-mono text-slate-200 overflow-x-auto bg-slate-950/70 leading-relaxed custom-scrollbar">
                <code>{sec.code}</code>
              </pre>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
`;

fs.writeFileSync(path.join(compDir, 'CheatSheetModal.tsx'), cheatsheetCode);

// 4. ComicStoryAnimator.tsx
const comicStoryCode = `import React, { useState, useEffect } from 'react';
import { VisualStory } from '../types';
import { Play, Pause, RotateCcw, AlertTriangle, CheckCircle2, Sparkles, ArrowRight } from 'lucide-react';
import { sounds } from '../utils/sound';

interface ComicStoryAnimatorProps {
  story: VisualStory;
}

export const ComicStoryAnimator: React.FC<ComicStoryAnimatorProps> = ({ story }) => {
  const [activeStep, setActiveStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [simulatedFailure, setSimulatedFailure] = useState(false);

  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (isPlaying) {
      timer = setInterval(() => {
        setActiveStep((prev) => {
          if (prev >= story.visualSteps.length - 1) {
            setIsPlaying(false);
            return prev;
          }
          sounds.playSwitch();
          return prev + 1;
        });
      }, 2200);
    }
    return () => clearInterval(timer);
  }, [isPlaying, story.visualSteps.length]);

  const handleReset = () => {
    setIsPlaying(false);
    setActiveStep(0);
    setSimulatedFailure(false);
    sounds.playClick();
  };

  const handleStepClick = (index: number) => {
    setActiveStep(index);
    sounds.playClick();
  };

  const togglePlay = () => {
    if (activeStep >= story.visualSteps.length - 1) {
      setActiveStep(0);
    }
    setIsPlaying(!isPlaying);
    sounds.playClick();
  };

  return (
    <div className="rounded-2xl border border-yellow-500/20 bg-slate-950/80 backdrop-blur-xl p-5 space-y-5">
      {/* Comic Header Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/10 pb-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-xl">{story.emoji}</span>
            <h3 className="text-base font-bold text-white">{story.title}</h3>
          </div>
          <p className="text-xs text-slate-400 mt-0.5">{story.tagline}</p>
        </div>

        {/* Playback Controls */}
        <div className="flex items-center gap-2 self-start sm:self-auto">
          <button
            onClick={() => {
              setSimulatedFailure(!simulatedFailure);
              sounds.playClick();
            }}
            className={\`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer \${
              simulatedFailure
                ? 'bg-rose-500/20 text-rose-300 border border-rose-500/40'
                : 'bg-slate-900 border border-white/10 text-slate-300 hover:text-white'
            }\`}
            title="Simulate unhandled error / memory leak"
          >
            <AlertTriangle className="w-3.5 h-3.5" />
            <span>{simulatedFailure ? 'Fix Anti-Pattern' : 'Break Pipeline'}</span>
          </button>

          <button
            onClick={togglePlay}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-yellow-500 hover:bg-yellow-400 text-slate-950 font-bold text-xs transition-colors cursor-pointer"
          >
            {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            <span>{isPlaying ? 'Pause' : 'Play Comic'}</span>
          </button>

          <button
            onClick={handleReset}
            className="p-1.5 rounded-xl bg-slate-900 border border-white/10 hover:border-white/20 text-slate-400 hover:text-white transition-colors cursor-pointer"
            title="Reset"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Comic Panels Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {story.visualSteps.map((step, idx) => {
          const isActive = idx === activeStep;
          const isPassed = idx < activeStep;

          return (
            <div
              key={idx}
              onClick={() => handleStepClick(idx)}
              className={\`p-4 rounded-xl border transition-all cursor-pointer relative overflow-hidden flex flex-col justify-between min-h-[140px] \${
                isActive
                  ? simulatedFailure && idx === 2
                    ? 'bg-rose-950/40 border-rose-500 shadow-[0_0_20px_rgba(244,63,94,0.3)]'
                    : 'bg-yellow-500/10 border-yellow-400 shadow-[0_0_20px_rgba(250,204,21,0.25)]'
                  : isPassed
                  ? 'bg-slate-900/60 border-emerald-500/40'
                  : 'bg-slate-900/20 border-white/5 hover:border-white/20'
              }\`}
            >
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-mono uppercase font-bold text-slate-400">
                  Panel {idx + 1}
                </span>
                {isPassed && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />}
                {isActive && (
                  <span className="w-2 h-2 rounded-full bg-yellow-400 animate-ping" />
                )}
              </div>

              <div className="my-2">
                <h4 className="text-xs font-bold text-white leading-snug">
                  {step.label}
                </h4>
                <p className="text-[11px] text-slate-400 mt-1 leading-relaxed">
                  {simulatedFailure && idx === 2
                    ? '💥 GIL Bottleneck / Memory Leak: Blocked!'
                    : step.sublabel}
                </p>
              </div>

              <div className="w-full bg-slate-800 h-1 rounded-full overflow-hidden">
                <div
                  className={\`h-full transition-all duration-300 \${
                    simulatedFailure && idx === 2
                      ? 'bg-rose-500 w-full'
                      : isActive
                      ? 'bg-yellow-400 w-full'
                      : isPassed
                      ? 'bg-emerald-400 w-full'
                      : 'w-0'
                  }\`}
                />
              </div>
            </div>
          );
        })}
      </div>

      {/* Comic Storyboard Narrator */}
      <div className="p-4 rounded-xl bg-slate-900/50 border border-white/5 flex items-start gap-3">
        <Sparkles className="w-4 h-4 text-yellow-400 shrink-0 mt-0.5" />
        <div className="text-xs text-slate-300 leading-relaxed">
          <span className="font-bold text-white">Narrator: </span>
          {story.storyScenario}
        </div>
      </div>
    </div>
  );
};
`;

fs.writeFileSync(path.join(compDir, 'ComicStoryAnimator.tsx'), comicStoryCode);

// 5. VisualStoryExplainer.tsx
const explainerCode = `import React from 'react';
import { VisualStory } from '../types';
import { AlertCircle, CheckCircle2, Sparkles, Layers } from 'lucide-react';

interface VisualStoryExplainerProps {
  story: VisualStory;
}

export const VisualStoryExplainer: React.FC<VisualStoryExplainerProps> = ({ story }) => {
  return (
    <div className="space-y-6">
      {/* Code Comparison (Anti-Pattern vs Idiomatic) */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Anti-Pattern */}
        <div className="rounded-xl border border-rose-500/30 bg-rose-950/10 p-4 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 text-rose-400 text-xs font-bold uppercase tracking-wider mb-2">
              <AlertCircle className="w-4 h-4" />
              <span>Anti-Pattern / Pain Point</span>
            </div>
            <pre className="text-xs font-mono text-slate-300 bg-slate-950/80 p-3 rounded-lg overflow-x-auto border border-rose-500/20 custom-scrollbar">
              <code>{story.theProblemWithoutIt.codeSnippet}</code>
            </pre>
          </div>
          <p className="text-xs text-slate-300 mt-3 leading-relaxed">
            {story.theProblemWithoutIt.description}
          </p>
        </div>

        {/* Idiomatic Solution */}
        <div className="rounded-xl border border-emerald-500/30 bg-emerald-950/10 p-4 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 text-emerald-400 text-xs font-bold uppercase tracking-wider mb-2">
              <CheckCircle2 className="w-4 h-4" />
              <span>Idiomatic Modern Solution</span>
            </div>
            <pre className="text-xs font-mono text-slate-200 bg-slate-950/80 p-3 rounded-lg overflow-x-auto border border-emerald-500/20 custom-scrollbar">
              <code>{story.theSolution.codeSnippet}</code>
            </pre>
          </div>
          <p className="text-xs text-slate-300 mt-3 leading-relaxed">
            {story.theSolution.description}
          </p>
        </div>
      </div>

      {/* Real-World Production Impacts */}
      <div>
        <h4 className="text-xs font-mono uppercase text-slate-400 font-bold tracking-wider mb-3 flex items-center gap-2">
          <Sparkles className="w-3.5 h-3.5 text-yellow-400" />
          <span>Real-World Production Impact</span>
        </h4>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {story.realLifeExamples.map((ex, idx) => (
            <div
              key={idx}
              className="p-3.5 rounded-xl border border-white/5 bg-slate-900/30 flex flex-col gap-1.5"
            >
              <div className="flex items-center gap-2">
                <span className="text-lg">{ex.icon}</span>
                <span className="text-xs font-bold text-white">{ex.title}</span>
              </div>
              <p className="text-[11px] text-slate-400 leading-relaxed">
                {ex.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
`;

fs.writeFileSync(path.join(compDir, 'VisualStoryExplainer.tsx'), explainerCode);

// 6. TopicHeroArtwork.tsx
const heroArtworkCode = `import React from 'react';
import { VisualStory } from '../types';
import { Sparkles, Cpu, Layers, Zap, Activity } from 'lucide-react';

interface TopicHeroArtworkProps {
  topicId: string;
  story: VisualStory;
  className?: string;
}

export const TopicHeroArtwork: React.FC<TopicHeroArtworkProps> = ({ topicId, story, className = '' }) => {
  return (
    <div className={\`relative w-full aspect-video rounded-2xl bg-gradient-to-br from-slate-950 via-[#0a122c] to-[#121c0e] border-2 border-yellow-500/30 shadow-2xl p-5 flex flex-col justify-between overflow-hidden group \${className}\`}>
      {/* Grid Pattern */}
      <div
        className="absolute inset-0 opacity-15 pointer-events-none"
        style={{
          backgroundImage: 'radial-gradient(rgba(250, 204, 21, 0.4) 1px, transparent 1px)',
          backgroundSize: '16px 16px'
        }}
      />

      {/* Top Header */}
      <div className="relative z-10 flex items-center justify-between">
        <span className="text-xs font-mono font-bold uppercase text-yellow-400 flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-slate-900/80 border border-yellow-500/30">
          <Sparkles className="w-3.5 h-3.5 text-yellow-400" />
          CPython 3.12-3.13 Runtime Schematic
        </span>
        <span className="text-[11px] font-mono text-sky-400 bg-sky-950/60 border border-sky-500/30 px-2 py-0.5 rounded-full">
          Python Core
        </span>
      </div>

      {/* Schematic Diagram */}
      <div className="relative z-10 flex-1 flex items-center justify-center py-4">
        <div className="flex items-center gap-4 sm:gap-8 max-w-full overflow-x-auto p-2">
          {/* Node 1 */}
          <div className="flex flex-col items-center gap-1.5 text-center min-w-[90px]">
            <div className="w-12 h-12 rounded-xl bg-yellow-500/20 border border-yellow-400 flex items-center justify-center text-yellow-300 shadow-[0_0_15px_rgba(250,204,21,0.3)]">
              <Cpu className="w-6 h-6" />
            </div>
            <span className="text-[11px] font-mono font-bold text-white">Source (.py)</span>
            <span className="text-[9px] text-slate-400 font-mono">AST &amp; Grammar</span>
          </div>

          <div className="text-yellow-400 text-sm font-bold font-mono">➔</div>

          {/* Node 2 */}
          <div className="flex flex-col items-center gap-1.5 text-center min-w-[90px]">
            <div className="w-12 h-12 rounded-xl bg-sky-500/20 border border-sky-400 flex items-center justify-center text-sky-300 shadow-[0_0_15px_rgba(56,189,248,0.3)]">
              <Layers className="w-6 h-6" />
            </div>
            <span className="text-[11px] font-mono font-bold text-white">Bytecode</span>
            <span className="text-[9px] text-slate-400 font-mono">PyCodeObject</span>
          </div>

          <div className="text-sky-400 text-sm font-bold font-mono">➔</div>

          {/* Node 3 */}
          <div className="flex flex-col items-center gap-1.5 text-center min-w-[90px]">
            <div className="w-12 h-12 rounded-xl bg-emerald-500/20 border border-emerald-400 flex items-center justify-center text-emerald-300 shadow-[0_0_15px_rgba(16,185,129,0.3)]">
              <Zap className="w-6 h-6" />
            </div>
            <span className="text-[11px] font-mono font-bold text-white">CEval Loop</span>
            <span className="text-[9px] text-slate-400 font-mono">PyObject Heap</span>
          </div>
        </div>
      </div>

      {/* Bottom Telemetry */}
      <div className="relative z-10 flex items-center justify-between pt-2 border-t border-white/10 text-[10px] font-mono text-slate-400">
        <span className="flex items-center gap-1 text-emerald-400">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          Active Execution Architecture
        </span>
        <span>Python 3.12-3.13 LTS</span>
      </div>
    </div>
  );
};
`;

fs.writeFileSync(path.join(compDir, 'TopicHeroArtwork.tsx'), heroArtworkCode);

// 7. TopicArchitectureObject.tsx
const architectureObjectCode = `import React from 'react';

interface TopicArchitectureObjectProps {
  topicId: string;
}

export const TopicArchitectureObject: React.FC<TopicArchitectureObjectProps> = ({ topicId }) => {
  return (
    <div className="rounded-2xl border border-white/10 bg-slate-900/60 p-5 space-y-4">
      <div className="flex items-center justify-between border-b border-white/10 pb-3">
        <span className="text-xs font-mono font-bold uppercase text-yellow-400">
          CPython Under-The-Hood Architecture
        </span>
        <span className="text-[10px] font-mono text-slate-400">
          Object Anatomy &amp; C-Structure
        </span>
      </div>

      <div className="p-4 rounded-xl bg-slate-950 font-mono text-xs text-slate-200 overflow-x-auto leading-relaxed border border-white/5">
        <pre><code>{\`/* CPython PyObject Memory Layout (cpython/Include/object.h) */
typedef struct _object {
    _PyObject_HEAD_EXTRA // Double-linked list pointers for GC tracking
    Py_ssize_t ob_refcnt; // Reference count (reclaimed at 0)
    struct _typeobject *ob_type; // Pointer to type descriptor (int, dict, etc.)
} PyObject;\`}</code></pre>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
        <div className="p-3 rounded-lg bg-slate-800/40 border border-white/5">
          <div className="font-bold text-yellow-300">ob_refcnt</div>
          <div className="text-[11px] text-slate-400 mt-0.5">Incremented on assignment, decremented on del or out of scope.</div>
        </div>
        <div className="p-3 rounded-lg bg-slate-800/40 border border-white/5">
          <div className="font-bold text-sky-300">ob_type</div>
          <div className="text-[11px] text-slate-400 mt-0.5">Points to tp_as_number, tp_as_sequence, or tp_as_mapping dunder vtables.</div>
        </div>
        <div className="p-3 rounded-lg bg-slate-800/40 border border-white/5">
          <div className="font-bold text-emerald-300">Cyclic GC Tier</div>
          <div className="text-[11px] text-slate-400 mt-0.5">Tri-color generational collector scans Gen0, Gen1, Gen2 for circular cycles.</div>
        </div>
      </div>
    </div>
  );
};
`;

fs.writeFileSync(path.join(compDir, 'TopicArchitectureObject.tsx'), architectureObjectCode);

console.log('Created CheatSheetModal, ComicStoryAnimator, VisualStoryExplainer, TopicHeroArtwork, TopicArchitectureObject.');
