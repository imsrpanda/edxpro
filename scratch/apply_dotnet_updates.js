const fs = require('fs');

const ch5_ch6_ch7 = JSON.parse(fs.readFileSync('scratch/dotnet_ch5_ch6_ch7.json'));

// ==========================================
// UPDATE CHAPTER 5: ASP.NET CORE 10 LTS
// ==========================================
const ch5 = ch5_ch6_ch7[0];
ch5.title = "Web APIs with ASP.NET Core 10 LTS, Minimal APIs & Clean Architecture";
ch5.subtitle = "Kestrel HTTP/3 server, Minimal APIs with TypedResults, Security & Policy-Based Auth, and Native Validation";
ch5.description = "Build production REST APIs and cloud services with ASP.NET Core 10 (LTS): Kestrel web server architecture, Minimal APIs with TypedResults, Dependency Injection with Keyed Services, JWT Bearer & Policy-Based Authorization, native .NET 10 AddValidation(), RFC 9457 ProblemDetails, and SignalR/gRPC streaming.";

// Define the new dedicated Authentication & Security Hardening topic
const authSecurityTopic = {
  id: "aspnet-security-auth-identity",
  title: "ASP.NET Core Security Architecture: Authentication, Authorization & API Hardening",
  subtitle: "JWT Bearer tokens, Identity, Policy-Based Authorization, OAuth2/OIDC, and API Hardening (CORS, Rate Limiting, Data Protection)",
  chapterId: "aspnetcore-minimal-apis",
  level: "Advanced",
  estimatedMinutes: 24,
  summary: "Architect enterprise security in ASP.NET Core 10 LTS: Authentication vs Authorization mechanics, JWT Bearer token verification (asymmetric RS256/symmetric keys, ClaimsPrincipal), Policy-Based Authorization (custom IAuthorizationHandler and AuthorizationRequirement), OAuth2 / OIDC integration, and defense-in-depth API hardening: CORS policy restrictions, Token Bucket rate limiting (AddRateLimiter), and Data Protection key ring management.",
  realWorldScenarioTitle: "The JWT Signature Forgery & Privilege Escalation Flaw",
  realWorldScenarioDescription: "A fintech startup suffered unauthorized access when an attacker modified claims in a JWT token because the API did not validate the token signature against an asymmetric public key. Implementing strict AddAuthentication(JwtBearerDefaults.AuthenticationScheme) with TokenValidationParameters, custom Policy-Based Authorization handlers, and Token-Bucket Rate Limiting completely closed the vulnerability.",
  mentalModelAnalogy: "Authentication is your passport: it proves who you are (ClaimsPrincipal). Authorization is your boarding pass: it proves whether you are permitted to board a specific flight (Policy). API Hardening (CORS, Rate Limiting) is the airport perimeter fence: it restricts where flights can come from and prevents stampedes from overwhelming security checkpoints.",
  underTheHoodNotes: [
    "Authentication middleware populates HttpContext.User with a ClaimsPrincipal parsed from validated JWT tokens or cookies.",
    "Policy-Based Authorization uses the Requirement-Handler model: multiple IAuthorizationHandler implementations evaluate IAuthorizationRequirement rules asynchronously.",
    "Always validate Issuer, Audience, Lifetime, and IssuerSigningKey in TokenValidationParameters to prevent token forgery and replay attacks.",
    "Rate Limiting in ASP.NET Core (.NET 8/10+) uses PartitionedRateLimiter to apply Concurrency, Fixed Window, Sliding Window, or Token Bucket algorithms per IP or user ID.",
    "The Data Protection API automatically manages cryptographic key rings with automated rotation, used for encrypting session cookies and anti-forgery tokens."
  ],
  keyTakeaways: [
    "Authentication establishes identity (who you are); Authorization enforces permissions (what you can access).",
    "Use Policy-Based Authorization ('[Authorize(Policy = \"ElevatedAdmin\")]' or 'RequireAuthorization(\"VipCustomer\")') instead of hardcoded role strings.",
    "Protect public endpoints with PartitionedRateLimiter to prevent denial-of-service and credential stuffing attacks.",
    "Configure strict CORS policies specifying explicit allowed origins, headers, and methods—never use AllowAnyOrigin with credentials in production."
  ],
  codeSample: {
    title: "ASP.NET Core 10 JWT Authentication, Policy Authorization & Rate Limiting",
    description: "Configuring JWT Bearer authentication, custom policy authorization handlers, and token-bucket rate limiting in Program.cs.",
    language: "csharp",
    code: `using Microsoft.AspNetCore.Authentication.JwtBearer;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.RateLimiting;
using Microsoft.IdentityModel.Tokens;
using System.Text;
using System.Threading.RateLimiting;

var builder = WebApplication.CreateBuilder(args);

// 1. JWT AUTHENTICATION
builder.Services.AddAuthentication(JwtBearerDefaults.AuthenticationScheme)
    .AddJwtBearer(options =>
    {
        options.TokenValidationParameters = new TokenValidationParameters
        {
            ValidateIssuer = true,
            ValidateAudience = true,
            ValidateLifetime = true,
            ValidateIssuerSigningKey = true,
            ValidIssuer = "https://auth.edxpro.in",
            ValidAudience = "edxpro-api",
            IssuerSigningKey = new SymmetricSecurityKey(Encoding.UTF8.GetBytes(builder.Configuration["Jwt:SecretKey"]!)),
            ClockSkew = TimeSpan.FromSeconds(30)
        };
    });

// 2. POLICY-BASED AUTHORIZATION
builder.Services.AddAuthorization(options =>
{
    options.AddPolicy("RequireVipTier", policy =>
        policy.RequireAuthenticatedUser()
              .RequireClaim("tier", "VIP", "Enterprise"));
});

// 3. API HARDENING: RATE LIMITING (Token Bucket)
builder.Services.AddRateLimiter(options =>
{
    options.RejectionStatusCode = StatusCodes.Status429TooManyRequests;
    options.AddTokenBucketLimiter("api-limiter", opt =>
    {
        opt.TokenLimit = 100;
        opt.QueueLimit = 10;
        opt.ReplenishmentPeriod = TimeSpan.FromSeconds(1);
        opt.TokensPerPeriod = 20;
        opt.AutoReplenishment = true;
    });
});

var app = builder.Build();

app.UseRateLimiter();
app.UseAuthentication();
app.UseAuthorization();

// Protected Endpoint
app.MapGet("/api/secure/dashboard", (HttpContext context) =>
{
    var username = context.User.Identity?.Name ?? "Authenticated User";
    return TypedResults.Ok(new { message = $"Welcome {username}", timestamp = DateTime.UtcNow });
})
.RequireAuthorization("RequireVipTier")
.RequireRateLimiting("api-limiter");

app.Run();`
  },
  quiz: [
    {
      id: "q-cs-auth-1",
      question: "In ASP.NET Core, what is the role of an IAuthorizationHandler?",
      options: [
        "To compile C# code into WebAssembly",
        "To evaluate whether a ClaimsPrincipal satisfies an IAuthorizationRequirement for a given policy",
        "To compress HTTP responses using Gzip",
        "To generate database connection strings"
      ],
      correctIndex: 1,
      explanation: "IAuthorizationHandler contains the business logic to determine if the authenticated user's claims or environment meet an IAuthorizationRequirement, calling context.Succeed(requirement) when satisfied."
    },
    {
      id: "q-cs-auth-2",
      question: "Why should 'app.UseAuthentication()' strictly precede 'app.UseAuthorization()' in Program.cs?",
      options: [
        "Because Authorization depends on the ClaimsPrincipal identity established by Authentication",
        "Because C# syntax requires alphabetical ordering",
        "It speeds up file downloads",
        "They can be placed in any order without effect"
      ],
      correctIndex: 0,
      explanation: "Authentication establishes identity (HttpContext.User). If Authorization runs first, it cannot evaluate permissions because identity has not yet been resolved."
    },
    {
      id: "q-cs-auth-3",
      question: "What HTTP status code does the ASP.NET Core RateLimiter return when a client exceeds its permitted token quota?",
      options: [
        "HTTP 200 OK",
        "HTTP 429 Too Many Requests",
        "HTTP 500 Internal Server Error",
        "HTTP 404 Not Found"
      ],
      correctIndex: 1,
      explanation: "Standard rate limiting middleware returns HTTP 429 (Too Many Requests), informing the client to back off until tokens are replenished."
    }
  ],
  badgeReward: "Security & Auth Sentinel",
  playgroundType: "aspnet-security"
};

