const fs = require('fs');

const ch6 = {
  id: "data-engineering-vectorization-perf",
  number: 6,
  title: "Data Engineering, Vectorization & High-Performance Python",
  subtitle: "NumPy strides, Polars & Arrow columnar engine, Rust PyO3 extensions and memory profiling",
  description: "Accelerate Python beyond interpreter limits: NumPy memory strides and SIMD CPU vectorization, Apache Arrow columnar processing with Polars, writing compiled Rust extensions using PyO3, and diagnosing performance bottlenecks with cProfile and tracemalloc.",
  level: "Masterclass",
  iconName: "Binary",
  color: "#eab308",
  gradient: "from-yellow-500 to-amber-700",
  topics: [
    {
      id: "numpy-strides-vectorization",
      title: "NumPy Memory Strides, Broadcasting & SIMD Vectorization",
      subtitle: "Contiguous C vs Fortran layouts, broadcasting algebra, and eliminating Python loop overhead",
      chapterId: "data-engineering-vectorization-perf",
      level: "Advanced",
      estimatedMinutes: 24,
      summary: "Understand why NumPy is fast: Contiguous raw memory buffers (ndarrays), memory strides, broadcasting dimensions without copying data, and leveraging CPU SIMD vector instructions to achieve 100x speedups over pure Python loops.",
      realWorldScenarioTitle: "The 30-Minute Financial Monte Carlo Simulation Slashed to 1.8 Seconds",
      realWorldScenarioDescription: "A quantitative finance model calculated 50 million stock price paths using nested pure Python 'for' loops, taking 32 minutes of single-core grinding. Vectorizing the calculation into NumPy arrays with broadcasting dropped execution time to 1.8 seconds, utilizing vectorized AVX-512 CPU registers.",
      mentalModelAnalogy: "A Python loop is a clerk stamping 1,000 envelopes one by one with a hand stamp. NumPy vectorization is an industrial printing press that stamps 64 envelopes simultaneously in a single stroke (SIMD).",
      underTheHoodNotes: [
        "A NumPy array is a continuous C-level block of memory; it does not store individual PyObject headers for each number.",
        "strides attribute defines how many bytes the CPU must step in memory to advance to the next element along each dimension.",
        "Broadcasting aligns array shapes with zero memory copying: it sets the stride of size-1 dimensions to 0 so the same memory address is re-read.",
        "SIMD (Single Instruction Multiple Data): Modern x86 and ARM CPUs execute arithmetic operations across 4 to 16 floating-point numbers in a single clock cycle.",
        "Reshaping and transposing (arr.T) return zero-copy views by modifying strides; flattening (arr.flatten()) forces a memory copy."
      ],
      keyTakeaways: [
        "Never iterate over NumPy arrays using Python for-loops; express operations as whole-array vectorized expressions.",
        "Broadcasting rules: Dimensions match if they are equal, or if one of them is 1.",
        "Use arr.reshape() and arr.T for instant O(1) views without duplicating memory buffers.",
        "Use in-place operations (arr += 5) to reuse existing memory buffers and avoid allocating temporary arrays."
      ],
      codeSample: {
        title: "Benchmarking Pure Python Loops vs Vectorized NumPy & Strides Inspection",
        description: "Contrasting Python loop overhead with vectorized SIMD array math.",
        language: "python",
        code: `import numpy as np
import time

# 1. Inspecting Memory Strides & Zero-Copy Views
matrix = np.arange(12, dtype=np.int32).reshape((3, 4))
print(f"Matrix Shape: {matrix.shape}")
print(f"Memory Strides (Bytes per step): {matrix.strides}") # (16 bytes per row, 4 bytes per col)

# 2. Performance Comparison: Python List Loop vs Vectorized NumPy
size = 5_000_000

# Pure Python Loop
py_list = list(range(size))
start = time.perf_counter()
py_result = [x * 2.5 + 1.0 for x in py_list]
py_time = time.perf_counter() - start

# Vectorized NumPy (SIMD C-speed)
np_array = np.arange(size, dtype=np.float64)
start = time.perf_counter()
np_result = np_array * 2.5 + 1.0 # Executed at hardware level!
np_time = time.perf_counter() - start

print(f"\\nPure Python loop time: {py_time:.4f}s")
print(f"Vectorized NumPy time:  {np_time:.4f}s ({py_time / np_time:.1f}x speedup!)")`
      },
      quiz: [
        {
          id: "q-py-num-1",
          question: "Why is a vectorized NumPy operation vastly faster than a standard Python 'for' loop?",
          options: [
            "NumPy runs in the cloud",
            "NumPy stores raw C primitive values in contiguous memory buffers without PyObject wrapper overhead, utilizing CPU SIMD vector instructions",
            "NumPy disables type checking completely",
            "Python loops are deliberately slowed down by the OS"
          ],
          correctIndex: 1,
          explanation: "NumPy arrays store raw homogeneous C data types without 28-byte PyObject headers. Operations execute in compiled C loops that modern CPUs optimize with SIMD vector registers."
        },
        {
          id: "q-py-num-2",
          question: "How does NumPy implement 'broadcasting' between a (3, 4) matrix and a (1, 4) row vector without duplicating data in memory?",
          options: [
            "By setting the stride of the size-1 dimension to 0 bytes, so the same memory row is repeatedly accessed",
            "By writing temporary files to disk",
            "By creating 3 copies of the row vector",
            "By using multithreading"
          ],
          correctIndex: 0,
          explanation: "NumPy broadcasting avoids memory allocation by setting the byte stride of the broadcast dimension to 0, causing the CPU pointer to re-read the exact same row memory without copying."
        },
        {
          id: "q-py-num-3",
          question: "What is the difference between 'arr.ravel()' and 'arr.flatten()' in NumPy?",
          options: [
            "ravel() returns a 1D array view without copying memory whenever possible; flatten() always creates a brand new copy",
            "flatten() is faster than ravel()",
            "ravel() only works on 2D arrays",
            "There is no difference"
          ],
          correctIndex: 0,
          explanation: "arr.ravel() returns a zero-copy contiguous 1D view whenever memory strides permit, whereas arr.flatten() always allocates a fresh new array and copies the data."
        }
      ],
      badgeReward: "Vectorization Alchemist",
      playgroundType: "numpy-strides"
    },
    {
      id: "polars-arrow-lazy-frames",
      title: "Polars & Apache Arrow: Columnar Memory & Lazy Evaluation",
      subtitle: "Why Polars outperforms Pandas, Apache Arrow memory spec and multi-core query optimization",
      chapterId: "data-engineering-vectorization-perf",
      level: "Masterclass",
      estimatedMinutes: 24,
      summary: "Master next-generation data engineering: Why Polars outperforms legacy Pandas by 10x-50x. Learn how the Apache Arrow columnar memory format minimizes CPU cache misses, and how Polars LazyFrame query optimization fuses predicates and projections before execution.",
      realWorldScenarioTitle: "The 20GB Pandas CSV Processing Outage",
      realWorldScenarioDescription: "A data pipeline failed every night because Pandas required 5x-10x the CSV file size in RAM, causing a 20GB CSV to exhaust 64GB of server memory. Migrating to Polars LazyFrame allowed streaming the dataset on all CPU cores simultaneously, completing in 14 seconds with only 2GB of peak RAM.",
      mentalModelAnalogy: "Pandas is an eager grocery shopper: You buy every single item in the store immediately and haul it home. Polars LazyFrame is a smart delivery planner: It inspects your recipe first, crosses off 90% of unneeded aisles, and delivers only the exact chopped ingredients you need.",
      underTheHoodNotes: [
        "Apache Arrow defines a standardized, language-agnostic columnar memory format designed for zero-copy sharing across Python, Rust, and C++.",
        "Columnar layouts drastically improve CPU cache hit rates for analytics queries (calculating column sums scans contiguous floats).",
        "Polars is written from scratch in Rust, leveraging Rayon for automatic multi-core parallelism across all available CPU threads.",
        "Lazy Evaluation (pl.scan_csv()): Polars builds an Abstract Syntax Tree (logical plan) and optimizes it (predicate pushdown, projection pushdown) before executing.",
        "Predicate pushdown filters rows at the file scanner level, preventing unnecessary disk I/O from ever loading into RAM."
      ],
      keyTakeaways: [
        "Use Polars instead of Pandas for modern data analysis and ETL pipelines.",
        "Always start with lazy queries ('pl.scan_parquet()' or 'pl.scan_csv()') and finalize with '.collect()'.",
        "Polars automatically utilizes all CPU cores in parallel without manual multiprocessing or threading code.",
        "Apache Arrow enables zero-copy data exchange with PyTorch, DuckDB, and Parquet files."
      ],
      codeSample: {
        title: "High-Performance Data Analysis with Polars LazyFrames",
        description: "Executing optimized multi-core queries with predicate pushdown and aggregations.",
        language: "python",
        code: `import polars as pl
import time

# 1. Creating Sample Dataset
data = {
    "user_id": [f"usr_{i%1000}" for i in range(100_000)],
    "amount": [(i * 3.5) % 500 for i in range(100_000)],
    "status": ["COMPLETED" if i % 3 != 0 else "FAILED" for i in range(100_000)],
    "country": ["IND" if i % 2 == 0 else "USA" for i in range(100_000)]
}

df = pl.DataFrame(data)

# 2. Polars Lazy Query Pipeline (Optimized logical execution plan)
start = time.perf_counter()

query = (
    df.lazy()
    # Predicate Pushdown: Filter out failed transactions early
    .filter(pl.col("status") == "COMPLETED")
    # Projection Pushdown: Only keep necessary columns
    .select(["country", "amount"])
    # Multi-core Parallel GroupBy Aggregation
    .group_by("country")
    .agg([
        pl.col("amount").sum().alias("total_volume"),
        pl.col("amount").mean().alias("avg_transaction"),
        pl.col("amount").count().alias("transaction_count")
    ])
)

# Inspect the optimized query plan
print("Logical Query Plan:")
print(query.explain())

# Execute the query across all CPU cores
result = query.collect()
elapsed = time.perf_counter() - start

print(f"\\nQuery completed in {elapsed*1000:.2f}ms across 100,000 records:")
print(result)`
      },
      quiz: [
        {
          id: "q-py-pol-1",
          question: "What is 'Predicate Pushdown' in Polars LazyFrames?",
          options: [
            "A way to sort data in descending order",
            "An optimization that moves filter conditions as close to the data source as possible, reducing the volume of data loaded into memory",
            "A security encryption technique",
            "A method to delete empty rows"
          ],
          correctIndex: 1,
          explanation: "Predicate pushdown inspects filter conditions (e.g. status == 'COMPLETED') and pushes them down to the file reader, ensuring that non-matching rows are never loaded into RAM."
        },
        {
          id: "q-py-pol-2",
          question: "How does the Apache Arrow columnar memory format differ from standard row-oriented data structures?",
          options: [
            "Arrow only works on GPUs",
            "It stores all values for a single column contiguously in memory, maximizing CPU cache locality for vector operations and aggregations",
            "It encrypts all strings with SHA-256",
            "It stores data as JSON files"
          ],
          correctIndex: 1,
          explanation: "In columnar formats like Apache Arrow, all values in a column are stored in adjacent memory addresses. When computing sums, averages, or filters on that column, the CPU prefetcher streams data with maximum cache efficiency."
        },
        {
          id: "q-py-pol-3",
          question: "What programming language powers the core engine of Polars?",
          options: [
            "C++",
            "Java",
            "Rust",
            "Go"
          ],
          correctIndex: 2,
          explanation: "Polars is implemented from the ground up in Rust, utilizing Rust's memory safety, concurrency guarantees, and the Rayon work-stealing parallelism library."
        }
      ],
      badgeReward: "Columnar Analytics Champion",
      playgroundType: "polars-query"
    },
    {
      id: "pyo3-rust-cffi-extensions",
      title: "Extending Python with Rust (PyO3) & C Foreign Function Interface",
      subtitle: "Building compiled binary extensions, PyO3 bindings, and ctypes/CFFI bridging",
      chapterId: "data-engineering-vectorization-perf",
      level: "Masterclass",
      estimatedMinutes: 24,
      summary: "Eliminate Python performance bottlenecks permanently by extending with compiled languages: Writing blazing fast Rust extensions using PyO3 and maturin, passing native buffers without copying, and calling C libraries directly using ctypes and CFFI.",
      realWorldScenarioTitle: "The Cryptographic Hashing Bottleneck Fixed by PyO3 Rust",
      realWorldScenarioDescription: "A custom biometric hashing algorithm written in Python took 140ms per verification, stalling an identity verification service. Rewriting the core hashing loop in 40 lines of Rust with PyO3 bindings and compiling with maturin dropped latency to 0.4ms (a 350x speedup).",
      mentalModelAnalogy: "Python is the master architect who designs the floorplan and communicates with clients. Rust and C are the precision robotic welders: When heavy steel beams need welding at nanosecond speed, the architect delegates to the robot.",
      underTheHoodNotes: [
        "PyO3 provides Rust bindings for Python's C-API, generating safe native shared libraries (.so / .pyd) with zero runtime dependencies.",
        "Maturin manages the build and packaging lifecycle, compiling Rust crates into standard Python wheels (PEP 517).",
        "ctypes allows calling compiled C shared libraries (.dll / .so) dynamically using libffi with pure Python code.",
        "In PyO3, Rust functions can release the Python GIL with 'py.allow_threads(|| { ... })', achieving true multi-core parallel computation.",
        "Major Python libraries (Pydantic v2, Ruff, Polars, Cryptography) are now powered by Rust extensions."
      ],
      keyTakeaways: [
        "Use Rust + PyO3 as the modern replacement for C/C++ extensions; Rust provides bare-metal C speed with compile-time memory safety.",
        "Use 'maturin develop' for instant iterative compilation of Rust code into your local Python virtual environment.",
        "Release the GIL inside Rust compute loops to achieve true parallel multi-core performance.",
        "Use ctypes for quick, zero-compilation wrappers around existing system C libraries."
      ],
      codeSample: {
        title: "Calling Native C Libraries with ctypes & PyO3 Architecture",
        description: "Interfacing Python with native C libraries and inspecting PyO3 patterns.",
        language: "python",
        code: `import ctypes
import math
import time

# 1. Interfacing with Native C Standard Library via ctypes
libc = ctypes.CDLL(None) if hasattr(ctypes, "CDLL") else None

if libc and hasattr(libc, "sin"):
    # Configure C argument and return types
    libc.sin.argtypes = [ctypes.c_double]
    libc.sin.restype = ctypes.c_double

    c_result = libc.sin(1.5707963) # sin(pi/2) ~ 1.0
    print(f"Native C libc.sin(pi/2) result: {c_result:.6f}")

# 2. PyO3 Rust Extension Example (Conceptual Rust Source):
# #[pyfunction]
# fn fast_compute(numbers: Vec<f64>) -> PyResult<f64> {
#     Ok(numbers.par_iter().sum()) // Parallel Rayon computation in Rust!
# }
# #[pymodule]
# fn rust_fast_math(_py: Python, m: &PyModule) -> PyResult<()> {
#     m.add_function(wrap_pyfunction!(fast_compute, m)?)?;
#     Ok(())
# }

print("✅ Demonstrated ctypes native calling convention.")`
      },
      quiz: [
        {
          id: "q-py-ffi-1",
          question: "What is PyO3 in the modern Python ecosystem?",
          options: [
            "A Python package installer",
            "A Rust framework that generates native Python extension modules and facilitates bidirectional Python-Rust interop",
            "A database engine",
            "A replacement for Pytest"
          ],
          correctIndex: 1,
          explanation: "PyO3 is a popular Rust crate that provides Rust bindings for the Python interpreter, allowing developers to write high-performance native extension modules in Rust that import directly into Python."
        },
        {
          id: "q-py-ffi-2",
          question: "How can a PyO3 Rust extension achieve true multi-threaded parallel execution across CPU cores?",
          options: [
            "By calling Python threads",
            "By explicitly releasing the Python GIL using 'Python::allow_threads()' during CPU-heavy computations",
            "By compiling to WebAssembly",
            "The GIL cannot be bypassed from Rust"
          ],
          correctIndex: 1,
          explanation: "Just like C extensions, PyO3 allows Rust code to release the GIL with 'py.allow_threads()', freeing the Rust code to run parallel computations across multiple CPU cores without holding Python's interpreter lock."
        },
        {
          id: "q-py-ffi-3",
          question: "What tool is commonly used to build, package, and publish PyO3 Rust extensions as Python wheels?",
          options: [
            "maturin",
            "npm",
            "make",
            "gradle"
          ],
          correctIndex: 0,
          explanation: "Maturin is the standard zero-config build tool and packaging backend (PEP 517) for Rust-based Python extensions, compiling Rust code directly into platform-specific Python wheels."
        }
      ],
      badgeReward: "Native Systems Integrator",
      playgroundType: "ffi-bridge"
    },
    {
      id: "profiling-cprofile-tracemalloc",
      title: "Profiling & Memory Diagnostics: cProfile, Py-Spy & tracemalloc",
      subtitle: "Deterministic profiling, non-intrusive sampling profilers, memory snapshots and flamegraphs",
      chapterId: "data-engineering-vectorization-perf",
      level: "Advanced",
      estimatedMinutes: 22,
      summary: "Diagnose production bottlenecks methodically: Deterministic function profiling with cProfile, analyzing call graphs with pstats, zero-overhead sampling profiling on live production servers using Py-Spy, and tracking memory leaks line-by-line using tracemalloc.",
      realWorldScenarioTitle: "The Mysterious 90% CPU Spike in Production",
      realWorldScenarioDescription: "A machine learning prediction endpoint spiked to 98% CPU under modest load. Developers guessed the matrix math was slow. Attaching Py-Spy revealed that 85% of CPU time was actually spent in a redundant regex recompilation inside a nested helper loop. Compiling the regex once dropped CPU to 12%.",
      mentalModelAnalogy: "Guessing performance bottlenecks is like diagnosing an engine knock by listening to the hood. Profilers are surgical diagnostic sensors: They measure the exact nanoseconds and megabytes spent on every single line of code.",
      underTheHoodNotes: [
        "cProfile is CPython's built-in deterministic profiler: It intercepts all function calls and returns (hooking into sys.setprofile).",
        "Deterministic profilers introduce execution overhead (1.5x-3x slowdown), making them unsuitable for live production profiling.",
        "Py-Spy is a sampling profiler: It reads CPython's process memory and instruction pointers from the outside without modifying or slowing down the code.",
        "tracemalloc tracks every memory allocation back to the exact Python file and line number that allocated it using PyMem_SetAllocator hooks.",
        "Flamegraphs visualize call stacks horizontally: The wider the box, the more CPU time or memory was consumed by that function."
      ],
      keyTakeaways: [
        "Never optimize code based on intuition; always profile first to identify the true 80/20 bottleneck.",
        "Use Py-Spy for profiling live production services without downtime or code modifications.",
        "Use tracemalloc.take_snapshot() before and after operations to pinpoint exact memory leak sources.",
        "Pre-compile regular expressions (re.compile) outside loops to avoid repeated recompilation overhead."
      ],
      codeSample: {
        title: "Diagnosing Memory Leaks & Function Bottlenecks with tracemalloc",
        description: "Capturing memory allocation diffs and profiling hotspots.",
        language: "python",
        code: `import tracemalloc
import cProfile
import pstats
import io

def simulate_data_pipeline():
    # Intentionally wasteful memory allocation
    temp_cache = [f"RECORD_CACHE_ITEM_{i}" for i in range(50_000)]
    filtered = [item.lower() for item in temp_cache if "9" in item]
    return len(filtered)

# 1. Tracing Memory Allocation Diffs with tracemalloc
tracemalloc.start()
snapshot_before = tracemalloc.take_snapshot()

# Run the target function
result_count = simulate_data_pipeline()

snapshot_after = tracemalloc.take_snapshot()
top_stats = snapshot_after.compare_to(snapshot_before, 'lineno')

print(f"Pipeline Result Count: {result_count}")
print("\\n🧠 Top Memory Allocations by Line:")
for stat in top_stats[:3]:
    print(f"  {stat}")

# 2. Function Execution Profiling with cProfile
pr = cProfile.Profile()
pr.enable()
simulate_data_pipeline()
pr.disable()

s = io.StringIO()
ps = pstats.Stats(pr, stream=s).sort_stats('cumulative')
ps.print_stats(5)
print("\\n⏱️ Top CPU Functions:")
print(s.getvalue())`
      },
      quiz: [
        {
          id: "q-py-prof-1",
          question: "Why is a sampling profiler like Py-Spy preferred over cProfile for profiling live production environments?",
          options: [
            "Py-Spy fixes the bugs automatically",
            "Py-Spy reads process memory from the outside with near-zero overhead (< 1%), whereas cProfile intercepts every call and introduces significant latency overhead",
            "Py-Spy only profiles Rust code",
            "cProfile requires a license"
          ],
          correctIndex: 1,
          explanation: "cProfile intercepts every single function entry and exit (deterministic profiling), adding significant overhead. Py-Spy samples call stacks externally, making it safe and non-intrusive for live production traffic."
        },
        {
          id: "q-py-prof-2",
          question: "How does 'tracemalloc' trace memory allocations back to specific lines of Python source code?",
          options: [
            "By taking screenshots of the code",
            "By hooking into CPython's internal memory allocators (PyMem_SetAllocator) and recording stack frames on every heap allocation",
            "By scanning git commit logs",
            "By running valgrind"
          ],
          correctIndex: 1,
          explanation: "tracemalloc hooks into Python's memory management layer, intercepting every memory allocation and storing the current traceback (file name and line number) associated with that memory block."
        },
        {
          id: "q-py-prof-3",
          question: "In a CPU flamegraph visualization, what does the width of a box represent?",
          options: [
            "The memory size of the function in megabytes",
            "The proportion of total CPU execution time spent in that function or its callees",
            "The line count of the source code",
            "The number of threads created"
          ],
          correctIndex: 1,
          explanation: "In flamegraphs, the horizontal axis represents 100% of the recorded time. The width of each function box is directly proportional to how much time the program spent executing that function."
        }
      ],
      badgeReward: "Performance Profiling Master",
      playgroundType: "profiling-flamegraph"
    }
  ]
};

