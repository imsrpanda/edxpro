---
title: "API Load Testing With k6: VUs, Thresholds & Diagnosing p95/p99 Latency"
category: "API Testing"
date: "2026-12-29"
readTime: "8 min read"
excerpt: "Run realistic API load, spike, and soak tests with k6 using stages, SLA thresholds, p95/p99 percentiles, and clean CI performance gates."
subdomainUrl: "https://apitest.edxpro.in"
tags: ["api-testing", "k6", "performance", "load-testing", "qa"]
---

## The Core Mental Model: Averages Hide Your Worst User Experience

Saying *"our API averages 85 milliseconds"* sounds comforting—until you discover that 5% of your paying customers (**`p95`**) wait **1.8 seconds**, and 1% (**`p99`**) hit **5-second timeouts** during checkout! Averages get flattened by thousands of fast cached requests and health checks, hiding database pool exhaustion, garbage-collection pauses, and lock contention completely.

**k6** makes load testing feel like writing normal code instead of wrestling giant XML GUIs. You write small JavaScript test scripts defining **Virtual Users (VUs)**, ramp-up **stages**, functional **`check()`** assertions, and hard pass/fail **`thresholds`** (for example, `p(95)<250` and `http_req_failed<0.01`). If your service violates those SLOs during staging or a nightly CI run, k6 exits with a non-zero status code—catching performance regressions *before* real traffic does.

## A Realistic Production Scenario: The Connection Pool That Collapsed at 200 VUs

Consider a Node.js + PostgreSQL booking API that passed every functional unit and integration test effortlessly. On launch day, marketing sent an email campaign pushing concurrent traffic from 20 active users to 250 active users within ninety seconds.

Response times exploded from 60 ms to 8 seconds, and `502 Bad Gateway` errors flooded logs even though CPU stayed below 35%. Reproducing the burst locally with a 40-line **k6 spike script** pinpointed the root cause immediately: the API opened only 10 database connections, and one unindexed `SELECT` held a connection for 400 ms—queuing every subsequent virtual user until requests timed out!

Adding the missing composite index, tuning pool size safely behind PgBouncer, and gating nightly builds with a k6 threshold (`http_req_duration: ['p(95)<250', 'p(99)<600']`) kept p99 latency flat even when traffic surged past 400 concurrent VUs.

## Before and After: Bare `ab` Ping vs. Realistic k6 Staged Load Test With Thresholds

Notice how ramping gradually, adding realistic `sleep()` think time, asserting status codes, and enforcing SLO thresholds mirror real production traffic.

```js
// k6 script: ramp -> steady peak -> cool down with strict p95/p99 SLO gates
import http from 'k6/http';
import { check, sleep } from 'k6';

export const options = {
  stages: [
    { duration: '30s', target: 50 },   // Ramp up smoothly
    { duration: '2m', target: 100 },   // Hold steady peak load
    { duration: '30s', target: 0 },    // Ramp down cleanly
  ],
  thresholds: {
    http_req_failed: ['rate<0.01'],           // Less than 1% errors
    http_req_duration: ['p(95)<250', 'p(99)<600'], // Strict tail-latency SLOs
  },
};

export default function () {
  const res = http.get(`${__ENV.BASE_URL}/api/v1/products?limit=20`);

  check(res, {
    'status is 200': (r) => r.status === 200,
    'has JSON body': (r) => r.headers['Content-Type']?.includes('application/json'),
  });

  sleep(1); // Realistic user think time between requests!
}
```

Run it locally or in CI with `k6 run -e BASE_URL=https://staging.example.com loadtest.js`. Remember: `check()` logs pass/fail ratios without aborting the run, while **`thresholds`** actually flip k6's exit code to non-zero when an SLO breaks!

## Common Pitfalls and Debugging Tips

**1. Running load tests with zero `sleep()` think time.** Real users pause to read screens between clicks. Hammering one endpoint in a tight zero-delay loop generates unrealistic burst throughput that matches a DDoS attack more than authentic user concurrency—use `sleep(1)` or switch to k6's `constant-arrival-rate` executor when you want exact requests-per-second (RPS).