// Update Lesson 5.4 (validation topic) to include .NET 10 native AddValidation()
const validationTopic = ch5.topics.find(t => t.id.includes("validation"));
if (validationTopic) {
  validationTopic.id = "aspnet-validation-native-problemdetails";
  validationTopic.title = "Input Validation: Built-in .NET 10 Validation, FluentValidation & RFC 9457 ProblemDetails";
  validationTopic.subtitle = "Native AddValidation() in .NET 10+, FluentValidation pipeline filters, and RFC 9457 standardized error payloads";
  validationTopic.summary = "Master API input validation and standardized error contracts in ASP.NET Core 10 LTS: Leveraging .NET 10's native 'builder.Services.AddValidation()' for zero-dependency endpoint validation, combining with FluentValidation for complex business rules, using IEndpointFilter to reject invalid payloads before endpoint execution, and producing RFC 9457 ProblemDetails JSON error responses.";
  validationTopic.underTheHoodNotes.unshift("In .NET 10+, ASP.NET Core introduces native 'builder.Services.AddValidation()' providing built-in DataAnnotations and schema validation directly in Minimal APIs without third-party packages.");
  validationTopic.keyTakeaways[0] = "Adopt .NET 10's native 'builder.Services.AddValidation()' or FluentValidation to validate DTOs before business logic executes.";
}

