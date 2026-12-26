---
title: ".NET Dependency Injection Lifetimes: Avoiding Captive Dependencies in Production"
category: ".NET"
date: "2026-12-26"
readTime: "8 min read"
excerpt: "Understand ASP.NET Core Singleton, Scoped, and Transient DI lifetimes, eliminate captive DbContext bugs, and build clean Minimal APIs in modern .NET."
subdomainUrl: "https://dotnet.edxpro.in"
tags: ["dotnet", "csharp", "dependency-injection", "backend", "aspnet"]
---

## The Core Mental Model: Lifetimes Flow Narrow-to-Wide, Never Wide-to-Narrow

ASP.NET Core ships with a fast, built-in **Dependency Injection (DI)** container that powers everything from controllers and Minimal APIs to background `IHostedService` workers. Every registered service chooses one of three lifetimes:
- **`Transient`** — creates a brand-new instance *every single time* it is requested (best for tiny, stateless utilities).
- **`Scoped`** — creates **one shared instance per HTTP request** (or explicit DI scope), then disposes it cleanly when the request ends (ideal for EF Core **`DbContext`**, unit-of-work classes, and per-request user context).
- **`Singleton`** — creates **one single instance for the entire lifetime of the application process** (ideal for thread-safe caches, configuration snapshots, and `HttpClient` factories).

The golden rule of DI lifetimes is simple: **a service may depend on another service with an equal or longer lifetime, never a shorter one.** Injecting a `Scoped` service (like `AppDbContext`) into a `Singleton` service creates a **captive dependency**—trapping a single non-thread-safe database context inside a global object shared across every concurrent user until production crashes under load!

## A Realistic Production Scenario: The Concurrent `DbContext` Crash

Consider a .NET Minimal API service that added a nightly/continuous `BackgroundService` worker to process pending invoice emails every thirty seconds. Because `BackgroundService` is registered as a **`Singleton`**, the developer injected `AppDbContext` directly into the worker's constructor—accidentally triggering the classic captive-dependency bug.

On a developer's laptop with one request at a time, everything ran smoothly. In production—when an HTTP endpoint and the background worker overlapped—the service crashed intermittently with `InvalidOperationException: A second operation was started on this context instance before a previous operation completed`, accompanied by steadily climbing memory usage because EF Core's change tracker kept caching every entity ever queried!

Fixing the worker to inject **`IServiceScopeFactory`** and open a fresh `using var scope = _scopeFactory.CreateScope();` inside each loop iteration resolved both the concurrency crash and the memory leak immediately.

## Before and After: Captive `DbContext` vs. Safe `IServiceScopeFactory`

Notice how explicit per-iteration scopes give background workers the exact same safe lifecycle that HTTP requests receive automatically.

```csharp
// Before: Singleton BackgroundService traps a Scoped DbContext forever!
public class InvoiceWorker : BackgroundService
{
    private readonly AppDbContext _db; // Captive dependency bug!

    public InvoiceWorker(AppDbContext db) => _db = db;

    protected override async Task ExecuteAsync(CancellationToken ct)
    {
        while (!ct.IsCancellationRequested)
        {
            var pending = await _db.Invoices.Where(i => !i.Sent).ToListAsync(ct);
            await Task.Delay(TimeSpan.FromSeconds(30), ct);
        }
    }
}

// After: inject IServiceScopeFactory & create a fresh scope per iteration
public class InvoiceWorker : BackgroundService
{
    private readonly IServiceScopeFactory _scopeFactory;

    public InvoiceWorker(IServiceScopeFactory scopeFactory)
        => _scopeFactory = scopeFactory;

    protected override async Task ExecuteAsync(CancellationToken ct)
    {
        while (!ct.IsCancellationRequested)
        {
            using var scope = _scopeFactory.CreateScope();
            var db = scope.ServiceProvider.GetRequiredService<AppDbContext>();

            var pending = await db.Invoices.Where(i => !i.Sent).ToListAsync(ct);
            // Send emails, SaveChangesAsync...
            await Task.Delay(TimeSpan.FromSeconds(30), ct);
        }
    }
}
```

When the `using var scope` block ends, ASP.NET Core disposes both the scope and the `AppDbContext`, releasing tracked entities and returning the underlying database connection cleanly to the pool.

## Common Pitfalls and Debugging Tips

