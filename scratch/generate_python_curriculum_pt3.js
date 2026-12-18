const fs = require('fs');

const ch4 = {
  id: "concurrency-gil-asyncio",
  number: 4,
  title: "Concurrency, The GIL & Modern Asyncio",
  subtitle: "CPython thread state, Python 3.13 free-threaded nogil, and structured Asyncio TaskGroups",
  description: "Demystify concurrent execution in Python: The Global Interpreter Lock (GIL), CPU vs I/O bound trade-offs, Python 3.13 free-threaded experimental nogil runtime (PEP 703), and high-concurrency asynchronous I/O with TaskGroups.",
  level: "Advanced",
  iconName: "Zap",
  color: "#f59e0b",
  gradient: "from-amber-400 to-red-500",
  topics: [
    {
      id: "gil-threading-multiprocessing",
      title: "The Global Interpreter Lock (GIL), Threading vs Multiprocessing",
      subtitle: "Why threads cannot run CPU bytecode in parallel and multiprocessing IPC mechanics",
      chapterId: "concurrency-gil-asyncio",
      level: "Advanced",
      estimatedMinutes: 24,
      summary: "Understand the most debated mechanism in CPython: The Global Interpreter Lock (GIL). Why standard Python threads cannot achieve multi-core parallelism on CPU-bound tasks, how the GIL releases during I/O and C-extensions, and when to scale across cores using multiprocessing and ProcessPoolExecutor.",
      realWorldScenarioTitle: "The Multi-Threaded Video Transcoder That Ran Slower on 16 Cores",
      realWorldScenarioDescription: "A developer tried speeding up a CPU-heavy image resizing algorithm by spawning 16 threading.Thread instances on a 16-core Xeon server. Instead of a 16x speedup, execution time increased by 40% due to aggressive GIL contention and thread context-switching overhead. Switching to ProcessPoolExecutor yielded an immediate 14.8x parallel speedup.",
      mentalModelAnalogy: "The GIL is a single microphone on a stage: 16 actors (threads) can stand on stage together, but only the actor holding the microphone can speak (execute bytecode) at any given moment. Multiprocessing is giving each actor their own private auditorium with their own microphone.",
      underTheHoodNotes: [
        "The GIL is a mutual exclusion lock protecting CPython's internal memory management (specifically ob_refcnt) from thread race conditions.",
        "CPython checks thread switching every 5 milliseconds (sys.getswitchinterval()); if another thread requests the lock, the active thread yields.",
        "For I/O operations (file reads, socket waits, time.sleep()) and C-extensions (NumPy, Cython), CPython explicitly releases the GIL (Py_BEGIN_ALLOW_THREADS).",
        "Threading is ideal for I/O-bound concurrency (thousands of network calls); Multiprocessing is mandatory for CPU-bound parallelism (math, encoding).",
        "Multiprocessing bypasses the GIL by spawning isolated OS processes with independent PyObject heaps, exchanging data via IPC (pipes, queues, pickled payloads)."
      ],
      keyTakeaways: [
        "Never use standard Python threading for CPU-heavy mathematical computations; it only introduces GIL context-switching overhead.",
        "Use concurrent.futures.ThreadPoolExecutor for I/O-bound tasks; use ProcessPoolExecutor for CPU-bound tasks.",
        "CPython releases the GIL during heavy NumPy / C-extension computations, allowing true C-level multi-threading.",
        "Minimize data serialization overhead between multiprocessing workers by using shared memory (multiprocessing.shared_memory)."
      ],
      codeSample: {
        title: "Benchmarking CPU-Bound Workload: Single-Thread vs Multi-Thread vs Multiprocessing",
        description: "Contrasting GIL contention with true multi-process parallel execution.",
        language: "python",
        code: `import time
from concurrent.futures import ThreadPoolExecutor, ProcessPoolExecutor

def cpu_heavy_hash(n: int) -> int:
    """Simulates CPU-bound task."""
    count = 0
    for i in range(n):
        count += (i ^ (i >> 2))
    return count

if __name__ == '__main__':
    iterations = [8_000_000] * 4

    # 1. ThreadPoolExecutor (Contends for single GIL!)
    start = time.perf_counter()
    with ThreadPoolExecutor(max_workers=4) as executor:
        results = list(executor.map(cpu_heavy_hash, iterations))
    thread_time = time.perf_counter() - start
    print(f"Threads (Contending for GIL): {thread_time:.3f}s")

    # 2. ProcessPoolExecutor (Bypasses GIL on multiple cores!)
    start = time.perf_counter()
    with ProcessPoolExecutor(max_workers=4) as executor:
        results = list(executor.map(cpu_heavy_hash, iterations))
    process_time = time.perf_counter() - start
    print(f"Processes (True Multi-Core):  {process_time:.3f}s ({thread_time / process_time:.1f}x speedup!)")`
      },
      quiz: [
        {
          id: "q-py-gil-1",
          question: "What is the primary technical reason the GIL exists in CPython?",
          options: [
            "To prevent Python code from using too much RAM",
            "To protect CPython's internal memory structures and reference counting (ob_refcnt) from multi-threaded race conditions without fine-grained lock overhead",
            "To enforce indentation rules",
            "To allow Python to run on older 16-bit CPUs"
          ],
          correctIndex: 1,
          explanation: "CPython uses reference counting for memory management. Without the GIL, every single reference count increment and decrement across all objects would require atomic operations or fine-grained locks, crippling single-threaded performance."
        },
        {
          id: "q-py-gil-2",
          question: "When does CPython automatically release the GIL?",
          options: [
            "Never, the GIL is locked until the program exits",
            "During blocking I/O operations (file/network operations) and within C-extensions that explicitly invoke Py_BEGIN_ALLOW_THREADS",
            "Only when executing list comprehensions",
            "Every 100 milliseconds"
          ],
          correctIndex: 1,
          explanation: "CPython explicitly drops the GIL before making blocking operating system calls (socket reads, disk writes) and allows C-extensions (like NumPy and PyTorch) to release the lock while running compute loops."
        },
        {
          id: "q-py-gil-3",
          question: "Which concurrency model should you choose to parallelize an image processing task across 8 CPU cores?",
          options: [
            "asyncio coroutines",
            "threading.Thread",
            "concurrent.futures.ProcessPoolExecutor (Multiprocessing)",
            "generator pipelines"
          ],
          correctIndex: 2,
          explanation: "ProcessPoolExecutor spawns separate operating system processes, each with its own CPython interpreter and memory space, allowing all 8 cores to compute in parallel without GIL serialization."
        }
      ],
      badgeReward: "GIL Concurrency Specialist",
      playgroundType: "gil-contention"
    },
    {
      id: "python313-nogil-freethreaded",
      title: "Python 3.13 Free-Threaded Python (PEP 703 nogil)",
      subtitle: "Biased reference counting, mimalloc thread-safe allocator and immortal objects",
      chapterId: "concurrency-gil-asyncio",
      level: "Masterclass",
      estimatedMinutes: 24,
      summary: "Explore the most significant milestone in Python's 30-year history: Python 3.13 Free-Threaded Mode (PEP 703). Understand how CPython can now be compiled with '--disable-gil', replacing the global lock with biased reference counting, mimalloc thread-local memory pools, and QSBR deferred reference updates.",
      realWorldScenarioTitle: "The High-Performance AI Inference Service on Free-Threaded Python 3.13",
      realWorldScenarioDescription: "An AI company deployed an LLM token generation engine serving thousands of simultaneous requests. In Python 3.12, multi-threaded token generation was bottlenecked by the GIL, forcing complex multi-process IPC. Running on Python 3.13 Free-Threaded ('python3.13t') scaled token throughput linearly across 32 CPU threads in a single process.",
      mentalModelAnalogy: "If legacy Python was a highway with a single tollbooth (GIL) where all cars had to stop, Free-Threaded Python 3.13 replaces the tollbooth with open electronic tolling: Every car drives simultaneously at 120 km/h in its own lane.",
      underTheHoodNotes: [
        "PEP 703 was accepted as an experimental build target in Python 3.13 ('python3.13t'), with the goal of making free-threading default in future releases.",
        "Biased Reference Counting: Objects owned by a single thread use non-atomic fast reference updates; multi-threaded shared objects transition to thread-safe atomic operations.",
        "Immortal Objects (PEP 683): Core singletons (None, True, False, small ints) have immutable reference counts, eliminating atomic contention across threads entirely.",
        "Mimalloc: Free-threaded CPython integrates Microsoft's high-performance thread-safe mimalloc memory allocator.",
        "Thread-safe collections: Dict and list operations utilize internal fine-grained mutexes to prevent memory corruption during concurrent mutations."
      ],
      keyTakeaways: [
        "Python 3.13 introduces the official free-threaded build ('python3.13t') where the GIL is completely disabled.",
        "Free-threading unlocks true multi-core parallel execution for standard Python threads.",
        "Immortal objects (None, True, common strings) never mutate their reference counts, preventing cache invalidation across cores.",
        "Verify third-party C-extensions for nogil compatibility before running in free-threaded mode."
      ],
      codeSample: {
        title: "Testing True Multi-Core Thread Parallelism in Python 3.13t",
        description: "Detecting free-threaded status and verifying multi-threaded CPU speedup.",
        language: "python",
        code: `import sys
import sysconfig
import time
from concurrent.futures import ThreadPoolExecutor

# 1. Checking Free-Threaded / Nogil Build Status
is_gil_disabled = hasattr(sys, "_is_gil_enabled") and not sys._is_gil_enabled()
status = "🚀 FREE-THREADED (GIL Disabled)" if is_gil_disabled else "🔒 Standard GIL Active"
print(f"CPython Execution Mode: {status}")
print(f"Python Version: {sys.version}")

def compute_parallel_slice(iterations: int) -> int:
    acc = 0
    for i in range(iterations):
        acc += (i % 7)
    return acc

# 2. Benchmarking multi-threading across 4 threads
count = 15_000_000
start = time.perf_counter()

with ThreadPoolExecutor(max_workers=4) as executor:
    results = list(executor.map(compute_parallel_slice, [count] * 4))

elapsed = time.perf_counter() - start
print(f"\\nExecution time (4 Threads): {elapsed:.3f}s")
if is_gil_disabled:
    print("✨ Verified: Running on all 4 CPU cores in parallel with ZERO GIL contention!")`
      },
      quiz: [
        {
          id: "q-py-nogil-1",
          question: "Which PEP introduced the Free-Threaded (No-GIL) implementation into CPython 3.13?",
          options: [
            "PEP 8",
            "PEP 703 (Making the Global Interpreter Lock Optional in CPython)",
            "PEP 484",
            "PEP 572"
          ],
          correctIndex: 1,
          explanation: "PEP 703, authored by Sam Gross, proposed making the GIL optional in CPython, landing as an official experimental build target in Python 3.13."
        },
        {
          id: "q-py-nogil-2",
          question: "What is 'Biased Reference Counting' in free-threaded Python 3.13?",
          options: [
            "A system that only counts positive numbers",
            "An optimization where objects owned by a single thread use fast non-atomic reference count operations, only using atomic operations when shared across threads",
            "A method to delete all references randomly",
            "A feature exclusive to Windows"
          ],
          correctIndex: 1,
          explanation: "Atomic operations on modern CPUs incur memory bus lock overhead. Biased reference counting preserves fast, non-atomic reference counting for thread-local objects, shifting to atomic CAS instructions only when an object is shared across threads."
        },
        {
          id: "q-py-nogil-3",
          question: "What are 'Immortal Objects' (PEP 683) in modern Python?",
          options: [
            "Objects that live in external database files",
            "Objects whose reference counts are pinned and never incremented or decremented, avoiding multi-core CPU cache-line bouncing",
            "Objects that cannot be deleted by the user",
            "A type of generator"
          ],
          correctIndex: 1,
          explanation: "Immortal objects have their reference count field set to a sentinel value that never changes. Threads can read singletons like None or True across hundreds of CPU cores without dirtying CPU L1/L2 cache lines."
        }
      ],
      badgeReward: "Nogil Pioneer",
      playgroundType: "nogil-matrix"
    },
    {
      id: "asyncio-event-loop-coroutines",
      title: "Asyncio Event Loop Architecture: Coroutines, Tasks & Futures",
      subtitle: "The epoll/kqueue selector loop, cooperative yielding, async/await and non-blocking I/O",
      chapterId: "concurrency-gil-asyncio",
      level: "Intermediate",
      estimatedMinutes: 24,
      summary: "Understand single-threaded asynchronous concurrency: How the asyncio event loop uses OS selectors (epoll on Linux, kqueue on macOS, I/O Completion Ports on Windows) to manage tens of thousands of concurrent network connections using coroutines, Tasks, and Futures.",
      realWorldScenarioTitle: "The Thread Exhaustion Crisis vs 50,000 WebSocket Connections",
      realWorldScenarioDescription: "A real-time crypto trading platform allocated one OS thread per client connection. At 4,000 users, the server ran out of memory (stack memory exhaustion) and kernel thread limits. Migrating to Asyncio allowed a single Python process to maintain 50,000 active concurrent WebSocket connections with only 120MB of RAM.",
      mentalModelAnalogy: "A multi-threaded server is 50 waiters for 50 tables (expensive and mostly waiting). An asyncio event loop is a single master chef: He checks which pot is boiling, stirs it, checks the next order, and never stands still while the water boils.",
      underTheHoodNotes: [
        "A coroutine is a function defined with 'async def'; calling it returns a coroutine object that does NOT execute until awaited or scheduled as a Task.",
        "The event loop is a while loop running select.select() / epoll: It sleeps until the OS notifies it that a network socket is readable or writable.",
        "asyncio.create_task(coro) wraps a coroutine into an asyncio.Task, registering it onto the event loop's active run queue immediately.",
        "Never run blocking synchronous code (time.sleep(), requests.get()) directly inside a coroutine; it freezes the entire event loop for all tasks. Use asyncio.to_thread().",
        "await passes control back to the event loop, allowing other scheduled tasks to run while the awaited I/O completes."
      ],
      keyTakeaways: [
        "Use Asyncio for high-concurrency network I/O (WebSockets, microservice gateways, API aggregators).",
        "Never block the event loop with synchronous calls; offload blocking operations with asyncio.to_thread(func).",
        "Use asyncio.create_task() to schedule background tasks concurrently without awaiting them immediately.",
        "await is a cooperative yield point: tasks switch only when an awaitable yields control."
      ],
      codeSample: {
        title: "Asyncio Concurrent Network Scraping & Thread Offloading",
        description: "Scheduling tasks with create_task, gathering results, and offloading blocking functions.",
        language: "python",
        code: `import asyncio
import time

async def fetch_stock_ticker(symbol: str, delay: float) -> dict:
    """Asynchronous non-blocking network simulation."""
    print(f"📡 Fetching quote for {symbol}...")
    await asyncio.sleep(delay) # Cooperative non-blocking sleep!
    price = 150.0 + (len(symbol) * 12.3)
    return {"symbol": symbol, "price": round(price, 2)}

def blocking_cpu_hash():
    """Synchronous blocking function (cannot be awaited directly)."""
    time.sleep(0.5) # Simulates heavy crypto hashing
    return "HASH_99182"

async def main():
    start = time.perf_counter()

    # 1. Schedule multiple coroutines concurrently as Tasks
    task_a = asyncio.create_task(fetch_stock_ticker("AAPL", 0.4))
    task_b = asyncio.create_task(fetch_stock_ticker("GOOGL", 0.3))
    task_c = asyncio.create_task(fetch_stock_ticker("MSFT", 0.5))

    # 2. Offload blocking synchronous code to background thread pool
    hash_task = asyncio.create_task(asyncio.to_thread(blocking_cpu_hash))

    # Wait for all tasks to complete concurrently
    quotes = await asyncio.gather(task_a, task_b, task_c)
    hash_result = await hash_task

    total_time = time.perf_counter() - start
    print(f"\\n✅ Completed all 4 operations in {total_time:.2f}s (Concurrent, not sequential!)")
    for q in quotes:
        print(f"  - {q['symbol']}: \${q['price']}")
    print(f"  - Background Hash: {hash_result}")

if __name__ == "__main__":
    asyncio.run(main())`
      },
      quiz: [
        {
          id: "q-py-async-1",
          question: "What happens if you execute 'time.sleep(5)' inside an async coroutine?",
          options: [
            "It only sleeps the current task while other tasks continue running",
            "It blocks the entire OS thread running the event loop, freezing ALL other concurrent tasks for 5 seconds",
            "It raises a RuntimeError",
            "It automatically converts to asyncio.sleep"
          ],
          correctIndex: 1,
          explanation: "The asyncio event loop runs on a single thread. Calling a blocking synchronous function like time.sleep() freezes the thread, preventing the event loop from servicing any other tasks until the sleep completes."
        },
        {
          id: "q-py-async-2",
          question: "How should you safely execute a blocking synchronous library (like requests.get) from within an asyncio program?",
          options: [
            "Call it directly with await requests.get()",
            "Use 'await asyncio.to_thread(requests.get, url)' to offload it to a background worker thread",
            "Wrap it in a try-except block",
            "Synchronous libraries cannot be used with Python"
          ],
          correctIndex: 1,
          explanation: "asyncio.to_thread() runs the blocking function in a separate ThreadPoolExecutor thread, returning an awaitable coroutine so the main event loop remains free to process I/O."
        },
        {
          id: "q-py-async-3",
          question: "What does calling 'asyncio.create_task(my_coro())' do?",
          options: [
            "It immediately pauses the current function",
            "It packages the coroutine into a Task and schedules it on the event loop to run concurrently in the background",
            "It compiles the coroutine to C++",
            "It creates a new OS process"
          ],
          correctIndex: 1,
          explanation: "create_task() wraps a coroutine in an asyncio.Task object, registering it with the active event loop so it begins executing concurrently on the next loop iteration without needing an immediate await."
        }
      ],
      badgeReward: "Asyncio Maestro",
      playgroundType: "async-event-loop"
    },
    {
      id: "asyncio-taskgroups-structured",
      title: "Modern Asyncio: TaskGroups, ExceptionGroups & ContextVars",
      subtitle: "Structured concurrency (PEP 654/655), clean cancellation and task-local context isolation",
      chapterId: "concurrency-gil-asyncio",
      level: "Advanced",
      estimatedMinutes: 24,
      summary: "Master modern structured concurrency introduced in Python 3.11+: The asyncio.TaskGroup context manager, why it replaces asyncio.gather, managing multi-exception failures with ExceptionGroup and 'except*' syntax, and thread-safe task-local storage using ContextVars.",
      realWorldScenarioTitle: "The Orphaned Background Task Leak & Partial Failure Disaster",
      realWorldScenarioDescription: "A microservice gathered 5 tasks with asyncio.gather(). When Task 2 failed with a payment error, Tasks 3, 4, and 5 continued running as orphaned background tasks, debiting inventory and sending confirmation emails for a failed transaction. Migrating to asyncio.TaskGroup ensured that when one task failed, all sibling tasks were immediately cancelled.",
      mentalModelAnalogy: "Structured concurrency is like a tour bus: All passengers (tasks) enter through the front door (async with TaskGroup). The bus never drives off until every single passenger has either returned or accounted for. If a passenger gets lost, all others are safely escorted back.",
      underTheHoodNotes: [
        "asyncio.TaskGroup guarantees that no task escapes the scope of the 'async with' block; all spawned tasks are awaited before exiting.",
        "If any task inside a TaskGroup raises an exception, the remaining active tasks are immediately sent a CancelledError.",
        "Multiple exceptions raised simultaneously by sibling tasks are bundled into an ExceptionGroup (PEP 654).",
        "Python 3.11 introduced 'except* ErrorType:' syntax to selectively catch specific exception types from within an ExceptionGroup.",
        "contextvars.ContextVar provides asynchronous task-local storage that correctly propagates down child tasks without thread-safety collisions."
      ],
      keyTakeaways: [
        "Always prefer 'async with asyncio.TaskGroup()' over legacy asyncio.gather() for modern Python 3.11+ code.",
        "TaskGroup guarantees zero orphaned tasks: failure in one task automatically cancels its siblings.",
        "Use 'except* SpecificError:' to handle individual exception types out of concurrent ExceptionGroups.",
        "Use ContextVars for request-scoped correlation IDs and user authentication contexts in async web apps."
      ],
      codeSample: {
        title: "Structured Concurrency with TaskGroups & ExceptionGroup Handling",
        description: "Coordinating concurrent child tasks with automatic cancellation and except* syntax.",
        language: "python",
        code: `import asyncio
import contextvars

# 1. Task-local Context Variable (Propagates cleanly down async calls)
request_id_ctx = contextvars.ContextVar("request_id", default="UNKNOWN_REQ")

async def process_subtask(name: str, delay: float, fail: bool = False):
    req_id = request_id_ctx.get()
    print(f"[{req_id}] Starting {name}...")
    await asyncio.sleep(delay)
    if fail:
        raise ValueError(f"Task {name} suffered fatal validation error!")
    print(f"[{req_id}] ✅ Finished {name}")
    return f"Result_{name}"

async def main():
    request_id_ctx.set("REQ_4821")

    # 2. Modern Structured Concurrency: TaskGroup
    try:
        async with asyncio.TaskGroup() as tg:
            task1 = tg.create_task(process_subtask("Service_A", 0.2))
            task2 = tg.create_task(process_subtask("Service_B", 0.4, fail=True))
            task3 = tg.create_task(process_subtask("Service_C", 0.8)) # Auto-cancelled when B fails!

    except* ValueError as eg:
        # Python 3.11+ except* syntax catches exceptions inside ExceptionGroup!
        print(f"\\n⚠️ Caught ExceptionGroup containing ValueErrors: {eg.exceptions}")
        print("Note: Service_C was automatically cancelled safely without leaving orphaned tasks!")

if __name__ == "__main__":
    asyncio.run(main())`
      },
      quiz: [
        {
          id: "q-py-tg-1",
          question: "What is the primary advantage of 'async with asyncio.TaskGroup()' over 'asyncio.gather()'?",
          options: [
            "TaskGroup runs on multiple CPU cores",
            "It guarantees structured concurrency: if any task raises an exception, all other active tasks in the group are immediately cancelled and awaited",
            "TaskGroup does not support exceptions",
            "It is 100x faster than gather"
          ],
          correctIndex: 1,
          explanation: "TaskGroup (introduced in Python 3.11) enforces structured concurrency. If a task fails, TaskGroup automatically cancels all remaining running sibling tasks, preventing orphaned tasks and partial failure state corruption."
        },
        {
          id: "q-py-tg-2",
          question: "How does Python 3.11+ handle catching specific exception types from an ExceptionGroup raised by a TaskGroup?",
          options: [
            "Using standard try-except",
            "Using the new 'except* ExceptionType:' syntax",
            "By inspecting sys.last_exception",
            "ExceptionGroups cannot be caught"
          ],
          correctIndex: 1,
          explanation: "PEP 654 introduced 'except* Type:' syntax to allow selective matching and handling of specific exception subtypes embedded within an ExceptionGroup, allowing other unhandled types to propagate."
        },
        {
          id: "q-py-tg-3",
          question: "Why should you use 'contextvars.ContextVar' instead of threading.local in an asyncio application?",
          options: [
            "threading.local is deprecated",
            "Because in asyncio, multiple concurrent tasks share the same single OS thread, meaning threading.local would corrupt data across tasks",
            "ContextVar runs in the kernel",
            "ContextVar encrypts memory"
          ],
          correctIndex: 1,
          explanation: "Because thousands of asyncio tasks run cooperatively on the same OS thread, threading.local data would be shared and overwritten by all tasks. ContextVar tracks state per asynchronous task context."
        }
      ],
      badgeReward: "Structured Concurrency Titan",
      playgroundType: "taskgroup-monitor"
    }
  ]
};

console.log('Chapter 4 compiled.');
fs.writeFileSync('C:/Users/susmi/Downloads/edxpro/scratch/py_ch4.json', JSON.stringify(ch4, null, 2));