// Re-assemble Chapter 5 topics: [5.1, 5.2, 5.3, 5.4 (auth), 5.5 (validation), 5.6 (realtime)]
const originalTopics = ch5.topics;
ch5.topics = [
  originalTopics[0], // 5.1 Kestrel
  originalTopics[1], // 5.2 Minimal APIs
  originalTopics[2], // 5.3 Dependency Injection
  authSecurityTopic, // 5.4 Authentication & Security Hardening (NEW)
  validationTopic || originalTopics[3], // 5.5 Input Validation (.NET 10 native + FluentValidation)
  originalTopics[4]  // 5.6 SignalR & gRPC
];

// ==========================================
// UPDATE CHAPTER 6: EF CORE 10
// ==========================================
const ch6 = ch5_ch6_ch7[1];
ch6.title = "Data Persistence with Entity Framework Core 10 & Distributed Caching";
ch6.subtitle = "DbContext pooling, LeftJoin/RightJoin LINQ operators, JSON complex types, migrations, and HybridCache";
ch6.description = "Architect high-performance database access with EF Core 10 and .NET 10: DbContext pooling, LeftJoin/RightJoin operators, JSON Complex Types (ToJson()), compiled queries, bulk ExecuteUpdateAsync, zero-downtime migrations, and .NET 10 HybridCache with cache stampede protection.";

// Update Lesson 6.1: DbContext pooling & query compilation
if (ch6.topics[0]) {
  ch6.topics[0].underTheHoodNotes.push("EF Core 10 introduces direct LINQ LeftJoin() and RightJoin() operators, eliminating verbose DefaultIfEmpty() group join boilerplate.");
  ch6.topics[0].underTheHoodNotes.push("JSON Complex Types (entity.OwnsOne(e => e.Address).ToJson()) allow seamless querying and partial updating of JSON documents directly within relational database tables.");
}

// Update Lesson 6.2: Split Queries & Bulk Operations
if (ch6.topics[1]) {
  ch6.topics[1].summary += " Includes LINQ LeftJoin/RightJoin syntax and Named Query Filters for multi-tenant isolation.";
  ch6.topics[1].keyTakeaways.push("Use EF Core 10's LeftJoin() operator for clean relational outer joins without complex group-join syntax.");
}

