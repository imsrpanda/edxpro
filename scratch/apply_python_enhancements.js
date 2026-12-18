const fs = require('fs');
const path = require('path');

// 1. UPDATE CHAPTERS 1 & 2
const ch1_2 = JSON.parse(fs.readFileSync('scratch/py_ch1_ch2.json', 'utf8'));

// Topic 1.1: Virtual Environments, Syntax & Structural Pattern Matching
ch1_2[0].topics[0] = {
  id: "python-fundamentals-syntax",
  title: "Python Fundamentals: Virtual Environments, Syntax & Structural Pattern Matching",
  subtitle: "Environment isolation (venv / uv), dynamic typing, control flow and modern match / case",
  chapterId: "cpython-architecture-memory",
  level: "Beginner",
  estimatedMinutes: 20,
  summary: "Master modern Python fundamentals from Day 1: Dependency isolation with virtual environments (python -m venv and uv venv), dynamic vs duck typing, primitive and reference allocation, and structural pattern matching (match / case) with destructuring, sequence/mapping patterns, and guards.",
  realWorldScenarioTitle: "The Global System Python Corruption & 2,000-Line If-Else Spaghetti",
  realWorldScenarioDescription: "A junior developer installed conflicting packages into system /usr/bin/python, breaking OS utilities, while their microservice used a 2,000-line if-elif ladder to parse polymorphic JSON webhook payloads. Adopting 'uv venv' completely isolated project dependencies, and refactoring to structural 'match / case' reduced branching logic to 90 clean, type-guarded lines.",
  mentalModelAnalogy: "Think of a Virtual Environment as a sterilized cleanroom bubble for your project's tools—system Python stays untouched. Variables are sticky luggage tags tied to heap objects, and match/case is a multi-lane smart airport conveyor sorting bags by shape and label.",
  underTheHoodNotes: [
    "Virtual environments change sys.prefix while sys.base_prefix remains pointed at the underlying system binary.",
    "uv venv leverages hardlinks and a Rust engine to create isolated environments in under 10 milliseconds.",
    "Python is dynamically and strongly typed: Type is attached to the object on the heap, never to the variable name.",
    "Small integers between -5 and 256 are pre-allocated and cached as singletons in CPython to minimize memory allocations.",
    "Structural pattern matching (PEP 634 match/case) compiles to dedicated bytecode without fall-through, executing branch dispatch in linear time.",
    "Indentation is part of the grammar: The tokenizer converts indentation levels into INDENT and DEDENT bytecode tokens."
  ],
  keyTakeaways: [
    "Always isolate dependencies on Day 1 using 'python -m venv .venv' or 'uv venv'—never install packages into global Python.",
    "Variables are object references, not memory boxes. Multiple names can point to the exact same object.",
    "Use structural pattern matching (match / case) with mapping patterns ({'type': ...}) and 'if' guards for clean polymorphic dispatch.",
    "Small integers (-5 to 256) and interned strings share singleton memory addresses via 'is' identity."
  ],
  codeSample: {
    title: "Virtual Environments, Modern Syntax & Structural Pattern Matching (PEP 634)",
    description: "Creating virtual environments, core typing, and idiomatic match / case with mapping destructuring.",
    language: "python",
    code: `# 1. ENVIRONMENT ISOLATION (Run in terminal on Day 1):
# Standard library:
#   python -m venv .venv
#   source .venv/bin/activate  (or .venv\\Scripts\\activate on Windows)
# Or with ultra-fast uv:
#   uv venv && source .venv/bin/activate

# 2. STRUCTURAL PATTERN MATCHING (Python 3.10+ Standard)
from typing import Any

def process_webhook_event(payload: dict[str, Any]) -> str:
    match payload:
        # Match dictionary shape with type checks and value guards
        case {"event": "payment", "amount": float(amt), "status": "completed"} if amt > 10000.0:
            return f"🚨 HIGH-VALUE AUDIT REQUIRED: Processed \${amt:,.2f}"
        
        case {"event": "payment", "amount": float(amt), "status": "completed"}:
            return f"✅ Payment settled: \${amt:,.2f}"
            
        case {"event": "refund", "transaction_id": str(tx_id), "reason": reason}:
            return f"🔄 Refund initiated for TX #{tx_id}: {reason}"
            
        case {"event": "user_signup", "user": {"email": str(email), "role": role}}:
            return f"👤 New user registered: {email} (Role: {role})"
            
        case ["batch", *items]:
            return f"📦 Processing batch of {len(items)} items"
            
        case _:
            return "⚠️ Unrecognized event payload structure"

# Test polymorphic payloads
event_1 = {"event": "payment", "amount": 25000.0, "status": "completed"}
event_2 = {"event": "user_signup", "user": {"email": "dev@edxpro.in", "role": "admin"}}
print(process_webhook_event(event_1))
print(process_webhook_event(event_2))`
  },
  quiz: [
    {
      id: "q-py-syn-1",
      question: "Why should developers always initialize a virtual environment (python -m venv or uv venv) for every Python project?",
      options: [
        "Python code cannot execute without a virtual environment",
        "It isolates dependencies and site-packages per project, preventing conflicts and system Python pollution",
        "It compiles Python bytecode into static C++ machine code",
        "It disables Python's dynamic typing system"
      ],
      correctIndex: 1,
      explanation: "Virtual environments isolate package installations in a local .venv/ directory, ensuring dependencies for one project do not break or overwrite system packages or other projects."
    },
    {
      id: "q-py-syn-2",
      question: "How does structural pattern matching (match / case) in Python differ from traditional switch/case statements in C or Java?",
      options: [
        "It supports destructuring of data structures (lists, dicts, objects) and evaluation of conditional 'if' guards directly within case clauses",
        "It requires mandatory 'break' statements at the end of each case to prevent fall-through",
        "It only compares primitive integer and string values",
        "It runs slower than sequential if-elif statements"
      ],
      correctIndex: 0,
      explanation: "Python's match/case does not fall through and allows rich pattern matching: destructuring sequences, mapping shapes, type checks, and boolean guards in a single expressive syntax."
    },
    {
      id: "q-py-syn-3",
      question: "What is the memory and identity behavior for integers between -5 and 256 in CPython?",
      options: [
        "They are re-allocated on the heap with new memory addresses on every assignment",
        "They are pre-allocated singletons cached in memory, so 'a is b' evaluates to True for identical values",
        "They are stored in thread-local CPU registers only",
        "They are garbage-collected immediately after creation"
      ],
      correctIndex: 1,
      explanation: "CPython pre-allocates small integers from -5 to 256 during interpreter startup. Variables referencing numbers in this range point to the same cached singleton objects."
    }
  ],
  badgeReward: "Python Syntax Architect",
  playgroundType: "python-syntax"
};

