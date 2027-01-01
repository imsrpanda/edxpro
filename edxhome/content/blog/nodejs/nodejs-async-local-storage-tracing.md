---
title: "Node.js AsyncLocalStorage: Request Context & Correlation IDs Without Prop Drilling"
category: "Node.js"
date: "2027-01-02"
readTime: "7 min read"
excerpt: "Propagate request IDs, tenant IDs, and structured trace logs automatically across async Node.js services using built-in AsyncLocalStorage—zero req parameter drilling."
subdomainUrl: "https://node.edxpro.in"
tags: ["nodejs", "asynclocalstorage", "observability", "logging", "backend"]
---

## The Core Mental Model: Thread-Local Storage Built for Single-Threaded Async JS

In Java, Python, or Go backends, attaching a `requestId` or `tenantId` to every log line emitted deep inside a service or repository is straightforward. In **Node.js**, thousands of concurrent HTTP requests interleave on **one single event-loop thread**—so storing `let currentRequestId;` at module scope immediately mixes Customer A's logs with Customer B's logs!

To avoid that bug, teams traditionally passed `(req, ctx, traceId)` down through *every single function signature* across controllers, services, helpers, and repositories (**prop drilling**).

Node.js's built-in **`AsyncLocalStorage`** (from `node:async_hooks`) solves this cleanly at the runtime level. It tracks an isolated context store across every `await`, `Promise.then()`, `setTimeout()`, and database callback spawned inside **`als.run(store, fn)`**—so any logger or helper deep in the call stack calls `als.getStore()` and reads the *exact* right request's `requestId` and `tenantId` automatically, with zero cross-request leakage!

## A Realistic Production Scenario: Interleaved Logs During a Billing Incident

Consider an Express/Fastify payment service handling 300 concurrent requests per second. When a webhook returned `500 Internal Server Error`, searching production logs showed dozens of unrelated `"Card declined"` and `"DB query took 420ms"` messages interleaved together—with no shared `requestId` connecting which log belonged to which HTTP call!

Adding a lightweight 15-line `AsyncLocalStorage` middleware at the HTTP entry point—and injecting `requestId` + `tenantId` automatically inside the Pino/Winston logger mixin—attached full correlation IDs to **every single log line across every service and DB query** without modifying 80 existing function signatures!

## Before and After: Prop-Drilling `reqId` Everywhere vs. `AsyncLocalStorage`

Notice how clean service functions become once context flows implicitly along the asynchronous execution chain.

```js
// Before: painful prop drilling through every single helper & repository!
async function createOrder(data, reqId, tenantId) {
  logger.info({ reqId, tenantId }, 'Creating order');
  await reserveInventory(data.items, reqId, tenantId);
  await chargeCard(data.total, reqId, tenantId);
}

// After: built-in AsyncLocalStorage attaches context automatically
import { AsyncLocalStorage } from 'node:async_hooks';
import { randomUUID } from 'node:crypto';

export const requestContext = new AsyncLocalStorage();

// Express middleware — wraps the entire request lifecycle cleanly
export function contextMiddleware(req, res, next) {
  const store = {
    requestId: req.headers['x-request-id'] || randomUUID(),
    tenantId: req.headers['x-tenant-id'] || 'anonymous',
  };
  res.setHeader('x-request-id', store.requestId);
  requestContext.run(store, () => next());
}

// Any deeply nested logger or helper reads the exact request's store!
export function logInfo(message, extra = {}) {
  const ctx = requestContext.getStore();
  console.log(JSON.stringify({ level: 'info', message, ...ctx, ...extra }));
}
```

Even when `createOrder` awaits three parallel Postgres queries and two external `fetch()` calls concurrently across 200 simultaneous users, `requestContext.getStore()` inside every callback reliably returns its **own** request's `requestId`!

## Common Pitfalls and Debugging Tips

**1. Using `enterWith()` instead of `run()` carelessly.** `als.enterWith(store)` mutates the *current* synchronous execution context without scoping it strictly to a callback, which can unexpectedly leak context across reused connection/event pools. Prefer **`als.run(store, () => next())`** for clean, bounded lifetimes.

