import React, { useState } from 'react';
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
      code: `# PEP 695 Type Parameters & Type Alias (Python 3.12+)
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
        raise ValueError("Unknown event")`
    },
    {
      id: 'nogil-py313',
      title: 'Python 3.13 Free-Threaded (No-GIL)',
      code: `# Verify Python 3.13 Free-Threaded build
import sys
print(sys._is_gil_enabled())  # False in python3.13t

# Run multi-threaded CPU task without GIL contention:
from concurrent.futures import ThreadPoolExecutor

def heavy_compute(n: int) -> int:
    return sum(i * i for i in range(n))

# Executes across ALL hardware CPU cores simultaneously!
with ThreadPoolExecutor(max_workers=8) as pool:
    results = list(pool.map(heavy_compute, [10_000_000] * 8))`
    },
    {
      id: 'asyncio-taskgroup',
      title: 'Structured Concurrency: TaskGroups',
      code: `import asyncio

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

asyncio.run(main())`
    },
    {
      id: 'fastapi-pydantic',
      title: 'FastAPI & Pydantic V2 Architecture',
      code: `from fastapi import FastAPI, Depends, HTTPException, status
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
    return user`
    },
    {
      id: 'sqlalchemy-async-alembic',
      title: 'SQLAlchemy 2.0 Async & Alembic Migrations',
      code: `from sqlalchemy.ext.asyncio import create_async_engine, async_sessionmaker, AsyncSession
from sqlalchemy.orm import DeclarativeBase, Mapped, mapped_column
from sqlalchemy import select

# Non-blocking asyncpg connection pool
engine = create_async_engine("postgresql+asyncpg://user:pass@localhost/db", pool_size=20)
AsyncSessionLocal = async_sessionmaker(engine, expire_on_commit=False)

class Base(DeclarativeBase):
    pass

class Product(Base):
    __tablename__ = "products"
    id: Mapped[int] = mapped_column(primary_key=True)
    sku: Mapped[str] = mapped_column(unique=True, index=True)

# Non-blocking query in FastAPI
async def get_product(db: AsyncSession, sku: str):
    stmt = select(Product).where(Product.sku == sku)
    result = await db.execute(stmt)
    return result.scalar_one_or_none()

# Alembic Commands:
# alembic revision --autogenerate -m "add products"
# alembic upgrade head`
    },
    {
      id: 'dataclass-slots',
      title: 'Lightweight Models: @dataclass(slots=True, frozen=True)',
      code: `from dataclasses import dataclass

# Eliminates __dict__, cuts memory by 75%, makes instances immutable and hashable
@dataclass(slots=True, frozen=True, kw_only=True)
class EventRecord:
    event_id: str
    user_id: int
    payload_hash: str

# Usable as dictionary key or set member!
cache = {EventRecord(event_id="e1", user_id=42, payload_hash="a1b2"): "PROCESSED"}
print(cache)`
    },
    {
      id: 'polars-arrow',
      title: 'Polars Columnar & LazyFrame Queries',
      code: `import polars as pl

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
df = q.collect(streaming=True)`
    },
    {
      id: 'uv-packaging',
      title: 'Modern Tooling: uv, pytest & ruff',
      code: `# Lightning-fast package management with uv (written in Rust)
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
pytest -v --cov=app --cov-report=term-missing`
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