// Topic 2.5: Context Managers, Exception Chaining (raise from) & ExitStack
ch1_2[1].topics[4] = {
  id: "context-managers-exitstack",
  title: "Context Managers, Exception Chaining (raise from) & ExitStack",
  subtitle: "Deterministic resource management (__enter__/__exit__), custom exception hierarchies, and explicit exception chaining",
  chapterId: "data-structures-protocols",
  level: "Intermediate",
  estimatedMinutes: 24,
  summary: "Master deterministic resource teardown and production exception architecture: The context manager protocol (__enter__ and __exit__), building domain-specific custom exception hierarchies, explicit exception chaining (raise CustomError from original_err) to preserve root causes in tracebacks without swallowing context, @contextlib.contextmanager, and managing dynamic multi-resource lifecycles with ExitStack.",
  realWorldScenarioTitle: "The Silently Swallowed Database Error & Leaked Transaction Locks",
  realWorldScenarioDescription: "A banking payment service caught a raw socket timeout inside a try-except block and re-raised a generic 'PaymentFailedError' without exception chaining, completely erasing the underlying connection error and line numbers from Sentry. Worse, database locks remained open because cleanup code was skipped. Refactoring to a context manager with 'raise PaymentServiceError(...) from err' restored full root-cause tracebacks and guaranteed LIFO lock release.",
  mentalModelAnalogy: "Think of a Context Manager as a secure bank vault with an airlock door: __enter__ arms the alarm and turns on the lights; __exit__ is the automatic seal that locks the vault door even if smoke fills the room. Exception chaining ('raise from') is an evidence tag stapled to the incident report pointing directly to the originating spark.",
  underTheHoodNotes: [
    "In Python 3, 'raise NewException from cause' explicitly sets the __cause__ attribute on the new exception, preserving the root-cause traceback.",
    "If 'from None' is specified ('raise NewException from None'), the context is explicitly suppressed, hiding internal implementation details from clients.",
    "The __exit__(self, exc_type, exc_val, exc_tb) method receives exception details if an error occurred inside the 'with' block.",
    "If __exit__() returns True, the exception is swallowed and execution continues normally after the 'with' block.",
    "If __exit__() returns False or None, the exception is re-raised automatically after cleanup code executes.",
    "contextlib.ExitStack manages a dynamic, programmatic stack of context managers and callbacks, unwinding them in strict LIFO order."
  ],
  keyTakeaways: [
    "Always use explicit exception chaining ('raise CustomDomainError(\"...\") from err') to preserve root-cause stack traces.",
    "Use 'raise CustomError(\"...\") from None' when sanitizing internal secrets or database credentials before returning to API clients.",
    "Context managers guarantee cleanup: code in __exit__ or after 'yield' in a finally block always runs, even on unhandled exceptions.",
    "Use contextlib.ExitStack when opening a variable or dynamic number of files, connections, or distributed locks."
  ],
  codeSample: {
    title: "Deterministic Context Managers & Production Exception Chaining",
    description: "Custom exception hierarchy, transaction context manager with automatic rollback, and explicit 'raise from' chaining.",
    language: "python",
    code: `import contextlib
from typing import Iterator

# 1. DOMAIN CUSTOM EXCEPTION HIERARCHY
class OrderProcessingError(Exception):
    """Base exception for payment and order processing errors."""
    pass

class DatabaseConnectionError(OrderProcessingError):
    """Raised when the primary database cluster is unreachable."""
    pass

class TransactionRollbackError(OrderProcessingError):
    """Raised when an internal business validation fails during commit."""
    pass

# 2. CONTEXT MANAGER WITH AUTOMATIC ROLLBACK
class DatabaseTransaction:
    def __init__(self, tx_name: str) -> None:
        self.tx_name = tx_name
        self.committed = False

    def __enter__(self) -> "DatabaseTransaction":
        print(f"🔒 [TX: {self.tx_name}] Beginning ACID transaction & acquiring row locks")
        return self

    def __exit__(self, exc_type, exc_val, exc_tb) -> bool:
        if exc_type is not None:
            print(f"💥 [TX: {self.tx_name}] Exception detected ({exc_type.__name__}): Rolling back transaction!")
            # Return False so exception propagates outward after rollback
            return False
        
        self.committed = True
        print(f"✅ [TX: {self.tx_name}] Transaction committed successfully to WAL log")
        return True

# 3. SERVICE WITH EXPLICIT EXCEPTION CHAINING ('raise ... from')
def checkout_cart(user_id: int, total_amount: float) -> None:
    try:
        with DatabaseTransaction(tx_name="CartCheckout_9821"):
            # Simulate a low-level driver failure
            if total_amount > 5000:
                raise ConnectionResetError("Connection dropped by PostgreSQL pooler (TCP RST)")
            print(f"💳 Charged user {user_id} \${total_amount:.2f}")

    except ConnectionResetError as driver_err:
        # ✅ EXPLICIT CHAINING: Preserves root driver traceback in APM / Sentry
        raise DatabaseConnectionError(
            f"Failed to settle order for user {user_id} due to database transport error"
        ) from driver_err

# Run example
try:
    checkout_cart(user_id=42, total_amount=7500.0)
except DatabaseConnectionError as err:
    print(f"Caught App Error: {err}")
    print(f"Root Cause (__cause__): {err.__cause__}")`
  },
  quiz: [
    {
      id: "q-py-ctx-1",
      question: "What is the primary benefit of explicit exception chaining using 'raise CustomError(...) from original_err'?",
      options: [
        "It prevents Python from printing any traceback to stderr",
        "It assigns original_err to the __cause__ attribute, preserving the entire root-cause traceback in APM and logs",
        "It automatically retries the failed function 3 times",
        "It converts the exception into an HTTP 200 response"
      ],
      correctIndex: 1,
      explanation: "Explicit exception chaining ('raise NewError from original_err') sets __cause__, allowing developers and observability tools (Datadog, Sentry) to trace the exact low-level failure that triggered the high-level domain error."
    },
    {
      id: "q-py-ctx-2",
      question: "How can a developer instruct __exit__() to swallow an exception that occurred inside a 'with' block?",
      options: [
        "By calling sys.exit(0) inside __exit__()",
        "By returning True from the __exit__() method",
        "By returning False from the __exit__() method",
        "Exceptions inside 'with' blocks can never be swallowed"
      ],
      correctIndex: 1,
      explanation: "If __exit__() returns True, Python suppresses the exception and continues execution normally after the 'with' block. Returning False or None propagates the exception upward."
    },
    {
      id: "q-py-ctx-3",
      question: "Which contextlib utility allows dynamically managing an arbitrary or variable number of context managers in strict LIFO order?",
      options: [
        "contextlib.suppress",
        "contextlib.ExitStack",
        "contextlib.redirect_stdout",
        "contextlib.nullcontext"
      ],
      correctIndex: 1,
      explanation: "contextlib.ExitStack allows programmatic entry and exit of a dynamic number of context managers, ensuring all are unwound in reverse (LIFO) order regardless of errors."
    }
  ],
  badgeReward: "Resource Guardian",
  playgroundType: "context-manager"
};