**2. Calling `getStore()` outside an active `run()` scope and crashing.** Background cron jobs, startup scripts, and unit tests don't pass through HTTP middleware—so `requestContext.getStore()` returns `undefined`. Always guard accesses defensively (`ctx?.requestId`) rather than assuming a store always exists.

**3. Losing context across custom callback queues or old pooling libraries.** Most native Node.js APIs (`Promise`, timers, `fs`, `http`, `pg`, `fetch`) propagate `AsyncLocalStorage` seamlessly. However, custom in-memory batching queues that detach callbacks from the originating caller break automatic propagation unless you capture the snapshot explicitly with **`AsyncLocalStorage.bind()`** or `AsyncResource`.

**4. Storing huge mutable objects (like full `req` / `res` bodies) inside the store.** Keep the `AsyncLocalStorage` store tiny and immutable—just IDs (`requestId`, `traceId`, `tenantId`, `userId`). Storing large payloads pins them in memory across every async timer and child promise spawned during that request!

**5. Confusing `AsyncLocalStorage` with authentication/security boundaries.** Always treat `requestContext` as an observability and convenience layer—explicitly pass validated authorization arguments into sensitive database mutations or verify tenant scoping inside repository helpers where security audits can see it clearly.

## Comparison: Module Global vs. Prop Drilling vs. `AsyncLocalStorage`

| Approach | Safe Under Concurrency? | Function Signature Noise | Best Fit |
| --- | --- | --- | --- |
| Module-level `let reqId` | **No (data leak!)** | Low | Never in async servers |
| Manual prop drilling | Yes | High (every layer!) | Critical explicit auth params |
| `AsyncLocalStorage` | **Yes (isolated)** | Zero | Logging, tracing, `requestId`, metrics |

## Pairing `AsyncLocalStorage` With Structured JSON Logging & OpenTelemetry

OpenTelemetry's Node.js SDK actually uses `AsyncLocalStorage` under the hood to track the currently active trace span across async hops! Combining your app's `requestContext` with Pino's `mixin()` option automatically enriches every log line with `traceId`, `spanId`, `requestId`, and `tenantId`—letting you click one single log line in Grafana/Datadog and jump straight to the exact flamegraph of that slow request.

Keep one important boundary in mind when scaling out: `AsyncLocalStorage` does **not** automatically cross OS process boundaries, background message queues (BullMQ/SQS/Kafka), or `worker_threads`. Whenever you enqueue an async job or spawn a worker message, serialize `{ requestId, traceId, tenantId }` explicitly inside the job metadata payload, then start a fresh `requestContext.run(payloadMeta, ...)` inside the worker consumer. That keeps end-to-end correlation unbroken from the user's initial HTTP click all the way through background email and invoice jobs.

Finally, write a tiny integration test verifying that two concurrent requests (`Promise.all([fetch('/a'), fetch('/b')])`) with different `x-request-id` headers never swap IDs across `await` boundaries. That single regression test takes ten lines and protects your observability pipeline forever whenever teams refactor middleware or upgrade HTTP frameworks.

## Master Node.js Async Context & Runtime Internals Hands-On

To explore interactive `AsyncLocalStorage` propagation trees, event-loop phase visualizers, streams backpressure, and worker threads, visit the **[Node.js Interactive Studio](https://node.edxpro.in)** on edxpro.in.

## Frequently Asked Questions

**Does `AsyncLocalStorage` add noticeable performance overhead?**
In modern Node.js 20–22+, `AsyncLocalStorage` overhead is very small for typical web APIs (well under ~1–2% in real I/O-bound services) and far outweighed by clean structured observability during production incidents.

**Does `AsyncLocalStorage` work inside Fastify, Express, and Next.js Route Handlers?**
Yes—it is built directly into Node.js core (`node:async_hooks`). Wrap Express/Fastify requests with a small middleware calling `requestContext.run(store, () => next())`.

**Can I pass an `AbortSignal` or database transaction client via `AsyncLocalStorage`?**
Yes—many ORMs and unit-of-work helpers pass active transaction handles cleanly via `AsyncLocalStorage` so nested repository methods automatically join the enclosing transaction without threading a `tx` argument everywhere.
