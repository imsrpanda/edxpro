---
title: "PostgreSQL Transactions, Isolation Levels & Preventing Deadlocks in Production"
category: "PostgreSQL"
date: "2026-12-28"
readTime: "8 min read"
excerpt: "Stop race conditions, double-spent balances, and 40P01 deadlocks in PostgreSQL using SELECT ... FOR UPDATE, consistent lock ordering, and the right isolation level."
subdomainUrl: "https://psql.edxpro.in"
tags: ["postgresql", "transactions", "deadlocks", "database", "backend"]
---

## The Core Mental Model: `READ COMMITTED` Does Not Protect Read-Then-Write

PostgreSQL defaults every transaction to **`READ COMMITTED`** isolation. Most engineers assume *"putting my queries inside `BEGIN ... COMMIT` makes them atomic and race-free."* It does—for *visibility* of individual statements—**not** against concurrent transactions reading the same value and racing to write based on it!

Consider two concurrent requests executing inside separate `BEGIN ... COMMIT` blocks against a wallet row holding `balance = 100`. Both run `SELECT balance FROM wallets WHERE id = 1` and both read `100`. Both pass the application check `if (balance >= 80)`. Then both run `UPDATE wallets SET balance = balance - 80`—leaving the wallet at **`-60`**, a classic **lost update / write skew** race condition!

Understanding PostgreSQL's isolation and locking toolkit fixes this cleanly without slowing your entire database down:
- **`SELECT ... FOR UPDATE`** acquires an explicit row-level lock during the read so a second concurrent transaction waits until the first commits or rolls back.
- **Atomic conditional `UPDATE`** (`WHERE id = $1 AND balance >= $2`) skips separate round-trips and lets PostgreSQL serialize the row update in one single statement.
- **Consistent lock ordering** prevents **`40P01` deadlocks** when two transactions lock multiple rows (such as transferring money between Account A and Account B simultaneously in opposite directions).

## A Realistic Production Scenario: Opposite Transfers Triggering `40P01` Deadlocks

Consider a fintech ledger endpoint moving funds between two user wallets (`from_id` -> `to_id`). Initially, the transaction simply ran `SELECT ... FOR UPDATE` on `from_id`, then `SELECT ... FOR UPDATE` on `to_id`.

Under normal traffic it worked smoothly. During a busy promotion, User A sent funds to User B at the *exact* same millisecond User B sent funds to User A. Transaction 1 locked Wallet A and waited for Wallet B; Transaction 2 locked Wallet B and waited for Wallet A. Neither could ever finish, forcing PostgreSQL's deadlock detector to abort one transaction after `deadlock_timeout` (1 second default) with error **`40P01: deadlock detected`**.

Sorting the two wallet IDs in ascending order (`first = min(from, to)`, `second = max(from, to)`) *before* acquiring row locks broke the circular wait mathematically—completely eliminating transfer deadlocks under heavy load!

## Before and After: Deadlock-Prone Transfer vs. Ordered Locks & Atomic Debit

Notice how locking IDs in deterministic ascending order makes circular waits impossible even under massive concurrency.

```sql
-- Before: unsafe race condition OR unordered locks causing 40P01 deadlocks
BEGIN;
SELECT balance FROM wallets WHERE id = $1 FOR UPDATE; -- Lock order depends on caller!
SELECT balance FROM wallets WHERE id = $2 FOR UPDATE;
UPDATE wallets SET balance = balance - $3 WHERE id = $1;
UPDATE wallets SET balance = balance + $3 WHERE id = $2;
COMMIT;

-- After: lock both rows in deterministic ASC id order + atomic balance check
BEGIN;
SELECT id
FROM wallets
WHERE id IN ($1, $2)
ORDER BY id ASC
FOR UPDATE;

-- Enforce invariant directly in SQL (plus CHECK (balance >= 0) on the table!)
UPDATE wallets
SET balance = balance - $3
WHERE id = $1 AND balance >= $3
RETURNING balance;

UPDATE wallets
SET balance = balance + $3
WHERE id = $2;
COMMIT;
```

Even better: add a database-level **`CHECK (balance >= 0)`** constraint as your final safety net. Application code evolves over years; a PostgreSQL `CHECK` constraint guarantees your invariant holds even if a future script or migration forgets a `WHERE` clause.

## Common Pitfalls and Debugging Tips