const ch7 = {
  id: "production-testing-deployment",
  number: 7,
  title: "Production Engineering, Testing & Deployment",
  subtitle: "Pytest fixtures, uv packaging, Celery task queues, Gunicorn worker models and distroless Docker",
  description: "Ship robust, enterprise-grade Python software to production: Disciplined testing with Pytest and mocks, modern packaging with uv and pyproject.toml, asynchronous background task queues with Celery and Redis, and hardened distroless containerization.",
  level: "Masterclass",
  iconName: "Shield",
  color: "#f43f5e",
  gradient: "from-rose-500 to-pink-600",
  topics: [
    {
      id: "testing-pytest-fixtures-mocks",
      title: "Enterprise Testing: Pytest, Fixtures, Parametrization & Mocking",
      subtitle: "Fixture scope lifecycles, yield teardowns, parameterized matrices and boundary mocking",
      chapterId: "production-testing-deployment",
      level: "Intermediate",
      estimatedMinutes: 22,
      summary: "Write maintainable, robust test suites with Pytest: Clean assertions without unittest boilerplate, fixture dependency injection with scope control (function, module, session), yield-based teardown, parameterized testing matrices, and surgical mocking with unittest.mock.",
      realWorldScenarioTitle: "The Flaky Integration Test Suite That Blocked Deployments",
      realWorldScenarioDescription: "A development team had a 30-minute test suite with 400 brittle tests relying on real network calls and uncleaned database state. Tests failed intermittently on CI. Refactoring to scoped Pytest fixtures with clean yield teardowns and Mockito-style mocks dropped test duration to 45 seconds with 100% deterministic reliability.",
      mentalModelAnalogy: "Pytest fixtures are clean laboratory prep tables: The technician sets up sterile instruments, performs the test, and automatically cleans and disinfects the table afterwards, leaving zero contamination for the next experiment.",
      underTheHoodNotes: [
        "Pytest re-writes Python assert statements at AST bytecode compile time to provide detailed failure introspection (e.g. showing exact list/dict diffs).",
        "Fixtures support scoped lifecycles: 'function' (default), 'class', 'module', 'package', and 'session'.",
        "Yield fixtures execute code before 'yield' as setup, pause for the test to run, and execute code after 'yield' as teardown.",
        "@pytest.mark.parametrize runs the same test across multiple input/output permutations, generating distinct test cases in reports.",
        "unittest.mock.patch intercepts module imports and method calls, replacing them with MagicMock proxies."
      ],
      keyTakeaways: [
        "Use Pytest plain 'assert' statements; avoid verbose legacy 'self.assertEqual()' syntax.",
        "Use yield fixtures for setup and teardown of temporary databases, directories, and network mocks.",
        "Use @pytest.mark.parametrize to test boundary conditions and edge cases in a single test definition.",
        "Mock external services (Stripe, Twilio, third-party APIs); verify real persistence logic with localized integration tests."
      ],
      codeSample: {
        title: "Pytest Fixture Lifecycle & Parameterized Boundary Testing",
        description: "Writing scoped fixtures with teardowns, parametrization, and mocks.",
        language: "python",
        code: `import pytest
from unittest.mock import Mock

# 1. Scoped Fixture with Setup & Teardown
@pytest.fixture
def mock_payment_gateway():
    print("\\n  [FIXTURE SETUP] Initializing mock gateway...")
    gateway = Mock()
    gateway.charge.return_value = {"status": "SUCCESS", "tx_id": "TX_MOCK_101"}
    yield gateway # Test runs here
    print("  [FIXTURE TEARDOWN] Resetting mock gateway state.")

# 2. Parameterized Boundary Testing Matrix
@pytest.mark.parametrize("amount,expected_valid", [
    (10.0, True),
    (0.01, True),
    (0.0, False),
    (-25.0, False)
])
def test_order_amount_validation(amount, expected_valid):
    is_valid = amount > 0
    assert is_valid == expected_valid, f"Validation mismatch for amount: {amount}"

def test_successful_charge(mock_payment_gateway):
    result = mock_payment_gateway.charge(50.0)
    assert result["status"] == "SUCCESS"
    mock_payment_gateway.charge.assert_called_once_with(50.0)`
      },
      quiz: [
        {
          id: "q-py-test-1",
          question: "How does Pytest handle resource teardown in a fixture?",
          options: [
            "You must write a separate teardown_all() method",
            "By using a 'yield' statement: code before yield runs during setup, and code after yield runs during teardown",
            "Teardown is not supported in Pytest",
            "By deleting the test file"
          ],
          correctIndex: 1,
          explanation: "In Pytest yield fixtures, the code before the yield executes during setup, yielding the fixture value to the test. Once the test finishes, execution resumes immediately after the yield for teardown."
        },
        {
          id: "q-py-test-2",
          question: "What is the benefit of '@pytest.mark.parametrize'?",
          options: [
            "It turns on multithreading",
            "It executes the same test function multiple times across different data inputs and expected outputs, creating distinct test entries in test reports",
            "It encrypts the test results",
            "It ignores failing tests"
          ],
          correctIndex: 1,
          explanation: "@pytest.mark.parametrize allows developers to define a matrix of test arguments and expected outputs, executing the test function once for each parameter tuple as a distinct, isolated test case."
        },
        {
          id: "q-py-test-3",
          question: "How does Pytest display rich failure messages for simple statements like 'assert a == b'?",
          options: [
            "By reading the comments in the file",
            "By rewriting the Abstract Syntax Tree (AST) of assert statements at import time to capture sub-expression values",
            "By running Python in debug mode",
            "By asking the user"
          ],
          correctIndex: 1,
          explanation: "Pytest intercepts and rewrites the AST of test files upon import, replacing standard assert statements with custom bytecode that records and formats the values of all variables in the expression on failure."
        }
      ],
      badgeReward: "Test Automation Champion",
      playgroundType: "pytest-runner"
    },
    {
      id: "packaging-uv-poetry-wheels",
      title: "Packaging & Modern Dependency Management: uv, Poetry & Wheels",
      subtitle: "pyproject.toml (PEP 621), the 10x speedup of uv, binary wheels and lockfiles",
      chapterId: "production-testing-deployment",
      level: "Intermediate",
      estimatedMinutes: 20,
      summary: "Modernize Python project lifecycles: Consolidate configuration with pyproject.toml (PEP 621), understand the revolutionary 10x-100x speedup of 'uv' (Astral's Rust-powered package manager), build universal vs platform-specific binary wheels, and achieve deterministic reproducible builds with lockfiles.",
      realWorldScenarioTitle: "The 12-Minute Docker CI Build Slashed to 8 Seconds with uv",
      realWorldScenarioDescription: "A machine learning team spent 12 minutes on every GitHub Actions CI run resolving and downloading pip dependencies. Replacing pip with Astral's 'uv pip install' and pre-cached wheels slashed CI build time to 8 seconds, saving \$14,000/year in cloud CI compute bills.",
      mentalModelAnalogy: "Legacy pip was like ordering groceries by sending letters via postal mail. 'uv' is fiber-optic instant delivery: It uses Rust, global disk caching, and parallel HTTP downloads to install packages in milliseconds.",
      underTheHoodNotes: [
        "pyproject.toml (PEP 518/621) replaces setup.py, setup.cfg, and requirements.txt with a single declarative configuration file.",
        "'uv' (written in Rust by Astral) re-implements pip and venv, utilizing multi-threaded downloads, copy-on-write file linking, and fast SAT dependency resolution.",
        "A Wheel (.whl) is a zip archive containing pre-compiled binaries and files; installing a wheel requires zero compilation steps on the target machine.",
        "Platform compatibility tags (e.g. 'cp312-cp312-manylinux_2_28_x86_64') ensure compiled C-extensions only install on compatible OS/architecture targets.",
        "Lockfiles (uv.lock, poetry.lock) record exact cryptographic hashes of all transitive dependencies to prevent supply chain poisoning."
      ],
      keyTakeaways: [
        "Adopt pyproject.toml as the single source of truth for project metadata, dependencies, and tool settings.",
        "Use 'uv' for 10x-100x faster package installations and virtual environment management in development and CI.",
        "Commit lockfiles (uv.lock / poetry.lock) to version control to guarantee 100% reproducible deployments.",
        "Always build and distribute pre-compiled Wheels (.whl) rather than raw source distributions (.tar.gz)."
      ],
      codeSample: {
        title: "Modern pyproject.toml (PEP 621) & uv CLI Workflows",
        description: "Declarative project configuration conforming to modern Python packaging standards.",
        language: "toml",
        code: `[project]
name = "edxpro-payment-engine"
version = "2.4.0"
description = "High-concurrency payment engine built with modern Python."
authors = [{ name = "Siddharth", email = "sid@edxpro.in" }]
requires-python = ">=3.12"
dependencies = [
    "fastapi>=0.115.0",
    "pydantic>=2.9.0",
    "uvicorn[standard]>=0.30.0",
    "polars>=1.9.0",
    "httpx[http2]>=0.27.0"
]

[project.optional-dependencies]
dev = [
    "pytest>=8.3.0",
    "mypy>=1.11.0",
    "ruff>=0.6.0"
]

[build-system]
requires = ["hatchling"]
build-backend = "hatchling.build"

# Fast modern CLI workflow with Astral's uv:
# $ uv venv .venv
# $ uv pip install -e ".[dev]"
# $ uv lock`
      },
      quiz: [
        {
          id: "q-py-pkg-1",
          question: "What is the primary file used for standardized declarative project metadata in modern Python (PEP 621)?",
          options: [
            "setup.py",
            "pyproject.toml",
            "requirements.txt",
            "Makefile"
          ],
          correctIndex: 1,
          explanation: "PEP 621 standardized 'pyproject.toml' as the canonical declarative configuration file for project metadata, dependencies, and tool configurations (replacing setup.py and requirements.txt)."
        },
        {
          id: "q-py-pkg-2",
          question: "Why is 'uv' significantly faster than legacy pip for installing Python packages?",
          options: [
            "It skips downloading dependencies",
            "It is written in Rust, uses parallel multi-threaded HTTP downloads, fast PubGrub SAT dependency resolution, and hardlink caching",
            "It only works on Linux",
            "It compresses Python code"
          ],
          correctIndex: 1,
          explanation: "uv, developed by Astral in Rust, utilizes global content-addressable cache hardlinking, concurrent network connections, and a high-performance dependency resolver to outperform pip by 10x-100x."
        },
        {
          id: "q-py-pkg-3",
          question: "What is a Python Wheel (.whl) file?",
          options: [
            "A disk image for virtual machines",
            "A built package format (ZIP archive) containing ready-to-run files and pre-compiled binaries that installs without running build scripts",
            "A type of Python script",
            "A database backup"
          ],
          correctIndex: 1,
          explanation: "A Wheel is a standardized built-package format (PEP 427). Installing a wheel avoids executing arbitrary setup.py build code and does not require a local C/C++ compiler, making installs instant and reliable."
        }
      ],
      badgeReward: "Packaging Craftsman",
      playgroundType: "packaging-workflow"
    },
    {
      id: "distributed-tasks-celery-redis",
      title: "Distributed Background Tasks: Celery, Redis & Dead Letter Routing",
      subtitle: "Asynchronous task workers, message brokers, visibility timeouts and retry idempotency",
      chapterId: "production-testing-deployment",
      level: "Advanced",
      estimatedMinutes: 24,
      summary: "Scale background processing beyond single web servers: The distributed task queue architecture (Producers, Redis/RabbitMQ message brokers, Celery worker processes), visibility timeouts, handling worker crashes, idempotent task design, and Dead Letter Queues (DLQ).",
      realWorldScenarioTitle: "The Web Request Timeout That Blocked PDF Invoice Generation",
      realWorldScenarioDescription: "A web endpoint generated complex 50-page PDF invoices synchronously inside the HTTP request. When traffic surged, PDF rendering consumed 100% CPU and caused 30-second gateway timeouts for users. Offloading generation to Celery background workers with Redis allowed the HTTP endpoint to return '202 Accepted' in 8ms.",
      mentalModelAnalogy: "A web server is a fast-food cashier taking orders at lightning speed. Celery workers are the kitchen chefs in the back: The cashier gives you a receipt number (task ID) and moves to the next customer while the kitchen prepares the meal.",
      underTheHoodNotes: [
        "Celery decouples synchronous HTTP request/response lifecycles from long-running or computationally expensive background operations.",
        "Tasks are serialized (JSON) and published as messages onto a broker queue (Redis lists or RabbitMQ AMQP exchanges).",
        "Visibility Timeout: The broker hides a delivered message from other workers; if the worker crashes before acknowledging (ACK), the broker redelivers the message.",
        "Idempotency is mandatory: Tasks must be safe to execute multiple times (due to retries or network partition redeliveries) without duplicate side effects.",
        "Dead Letter Queue (DLQ): Poison-pill messages that repeatedly fail are routed to a DLQ for offline debugging rather than crashing workers indefinitely."
      ],
      keyTakeaways: [
        "Never perform heavy compute, external API calls, or email sending synchronously inside web request handlers.",
        "Always make Celery tasks idempotent: Use database unique constraints or Redis locks to prevent duplicate processing.",
        "Configure exponential backoff and jitter on task retries to prevent thundering herd crashes on downstream APIs.",
        "Separate Celery worker queues: Dedicate high-priority queues for critical tasks and separate queues for slow batch jobs."
      ],
      codeSample: {
        title: "Idempotent Celery Task with Exponential Backoff & Redis Broker",
        description: "Defining resilient background tasks with automatic retries and deduplication.",
        language: "python",
        code: `import time

# Simulated Celery Task Pattern (Production Architecture)
class BackgroundTaskRunner:
    def __init__(self):
        self.processed_tokens = set()

    def process_email_receipt(self, transaction_id: str, email: str, attempt: int = 1):
        # 1. Idempotency Check (Prevent duplicate emails on network redeliveries)
        if transaction_id in self.processed_tokens:
            print(f"⚠️ [IDEMPOTENT SKIP] Transaction {transaction_id} already processed. Skipping duplicate.")
            return {"status": "ALREADY_PROCESSED"}

        print(f"📨 [TASK ATTEMPT {attempt}] Generating PDF invoice and dispatching to {email}...")

        # 2. Simulate Transient Network Failure & Exponential Backoff
        if attempt == 1:
            backoff_delay = 2 ** attempt
            print(f"🔴 SMTP Connection timed out! Retrying in {backoff_delay}s...")
            time.sleep(0.2)
            return self.process_email_receipt(transaction_id, email, attempt=attempt + 1)

        # 3. Successful Execution & Token Commitment
        self.processed_tokens.add(transaction_id)
        print(f"✅ [SUCCESS] Invoice sent to {email}. Transaction {transaction_id} marked complete.")
        return {"status": "DELIVERED", "tx_id": transaction_id}

runner = BackgroundTaskRunner()
# First execution with retry
runner.process_email_receipt("TX_8820", "customer@edxpro.in")
# Duplicate delivery simulation
runner.process_email_receipt("TX_8820", "customer@edxpro.in")`
      },
      quiz: [
        {
          id: "q-py-cel-1",
          question: "Why should long-running operations (like PDF generation or bulk emails) be offloaded to Celery background tasks?",
          options: [
            "Because Python does not allow files inside web servers",
            "To prevent blocking the web server worker and avoid HTTP gateway timeouts (504 Gateway Timeout), returning an immediate 202 Accepted to the client",
            "Because Celery is free",
            "To disable security checks"
          ],
          correctIndex: 1,
          explanation: "Web server workers should respond to clients within milliseconds. Offloading heavy work to Celery prevents holding the HTTP connection open, eliminating gateway timeouts and allowing web servers to handle massive request volumes."
        },
        {
          id: "q-py-cel-2",
          question: "What is 'task idempotency' and why is it essential in distributed message queues?",
          options: [
            "A task that runs only on Linux",
            "The property that executing a task multiple times produces the exact same outcome as executing it once, preventing duplicate billing or side effects upon retries",
            "A task that never finishes",
            "A task that runs without memory"
          ],
          correctIndex: 1,
          explanation: "Distributed message brokers guarantee 'at-least-once' delivery. Network glitches or worker timeouts can cause a task to be delivered and executed more than once. Idempotent design ensures duplicate deliveries do not cause duplicate credit card charges or corrupted records."
        },
        {
          id: "q-py-cel-3",
          question: "What is the purpose of a Dead Letter Queue (DLQ) in background task processing?",
          options: [
            "To delete old messages",
            "To isolate 'poison-pill' tasks that continuously fail after maximum retries, allowing the main queue to continue processing without infinite loops",
            "To send emails to dead users",
            "To increase CPU speed"
          ],
          correctIndex: 1,
          explanation: "When a malformed task persistently fails all retry attempts, routing it to a Dead Letter Queue removes it from the active processing flow so workers aren't blocked, allowing engineers to inspect the failed payload offline."
        }
      ],
      badgeReward: "Distributed Systems Architect",
      playgroundType: "celery-queue"
    },
    {
      id: "production-gunicorn-uvicorn-tuning",
      title: "Production Deployment: Gunicorn, Uvicorn Worker Models & Tuning",
      subtitle: "Process management, (2 x CPU) + 1 worker formulas, graceful SIGTERM handling and health checks",
      chapterId: "production-testing-deployment",
      level: "Masterclass",
      estimatedMinutes: 24,
      summary: "Deploy enterprise Python web applications at scale: The Gunicorn master-worker architecture, UvicornWorker ASGI workers, sizing worker processes using the '(2 x CPU cores) + 1' formula, graceful termination handling (SIGTERM vs SIGKILL), and zero-downtime rolling deployments in Kubernetes.",
      realWorldScenarioTitle: "The Kubernetes 502 Bad Gateway Rolling Deployment Outage",
      realWorldScenarioDescription: "A Kubernetes rolling update caused 502 Bad Gateway errors for 20 seconds during every release. The Gunicorn master immediately killed active worker processes upon receiving SIGTERM rather than draining in-flight requests. Implementing graceful shutdown timeouts and preStop lifecycle hooks achieved 100% zero-downtime rolling deploys.",
      mentalModelAnalogy: "Gunicorn master is an airport tower controller; Uvicorn workers are airplanes in flight. When closing a runway (deploying an update), the controller lets all airborne planes land safely (drains in-flight requests) before powering down the runway lights.",
      underTheHoodNotes: [
        "Gunicorn uses a pre-fork worker model: A master process manages worker processes, monitoring heartbeats and restarting crashed workers automatically.",
        "UvicornWorker combines Gunicorn's robust multi-process management with Uvicorn's high-speed async event loops.",
        "Recommended worker count formula: workers = (2 * num_cores) + 1. For pure async I/O apps, fewer workers (1 to 2 per core) are often optimal.",
        "Graceful Shutdown: On SIGTERM, Gunicorn stops accepting new connections and gives active workers 'timeout' seconds to finish in-flight requests.",
        "Kubernetes requires readiness probes (/health/ready) and preStop sleep hooks to allow ingress routing tables to update before container shutdown."
      ],
      keyTakeaways: [
        "Never run 'uvicorn main:app' directly in production; use Gunicorn with UvicornWorker as the process supervisor.",
        "Size worker processes appropriately: More workers than CPU cores cause thrashing; fewer workers leave cores idle.",
        "Configure graceful shutdown timeouts (e.g. '--graceful-timeout 30') to prevent in-flight request drops during rolling deployments.",
        "Implement dedicated liveness (/health/live) and readiness (/health/ready) endpoints for Kubernetes orchestrators."
      ],
      codeSample: {
        title: "Production Gunicorn Configuration & Kubernetes Health Checks",
        description: "Hardened Gunicorn config with Uvicorn workers and graceful shutdown settings.",
        language: "python",
        code: `# gunicorn_conf.py - Production Configuration
import multiprocessing
import os

# Worker configuration: Sizing based on CPU cores
workers_per_core = 2
cores = multiprocessing.cpu_count()
workers = int(os.getenv("WEB_CONCURRENCY", (cores * workers_per_core) + 1))

# ASGI Worker class
worker_class = "uvicorn.workers.UvicornWorker"

# Binding
bind = "0.0.0.0:8000"

# Timeouts & Graceful Shutdown
timeout = 60           # Max time for worker to process a request
graceful_timeout = 30  # Time to drain in-flight requests on SIGTERM
keepalive = 5          # Keep-alive connection timeout

# Logging
accesslog = "-"        # Log to stdout for container logging
errorlog = "-"
loglevel = "info"

# Security & Limits
max_requests = 10_000         # Restart worker after 10k requests to combat memory leaks
max_requests_jitter = 1_000   # Jitter to prevent all workers restarting simultaneously

print(f"🚀 Loaded Gunicorn config: {workers} Uvicorn workers on {cores} CPU cores.")`
      },
      quiz: [
        {
          id: "q-py-gun-1",
          question: "Why is Gunicorn commonly used in front of Uvicorn (e.g. 'gunicorn -k uvicorn.workers.UvicornWorker') in production?",
          options: [
            "Uvicorn cannot run on Linux",
            "Gunicorn acts as a battle-tested master process supervisor, managing worker lifecycles, monitoring heartbeats, handling OS signals, and reloading crashed processes",
            "Gunicorn compiles Python to C",
            "It is required by Python law"
          ],
          correctIndex: 1,
          explanation: "Uvicorn is an excellent ASGI server, but lacks enterprise process supervision. Gunicorn provides master-worker process management, graceful restarts, signal handling, and worker recycling to combat memory fragmentation."
        },
        {
          id: "q-py-gun-2",
          question: "What is the classic heuristic formula for sizing Gunicorn worker processes on a dedicated server?",
          options: [
            "workers = num_cores * 10",
            "workers = (2 * num_cores) + 1",
            "workers = 1 always",
            "workers = RAM / 100"
          ],
          correctIndex: 1,
          explanation: "The standard Gunicorn heuristic is (2 * CPU cores) + 1. This ensures that while one worker process is waiting on I/O, another process can actively compute on the CPU core."
        },
        {
          id: "q-py-gun-3",
          question: "Why should you configure 'max_requests' and 'max_requests_jitter' in Gunicorn?",
          options: [
            "To limit the total number of users that can visit your website",
            "To periodically recycle worker processes, mitigating gradual memory leaks and fragmentation without restarting all workers at the same instant",
            "To increase network latency",
            "To clear the database"
          ],
          correctIndex: 1,
          explanation: "Python applications can suffer from memory fragmentation or small leaks over millions of requests. Setting max_requests restarts a worker after N requests, and jitter staggers restarts so all workers don't recycle at once."
        }
      ],
      badgeReward: "Production Deployment Master",
      playgroundType: "gunicorn-topology"
    },
    {
      id: "docker-distroless-security",
      title: "Containerization: Multi-Stage Docker Builds & Distroless Hardening",
      subtitle: "Multi-stage caching, non-root execution, vulnerability scanning and minimal attack surfaces",
      chapterId: "production-testing-deployment",
      level: "Masterclass",
      estimatedMinutes: 22,
      summary: "Package Python applications for zero-vulnerability cloud deployment: Multi-stage Docker builds to separate compilation tools from runtime images, running as non-root users, minimizing attack surfaces using Google Distroless or Alpine bases, and vulnerability scanning with Trivy.",
      realWorldScenarioTitle: "The 1.4GB Bloated Docker Image with 84 Critical CVE Vulnerabilities",
      realWorldScenarioDescription: "A company deployed Python containers using 'FROM python:3.12'. The resulting image was 1.4GB, containing gcc, git, curl, and package managers, which failed security audit with 84 Critical/High CVEs. Migrating to a multi-stage distroless build shrank the image to 68MB with ZERO vulnerabilities.",
      mentalModelAnalogy: "A single-stage Docker build is moving to a new apartment by hauling your entire workshop—including scrap metal, saws, and welding torches—into your bedroom. A multi-stage build finishes the furniture in the workshop and brings only the completed table into the apartment.",
      underTheHoodNotes: [
        "Standard 'python:3.12' base image is based on Debian Bookworm, including over 400 OS packages that expand the attack surface.",
        "Multi-stage Docker builds use a 'builder' stage with compilers (gcc, rustc) to install virtualenv wheels, then copy only the virtualenv into a slim runtime stage.",
        "Google Distroless ('gcr.io/distroless/python3-debian12') contains ONLY Python and standard shared libraries: No package manager, no shell (/bin/sh), and no package tools.",
        "Running containers as non-root (USER 10001) prevents container breakout attacks from compromising the host Linux kernel.",
        "Automated scanners (Trivy, Docker Scout) scan container layers during CI to block images with known CVE vulnerabilities."
      ],
      keyTakeaways: [
        "Always use multi-stage Docker builds to avoid shipping compilers and package tools into production images.",
        "Never run container processes as root; create and specify a dedicated non-root user (USER nonroot).",
        "Use distroless or minimal slim images to reduce container image sizes from 1GB+ down to under 100MB.",
        "Integrate Trivy vulnerability scanning into CI to detect critical CVE security issues before deployment."
      ],
      codeSample: {
        title: "Hardened Multi-Stage Dockerfile for Production Python Microservices",
        description: "Zero-compiler runtime image with non-root security and minimal layers.",
        language: "dockerfile",
        code: `# ============================================
# Stage 1: Build & Dependency Compilation Stage
# ============================================
FROM python:3.12-slim-bookworm AS builder

WORKDIR /build
RUN apt-get update && apt-get install -y --no-install-recommends gcc libpq-dev && rm -rf /var/lib/apt/lists/*

# Install modern fast package manager
COPY --from=ghcr.io/astral-sh/uv:latest /uv /bin/uv

# Create virtual environment and compile dependencies
COPY pyproject.toml uv.lock ./
RUN uv venv /opt/venv && uv pip install --no-cache -r pyproject.toml

# ============================================
# Stage 2: Hardened Non-Root Runtime Container
# ============================================
FROM python:3.12-slim-bookworm AS runtime

WORKDIR /app
# Create non-root system user
RUN groupadd -g 10001 appgroup && useradd -u 10001 -g appgroup -s /bin/false appuser

# Copy ONLY virtualenv from builder stage
COPY --from=builder /opt/venv /opt/venv
ENV PATH="/opt/venv/bin:$PATH"

# Copy application source code
COPY --chown=appuser:appgroup src/ ./src/

# Security hardening: Drop all root privileges
USER 10001:10001
EXPOSE 8000

CMD ["gunicorn", "-k", "uvicorn.workers.UvicornWorker", "-c", "src/gunicorn_conf.py", "src.main:app"]`
      },
      quiz: [
        {
          id: "q-py-dock-1",
          question: "What is the primary security benefit of using a Multi-Stage Docker build for Python applications?",
          options: [
            "It makes Python code open-source",
            "It isolates build tools (compilers, headers, git) in the build stage, ensuring the final runtime image contains only the runtime virtualenv with a minimal attack surface",
            "It encrypts the container files",
            "It forces Python to run on Kubernetes"
          ],
          correctIndex: 1,
          explanation: "Multi-stage builds allow you to compile C-extensions and install wheels in a heavy builder image, then copy only the compiled virtualenv into a minimal runtime image, eliminating compilers (gcc) and shells that attackers could exploit."
        },
        {
          id: "q-py-dock-2",
          question: "Why should you always specify 'USER nonroot' (or a non-root UID) in production Dockerfiles?",
          options: [
            "Containers fail to start without it",
            "If an attacker achieves remote code execution in the application, running as non-root prevents them from modifying OS system files or compromising the host kernel",
            "It makes images 50% smaller",
            "It speeds up networking"
          ],
          correctIndex: 1,
          explanation: "By default, Docker containers run as root (UID 0). If a vulnerability allows remote execution, an attacker has root privileges inside the container, increasing the risk of container escape and kernel compromise. Non-root execution enforces the principle of least privilege."
        },
        {
          id: "q-py-dock-3",
          question: "What distinguishes a Google Distroless container image from standard Linux distributions?",
          options: [
            "Distroless images have no operating system kernel",
            "Distroless images contain only the application and runtime dependencies—no shell (/bin/sh), no package manager (apt/yum), and no system utilities",
            "Distroless images only run on Google Cloud",
            "Distroless images cannot run Python"
          ],
          correctIndex: 1,
          explanation: "Distroless images contain strictly the runtime language and shared libraries without any standard OS tools (no bash, no apt, no curl). This makes it vastly harder for attackers to execute shell commands or install malicious toolkits."
        }
      ],
      badgeReward: "DevSecOps Master",
      playgroundType: "docker-hardening"
    }
  ]
};

console.log('Chapter 6 and Chapter 7 compiled.');
fs.writeFileSync('C:/Users/susmi/Downloads/edxpro/scratch/py_ch6_ch7.json', JSON.stringify({ ch6, ch7 }, null, 2));
