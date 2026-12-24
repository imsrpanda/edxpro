---
title: "PostgreSQL MVCC, VACUUM & B-Tree Indexing Internals Explained"
category: "PostgreSQL"
date: "2026-12-24"
readTime: "7 min read"
excerpt: "Understand why PostgreSQL UPDATE creates dead tuples, how MVCC prevents read-write locks, when autovacuum falls behind, and how composite B-Tree indexes speed up slow queries."
subdomainUrl: "https://psql.edxpro.in"
tags: ["postgresql", "database", "indexing", "mvcc"]
---

## The Core Mental Model: Readers Never Block Writers

PostgreSQL's reliability under concurrent workloads comes from **MVCC (Multi-Version Concurrency Control)**. Unlike older database designs that lock an entire table row while someone updates it, PostgreSQL stores multiple *row versions (tuples)* simultaneously inside 8KB data pages. Each tuple carries hidden transaction metadata—primarily **`xmin`** (the transaction that created it) and **`xmax`** (the transaction that deleted or superseded it).

When your application runs an **`UPDATE`**, PostgreSQL does *not* overwrite the old bytes in place. Instead, it marks the old tuple as expired (`xmax`) and writes a brand-new tuple version alongside it. Active transactions with earlier snapshots continue reading the old version cleanly without waiting on locks, while new queries see the updated version.

The trade-off is **dead tuples**. Once no active transaction can see an expired tuple anymore, that space cannot be reused until **`VACUUM`** cleans it up and updates the free-space map. Similarly, indexes like **B-Tree** store pointers to specific tuple locations (`ctid`). Designing queries and maintenance around MVCC explains why hot update-heavy tables sometimes bloat mysteriously—and why `EXPLAIN (ANALYZE, BUFFERS)` reveals truths that guesswork never catches.

## A Realistic Production Scenario: The Slow Orders Table After Bulk Updates

Consider an order-processing database where a background worker updated `last_heartbeat_at` on two million active rows every ten minutes. For weeks, the database hummed along. Then suddenly, a simple dashboard query fetching recent pending orders slowed from **18 milliseconds to 1.8 seconds**, and disk usage nearly doubled even though row count stayed flat.

Engineers ran `SELECT COUNT(*) FROM orders` and saw the same number of rows, making the slowdown baffling. Running **`EXPLAIN (ANALYZE, BUFFERS)`** exposed two root causes immediately. First, there was a **Sequential Scan** reading hundreds of thousands of bloated 8KB pages filled with dead tuples because `autovacuum` could not keep up with the default scale factor on a multi-million-row table. Second, the existing index covered only `(status)` rather than the composite `(tenant_id, status, created_at DESC)` used by the dashboard query.

Adding the targeted composite index—and tuning per-table `autovacuum_vacuum_scale_factor` down from `0.2` (20%) to `0.02` (2%)—slashed query latency back down to **4 milliseconds** and stopped disk bloat cold.

## Before and After: Inspecting Plans & Crafting Composite Partial Indexes

Always verify index impact with `EXPLAIN (ANALYZE, BUFFERS)` rather than guessing from column names.

```sql
-- Before: Seq Scan over bloated table + single-column index forces heavy filter/sort
EXPLAIN (ANALYZE, BUFFERS)
SELECT id, total_cents, created_at
FROM orders
WHERE tenant_id = 'ten_42' AND status = 'pending'
ORDER BY created_at DESC
LIMIT 20;

-- After: composite partial index matching equality columns first, then ORDER BY
CREATE INDEX CONCURRENTLY idx_orders_tenant_pending_created
ON orders (tenant_id, created_at DESC)
WHERE status = 'pending';

-- Tighten autovacuum on a huge update-heavy table so dead tuples clear early
ALTER TABLE orders SET (
  autovacuum_vacuum_scale_factor = 0.02,
  autovacuum_vacuum_threshold = 1000
);
```

Notice two crucial details. First, we used **`CREATE INDEX CONCURRENTLY`** so building the index in production never takes a write-blocking lock on the live `orders` table. Second, the **`WHERE status = 'pending'`** partial index dramatically shrinks index size—only active pending orders live inside the B-Tree instead of millions of historical completed rows!

## Common Pitfalls and Debugging Tips