**1. Holding transactions open while calling slow external HTTP APIs.** Never call Stripe, SendGrid, or an LLM inside an open `BEGIN ... COMMIT` block! While waiting 2 seconds for an external API response, row locks stay held, other workers stall, and `autovacuum` cannot clean up dead tuples. Commit local state first (using an **outbox table**), then perform external HTTP calls outside the transaction.

**2. Using `SERIALIZABLE` isolation without client retry logic.** Under `REPEATABLE READ` or `SERIALIZABLE`, PostgreSQL protects against write skew by aborting conflicting transactions with SQLSTATE **`40001` (`serialization_failure`)**. Those errors are *expected* behavior—your application must wrap the transaction inside a small bounded retry loop with jittered backoff.

**3. Skipping `lock_timeout` on schema migrations and busy tables.** A bare `ALTER TABLE` waiting behind a long-running query queues *every* subsequent `SELECT` behind it, causing an instant cascading outage across your API. Set `SET lock_timeout = '3s';` before running production migrations so they fail fast safely instead of freezing traffic.

**4. Checking balances in Python/JS instead of atomic SQL updates.** Whenever an update depends purely on one row's current value (decrementing inventory, incrementing a view counter, reserving a coupon), prefer a single atomic `UPDATE ... WHERE stock >= qty RETURNING stock` over a multi-step `SELECT` -> compute -> `UPDATE`.

**5. Inspecting deadlocks blindly instead of checking `pg_locks` and server logs.** PostgreSQL automatically logs the exact two conflicting queries, PIDs, and lock targets whenever a `40P01` deadlock occurs. For live stuck transactions, query `pg_stat_activity` joined with `pg_blocking_pids(pid)` to spot which idle session is blocking the pile-up immediately.

## Comparison: PostgreSQL Isolation Levels & Locking Strategies

| Strategy | Prevents Lost Updates? | Prevents Write Skew? | Retry Needed? | Best Production Use Case |
| --- | --- | --- | --- | --- |
| `READ COMMITTED` (bare) | No (read-then-write races) | No | No | Simple reads & single atomic updates |
| `READ COMMITTED` + `FOR UPDATE` | Yes | Partial (explicit rows) | Only on `40P01` | Inventory, wallets, ordered transfers |
| `REPEATABLE READ` | Yes (`40001` error) | No | Yes (`40001`) | Consistent multi-query snapshots & reports |
| `SERIALIZABLE` | Yes | Yes | Yes (`40001`) | Strict complex invariants across multiple tables |

## Designing Low-Contention Production Transactions

Keep transactions as short and predictable as possible: validate input payloads *before* `BEGIN`, lock rows in deterministic primary-key order when touching multiple rows, never mix slow external network I/O inside a transaction block, and always enforce a `statement_timeout` plus `idle_in_transaction_session_timeout` at the application role level. Those four habits keep p99 latency flat even when traffic spikes sharply during peak checkouts.

## Explore PostgreSQL MVCC, Locks & Internals Hands-On

To dive into interactive transaction isolation anomalies (dirty reads, non-repeatable reads, phantom reads, write skew), row-lock queues, MVCC snapshots, and `EXPLAIN (ANALYZE, BUFFERS)` query plans, visit the **[PostgreSQL Interactive Studio](https://psql.edxpro.in)** on edxpro.in.

## Frequently Asked Questions

**Should I switch my entire PostgreSQL database to `SERIALIZABLE` isolation?**
Usually no. `SERIALIZABLE` guarantees the strictest correctness but forces your application to handle `40001` serialization retries and can add contention overhead on hot tables. Most systems run cleanly on `READ COMMITTED` paired with explicit atomic `UPDATE`s, unique constraints, and `SELECT ... FOR UPDATE` strictly on contested workflows.

**What is the difference between `FOR UPDATE` and `FOR NO KEY UPDATE`?**
`FOR UPDATE` acquires a stronger row lock that also blocks foreign-key checks referencing that row. PostgreSQL's regular `UPDATE` (when not changing indexed key columns) automatically uses `FOR NO KEY UPDATE` to reduce unnecessary blocking on child table inserts.

**Can `SELECT ... FOR UPDATE SKIP LOCKED` replace a simple job queue?**
Yes—for lightweight PostgreSQL-backed task queues, `SKIP LOCKED` lets multiple workers concurrently claim distinct pending rows without blocking each other or duplicating jobs.
