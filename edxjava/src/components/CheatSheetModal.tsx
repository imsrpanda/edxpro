import React, { useState } from 'react';
import { X, Copy, Check, Sparkles, Server, Layers, Cpu, ShieldCheck } from 'lucide-react';

interface CheatSheetModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const CheatSheetModal: React.FC<CheatSheetModalProps> = ({ isOpen, onClose }) => {
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);

  if (!isOpen) return null;

  const copySnippet = (code: string, idx: number) => {
    navigator.clipboard.writeText(code);
    setCopiedIndex(idx);
    setTimeout(() => setCopiedIndex(null), 1500);
  };

  const cheatSections = [
    {
      title: 'Modern Java 21+ Core Syntax',
      icon: Cpu,
      items: [
        { label: 'Immutable Record with Validation', code: `public record OrderDTO(UUID id, BigDecimal amount) {\n    public OrderDTO {\n        Objects.requireNonNull(id);\n    }\n}` },
        { label: 'Exhaustive Pattern Switch', code: `return switch (payment) {\n    case CreditCard(var num, var exp) -> "Card: " + num;\n    case BankWire(var iban) -> "IBAN: " + iban;\n};` },
        { label: 'Sequenced Collections Reversal', code: `SequencedCollection<String> list = new LinkedHashSet<>();\nList<String> reversed = list.reversed(); // O(1) view` },
      ]
    },
    {
      title: 'Project Loom & Concurrency',
      icon: Server,
      items: [
        { label: 'Virtual Thread Per Task', code: `try (var executor = Executors.newVirtualThreadPerTaskExecutor()) {\n    executor.submit(() -> blockingIO());\n}` },
        { label: 'Structured Concurrency (Loom)', code: `try (var scope = new StructuredTaskScope.ShutdownOnFailure()) {\n    var subtask = scope.fork(() -> fetchUser());\n    scope.join().throwIfFailed();\n}` },
        { label: 'CompletableFuture Chaining', code: `CompletableFuture.supplyAsync(() -> fetch(), executor)\n    .thenCombineAsync(otherTask, (a, b) -> merge(a, b));` }
      ]
    },
    {
      title: 'JVM Flags & Generational ZGC',
      icon: Layers,
      items: [
        { label: 'Low-Latency ZGC Flags', code: `java -XX:+UseZGC -XX:+ZGenerational -XX:+AlwaysPreTouch -Xms8g -Xmx8g -jar app.jar` },
        { label: 'Container Aware Memory', code: `java -XX:+UseG1GC -XX:MaxRAMPercentage=75.0 -XX:+HeapDumpOnOutOfMemoryError -jar app.jar` },
        { label: 'JFR Continuous Profiler', code: `jcmd <pid> JFR.start name=prod duration=120s filename=trace.jfr` }
      ]
    },
    {
      title: 'Spring Boot 3 & Microservices',
      icon: ShieldCheck,
      items: [
        { label: 'SecurityFilterChain Lambda DSL', code: `@Bean\nSecurityFilterChain filterChain(HttpSecurity http) throws Exception {\n    return http.csrf(AbstractHttpConfigurer::disable)\n        .sessionManagement(s -> s.sessionCreationPolicy(STATELESS))\n        .build();\n}` },
        { label: 'JPA N+1 Solution (JOIN FETCH)', code: `@Query("SELECT o FROM OrderEntity o JOIN FETCH o.items WHERE o.status = :s")\nList<OrderEntity> findWithItems(String s);` },
        { label: 'Resilience4j Circuit Breaker', code: `@CircuitBreaker(name = "payment", fallbackMethod = "fallback")\npublic String charge() { ... }` }
      ]
    }
  ];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in"
      onClick={onClose}
    >
      <div
        className="w-full max-w-4xl max-h-[85vh] bg-slate-950 border border-amber-500/30 rounded-3xl p-6 overflow-hidden flex flex-col shadow-2xl space-y-4"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-white/10 shrink-0">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-xl bg-amber-500/20 text-amber-400 border border-amber-500/40">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-white">Java 21-25 Production Cheatsheet</h2>
              <p className="text-xs text-slate-400">Essential JVM flags, modern language syntax, Project Loom, and Spring Boot 3 recipes</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl bg-slate-900 text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto space-y-6 pr-2 custom-scrollbar">
          {cheatSections.map((sec, secIdx) => {
            const Icon = sec.icon;
            return (
              <div key={secIdx} className="space-y-3">
                <div className="flex items-center gap-2 text-xs font-mono font-bold uppercase text-amber-300">
                  <Icon className="w-4 h-4 text-amber-400" />
                  <span>{sec.title}</span>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {sec.items.map((item, itemIdx) => {
                    const globalIdx = secIdx * 10 + itemIdx;
                    return (
                      <div
                        key={itemIdx}
                        className="rounded-2xl bg-slate-900/60 border border-white/5 p-3.5 space-y-2 hover:border-amber-400/30 transition-colors"
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-semibold text-slate-200">{item.label}</span>
                          <button
                            onClick={() => copySnippet(item.code, globalIdx)}
                            className="p-1 rounded bg-slate-800 hover:bg-slate-700 text-slate-300 transition-colors cursor-pointer"
                            title="Copy Code"
                          >
                            {copiedIndex === globalIdx ? (
                              <Check className="w-3.5 h-3.5 text-emerald-400" />
                            ) : (
                              <Copy className="w-3.5 h-3.5" />
                            )}
                          </button>
                        </div>
                        <pre className="p-2.5 rounded-xl bg-slate-950 font-mono text-[11px] text-amber-300/90 overflow-x-auto whitespace-pre custom-scrollbar">
                          {item.code}
                        </pre>
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