**1. Disabling scope validation in development/CI.** By default, ASP.NET Core enables `ValidateScopes` and `ValidateOnBuild` in the `Development` environment—immediately throwing a loud startup error the moment a `Singleton` accidentally depends on a `Scoped` service. Keep those checks turned on in your integration test host so captive dependencies never sneak past CI into production.

**2. Injecting raw `new HttpClient()` per request instead of `IHttpClientFactory`.** Creating and disposing `HttpClient` manually on every HTTP call can exhaust OS ephemeral TCP ports (`TIME_WAIT` socket exhaustion), while holding one static `HttpClient` ignores DNS updates. Always register typed clients via `builder.Services.AddHttpClient<MyClient>()`, which manages handler pooling and DNS rotation automatically.

**3. Storing mutable per-user state inside a `Singleton`.** Because a `Singleton` executes concurrently across threads handling different customers, storing fields like `private string _currentUserId` inside it causes cross-tenant data leaks! Keep singletons immutable or strictly thread-safe (`ConcurrentDictionary`, locks, or `Interlocked`).

**4. Forgetting `AsNoTracking()` on read-only EF Core queries.** Even with properly scoped `DbContext` instances, loading thousands of rows into a dashboard list without `.AsNoTracking()` allocates unnecessary snapshot tracking dictionaries and slows garbage collection. Add `.AsNoTracking()` on read-only endpoints to cut allocations cleanly.

**5. Using `service.Wait()` or `.Result` inside async Minimal API handlers.** Blocking synchronously on async tasks inside ASP.NET Core starves the .NET thread pool during traffic spikes. Always propagate `async`/`await` end to end and forward the request `CancellationToken` to EF Core and `HttpClient` calls so aborted client requests stop server work early.

## Comparison: .NET DI Service Lifetimes

| Lifetime | Instance Created | Thread-Safety Required? | Best Fit |
| --- | --- | --- | --- |
| `Transient` | Every injection / resolve | Usually no | Small stateless helpers, validators |
| `Scoped` | Once per HTTP request / scope | Within single request | EF Core `DbContext`, repositories, unit of work |
| `Singleton` | Once per app process | **Yes (mandatory)** | Caches, configuration, `IServiceScopeFactory` |

## Clean Service Boundaries in Minimal APIs

Modern .NET Minimal APIs shine when you keep route handlers thin: accept validated request DTOs and `CancellationToken`, resolve `Scoped` domain services cleanly via parameter injection, and map outcomes explicitly using `TypedResults` (`TypedResults.Ok(...)`, `TypedResults.NotFound()`, `TypedResults.Problem(...)`). For background workers or Blazor Server components that manage many short concurrent database operations outside an HTTP request, `AddDbContextFactory<AppDbContext>()` provides an even cleaner alternative to injecting `IServiceScopeFactory` manually—letting each operation create and dispose its own lightweight `DbContext` in two lines. Pairing those patterns with .NET 8+ **Keyed Services** (when selecting among multiple implementations of the same interface) and `ValidateOnBuild` gives your backend compile-time clarity, safe DI lifetimes, and predictable p99 latency under real production concurrency.

## Master Modern .NET & CLR Internals Hands-On

To explore interactive CLR garbage-collection generations (Gen0/1/2/LOH), `Span<T>` zero-allocation slicing, Minimal API pipelines, EF Core query translation, and DI lifetime graphs, visit the **[.NET Interactive Studio](https://dotnet.edxpro.in)** on edxpro.in.

## Frequently Asked Questions

**Why does `ValidateScopes` not catch captive dependencies in Production by default?**
Startup validation adds a small boot-time check that ASP.NET Core runs automatically in `Development` to fail fast during local coding and testing. You can explicitly enable `options.ValidateScopes = true` and `options.ValidateOnBuild = true` inside your CI test pipeline to guarantee zero regressions before deployment.

**Should I register a `Repository` as `Scoped` if it wraps `AppDbContext`?**
Yes. Any service that depends on a `Scoped` `DbContext` must itself be `Scoped` (or `Transient`—though `Scoped` is preferred when sharing one unit of work across a request). Never register it as `Singleton`.

**What is the difference between `CreateScope()` and `CreateAsyncScope()`?**
If any resolved service inside the scope implements `IAsyncDisposable` (for example, certain database contexts or stream writers), use `await using var scope = _scopeFactory.CreateAsyncScope();` so asynchronous cleanup runs cleanly without sync-over-async blocking.