fs.writeFileSync('scratch/py_ch1_ch2.json', JSON.stringify(ch1_2, null, 2));
console.log('Successfully updated Chapter 1 and 2.');

// 2. UPDATE CHAPTER 3 (Lesson 3.2: @dataclass(slots=True, frozen=True))
const ch3 = JSON.parse(fs.readFileSync('scratch/py_ch3.json', 'utf8'));

ch3.topics[1] = {
  id: "descriptors-properties-slots",
  title: "Descriptors, __slots__ & @dataclass(slots=True) Memory Optimization",
  subtitle: "The descriptor protocol (__get__/__set__), @property, and modern @dataclass(slots=True, frozen=True)",
  chapterId: "oop-metaclasses-typing",
  level: "Advanced",
  estimatedMinutes: 24,
  summary: "Master Python's attribute interception machinery and memory optimization: The descriptor protocol (__get__, __set__, __delete__) powering @property and ORM field validation, how __slots__ eliminates the 150-byte per-instance __dict__ overhead for millions of objects, and modern @dataclass(slots=True, frozen=True) as the high-performance, lightweight alternative to manual __init__ and __slots__ boilerplate before reaching for Pydantic v2.",
  realWorldScenarioTitle: "The 8 GB In-Memory Cache Explosion: 5 Million Object __dict__ Tax",
  realWorldScenarioDescription: "A fintech pricing service cached 5,000,000 stock ticker quote objects in memory. Because standard Python classes allocate a 150-byte dynamic dictionary (__dict__) per instance, the cache consumed over 7.8 GB of RAM and triggered out-of-memory container crashes. Switching to '@dataclass(slots=True, frozen=True)' stripped the __dict__ and __weakref__ overhead, slashing memory consumption to 1.8 GB (a 77% reduction) while making quote objects immutable and hashable.",
  mentalModelAnalogy: "A regular Python object is like a person carrying an expandable backpack (__dict__) where they can stuff arbitrary items anytime. A __slots__ or @dataclass(slots=True) object is like a fitted tailored suit with a fixed number of pockets—no backpack weight, ultra-sleek, and instant access.",
  underTheHoodNotes: [
    "A descriptor is an object attribute with 'binding behavior', defined by implementing __get__, __set__, or __delete__.",
    "Data descriptors (implementing __set__ or __delete__) take precedence over instance __dict__ during attribute lookup.",
    "Non-data descriptors (implementing only __get__, like regular methods) are overridden by instance dictionary keys.",
    "By default, every Python instance has a __dict__ for dynamic attributes, costing ~150-200 bytes per object on 64-bit systems.",
    "Specifying __slots__ tells CPython to allocate a fixed-size C array of pointers directly in the PyObject struct, completely bypassing __dict__.",
    "@dataclass(slots=True, frozen=True) in Python 3.10+ automatically constructs a class with __slots__, generates __hash__, and prevents attribute mutation."
  ],
  keyTakeaways: [
    "Use @dataclass(slots=True) as the modern, zero-boilerplate replacement for manual __init__ + __slots__ classes.",
    "Use 'frozen=True' with @dataclass(slots=True) to make objects immutable and hashable for use as dictionary keys or set members.",
    "Data descriptors take lookup precedence over __dict__; non-data descriptors yield to instance attributes.",
    "For collections of millions of objects, __slots__ or dataclass(slots=True) reduces memory footprint by 60% to 80%."
  ],
  codeSample: {
    title: "Descriptors, __slots__ & Modern @dataclass(slots=True, frozen=True)",
    description: "Contrasting manual validation descriptors with ultra-lightweight, immutable @dataclass(slots=True).",
    language: "python",
    code: `from dataclasses import dataclass
import sys

# 1. CUSTOM VALIDATION DESCRIPTOR
class NonNegativeNumber:
    def __set_name__(self, owner, name):
        self.private_name = f"_{name}"

    def __get__(self, instance, owner):
        if instance is None:
            return self
        return getattr(instance, self.private_name, 0.0)

    def __set__(self, instance, value):
        if not isinstance(value, (int, float)) or value < 0:
            raise ValueError(f"Value must be a non-negative number, got {value}")
        setattr(instance, self.private_name, float(value))

# 2. MODERN LIGHTWEIGHT IMMUTABLE MODEL: @dataclass(slots=True, frozen=True)
# Combines:
#   - slots=True: Eliminates __dict__, saves ~75% memory
#   - frozen=True: Immutable instances, auto-generates __hash__
#   - kw_only=True: Enforces keyword arguments for clarity
@dataclass(slots=True, frozen=True, kw_only=True)
class StockQuote:
    symbol: str
    bid_price: float
    ask_price: float
    volume: int

    @property
    def spread(self) -> float:
        return round(self.ask_price - self.bid_price, 4)

# 3. TRADITIONAL CLASS (Allocates __dict__)
class StandardQuote:
    def __init__(self, symbol: str, bid: float, ask: float, vol: int):
        self.symbol = symbol
        self.bid_price = bid
        self.ask_price = ask
        self.volume = vol

# Memory comparison
std_obj = StandardQuote("AAPL", 182.50, 182.55, 1000)
slot_obj = StockQuote(symbol="AAPL", bid_price=182.50, ask_price=182.55, volume=1000)

print(f"Standard Quote has __dict__: {hasattr(std_obj, '__dict__')}")
print(f"Slots Quote has __dict__:    {hasattr(slot_obj, '__dict__')}")

# Hashable & Immutable: Can be used as dict keys or in sets!
order_book = {slot_obj: "Order #90412"}
print(f"Spread: \${slot_obj.spread} | Cached in dict key: {order_book[slot_obj]}")

try:
    slot_obj.bid_price = 185.0  # Raises FrozenInstanceError!
except Exception as e:
    print(f"Immutability guard: {type(e).__name__} - {e}")`
  },
  quiz: [
    {
      id: "q-py-slot-1",
      question: "What is the primary memory and performance advantage of using @dataclass(slots=True) in Python 3.10+?",
      options: [
        "It compiles the dataclass into native WebAssembly",
        "It instructs CPython to omit the dynamic __dict__ and __weakref__ per-instance hash tables, reducing memory by up to 75%",
        "It automatically converts all methods to asyncio coroutines",
        "It removes type annotations from runtime evaluation"
      ],
      correctIndex: 1,
      explanation: "By setting slots=True, the dataclass generates a class with __slots__, allocating a compact fixed-size pointer array for attributes and eliminating the 150+ byte __dict__ dictionary per instance."
    },
    {
      id: "q-py-slot-2",
      question: "What does setting 'frozen=True' on a @dataclass achieve?",
      options: [
        "It freezes the program execution until user input is received",
        "It prevents attribute reassignment after initialization and auto-generates a __hash__() method, making instances immutable and hashable",
        "It disables all descriptor lookups",
        "It writes the object directly to disk storage"
      ],
      correctIndex: 1,
      explanation: "frozen=True makes the dataclass instances immutable by overriding __setattr__ and __delattr__ to raise FrozenInstanceError, and generates an appropriate __hash__() method."
    },
    {
      id: "q-py-slot-3",
      question: "In Python's descriptor lookup order, which descriptor type takes precedence over an instance's __dict__?",
      options: [
        "Non-data descriptors (implementing only __get__)",
        "Data descriptors (implementing __set__ and/or __delete__)",
        "Static methods (@staticmethod)",
        "Module-level global variables"
      ],
      correctIndex: 1,
      explanation: "Data descriptors implement __set__ or __delete__ and have higher precedence than instance __dict__ keys during attribute access. Non-data descriptors (like regular methods) yield to keys present in instance __dict__."
    }
  ],
  badgeReward: "Memory Optimization Master",
  playgroundType: "descriptors-slots"
};

