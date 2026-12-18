const fs = require('fs');

const ch1_ch2 = [
  // ==========================================
  // CHAPTER 1: C# 14 / .NET 10 LTS (with C# 15 Highlights)
  // ==========================================
  {
    id: "csharp-clr-memory-anatomy",
    number: 1,
    title: "C# 14 / .NET 10 LTS Fundamentals & Architecture (with C# 15 Highlights)",
    subtitle: "From single-file apps and OOP generics to Tiered JIT, Dynamic PGO, and C# 15 Discriminated Unions",
    description: "Start your journey with modern .NET 10 (LTS): Learn single-file C# scripting (dotnet run app.cs), top-level statements, OOP interfaces, generic constraints, Nullable Reference Types, modern C# 14/15 language features (field keyword, extension members, union types), the CLR Execution Pipeline (Roslyn CIL to Tiered JIT & Dynamic PGO), and generational memory anatomy.",
    level: "Beginner",
    iconName: "Cpu",
    color: "#8b5cf6",
    gradient: "from-purple-500 to-indigo-600",
    topics: [
      {
        id: "csharp-fundamentals-file-based-apps",
        title: "Modern C# 14/15 Fundamentals, File-Based Apps & Value vs Reference Types",
        subtitle: "Single-file C# scripting (dotnet run app.cs), top-level statements, primitive types, and stack vs heap allocation",
        chapterId: "csharp-clr-memory-anatomy",
        level: "Beginner",
        estimatedMinutes: 20,
        summary: "Master modern .NET 10 (LTS) fundamentals: Zero-ceremony File-Based C# Apps ('dotnet run script.cs' without .csproj or .sln files), top-level statements, primitive value types (int, double, bool, decimal) vs reference types, stack frame allocation vs garbage-collected heap allocation, string interpolation, and null-conditional assignment (obj?.Prop = val).",
        realWorldScenarioTitle: "The Legacy Enterprise Boilerplate Tax & Scripting Overhead",
        realWorldScenarioDescription: "A platform team maintaining legacy .NET Framework 4.8 utilities spent 30 minutes setting up a multi-project solution just to write a 20-line database migration script. Modernizing to .NET 10 LTS single-file C# scripting ('dotnet run script.cs') and top-level statements eliminated 100% of the project file ceremony, letting engineers run verified, type-safe C# scripts instantly.",
        mentalModelAnalogy: "A single-file C# app is like a self-contained power tool—plug it in and run immediately with zero assembly required. A value type (int, struct) is like cash stored in your wallet (the CPU stack frame) for instant access. A reference type (class, string) is like a bank locker key in your wallet: the key sits on the stack, while the locker content lives in the bank vault (the managed heap).",
        underTheHoodNotes: [
          "In .NET 10+, File-Based Apps allow running standalone '.cs' files directly using 'dotnet run app.cs' without requiring a .csproj file or dotnet new overhead.",
          "Top-level statements are syntactic sugar: Roslyn automatically synthesizes an internal Program class with an async Task Main(string[] args) entry point.",
          "Value types (structs, primitives) reside directly on the execution stack when declared locally, or inline inside the containing object if declared as class fields.",
          "Reference types (classes, strings, arrays) always allocate an object header (MethodTable pointer + SyncBlockIndex, 16-24 bytes on 64-bit) on the managed heap.",
          "The 'decimal' type is a 128-bit fixed-point value type with 28-29 significant digits, eliminating IEEE 754 floating-point rounding errors in currency and finance calculations."
        ],
        keyTakeaways: [
          "Use File-Based Apps ('dotnet run app.cs') in .NET 10+ for rapid scripting, CLI utilities, and micro-benchmarks without project boilerplate.",
          "Top-level statements eliminate legacy Program.Main ceremony while preserving full C# typing and async capabilities.",
          "Local value types live on the CPU stack; reference types allocate an object on the managed heap and store a pointer on the stack.",
          "Use 'decimal' for financial and monetary calculations; use 'double' or 'float' for scientific and graphic workloads."
        ],
        codeSample: {
          title: "Single-File C# 14 App with Top-Level Statements & Value vs Reference Memory",
          description: "A standalone .NET 10 single-file script demonstrating stack value types, heap reference types, and null-conditional assignments.",
          language: "csharp",
          code: `// .NET 10 LTS: Run directly with 'dotnet run app.cs' - No .csproj required!
// Top-Level Statements: Zero boilerplate entry point

// 1. Value Types (Stack allocated, 0 GC overhead)
int requestCount = 50_000;
decimal transactionAmount = 1_499.95m; // 128-bit precision currency
bool isSettled = true;

// 2. Reference Types (Pointer on stack, Object header + fields on heap)
var customer = new CustomerRecord("Alice Sterling", "alice@edxpro.in");

// 3. Null-Conditional Assignment (C# 14)
CustomerProfile? profile = customer.GetProfile();
profile?.DisplayName = "Alice S."; // Safe null-conditional assignment!

Console.WriteLine($"Processed {requestCount:N0} orders for {customer.Name} (\${transactionAmount:F2})");
Console.WriteLine($"Profile: {profile?.DisplayName ?? "Pending"}");

// Data structure definition
public record CustomerRecord(string Name, string Email)
{
    public CustomerProfile? GetProfile() => new CustomerProfile { DisplayName = Name };
}

public class CustomerProfile
{
    public string DisplayName { get; set; } = string.Empty;
}`
        },
        quiz: [
          {
            id: "q-cs-fund-1",
            question: "How can developers execute standalone single-file C# programs without a .csproj file in modern .NET?",
            options: [
              "By using 'dotnet run app.cs' directly from the command line",
              "By compiling to a legacy VBScript wrapper",
              "By uploading the file to a cloud portal first",
              "Single-file execution is unsupported in .NET"
            ],
            correctIndex: 0,
            explanation: "Modern .NET supports File-Based Apps, enabling developers to run standalone .cs files directly via 'dotnet run app.cs' without creating .csproj or .sln files."
          },
          {
            id: "q-cs-fund-2",
            question: "Where is a local primitive variable (like int or decimal) declared inside a method allocated in the .NET CLR?",
            options: [
              "On the Large Object Heap (LOH)",
              "Directly on the current thread's execution stack frame",
              "In the Pinned Object Heap (POH)",
              "In the AppDomain shared string intern pool"
            ],
            correctIndex: 1,
            explanation: "Local value types declared within a method are stored directly on the thread's stack frame and are freed automatically when the method exits without invoking the Garbage Collector."
          },
          {
            id: "q-cs-fund-3",
            question: "Why should monetary and currency calculations in C# use 'decimal' rather than 'double'?",
            options: [
              "decimal is 10 times faster than double on GPUs",
              "decimal uses base-10 fractional representation, avoiding binary floating-point rounding errors (e.g. 0.1 + 0.2 != 0.3 in IEEE 754)",
              "decimal uses 8 bits of memory",
              "double cannot store negative numbers"
            ],
            correctIndex: 1,
            explanation: "decimal stores numbers in base-10 with 28-29 significant digits, ensuring precision without binary rounding artifacts that corrupt financial transactions."
          }
        ],
        badgeReward: "C# 14 Foundation Architect",
        playgroundType: "csharp-fundamentals"
      },
      {
        id: "csharp-oop-interfaces-generics-nullables",
        title: "Object-Oriented Architecture, Interfaces, Generics & Nullable Reference Types",
        subtitle: "Polymorphism, interface contracts, generic constraints, Func/Action delegates, and Roslyn null-safety",
        chapterId: "csharp-clr-memory-anatomy",
        level: "Beginner",
        estimatedMinutes: 24,
        summary: "Build rock-solid enterprise domain models: Interface contracts (loose coupling, test mockability), abstract classes, generic types with constraints ('where T : class, new()'), delegates (Func<T>, Action<T>), lambda expressions, and Nullable Reference Types (<Nullable>enable</Nullable>) with static flow analysis to eliminate NullReferenceExceptions at compile time.",
        realWorldScenarioTitle: "The NullReferenceException Outage & Brittle Concrete Coupling",
        realWorldScenarioDescription: "A retail order processing service crashed during Black Friday when a payment provider returned an unexpected null address, resulting in an unhandled NullReferenceException. Refactoring to strict Nullable Reference Types with compiler flow analysis and interface abstraction (IPaymentProcessor) caught all null paths at build time and enabled seamless multi-gateway failover.",
        mentalModelAnalogy: "An interface is like an electrical wall socket standard (NEMA or Europlug): appliances don't care who generates the electricity (coal, solar, nuclear) as long as the plug fits the socket. Nullable Reference Types are like a security metal detector at the gate: any luggage that might contain null must be explicitly declared and inspected before passing.",
        underTheHoodNotes: [
          "Nullable Reference Types (NRT) enforce null-safety at compile time via Roslyn static flow analysis; at runtime, references remain standard CLR pointers.",
          "The '!' null-forgiving operator instructs the Roslyn compiler to suppress null warnings when the developer guarantees the value cannot be null.",
          "Interface method calls resolve via the Virtual Method Table (VTable) and Interface Method Table (IMT) in the class MethodTable.",
          "Generics in .NET provide true reification: List<int> and List<string> have separate, specialized native machine code generated at runtime with zero boxing.",
          "Func<T1, TResult> and Action<T1> are type-safe delegate pointers that encapsulate method references and lambda closures."
        ],
        keyTakeaways: [
          "Always enable <Nullable>enable</Nullable> in .csproj to eliminate NullReferenceException bugs at compile time.",
          "Program to interfaces (IService) rather than concrete classes to ensure modularity and clean test mockability.",
          "Leverage generic constraints ('where T : IEntity') to enforce type capabilities without runtime reflection overhead.",
          "Use Func and Action delegates for functional parameterization and callback pipelines."
        ],
        codeSample: {
          title: "Interface Architecture, Generics & Nullable Flow Analysis",
          description: "Generic repository contract with strict null-safety and delegate pipeline processing.",
          language: "csharp",
          code: `// Interfaces, Generics & Nullable Reference Types (<Nullable>enable</Nullable>)

// 1. Interface contract for loose coupling
public interface IRepository<T> where T : class, IEntity
{
    Task<T?> FindByIdAsync(Guid id); // T? explicitly indicates it may be null!
    Task AddAsync(T entity);
}

public interface IEntity
{
    Guid Id { get; }
}

// 2. Concrete Domain Model
public sealed record Order(Guid Id, string CustomerEmail, decimal Total) : IEntity;

// 3. Generic In-Memory Service with Func delegate filter
public class OrderService(IRepository<Order> repository)
{
    public async Task<string> ProcessOrderAsync(Guid orderId, Func<Order, bool> approvalRule)
    {
        // Compiler knows 'order' can be null!
        Order? order = await repository.FindByIdAsync(orderId);

        // Compiler flow analysis prevents dereferencing null:
        if (order is null)
        {
            return "Order Not Found (HTTP 404)";
        }

        // Safe! Compiler knows 'order' is guaranteed non-null here:
        if (!approvalRule(order))
        {
            return $"Order {order.Id} rejected by compliance rule.";
        }

        return $"Order {order.Id} approved for {order.CustomerEmail} (\${order.Total:F2})";
    }
}`
        },
        quiz: [
          {
            id: "q-cs-oop-1",
            question: "How do .NET Generics differ from Java Generics under the hood?",
            options: [
              "Java generics are reified at runtime, while C# erases all type information",
              ".NET generics are reified at runtime: value types generate specialized native code without boxing, whereas Java erases generics at compile time (type erasure)",
              ".NET generics only support reference types",
              ".NET generics are evaluated exclusively via reflection"
            ],
            correctIndex: 1,
            explanation: ".NET generics are reified: the CLR retains generic type metadata at runtime, generating specialized, zero-boxing machine code for value types like List<int>."
          },
          {
            id: "q-cs-oop-2",
            question: "What does enabling Nullable Reference Types (<Nullable>enable</Nullable>) do at runtime?",
            options: [
              "It automatically throws exceptions whenever any variable is set to null",
              "Nothing at runtime: it is a compile-time static flow analysis feature enforced by the Roslyn compiler",
              "It doubles the memory size of all reference pointers",
              "It converts all classes into structs"
            ],
            correctIndex: 1,
            explanation: "Nullable Reference Types are a compile-time feature. At runtime, a string? and a string are both standard CLR pointers with identical memory representation."
          }
        ],
        badgeReward: "Type Safety Commander",
        playgroundType: "csharp-oop-generics"
      },
      {
        id: "csharp-modern-language-evolution",
        title: "Modern C# 14 & 15 Language Evolution: Primary Constructors, field Keyword & Extension Members",
        subtitle: "Primary constructors, collection expressions, the field keyword, extension properties/static extensions, and records",
        chapterId: "csharp-clr-memory-anatomy",
        level: "Beginner",
        estimatedMinutes: 22,
        summary: "Leverage cutting-edge C# 14 & C# 15 features: Primary constructors on classes and structs, Collection Expressions ([..a, ..b]) with spread syntax, the 'field' keyword for clean backing-field access without manual private fields, Extension Members (extension properties and static extension methods), and record value-equality.",
        realWorldScenarioTitle: "Eliminating 60% Constructor & Backing-Field Boilerplate",
        realWorldScenarioDescription: "An enterprise codebase had 45,000 lines of manual backing fields ('private string _name; public string Name { get => _name; set => _name = value.Trim(); }') and verbose constructor dependency assignment. Upgrading to C# 14's 'field' keyword and primary constructors eliminated over 25,000 lines of boilerplate while making property validation immediately obvious.",
        mentalModelAnalogy: "Primary constructors are like ordering a pre-assembled modular furniture unit instead of assembling 50 loose screws: dependencies pass straight into the class body. The 'field' keyword is like having an automatic built-in drawer inside your desk—you can organize and inspect items as they go in without building a separate storage locker in the hallway.",
        underTheHoodNotes: [
          "Primary constructor parameters on classes are in scope throughout the class body; the compiler synthesizes private backing fields only if referenced in methods.",
          "Collection expressions ('int[] arr = [1, 2, 3];') are lowered by Roslyn into stackalloc or inline Span initialization for optimal memory efficiency.",
          "The 'field' keyword (C# 14) accesses the compiler-synthesized backing field directly inside property getters and setters without requiring explicit private field declarations.",
          "Extension Members (C# 14/15) allow defining extension properties and static extension methods on types without modifying the underlying class.",
          "Records automatically generate value-based Equals(), GetHashCode(), ToString(), and the 'with' non-destructive mutation operator."
        ],
        keyTakeaways: [
          "Use Primary Constructors on services and records to inject dependencies directly into the class scope.",
          "Use Collection Expressions ('[..items, newItem]') for unified, zero-ceremony collection and span initialization.",
          "Adopt the 'field' keyword in property setters for clean validation ('set => field = value.Trim();').",
          "Use Extension Members to cleanly extend existing APIs with domain-specific properties and static factories."
        ],
        codeSample: {
          title: "C# 14 / 15 Modern Features: field Keyword, Collection Expressions & Extension Members",
          description: "Production example showcasing primary constructors, the field keyword, and collection expressions.",
          language: "csharp",
          code: `// C# 14 & C# 15 Modern Language Features (.NET 10 LTS)

// 1. Primary Constructor on Class with Dependency Injection
public class ProductCatalogService(ILogger<ProductCatalogService> logger)
{
    // 2. The 'field' keyword (C# 14) for auto-backing field validation!
    public string CatalogName
    {
        get => field;
        set => field = string.IsNullOrWhiteSpace(value) 
            ? throw new ArgumentException("Catalog name cannot be blank") 
            : value.Trim();
    } = "Default Enterprise Catalog";

    // 3. Collection Expressions & Spread Operator (C# 12-14)
    public List<string> GetSupportedCurrencies()
    {
        string[] baseCurrencies = ["USD", "EUR", "GBP"];
        string[] regionalCurrencies = ["JPY", "CAD", "AUD"];
        
        // Spread operator combines collections cleanly:
        List<string> all = [.. baseCurrencies, .. regionalCurrencies, "CHF"];
        return all;
    }
}

// 4. Records with value-equality and 'with' non-destructive mutation
public record OrderItem(string Sku, int Quantity, decimal UnitPrice);

// Usage:
// var item1 = new OrderItem("KEYBOARD-PRO", 1, 99.99m);
// var item2 = item1 with { Quantity = 2 }; // Non-destructive copy!`
        },
        quiz: [
          {
            id: "q-cs-mod-1",
            question: "What problem does the C# 14 'field' keyword solve in property definitions?",
            options: [
              "It converts the property into a global static variable",
              "It provides direct access to the compiler-synthesized backing field, avoiding the need to manually declare private backing fields (e.g. 'private string _name')",
              "It forces properties to be saved to a database table",
              "It disables garbage collection for the property"
            ],
            correctIndex: 1,
            explanation: "The 'field' keyword allows property accessors (like set => field = value.Trim()) to interact with the auto-generated backing field directly, removing repetitive private field declarations."
          },
          {
            id: "q-cs-mod-2",
            question: "What does the Collection Expression syntax '[..a, ..b, 100]' do in modern C#?",
            options: [
              "It generates a syntax error in C#",
              "It creates a new collection containing all elements from 'a', all elements from 'b', followed by 100, using the spread operator (..)",
              "It deletes elements from 'a' and 'b'",
              "It performs integer subtraction on the arrays"
            ],
            correctIndex: 1,
            explanation: "Collection expressions use brackets '[]' and the spread operator '..' to flatten and concatenate collections into arrays, lists, or spans with zero boilerplate."
          }
        ],
        badgeReward: "Modern C# 14 Innovator",
        playgroundType: "csharp-modern-syntax"
      },
      {
        id: "csharp-clr-execution-pipeline",
        title: "CLR Execution Pipeline, Roslyn CIL & Tiered JIT with Dynamic PGO",
        subtitle: "From C# source code to Common Intermediate Language (CIL), Tier 0 QuickJIT, and Dynamic PGO Tier 1 machine code",
        chapterId: "csharp-clr-memory-anatomy",
        level: "Beginner",
        estimatedMinutes: 24,
        summary: "Understand what happens when .NET executes your code: How the Roslyn compiler lowers C# into Common Intermediate Language (CIL bytecode) and metadata tables, how the CoreCLR class loader and execution engine bootstrap assemblies, how Tiered Compilation works (Tier 0 QuickJIT for near-instant startup, call counters, and Tier 1 Dynamic Profile-Guided Optimization for high-throughput machine code), and how loop cloning and AVX-512 hardware intrinsics accelerate production execution.",
        realWorldScenarioTitle: "The Cold-Start Trap vs High-Throughput Optimization",
        realWorldScenarioDescription: "A high-frequency payment gateway noticed that the first 50 requests were 10x slower than subsequent requests. By inspecting the CLR execution logs, they realized Tier 0 QuickJIT compiles methods fast with minimal optimization; once call thresholds were crossed, Tier 1 with Dynamic PGO kicked in, devirtualizing interface calls and inlining hot paths, dropping P99 latency to 1.2 ms.",
        mentalModelAnalogy: "Tiered JIT is like a professional racing team: Tier 0 is the quick warmup lap to ensure the engine starts and functions safely without delay. Once the car hits the main straightaway (the call threshold), the pit crew swaps in custom aerodynamic tuning (Dynamic PGO Tier 1) tailored specifically to the race track conditions.",
        underTheHoodNotes: [
          "Roslyn emits CIL (Common Intermediate Language, ECMA-335) bytecode into a PE (Portable Executable) file with embedded metadata tables.",
          "CoreCLR loads assemblies, verifies type safety, resolves MethodTables, and synthesizes JIT stubs.",
          "Tier 0 (QuickJIT) compiles without optimizations to maximize startup speed; methods with loops can use On-Stack Replacement (OSR) to promote to Tier 1 mid-execution.",
          "Dynamic PGO (Profile-Guided Optimization) inserts instrumentation counters during Tier 0 execution to measure type frequencies, branch probabilities, and loop trip counts.",
          "Tier 1 uses PGO data to perform devirtualization (turning virtual calls into direct non-virtual calls) and inlining hot branches."
        ],
        keyTakeaways: [
          "C# code does not compile directly to machine code; Roslyn emits CIL bytecode, which CoreCLR JIT-compiles just-in-time.",
          "Tier 0 QuickJIT ensures fast process startup; Tier 1 Dynamic PGO delivers peak throughput for hot methods.",
          "Dynamic PGO allows .NET to outperform statically ahead-of-time compiled code in scenarios with high polymorphism through speculative devirtualization.",
          "Always warm up performance-critical services before subjecting them to critical live production traffic."
        ],
        codeSample: {
          title: "Tiered Compilation, Dynamic PGO & On-Stack Replacement (OSR)",
          description: "Demonstrating how hot method execution triggers Tier 1 JIT re-compilation in CoreCLR.",
          language: "csharp",
          code: `// CoreCLR Tiered Compilation & Dynamic PGO Demo
using System.Diagnostics;
using System.Runtime.CompilerServices;

Console.WriteLine("CoreCLR Tiered JIT & Dynamic PGO Active");

// Warmup loop: Tier 0 -> Tier 1 Transition
// Calling the method repeatedly triggers PGO instrumentation:
for (int i = 0; i < 35; i++)
{
    var sw = Stopwatch.StartNew();
    long result = ComputeHashSum(100_000);
    sw.Stop();
    
    string tier = i >= 30 ? "Tier 1 (Dynamic PGO Optimized)" : "Tier 0 (QuickJIT)";
    if (i % 10 == 0 || i >= 30)
    {
        Console.WriteLine($"Iteration {i,2}: {sw.Elapsed.TotalMicroseconds,6:F1} µs | JIT State: {tier}");
    }
}

// Hot path method optimized by Dynamic PGO Tier 1
[MethodImpl(MethodImplOptions.NoInlining)]
static long ComputeHashSum(int iterations)
{
    long sum = 0;
    for (int j = 0; j < iterations; j++)
    {
        sum += (j ^ 0x55555555);
    }
    return sum;
}`
        },
        quiz: [
          {
            id: "q-cs-jit-1",
            question: "What is the primary role of Tier 0 (QuickJIT) in the .NET CoreCLR?",
            options: [
              "To perform maximum AVX-512 vectorization immediately",
              "To compile CIL bytecode into machine code as quickly as possible with minimal optimization, maximizing application startup speed",
              "To interpret bytecode like a Python script",
              "To encrypt the assembly binaries"
            ],
            correctIndex: 1,
            explanation: "Tier 0 prioritizes compilation speed over code quality, getting methods running with minimal latency so the application starts up near-instantly."
          },
          {
            id: "q-cs-jit-2",
            question: "How does Dynamic PGO (Profile-Guided Optimization) improve Tier 1 performance in .NET 10?",
            options: [
              "By asking the developer to manually write assembly language",
              "By using execution profiles collected during Tier 0 to devirtualize polymorphic calls, inline hot branches, and eliminate dead code",
              "By running garbage collection every 5 milliseconds",
              "By disabling thread synchronization"
            ],
            correctIndex: 1,
            explanation: "Dynamic PGO uses real-world telemetry collected during Tier 0 execution (e.g. which concrete types actually flow through interfaces) to compile highly specialized Tier 1 machine code."
          }
        ],
        badgeReward: "CoreCLR Runtime Specialist",
        playgroundType: "clr-tiered-jit"
      },
      {
        id: "csharp-memory-anatomy-gc-pattern-matching",
        title: "Memory Anatomy, Generational GC, Pattern Matching & C# 15 Discriminated Unions",
        subtitle: "Object Header, MethodTable, Gen 0/1/2 GC & LOH/POH, advanced pattern matching, and union types",
        chapterId: "csharp-clr-memory-anatomy",
        level: "Beginner",
        estimatedMinutes: 24,
        summary: "Master low-level .NET memory layout and type-safe state modeling: 64-bit Object Header (SyncBlockIndex, hash code) and MethodTable pointer (TypeHandle), Generational Garbage Collector (Gen 0 ephemeral, Gen 1, Gen 2, Large Object Heap >= 85,000 bytes, Pinned Object Heap), advanced pattern matching (relational, property, positional, list patterns), and C# 15 Discriminated Union Types for exhaustive compile-time checked domain modeling.",
        realWorldScenarioTitle: "The Gen 2 GC Latency Spike & Unchecked State Machine",
        realWorldScenarioDescription: "An algorithmic trading engine suffered 80ms latency spikes when temporary 90 KB byte buffers were allocated on every order, landing directly on the Large Object Heap (LOH) and triggering full Gen 2 GC sweeps. Furthermore, an unhandled payment state caused orders to hang. Migrating to ArrayPool recycling and C# 15 Discriminated Unions eliminated Gen 2 GC pauses and ensured all order states were exhaustively handled at compile time.",
        mentalModelAnalogy: "The .NET GC is like a municipal recycling service with 3 tiers: Gen 0 is the daily curbside recycling bin (emptied instantly). Gen 1 is the neighborhood transfer station. Gen 2 is the regional landfill: clearing it takes massive machinery and stops traffic (GC pause). Discriminated Unions are like a sealed envelope containing exactly one of three pre-authorized documents: you can never receive an undefined or invalid document type.",
        underTheHoodNotes: [
          "Every reference object on the 64-bit CLR heap has a 16-byte overhead: an 8-byte Object Header (SyncBlockIndex/hash code) and an 8-byte MethodTable pointer.",
          "Objects >= 85,000 bytes bypass Gen 0 and allocate directly on the Large Object Heap (LOH), which is only collected during full Gen 2 sweeps.",
          "The Pinned Object Heap (POH) stores objects pinned in memory for native interop, preventing GC heap fragmentation.",
          "Pattern matching switch expressions are compiled by Roslyn into jump tables or binary decision trees for sub-nanosecond evaluation.",
          "C# 15 Discriminated Unions provide closed type hierarchies where a variable can only hold one of a fixed set of types, verified exhaustively by the compiler."
        ],
        keyTakeaways: [
          "Every heap reference object carries 16 bytes of CLR metadata (Object Header + MethodTable pointer).",
          "Avoid allocating objects >= 85,000 bytes in hot paths to prevent Large Object Heap (LOH) pressure and Gen 2 pauses.",
          "Use advanced pattern matching (property, relational, list patterns) instead of nested if-else ladders for clean, branch-optimized logic.",
          "C# 15 Discriminated Unions eliminate invalid domain states by enforcing exhaustive compile-time checking across closed type hierarchies."
        ],
        codeSample: {
          title: "Memory Anatomy, Advanced Pattern Matching & C# 15 Discriminated Unions",
          description: "Contrasting heap object metadata with pattern matching and type-safe Discriminated Unions.",
          language: "csharp",
          code: `// Memory Anatomy, Pattern Matching & C# 15 Discriminated Unions

// 1. C# 15 Discriminated Union (Closed Type Hierarchy)
// An OrderResult can ONLY be Success, Rejected, or PendingReview:
public abstract record OrderResult
{
    public sealed record Success(Guid OrderId, decimal Amount) : OrderResult;
    public sealed record Rejected(string ReasonCode, string Details) : OrderResult;
    public sealed record PendingReview(Guid OrderId, string RequiredRole) : OrderResult;
}

public class OrderWorkflowEngine
{
    // 2. Exhaustive Pattern Matching on Discriminated Union
    public string ProcessResult(OrderResult result) => result switch
    {
        OrderResult.Success { Amount: > 10_000 } s 
            => $"High-Value Order {s.OrderId} Settled (\${s.Amount:N2})",
            
        OrderResult.Success s 
            => $"Standard Order {s.OrderId} Settled (\${s.Amount:N2})",
            
        OrderResult.Rejected { ReasonCode: "INSUFFICIENT_FUNDS" } r 
            => $"Failed: Balance error - {r.Details}",
            
        OrderResult.Rejected r 
            => $"Rejected: {r.ReasonCode} - {r.Details}",
            
        OrderResult.PendingReview p 
            => $"Escalated to {p.RequiredRole} for Order {p.OrderId}"
            
        // Exhaustive: No default '_' required because all Union cases are covered!
    };

    // 3. List Pattern Matching (C# 11-14)
    public string CategorizeTransactions(int[] numbers) => numbers switch
    {
        [] => "Empty batch",
        [var single] => $"Single transaction: {single}",
        [0, .. var rest, 999] => $"Standard batch starting with 0 and ending with 999 ({rest.Length} inner items)",
        [> 500, ..] => "High-priority batch starting with value > 500",
        _ => "General batch"
    };
}`
        },
        quiz: [
          {
            id: "q-cs-mem-1",
            question: "What is the threshold size at which an object allocates directly on the Large Object Heap (LOH)?",
            options: [
              "1,024 bytes (1 KB)",
              "85,000 bytes (~85 KB)",
              "1,048,576 bytes (1 MB)",
              "Objects never allocate directly on LOH"
            ],
            correctIndex: 1,
            explanation: "Objects 85,000 bytes or larger bypass Gen 0 and allocate directly on the Large Object Heap (LOH) to avoid expensive copying during generational collections."
          },
          {
            id: "q-cs-mem-2",
            question: "What is the primary benefit of C# 15 Discriminated Unions over open class inheritance?",
            options: [
              "They run on Windows only",
              "They define a closed set of permitted types, allowing the compiler to enforce exhaustive checking in switch expressions without missing unhandled states",
              "They disable the garbage collector",
              "They convert all code into JavaScript"
            ],
            correctIndex: 1,
            explanation: "Discriminated Unions ensure that all possible variants of a domain state are known at compile time, eliminating invalid runtime states and missing switch cases."
          }
        ],
        badgeReward: "Memory & Pattern Master",
        playgroundType: "csharp-pattern-matching"
      }
    ]
  },

  // ==========================================
  // CHAPTER 2: COLLECTIONS, LINQ & MEMORY SAFETY
  // ==========================================
  // Keep Chapter 2's 5 deep topics intact
  JSON.parse(fs.readFileSync('scratch/dotnet_ch1_ch2.json'))[1]
];

fs.writeFileSync('scratch/dotnet_ch1_ch2.json', JSON.stringify(ch1_ch2, null, 2));
console.log('Successfully updated Chapters 1 and 2 (10 topics).');