**2. Load testing the exact same cached URL over and over.** Requesting `/products/1` ten thousand times measures CDN or Redis cache speed—*not* real database load! Parameterize IDs from a `SharedArray` loaded from CSV/JSON so virtual users query diverse records cleanly without skewing results.

**3. Running k6 against your production site without coordination.** Always target an isolated staging or dedicated performance environment scaled to match production proportionally. Running aggressive spike tests straight against live production can trigger WAF blocks, inflate cloud bills, or degrade real customers.

**4. Ignoring `http_req_blocked` and `http_req_waiting` (TTFB) metrics.** When `p95` spikes, inspect k6's timing breakdown: high **`http_req_waiting`** points straight at backend CPU/database slowness, while high **`http_req_blocked`** or **`http_req_connecting`** points to DNS limits, TLS handshakes, or exhausted client sockets on the load generator itself!

**5. Stopping at one load-test shape.** Different tests expose different failure modes: **load tests** validate expected peak traffic, **spike tests** verify sudden bursts recover cleanly, **soak tests** (low VUs for 2–4 hours) uncover slow memory leaks and connection-pool drift, and **breakpoint tests** locate your true breaking ceiling.

## Comparison: Performance Test Types & What They Reveal

| Test Type | Traffic Shape | Duration | Primary Bug It Catches |
| --- | --- | --- | --- |
| Smoke test | 1–5 VUs | 1 min | Broken scripts & basic endpoint errors |
| Load test | Ramp to expected peak | 10–30 min | Slow DB queries & pool bottlenecks |
| Spike test | Sudden vertical jump | 2–5 min | Cold-start crashes & slow autoscaling |
| Soak / endurance | Steady moderate VUs | 2–8 hrs | Memory leaks, FD leaks & disk bloat |
| Breakpoint test | Step up until failure | Varies | Exact max capacity before 503/OOM |

## Wiring k6 Into CI/CD Pipelines Cleanly

Avoid running 30-minute heavy load tests on every tiny documentation pull request. Instead, run a fast **30-second smoke test** (2–5 VUs verifying thresholds and endpoint contracts) on PRs, and schedule full **load/spike suites** nightly against staging via GitHub Actions cron workflows. Export JSON summaries with `--summary-export=summary.json` so your team can track `p95` and `p99` latency trends across releases rather than catching regressions only after users complain.

When a nightly run trips a threshold, resist staring only at k6's client summary. Overlay the exact test timestamp onto your backend's OpenTelemetry traces, database CPU, active connection pool count, and container memory graphs—correlating client-side `p99` spikes with server-side slow SQL queries or GC pauses turns a vague slowdown into an actionable one-line fix.

## Master API Testing, Security & Performance Hands-On

To explore interactive HTTP contract validation, BOLA/IDOR authorization labs, k6 VU/threshold simulators, WireMock virtualization, and Pact consumer-driven contracts, visit the **[API Testing Studio](https://apitest.edxpro.in)** on edxpro.in.

## Frequently Asked Questions

**How many Virtual Users (VUs) equal 100 requests per second?**
It depends on response time and `sleep()`. Roughly by Little's Law, `RPS ≈ VUs / (avg_response_sec + sleep_sec)`. If your endpoint responds in `0.2s` and each VU sleeps `0.8s`, 100 VUs generate ~100 RPS; for exact target RPS independent of latency, use k6's `constant-arrival-rate` executor.

**Should `k6` fail the build if a single `check()` fails?**
Not automatically—`check()` alone does *not* fail the k6 exit code. Always pair checks with a threshold like `checks: ['rate>0.99']` or `http_req_failed: ['rate<0.01']` when using k6 as a CI gate.

**Can k6 handle authenticated APIs with JWTs?**
Yes. Fetch your auth token once inside k6's `setup()` lifecycle function (returned data is passed read-only to every VU), or assign per-VU test accounts from a `SharedArray` so parallel load stays isolated.