fs.writeFileSync('scratch/py_ch3.json', JSON.stringify(ch3, null, 2));
console.log('Successfully updated Chapter 3.');

// 3. UPDATE CHAPTER 5 (Lesson 5.4: Async Database Access with SQLAlchemy 2.0 Async, Alembic & Pydantic v2)
const ch5 = JSON.parse(fs.readFileSync('scratch/py_ch5.json', 'utf8'));

ch5.topics[3] = {
  id: "pydantic-validation-rfc9457",
  title: "Async Database Access & Validation: SQLAlchemy 2.0 Async, Alembic & Pydantic v2",
  subtitle: "Non-blocking PostgreSQL persistence (asyncpg), connection pooling, Alembic migrations, Pydantic v2 & RFC 9457",
  chapterId: "file-io-networking-apis",
  level: "Advanced",
  estimatedMinutes: 28,
  summary: "Master production-grade async persistence and API contracts: Connecting FastAPI to PostgreSQL using SQLAlchemy 2.0 async engine (create_async_engine and asyncpg), AsyncSession lifecycle with FastAPI dependency injection (Depends), connection pool sizing (pool_size, max_overflow), declarative models with Mapped[T], database schema migrations with Alembic (alembic revision --autogenerate), Pydantic v2 request validation, and standard RFC 9457 ProblemDetail global error handling.",
  realWorldScenarioTitle: "The Synchronous ORM Event-Loop Freeze & Untracked DB Schema Drift",
  realWorldScenarioDescription: "A fast-growing FinTech startup built a FastAPI service that handled 5,000 req/sec, but used traditional synchronous psycopg2 queries inside async route handlers. Every database query blocked the single-threaded asyncio event loop for 40ms, causing throughput to collapse to 25 req/sec and spiking API latencies to 12 seconds. Switching to SQLAlchemy 2.0 with 'asyncpg' and async connection pooling restored 4,800 req/sec throughput, while Alembic ensured zero schema drift across production Kubernetes pods.",
  mentalModelAnalogy: "Synchronous DB drivers inside an async server are like a bank teller freezing the entire customer line while walking into the basement for 5 minutes to fetch a file. Async SQLAlchemy 2.0 with asyncpg is like a pneumatic tube system: the teller drops the request in the tube, serves 50 other customers in line, and catches the result when it arrives.",
  underTheHoodNotes: [
    "Synchronous DB drivers block Python's asyncio event loop, causing all concurrent HTTP requests to stall until the network packet returns.",
    "SQLAlchemy 2.0 'create_async_engine' wraps the asyncpg driver, yielding control back to the event loop during socket read/write operations.",
    "expire_on_commit=False is mandatory in AsyncSession to prevent implicit lazy-loading I/O outside active session boundaries.",
    "Connection pooling (QueuePool) maintains reusable database connections: pool_size sets persistent sockets, max_overflow handles bursts.",
    "Alembic inspects SQLAlchemy metadata against the live database catalog to generate idempotent SQL migration files (alembic upgrade head).",
    "RFC 9457 defines standard HTTP API problem details: type, title, status, detail, and instance fields formatted in application/problem+json."
  ],
  keyTakeaways: [
    "Never run synchronous database queries (like psycopg2 or raw requests) inside async FastAPI route handlers—use asyncpg with SQLAlchemy 2.0 Async.",
    "Always set 'expire_on_commit=False' when constructing async_sessionmaker to prevent GreenletSpawn lazy-load exceptions in async code.",
    "Manage database schema changes with Alembic migrations ('alembic revision --autogenerate && alembic upgrade head') rather than manual DDL.",
    "Format global API validation and database errors according to RFC 9457 ProblemDetail for predictable client contracts."
  ],
  codeSample: {
    title: "SQLAlchemy 2.0 Async, Connection Pooling, Alembic & FastAPI Integration",
    description: "Production async PostgreSQL engine, AsyncSession dependency, declarative models, and Pydantic v2 serialization.",
    language: "python",
    code: `from typing import AsyncGenerator
from fastapi import FastAPI, Depends, HTTPException, status
from pydantic import BaseModel, EmailStr, Field
from sqlalchemy import select, String
from sqlalchemy.ext.asyncio import (
    create_async_engine, 
    AsyncSession, 
    async_sessionmaker
)
from sqlalchemy.orm import DeclarativeBase, Mapped, mapped_column

# 1. ASYNC ENGINE & CONNECTION POOLING (asyncpg)
DATABASE_URL = "postgresql+asyncpg://app_user:secret@localhost:5432/production_db"

engine = create_async_engine(
    DATABASE_URL,
    pool_size=20,           # Persistent connection pool
    max_overflow=10,        # Burst connection pool
    pool_timeout=30,        # Timeout waiting for free connection
    pool_recycle=1800,      # Recycle connections after 30 mins
    echo=False
)

# 2. ASYNC SESSION FACTORY (expire_on_commit=False prevents lazy-load errors)
AsyncSessionLocal = async_sessionmaker(
    bind=engine,
    class_=AsyncSession,
    expire_on_commit=False,
    autoflush=False
)

# 3. DECLARATIVE BASE & ORM MODEL
class Base(DeclarativeBase):
    pass

class UserAccount(Base):
    __tablename__ = "users"

    id: Mapped[int] = mapped_column(primary_key=True, autoincrement=True)
    username: Mapped[str] = mapped_column(String(50), unique=True, index=True)
    email: Mapped[str] = mapped_column(String(120), unique=True)
    is_active: Mapped[bool] = mapped_column(default=True)

# 4. PYDANTIC V2 SCHEMAS
class UserCreateRequest(BaseModel):
    username: str = Field(min_length=3, max_length=50)
    email: EmailStr

class UserResponse(BaseModel):
    id: int
    username: str
    email: str
    is_active: bool

    class Config:
        from_attributes = True

# 5. FASTAPI APP & DEPENDENCY INJECTION
app = FastAPI(title="Async High-Throughput Service")

async def get_db_session() -> AsyncGenerator[AsyncSession, None]:
    async with AsyncSessionLocal() as session:
        try:
            yield session
            await session.commit()
        except Exception:
            await session.rollback()
            raise

@app.post("/api/v1/users", response_model=UserResponse, status_code=status.HTTP_201_CREATED)
async def create_user(
    payload: UserCreateRequest,
    db: AsyncSession = Depends(get_db_session)
):
    # Check existing user non-blockingly
    stmt = select(UserAccount).where(UserAccount.email == payload.email)
    result = await db.execute(stmt)
    if result.scalar_one_or_none() is not None:
        raise HTTPException(
            status_code=status.HTTP_409_CONFLICT,
            detail=f"User with email {payload.email} already exists"
        )

    new_user = UserAccount(username=payload.username, email=payload.email)
    db.add(new_user)
    await db.flush()
    return new_user

# ALEMBIC MIGRATION WORKFLOW (CLI):
#   1. alembic init -t async migrations
#   2. alembic revision --autogenerate -m "create users table"
#   3. alembic upgrade head`
  },
  quiz: [
    {
      id: "q-py-db-1",
      question: "Why should developers use an async database driver (like asyncpg) with SQLAlchemy 2.0 Async rather than psycopg2 in FastAPI?",
      options: [
        "psycopg2 does not support SQL SELECT statements",
        "Synchronous drivers like psycopg2 block the entire asyncio event loop during network I/O, preventing other concurrent HTTP requests from executing",
        "SQLAlchemy 2.0 has deprecated all PostgreSQL support",
        "Async drivers encrypt passwords while synchronous drivers do not"
      ],
      correctIndex: 1,
      explanation: "Synchronous database drivers block Python's single thread while waiting for the database server to respond. Async drivers (asyncpg) yield execution back to the event loop, enabling thousands of concurrent requests."
    },
    {
      id: "q-py-db-2",
      question: "What is the purpose of setting 'expire_on_commit=False' on async_sessionmaker in SQLAlchemy 2.0 Async?",
      options: [
        "It prevents committed transactions from saving to disk",
        "It prevents instances from expiring after commit, which would otherwise trigger an unsupported synchronous lazy-load when accessing attributes later in async code",
        "It disables all database indexes",
        "It forces all queries to be read-only"
      ],
      correctIndex: 1,
      explanation: "By default, SQLAlchemy expires object attributes on commit. In async code, accessing an expired attribute later triggers synchronous lazy loading, which fails in an async environment unless expire_on_commit=False."
    },
    {
      id: "q-py-db-3",
      question: "Which Alembic command compares SQLAlchemy ORM models against the current database schema to generate an automated migration script?",
      options: [
        "alembic migrate --now",
        "alembic revision --autogenerate -m 'migration_name'",
        "alembic diff --save",
        "alembic sync --models"
      ],
      correctIndex: 1,
      explanation: "The command 'alembic revision --autogenerate -m ...' inspects target metadata (DeclarativeBase) against the current database catalog and generates migration upgrade() and downgrade() functions."
    }
  ],
  badgeReward: "Async Persistence Master",
  playgroundType: "async-database"
};

fs.writeFileSync('scratch/py_ch5.json', JSON.stringify(ch5, null, 2));
console.log('Successfully updated Chapter 5 with Async SQLAlchemy 2.0 and Alembic.');