// ==========================================
// UPDATE CHAPTER 7: PRODUCTION RESILIENCE & .NET ASPIRE
// ==========================================
const ch7 = ch5_ch6_ch7[2];
ch7.title = "Production Engineering, Microservices Resilience & Observability";

// Complete Lesson 7.5 with .NET Aspire & Chiseled Containers
const lesson7_5 = ch7.topics[ch7.topics.length - 1];
lesson7_5.id = "docker-chiseled-aspire-orchestration";
lesson7_5.title = "Containerization, Chiseled Ubuntu Images & .NET Aspire Orchestration";
lesson7_5.subtitle = "Rootless Chiseled Ubuntu images, SDK container builds (dotnet publish /t:PublishContainer), and .NET Aspire multi-service orchestration";
lesson7_5.summary = "Package, secure, and orchestrate cloud-native .NET 10 microservices: Rootless Microsoft Chiseled Ubuntu images (zero shell, zero package manager, eliminating 100% of OS shell vulnerabilities), native SDK container publishing ('dotnet publish /t:PublishContainer' without Dockerfiles), Kubernetes health probes (/healthz/live & /healthz/ready), and local multi-service orchestration with .NET Aspire (Aspire.Hosting, AppHost, ServiceDefaults, OpenTelemetry dashboard).";
lesson7_5.underTheHoodNotes.push(".NET Aspire provides an opinionated, cloud-ready stack for building observable, production-grade distributed applications with automated service discovery, OpenTelemetry dashboards, and container orchestration.");
lesson7_5.underTheHoodNotes.push("The .NET SDK can build and publish OCI container images directly via MSBuild ('dotnet publish /t:PublishContainer'), eliminating the need to write or maintain separate Dockerfiles.");
lesson7_5.keyTakeaways.push("Leverage .NET Aspire to orchestrate microservices, databases, and message brokers with built-in OpenTelemetry telemetry dashboards.");
lesson7_5.keyTakeaways.push("Use 'dotnet publish /t:PublishContainer' to generate reproducible, rootless chiseled container images directly from your .csproj.");

// Update Code Sample for 7.5 to include .NET Aspire AppHost
lesson7_5.codeSample = {
  title: ".NET Aspire Orchestration & Chiseled Container Configuration (.NET 10 LTS)",
  description: "Configuring .NET Aspire AppHost for local multi-service orchestration and SDK native container publishing.",
  language: "csharp",
  code: `// 1. .NET ASPIRE APPHOST (Program.cs in Aspire.AppHost)
var builder = DistributedApplication.CreateBuilder(args);

// Add PostgreSQL container resource
var postgres = builder.AddPostgres("postgres")
    .WithDataVolume()
    .AddDatabase("ordersdb");

// Add Redis container resource for HybridCache
var cache = builder.AddRedis("cache");

// Orchestrate microservices with service discovery & OpenTelemetry
var ordersApi = builder.AddProject<Projects.Orders_Api>("orders-api")
    .WithReference(postgres)
    .WithReference(cache)
    .WithExternalHttpEndpoints();

builder.Build().Run();

// 2. NATIVE SDK CONTAINER PUBLISHING (.csproj)
// No Dockerfile required! Run: dotnet publish /t:PublishContainer
/*
<PropertyGroup>
  <EnableSdkContainerSupport>true</EnableSdkContainerSupport>
  <ContainerBaseImage>mcr.microsoft.com/dotnet/aspnet:10.0-chiseled</ContainerBaseImage>
  <ContainerRepository>edxpro/orders-api</ContainerRepository>
  <ContainerImageTag>latest;10.0</ContainerImageTag>
  <ContainerUser>app</ContainerUser>
</PropertyGroup>
*/`
};

fs.writeFileSync('scratch/dotnet_ch5_ch6_ch7.json', JSON.stringify(ch5_ch6_ch7, null, 2));
console.log('Successfully updated Chapters 5, 6, and 7 (' + ch5_ch6_ch7.reduce((a,c) => a + c.topics.length, 0) + ' topics).');
