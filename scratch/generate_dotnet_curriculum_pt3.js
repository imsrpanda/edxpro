const fs = require('fs');

const ch5_ch6_ch7 = [
  // ==========================================
  // CHAPTER 5: ASP.NET CORE 9 & MINIMAL APIS
  // ==========================================
  {
    id: "aspnetcore-minimal-apis",
    number: 5,
    title: "Web APIs with ASP.NET Core 9, Minimal APIs & Clean Architecture",
    subtitle: "Kestrel HTTP/3 server, Minimal APIs with TypedResults, Dependency Injection lifetimes, and RFC 9457",
    description: "Build enterprise REST APIs and real-time streaming services with ASP.NET Core 9: Kestrel web server internals, zero-reflection Minimal APIs, Captive Dependency prevention, RFC 9457 ProblemDetails, SignalR WebSockets, and high-throughput gRPC over HTTP/2.",
    level: "Advanced",
    iconName: "Network",
    color: "#3b82f6",
    gradient: "from-blue-500 to-indigo-600",
    topics: [
      {
        id: "aspnet-kestrel-middleware-routing",
        title: "ASP.NET Core 9 Architecture: Kestrel Engine, Middleware & Endpoint Routing",
        subtitle: "The Kestrel HTTP/1.1-HTTP/3 server pipeline, request delegate chaining, and endpoint routing",
        chapterId: "aspnetcore-minimal-apis",
        level: "Advanced",
        estimatedMinutes: 24,
        summary: "Understand the core HTTP pipeline of ASP.NET Core 9: How Kestrel processes incoming TCP/QUIC sockets via libuv/managed sockets, the RequestDelegate middleware pipeline ('app.Use()'), short-circuiting responses, endpoint routing matching, and endpoint metadata.",
        realWorldScenarioTitle: "The Middleware Order Security Leak",
        realWorldScenarioDescription: "A developer placed 'app.UseCors()' after 'app.UseAuthentication()', causing preflight OPTIONS requests to fail with 401 Unauthorized before CORS headers could be written. Understanding the deterministic sequential middleware pipeline allowed the team to order Authentication -> Authorization -> RateLimiting -> Endpoints correctly.",
        mentalModelAnalogy: "The ASP.NET Core middleware pipeline is like an airport security checkpoint: every passenger (HTTP Request) walks through passport control (Auth), luggage scanner (RateLimiter), and gate check (Routing) in exact sequence. If any checkpoint denies entry, it turns the passenger around immediately (short-circuits) without waking the pilot (endpoint).",
        underTheHoodNotes: [
          "Kestrel uses System.IO.Pipelines to parse incoming HTTP headers with zero byte copies over unmanaged socket memory.",
          "Middleware executes as a chain of RequestDelegate functions: 'async (context, next) => { await next(); }'.",
          "Endpoint Routing separates route matching (UseRouting) from endpoint execution (UseEndpoints / MapGet).",
          "HTTP/3 in .NET 9 runs over QUIC (UDP), eliminating Head-of-Line blocking and enabling connection migration.",
          "Short-circuiting middleware (e.g. app.MapShortCircuit) returns 404s for robots.txt or .ico files without executing the remaining pipeline."
        ],
        keyTakeaways: [
          "Middleware order is strictly sequential: Authentication must precede Authorization, which must precede Endpoints.",
          "Kestrel is cross-platform, modular, and optimized for high-throughput HTTP/1.1, HTTP/2, and HTTP/3.",
          "Call 'await next(context)' to continue down the pipeline; return directly to short-circuit the response.",
          "Use endpoint metadata (WithMetadata, RequireAuthorization) to declare endpoint policies cleanly."
        ],
        codeSample: {
          title: "ASP.NET Core 9 Kestrel Pipeline & Custom Logging Middleware",
          description: "Configuring middleware chaining, short-circuiting, and endpoint routing in Program.cs.",
          language: "csharp",
          code: `var builder = WebApplication.CreateBuilder(args);

// Configure Kestrel port and protocols
builder.WebHost.ConfigureKestrel(options => {
    options.ListenAnyIP(5000); // HTTP/1.1 and HTTP/2
});

var app = builder.Build();

// 1. CUSTOM MIDDLEWARE (Timing & Correlation ID)
app.Use(async (context, next) => {
    var sw = System.Diagnostics.Stopwatch.StartNew();
    context.Response.Headers["X-Trace-Id"] = Guid.NewGuid().ToString("N");

    await next(); // Pass execution to next middleware

    sw.Stop();
    Console.WriteLine($"[{context.Request.Method} {context.Request.Path}] Completed in {sw.ElapsedMilliseconds} ms");
});

// 2. ENDPOINT SHORT-CIRCUITING (.NET 8/9 optimization)
// Bypasses remaining middleware for common probe endpoints:
app.MapShortCircuit(404, "robots.txt", "favicon.ico");

// 3. HEALTH CHECK & API ENDPOINT
app.MapGet("/healthz", () => Results.Ok(new { status = "Healthy", timestamp = DateTime.UtcNow }));

app.MapGet("/api/v1/ping", () => Results.Text("pong"));

app.Run();`
        },
        quiz: [
          {
            id: "q-cs-mid-1",
            question: "What happens if a middleware component does not invoke 'await next()' in ASP.NET Core?",
            options: [
              "The server reboots",
              "The pipeline is short-circuited: execution stops and begins flowing backwards up the pipeline without invoking subsequent middleware or endpoints",
              "A NullReferenceException is thrown",
              "The request is forwarded to another server"
            ],
            correctIndex: 1,
            explanation: "Not calling 'next()' short-circuits the pipeline, terminating further downstream processing and immediately returning the response back through upstream middleware."
          },
          {
            id: "q-cs-mid-2",
            question: "Why must 'app.UseAuthentication()' precede 'app.UseAuthorization()' in the ASP.NET Core pipeline?",
            options: [
              "Because C# enforces alphabetical order",
              "The system must first establish identity (who you are - Authentication) before evaluating permissions (what you can do - Authorization)",
              "It makes compilation faster",
              "They can be in any order"
            ],
            correctIndex: 1,
            explanation: "Authentication populates ClaimsPrincipal (identity). If Authorization runs first, it cannot evaluate roles or permissions because identity has not yet been resolved."
          },
          {
            id: "q-cs-mid-3",
            question: "What transport protocol does HTTP/3 utilize in ASP.NET Core 9's Kestrel server?",
            options: [
              "Standard TCP",
              "QUIC over UDP",
              "Bluetooth",
              "Raw ICMP"
            ],
            correctIndex: 1,
            explanation: "HTTP/3 uses QUIC (built on UDP), eliminating TCP head-of-line blocking and enabling connection migration across networks."
          }
        ],
        badgeReward: "Kestrel Pipeline Architect",
        playgroundType: "aspnet-kestrel"
      },
      {
        id: "minimal-apis-typedresults-openapi",
        title: "Modern Minimal APIs: Fast Endpoint Mapping, TypedResults & OpenAPI",
        subtitle: "MapGroup, TypedResults union types, AOT-friendly route endpoints, and OpenAPI 3.1 documentation",
        chapterId: "aspnetcore-minimal-apis",
        level: "Advanced",
        estimatedMinutes: 24,
        summary: "Build lightweight, high-performance web APIs using ASP.NET Core 9 Minimal APIs: Replacing heavy Controller classes with MapGet/MapPost, TypedResults for strongly-typed HTTP responses (Results.Ok vs TypedResults.Ok), organizing routes with MapGroup, native OpenAPI document generation with Microsoft.AspNetCore.OpenApi, and Native AOT compatibility.",
        realWorldScenarioTitle: "The 80-Controller Startup Memory Tax",
        realWorldScenarioDescription: "A microservice with 80 controllers took 3.2 seconds to boot because the framework scanned all assemblies via reflection to build controller action descriptors. Migrating routes to Minimal APIs with 'MapGroup' and TypedResults dropped startup time to 120ms and slashed runtime memory by 60%.",
        mentalModelAnalogy: "Controller-based APIs are like full-service restaurant banquet halls with tablecloths, wine stewards, and multiple course menus for every single customer. Minimal APIs are like an ultra-fast espresso bar: you order a shot at the counter, get it in 3 seconds, and walk out—zero overhead, maximum speed.",
        underTheHoodNotes: [
          "Minimal APIs bypass the MVC Controller action invoker, filters, and model-binding reflection pipelines, executing directly via compiled RequestDelegates.",
          "TypedResults (e.g. Results<Ok<User>, NotFound>) implements IResult and provides static compile-time return types for unit testing without mocking HttpContext.",
          "MapGroup('/api/v1/orders') applies route prefixes, authentication policies, and rate limits to all grouped endpoints.",
          "In .NET 9, Microsoft.AspNetCore.OpenApi generates native OpenAPI 3.1 schema documents at compile time or startup without relying on Swashbuckle.",
          "Endpoint filters (AddEndpointFilter) provide cross-cutting concerns (logging, validation) with lower overhead than MVC ActionFilters."
        ],
        keyTakeaways: [
          "Use Minimal APIs for microservices, cloud-native APIs, and Native AOT deployments.",
          "Always return 'TypedResults' instead of 'Results' in Minimal APIs to enable unit testing and automated OpenAPI schemas.",
          "Use 'MapGroup' to organize related endpoints and apply shared route prefixes and authorization policies.",
          "Leverage .NET 9's built-in OpenAPI 3.1 support via 'builder.Services.AddOpenApi()'."
        ],
        codeSample: {
          title: "ASP.NET Core 9 Minimal APIs with TypedResults & MapGroup",
          description: "Building strongly-typed, AOT-friendly endpoints with OpenAPI metadata and route groups.",
          language: "csharp",
          code: `using Microsoft.AspNetCore.Http.HttpResults;

var builder = WebApplication.CreateBuilder(args);

// .NET 9 Built-in OpenAPI 3.1 Support
builder.Services.AddOpenApi();

var app = builder.Build();

if (app.Environment.IsDevelopment())
{
    app.MapOpenApi(); // Generates /openapi/v1.json
}

// 1. ROUTE GROUP FOR ORDERS (/api/v1/orders)
var ordersGroup = app.MapGroup("/api/v1/orders")
    .WithTags("Orders")
    .RequireRateLimiting("StrictPolicy");

// 2. STRONGLY-TYPED ENDPOINTS WITH TypedResults
ordersGroup.MapGet("/{id:guid}", (Guid id) => 
{
    // TypedResults returns a strongly-typed union type (Results<Ok<T>, NotFound>)
    if (id == Guid.Empty)
    {
        return TypedResults.NotFound();
    }

    var order = new OrderDto(id, 249.99m, "Submitted");
    return TypedResults.Ok(order);
})
.WithName("GetOrderById")
.WithSummary("Retrieves an order by its unique GUID identifier");

ordersGroup.MapPost("/", (CreateOrderRequest request) => 
{
    var newId = Guid.NewGuid();
    return TypedResults.Created($"/api/v1/orders/{newId}", new OrderDto(newId, request.Amount, "Pending"));
});

app.Run();

public record CreateOrderRequest(decimal Amount, string CustomerId);
public record OrderDto(Guid Id, decimal Amount, string Status);`
        },
        quiz: [
          {
            id: "q-cs-min-1",
            question: "What is the primary architectural advantage of returning 'TypedResults' over 'Results' in ASP.NET Core Minimal APIs?",
            options: [
              "It runs in Python",
              "TypedResults returns explicit compile-time types (e.g. Ok<T>, NotFound), enabling direct unit testing without mocking HttpContext and generating precise OpenAPI schemas",
              "It encrypts the output with AES-256",
              "It allows infinite loops"
            ],
            correctIndex: 1,
            explanation: "TypedResults implements IResult with concrete return types (e.g. Ok<UserDto>), making unit tests straightforward (you can inspect response.Value directly) and allowing OpenAPI to document response status codes automatically."
          },
          {
            id: "q-cs-min-2",
            question: "How does MapGroup() improve endpoint maintainability in Minimal APIs?",
            options: [
              "It moves endpoints to a different server",
              "It groups related endpoints under a common route prefix and allows applying shared filters, authorization, and rate-limiting policies in a single place",
              "It converts C# to JavaScript",
              "It deletes old endpoints"
            ],
            correctIndex: 1,
            explanation: "MapGroup allows developers to organize routes (e.g. /api/v1/users) and apply authorization, rate limiting, and endpoint filters across all routes in the group with zero repetition."
          },
          {
            id: "q-cs-min-3",
            question: "Why do Minimal APIs achieve significantly higher throughput than traditional MVC Controllers?",
            options: [
              "They execute on the GPU",
              "They bypass the heavyweight MVC action invocation pipeline, controller discovery reflection, and model binding filters, executing directly via lightweight RequestDelegates",
              "They do not support JSON",
              "They run without garbage collection"
            ],
            correctIndex: 1,
            explanation: "Minimal APIs eliminate the entire MVC controller reflection infrastructure, executing endpoints directly as compiled delegates with minimal memory allocation and lower CPU cycles per request."
          }
        ],
        badgeReward: "Minimal API Commander",
        playgroundType: "minimal-apis"
      },
      {
        id: "dependency-injection-lifetimes-keyed",
        title: "Enterprise Dependency Injection: Service Lifetimes, Captive Dependencies & Keyed Services",
        subtitle: "Transient, Scoped, Singleton, captive dependency detection, and C# 12-13 Keyed Services ([FromKeyedServices])",
        chapterId: "aspnetcore-minimal-apis",
        level: "Advanced",
        estimatedMinutes: 24,
        summary: "Master the Microsoft.Extensions.DependencyInjection container: Lifetime semantics (Transient = per request, Scoped = per HTTP request, Singleton = application lifetime), identifying and preventing fatal Captive Dependencies (Scoped service injected into Singleton), and leveraging C# 12-13 Keyed Services (AddKeyedSingleton, [FromKeyedServices]) to register and resolve multiple implementations of the same interface.",
        realWorldScenarioTitle: "The Captive DbContext Memory Leak & Thread-Crash Disaster",
        realWorldScenarioDescription: "A developer injected a Scoped 'AppDbContext' into a Singleton background worker. Because the Singleton never dies, the DbContext stayed in memory forever, accumulating 2,000,000 tracked entities and crashing the service with OutOfMemoryException and concurrent multi-threaded access errors. Enabling 'ValidateScopes' caught the captive dependency instantly at startup.",
        mentalModelAnalogy: "Dependency injection lifetimes are like drinking glasses: Transient is a single-use paper cup (thrown away immediately). Scoped is a pint glass at your dinner table (used throughout the meal, washed when you leave). Singleton is a communal town water fountain (running 24/7 for the life of the city). Putting a Scoped glass permanently into the town fountain creates contamination (Captive Dependency).",
        underTheHoodNotes: [
          "Captive Dependency occurs when a service with a shorter lifetime (e.g. Scoped) is held hostage by a service with a longer lifetime (e.g. Singleton).",
          "builder.Host.UseDefaultServiceProvider(o => o.ValidateScopes = true) validates captive dependencies at startup in Development mode.",
          "Keyed Services (introduced in .NET 8) allow resolving specific named instances using [FromKeyedServices(\"stripe\")] or IKeyedServiceProvider.",
          "IServiceScopeFactory creates explicit scopes in background services or Singleton tasks: 'using var scope = factory.CreateScope()'.",
          "Disposable services resolved as Transient within the root container are never disposed until the application terminates, leaking memory unless resolved in a scope."
        ],
        keyTakeaways: [
          "Never inject a Scoped service (like DbContext) into a Singleton service—use IServiceScopeFactory instead.",
          "Always enable 'ValidateScopes = true' and 'ValidateOnBuild = true' to detect captive dependencies on application boot.",
          "Use Keyed Services (AddKeyedScoped, [FromKeyedServices]) to cleanly inject multiple strategy implementations.",
          "Transient services are created every time; Scoped once per HTTP request; Singleton once for the lifetime of the process."
        ],
        codeSample: {
          title: "Service Lifetimes, Captive Dependency Prevention & Keyed Services",
          description: "Configuring ValidateScopes, resolving scoped services in singletons, and resolving keyed payment gateways.",
          language: "csharp",
          code: `var builder = WebApplication.CreateBuilder(args);

// Enable strict scope and build validation to prevent Captive Dependencies:
builder.Host.UseDefaultServiceProvider(options => {
    options.ValidateScopes = true;
    options.ValidateOnBuild = true;
});

// 1. KEYED SERVICES (.NET 8/9 Feature)
// Register multiple implementations for the same interface:
builder.Services.AddKeyedScoped<IPaymentGateway, StripePaymentGateway>("stripe");
builder.Services.AddKeyedScoped<IPaymentGateway, PayPalPaymentGateway>("paypal");

// 2. SAFE BACKGROUND SINGLETON USING IServiceScopeFactory
builder.Services.AddSingleton<OrderWorker>();

var app = builder.Build();

// Resolving Keyed Services in Minimal API via [FromKeyedServices]:
app.MapPost("/api/checkout/{provider}", (
    string provider, 
    decimal amount, 
    [FromKeyedServices("stripe")] IPaymentGateway stripe,
    [FromKeyedServices("paypal")] IPaymentGateway paypal) =>
{
    IPaymentGateway selected = provider.ToLower() == "stripe" ? stripe : paypal;
    selected.Charge(amount);
    return Results.Ok(new { status = "Charged", provider });
});

public interface IPaymentGateway { void Charge(decimal amt); }
public class StripePaymentGateway : IPaymentGateway { public void Charge(decimal amt) => Console.WriteLine($"Stripe \${amt}"); }
public class PayPalPaymentGateway : IPaymentGateway { public void Charge(decimal amt) => Console.WriteLine($"PayPal \${amt}"); }

// Safe Singleton: Creates its own scope dynamically to access Scoped resources!
public class OrderWorker(IServiceScopeFactory scopeFactory)
{
    public async Task ProcessOrdersAsync()
    {
        // Safe! Create explicit scope:
        using var scope = scopeFactory.CreateScope();
        var gateway = scope.ServiceProvider.GetRequiredKeyedService<IPaymentGateway>("stripe");
        gateway.Charge(100.0m);
    }
}`
        },
        quiz: [
          {
            id: "q-cs-di-1",
            question: "What is a 'Captive Dependency' in .NET Dependency Injection?",
            options: [
              "A package that cannot be uninstalled from NuGet",
              "A service with a short lifetime (e.g. Scoped) injected into a service with a longer lifetime (e.g. Singleton), causing it to stay alive indefinitely and break thread-safety",
              "A cyclic dependency between two classes",
              "An unhandled database exception"
            ],
            correctIndex: 1,
            explanation: "A captive dependency occurs when a Singleton holds a reference to a Scoped or Transient service. The shorter-lived service is never disposed, leading to memory leaks and cross-thread concurrency crashes."
          },
          {
            id: "q-cs-di-2",
            question: "How can a Singleton service safely access a Scoped dependency (such as an EF Core DbContext)?",
            options: [
              "By making the DbContext static",
              "By injecting IServiceScopeFactory, creating an explicit scope ('using var scope = scopeFactory.CreateScope()'), and resolving the dependency from the scope",
              "By restarting the server on every request",
              "By casting the Singleton to Transient"
            ],
            correctIndex: 1,
            explanation: "Injecting IServiceScopeFactory allows the Singleton to create a fresh, scoped lifetime on demand, safely resolving and disposing the Scoped service inside a using block."
          },
          {
            id: "q-cs-di-3",
            question: "What new capability do Keyed Services introduce in .NET 8 and 9?",
            options: [
              "They encrypt database keys",
              "They allow registering multiple implementations of the same service interface and resolving them by name/key (e.g. [FromKeyedServices(\"stripe\")])",
              "They convert classes to structs",
              "They replace HTTP with WebSockets"
            ],
            correctIndex: 1,
            explanation: "Keyed services allow developers to register multiple concrete implementations of an interface under distinct keys and inject specific instances cleanly using [FromKeyedServices(key)]."
          }
        ],
        badgeReward: "Dependency Injection Master",
        playgroundType: "dependency-injection"
      },
      {
        id: "validation-fluentvalidation-problem-details",
        title: "Request Validation & Error Handling: FluentValidation & RFC 9457 ProblemDetails",
        subtitle: "FluentValidation rules, global exception handling middleware, and RFC 9457 application/problem+json responses",
        chapterId: "aspnetcore-minimal-apis",
        level: "Advanced",
        estimatedMinutes: 24,
        summary: "Build bulletproof, production-hardened API request validation and global error handling: Separating validation logic into clean FluentValidation validators, automatic error mapping, utilizing the standard IExceptionHandler interface in .NET 8/9, and returning uniform RFC 9457 ProblemDetails responses (application/problem+json).",
        realWorldScenarioTitle: "The Inconsistent 500 Stack-Trace Leak & Broken Frontend Parsing",
        realWorldScenarioDescription: "An API returned raw C# stack traces on database errors, plain strings on some validation failures, and random JSON objects on 404s. Frontend developers struggled with 15 different error parsing schemas, and stack traces exposed internal SQL credentials in production. Standardizing on RFC 9457 ProblemDetails and FluentValidation resolved all security leaks and unified client error handling.",
        mentalModelAnalogy: "RFC 9457 ProblemDetails is like the universal standard airline lost-baggage claim form: no matter which airport in the world you land in, the form has the exact same fields (title, status, detail, instance). Clients don't have to guess or write custom parsers for each different flight.",
        underTheHoodNotes: [
          "RFC 9457 defines standard HTTP API problem details with media type 'application/problem+json'.",
          "Standard fields: 'type' (URI reference), 'title' (short human summary), 'status' (HTTP status code), 'detail' (specific explanation), and 'instance' (request path).",
          ".NET 8/9 introduced the IExceptionHandler interface for centralized, high-performance global exception processing.",
          "FluentValidation executes validation rules independently of model classes, keeping domain DTOs clean and testable.",
          "builder.Services.AddProblemDetails() enables native ProblemDetails generation across ASP.NET Core."
        ],
        keyTakeaways: [
          "Never return raw exceptions or stack traces to clients—sanitize all production errors.",
          "Adopt RFC 9457 ProblemDetails (application/problem+json) for all 4xx and 5xx API responses.",
          "Use FluentValidation to write expressive, decoupled validation rules.",
          "Implement IExceptionHandler in .NET 8/9 for centralized exception logging and ProblemDetails response formatting."
        ],
        codeSample: {
          title: "FluentValidation & RFC 9457 ProblemDetails Global Exception Handler",
          description: "Implementing IExceptionHandler and returning standardized ProblemDetails responses.",
          language: "csharp",
          code: `using FluentValidation;
using Microsoft.AspNetCore.Diagnostics;
using Microsoft.AspNetCore.Mvc;

var builder = WebApplication.CreateBuilder(args);

builder.Services.AddProblemDetails();
builder.Services.AddExceptionHandler<GlobalExceptionHandler>();
builder.Services.AddValidatorsFromAssemblyContaining<Program>();

var app = builder.Build();
app.UseExceptionHandler(); // Activates global exception handler

// API Endpoint with FluentValidation
app.MapPost("/api/users", async (CreateUserDto dto, IValidator<CreateUserDto> validator) =>
{
    var validationResult = await validator.ValidateAsync(dto);
    if (!validationResult.IsValid)
    {
        return Results.ValidationProblem(validationResult.ToDictionary());
    }

    return Results.Created($"/api/users/1", dto);
});

app.Run();

// 1. DTO & FLUENTVALIDATION RULE
public record CreateUserDto(string Email, int Age, decimal InitialDeposit);

public class CreateUserValidator : AbstractValidator<CreateUserDto>
{
    public CreateUserValidator()
    {
        RuleFor(x => x.Email).NotEmpty().EmailAddress();
        RuleFor(x => x.Age).InclusiveBetween(18, 120);
        RuleFor(x => x.InitialDeposit).GreaterThanOrEqualTo(50m);
    }
}

// 2. CENTRALIZED RFC 9457 GLOBAL EXCEPTION HANDLER (.NET 8/9)
public class GlobalExceptionHandler(ILogger<GlobalExceptionHandler> logger) : IExceptionHandler
{
    public async ValueTask<bool> TryHandleAsync(
        HttpContext httpContext, Exception exception, CancellationToken cancellationToken)
    {
        logger.LogError(exception, "Unhandled exception occurred: {Message}", exception.Message);

        var problemDetails = new ProblemDetails
        {
            Status = StatusCodes.Status500InternalServerError,
            Title = "An internal server error occurred.",
            Detail = "A critical error occurred while processing your request.",
            Instance = httpContext.Request.Path,
            Type = "https://datatracker.ietf.org/doc/html/rfc9457"
        };

        httpContext.Response.StatusCode = StatusCodes.Status500InternalServerError;
        await httpContext.Response.WriteAsJsonAsync(problemDetails, cancellationToken);
        return true;
    }
}`
        },
        quiz: [
          {
            id: "q-cs-val-1",
            question: "What is the standard HTTP Content-Type header specified by RFC 9457 for API error responses?",
            options: [
              "text/html",
              "application/problem+json",
              "application/x-www-form-urlencoded",
              "application/octet-stream"
            ],
            correctIndex: 1,
            explanation: "RFC 9457 defines 'application/problem+json' as the standard MIME media type for conveying machine-readable problem details for HTTP APIs."
          },
          {
            id: "q-cs-val-2",
            question: "What is the primary responsibility of the IExceptionHandler interface in .NET 8 and 9?",
            options: [
              "To restart the database",
              "To provide a centralized, strongly-typed handler for catching unhandled exceptions, logging them, and converting them into ProblemDetails HTTP responses",
              "To compile C# to WebAssembly",
              "To format strings"
            ],
            correctIndex: 1,
            explanation: "IExceptionHandler allows developers to centralize error logging, telemetry correlation, and response translation (e.g. generating RFC 9457 ProblemDetails) across the entire application."
          },
          {
            id: "q-cs-val-3",
            question: "Why is FluentValidation preferred over embedding validation logic directly in database entities or controllers?",
            options: [
              "It runs in the cloud",
              "It decouples validation rules from models and controllers, making rules easily reusable, unit-testable, and cleanly organized",
              "It speeds up network latency",
              "It encrypts request payloads"
            ],
            correctIndex: 1,
            explanation: "FluentValidation separates validation logic into distinct validator classes, keeping domain DTOs pure while enabling complex cross-property rules and isolated unit testing."
          }
        ],
        badgeReward: "API Resilience Specialist",
        playgroundType: "validation-problem-details"
      },
      {
        id: "realtime-signalr-grpc-streaming",
        title: "Real-Time & Streaming: SignalR WebSockets, Server-Sent Events & gRPC",
        subtitle: "Hubs, binary protocol buffers over HTTP/2, streaming responses, and low-latency client communication",
        chapterId: "aspnetcore-minimal-apis",
        level: "Master",
        estimatedMinutes: 24,
        summary: "Build ultra-low latency real-time communication systems in .NET 9: Bidirectional WebSockets with SignalR Hubs (groups, client targets, Redis backplane for multi-server scaleout), Server-Sent Events (SSE) for unidirectional live data feeds, and high-throughput binary RPC using gRPC over HTTP/2 with Protocol Buffers.",
        realWorldScenarioTitle: "The 10,000 Polling Request Database Collapse",
        realWorldScenarioDescription: "A live crypto trading dashboard had 10,000 web clients polling a REST endpoint every 500ms to check ticker prices. 20,000 requests/sec saturated the HTTP pipeline and database. Migrating to SignalR WebSockets with a single Redis backplane broadcast dropped server requests by 99% and pushed price updates with under 8ms latency.",
        mentalModelAnalogy: "HTTP polling is like walking to the mailbox every 10 seconds to see if a letter arrived. WebSockets (SignalR) is like having the postman sit in your living room and hand you the letter the instant it arrives. gRPC is having a high-speed fiber pneumatic tube between two offices communicating in compressed binary Morse code.",
        underTheHoodNotes: [
          "SignalR automatically negotiates the best transport: WebSockets -> Server-Sent Events -> Long Polling.",
          "When scaling SignalR horizontally across multiple server nodes, a Redis or Azure SignalR backplane is required to sync messages.",
          "gRPC uses HTTP/2 multiplexing, header compression (HPACK), and binary Protocol Buffers (Protobuf) serialization.",
          "gRPC outperforms REST/JSON by 5x-10x in throughput and consumes 60% less bandwidth.",
          "In .NET 9, Server-Sent Events (SSE) can be returned natively from Minimal APIs using IAsyncEnumerable<T>."
        ],
        keyTakeaways: [
          "Use SignalR WebSockets for interactive, bidirectional real-time dashboards, games, and chat apps.",
          "Use a Redis backplane when scaling SignalR across multiple container instances.",
          "Use gRPC over HTTP/2 for internal microservice-to-microservice communication where throughput and low bandwidth are paramount.",
          "Use IAsyncEnumerable<T> to stream live Server-Sent Events (SSE) to browser clients without WebSockets."
        ],
        codeSample: {
          title: "SignalR Real-Time Hub & gRPC Microservice Service in .NET 9",
          description: "Building a SignalR WebSocket broadcast hub and streaming async enumerables.",
          language: "csharp",
          code: `using Microsoft.AspNetCore.SignalR;

var builder = WebApplication.CreateBuilder(args);
builder.Services.AddSignalR();
builder.Services.AddGrpc();

var app = builder.Build();

// 1. SIGNALR HUB ENDPOINT
app.MapHub<TradingHub>("/hubs/trading");

// 2. SERVER-SENT EVENTS (SSE) STREAMING VIA IAsyncEnumerable
app.MapGet("/api/tickers/stream", async IAsyncEnumerable<TickerUpdate> (CancellationToken ct) => 
{
    var rng = new Random();
    while (!ct.IsCancellationRequested)
    {
        yield return new TickerUpdate("MSFT", Math.Round(420.0 + rng.NextDouble() * 5, 2), DateTime.UtcNow);
        await Task.Delay(1000, ct); // Emit every second
    }
});

app.Run();

// REAL-TIME SIGNALR HUB
public class TradingHub : Hub
{
    public async Task BroadcastPrice(string symbol, decimal price)
    {
        // Broadcasts to all connected WebSocket clients
        await Clients.All.SendAsync("ReceivePriceUpdate", symbol, price);
    }

    public async Task JoinSymbolRoom(string symbol)
    {
        await Groups.AddToGroupAsync(Context.ConnectionId, symbol);
    }
}

public record TickerUpdate(string Symbol, double Price, DateTime Timestamp);`
        },
        quiz: [
          {
            id: "q-cs-rt-1",
            question: "Why is a backplane (like Redis or Azure SignalR) required when deploying SignalR across multiple web servers?",
            options: [
              "It formats HTML",
              "WebSocket connections are persistent to a single specific server instance; a backplane forwards messages across all server nodes so all clients receive updates regardless of which server they are connected to",
              "It encrypts the database",
              "It runs in Python"
            ],
            correctIndex: 1,
            explanation: "Because WebSockets are stateful point-to-point connections, a message sent on Server A will not reach clients connected to Server B unless a shared backplane (Redis) distributes messages across all nodes."
          },
          {
            id: "q-cs-rt-2",
            question: "What underlying protocol feature gives gRPC significant performance advantages over traditional HTTP/1.1 REST APIs?",
            options: [
              "Binary Protocol Buffer serialization, HTTP/2 multiplexing, and header compression (HPACK)",
              "It sends raw plaintext",
              "It uses floppy disks",
              "It avoids network sockets"
            ],
            correctIndex: 0,
            explanation: "gRPC uses binary Protobuf (avoiding JSON text parsing overhead) and HTTP/2 multiplexing (multiple parallel calls over a single TCP connection), dramatically reducing latency and bandwidth."
          },
          {
            id: "q-cs-rt-3",
            question: "What return type allows ASP.NET Core Minimal APIs to stream real-time Server-Sent Events (SSE) natively?",
            options: [
              "string",
              "IAsyncEnumerable<T>",
              "void",
              "byte[]"
            ],
            correctIndex: 1,
            explanation: "Returning an IAsyncEnumerable<T> allows ASP.NET Core to stream items continuously to the client as they are generated, perfect for live SSE streaming."
          }
        ],
        badgeReward: "Real-Time Systems Architect",
        playgroundType: "realtime-signalr"
      }
    ]
  },

  // ==========================================
  // CHAPTER 6: EF CORE 9 & CACHING
  // ==========================================
  {
    id: "efcore-persistence-caching",
    number: 6,
    title: "Data Persistence with Entity Framework Core 9 & Distributed Caching",
    subtitle: "DbContext pooling, Change Tracker tuning, split queries, migrations, and .NET 9 HybridCache",
    description: "Master modern data persistence in .NET 9: EF Core 9 architecture, DbContext pooling, optimizing queries with AsNoTracking and AsSplitQuery, handling database migrations across Kubernetes clusters, and leveraging the new .NET 9 HybridCache with L1/L2 multi-tier caching and stampede protection.",
    level: "Advanced",
    iconName: "Database",
    color: "#10b981",
    gradient: "from-emerald-500 to-teal-600",
    topics: [
      {
        id: "efcore-architecture-dbcontext-pooling",
        title: "EF Core 9 Architecture: DbContext Pooling, Change Tracker & Compiled Queries",
        subtitle: "Eliminating instantiation overhead with AddDbContextPool, tracking vs non-tracking queries, and query compilation",
        chapterId: "efcore-persistence-caching",
        level: "Advanced",
        estimatedMinutes: 24,
        summary: "Understand the inner workings of Entity Framework Core 9: The cost of DbContext instantiation and how AddDbContextPool recycles instances, the Change Tracker snapshot mechanics and memory overhead, disabling tracking with AsNoTracking() for read-only queries, and pre-compiling LINQ queries via EF.CompileAsyncQuery.",
        realWorldScenarioTitle: "The 100,000 Entity Change Tracker Memory Explosion",
        realWorldScenarioDescription: "A reporting query loaded 50,000 customer records to display an export table. Because the query used default change tracking, EF Core created snapshot copies of all 50,000 objects in memory, ballooning RAM usage by 400 MB and freezing the thread for 3 seconds. Adding '.AsNoTracking()' eliminated snapshot creation and sped up the query by 4.5x.",
        mentalModelAnalogy: "DbContext without pooling is like building a new car from scratch every time you need to drive to the grocery store, then crushing it into scrap metal when you get home. DbContext pooling is keeping a fleet of tuned rental cars parked in the garage: you grab a car, drive it, wash it, and park it back in the bay for the next driver.",
        underTheHoodNotes: [
          "AddDbContextPool<T>() maintains an internal pool of DbContext instances, resetting state (ChangeTracker.Clear()) when returned.",
          "DbContext pooling delivers up to a 20% throughput increase for high-volume read workloads.",
          "ChangeTracker maintains a snapshot of original values for every loaded entity, doubling object memory footprint.",
          "AsNoTracking() bypasses the Change Tracker entirely: objects are created directly from database readers with zero snapshot overhead.",
          "EF.CompileAsyncQuery compiles the LINQ expression tree to SQL once, caching the SQL delegate and bypassing the query compilation pipeline."
        ],
        keyTakeaways: [
          "Use 'AddDbContextPool' instead of 'AddDbContext' in production to eliminate context allocation overhead.",
          "Always append '.AsNoTracking()' to all read-only queries.",
          "Use EF.CompileAsyncQuery for ultra-hot query paths executed thousands of times per second.",
          "Call 'context.ChangeTracker.Clear()' when performing bulk batch operations to release memory."
        ],
        codeSample: {
          title: "DbContext Pooling, AsNoTracking & Pre-Compiled Queries in .NET 9",
          description: "Configuring DbContext pooling and compiling high-throughput parameterized SQL queries.",
          language: "csharp",
          code: `using Microsoft.EntityFrameworkCore;

// 1. CONFIGURE DBCONTEXT POOLING IN DI (.NET 9)
// builder.Services.AddDbContextPool<StoreDbContext>(options =>
//     options.UseNpgsql(connectionString));

// 2. COMPILED ASYNC QUERY (Bypasses LINQ compilation on every call!)
public static class CompiledQueries
{
    public static readonly Func<StoreDbContext, Guid, Task<Order?>> GetOrderByIdCompiled =
        EF.CompileAsyncQuery((StoreDbContext db, Guid orderId) =>
            db.Orders
              .AsNoTracking() // Zero Change Tracker overhead!
              .Include(o => o.Items)
              .FirstOrDefault(o => o.Id == orderId));
}

// 3. SERVICE CONSUMING COMPILED QUERY
public class OrderService(StoreDbContext db)
{
    public async Task<Order?> GetOrderFastAsync(Guid orderId)
    {
        // Executes pre-compiled SQL immediately with zero LINQ AST parsing overhead:
        return await CompiledQueries.GetOrderByIdCompiled(db, orderId);
    }
}

public class StoreDbContext(DbContextOptions<StoreDbContext> options) : DbContext(options)
{
    public DbSet<Order> Orders => Set<Order>();
}

public class Order
{
    public Guid Id { get; set; }
    public decimal Total { get; set; }
    public List<OrderItem> Items { get; set; } = new();
}

public class OrderItem
{
    public int Id { get; set; }
    public string Sku { get; set; } = "";
}`
        },
        quiz: [
          {
            id: "q-cs-ef-1",
            question: "What is the primary benefit of using AddDbContextPool<T>() over AddDbContext<T>()?",
            options: [
              "It automatically backs up the database to tape",
              "It recycles existing DbContext instances from an internal pool, eliminating the CPU and memory allocation cost of instantiating new context objects on every HTTP request",
              "It converts SQL queries into Python",
              "It disables all database transactions"
            ],
            correctIndex: 1,
            explanation: "AddDbContextPool maintains a reusable pool of context instances. When a request ends, the context is reset and returned to the pool, dramatically reducing allocation and initialization overhead."
          },
          {
            id: "q-cs-ef-2",
            question: "Why does adding .AsNoTracking() improve performance on read-only EF Core queries?",
            options: [
              "It bypasses the database index",
              "It prevents EF Core's Change Tracker from creating original-value snapshot copies of the loaded entities, saving substantial memory and CPU cycles",
              "It compresses the results",
              "It runs the query on the client GPU"
            ],
            correctIndex: 1,
            explanation: "By default, EF Core tracks entities by creating snapshot copies in memory to detect future changes. AsNoTracking disables this tracking, halving memory usage for read-only data."
          },
          {
            id: "q-cs-ef-3",
            question: "What performance bottleneck does EF.CompileAsyncQuery resolve?",
            options: [
              "Slow network latency",
              "It parses and compiles the LINQ Expression Tree into SQL once and caches the execution delegate, eliminating repetitive LINQ parsing on hot paths",
              "Database deadlocks",
              "Disk full errors"
            ],
            correctIndex: 1,
            explanation: "Normally, EF Core evaluates the LINQ expression tree and generates SQL on each execution. EF.CompileAsyncQuery compiles the query once, allowing hot queries to execute SQL delegates immediately."
          }
        ],
        badgeReward: "EF Core Optimization Virtuoso",
        playgroundType: "efcore-internals"
      },
      {
        id: "efcore-query-optimization-split-queries",
        title: "High-Performance EF Core: Split Queries, Batching & Interceptors",
        subtitle: "Cartesian explosion prevention with AsSplitQuery, ExecuteUpdate / ExecuteDelete, and diagnostic interceptors",
        chapterId: "efcore-persistence-caching",
        level: "Advanced",
        estimatedMinutes: 24,
        summary: "Prevent catastrophic performance regressions in EF Core: Cartesian product explosion in multi-table '.Include()' joins and solving it with '.AsSplitQuery()', bulk data mutations without loading entities into memory using 'ExecuteUpdateAsync' and 'ExecuteDeleteAsync', and intercepting SQL queries with IDbCommandInterceptor for auditing and query tagging (.TagWith).",
        realWorldScenarioTitle: "The 100,000-Row Cartesian Join Disaster",
        realWorldScenarioDescription: "A query loaded 100 orders with their OrderItems (10 items each) and ShippingUpdates (10 updates each). A single SQL join multiplied the result rows to 100 x 10 x 10 = 10,000 rows with massive duplicate order headers, transferring 85 MB of redundant data over the network. Adding '.AsSplitQuery()' split the query into 3 fast, discrete SQL queries, slashing data transfer from 85 MB to 180 KB.",
        mentalModelAnalogy: "A single Cartesian JOIN across multiple 1-to-many relationships is like booking an entire 50-passenger bus for every individual passenger's luggage bag—huge waste of space. Split queries (AsSplitQuery) is like running one bus for passengers, and a dedicated delivery van for luggage—clean, efficient, and zero duplicated seats.",
        underTheHoodNotes: [
          "Cartesian Explosion occurs when joining multiple related collections in a single SQL query, multiplying rows exponentially.",
          "AsSplitQuery() executes separate SELECT statements for each included collection, joining them in application memory.",
          "ExecuteUpdateAsync and ExecuteDeleteAsync (introduced in EF Core 7+) translate directly to SQL UPDATE and DELETE statements without loading entities into memory.",
          "TagWith('QueryName') inserts a comment in the emitted SQL (/* QueryName */), making queries instantly identifiable in database slow-query logs.",
          "IDbCommandInterceptor allows modifying or logging SQL commands before they reach the database driver."
        ],
        keyTakeaways: [
          "Always use .AsSplitQuery() when including multiple collection navigations to avoid Cartesian explosion.",
          "Use ExecuteUpdateAsync and ExecuteDeleteAsync for bulk operations rather than loading entities into the Change Tracker.",
          "Use .TagWith() to tag LINQ queries with descriptive names visible in database profilers (pg_stat_statements).",
          "Set MaxBatchSize on the database provider to optimize batched INSERT and UPDATE statements."
        ],
        codeSample: {
          title: "Split Queries & Bulk ExecuteUpdate in EF Core 9",
          description: "Preventing Cartesian explosions with AsSplitQuery and executing zero-load bulk updates.",
          language: "csharp",
          code: `using Microsoft.EntityFrameworkCore;

// 1. AVOIDING CARTESIAN EXPLOSION VIA AsSplitQuery
// Instead of 1 giant Cartesian join, executes 3 clean, indexed SELECT statements:
var orderWithDetails = await db.Orders
    .AsNoTracking()
    .AsSplitQuery() // ✅ Solves Cartesian explosion!
    .Include(o => o.Items)
    .Include(o => o.AuditEvents)
    .TagWith("GetOrderDetailsWithAudit") // Tag visible in PostgreSQL logs!
    .FirstOrDefaultAsync(o => o.Id == orderId);

// 2. BULK EXECUTE UPDATE (Zero entity loading, zero Change Tracker overhead!)
// Emits single SQL: UPDATE "Orders" SET "Status" = 'Archived' WHERE "CreatedAt" < '2025-01-01'
int rowsUpdated = await db.Orders
    .Where(o => o.CreatedAt < DateTime.UtcNow.AddYears(-1))
    .ExecuteUpdateAsync(setter => setter
        .SetProperty(o => o.Status, "Archived")
        .SetProperty(o => o.UpdatedAt, DateTime.UtcNow));

Console.WriteLine($"Archived {rowsUpdated} historical orders directly in SQL!");`
        },
        quiz: [
          {
            id: "q-cs-splt-1",
            question: "What is a 'Cartesian Explosion' in Entity Framework Core?",
            options: [
              "A database corruption bug",
              "When multiple 1-to-many .Include() collection navigations are joined in a single SQL statement, causing result rows to multiply exponentially with duplicate data",
              "When an integer exceeds Int32.MaxValue",
              "When a table has no primary key"
            ],
            correctIndex: 1,
            explanation: "Joining multiple collection navigations in a single SQL query produces a Cartesian product: joining 10 orders with 10 items and 10 shipments yields 1,000 duplicate rows over the wire. AsSplitQuery avoids this by executing separate queries."
          },
          {
            id: "q-cs-splt-2",
            question: "Why is ExecuteUpdateAsync() vastly superior to traditional EF Core updates for modifying 5,000 records?",
            options: [
              "It runs on Linux only",
              "It sends a single SQL UPDATE statement directly to the database without loading all 5,000 entities into memory or tracking them in the Change Tracker",
              "It converts the database to NoSQL",
              "It requires no database connection"
            ],
            correctIndex: 1,
            explanation: "ExecuteUpdateAsync executes an immediate SQL UPDATE command on the database server. It bypasses entity loading, memory allocation, and the Change Tracker entirely."
          },
          {
            id: "q-cs-splt-3",
            question: "What does the .TagWith(\"TagName\") method in LINQ queries do?",
            options: [
              "It adds an HTML tag to the response",
              "It injects an SQL comment (/* TagName */) into the generated SQL query, allowing DBAs and APM tools to correlate slow queries back to C# source code",
              "It encrypts the database column",
              "It adds a tag to the Docker container"
            ],
            correctIndex: 1,
            explanation: "TagWith injects a comment directly into the emitted SQL string, making it easy to identify the originating C# query in database slow query logs and telemetry tools."
          }
        ],
        badgeReward: "Query Tuning Virtuoso",
        playgroundType: "split-queries"
      },
      {
        id: "efcore-migrations-schema-versioning",
        title: "Database Migrations with EF Core & Schema Versioning",
        subtitle: "Idempotent SQL migration scripts, bundle executables, and zero-downtime blue/green deployments",
        chapterId: "efcore-persistence-caching",
        level: "Advanced",
        estimatedMinutes: 22,
        summary: "Deploy resilient, automated database schema changes in production: Creating EF Core migrations ('dotnet ef migrations add'), generating idempotent SQL deployment scripts ('dotnet ef migrations script --idempotent'), self-contained Migration Bundles for CI/CD pipelines, and zero-downtime blue/green schema evolution principles.",
        realWorldScenarioTitle: "The Multi-Pod Startup Migration Race Condition Crash",
        realWorldScenarioDescription: "A team used 'context.Database.Migrate()' on application startup across 20 Kubernetes pods. When deployed, all 20 pods executed DDL migrations simultaneously, causing database table lock deadlocks and corrupted migration history. Moving migrations to an isolated 'dotnet-ef bundle' init container in the CI/CD pipeline ensured single-flight, zero-downtime deployments.",
        mentalModelAnalogy: "Applying database migrations on startup in 20 concurrent pods is like 20 carpenters all trying to hammer the same nail into the exact same floorboard at the exact same second—inevitable collisions and smashed thumbs. A dedicated migration bundle is having the foreman lay the floorboard before the rest of the crew arrives.",
        underTheHoodNotes: [
          "EF Core tracks applied migrations in the '__EFMigrationsHistory' table with MigrationId and ProductVersion columns.",
          "Never call 'Database.Migrate()' inside multi-instance cloud/Kubernetes production applications due to race conditions.",
          "Migration Bundles ('dotnet ef migrations bundle') compile migrations into a single, standalone native executable for CI/CD pipelines.",
          "Idempotent migration scripts wrap migrations in 'IF NOT EXISTS' checks, allowing scripts to be executed safely against any database state.",
          "Zero-downtime deployments require backwards-compatible schema changes: add new nullable columns first, deploy code, then backfill and remove old columns."
        ],
        keyTakeaways: [
          "Never run 'Database.Migrate()' on startup in multi-instance production environments—use CI/CD migration bundles.",
          "Generate idempotent SQL scripts ('dotnet ef migrations script --idempotent') so DBAs can review changes before production execution.",
          "Follow expand-contract (parallel change) patterns to achieve zero-downtime schema evolution.",
          "Check the '__EFMigrationsHistory' table to inspect applied migrations."
        ],
        codeSample: {
          title: "EF Core Migration Workflow & Idempotent SQL Generation",
          description: "Production commands and programmatic inspection of pending migrations.",
          language: "csharp",
          code: `// PRODUCTION MIGRATION CLI COMMANDS:
// 1. Add Migration:
//    dotnet ef migrations add AddCustomerLoyaltyTier
//
// 2. Generate Idempotent SQL Script for DBA Review:
//    dotnet ef migrations script --idempotent --output deploy.sql
//
// 3. Create Standalone Migration Bundle for Kubernetes CI/CD:
//    dotnet ef migrations bundle --output ./bundle/efbundle
//    ./bundle/efbundle --connection "Host=db;Database=prod;..."

// PROGRAMMATIC INSPECTION IN C#
using Microsoft.EntityFrameworkCore;

public class MigrationInspector(StoreDbContext db, ILogger<MigrationInspector> logger)
{
    public async Task CheckPendingMigrationsAsync()
    {
        // Safe read-only inspection:
        var pendingMigrations = await db.Database.GetPendingMigrationsAsync();
        var appliedMigrations = await db.Database.GetAppliedMigrationsAsync();

        logger.LogInformation("Applied migrations: {Count}", appliedMigrations.Count());

        if (pendingMigrations.Any())
        {
            logger.LogWarning("⚠️ Pending migrations detected: {List}", string.Join(", ", pendingMigrations));
        }
        else
        {
            logger.LogInformation("✅ Database schema is fully up to date!");
        }
    }
}`
        },
        quiz: [
          {
            id: "q-cs-mig-1",
            question: "Why is calling 'context.Database.Migrate()' during application startup dangerous in production Kubernetes clusters?",
            options: [
              "It deletes all tables",
              "When multiple pods start simultaneously, they attempt to apply DDL migrations concurrently, leading to database lock timeouts, race conditions, and corrupted history",
              "It runs in Python",
              "It requires a graphical interface"
            ],
            correctIndex: 1,
            explanation: "Running migrations on startup across multi-pod replicas causes concurrent DDL execution races. Migrations should be executed in a dedicated, single-flight CI/CD step or Kubernetes init container."
          },
          {
            id: "q-cs-mig-2",
            question: "What is an 'Idempotent' SQL migration script in EF Core?",
            options: [
              "A script that runs on the client",
              "A script that checks the __EFMigrationsHistory table before applying each change, ensuring it can be executed safely against a database at any migration version without errors",
              "A script that only contains comments",
              "A script that cannot be undone"
            ],
            correctIndex: 1,
            explanation: "An idempotent script contains conditional checks (e.g. IF NOT EXISTS), ensuring it only applies migrations that have not yet been recorded in __EFMigrationsHistory."
          },
          {
            id: "q-cs-mig-3",
            question: "What is an EF Core 'Migration Bundle' (dotnet ef migrations bundle)?",
            options: [
              "A ZIP archive containing images",
              "A standalone self-contained executable that contains only the migrations and can be executed directly in CI/CD release pipelines without needing the .NET SDK",
              "A database backup file",
              "A visual diagram of the database"
            ],
            correctIndex: 1,
            explanation: "Migration bundles compile your migrations into a single, self-contained executable that can be deployed and executed in production release pipelines with zero SDK dependencies."
          }
        ],
        badgeReward: "Schema Evolution Master",
        playgroundType: "migrations-workflow"
      },
      {
        id: "hybridcache-redis-distributed-caching",
        title: "Distributed Caching & HybridCache in .NET 9",
        subtitle: "In-memory L1 + Redis L2 caching, cache stampede protection, and the new HybridCache API",
        chapterId: "efcore-persistence-caching",
        level: "Master",
        estimatedMinutes: 24,
        summary: "Accelerate high-throughput applications with .NET 9's revolutionary HybridCache: Two-tier caching combining blazing-fast in-memory L1 cache with distributed Redis L2 cache, automatic Cache Stampede protection (lock coalescing), tag-based cache eviction, and replacing clunky IDistributedCache boilerplate.",
        realWorldScenarioTitle: "The Black Friday Cache Stampede Crash",
        realWorldScenarioDescription: "When an e-commerce home-page product cache expired during Black Friday, 15,000 concurrent requests all missed the cache simultaneously. All 15,000 requests hammered the primary PostgreSQL database with the exact same query, causing connection pool exhaustion and a 20-minute outage. Migrating to .NET 9's HybridCache locked concurrent requests, allowing exactly ONE query to fetch from DB while the other 14,999 waited for the coalesced cached result.",
        mentalModelAnalogy: "Cache stampede is like 500 people running to a restaurant kitchen simultaneously to order the same soup the moment the pot empties. HybridCache is having a maitre d' who tells the 499 people to wait comfortably at their tables while ONE chef cooks the soup, then serves everyone simultaneously.",
        underTheHoodNotes: [
          "HybridCache combines in-memory IMemoryCache (L1) and IDistributedCache / Redis (L2) into a unified API.",
          "Cache Stampede Protection: HybridCache uses atomic lock coalescing so only one factory delegate executes on a cache miss.",
          "L1 in-process cache avoids serialization/deserialization overhead and network roundtrips to Redis for hot data.",
          "L2 out-of-process distributed cache ensures cache consistency across multiple load-balanced container instances.",
          "HybridCache supports tagging: 'hybridCache.RemoveByTagAsync(\"products\")' invalidates all related cached keys simultaneously."
        ],
        keyTakeaways: [
          "Use .NET 9's new HybridCache instead of legacy IDistributedCache for modern caching.",
          "HybridCache automatically prevents Cache Stampedes without writing manual SemaphoreSlim locks.",
          "Benefit from L1 in-memory speed for local reads and L2 Redis persistence across load-balanced pods.",
          "Use tag-based invalidation to flush grouped cache keys cleanly."
        ],
        codeSample: {
          title: ".NET 9 HybridCache with Redis L2 & Stampede Protection",
          description: "Configuring HybridCache and fetching cached items with automatic lock coalescing.",
          language: "csharp",
          code: `// .NET 9 HYBRIDCACHE CONFIGURATION (Program.cs)
#pragma warning disable EXTEXP0018 // Experimental .NET 9 HybridCache API
var builder = WebApplication.CreateBuilder(args);

// Register HybridCache (L1 in-memory by default)
builder.Services.AddHybridCache(options => {
    options.DefaultEntryOptions = new HybridCacheEntryOptions
    {
        Expiration = TimeSpan.FromMinutes(10),       // L2 Redis Expiration
        LocalCacheExpiration = TimeSpan.FromMinutes(2) // L1 In-Memory Expiration
    };
});

// Optional: Wire Redis as the L2 distributed layer:
// builder.Services.AddStackExchangeRedisCache(o => o.Configuration = "localhost:6379");

var app = builder.Build();

// CONSUMING HYBRIDCACHE IN MINIMAL API:
app.MapGet("/api/products/{id}", async (string id, HybridCache cache, IProductRepository repo, CancellationToken ct) => 
{
    // GetOrCreateAsync guarantees Cache Stampede protection:
    // Even if 10,000 requests arrive at the same millisecond, 
    // the factory delegate runs EXACTLY ONCE!
    var product = await cache.GetOrCreateAsync(
        key: $"product-{id}",
        factory: async cancel => await repo.GetProductFromDbAsync(id, cancel),
        tags: ["products", $"vendor-{id}"],
        cancellationToken: ct
    );

    return Results.Ok(product);
});

// TAG-BASED CACHE INVALIDATION
app.MapPost("/api/products/invalidate", async (HybridCache cache) => 
{
    // Flushes all cached products across L1 and L2 simultaneously:
    await cache.RemoveByTagAsync("products");
    return Results.Ok("Product cache invalidated");
});

app.Run();

public interface IProductRepository { Task<ProductDto> GetProductFromDbAsync(string id, CancellationToken ct); }
public record ProductDto(string Id, string Name, decimal Price);`
        },
        quiz: [
          {
            id: "q-cs-hyb-1",
            question: "What is 'Cache Stampede' and how does .NET 9's HybridCache prevent it?",
            options: [
              "A hard drive failure prevented by RAID",
              "When a hot cache key expires and thousands of concurrent requests all attempt to re-query the database simultaneously; HybridCache uses lock coalescing so only one query hits the database while others wait for the result",
              "A network routing loop",
              "A memory leak in Redis"
            ],
            correctIndex: 1,
            explanation: "Cache stampede occurs when high-volume concurrent requests hit a cache miss and overwhelm the backend database. HybridCache serializes the factory execution so only one request queries the database."
          },
          {
            id: "q-cs-hyb-2",
            question: "What are the two tiers in .NET 9's HybridCache architecture?",
            options: [
              "L1 is tape backup; L2 is cloud storage",
              "L1 is an in-process in-memory cache for microsecond reads; L2 is an out-of-process distributed cache (like Redis) shared across pods",
              "L1 is MySQL; L2 is PostgreSQL",
              "L1 is CPU cache; L2 is RAM"
            ],
            correctIndex: 1,
            explanation: "HybridCache provides a two-tier cache: fast L1 in-memory caching to avoid network hops and serialization, backed by an L2 distributed cache (Redis) to sync state across all container replicas."
          },
          {
            id: "q-cs-hyb-3",
            question: "How does tag-based invalidation (cache.RemoveByTagAsync) simplify cache management?",
            options: [
              "It deletes all files in the project",
              "It allows invalidating multiple related cached entries with a single call (e.g. invalidating all 'products') without knowing each individual key",
              "It converts cache data to XML",
              "It restarts Redis"
            ],
            correctIndex: 1,
            explanation: "Tags allow developers to group related cache keys together and flush them in a single operation (e.g. flushing all products when catalog prices update)."
          }
        ],
        badgeReward: "HybridCache Architect",
        playgroundType: "hybrid-cache"
      }
    ]
  },

  // ==========================================
  // CHAPTER 7: PRODUCTION & OBSERVABILITY
  // ==========================================
  {
    id: "production-resilience-observability",
    number: 7,
    title: "Production Engineering, Microservices Resilience & Observability",
    subtitle: "Polly v8 resilience pipelines, MassTransit background queues, OpenTelemetry, xUnit, and Chiseled Docker",
    description: "Engineer resilient, enterprise-grade production microservices: Polly v8 non-allocating resilience pipelines (circuit breakers, retries, rate limiters), MassTransit message queues, OpenTelemetry distributed tracing and metrics, xUnit integration testing with Testcontainers, and minimal Chiseled Ubuntu container security.",
    level: "Master",
    iconName: "Shield",
    color: "#e11d48",
    gradient: "from-rose-500 to-red-600",
    topics: [
      {
        id: "resilience-polly-v8-circuit-breaker",
        title: "Resilience Pipelines with Polly v8: Circuit Breaker, Retries & Rate Limiting",
        subtitle: "The non-allocating Polly v8 engine, ResiliencePipelineBuilder, exponential backoff with jitter, and circuit states",
        chapterId: "production-resilience-observability",
        level: "Master",
        estimatedMinutes: 24,
        summary: "Protect your microservices from cascading failures using Polly v8: The redesigned zero-allocation ResiliencePipeline architecture, configuring exponential backoff with jitter to prevent retry storms, circuit breakers (Closed, Open, Half-Open), concurrency limits, and integrating with HttpClientFactory via AddResilienceHandler.",
        realWorldScenarioTitle: "The Cascading Payment Gateway Outage & Retry Storm",
        realWorldScenarioDescription: "When an external payment gateway suffered a temporary slowdown, a shopping platform retried failed payments immediately without backoff. The retry storm (30,000 retries/sec) completely knocked out the payment gateway for 4 hours. Implementing Polly v8's Circuit Breaker with exponential backoff and decorrelated jitter allowed the gateway to self-heal.",
        mentalModelAnalogy: "A Circuit Breaker in software is identical to the electrical circuit breaker in your home's breaker panel: when a short circuit or power surge threatens to melt the wires (overloaded downstream microservice), the breaker trips OPEN, cutting power immediately to protect the house until it is safe to test again (Half-Open).",
        underTheHoodNotes: [
          "Polly v8 was completely re-architected with the .NET runtime team to be allocation-free and telemetry-native.",
          "Circuit Breaker states: Closed (normal traffic), Open (requests fail-fast immediately without network calls), Half-Open (trial requests probe health).",
          "Always add Jitter (randomization) to exponential backoff to prevent all retrying clients from hammering the service in synchronized waves.",
          "Microsoft.Extensions.Http.Resilience integrates Polly v8 directly with IHttpClientFactory via 'AddStandardResilienceHandler()'.",
          "Polly v8 pipelines emit native OpenTelemetry metrics and logs on every retry and circuit state transition."
        ],
        keyTakeaways: [
          "Never execute external HTTP or database calls without a resilience pipeline.",
          "Always use exponential backoff with decorrelated jitter for retry policies.",
          "Use Circuit Breakers to fail fast when downstream services are degraded, protecting downstream infrastructure.",
          "Use 'AddStandardResilienceHandler()' on HttpClient registrations for instant production-grade resilience."
        ],
        codeSample: {
          title: "Polly v8 Resilience Pipelines & HttpClient Integration",
          description: "Configuring Circuit Breakers, Retries with Jitter, and AddStandardResilienceHandler in .NET 9.",
          language: "csharp",
          code: `using Polly;
using Polly.CircuitBreaker;
using Polly.Retry;

// 1. CONFIGURE POLLY V8 RESILIENCE PIPELINE
var pipeline = new ResiliencePipelineBuilder()
    .AddRetry(new RetryStrategyOptions
    {
        MaxRetryAttempts = 3,
        BackoffType = DelayBackoffType.Exponential,
        UseJitter = true, // Prevents retry storms!
        Delay = TimeSpan.FromMilliseconds(500),
        OnRetry = args => {
            Console.WriteLine($"[Retry] Attempt #{args.AttemptNumber} after {args.RetryDelay.TotalMilliseconds} ms");
            return default;
        }
    })
    .AddCircuitBreaker(new CircuitBreakerStrategyOptions
    {
        FailureRatio = 0.5, // Trip circuit if 50% of requests fail
        SamplingDuration = TimeSpan.FromSeconds(10),
        MinimumThroughput = 8,
        BreakDuration = TimeSpan.FromSeconds(30),
        OnOpened = args => {
            Console.WriteLine("🚨 [Circuit Breaker] Tripped OPEN! Failing fast for 30s.");
            return default;
        },
        OnClosed = args => {
            Console.WriteLine("✅ [Circuit Breaker] Reset to CLOSED. Normal traffic resumed.");
            return default;
        }
    })
    .Build();

// 2. EXECUTING THROUGH PIPELINE:
try
{
    await pipeline.ExecuteAsync(async cancellationToken => {
        // Protected outbound network call:
        await CallExternalServiceAsync(cancellationToken);
    });
}
catch (BrokenCircuitException)
{
    Console.WriteLine("Fast fallback: Downstream service is currently offline.");
}

async Task CallExternalServiceAsync(CancellationToken ct) => await Task.Delay(50, ct);`
        },
        quiz: [
          {
            id: "q-cs-pol-1",
            question: "Why is 'Jitter' (randomization) essential when implementing exponential backoff retries?",
            options: [
              "It encrypts the payload",
              "It prevents 'Retry Storms' where hundreds of failed clients retry simultaneously in synchronized waves, re-overwhelming the recovering service",
              "It speeds up CPU clock frequency",
              "It formats JSON"
            ],
            correctIndex: 1,
            explanation: "Without jitter, all clients that failed at time T will retry at exactly T + 1s, T + 2s, T + 4s, repeatedly crashing the recovering service. Jitter spreads retry attempts smoothly over time."
          },
          {
            id: "q-cs-pol-2",
            question: "What occurs when a Polly Circuit Breaker enters the 'Open' state?",
            options: [
              "All requests are redirected to a different cloud",
              "All incoming requests fail-fast immediately without attempting the network call, giving the downstream service time to recover",
              "The application terminates immediately",
              "Requests wait in a queue for 1 hour"
            ],
            correctIndex: 1,
            explanation: "When a circuit is Open, requests are blocked immediately with a BrokenCircuitException without calling the downstream dependency, preventing wasted resources and giving the service time to recover."
          },
          {
            id: "q-cs-pol-3",
            question: "What Microsoft extension provides zero-config standard resilience for IHttpClientFactory in .NET 8/9?",
            options: [
              "AddStandardResilienceHandler() from Microsoft.Extensions.Http.Resilience",
              "AddControllers()",
              "AddHttpClientWithoutRetries()",
              "UseStaticFiles()"
            ],
            correctIndex: 0,
            explanation: "AddStandardResilienceHandler() applies an opinionated Polly v8 pipeline (retries with jitter, circuit breaker, rate limiter, and total request timeouts) with a single method call."
          }
        ],
        badgeReward: "Resilience Commander",
        playgroundType: "polly-resilience"
      },
      {
        id: "backgroundservice-masstransit-queues",
        title: "Background Processing & Message Queues: BackgroundService & MassTransit",
        subtitle: "IHostedService lifecycle, graceful cancellation tokens, MassTransit consumers, and RabbitMQ/Kafka integration",
        chapterId: "production-resilience-observability",
        level: "Master",
        estimatedMinutes: 24,
        summary: "Decouple synchronous HTTP request cycles with asynchronous background processing in .NET: Implementing IHostedService and BackgroundService, handling graceful shutdown with CancellationToken, and building resilient distributed messaging pipelines using MassTransit with RabbitMQ, Azure Service Bus, or Kafka.",
        realWorldScenarioTitle: "The Dropped Order Background Worker Crash on Deployment",
        realWorldScenarioDescription: "A notification worker killed active customer orders whenever a new Kubernetes deployment occurred because the worker used a raw Thread.Sleep loop that ignored the host's CancellationToken. Refactoring to 'BackgroundService' with graceful CancellationToken cooperation allowed in-flight orders up to 30 seconds to finish before graceful pod termination.",
        mentalModelAnalogy: "Synchronous HTTP request processing is like forcing a restaurant customer to wait at the cash register while the farm grows the wheat for their pasta. Message queues with MassTransit is giving the customer a buzzer: their order is queued, they sit down, and the kitchen prepares it asynchronously in the background.",
        underTheHoodNotes: [
          "BackgroundService implements IHostedService, providing an abstract 'ExecuteAsync(CancellationToken stoppingToken)' method.",
          "When the host stops (SIGTERM in Kubernetes), stoppingToken is canceled and the host waits up to HostOptions.ShutdownTimeout (default 30s) before killing the process.",
          "MassTransit provides an enterprise message bus abstraction over RabbitMQ, Azure Service Bus, and Amazon SQS.",
          "Outbox Pattern (MassTransit Transactional Outbox) ensures database mutations and message publishing succeed or fail together atomically in the same transaction.",
          "Consumers implement 'IConsumer<TMessage>' with automatic retry, dead-letter queuing, and concurrency throttling."
        ],
        keyTakeaways: [
          "Offload long-running work (sending emails, video encoding, order settlement) out of HTTP request threads into background workers.",
          "Always honor the stoppingToken in BackgroundService loops to support graceful shutdown.",
          "Use MassTransit with the Transactional Outbox pattern to prevent message loss when databases and brokers are updated together.",
          "Tune HostOptions.ShutdownTimeout in Kubernetes to match pod terminationGracePeriodSeconds."
        ],
        codeSample: {
          title: "Resilient BackgroundService & MassTransit Consumer in .NET 9",
          description: "Graceful background loop and message consumer with Transactional Outbox.",
          language: "csharp",
          code: `using MassTransit;

var builder = WebApplication.CreateBuilder(args);

// 1. REGISTER MASSTRANSIT WITH RABBITMQ
builder.Services.AddMassTransit(x => {
    x.AddConsumer<OrderSubmittedConsumer>();

    x.UsingRabbitMq((context, cfg) => {
        cfg.Host("localhost", "/", h => {
            h.Username("guest");
            h.Password("guest");
        });
        cfg.ConfigureEndpoints(context);
    });
});

// 2. REGISTER BACKGROUND SERVICE
builder.Services.AddHostedService<HeartbeatWorker>();

var app = builder.Build();
app.Run();

// 3. MASSTRANSIT MESSAGE CONSUMER
public record OrderSubmittedEvent(Guid OrderId, decimal Amount, DateTime CreatedAt);

public class OrderSubmittedConsumer(ILogger<OrderSubmittedConsumer> logger) : IConsumer<OrderSubmittedEvent>
{
    public async Task Consume(ConsumeContext<OrderSubmittedEvent> context)
    {
        var msg = context.Message;
        logger.LogInformation("Processing Order {OrderId} for \${Amount}", msg.OrderId, msg.Amount);
        await Task.Delay(50); // Simulate processing
    }
}

// 4. RESILIENT BACKGROUND SERVICE WITH GRACEFUL SHUTDOWN
public class HeartbeatWorker(ILogger<HeartbeatWorker> logger) : BackgroundService
{
    protected override async Task ExecuteAsync(CancellationToken stoppingToken)
    {
        logger.LogInformation("Heartbeat worker started.");

        // Loop cooperates gracefully with host shutdown token:
        while (!stoppingToken.IsCancellationRequested)
        {
            logger.LogInformation("Heartbeat tick at {Time}", DateTimeOffset.UtcNow);
            try
            {
                await Task.Delay(TimeSpan.FromSeconds(10), stoppingToken);
            }
            catch (OperationCanceledException)
            {
                // Graceful cancellation triggered on pod SIGTERM
                break;
            }
        }

        logger.LogInformation("Heartbeat worker gracefully stopped.");
    }
}`
        },
        quiz: [
          {
            id: "q-cs-bg-1",
            question: "Why must a BackgroundService loop regularly check stoppingToken.IsCancellationRequested and pass stoppingToken to await Task.Delay()?",
            options: [
              "It speeds up execution",
              "To participate in graceful shutdown, allowing the service to stop promptly when the host receives a SIGTERM signal without being forcibly killed by Kubernetes",
              "It prevents memory allocations",
              "It compiles to JavaScript"
            ],
            correctIndex: 1,
            explanation: "Checking and passing stoppingToken ensures the worker responds immediately when the host initiates shutdown, completing active work and terminating cleanly before Kubernetes kills the container."
          },
          {
            id: "q-cs-bg-2",
            question: "What critical distributed systems problem does the MassTransit Transactional Outbox pattern solve?",
            options: [
              "It speeds up internet connection",
              "Dual-write failure: It saves both the database record and the outbound message in the same local database transaction, guaranteeing messages are published only if the database commit succeeds",
              "It encrypts emails",
              "It eliminates unit testing"
            ],
            correctIndex: 1,
            explanation: "The Outbox pattern prevents partial failures where a database commit succeeds but the message broker publish fails (or vice versa) by storing outbound messages in an outbox table in the same ACID transaction."
          },
          {
            id: "q-cs-bg-3",
            question: "Which interface serves as the foundational base for all hosted background workers in .NET?",
            options: [
              "IDisposable",
              "IHostedService",
              "IComparable",
              "IAsyncEnumerable"
            ],
            correctIndex: 1,
            explanation: "IHostedService defines StartAsync and StopAsync, which the ASP.NET Core host lifecycle manages. BackgroundService is an abstract helper class implementing IHostedService."
          }
        ],
        badgeReward: "Distributed Messaging Master",
        playgroundType: "background-workers"
      },
      {
        id: "opentelemetry-logging-metrics-tracing",
        title: "Observability with OpenTelemetry: Structured Logging, Metrics & Tracing",
        subtitle: "Serilog JSON logs, System.Diagnostics.Activity distributed tracing, and Prometheus/OTLP export",
        chapterId: "production-resilience-observability",
        level: "Master",
        estimatedMinutes: 24,
        summary: "Master enterprise observability in .NET: Structured JSON logging with Serilog, distributed tracing with System.Diagnostics.Activity and ActivitySource across microservice boundaries, custom metrics with System.Diagnostics.Metrics (Counter, Histogram), and exporting telemetry via OTLP (OpenTelemetry Protocol) to Jaeger, Prometheus, and Grafana.",
        realWorldScenarioTitle: "The Mysterious 12-Second Cross-Service Latency Spike",
        realWorldScenarioDescription: "A microservice shopping cart checkout intermittently took 12 seconds instead of 100ms. Because the team only had plain console logs, they couldn't tell whether the bottleneck was the payment service, inventory, or database. Instrumenting with OpenTelemetry distributed tracing revealed that a third-party fraud check HTTP call was hanging for 11.8 seconds due to a missing timeout.",
        mentalModelAnalogy: "Traditional console logs are like reading a hundred disconnected postcards dropped on the floor. OpenTelemetry distributed tracing is like a flight tracker map: a single trace ID connects the entire journey from the passenger boarding the plane to landing and picking up bags, showing exactly how many minutes each leg took.",
        underTheHoodNotes: [
          "OpenTelemetry in .NET is built directly on native BCL types: Activity (Spans), ActivitySource (Tracer), and Meter (Metrics).",
          "W3C TraceContext standard (traceparent header) automatically flows trace IDs across outgoing HTTP calls via HttpClient.",
          "Structured logging preserves parameters as JSON attributes (e.g. {OrderId}) rather than string interpolations, enabling instant query indexing in Elasticsearch/Loki.",
          "System.Diagnostics.Metrics creates zero-allocation counters, gauges, and histograms scraped natively by Prometheus.",
          "In .NET 9, OpenTelemetry export can be configured with zero code changes using environment variables."
        ],
        keyTakeaways: [
          "Never use string interpolation for production logs—use structured message templates (logger.LogInformation(\"Order {Id} processed\", id)).",
          "OpenTelemetry distributed tracing automatically correlates requests across multiple microservice hops via W3C TraceContext headers.",
          "Use System.Diagnostics.Metrics.Counter<T> and Histogram<T> for business KPIs and latency percentiles.",
          "Export telemetry using standard OTLP protocols to avoid vendor lock-in."
        ],
        codeSample: {
          title: "OpenTelemetry Tracing, Metrics & Structured Logging in .NET 9",
          description: "Configuring OpenTelemetry OTLP export, ActivitySource tracing, and custom metric counters.",
          language: "csharp",
          code: `using System.Diagnostics;
using System.Diagnostics.Metrics;
using OpenTelemetry.Metrics;
using OpenTelemetry.Resources;
using OpenTelemetry.Trace;

var builder = WebApplication.CreateBuilder(args);

// 1. DEFINE METRIC METERS & TRACING SOURCES
var appMeter = new Meter("EdxPro.OrdersEngine", "1.0.0");
var ordersCounter = appMeter.CreateCounter<long>("orders.processed.count", "orders", "Total processed orders");
var appActivitySource = new ActivitySource("EdxPro.OrdersEngine");

// 2. CONFIGURE OPENTELEMETRY IN DI
builder.Services.AddOpenTelemetry()
    .ConfigureResource(r => r.AddService("OrdersService"))
    .WithTracing(tracing => tracing
        .AddSource("EdxPro.OrdersEngine")
        .AddAspNetCoreInstrumentation()
        .AddHttpClientInstrumentation()
        .AddOtlpExporter()) // Exports to Jaeger / Datadog via OTLP
    .WithMetrics(metrics => metrics
        .AddMeter("EdxPro.OrdersEngine")
        .AddAspNetCoreInstrumentation()
        .AddOtlpExporter());

var app = builder.Build();

app.MapPost("/api/orders", (CreateOrderDto dto, ILogger<Program> logger) => 
{
    // Structured Logging (Zero string concatenation!)
    logger.LogInformation("Processing order for customer {CustomerId} with amount {Amount:C}", 
        dto.CustomerId, dto.Amount);

    // Custom OpenTelemetry Span
    using var activity = appActivitySource.StartActivity("ProcessOrderPipeline");
    activity?.SetTag("order.customer_id", dto.CustomerId);
    activity?.SetTag("order.amount", dto.Amount);

    // Increment Metric Counter
    ordersCounter.Add(1, new KeyValuePair<string, object?>("currency", "USD"));

    return Results.Ok(new { status = "Success", traceId = Activity.Current?.TraceId.ToString() });
});

app.Run();

public record CreateOrderDto(string CustomerId, decimal Amount);`
        },
        quiz: [
          {
            id: "q-cs-otel-1",
            question: "Why should developers use structured message templates (logger.LogInformation(\"User {UserId}\", id)) instead of string interpolation ($$\"User {id}\")?",
            options: [
              "String interpolation causes compiler errors",
              "Structured logging preserves the parameters as separate, queryable JSON fields in logging engines (Elasticsearch, Loki) and avoids unnecessary string allocations",
              "It runs in Python",
              "It changes the text color"
            ],
            correctIndex: 1,
            explanation: "Structured logging preserves individual parameters as queryable metadata attributes in JSON logs rather than baking them into a flat string, enabling rich indexing and zero string allocations when logs are filtered."
          },
          {
            id: "q-cs-otel-2",
            question: "What standard BCL class in .NET represents an OpenTelemetry Span for distributed tracing?",
            options: [
              "System.Threading.Thread",
              "System.Diagnostics.Activity",
              "System.String",
              "System.Exception"
            ],
            correctIndex: 1,
            explanation: "In .NET, System.Diagnostics.Activity is the native BCL implementation of an OpenTelemetry Span, storing trace IDs, span IDs, tags, and parent relationships."
          },
          {
            id: "q-cs-otel-3",
            question: "What HTTP header standard is used by .NET HttpClient to propagate trace IDs across microservice network calls?",
            options: [
              "X-Custom-Trace",
              "W3C TraceContext ('traceparent')",
              "Cookie",
              "User-Agent"
            ],
            correctIndex: 1,
            explanation: "The W3C TraceContext specification defines the 'traceparent' header, which .NET HttpClient automatically injects to propagate trace IDs and span IDs across distributed microservices."
          }
        ],
        badgeReward: "Observability Pioneer",
        playgroundType: "opentelemetry"
      },
      {
        id: "testing-xunit-testcontainers-mocking",
        title: "Testing .NET Applications: xUnit, Moq/NSubstitute & Testcontainers",
        subtitle: "Unit tests, WebApplicationFactory integration testing, and spinning up real PostgreSQL Docker containers",
        chapterId: "production-resilience-observability",
        level: "Master",
        estimatedMinutes: 24,
        summary: "Build a reliable, production-grade test suite in .NET: Unit testing with xUnit, mocking interfaces with NSubstitute/Moq, end-to-end HTTP integration testing using WebApplicationFactory<Program>, and spinning up real PostgreSQL and Redis Docker containers during tests with Testcontainers.NET.",
        realWorldScenarioTitle: "The In-Memory Database False-Positive Production Outage",
        realWorldScenarioDescription: "A team tested their EF Core queries using the EF Core InMemory provider. All 400 tests passed with green checkmarks. But in production on PostgreSQL, a query crashed immediately with 'cannot translate LINQ expression' because InMemory doesn't evaluate SQL translations. Migrating integration tests to Testcontainers.PostgreSql ran tests against real PostgreSQL Docker instances, eliminating all false positives.",
        mentalModelAnalogy: "Testing with an in-memory mock database is like practicing flying in a flight simulator with no gravity or wind—you think you're an ace pilot until you hit real turbulence. Testcontainers is like practicing in a real airplane in a safe airspace: real engine, real aerodynamics, and zero surprises.",
        underTheHoodNotes: [
          "xUnit creates a new test class instance for every test method to guarantee state isolation.",
          "WebApplicationFactory<TEntryPoint> boots the entire ASP.NET Core API in-memory using TestServer.",
          "Testcontainers.NET uses the Docker daemon to spin up real database/broker containers (PostgreSqlContainer, RedisContainer) in milliseconds for the duration of the test suite.",
          "IAsyncLifetime allows asynchronous setup (InitializeAsync) and teardown (DisposeAsync) for test containers.",
          "NSubstitute provides clean, lambda-free mock verification: 'await service.Received(1).ProcessOrderAsync(orderId)'."
        ],
        keyTakeaways: [
          "Never rely on EF Core InMemory provider for SQL integration tests—use Testcontainers for real PostgreSQL/SQL Server testing.",
          "Use WebApplicationFactory<Program> for end-to-end HTTP integration tests.",
          "Use NSubstitute for readable, fluent interface mocking in unit tests.",
          "Implement IAsyncLifetime on xUnit test fixtures to manage container lifecycles safely."
        ],
        codeSample: {
          title: "Integration Testing with WebApplicationFactory & Testcontainers.PostgreSql",
          description: "Spinning up a real PostgreSQL container and executing HTTP requests in xUnit.",
          language: "csharp",
          code: `using Testcontainers.PostgreSql;
using Microsoft.AspNetCore.Mvc.Testing;
using Xunit;

// 1. REAL POSTGRESQL CONTAINER VIA TESTCONTAINERS.NET
public class ApiIntegrationTests : IAsyncLifetime
{
    private readonly PostgreSqlContainer _dbContainer = new PostgreSqlBuilder()
        .WithImage("postgres:16-alpine")
        .WithDatabase("test_db")
        .WithUsername("test_user")
        .WithPassword("test_password")
        .Build();

    public async Task InitializeAsync()
    {
        // Start real Docker container before tests run:
        await _dbContainer.StartAsync();
    }

    public async Task DisposeAsync()
    {
        // Stop and clean up container after tests finish:
        await _dbContainer.DisposeAsync();
    }

    [Fact]
    public async Task GetOrders_ReturnsSuccessStatusCode()
    {
        // Configure WebApplicationFactory pointing to container connection string:
        var factory = new WebApplicationFactory<Program>()
            .WithWebHostBuilder(builder => {
                builder.UseSetting("ConnectionStrings:DefaultConnection", _dbContainer.GetConnectionString());
            });

        var client = factory.CreateClient();

        // Act: Execute real HTTP call against in-memory TestServer:
        var response = await client.GetAsync("/api/v1/ping");

        // Assert:
        response.EnsureSuccessStatusCode();
        var content = await response.Content.ReadAsStringAsync();
        Assert.Equal("pong", content);
    }
}`
        },
        quiz: [
          {
            id: "q-cs-tst-1",
            question: "Why is Testcontainers.PostgreSql vastly superior to EF Core's InMemory provider for integration testing?",
            options: [
              "It runs in Python",
              "It executes tests against a real PostgreSQL database running inside a Docker container, accurately verifying SQL dialect, constraints, and query translation that InMemory fails to emulate",
              "It disables all unit tests",
              "It requires no computer"
            ],
            correctIndex: 1,
            explanation: "EF Core InMemory does not emulate real relational database behavior, constraints, or SQL translations. Testcontainers spins up a real PostgreSQL engine, catching SQL syntax and transaction bugs before production."
          },
          {
            id: "q-cs-tst-2",
            question: "What class provides in-memory hosting of an entire ASP.NET Core API for integration testing?",
            options: [
              "HttpClient",
              "WebApplicationFactory<TEntryPoint>",
              "Thread",
              "Task"
            ],
            correctIndex: 1,
            explanation: "WebApplicationFactory<T> boots your ASP.NET Core pipeline in-memory using TestServer, allowing you to execute real HTTP calls using an in-memory client without opening network ports."
          },
          {
            id: "q-cs-tst-3",
            question: "How does xUnit guarantee test isolation across test methods in the same class?",
            options: [
              "By restarting Windows",
              "By instantiating a brand new instance of the test class for every single test method",
              "By running all tests sequentially in 1 thread",
              "By locking the hard drive"
            ],
            correctIndex: 1,
            explanation: "xUnit creates a fresh instance of the test class for each test method executed, ensuring state changes in one test method do not pollute other tests."
          }
        ],
        badgeReward: "Testing Architect",
        playgroundType: "testing-testcontainers"
      },
      {
        id: "docker-chiseled-minimal-containers",
        title: "Containerization & Hardening: Chiseled Ubuntu Minimal Images & Security",
        subtitle: "Multi-stage Dockerfiles, Chiseled Ubuntu/Alpine images, non-root security, and /healthz probes",
        chapterId: "production-resilience-observability",
        level: "Master",
        estimatedMinutes: 24,
        summary: "Package and harden .NET 9 microservices for production Kubernetes: Multi-stage Dockerfiles (SDK build stage vs runtime stage), Microsoft Chiseled Ubuntu images (zero package manager, zero shell, reduced CVE attack surface), enforcing non-root container users (USER $APP_UID), and implementing liveness and readiness health check probes.",
        realWorldScenarioTitle: "The Zero-Day Shell Injection Exploitation Prevention",
        realWorldScenarioDescription: "A security scanner flagged 140 critical CVE vulnerabilities in an enterprise container image because the image included bash, curl, and package managers. Switching the runtime base image to 'mcr.microsoft.com/dotnet/nightly/aspnet:9.0-chiseled' eliminated 100% of CVEs: with no bash shell or apt package manager in the image, remote shell execution exploits became physically impossible.",
        mentalModelAnalogy: "Standard container images are like moving into an apartment that comes filled with random old furniture, rusty tools, and open windows (unneeded OS packages, bash, curl). Chiseled images are like a sterile bank vault containing only your single .NET binary and the minimal runtime—no doors for intruders, no tools to pry it open, and zero clutter.",
        underTheHoodNotes: [
          "Chiseled Ubuntu images contain only the bare minimum shared libraries (libc, libssl) needed to run .NET—no package manager (apt), no shell (bash/sh), no curl.",
          "Because chiseled images have no shell, malicious command injection (e.g. '; rm -rf /') fails because the OS cannot spawn a shell interpreter.",
          "In .NET 8/9, containers automatically run as a non-root user (USER $APP_UID, UID 1654), preventing privilege escalation.",
          "Default ASP.NET Core container port changed from 80 to 8080 to comply with non-root port binding restrictions.",
          "Multi-stage Dockerfiles ensure the 1 GB .NET SDK is discarded, copying only compiled build outputs to the 100 MB runtime image."
        ],
        keyTakeaways: [
          "Always use multi-stage Dockerfiles to keep the .NET SDK out of production images.",
          "Adopt Microsoft Chiseled Ubuntu container images ('aspnet:9.0-chiseled') to eliminate CVEs and prevent shell injection.",
          "Run as the built-in non-root user 'USER $APP_UID' (default port 8080).",
          "Configure distinct /healthz/live (liveness) and /healthz/ready (readiness) probes for Kubernetes orchestration."
        ],
        codeSample: {
          title: "Production-Hardened Multi-Stage Dockerfile with Chiseled Ubuntu (.NET 9)",
          description: "Minimal attack surface Dockerfile running as non-root with zero shell.",
          language: "dockerfile",
          code: `# STAGE 1: BUILD (Uses Full .NET 9 SDK)
FROM mcr.microsoft.com/dotnet/sdk:9.0 AS build
WORKDIR /src

# Copy csproj and restore dependencies (Optimizes Docker layer caching)
COPY ["OrdersService.csproj", "./"]
RUN dotnet restore "OrdersService.csproj"

# Copy source code and publish optimized release
COPY . .
RUN dotnet publish "OrdersService.csproj" -c Release -o /app/publish /p:UseAppHost=false

# STAGE 2: PRODUCTION RUNTIME (Chiseled Ubuntu: Zero shell, Zero package manager!)
FROM mcr.microsoft.com/dotnet/aspnet:9.0-chiseled AS final
WORKDIR /app
COPY --from=build /app/publish .

# Run as non-root user ($APP_UID = 1654)
USER $APP_UID

# Non-root default port in .NET 8/9
EXPOSE 8080
ENV ASPNETCORE_HTTP_PORTS=8080

ENTRYPOINT ["dotnet", "OrdersService.dll"]`
        },
        quiz: [
          {
            id: "q-cs-dock-1",
            question: "What is the primary security advantage of Microsoft 'Chiseled' container images for .NET?",
            options: [
              "They run on Windows only",
              "They contain only the minimal runtime files needed to execute .NET, stripping all shells (bash/sh) and package managers (apt), eliminating CVEs and preventing command injection attacks",
              "They double the clock speed of the container",
              "They remove the need for Docker"
            ],
            correctIndex: 1,
            explanation: "Chiseled images are ultra-minimal distroless-style images that have no shell, no package manager, and no extra utilities. Without bash or sh, remote code execution attacks cannot spawn shell processes."
          },
          {
            id: "q-cs-dock-2",
            question: "Why did the default ASP.NET Core port change from 80 to 8080 in modern .NET container images?",
            options: [
              "Port 80 is illegal",
              "Linux requires root permissions to bind to ports below 1024; changing to port 8080 allows containers to run securely as non-root users (USER $APP_UID)",
              "Port 8080 is faster",
              "Port 80 was deprecated by the IETF"
            ],
            correctIndex: 1,
            explanation: "Linux restricts ports < 1024 to the root user. To enforce non-root security (USER $APP_UID) by default, .NET containers standardized on unprivileged port 8080."
          },
          {
            id: "q-cs-dock-3",
            question: "What is the primary purpose of multi-stage Docker builds in .NET?",
            options: [
              "To make the build slower",
              "To compile the application using the full .NET SDK in a build stage, then copy only the compiled binaries into a lightweight runtime image, keeping SDK bloat out of production",
              "To create multiple git branches",
              "To run unit tests in production"
            ],
            correctIndex: 1,
            explanation: "Multi-stage builds isolate the large SDK build environment from the lean runtime environment, producing minimal, secure production container images."
          }
        ],
        badgeReward: "Container Hardening Commander",
        playgroundType: "chiseled-containers"
      }
    ]
  }
];

fs.writeFileSync('scratch/dotnet_ch5_ch6_ch7.json', JSON.stringify(ch5_ch6_ch7, null, 2));
console.log('Successfully generated Chapters 5, 6, and 7 (14 topics).');
