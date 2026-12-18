const fs = require('fs');

const ch3_ch4 = [
  // ==========================================
  // CHAPTER 3: ZERO-ALLOCATION & NATIVE AOT
  // ==========================================
  {
    id: "zero-allocation-native-aot",
    number: 3,
    title: "Zero-Allocation High-Throughput Systems (Span<T>, Memory<T> & Native AOT)",
    subtitle: "Memory slicing, ArrayPool<T> recycling, Native AOT trimming, and hardware SIMD vectorization",
    description: "Build ultra-low latency, zero-allocation .NET systems: Span<T> and Memory<T> contiguous slicing, buffer recycling with ArrayPool<T>, eliminating cold starts and reflection with Native AOT ahead-of-time compilation, and hardware SIMD vectorization with Vector256<T>.",
    level: "Advanced",
    iconName: "Zap",
    color: "#a855f7",
    gradient: "from-purple-600 to-pink-600",
    topics: [
      {
        id: "span-memory-slicing-ownership",
        title: "High-Performance Memory Slicing: Span<T>, ReadOnlySpan<T> & Memory<T>",
        subtitle: "Type-safe contiguous memory representations across managed arrays, stackalloc, and native memory",
        chapterId: "zero-allocation-native-aot",
        level: "Advanced",
        estimatedMinutes: 24,
        summary: "Master modern .NET memory representation: Span<T> as a ref struct representing contiguous memory (heap array, stackalloc, or unmanaged native memory), ReadOnlySpan<T> for immutable slicing, Memory<T> and ReadOnlyMemory<T> for asynchronous heap-surviving operations, and memory ownership with IMemoryOwner<T>.",
        realWorldScenarioTitle: "The High-Frequency Financial Packet Slicing Bottleneck",
        realWorldScenarioDescription: "A FIX protocol stock market feed parsed 500,000 binary market data packets per second using byte array copies ('new byte[sliceLength]'). This produced 12 GB of GC heap churn per minute, triggering GC pauses that caused trade order slippage. Switching to Span<byte> and Memory<byte> enabled zero-copy packet slicing directly over the network buffer.",
        mentalModelAnalogy: "Using byte array copies is like cutting out magazine photos with scissors and pasting them onto new paper every time someone asks to see a picture. Span<T> is like placing a clear plastic stencil over the original magazine page—you see only the exact photo you want, without cutting or wasting paper.",
        underTheHoodNotes: [
          "Span<T> is defined as a 'ref struct' containing an interior pointer (ref T _pointer) and an int _length.",
          "Because Span<T> is a ref struct, it can never reside on the heap; it lives only on the stack frame or CPU registers.",
          "Memory<T> is a regular struct that wraps an object, index, and length, allowing it to survive across async/await boundaries on the heap.",
          "MemoryMarshal provides low-level unsafe helpers to cast spans across types (e.g. MemoryMarshal.Cast<byte, int>).",
          "IMemoryOwner<T> provides deterministic ownership and disposal semantics for rented Memory<T> blocks."
        ],
        keyTakeaways: [
          "Use Span<T> / ReadOnlySpan<T> for synchronous, stack-based zero-copy memory slicing.",
          "Use Memory<T> / ReadOnlyMemory<T> when passing memory slices across async/await methods or background tasks.",
          "Use MemoryMarshal.Cast to perform zero-allocation binary struct reinterpretation.",
          "Never box or attempt to store Span<T> in class fields—rely on Memory<T> for heap storage."
        ],
        codeSample: {
          title: "Zero-Copy Binary Parsing with Span<T> and MemoryMarshal",
          description: "Contrasting array copies with zero-allocation Span slicing and struct reinterpretation.",
          language: "csharp",
          code: `using System.Runtime.InteropServices;

// Raw incoming binary network packet buffer (e.g. from socket):
byte[] packet = [
    0x01,                   // Packet Type: 1 (Trade)
    0x00, 0x00,             // Reserved
    0x00,                   // Flags
    0x2A, 0x00, 0x00, 0x00, // OrderId: 42 (Little Endian uint32)
    0x00, 0x00, 0x80, 0x3F  // Price: 1.0f (Little Endian float32)
];

// ZERO-COPY PARSING VIA Span<byte>:
ReadOnlySpan<byte> span = packet.AsSpan();

byte packetType = span[0];

// Slice order ID (4 bytes) and cast directly to int without copying:
ReadOnlySpan<byte> orderIdBytes = span.Slice(4, 4);
uint orderId = MemoryMarshal.Read<uint>(orderIdBytes);

// Slice price (4 bytes) and read as float directly:
ReadOnlySpan<byte> priceBytes = span.Slice(8, 4);
float price = MemoryMarshal.Read<float>(priceBytes);

Console.WriteLine($"Parsed Type: {packetType} | OrderId: {orderId} | Price: \${price:F2} (Zero Allocations!)");`
        },
        quiz: [
          {
            id: "q-cs-spn-1",
            question: "Why can Memory<T> be used in async methods across 'await' boundaries, while Span<T> cannot?",
            options: [
              "Memory<T> uses cloud storage",
              "Span<T> is a ref struct that can only live on the stack; Memory<T> is a standard struct that can be safely boxed into an async state machine on the heap",
              "Memory<T> is an unmanaged C++ pointer",
              "Span<T> is deprecated in .NET 9"
            ],
            correctIndex: 1,
            explanation: "Span<T> is a stack-only 'ref struct' and cannot be stored inside compiler-generated async state machine classes on the heap. Memory<T> is a normal struct designed to cross async/await boundaries."
          },
          {
            id: "q-cs-spn-2",
            question: "What does MemoryMarshal.Cast<TFrom, TTo>(Span<TFrom>) do in .NET?",
            options: [
              "It serializes data to JSON",
              "It reinterprets the underlying contiguous memory buffer as a Span of a different type without copying bytes or allocating memory",
              "It throws an InvalidCastException",
              "It allocates a new array on the Large Object Heap"
            ],
            correctIndex: 1,
            explanation: "MemoryMarshal.Cast performs zero-copy reinterpretation of memory (e.g. viewing a Span<byte> as a Span<int>), adjusting the length based on target element size."
          },
          {
            id: "q-cs-spn-3",
            question: "Which interface should be used to manage the lifetime and disposal of a rented Memory<T> buffer?",
            options: [
              "ICloneable",
              "IMemoryOwner<T>",
              "ISerializable",
              "IComparable"
            ],
            correctIndex: 1,
            explanation: "IMemoryOwner<T> represents ownership of a Memory<T> buffer, exposing a Memory property and an IDisposable.Dispose() method to return the buffer to its originating pool."
          }
        ],
        badgeReward: "Memory Slicing Virtuoso",
        playgroundType: "span-slicing"
      },
      {
        id: "arraypool-memorypool-native",
        title: "High-Throughput Buffers: ArrayPool<T>, MemoryPool<T> & NativeMemory",
        subtitle: "Eliminating LOH allocations, renting and returning byte arrays, and unmanaged memory allocation",
        chapterId: "zero-allocation-native-aot",
        level: "Master",
        estimatedMinutes: 24,
        summary: "Master memory recycling and buffer reuse in .NET: ArrayPool<T>.Shared for borrowing and returning arrays, eliminating Gen 2 Large Object Heap (LOH) churn, MemoryPool<T> with IMemoryOwner<T>, and manual zero-GC memory allocation via System.Runtime.InteropServices.NativeMemory.",
        realWorldScenarioTitle: "The Memory Leak from Unreturned Rented Buffers",
        realWorldScenarioDescription: "A streaming file upload service used ArrayPool<byte>.Shared to rent 64 KB buffers, but missed the Return() call in an exception catch block. The pool ran out of cached arrays and continuously allocated fresh 64 KB arrays, causing 4 GB memory bloat. Refactoring to a try-finally pattern with ArrayPool<T>.Return() restored zero-GC steady-state memory.",
        mentalModelAnalogy: "ArrayPool<T> is like a city bicycle sharing station: you rent a bike (ArrayPool.Rent) to complete your journey, and when finished, you return it to the dock (ArrayPool.Return) for the next person to use. If everyone abandons their bikes on the street, the city runs out of bikes and must manufacture new ones constantly.",
        underTheHoodNotes: [
          "ArrayPool<T>.Shared is a thread-safe, multi-bucket pool holding arrays partitioned by power-of-two bucket sizes.",
          "When renting via ArrayPool.Rent(minSize), the returned array may be LARGER than requested; always slice to actual needed length.",
          "Always return rented arrays inside a finally block: ArrayPool<T>.Shared.Return(rentedArray, clearArray: false/true).",
          "clearArray: true wipes the bytes to prevent sensitive credential/data leakage to subsequent callers.",
          "NativeMemory.Alloc and NativeMemory.Free allocate raw unmanaged memory directly from the OS C runtime heap without GC oversight."
        ],
        keyTakeaways: [
          "Rent arrays from ArrayPool<T>.Shared for temporary buffers >= 1 KB to prevent GC pressure.",
          "Always return rented arrays inside a finally block to prevent pool exhaustion.",
          "Rented arrays are often larger than requested: always track the exact number of bytes written or read.",
          "Pass clearArray: true when returning buffers containing sensitive credentials, cryptographic keys, or passwords."
        ],
        codeSample: {
          title: "Renting, Slicing & Returning Buffers with ArrayPool<byte>.Shared",
          description: "Safe pattern for buffer borrowing, slicing, and deterministic return in finally blocks.",
          language: "csharp",
          code: `using System.Buffers;

// RENTING FROM SHARED POOL (Zero GC allocation!)
int requiredSize = 65_536; // 64 KB
byte[] rentedArray = ArrayPool<byte>.Shared.Rent(requiredSize);

try
{
    // Note: rentedArray.Length may be larger than requiredSize (e.g. 65,536 or 131,072)
    // Always create a Span/Memory slice with your exact required size:
    Span<byte> buffer = rentedArray.AsSpan(0, requiredSize);

    // Simulate reading network or file data into buffer:
    buffer.Fill(0xAB);

    Console.WriteLine($"Rented buffer capacity: {rentedArray.Length} bytes | Used: {buffer.Length} bytes");
}
finally
{
    // ALWAYS return to pool in finally block!
    // clearArray: false saves CPU cycles; set true if buffer held sensitive keys/PII
    ArrayPool<byte>.Shared.Return(rentedArray, clearArray: false);
    Console.WriteLine("Buffer returned to ArrayPool.Shared successfully!");
}`
        },
        quiz: [
          {
            id: "q-cs-pool-1",
            question: "Why might ArrayPool<T>.Shared.Rent(1000) return an array of length 1024 or 2048 instead of exactly 1000?",
            options: [
              "It is an error in the runtime",
              "ArrayPool organizes arrays into discrete power-of-two bucket sizes and returns an available array with length greater than or equal to the requested size",
              "It adds extra padding for encryption",
              "It is a memory leak"
            ],
            correctIndex: 1,
            explanation: "ArrayPool uses fixed bucket sizes (typically powers of 2) for efficient reuse. The returned array is guaranteed to be at least the requested size, but may be larger."
          },
          {
            id: "q-cs-pool-2",
            question: "When should 'clearArray: true' be specified when calling ArrayPool<T>.Return(array, clearArray: true)?",
            options: [
              "Always on every single return",
              "When the buffer contained sensitive information (passwords, tokens, private keys) that should not be visible to other parts of the application",
              "Only when the application is shutting down",
              "Never"
            ],
            correctIndex: 1,
            explanation: "Setting clearArray: true clears the array elements to default(T), ensuring confidential data (like credentials or cryptographic hashes) is not leaked when another component rents the array."
          },
          {
            id: "q-cs-pool-3",
            question: "What is the primary risk of forgetting to return an array to ArrayPool<T>.Shared?",
            options: [
              "The application immediately terminates",
              "The pool is starved of reusable buffers, forcing future Rent calls to allocate fresh heap arrays and degrading back to normal GC overhead",
              "The CPU overheats",
              "Database connections are lost"
            ],
            correctIndex: 1,
            explanation: "If rented arrays are not returned, the pool loses its recycled buffers and must allocate new arrays on the heap, nullifying the performance advantages of pooling."
          }
        ],
        badgeReward: "Buffer Recycling Commander",
        playgroundType: "array-pooling"
      },
      {
        id: "native-aot-compilation-trimming",
        title: "Native AOT (Ahead-of-Time) Compilation: Zero-JIT Cold Starts & Trimming",
        subtitle: "Ahead-of-Time native binaries, PublishAot, IL trimming, source generators, and reflection-free architectures",
        chapterId: "zero-allocation-native-aot",
        level: "Master",
        estimatedMinutes: 26,
        summary: "Deploy ultra-minimal, instant-boot .NET applications using Native AOT: Compiling C# directly into self-contained architecture-specific native machine binaries (x64/ARM64), stripping the JIT and CLR overhead, IL trimming with ILLink, resolving trimming warnings, and replacing runtime reflection with Roslyn compile-time Source Generators (System.Text.Json source generation).",
        realWorldScenarioTitle: "The 400 MB Docker Image to 18 MB Native AOT Microservice",
        realWorldScenarioDescription: "A containerized payment validation API consumed 180 MB of RAM on boot and took 1.4 seconds to handle its first health check. Enabling '<PublishAot>true</PublishAot>' with System.Text.Json source generators produced a self-contained native Linux ELF binary: image size shrank from 380 MB to 18 MB, startup time dropped from 1,400ms to 4ms, and baseline idle memory plummeted to 12 MB.",
        mentalModelAnalogy: "Standard JIT .NET is like traveling with a chef, an oven, and raw ingredients in your trunk (CLR + RyuJIT) to cook dinner at your destination. Native AOT is like preparing a Michelin-star meal in the kitchen ahead of time, vacuum-sealing it, and serving it instantly the second you arrive—zero oven, zero wait time.",
        underTheHoodNotes: [
          "Native AOT compiles CIL bytecode directly to native assembly (ELF on Linux, Mach-O on macOS, PE on Windows) during 'dotnet publish'.",
          "There is NO JIT compiler bundled in a Native AOT binary: dynamic code generation (Reflection.Emit, dynamic, MakeGenericType) is unsupported.",
          "IL Trimming (ILLink) scans the root entry points and strips all unused types, methods, and metadata to produce minimal binary sizes.",
          "System.Text.Json Source Generators (@JsonSerializable) emit static serialization C# code at compile time, eliminating runtime reflection.",
          "Native AOT uses a lightweight, minimal garbage collector and runtime (embedded CoreRT) with single-digit millisecond startup times."
        ],
        keyTakeaways: [
          "Enable '<PublishAot>true</PublishAot>' in .csproj for sub-10ms startup and ultra-low RAM footprint in serverless and container environments.",
          "Never rely on dynamic reflection or Reflection.Emit in Native AOT projects—use compile-time Source Generators.",
          "Use System.Text.Json source generation (JsonSerializerContext) for all JSON serialization.",
          "Inspect and fix all IL2xxx / IL3xxx trimming warnings during compile time to prevent runtime missing method exceptions."
        ],
        codeSample: {
          title: "Native AOT Configuration & Compile-Time Source Generation",
          description: "Configuring PublishAot and writing reflection-free JsonSerializerContext source generators.",
          language: "csharp",
          code: `// 1. PROJECT CONFIGURATION (.csproj):
// <PropertyGroup>
//   <PublishAot>true</PublishAot>
//   <InvariantGlobalization>true</InvariantGlobalization>
// </PropertyGroup>

using System.Text.Json;
using System.Text.Json.Serialization;

// 2. COMPILE-TIME SOURCE GENERATOR FOR JSON (Zero Reflection!)
[JsonSerializable(typeof(TransactionPayload))]
[JsonSourceGenerationOptions(WriteIndented = false, PropertyNamingPolicy = JsonKnownNamingPolicy.CamelCase)]
public partial class AppJsonSerializerContext : JsonSerializerContext
{
}

// 3. REFLECTION-FREE DOMAIN MODEL
public record TransactionPayload(string TransactionId, decimal Amount, string Currency);

// 4. SERIALIZATION VIA STATIC SOURCE GENERATOR:
var payload = new TransactionPayload("TX_99812", 2499.50m, "USD");

// Zero JIT, Zero Runtime Reflection: 100% Native AOT Compatible!
string json = JsonSerializer.Serialize(payload, AppJsonSerializerContext.Default.TransactionPayload);
Console.WriteLine($"AOT Serialized JSON: {json}");

// Fast Deserialization:
var deserialized = JsonSerializer.Deserialize(json, AppJsonSerializerContext.Default.TransactionPayload);
Console.WriteLine($"AOT Deserialized ID: {deserialized?.TransactionId} (\${deserialized?.Amount})");`
        },
        quiz: [
          {
            id: "q-cs-aot-1",
            question: "What is the primary difference between standard .NET JIT execution and Native AOT compilation?",
            options: [
              "Native AOT can only run on Windows 95",
              "Native AOT compiles C# directly to architecture-specific native machine code ahead of time during build, producing a self-contained binary with no JIT compiler and instant startup",
              "Native AOT requires an internet connection to run",
              "Native AOT disables all garbage collection"
            ],
            correctIndex: 1,
            explanation: "Native AOT compiles code into native machine code ahead of time during publishing. The published executable contains no JIT compiler, booting in single-digit milliseconds with minimal memory usage."
          },
          {
            id: "q-cs-aot-2",
            question: "Why does traditional reflection-based JSON serialization fail or cause warnings in Native AOT applications?",
            options: [
              "JSON is not supported in C#",
              "IL Trimming removes unused metadata and types at build time, and Native AOT lacks a JIT compiler to generate serialization code dynamically on the fly",
              "Native AOT only supports XML",
              "Reflection causes CPU overheating"
            ],
            correctIndex: 1,
            explanation: "IL Trimming removes unreferenced metadata to minimize binary size, and Native AOT cannot dynamically generate code at runtime. Compile-time Source Generators must be used instead."
          },
          {
            id: "q-cs-aot-3",
            question: "What does Roslyn's JsonSerializerContext source generator generate at compile time?",
            options: [
              "A separate Python script",
              "Static, strongly-typed C# code that reads and writes JSON properties directly without using runtime reflection",
              "An SQL database table",
              "A CSS stylesheet"
            ],
            correctIndex: 1,
            explanation: "JsonSerializerContext analyzes types at compile time and emits deterministic C# code that serializes and deserializes properties directly, providing trim-safety and zero-reflection performance."
          }
        ],
        badgeReward: "Native AOT Pioneer",
        playgroundType: "native-aot"
      },
      {
        id: "simd-hardware-intrinsics-vector256",
        title: "Hardware Intrinsics & SIMD Vectorization: Vector128<T> & Vector256<T>",
        subtitle: "Single Instruction Multiple Data, AVX2 / NEON hardware registers, and parallel vector computation",
        chapterId: "zero-allocation-native-aot",
        level: "Master",
        estimatedMinutes: 24,
        summary: "Accelerate computationally intensive algorithms with hardware SIMD: System.Runtime.Intrinsics.Vector128<T> and Vector256<T>, mapping operations to AVX2, AVX-512, and ARM NEON registers, processing 8 floats or 16 shorts in a single CPU clock cycle, and handling scalar cleanup loops.",
        realWorldScenarioTitle: "The 8-Second Audio Waveform Processing Speedup",
        realWorldScenarioDescription: "A streaming audio engine calculated root-mean-square (RMS) volumes across 50,000,000 float samples. A scalar for-loop required 8.2 seconds to process the buffer. Rewriting the loop using Vector256<float> processed 8 floating-point samples per CPU cycle, slashing processing time to 0.7 seconds—an 11.7x performance improvement.",
        mentalModelAnalogy: "Scalar execution is like a grocery clerk scanning items one by one. SIMD (Single Instruction Multiple Data) is like a laser scanner that scans all 8 items in your basket simultaneously in a single flash.",
        underTheHoodNotes: [
          "SIMD executes a single CPU machine instruction across multiple data lanes packed inside 128-bit, 256-bit, or 512-bit registers.",
          "Vector256<float> packs eight 32-bit floating-point numbers into a single AVX2 register (YMM0-YMM15).",
          "Vector128<T> maps to SSE/SSE2 on x86 and NEON on ARM64 processors.",
          "Always check Vector128.IsHardwareAccelerated or Vector256.IsHardwareAccelerated before executing vector instructions.",
          "A scalar loop must always follow the vectorized loop to process remaining elements when array length is not an exact multiple of vector width."
        ],
        keyTakeaways: [
          "Use Vector128<T> and Vector256<T> for mathematical, cryptographic, and data-processing loops.",
          "Verify hardware support with Vector128.IsHardwareAccelerated before calling vector operations.",
          "Ensure your memory is aligned and use Span<T> to feed contiguous buffers directly to vectors.",
          "Always append a scalar cleanup loop for tail elements when length % Vector256<T>.Count != 0."
        ],
        codeSample: {
          title: "SIMD Vectorization with Vector256<float> in .NET 9",
          description: "Processing 8 float operations per CPU cycle using AVX2 hardware intrinsics.",
          language: "csharp",
          code: `using System.Runtime.Intrinsics;
using System.Diagnostics;

// 1. CHECK HARDWARE ACCELERATION (AVX2 / ARM NEON)
if (!Vector256.IsHardwareAccelerated)
{
    Console.WriteLine("Vector256 hardware acceleration not supported on this CPU.");
    return;
}

int count = 16_000_000;
float[] a = new float[count];
float[] b = new float[count];
float[] result = new float[count];
Array.Fill(a, 2.5f);
Array.Fill(b, 4.0f);

var sw = Stopwatch.StartNew();

// 2. VECTORIZED SIMD LOOP (8 floats per single CPU cycle!)
int vectorSize = Vector256<float>.Count; // 8 on AVX2
int i = 0;

for (; i <= count - vectorSize; i += vectorSize)
{
    // Load 8 floats into AVX2 registers:
    var vA = Vector256.Create<float>(a, i);
    var vB = Vector256.Create<float>(b, i);

    // Single hardware instruction adds all 8 elements in parallel:
    var vResult = vA + vB;

    // Store 8 floats back to memory:
    vResult.CopyTo(result, i);
}

// 3. SCALAR CLEANUP TAIL LOOP (for remaining elements)
for (; i < count; i++)
{
    result[i] = a[i] + b[i];
}

sw.Stop();
Console.WriteLine($"Processed {count:N0} floats via SIMD in {sw.ElapsedMilliseconds} ms (Sample[0]: {result[0]})");`
        },
        quiz: [
          {
            id: "q-cs-simd-1",
            question: "How many 32-bit float values can be processed simultaneously in a single CPU cycle using Vector256<float> on AVX2 hardware?",
            options: [
              "1 float",
              "4 floats",
              "8 floats (256 bits / 32 bits = 8 lanes)",
              "32 floats"
            ],
            correctIndex: 2,
            explanation: "Vector256 uses 256-bit hardware registers. A float is 32 bits (4 bytes), so 256 / 32 = 8 floating-point numbers are processed concurrently in a single CPU instruction."
          },
          {
            id: "q-cs-simd-2",
            question: "Why must a scalar cleanup loop be implemented after a SIMD vectorized loop?",
            options: [
              "To reboot the CPU",
              "To process remaining elements when the collection length is not an exact multiple of the vector width",
              "To calculate hash codes",
              "To prevent memory leaks"
            ],
            correctIndex: 1,
            explanation: "Vector loops step through data in chunks of Vector<T>.Count (e.g. 8). If the total number of elements is not a multiple of 8, a scalar loop must process the remaining 1 to 7 tail elements."
          },
          {
            id: "q-cs-simd-3",
            question: "What property should be checked to verify if the current CPU hardware supports 256-bit SIMD instructions?",
            options: [
              "Environment.Is64BitProcess",
              "Vector256.IsHardwareAccelerated",
              "GC.IsServerGC",
              "ThreadPool.IsWorkerThread"
            ],
            correctIndex: 1,
            explanation: "Vector256.IsHardwareAccelerated returns true if the host hardware supports 256-bit SIMD instructions (e.g. AVX2). If false, software fallback emulation is used."
          }
        ],
        badgeReward: "Hardware Intrinsics Virtuoso",
        playgroundType: "simd-vectorization"
      }
    ]
  },

  // ==========================================
  // CHAPTER 4: CONCURRENCY & ASYNC PLUMBING
  // ==========================================
  {
    id: "concurrency-threading-async",
    number: 4,
    title: "Advanced Concurrency, Multithreading & Asynchronous Plumbing",
    subtitle: "async/await state machines, ValueTask<T>, Channel<T>, ThreadPool starvation, and Parallel.ForEachAsync",
    description: "Master modern asynchronous and concurrent programming in .NET: The compiler-generated async/await state machine, reducing allocations with ValueTask<T>, producer-consumer architectures with System.Threading.Channels, diagnosing ThreadPool starvation, and parallel batching with Parallel.ForEachAsync.",
    level: "Advanced",
    iconName: "Activity",
    color: "#ec4899",
    gradient: "from-pink-500 to-rose-600",
    topics: [
      {
        id: "async-await-state-machine-valuetask",
        title: "Asynchronous Plumbing: async/await State Machine & ValueTask<T>",
        subtitle: "How async works under the hood, ExecutionContext flow, ConfigureAwait, and ValueTask zero-allocation returns",
        chapterId: "concurrency-threading-async",
        level: "Advanced",
        estimatedMinutes: 24,
        summary: "Understand the inner workings of async/await in C#: How Roslyn transforms an async method into an IAsyncStateMachine struct, how ExecutionContext and AsyncLocal<T> propagate across thread hops, the performance cost of Task<T> heap allocations, and how ValueTask<T> eliminates allocations when operations complete synchronously (e.g. from cache).",
        realWorldScenarioTitle: "The 2-Million Allocation Cache Method & Thread Synchronization Deadlock",
        realWorldScenarioDescription: "A distributed caching service returned 'async Task<User?> GetUserAsync(id)'. 98% of calls were cache hits returning immediately from memory, but each call still allocated a Task<User> on the heap—generating 20,000,000 abandoned Task objects per hour. Converting the method to return 'ValueTask<User?>' reduced Task heap allocations for cache hits to zero.",
        mentalModelAnalogy: "Task<T> is like hiring a courier with a certified signed envelope for every document delivery, even when the document is already in the recipient's hand. ValueTask<T> is like checking your hand first: if you already hold the document, you hand it over instantly with zero paperwork; only if the document is across town do you hire the courier.",
        underTheHoodNotes: [
          "Every async method generates an internal struct implementing IAsyncStateMachine, with MoveNext() driving state transitions.",
          "When an awaited Task is not completed, an Awaiter registers a continuation callback, suspending the state machine.",
          "Task<T> is a reference type allocating at least 72 bytes on the managed heap even if the result is already known.",
          "ValueTask<T> is a discriminated union struct that holds either a direct T result or an underlying IValueTaskSource/Task reference.",
          "Never await a ValueTask<T> more than once, never call .Result on an incomplete ValueTask, and do not await them concurrently with Task.WhenAll."
        ],
        keyTakeaways: [
          "Use ValueTask<T> instead of Task<T> for high-frequency methods that frequently complete synchronously (e.g. in-memory cache hits).",
          "Never await a ValueTask<T> multiple times—its underlying state object may be reused from an internal pool.",
          "AsyncLocal<T> flows context (trace IDs, tenant IDs) across asynchronous thread continuations via ExecutionContext.",
          "In ASP.NET Core (.NET Core 1.0+), there is no SynchronizationContext: ConfigureAwait(false) is not strictly required in controllers, but remains best practice in class libraries."
        ],
        codeSample: {
          title: "Zero-Allocation Asynchronous Operations with ValueTask<T>",
          description: "Contrasting heap Task allocations on cache hits with zero-allocation ValueTask<T>.",
          language: "csharp",
          code: `// ValueTask<T> Zero-Allocation Cache Hit Pattern in .NET 9
public class UserCacheService
{
    private readonly Dictionary<int, UserProfile> _memoryCache = new();

    // ✅ Return ValueTask<T>: ZERO heap allocation when served from cache!
    public ValueTask<UserProfile?> GetUserAsync(int userId)
    {
        // Path 1: Synchronous Cache Hit (ZERO Task heap allocation!)
        if (_memoryCache.TryGetValue(userId, out var cachedUser))
        {
            return new ValueTask<UserProfile?>(cachedUser);
        }

        // Path 2: Cache Miss (Fall back to async network/database I/O)
        return new ValueTask<UserProfile?>(FetchFromDatabaseAsync(userId));
    }

    private async Task<UserProfile?> FetchFromDatabaseAsync(int userId)
    {
        // Simulate async database read
        await Task.Delay(50);
        var user = new UserProfile(userId, $"User_{userId}", "active");
        _memoryCache[userId] = user;
        return user;
    }
}

public record UserProfile(int Id, string Username, string Status);`
        },
        quiz: [
          {
            id: "q-cs-asy-1",
            question: "When is returning ValueTask<T> preferred over Task<T> in high-performance C# code?",
            options: [
              "When methods always take more than 10 seconds to complete",
              "When a method frequently completes synchronously (such as cache hits or fast validation), avoiding heap allocation of a Task object",
              "When working with SQL databases only",
              "When the application runs in a web browser"
            ],
            correctIndex: 1,
            explanation: "ValueTask<T> is a value type struct. When an operation completes synchronously (e.g. a cache hit), it returns the result directly on the stack with zero heap allocation, whereas Task<T> always allocates an object on the heap."
          },
          {
            id: "q-cs-asy-2",
            question: "What is an important rule when consuming a ValueTask<T>?",
            options: [
              "It must never be awaited",
              "A ValueTask<T> must only be awaited once, and must not be awaited multiple times or converted to .Result without completing",
              "It must be cast to string",
              "It requires a thread lock"
            ],
            correctIndex: 1,
            explanation: "ValueTask<T> can wrap pooled IValueTaskSource objects that are reset and reused once consumed. Awaiting a ValueTask multiple times can lead to undefined behavior or race conditions."
          },
          {
            id: "q-cs-asy-3",
            question: "What mechanism allows ambient data (like distributed trace IDs or tenant context) to flow across asynchronous thread hops in .NET?",
            options: [
              "ThreadLocal<T>",
              "ExecutionContext and AsyncLocal<T>",
              "Environment variables",
              "Static class fields"
            ],
            correctIndex: 1,
            explanation: "AsyncLocal<T> stores data in the logical ExecutionContext, which the CLR automatically captures and flows across await continuations and ThreadPool worker threads."
          }
        ],
        badgeReward: "Async Plumbing Master",
        playgroundType: "async-valuetask"
      },
      {
        id: "synchronization-semaphores-channels",
        title: "Synchronization Primitives: SemaphoreSlim, Interlocked & System.Threading.Channels",
        subtitle: "Lock-free atomic CAS operations, async resource throttling with SemaphoreSlim, and high-throughput Channels",
        chapterId: "concurrency-threading-async",
        level: "Advanced",
        estimatedMinutes: 24,
        summary: "Master concurrency control and inter-thread communication: Lock-free atomic operations via System.Threading.Interlocked (CompareExchange, Add), asynchronous concurrency throttling with SemaphoreSlim.WaitAsync(), and building high-performance, zero-lock producer-consumer pipelines using System.Threading.Channels.",
        realWorldScenarioTitle: "The Database Overload from 10,000 Unthrottled Async Tasks",
        realWorldScenarioDescription: "A report generator fired 10,000 concurrent 'Task.Run()' queries against a PostgreSQL cluster. The sudden connection surge exhausted the connection pool and crashed the database server. Wrapping the queries with 'SemaphoreSlim(50)' throttled active database calls to 50 concurrent tasks, dropping database CPU from 100% to 35% with zero dropped queries.",
        mentalModelAnalogy: "Locking (lock / Monitor) is like a single-stall restroom: everyone waits in a tight line. SemaphoreSlim is like a nightclub bouncer allowing exactly 50 people on the dance floor at once. System.Threading.Channels is an automated conveyor belt connecting the kitchen (producer) to the buffet (consumer)—items flow continuously with zero traffic jams.",
        underTheHoodNotes: [
          "The 'lock' statement compiles to Monitor.Enter and Monitor.Exit, which cannot be used across 'await' boundaries.",
          "SemaphoreSlim.WaitAsync() supports asynchronous waiting without blocking the calling ThreadPool thread.",
          "Interlocked operations map directly to CPU hardware atomic instructions (e.g. LOCK CMPXCHG on x86) with zero kernel transitions.",
          "Channel<T> provides high-throughput producer-consumer queues, avoiding the locking and allocation overhead of BlockingCollection<T>.",
          "Bounded channels enforce backpressure (BoundedChannelFullMode.Wait), preventing memory exhaustion when producers outpace consumers."
        ],
        keyTakeaways: [
          "Never use 'lock(obj)' around an 'await'—use SemaphoreSlim.WaitAsync() for asynchronous throttling.",
          "Use Interlocked.Increment and Interlocked.CompareExchange for lock-free counters and state flags.",
          "Use Bounded Channels (Channel.CreateBounded<T>) to implement producer-consumer pipelines with automatic backpressure.",
          "Always release SemaphoreSlim inside a finally block to prevent permanent deadlock."
        ],
        codeSample: {
          title: "High-Throughput Channels & SemaphoreSlim Throttling in .NET 9",
          description: "Producer-consumer pipeline with backpressure using System.Threading.Channels.",
          language: "csharp",
          code: `using System.Threading.Channels;

// 1. BOUNDED CHANNEL WITH BACKPRESSURE
// Max 1,000 items in queue; producers await if full!
var channel = Channel.CreateBounded<LogEvent>(new BoundedChannelOptions(1_000)
{
    FullMode = BoundedChannelFullMode.Wait,
    SingleWriter = false,
    SingleReader = true
});

// 2. PRODUCER TASK
var producer = Task.Run(async () => {
    for (int i = 1; i <= 5; i++)
    {
        await channel.Writer.WriteAsync(new LogEvent(i, $"Event payload #{i}"));
        Console.WriteLine($"[Producer] Emitted event {i}");
    }
    channel.Writer.Complete(); // Signal end of stream
});

// 3. CONSUMER TASK (Reads continuously until completed)
var consumer = Task.Run(async () => {
    await foreach (var log in channel.Reader.ReadAllAsync())
    {
        Console.WriteLine($"[Consumer] Processed event #{log.Id}: {log.Message}");
    }
    Console.WriteLine("[Consumer] Channel stream finished cleanly!");
});

await Task.WhenAll(producer, consumer);

// 4. ASYNC THROTTLING VIA SemaphoreSlim
var throttle = new SemaphoreSlim(initialCount: 2, maxCount: 2);
await throttle.WaitAsync();
try
{
    // Max 2 concurrent tasks allowed here
}
finally
{
    throttle.Release();
}

public record LogEvent(int Id, string Message);`
        },
        quiz: [
          {
            id: "q-cs-sync-1",
            question: "Why cannot the standard C# 'lock' statement be used across an 'await' boundary?",
            options: [
              "It is unsupported by the Roslyn compiler because the thread resuming the method after 'await' may be different from the thread that entered the lock",
              "Locks only work with integers",
              "It causes an immediate blue screen of death",
              "Lock is deprecated in C# 13"
            ],
            correctIndex: 0,
            explanation: "Monitor.Enter / lock requires the exact same thread to exit the lock. Because an awaited task can resume execution on a different ThreadPool thread, the compiler prohibits 'await' inside 'lock' blocks. SemaphoreSlim must be used instead."
          },
          {
            id: "q-cs-sync-2",
            question: "What is the primary advantage of System.Threading.Channels over legacy BlockingCollection<T>?",
            options: [
              "It supports async/await natively (ReadAllAsync, WriteAsync) without blocking threads, and features significantly higher throughput with fewer allocations",
              "It runs in the database",
              "It encrypts the payload",
              "It only holds strings"
            ],
            correctIndex: 0,
            explanation: "System.Threading.Channels is engineered specifically for modern async/await codebases, providing non-blocking asynchronous reading and writing with zero thread-blocking."
          },
          {
            id: "q-cs-sync-3",
            question: "How does Interlocked.CompareExchange operate at the hardware CPU level?",
            options: [
              "It sends a network packet",
              "It executes a single atomic hardware instruction (e.g. CMPXCHG) that compares and swaps a memory value without acquiring OS locks",
              "It pauses all other operating system processes",
              "It allocates a new object on the heap"
            ],
            correctIndex: 1,
            explanation: "Interlocked.CompareExchange uses native CPU hardware atomic instructions, executing atomic check-and-swap operations without kernel transitions or thread blocking."
          }
        ],
        badgeReward: "Concurrency Master",
        playgroundType: "synchronization-channels"
      },
      {
        id: "threadpool-work-stealing-starvation",
        title: "ThreadPool Tuning, Work-Stealing Queues & Starvation Prevention",
        subtitle: "Global vs local queues, work-stealing algorithm, Task.Run vs TaskCreationOptions.LongRunning, and sync-over-async pitfalls",
        chapterId: "concurrency-threading-async",
        level: "Master",
        estimatedMinutes: 24,
        summary: "Understand the .NET ThreadPool architecture: How the CLR manages worker threads via global FIFO queues and per-thread LIFO work-stealing queues, how blocking calls (.Result, .Wait()) trigger ThreadPool starvation and 500ms injection delays, when to use TaskCreationOptions.LongRunning, and how to monitor thread pool health in production.",
        realWorldScenarioTitle: "The Sync-Over-Async 500ms ThreadPool Starvation Collapse",
        realWorldScenarioDescription: "A high-traffic web API had one legacy endpoint calling an async database method using '.Result' (sync-over-async). During a traffic surge, all 50 worker threads blocked waiting for results. Because new threads are only injected at a rate of 1-2 per second by the CLR hill-climbing algorithm, incoming requests queued up and response times spiked from 15ms to 45 seconds. Removing '.Result' completely resolved the starvation.",
        mentalModelAnalogy: "The ThreadPool is like an emergency room: worker threads are doctors who quickly treat patients and move to the next. If doctors sit down and stare at a wall waiting for test results (sync-over-async .Result), the waiting room fills up and the hospital manager can only hire one new doctor every 500ms.",
        underTheHoodNotes: [
          "The ThreadPool maintains a global queue and a dedicated local work-stealing queue for each thread.",
          "Threads pop tasks from their own local queue in LIFO order to maximize CPU L1/L2 cache locality.",
          "If a thread runs out of work, it steals tasks from the tail of another thread's local queue in FIFO order.",
          "ThreadPool Starvation occurs when all threads block synchronously (e.g. .GetAwaiter().GetResult()): the Hill Climbing algorithm only injects new threads slowly (1 per 500ms).",
          "TaskCreationOptions.LongRunning hints to the ThreadPool to create a dedicated OS thread instead of queuing to the worker pool."
        ],
        keyTakeaways: [
          "Never use .Result or .Wait() on asynchronous tasks (sync-over-async)—it is the #1 cause of production ThreadPool starvation.",
          "Use TaskCreationOptions.LongRunning only for standing loops or long-lived background listeners that block indefinitely.",
          "Monitor ThreadPool.ThreadCount and CompletedWorkItemCount in production via dotnet-counters.",
          "Tune ThreadPool.SetMinThreads only as an emergency mitigation while fixing root-cause blocking calls."
        ],
        codeSample: {
          title: "Diagnosing ThreadPool Starvation & Work-Stealing Mechanics",
          description: "Contrasting hazardous sync-over-async blocking with proper async scheduling.",
          language: "csharp",
          code: `// .NET ThreadPool Telemetry & Best Practices
ThreadPool.GetMinThreads(out int minWorkers, out int minIOC);
ThreadPool.GetMaxThreads(out int maxWorkers, out int maxIOC);
ThreadPool.GetAvailableThreads(out int availWorkers, out int availIOC);

Console.WriteLine($"ThreadPool Min Workers:       {minWorkers}");
Console.WriteLine($"ThreadPool Max Workers:       {maxWorkers}");
Console.WriteLine($"Active Worker Threads In Use: {maxWorkers - availWorkers}");

// ❌ ANTI-PATTERN: Sync-over-Async (Causes ThreadPool Starvation!)
// Task.Delay(100).Wait(); // BLOCKS current thread!

// ✅ RECOMMENDED: Pure non-blocking async/await
await Task.Delay(100);

// WHEN TO USE TaskCreationOptions.LongRunning:
// For permanent background loops that would otherwise starve a worker thread:
var longRunningTask = Task.Factory.StartNew(() => {
    Console.WriteLine($"[LongRunning] Running on dedicated OS Thread ID: {Environment.CurrentManagedThreadId}");
}, TaskCreationOptions.LongRunning);

await longRunningTask;`
        },
        quiz: [
          {
            id: "q-cs-tp-1",
            question: "What is the primary cause of ThreadPool Starvation in .NET applications?",
            options: [
              "Creating too many strings",
              "Calling synchronous blocking methods (like .Result or .Wait()) on async tasks, holding worker threads hostage while waiting for I/O",
              "Using LINQ expressions",
              "Running on Linux"
            ],
            correctIndex: 1,
            explanation: "Sync-over-async (.Result / .Wait()) ties up ThreadPool worker threads. When traffic spikes, all available threads become blocked, and the slow thread-injection rate (1-2 per second) causes massive request queuing."
          },
          {
            id: "q-cs-tp-2",
            question: "How does the .NET ThreadPool's work-stealing algorithm optimize CPU cache locality?",
            options: [
              "It clears the CPU cache every 10 seconds",
              "Each thread dequeues tasks from its local queue in LIFO (Last-In, First-Out) order so recently accessed data remains in CPU L1/L2 caches",
              "It moves all tasks to the GPU",
              "It runs in alphabetical order"
            ],
            correctIndex: 1,
            explanation: "Threads process their own local tasks in LIFO order because the most recently queued task is most likely to have its data warm in the CPU cache. Work-stealing from other threads occurs in FIFO order."
          },
          {
            id: "q-cs-tp-3",
            question: "When should TaskCreationOptions.LongRunning be specified?",
            options: [
              "On every Task.Run call",
              "For long-lived or permanent operations (like background socket listeners) that would otherwise permanently occupy a ThreadPool worker thread",
              "Only in unit tests",
              "For database queries under 10ms"
            ],
            correctIndex: 1,
            explanation: "TaskCreationOptions.LongRunning hints to the runtime to spawn a dedicated standalone OS thread rather than using an existing ThreadPool worker, preventing pool starvation."
          }
        ],
        badgeReward: "ThreadPool Diagnostician",
        playgroundType: "threadpool-tuning"
      },
      {
        id: "parallel-foreach-async-dataflow",
        title: "Parallel Programming: Parallel.ForEachAsync & TPL Dataflow Blocks",
        subtitle: "MaxDegreeOfParallelism, batching concurrent HTTP requests, and pipeline processing with ActionBlock/TransformBlock",
        chapterId: "concurrency-threading-async",
        level: "Master",
        estimatedMinutes: 24,
        summary: "Execute bounded asynchronous parallel processing: Parallel.ForEachAsync with controlled MaxDegreeOfParallelism and CancellationToken cancellation, and building multi-stage reactive streaming pipelines using TPL Dataflow (TransformBlock, ActionBlock, BufferBlock).",
        realWorldScenarioTitle: "The Unbounded 50,000 Outgoing HTTP Request Crash",
        realWorldScenarioDescription: "A notification broadcaster sent 50,000 push notifications using 'Task.WhenAll(users.Select(SendPushNotification))'. Firing 50,000 simultaneous socket connections overwhelmed the local network interface and triggered DNS resolution timeouts. Switching to 'Parallel.ForEachAsync(users, new ParallelOptions { MaxDegreeOfParallelism = 100 })' smoothly processed all 50,000 notifications in 14 seconds.",
        mentalModelAnalogy: "Task.WhenAll on 50,000 items is like 50,000 cars trying to enter a single toll booth simultaneously—instant gridlock. Parallel.ForEachAsync with MaxDegreeOfParallelism = 100 is like opening 100 parallel highway lanes: cars flow smoothly at maximum speed without crashing into each other.",
        underTheHoodNotes: [
          "Task.WhenAll creates a Task for every single element upfront; Parallel.ForEachAsync partitions work dynamically without allocating all Tasks simultaneously.",
          "ParallelOptions allows setting MaxDegreeOfParallelism and passing a CancellationToken for graceful early termination.",
          "TPL Dataflow (System.Threading.Tasks.Dataflow) provides actor-based pipelining where blocks (BufferBlock, TransformBlock, ActionBlock) pass messages via bounded channels.",
          "Dataflow blocks support completion propagation (LinkTo with PropagateCompletion = true).",
          "Parallel.ForEachAsync is available in modern .NET (6+) as the recommended standard for asynchronous batch processing."
        ],
        keyTakeaways: [
          "Use Parallel.ForEachAsync instead of unbounded Task.WhenAll when making external API or database calls over large collections.",
          "Always specify MaxDegreeOfParallelism based on downstream service rate limits and system resources.",
          "Pass a CancellationToken to ParallelOptions to support instant cancellation and graceful shutdown.",
          "Use TPL Dataflow for staged, multi-step asynchronous processing pipelines with backpressure."
        ],
        codeSample: {
          title: "Bounded Parallelism with Parallel.ForEachAsync & TPL Dataflow",
          description: "Processing 10,000 items concurrently with controlled MaxDegreeOfParallelism and cancellation.",
          language: "csharp",
          code: `using System.Threading.Tasks.Dataflow;

// 1. BOUNDED ASYNCHRONOUS PARALLELISM VIA Parallel.ForEachAsync
var userIds = Enumerable.Range(1, 10_000).ToList();
using var cts = new CancellationTokenSource(TimeSpan.FromSeconds(30));

var options = new ParallelOptions
{
    MaxDegreeOfParallelism = 50, // Exactly 50 concurrent outgoing requests
    CancellationToken = cts.Token
};

int processedCount = 0;

await Parallel.ForEachAsync(userIds, options, async (id, token) => {
    // Simulate non-blocking async network call
    await Task.Delay(10, token);
    Interlocked.Increment(ref processedCount);
});

Console.WriteLine($"Parallel.ForEachAsync completed: {processedCount} items processed!");

// 2. TPL DATAFLOW MULTI-STAGE PIPELINE
// Stage 1: Download & Transform (Concurrency: 4)
var transformBlock = new TransformBlock<int, string>(
    async id => {
        await Task.Delay(5);
        return $"PROCESSED_DATA_{id}";
    },
    new ExecutionDataflowBlockOptions { MaxDegreeOfParallelism = 4 }
);

// Stage 2: Save to Storage (Consumer)
var actionBlock = new ActionBlock<string>(
    data => Console.WriteLine($"Saved: {data}"),
    new ExecutionDataflowBlockOptions { MaxDegreeOfParallelism = 2 }
);

// Link stages with completion propagation
transformBlock.LinkTo(actionBlock, new DataflowLinkOptions { PropagateCompletion = true });

// Post items to pipeline
transformBlock.Post(101);
transformBlock.Post(102);
transformBlock.Complete();

await actionBlock.Completion;
Console.WriteLine("Dataflow pipeline finished!");`
        },
        quiz: [
          {
            id: "q-cs-par-1",
            question: "Why is Parallel.ForEachAsync preferred over Task.WhenAll(items.Select(...)) for large collections (e.g. 50,000 items)?",
            options: [
              "It runs in Python",
              "Task.WhenAll creates all 50,000 Tasks immediately in memory and floods downstream services, while Parallel.ForEachAsync controls concurrency via MaxDegreeOfParallelism",
              "Task.WhenAll only works with integers",
              "Parallel.ForEachAsync is synchronous"
            ],
            correctIndex: 1,
            explanation: "Task.WhenAll fires all tasks simultaneously, which can exhaust memory and trigger socket/database connection timeouts. Parallel.ForEachAsync bounds concurrency to a safe maximum degree."
          },
          {
            id: "q-cs-par-2",
            question: "What does setting 'PropagateCompletion = true' do when linking two TPL Dataflow blocks (blockA.LinkTo(blockB))?",
            options: [
              "It cancels both blocks immediately",
              "When blockA finishes and marks itself complete, it automatically signals blockB to complete as well",
              "It restarts the computer",
              "It doubles memory usage"
            ],
            correctIndex: 1,
            explanation: "PropagateCompletion ensures that when an upstream block finishes processing all items, the downstream block is automatically notified to finish its work and complete."
          },
          {
            id: "q-cs-par-3",
            question: "What happens if a CancellationToken is triggered during Parallel.ForEachAsync execution?",
            options: [
              "The process crashes with a fatal error",
              "The loop stops scheduling new iterations and throws an OperationCanceledException once active iterations finish",
              "It deletes all files on disk",
              "It retries from the beginning"
            ],
            correctIndex: 1,
            explanation: "Triggering the CancellationToken stops the scheduler from starting any new work items and raises an OperationCanceledException after active in-flight tasks conclude."
          }
        ],
        badgeReward: "Parallel Computing Specialist",
        playgroundType: "parallel-programming"
      }
    ]
  }
];

fs.writeFileSync('scratch/dotnet_ch3_ch4.json', JSON.stringify(ch3_ch4, null, 2));
console.log('Successfully generated Chapters 3 and 4 (8 topics).');
