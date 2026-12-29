---
title: "Java Garbage Collection Explained: G1GC vs. ZGC Pause Times & Tuning"
category: "Java"
date: "2026-12-29"
readTime: "8 min read"
excerpt: "Stop blindly copying legacy JVM GC flags. Learn how G1GC and generational ZGC manage heap memory, trade throughput for sub-millisecond pauses, and diagnose leaks cleanly."
subdomainUrl: "https://java.edxpro.in"
tags: ["java", "jvm", "garbage-collection", "performance", "backend"]
---

## The Core Mental Model: Throughput vs. Tail Latency (Pause Times)

Every running Java service allocates objects continuously on the JVM heap—request DTOs, JSON buffers, stream wrappers, and database row mappings. Most die within milliseconds (the **weak generational hypothesis**). **Garbage Collection (GC)** reclaims dead memory automatically so developers don't call `free()` manually—and the collector you choose determines whether your service prioritizes **maximum throughput** or **predictable ultra-low pause times**.

Modern Java (JDK 17–21+) gives backend teams two primary production collectors:
- **G1GC (Garbage-First, the default):** Splits the heap into uniform regions, collecting young regions quickly and prioritizing the *fullest-of-garbage* old regions first. It aims for a soft pause-time target (default `-XX:MaxGCPauseMillis=200`) while maintaining high overall CPU throughput—an outstanding default for the vast majority of microservices.
- **Generational ZGC (`-XX:+UseZGC -XX:+ZGenerational` in JDK 21+):** Performs almost all marking and compaction **concurrently** while application threads keep running, keeping stop-the-world pause times **below 1 millisecond** even on multi-gigabyte heaps (32 GB–100+ GB). The trade-off is slightly higher CPU and memory headroom overhead.

## A Realistic Production Scenario: The 900 ms Search Latency Spike

Consider a Java 21 pricing and search microservice running on a 16 GB heap with default G1GC. Average latency hovered at 18 milliseconds, yet every few minutes **p99 latency spiked straight to 700–900 milliseconds**—causing downstream API gateways to drop requests and trip circuit breakers.

Enabling unified GC logging (`-Xlog:gc*:file=/tmp/gc.log:time,uptime,level,tags`) revealed the exact culprit: sudden surges of medium-sized allocations triggered **humongous region allocations** and fallback full mixed GC pauses whenever heap occupancy climbed past 75%.

Before blindly pasting 15 obscure flags from a 2014 blog post, the team checked two clean fixes: raising container headroom slightly, confirming no static cache was leaking heap objects, and benchmarking **Generational ZGC** in staging. Pause times dropped from **700+ ms down to under 0.5 ms**, immediately flattening p99 response latency across peak traffic!

## Before and After: Legacy Flag Soup vs. Clean Modern JDK 21+ Configuration

Modern JVMs auto-tune dramatically better than Java 8 did. Start minimal, enable GC logs, and change only what measurements justify.

```bash
# Before: outdated copied Java 8 flags (some deprecated or counterproductive!)
java -XX:+UseConcMarkSweepGC -XX:NewRatio=2 -XX:SurvivorRatio=8 \
  -XX:InitiatingHeapOccupancyPercent=35 -Xms12g -Xmx12g -jar app.jar

# After (default balanced microservices): clean G1GC + unified GC logging
java -XX:MaxRAMPercentage=75.0 \
  -XX:+UseG1GC \
  -XX:MaxGCPauseMillis=100 \
  -Xlog:gc*:stdout:time,uptime,level,tags \
  -jar app.jar

# After (ultra-low-latency p99 / large heaps on JDK 21+): Generational ZGC
java -XX:MaxRAMPercentage=75.0 \
  -XX:+UseZGC -XX:+ZGenerational \
  -Xlog:gc*:stdout:time,uptime,level,tags \
  -jar app.jar
```

Notice **`-XX:MaxRAMPercentage=75.0`** instead of hardcoded `-Xmx12g`. In Docker and Kubernetes, percentage sizing automatically respects container cgroup memory limits—leaving ~25% headroom for native off-heap memory (metaspace, thread stacks, Direct ByteBuffers, and JIT code cache) so the Linux kernel OOM killer never terminates your pod unexpectedly!

## Common Pitfalls and Debugging Tips