**1. Ordering composite B-Tree columns backwards.** A B-Tree index on `(created_at, tenant_id)` cannot efficiently jump straight to one tenant's records without scanning wide date ranges. Follow the **equality-first, range/sort-last** rule when ordering composite index columns.

**2. Long-running idle transactions blocking `VACUUM`.** Even a forgotten `psql` session left open inside `BEGIN;` (`idle in transaction`) holds an old snapshot that forbids `VACUUM` from reclaiming dead tuples created afterward. Configure `idle_in_transaction_session_timeout` to close abandoned transactions automatically.

**3. Running `VACUUM FULL` during peak traffic.** Regular `VACUUM` runs concurrently and marks dead space reusable for future writes. **`VACUUM FULL`** rewrites the entire table while holding an `ACCESS EXCLUSIVE` lock—halting all reads and writes until finished. Reserve `VACUUM FULL` for rare maintenance windows or use `pg_repack`.

**4. Over-indexing write-heavy tables.** Every extra index speeds up specific reads but forces PostgreSQL to insert an extra entry on every `INSERT` and non-HOT `UPDATE`. Drop unused indexes spotted via `pg_stat_user_indexes` (`idx_scan = 0`).

## Comparison: Unoptimized Table vs. MVCC-Aware Production Setup

| Area | Common Mistake | Production PostgreSQL Pattern | Measurable Impact |
| --- | --- | --- | --- |
| Index creation in prod | Bare `CREATE INDEX` (blocks writes) | `CREATE INDEX CONCURRENTLY` | Zero write downtime during rollout |
| Dashboard query index | Separate single-column indexes | Composite partial B-Tree index | Eliminates sort & cuts index size dramatically |
| Huge table vacuuming | Default 20% scale factor | Lower per-table `autovacuum_vacuum_scale_factor` | Stops dead-tuple table bloat early |
| Query diagnostics | Guessing from wall-clock timing | `EXPLAIN (ANALYZE, BUFFERS)` | Shows exact pages read & scan types |
| Forgotten transactions | Unlimited open idle sessions | `idle_in_transaction_session_timeout` | Keeps `VACUUM` unblocked safely |

## Bonus Optimization: HOT Updates and Fillfactor Tuning

Whenever an `UPDATE` modifies a column that is **not** part of any index—and the same 8KB heap page still has free space—PostgreSQL can perform a **HOT (Heap-Only Tuple)** update. With a HOT update, PostgreSQL still writes a new tuple version to preserve MVCC visibility rules, but it skips modifying every index on the table because the existing index pointer can follow a lightweight intra-page chain straight to the newest row version.

On heavily updated tables such as job queues, session stores, or device heartbeats, leaving a small buffer of free space per page by setting `ALTER TABLE jobs SET (fillfactor = 80);` dramatically increases the HOT update ratio. Fewer index writes mean lower WAL volume, smaller B-Tree bloat, faster autovacuum passes, and noticeably steadier p99 write latency under peak load. You can monitor your HOT ratio directly through `pg_stat_user_tables` by comparing `n_tup_hot_upd` against `n_tup_upd`.

## Explore PostgreSQL Storage & Planner Internals Hands-On

To dive into interactive 8KB page layouts, MVCC visibility rules, WAL crash recovery, B-Tree vs. GIN/GiST indexes, and query-plan debugging, visit the **[PostgreSQL Interactive Studio](https://psql.edxpro.in)** on edxpro.in.

## Frequently Asked Questions

**Does `DELETE` or `UPDATE` immediately shrink my PostgreSQL disk file size?**
No. Standard `VACUUM` marks expired tuple space as *reusable* for future inserts/updates inside the table rather than returning bytes immediately to the OS filesystem. Disk size stops growing once reuse stabilizes.

**Why did PostgreSQL choose a Seq Scan even though I created an index?**
For small tables or queries returning a large fraction of rows (often >15–20%), sequentially reading contiguous disk pages is genuinely faster than jumping randomly between B-Tree pages and heap pages. Run `ANALYZE` if table statistics are stale.

**What does `BUFFERS` add to `EXPLAIN ANALYZE`?**
It reports how many 8KB pages were served from shared memory cache (`shared hit`) versus read from disk (`shared read`)—giving you a stable, hardware-independent signal of query cost.
