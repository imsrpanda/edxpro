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
      id: 'csharp14-syntax',
      title: 'Modern C# 14 & 15 Syntax (.NET 10 LTS)',
      code: `// 1. File-Based Apps: Run directly via 'dotnet run script.cs' (No .csproj!)

// 2. The 'field' keyword (C# 14) for auto-backing fields:
public class Product
{
    public string Name
    {
        get => field;
        set => field = string.IsNullOrWhiteSpace(value) 
            ? throw new ArgumentException() 
            : value.Trim();
    }
}

// 3. Collection Expressions & Spread Operator:
string[] baseItems = ["ItemA", "ItemB"];
List<string> fullList = [.. baseItems, "ItemC", "ItemD"];

// 4. Null-Conditional Assignment (C# 14):
customer?.Profile.DisplayName = "Verified User";

// 5. C# 15 Discriminated Unions (Exhaustive Checking):
public abstract record OrderState
{
    public sealed record Pending(Guid Id) : OrderState;
    public sealed record Paid(Guid Id, decimal Amount) : OrderState;
    public sealed record Failed(Guid Id, string Reason) : OrderState;
}`
    },
    {
      id: 'zero-alloc-span',
      title: 'Zero-Allocation Systems (Span<T> & Memory<T>)',
      code: `// Stack-only Slicing — 0 Heap Allocations
public static int ParseOrderId(ReadOnlySpan<char> header)
{
    // header format: "ORDER-98412-V2"
    int dashIndex = header.IndexOf('-');
    ReadOnlySpan<char> idSlice = header.Slice(dashIndex + 1, 5);
    return int.Parse(idSlice);
}

// ArrayPool<T> Recycling
using System.Buffers;

byte[] buffer = ArrayPool<byte>.Shared.Rent(4096);
try
{
    int bytesRead = stream.Read(buffer, 0, buffer.Length);
    Process(buffer.AsSpan(0, bytesRead));
}
finally
{
    ArrayPool<byte>.Shared.Return(buffer);
}`
    },
    {
      id: 'aspnet10-minimal-api',
      title: 'ASP.NET Core 10 LTS Minimal APIs, Native Validation & Auth',
      code: `var builder = WebApplication.CreateSlimBuilder(args); // Native AOT ready!

// .NET 10 Native Minimal API Validation
builder.Services.AddValidation();

// JWT Authentication & Policy-Based Authorization
builder.Services.AddAuthentication().AddJwtBearer();
builder.Services.AddAuthorization(options => {
    options.AddPolicy("AdminOnly", p => p.RequireRole("Admin"));
});

var app = builder.Build();

app.MapPost("/api/orders", async Task<Results<Created<OrderDto>, ValidationProblem>> (
    CreateOrderRequest req,
    AppDbContext db,
    CancellationToken ct) =>
{
    var order = req.ToEntity();
    db.Orders.Add(order);
    await db.SaveChangesAsync(ct);

    return TypedResults.Created($"/api/orders/{order.Id}", order.ToDto());
})
.RequireAuthorization("AdminOnly")
.WithName("CreateOrder")
.WithOpenApi();

app.Run();`
    },
    {
      id: 'efcore10-patterns',
      title: 'EF Core 10 High Performance (LeftJoin, ToJson() & Bulk Ops)',
      code: `// EF Core 10: Native LINQ LeftJoin operator!
var query = context.Customers
    .LeftJoin(context.Orders,
        c => c.Id,
        o => o.CustomerId,
        (c, o) => new { Customer = c, Order = o });

// JSON Complex Types (.ToJson()) queryable in relational tables
entity.OwnsOne(e => e.Address).ToJson();

// Bulk Update without loading entities into memory
await context.Orders
    .Where(o => o.Status == OrderStatus.Pending && o.CreatedAt < cutoff)
    .ExecuteUpdateAsync(s => s
        .SetProperty(o => o.Status, OrderStatus.Expired)
        .SetProperty(o => o.UpdatedAt, DateTime.UtcNow));

// AsSplitQuery to avoid cartesian join explosions
var orders = await context.Customers
    .Include(c => c.Orders)
    .ThenInclude(o => o.Items)
    .AsSplitQuery()
    .ToListAsync();`
    },
    {
      id: 'polly-v8-aspire',
      title: 'Polly v8 Resilience Pipelines & .NET Aspire Orchestration',
      code: `// 1. Polly v8 Resilience Pipeline
var pipeline = new ResiliencePipelineBuilder<HttpResponseMessage>()
    .AddTimeout(TimeSpan.FromSeconds(2))
    .AddRetry(new RetryStrategyOptions<HttpResponseMessage>
    {
        MaxRetryAttempts = 3,
        BackoffType = DelayBackoffType.Exponential,
        UseJitter = true
    })
    .AddCircuitBreaker(new CircuitBreakerStrategyOptions<HttpResponseMessage>
    {
        FailureRatio = 0.5,
        SamplingDuration = TimeSpan.FromSeconds(10),
        MinimumThroughput = 8,
        BreakDuration = TimeSpan.FromSeconds(30)
    })
    .Build();

// 2. .NET Aspire AppHost Orchestration (Program.cs)
var builder = DistributedApplication.CreateBuilder(args);
var postgres = builder.AddPostgres("postgres").AddDatabase("ordersdb");
var api = builder.AddProject<Projects.Orders_Api>("orders-api")
    .WithReference(postgres);
builder.Build().Run();`
    }
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
      <div className="relative w-full max-w-4xl max-h-[85vh] bg-[#060a17] border border-purple-500/30 rounded-2xl shadow-2xl flex flex-col overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-white/10 bg-slate-900/50">
          <div className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-purple-400" />
            <h3 className="text-sm font-bold text-white font-mono uppercase tracking-wider">
              .NET 10 LTS & C# 14 / 15 Architecture Cheatsheet
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg bg-slate-800 border border-white/10 text-slate-400 hover:text-white transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Content Body */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {sections.map((section) => (
            <div
              key={section.id}
              className="p-4 rounded-xl bg-slate-950/60 border border-white/10 space-y-2.5"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-purple-300 font-mono">
                  {section.title}
                </span>
                <button
                  onClick={() => handleCopy(section.id, section.code)}
                  className="flex items-center gap-1 text-[11px] font-mono text-slate-400 hover:text-purple-400 cursor-pointer"
                >
                  {copiedSection === section.id ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-400" />
                      <span className="text-emerald-400">Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copy Code</span>
                    </>
                  )}
                </button>
              </div>
              <div className="rounded-lg bg-black/70 border border-white/5 p-3 overflow-x-auto">
                <pre className="text-[11px] font-mono text-slate-200 leading-relaxed">
                  <code>{section.code}</code>
                </pre>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