**1. Setting `-Xmx` equal to the Docker container memory limit.** A JVM uses substantial *non-heap* memory alongside the heap. Giving a 2 GB container `-Xmx2g` guarantees an abrupt **exit code `137` OOM kill** under load. Keep heap ceiling around **60–75%** of container RAM.

**2. Confusing a genuine memory leak with a GC tuning problem.** No collector can free objects still referenced inside an unbounded `static Map` or growing in-memory cache! If GC logs show live heap occupancy creeping steadily upward after *every* full cycle until `OutOfMemoryError`, stop tuning GC flags and capture a heap dump (`jcmd <pid> GC.heap_dump`) to inspect retained paths in Eclipse MAT or VisualVM.

**3. Copying Java 8 CMS or ParallelGC flags onto Java 21.** Old flags either emit deprecation warnings, fail to boot (`UseConcMarkSweepGC` was removed in Java 14), or fight G1GC's built-in adaptive heuristics. Start with clean minimal flags and adjust strictly from GC logs and JFR profiles.

**4. Allocating giant byte arrays in tight loops (humongous objects in G1GC).** Any object larger than 50% of a G1 region is placed straight into old-generation humongous regions, accelerating fragmentation. Streaming responses and reusing small buffers (or increasing `-XX:G1HeapRegionSize`) avoids unnecessary pauses.

**5. Skipping `-XX:+ExitOnOutOfMemoryError` in containerized production.** When a JVM runs out of heap inside Kubernetes, limping along half-broken leaves health checks hanging unpredictably. Adding `-XX:+ExitOnOutOfMemoryError` (optionally with `-XX:+HeapDumpOnOutOfMemoryError`) lets the orchestrator restart the unhealthy pod cleanly while preserving forensic evidence.

## Comparison: G1GC vs. Generational ZGC vs. ParallelGC

| Dimension | ParallelGC | G1GC (Default) | Generational ZGC (JDK 21+) |
| --- | --- | --- | --- |
| Primary goal | Max batch throughput | Balanced latency & throughput | Sub-millisecond p99 pauses |
| Typical pause times | 100s ms – seconds | 10–150 ms | **< 1 ms** (even on 100+ GB heap) |
| CPU overhead | Lowest | Low–moderate | Slightly higher concurrent CPU |
| Best workload | Offline batch ETL jobs | General web APIs & microservices | Trading, search, low-latency APIs |

## Measuring Before You Tune

Always capture a 60-second **JDK Flight Recorder (JFR)** profile during realistic load testing (`jcmd <pid> JFR.start duration=60s filename=app.jfr`). Open it in JDK Mission Control to see *exact* allocation rates (MB/s), top allocating call sites, longest GC pauses, and safepoint times. Often removing one unnecessary temporary `String` or JSON tree allocation per request cuts GC pressure in half—beating any JVM flag tweak hands down.

Remember to compare **both** throughput and tail latency side by side whenever testing a new collector in staging. Keep hardware, container memory limits, warm-up duration, and request rate identical between runs so improvements in `p99` and `p99.9` reflect real collector behavior rather than JIT warm-up noise or cache variance.

## Explore JVM Memory Regions & GC Collectors Hands-On

To dive into interactive G1GC region layouts, ZGC colored-pointer concurrent marking, Young/Old generation promotion flows, and thread-dump diagnostics, visit the **[Java Interactive Studio](https://java.edxpro.in)** on edxpro.in.

## Frequently Asked Questions

**Should every Java microservice switch to ZGC?**
No. If your API comfortably meets its latency SLOs with default G1GC, staying on G1GC gives strong throughput and lower memory/CPU overhead—especially inside small 512 MB–1 GB containers. Switch to Generational ZGC when tail-latency spikes (p99/p99.9) actually hurt users or SLAs.

**What does `MaxRAMPercentage=75.0` mean on a 4 GB container?**
The JVM sizes its maximum heap to roughly `3 GB` (`75%` of `4 GB`), automatically reserving `1 GB` for metaspace, thread stacks, GC structures, direct buffers, and native libraries—significantly reducing Linux OOM-kill risk.

**Is Generational ZGC enabled by default in JDK 21?**
In JDK 21 you opt in explicitly with `-XX:+UseZGC -XX:+ZGenerational`. Starting in JDK 23+, generational mode became the default for ZGC (with non-generational mode deprecated/removed).
