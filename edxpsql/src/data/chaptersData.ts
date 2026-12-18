import { Chapter, Topic } from '../types';

export const chapters: Chapter[] = [
  // ==================== CHAPTER 1: STORAGE INTERNALS, PAGES & MVCC ====================
  {
    id: 'ch-storage-mvcc',
    number: 1,
    title: 'SQL Modeling, Storage Internals & MVCC Mechanics',
    subtitle: 'Relational constraints, 8KB pages & TOAST, MVCC snapshots, VACUUM & WAL ACID isolation',
    description: 'Start from rock-solid relational modeling & JOINs, then open the hood on PostgreSQL 8KB heap pages, TOAST compression, MVCC tuple headers (xmin/xmax), Autovacuum, and Write-Ahead Logging.',
    level: 'Beginner',
    iconName: 'Database',
    color: 'from-blue-500 to-indigo-600',
    gradient: 'from-blue-500/20 via-indigo-500/10 to-transparent',
    topics: [
      {
        id: 'sql-modeling-joins-constraints',
        title: 'Relational Modeling, Constraints & JOIN Fundamentals',
        subtitle: 'IDENTITY keys, FOREIGN KEYs, CHECK constraints, INNER vs LEFT JOIN & NULL traps',
        chapterId: 'ch-storage-mvcc',
        level: 'Beginner',
        estimatedMinutes: 8,
        playgroundType: 'mvcc',
        summary: 'Build bulletproof schemas with GENERATED ALWAYS AS IDENTITY, FOREIGN KEYs, CHECK constraints, and TIMESTAMPTZ, and master INNER, LEFT, and anti-joins without NULL pitfalls.',
        realWorldScenarioTitle: 'Preventing Orphan Invoices & Negative Prices at the Schema Gate',
        realWorldScenarioDescription: 'Multiple backend services and scripts wrote inconsistent status strings and orphan orders. Enforcing CHECK and FOREIGN KEY constraints at the PostgreSQL layer stopped bad data permanently.',
        mentalModelAnalogy: 'SQL constraints are bouncers checking IDs at the vault door — app validation is polite advice, while database constraints are unbreakable physics.',
        underTheHoodNotes: [
          'Always use `TIMESTAMPTZ` (timestamp with time zone) instead of bare `TIMESTAMP` — Postgres stores UTC internally and avoids DST bugs.',
          'Always index FOREIGN KEY columns manually! PostgreSQL does NOT automatically create an index on child FK columns (hurting parent DELETEs and joins).',
          'Never use `NOT IN (subquery)` if the subquery can emit even one `NULL` — `x NOT IN (1, NULL)` evaluates to `UNKNOWN` and returns 0 rows! Use `NOT EXISTS`.'
        ],
        keyTakeaways: [
          'Use `BIGINT GENERATED ALWAYS AS IDENTITY` and `TIMESTAMPTZ` by default.',
          'Enforce `NOT NULL`, `UNIQUE`, `CHECK`, and `FOREIGN KEY` constraints in SQL.',
          'Always create an index on child Foreign Key columns and prefer `NOT EXISTS` over `NOT IN`.'
        ],
        codeSample: {
          title: 'Production Relational Schema + Safe Anti-Join',
          description: 'Strict constraints, UTC timestamps & NULL-safe NOT EXISTS',
          language: 'sql',
          code: `CREATE TABLE customers (
  id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  email TEXT NOT NULL UNIQUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE orders (
  id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  customer_id BIGINT NOT NULL REFERENCES customers(id) ON DELETE RESTRICT,
  total_cents INT NOT NULL CHECK (total_cents >= 0),
  status TEXT NOT NULL CHECK (status IN ('pending', 'paid', 'shipped'))
);
CREATE INDEX idx_orders_customer_id ON orders (customer_id);

-- Find customers with zero orders (NULL-safe!):
SELECT c.id, c.email FROM customers c
WHERE NOT EXISTS (SELECT 1 FROM orders o WHERE o.customer_id = c.id);`
        },
        quiz: [
          {
            id: 'q-pg-1-1',
            question: 'Does PostgreSQL automatically create an index on a child table’s `FOREIGN KEY` column (`orders.customer_id`)?',
            options: [
              'Yes, always',
              'No — Postgres indexes the parent PRIMARY KEY/UNIQUE column, so you should explicitly index the child FK column',
              'Only when ON DELETE CASCADE is used',
              'Only for UUID columns'
            ],
            correctIndex: 1,
            explanation: 'Postgres requires an index on the referenced parent column, NOT the child FK column. Adding an index on `orders(customer_id)` prevents slow joins and parent-delete table scans.'
          },
          {
            id: 'q-pg-1-2',
            question: 'Why is `WHERE id NOT IN (SELECT user_id FROM banned)` dangerous compared to `NOT EXISTS`?',
            options: [
              'NOT IN does not work with integers',
              'If the subquery returns even a single NULL, `NOT IN` evaluates to UNKNOWN for every row and returns zero rows',
              'NOT IN locks the entire table',
              'NOT EXISTS skips indexes'
            ],
            correctIndex: 1,
            explanation: 'In SQL three-valued logic, `5 NOT IN (1, NULL)` becomes `5 != 1 AND 5 != NULL` = `UNKNOWN`, returning an empty set.'
          }
        ],
        badgeReward: 'Schema Enforcer'
      },
      {
        id: 'pages-tuples-toast',
        title: 'PostgreSQL 8KB Heap Pages, Tuples & TOAST',
        subtitle: 'Inside the 8,192-byte page layout, ctid pointers, column alignment & LZ4 TOAST',
        chapterId: 'ch-storage-mvcc',
        level: 'Beginner',
        estimatedMinutes: 8,
        playgroundType: 'mvcc',
        summary: 'Understand how PostgreSQL organizes heap files into 8KB pages, stores 23-byte tuple headers with `(page, slot)` ctids, and offloads values >2KB into compressed TOAST side tables.',
        realWorldScenarioTitle: 'Slashing I/O by Stopping `SELECT *` on TOAST-Heavy Tables',
        realWorldScenarioDescription: 'A feed endpoint ran `SELECT *` on a table storing 200KB HTML/JSON payloads per row. Projecting only `(id, title, created_at)` skipped TOAST lookups completely and cut latency by 85%.',
        mentalModelAnalogy: 'Each 8KB page is a manila folder storing line pointers at the top and row tuples growing up from the bottom. Giant >2KB values get rolled into a separate TOAST poster tube.',
        underTheHoodNotes: [
          'Every table row has a physical location `ctid` like `(0, 12)` meaning Page 0, Line Pointer 12.',
          'TOAST triggers automatically once a row exceeds ~2KB (`TOAST_TUPLE_THRESHOLD`), compressing with `pglz` or fast `lz4` (PG 14+) and moving out-of-line if still oversized.',
          'Ordering fixed-width 8-byte columns (`BIGINT`, `TIMESTAMPTZ`) before 4-byte (`INT`) and 1-byte (`BOOLEAN`) columns reduces CPU struct alignment padding inside tuples!'
        ],
        keyTakeaways: [
          'Avoid `SELECT *` on tables with large TEXT/JSONB columns so hot queries skip TOAST I/O.',
          'Use `SET COMPRESSION lz4` on large JSONB/TEXT columns in Postgres 14+ for faster compression.',
          'Pack wide/8-byte columns before 4-byte/1-byte columns to minimize tuple alignment padding.'
        ],
        codeSample: {
          title: 'Inspecting Page Physical Location (ctid) & Enabling LZ4 TOAST',
          description: 'See exact 8KB page slot numbers and switch TOAST to fast LZ4',
          language: 'sql',
          code: `-- Inspect physical (page, slot) coordinates of rows:
SELECT ctid, id, title FROM articles LIMIT 5;

-- Enable fast LZ4 compression for large JSONB/TEXT columns (PG 14+):
ALTER TABLE articles ALTER COLUMN body_html SET COMPRESSION lz4;

-- Check main heap vs TOAST size:
SELECT
  pg_size_pretty(pg_relation_size('articles')) AS heap_size,
  pg_size_pretty(pg_total_relation_size('articles') - pg_relation_size('articles')) AS indexes_and_toast;`
        },
        quiz: [
          {
            id: 'q-pg-1-3',
            question: 'What is the default size of a PostgreSQL heap and index data page?',
            options: ['512 bytes', '4 KB', '8 KB (8,192 bytes)', '64 KB'],
            correctIndex: 2,
            explanation: 'PostgreSQL uses 8KB (8,192-byte) pages by default across heap tables, indexes, and shared_buffers.'
          },
          {
            id: 'q-pg-1-4',
            question: 'Why does avoiding `SELECT *` on a table with a large `body_text` column significantly speed up list endpoints?',
            options: [
              'SELECT * disables B-Tree indexes',
              'Skipping large columns avoids fetching and decompressing out-of-line TOAST chunks when they aren’t needed',
              'SELECT * acquires an exclusive table lock',
              'Postgres converts SELECT * to JSON'
            ],
            correctIndex: 1,
            explanation: 'If large TOASTed columns aren’t referenced in the SELECT list or WHERE clause, Postgres skips reading the TOAST side-table entirely.'
          }
        ],
        badgeReward: 'Page Archaeologist'
      },
      {
        id: 'mvcc-snapshots-isolation',
        title: 'MVCC Snapshots: Why Readers Never Block Writers',
        subtitle: 'xmin, xmax, non-overwriting UPDATEs, dead tuples & Heap-Only Tuple (HOT) updates',
        chapterId: 'ch-storage-mvcc',
        level: 'Intermediate',
        estimatedMinutes: 9,
        playgroundType: 'mvcc',
        summary: 'Trace PostgreSQL Multi-Version Concurrency Control (`xmin`/`xmax`): learn why UPDATEs create new row versions instead of overwriting in place, and how `fillfactor` unlocks HOT updates.',
        realWorldScenarioTitle: 'Eliminating Index Churn on High-Frequency Counter Tables',
        realWorldScenarioDescription: 'A table updated `last_seen_at` millions of times an hour, bloating 6 indexes. Setting `fillfactor = 80` (and keeping `last_seen_at` unindexed) triggered 95% HOT updates with zero index writes.',
        mentalModelAnalogy: 'MVCC is an append-only ledger: rather than erasing old ink, Postgres stamps the old version with an expiry transaction `xmax` and writes a fresh version with `xmin`.',
        underTheHoodNotes: [
          'Every tuple stores `xmin` (creating transaction ID) and `xmax` (deleting/updating transaction ID, or 0 if live).',
          'A transaction snapshot records active/committed XIDs at snapshot start, giving consistent point-in-time reads without read locks.',
          'HOT (Heap-Only Tuple) updates occur when: (1) NO indexed column changed, AND (2) free space exists on the SAME 8KB page — skipping all index updates!'
        ],
        keyTakeaways: [
          'In Postgres, UPDATE = mark old row `xmax` + insert new row `xmin`; DELETE = mark `xmax`.',
          'Readers never block writers and writers never block readers.',
          'Set `fillfactor = 75–85` on update-heavy tables to enable fast Heap-Only Tuple (HOT) updates.'
        ],
        codeSample: {
          title: 'Inspecting MVCC Tuple Versions & Enabling HOT Updates',
          description: 'View hidden xmin/xmax system columns and configure fillfactor',
          language: 'sql',
          code: `-- View MVCC visibility metadata on any row:
SELECT xmin, xmax, ctid, balance FROM wallets WHERE id = 1;

-- Reserve 20% free space per 8KB page for fast HOT updates (skips index writes!):
ALTER TABLE wallets SET (fillfactor = 80);

-- Check HOT update ratio in pg_stat_user_tables:
SELECT relname, n_tup_upd, n_tup_hot_upd
FROM pg_stat_user_tables WHERE relname = 'wallets';`
        },
        quiz: [
          {
            id: 'q-pg-1-5',
            question: 'What happens physically inside an 8KB heap page when you run `UPDATE users SET name = "Ada" WHERE id = 1`?',
            options: [
              'The old name bytes are overwritten in-place',
              'Postgres stamps `xmax` on the old tuple version and inserts a brand-new tuple version with `xmin = current_xid`',
              'The row is moved to WAL only and never written to heap',
              'All readers freeze until COMMIT'
            ],
            correctIndex: 1,
            explanation: 'PostgreSQL MVCC never overwrites committed tuples in-place; it marks the old version expired (`xmax`) and appends a new version (`xmin`).'
          },
          {
            id: 'q-pg-1-6',
            question: 'Which two conditions must be met for PostgreSQL to perform a fast Heap-Only Tuple (HOT) update?',
            options: [
              'The table has zero columns and fillfactor = 100',
              'No indexed column was modified AND enough free space exists on the same 8KB page for the new tuple',
              'The query uses SERIALIZABLE isolation',
              'Autovacuum is disabled'
            ],
            correctIndex: 1,
            explanation: 'HOT updates chain the new tuple on the same page without modifying any index entries, slashing write amplification.'
          }
        ],
        badgeReward: 'MVCC Time-Traveler'
      },
      {
        id: 'vacuum-autovacuum-wraparound',
        title: 'VACUUM, Autovacuum & Transaction ID Wraparound',
        subtitle: 'Reclaiming dead tuples, updating the Visibility Map, freezing XIDs & avoiding VACUUM FULL locks',
        chapterId: 'ch-storage-mvcc',
        level: 'Intermediate',
        estimatedMinutes: 9,
        playgroundType: 'mvcc',
        summary: 'Master how `VACUUM` reclaims dead tuple space without blocking reads/writes, updates the Visibility Map for Index-Only Scans, and freezes old XIDs to stop wraparound shutdowns.',
        realWorldScenarioTitle: 'Rescuing a Bloated 40GB Table Without Taking Downtime',
        realWorldScenarioDescription: 'Lazy default autovacuum thresholds (`20%`) meant a 200M-row table waited for 40M dead rows before vacuuming. Lowering per-table scale factors and setting `idle_in_transaction_session_timeout` kept bloat under 3%.',
        mentalModelAnalogy: 'Autovacuum is the silent night-shift janitor sweeping dead ghost rows out of 8KB pages and stamping clean pages "all-visible" in the Visibility Map.',
        underTheHoodNotes: [
          '`VACUUM` marks dead tuple slots reusable inside pages (does NOT shrink OS file size) and runs completely online; `VACUUM FULL` rewrites the whole table under an `ACCESS EXCLUSIVE` lock!',
          'Long-running transactions (especially `idle in transaction` connections) pin the global `xmin` horizon, preventing VACUUM from cleaning ANY dead tuples created after that transaction began!',
          '32-bit XIDs wrap around at ~2 billion transactions; `autovacuum_freeze_max_age` triggers aggressive anti-wraparound vacuuming before data visibility breaks.'
        ],
        keyTakeaways: [
          'Never disable autovacuum; lower `autovacuum_vacuum_scale_factor` (e.g. `0.02`) on huge tables.',
          'Set `idle_in_transaction_session_timeout = "60s"` so forgotten transactions don’t stall vacuuming.',
          'Never run `VACUUM FULL` on active prod tables — use `pg_repack` or `pg_squeeze` to reclaim OS disk space online.'
        ],
        codeSample: {
          title: 'Monitoring Dead Tuples & Hardening Autovacuum',
          description: 'Tune large-table vacuum frequency and block zombie transactions',
          language: 'sql',
          code: `-- Inspect dead tuples & last autovacuum timestamps:
SELECT relname, n_live_tup, n_dead_tup, last_autovacuum
FROM pg_stat_user_tables ORDER BY n_dead_tup DESC LIMIT 10;

-- Tune a high-churn 100M-row table (vacuum at 1% dead instead of 20%):
ALTER TABLE events SET (
  autovacuum_vacuum_scale_factor = 0.01,
  autovacuum_analyze_scale_factor = 0.005
);

-- Prevent zombie "idle in transaction" sessions from blocking VACUUM:
ALTER DATABASE app_prod SET idle_in_transaction_session_timeout = '60s';`
        },
        quiz: [
          {
            id: 'q-pg-1-7',
            question: 'What is the dangerous difference between `VACUUM` and `VACUUM FULL` in production?',
            options: [
              'VACUUM deletes live rows; VACUUM FULL keeps them',
              'Regular VACUUM runs online without blocking queries; VACUUM FULL acquires an ACCESS EXCLUSIVE lock that blocks ALL reads and writes while rewriting the table',
              'VACUUM FULL only cleans indexes',
              'They are identical aliases'
            ],
            correctIndex: 1,
            explanation: '`VACUUM FULL` locks the entire table completely; use online tools like `pg_repack` instead when you truly need to return disk space to the OS.'
          },
          {
            id: 'q-pg-1-8',
            question: 'How can a single forgotten `BEGIN; SELECT ...` session left `idle in transaction` for 10 hours hurt the entire database?',
            options: [
              'It disables B-Tree indexes globally',
              'Its old transaction snapshot prevents VACUUM from reclaiming dead tuples created since that transaction started, causing massive bloat',
              'It resets sequence counters',
              'It shuts down WAL logging'
            ],
            correctIndex: 1,
            explanation: 'VACUUM cannot remove any dead row version that could still be visible to an open transaction snapshot.'
          }
        ],
        badgeReward: 'Vacuum Master'
      },
      {
        id: 'wal-checkpoints-acid',
        title: 'WAL, Checkpoints & ACID Isolation Levels',
        subtitle: 'Write-Ahead Log durability, Lost Updates in Read Committed & Serializable (SSI) retries',
        chapterId: 'ch-storage-mvcc',
        level: 'Intermediate',
        estimatedMinutes: 9,
        playgroundType: 'locks',
        summary: 'See how sequential WAL writes guarantee crash durability, when default `READ COMMITTED` permits lost updates or write skew, and how `REPEATABLE READ` / `SERIALIZABLE` protect invariants.',
        realWorldScenarioTitle: 'Fixing a Race-Condition Double-Spend Bug on Wallet Withdrawals',
        realWorldScenarioDescription: 'Concurrent API requests both read `balance = 100`, subtracted 80 in JavaScript, and wrote `20` — letting users spend $160 from a $100 wallet. Switching to atomic `UPDATE ... WHERE balance >= 80` eliminated the bug.',
        mentalModelAnalogy: 'WAL is the airplane black box recording every change sequentially before commit; Isolation Levels are rules governing whether two tellers see each other’s half-finished math.',
        underTheHoodNotes: [
          'Postgres supports `READ COMMITTED` (default: fresh snapshot per statement), `REPEATABLE READ` (snapshot per transaction, catches lost updates!), and `SERIALIZABLE` (SSI, catches write skew!).',
          'Unlike lock-heavy databases, Postgres `SERIALIZABLE` uses Serializable Snapshot Isolation (SSI) without blocking readers — instead aborting conflicting writes with SQLSTATE `40001`.',
          'Checkpoints flush dirty pages from `shared_buffers` to data files so WAL crash-recovery stays bounded; tuning `max_wal_size` and `checkpoint_completion_target = 0.9` smooths I/O spikes.'
        ],
        keyTakeaways: [
          'Never do `SELECT balance` then `UPDATE balance` in app code under `READ COMMITTED`.',
          'Use atomic `UPDATE ... WHERE balance >= $amount` or `SELECT ... FOR UPDATE` for single-row counters.',
          'Always wrap `REPEATABLE READ` and `SERIALIZABLE` transactions in an app retry loop handling `40001`.'
        ],
        codeSample: {
          title: 'Race-Free Atomic Balance Deduction & Serializable Transaction',
          description: 'Eliminates lost updates and write-skew anomalies cleanly',
          language: 'sql',
          code: `-- 1. Atomic single-statement balance guard (works safely at READ COMMITTED):
UPDATE wallets
SET balance_cents = balance_cents - 5000
WHERE user_id = 42 AND balance_cents >= 5000
RETURNING balance_cents;

-- 2. Multi-row invariant protection with SERIALIZABLE (retry on 40001!):
BEGIN ISOLATION LEVEL SERIALIZABLE;
  SELECT COUNT(*) FROM on_call_doctors WHERE shift_id = 7 AND active = true;
  -- If count > 1, update safely; SSI aborts concurrent skew with 40001!
COMMIT;`
        },
        quiz: [
          {
            id: 'q-pg-1-9',
            question: 'Why does PostgreSQL write changes to the Write-Ahead Log (WAL) BEFORE flushing modified 8KB heap pages to disk?',
            options: [
              'WAL files are stored in browser cookies',
              'Appending sequential WAL records + fsync is much faster than random heap writes and lets Postgres replay committed changes after a crash',
              'WAL compresses JSONB columns',
              'Heap pages are read-only'
            ],
            correctIndex: 1,
            explanation: 'WAL gives both sequential-write commit speed and full crash Durability (the D in ACID).'
          },
          {
            id: 'q-pg-1-10',
            question: 'What must your application do if you execute transactions at `REPEATABLE READ` or `SERIALIZABLE` isolation?',
            options: [
              'Disable autovacuum',
              'Catch SQLSTATE `40001` (serialization_failure) and retry the transaction cleanly',
              'Use `SELECT *` on every table',
              'Run `VACUUM FULL` after every commit'
            ],
            correctIndex: 1,
            explanation: 'Optimistic MVCC isolation levels abort conflicting concurrent writes with `40001` instead of blocking readers; app retry loops handle them seamlessly.'
          }
        ],
        badgeReward: 'ACID Guardian'
      }
    ]
  },

  // ==================== CHAPTER 2: INDEXING STRATEGIES ====================
  {
    id: 'ch-indexes',
    number: 2,
    title: 'Indexing Strategies: B-Tree, GIN, GiST, BRIN & Partial',
    subtitle: 'Composite column order, Covering INCLUDE, Partial/Expression, JSONB GIN, BRIN/GiST & CONCURRENTLY',
    description: 'Stop adding random single-column indexes and hoping for the best. Master B-Tree leftmost prefixes, zero-heap Covering indexes, tiny Partial indexes, JSONB GIN, 40KB BRIN time-series indexes, and online builds.',
    level: 'Intermediate',
    iconName: 'Compass',
    color: 'from-cyan-500 to-sky-600',
    gradient: 'from-cyan-500/20 via-sky-500/10 to-transparent',
    topics: [
      {
        id: 'btree-internals-composite',
        title: 'B-Tree Anatomy & Composite Index Column Order',
        subtitle: 'Leftmost prefix rule, Equality-before-Range, UUIDv7 vs UUIDv4 & write amplification',
        chapterId: 'ch-indexes',
        level: 'Intermediate',
        estimatedMinutes: 8,
        playgroundType: 'btree',
        summary: 'Design optimal composite B-Tree indexes using the Equality -> Sort -> Range rule, understand why random UUIDv4 fragments leaf pages, and balance read speed vs write amplification.',
        realWorldScenarioTitle: 'Fixing a 2.8-Second Multi-Tenant Feed Query in One Index Reorder',
        realWorldScenarioDescription: 'An index on `(created_at, tenant_id)` couldn’t eliminate sorting per tenant. Reordering to `(tenant_id, created_at DESC)` dropped execution from 2,800ms to 1.4ms.',
        mentalModelAnalogy: 'A composite B-Tree `(last_name, first_name)` is a phonebook sorted first by Last Name, then First Name — instant for `last_name = "Ada"`, useless for `first_name = "Ada"` alone.',
        underTheHoodNotes: [
          'B-Tree leaf pages store sorted keys + doubly-linked sibling pointers, making both `=` lookups and `ORDER BY` range scans fast without sorting.',
          'Order columns: (1) Equality `=` predicates, (2) `ORDER BY` columns, (3) Range (`>`, `<`, `BETWEEN`) predicates.',
          'Random UUIDv4 primary keys cause random B-Tree page splits and dirty buffer thrashing; prefer `BIGINT IDENTITY` or monotonic `UUIDv7` (`uuidv7()` built into PostgreSQL 18!).'
        ],
        keyTakeaways: [
          'Follow Equality -> Sort -> Range when ordering composite B-Tree columns.',
          'An index on `(a, b)` already serves queries filtering on `(a)` alone — don’t create a redundant `(a)` index!',
          'Prefer `BIGINT IDENTITY` or time-ordered `UUIDv7` over random `UUIDv4` for large B-Trees.'
        ],
        codeSample: {
          title: 'Optimal Composite B-Tree for Multi-Tenant Keyset Feeds',
          description: 'Matches WHERE tenant_id = ? AND status = ? ORDER BY created_at DESC',
          language: 'sql',
          code: `-- Equality columns (tenant_id, status) FIRST, Sort/Range (created_at DESC) LAST:
CREATE INDEX CONCURRENTLY idx_orders_tenant_status_created
  ON orders (tenant_id, status, created_at DESC);

-- Streams top 20 with ZERO Sort node:
SELECT id, total_cents, created_at
FROM orders
WHERE tenant_id = 42 AND status = 'paid'
ORDER BY created_at DESC
LIMIT 20;`
        },
        quiz: [
          {
            id: 'q-pg-2-1',
            question: 'For the query `WHERE org_id = $1 AND created_at >= $2 ORDER BY created_at DESC`, which composite index is optimal?',
            options: [
              '(created_at DESC, org_id)',
              '(org_id, created_at DESC)',
              'Two separate single-column indexes',
              '(id, created_at)'
            ],
            correctIndex: 1,
            explanation: 'Putting the equality column `org_id` first narrows the B-Tree directly to that org’s pre-sorted `created_at DESC` range.'
          },
          {
            id: 'q-pg-2-2',
            question: 'Why do random UUIDv4 primary keys hurt B-Tree write performance on 100M-row tables compared to BIGINT IDENTITY or UUIDv7?',
            options: [
              'UUIDv4 cannot be indexed by B-Trees',
              'Random keys insert into scattered B-Tree leaf pages across the whole index, causing frequent page splits and cache misses',
              'UUIDv4 forces Sequential Scans',
              'PostgreSQL disables WAL for UUIDs'
            ],
            correctIndex: 1,
            explanation: 'Monotonic keys append to the rightmost leaf pages kept hot in RAM, whereas random UUIDv4 scatters writes randomly across gigabytes of index pages.'
          }
        ],
        badgeReward: 'B-Tree Architect'
      },
      {
        id: 'covering-include-index-only',
        title: 'Covering Indexes (`INCLUDE`) & Index-Only Scans',
        subtitle: 'Payload columns in B-Tree leaves, Visibility Map hygiene & Heap Fetches: 0',
        chapterId: 'ch-indexes',
        level: 'Intermediate',
        estimatedMinutes: 7,
        playgroundType: 'btree',
        summary: 'Use `INCLUDE (col1, col2)` to pack read columns directly into B-Tree leaf pages, unlocking zero-heap Index-Only Scans verified by `EXPLAIN ANALYZE`.',
        realWorldScenarioTitle: 'Eliminating 10,000 Random Heap Reads on User Lookups',
        realWorldScenarioDescription: 'Auth middleware ran `SELECT id, role, org_id FROM users WHERE email = $1` 5,000 times/sec. Switching to `ON users (email) INCLUDE (id, role, org_id)` cut disk IOPS in half.',
        mentalModelAnalogy: 'A Covering Index is a windowed envelope: you read the account ID and balance right through the clear window without tearing open the main letter.',
        underTheHoodNotes: [
          'Columns in `INCLUDE (...)` live ONLY in leaf pages (not upper branch nodes), keeping the search tree compact and supporting non-B-Tree-sortable types like JSONB.',
          'PostgreSQL checks the per-table Visibility Map before skipping the heap: if a page isn’t marked all-visible yet (needs VACUUM), Postgres visits the heap to verify MVCC visibility (`Heap Fetches > 0`).',
          'Every extra `INCLUDE` column blocks HOT updates if that column is frequently updated — reserve `INCLUDE` for read-heavy columns!'
        ],
        keyTakeaways: [
          'Use `INCLUDE (select_cols)` for hot queries to achieve `Index Only Scan` with `Heap Fetches: 0`.',
          'Keep `VACUUM` healthy so the Visibility Map stays marked all-visible.',
          'Avoid putting rapidly updated columns in `INCLUDE`, or you forfeit HOT updates.'
        ],
        codeSample: {
          title: 'Covering Index With INCLUDE for Zero-Heap Lookups',
          description: 'Serves auth lookups straight from B-Tree leaf pages',
          language: 'sql',
          code: `CREATE INDEX CONCURRENTLY idx_users_email_covering
  ON users (email)
  INCLUDE (id, role, org_id);

-- Verify Index Only Scan & Heap Fetches: 0:
EXPLAIN (ANALYZE, BUFFERS)
SELECT id, role, org_id FROM users WHERE email = 'ada@edxpro.in';`
        },
        quiz: [
          {
            id: 'q-pg-2-3',
            question: 'What is the advantage of `ON orders (user_id) INCLUDE (status)` vs `ON orders (user_id, status)` when queries never filter or sort by `status`?',
            options: [
              'INCLUDE skips storing `status` in upper B-Tree branch nodes, keeping the tree shallower and supporting types without B-Tree operators',
              'INCLUDE makes the index skip WAL',
              'INCLUDE disables MVCC checks',
              'There is no difference'
            ],
            correctIndex: 0,
            explanation: '`INCLUDE` stores payload columns strictly at the leaf level, minimizing branch-page bloat and allowing non-sortable payload columns.'
          },
          {
            id: 'q-pg-2-4',
            question: 'In `EXPLAIN ANALYZE`, an `Index Only Scan` shows `Heap Fetches: 42000`. What does this usually indicate?',
            options: [
              'The index is corrupted',
              'The Visibility Map bits aren’t marked all-visible yet — the table likely needs `VACUUM`',
              'You forgot `ORDER BY`',
              'The table has too few rows'
            ],
            correctIndex: 1,
            explanation: 'When pages are recently modified and not yet vacuumed, Postgres must check the heap to verify tuple visibility.'
          }
        ],
        badgeReward: 'Zero-Heap Sprinter'
      },
      {
        id: 'partial-expression-indexes',
        title: 'Partial (`WHERE`) & Expression Indexes',
        subtitle: 'Shrinking 5GB indexes to 5MB, soft-delete UNIQUE constraints & indexing `LOWER(email)`',
        chapterId: 'ch-indexes',
        level: 'Intermediate',
        estimatedMinutes: 8,
        playgroundType: 'btree',
        summary: 'Build tiny Partial Indexes over hot subsets (`WHERE status = "pending"` or `WHERE deleted_at IS NULL`) and Expression Indexes for case-insensitive or computed lookups.',
        realWorldScenarioTitle: 'Fixing Soft-Delete Email Collisions & Shrinking RAM by 95%',
        realWorldScenarioDescription: 'Users who deleted their account couldn’t re-sign up with the same email because of a plain `UNIQUE (email)` constraint. Replacing it with `UNIQUE (LOWER(email)) WHERE deleted_at IS NULL` solved both case sensitivity and soft-deletes!',
        mentalModelAnalogy: 'A Partial Index is keeping only your 10 active to-do sticky notes on your monitor instead of papering the entire wall with 10 years of finished tasks.',
        underTheHoodNotes: [
          'For the planner to use a Partial Index (`WHERE deleted_at IS NULL`), the query’s `WHERE` clause MUST logically imply the index predicate (include `AND deleted_at IS NULL`)!',
          'Postgres also supports `CITEXT` or ICU deterministic/non-deterministic collations, though `LOWER(email)` expression indexes remain universal and explicit.',
          'Partial indexes incur ZERO index-write cost whenever rows outside the `WHERE` predicate are inserted or updated!'
        ],
        keyTakeaways: [
          'Use `CREATE UNIQUE INDEX ... WHERE deleted_at IS NULL` for soft-deleted uniqueness.',
          'Index only the active 1% slice (`WHERE status = "pending"`) for queues and hot workflows.',
          'Always repeat the exact partial predicate and expression (`LOWER(email)`) in queries so the planner matches the index.'
        ],
        codeSample: {
          title: 'Partial Active-Queue Index + Case-Insensitive Soft-Delete Unique Index',
          description: 'Tiny RAM footprint and bug-free uniqueness',
          language: 'sql',
          code: `-- 1. Only indexes pending jobs (tiny & stays pinned in RAM!):
CREATE INDEX CONCURRENTLY idx_jobs_pending
  ON jobs (run_at) WHERE status = 'pending';

-- 2. Unique case-insensitive email ONLY among non-deleted users:
CREATE UNIQUE INDEX CONCURRENTLY idx_users_active_email
  ON users (LOWER(email)) WHERE deleted_at IS NULL;

-- Query MUST include matching expressions & predicate:
SELECT id FROM users WHERE LOWER(email) = LOWER($1) AND deleted_at IS NULL;`
        },
        quiz: [
          {
            id: 'q-pg-2-5',
            question: 'You created `CREATE INDEX idx_active ON orders (created_at) WHERE status = "pending"`. Why does `SELECT * FROM orders ORDER BY created_at DESC LIMIT 10` ignore it?',
            options: [
              'Partial indexes cannot be sorted',
              'The query did not include `WHERE status = "pending"`, so the index is missing all non-pending rows',
              'created_at must be a string',
              'LIMIT 10 disables indexes'
            ],
            correctIndex: 1,
            explanation: 'Postgres can only use a partial index when the query’s `WHERE` clause guarantees all matching rows exist inside that partial index.'
          },
          {
            id: 'q-pg-2-6',
            question: 'How do you enforce case-insensitive unique emails ONLY for non-soft-deleted users (`deleted_at IS NULL`)?',
            options: [
              'Add a normal UNIQUE (email) constraint',
              'CREATE UNIQUE INDEX ON users (LOWER(email)) WHERE deleted_at IS NULL',
              'Use a BRIN index',
              'Check uniqueness in React'
            ],
            correctIndex: 1,
            explanation: 'Combining an expression `(LOWER(email))` with a partial `WHERE deleted_at IS NULL` solves both case-insensitivity and soft-delete re-registration atomically.'
          }
        ],
        badgeReward: 'Precision Indexer'
      },
      {
        id: 'gin-jsonb-indexing',
        title: 'GIN Indexes for JSONB & Arrays',
        subtitle: 'Inverted posting lists, `@>` containment operators, `jsonb_path_ops` & `fastupdate` tradeoffs',
        chapterId: 'ch-indexes',
        level: 'Intermediate',
        estimatedMinutes: 8,
        playgroundType: 'btree',
        summary: 'Store semi-structured attributes cleanly in binary `JSONB` and query nested keys or `TEXT[]` tag arrays in sub-millisecond time using `GIN` indexes.',
        realWorldScenarioTitle: 'Querying Dynamic E-Commerce Product Attributes Without 40 Nullable Columns',
        realWorldScenarioDescription: 'Every product category had custom specs (`ram_gb`, `fabric`, `voltage`). Moving them to `JSONB` indexed with `GIN (attrs jsonb_path_ops)` kept queries under 3ms while staying schema-flexible.',
        mentalModelAnalogy: 'A GIN index is the back-of-book index in an encyclopedia: it lists every nested key/value token and the exact pages where it appears.',
        underTheHoodNotes: [
          'Default `jsonb_ops` supports `?`, `?|`, `?&`, and `@>` operators; `jsonb_path_ops` only supports `@>` (and JSONPath `@@`) but is ~50% smaller and much faster!',
          'Note: `WHERE attrs->>"color" = "cyan"` does NOT use a GIN index — either rewrite as `WHERE attrs @> \'{"color": "cyan"}\'` OR create a small B-Tree expression index `((attrs->>"color"))`!',
          'GIN uses a `fastupdate` pending list to batch writes; if it grows too large, one unlucky query can pause to flush it (tune `gin_pending_list_limit`).'
        ],
        keyTakeaways: [
          'Always use `JSONB` (binary parsed) rather than plain `JSON` (raw text).',
          'Prefer `USING GIN (col jsonb_path_ops)` + `@>` containment queries for nested JSON filtering.',
          'Use a B-Tree expression index `((col->>"key"))` if you only ever query one specific JSON key.'
        ],
        codeSample: {
          title: 'High-Speed JSONB & Tag Array GIN Indexing',
          description: 'Compact jsonb_path_ops + @> containment lookup',
          language: 'sql',
          code: `-- 1. Compact GIN index (half the size of default jsonb_ops):
CREATE INDEX CONCURRENTLY idx_products_attrs
  ON products USING GIN (attrs jsonb_path_ops);

-- 2. Query with @> containment operator (hits GIN!):
SELECT id, name FROM products
WHERE attrs @> '{"brand": "Keychron", "wireless": true}';

-- 3. Tag array GIN index:
CREATE INDEX CONCURRENTLY idx_posts_tags ON posts USING GIN (tags);
SELECT id FROM posts WHERE tags @> ARRAY['postgres', 'performance'];`
        },
        quiz: [
          {
            id: 'q-pg-2-7',
            question: 'Which query operator hits a `GIN (attrs jsonb_path_ops)` index cleanly?',
            options: [
              'attrs->>"color" = "blue"',
              'attrs @> \'{"color": "blue"}\'',
              'attrs::text LIKE "%blue%"',
              'attrs IS NOT NULL'
            ],
            correctIndex: 1,
            explanation: '`jsonb_path_ops` is specifically engineered for the `@>` containment operator (and `@?`/`@@` JSONPath).'
          },
          {
            id: 'q-pg-2-8',
            question: 'Why should you generally choose `JSONB` over `JSON` in PostgreSQL?',
            options: [
              'JSONB stores pre-parsed binary data supporting GIN indexing and fast key lookups without re-parsing text on every read',
              'JSON cannot hold arrays',
              'JSONB bypasses ACID transactions',
              'JSON is limited to 256 bytes'
            ],
            correctIndex: 0,
            explanation: '`JSON` stores raw unparsed text; `JSONB` decomposes into binary representation for fast operator access and GIN indexing.'
          }
        ],
        badgeReward: 'JSONB Alchemist'
      },
      {
        id: 'brin-gist-exclusion',
        title: 'BRIN Time-Series Indexes & GiST Exclusion Constraints',
        subtitle: '40KB indexes for 500GB append-only logs & zero-race double-booking prevention',
        chapterId: 'ch-indexes',
        level: 'Advanced',
        estimatedMinutes: 8,
        playgroundType: 'btree',
        summary: 'Slash storage by 99.9% on append-only logs/events using `BRIN`, and eliminate concurrent reservation overlaps forever with `GiST` + `EXCLUDE USING gist`.',
        realWorldScenarioTitle: 'Stopping Concurrent Double-Bookings at the Database Layer',
        realWorldScenarioDescription: 'Two users booked the exact same conference room from 2–3 PM and 2:30–3:30 PM milliseconds apart. Adding `EXCLUDE USING gist (room_id WITH =, slot WITH &&)` stopped overlapping inserts atomically.',
        mentalModelAnalogy: 'BRIN is reading volume labels ("A–D", "E–H") on encyclopedia spines; GiST Exclusion is a calendar bouncer rejecting any meeting block that touches an already booked slot.',
        underTheHoodNotes: [
          'BRIN stores `(min, max)` per `pages_per_range` (default 128 pages = 1MB). It ONLY works well when physical disk order correlates strongly with the indexed column (e.g., append-only `created_at`)!',
          'In PostgreSQL 14+, BRIN also supports `minmax-multi` and `bloom` operator classes for clustered multi-range data.',
          '`EXCLUDE USING gist` requires the `btree_gist` extension when mixing equality (`room_id WITH =`) with range overlap (`during WITH &&`).'
        ],
        keyTakeaways: [
          'Use `BRIN` on huge append-only time-series tables where `created_at` grows monotonically.',
          'Never use `BRIN` on columns whose physical order is randomly shuffled.',
          'Use `EXCLUDE USING gist` with `tstzrange` / `daterange` to make double-bookings impossible.'
        ],
        codeSample: {
          title: 'Tiny BRIN Log Index + Zero-Overlap GiST Booking Constraint',
          description: 'Time-series compression & atomic range conflict rejection',
          language: 'sql',
          code: `-- 1. Tiny BRIN index on 1B-row append-only telemetry table:
CREATE INDEX CONCURRENTLY idx_telemetry_ts_brin
  ON telemetry USING BRIN (recorded_at) WITH (pages_per_range = 64);

-- 2. Atomic non-overlapping room bookings:
CREATE EXTENSION IF NOT EXISTS btree_gist;
CREATE TABLE bookings (
  id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  room_id BIGINT NOT NULL,
  during TSTZRANGE NOT NULL,
  EXCLUDE USING gist (room_id WITH =, during WITH &&)
);`
        },
        quiz: [
          {
            id: 'q-pg-2-9',
            question: 'When will a `BRIN` index perform terribly compared to a `B-Tree`?',
            options: [
              'When the table is 500GB and sorted by timestamp',
              'When matching values are scattered randomly across every 8KB page in the table (low physical correlation)',
              'When querying `recorded_at >= NOW() - INTERVAL "1 hour"` on append-only logs',
              'When `pages_per_range` is 64'
            ],
            correctIndex: 1,
            explanation: 'If every 1MB block contains both min and max values (e.g., random UUIDs or shuffled statuses), BRIN cannot skip any blocks and degrades to scanning everything.'
          },
          {
            id: 'q-pg-2-10',
            question: 'Which PostgreSQL feature enforces "no two rows for the same room_id may have overlapping `during` time ranges" atomically?',
            options: [
              'UNIQUE (room_id, during)',
              'EXCLUDE USING gist (room_id WITH =, during WITH &&)',
              'CHECK (during > 0)',
              'BRIN index'
            ],
            correctIndex: 1,
            explanation: 'Plain `UNIQUE` only rejects identical ranges, whereas `EXCLUDE USING gist` with `&&` rejects ANY overlapping time ranges atomically.'
          }
        ],
        badgeReward: 'Range & Block Wizard'
      },
      {
        id: 'index-concurrently-bloat',
        title: 'Online Indexing (`CONCURRENTLY`), Bloat & Dead Indexes',
        subtitle: 'Building & dropping indexes with zero write locks, fixing INVALID builds & pruning idx_scan = 0',
        chapterId: 'ch-indexes',
        level: 'Advanced',
        estimatedMinutes: 7,
        playgroundType: 'btree',
        summary: 'Prevent write outages during deployments by building, dropping, and rebuilding indexes `CONCURRENTLY`, cleaning up `INVALID` leftovers, and removing unused indexes.',
        realWorldScenarioTitle: 'Cutting Write Latency in Half by Deleting 9 Unused Indexes',
        realWorldScenarioDescription: 'A 10-year-old table carried 14 indexes — 9 of which had `idx_scan = 0` over 6 months! Dropping them with `DROP INDEX CONCURRENTLY` freed 18GB of RAM and doubled INSERT throughput.',
        mentalModelAnalogy: 'Building an index normally shuts down the highway; `CONCURRENTLY` repaves one lane at a time while cars keep driving past.',
        underTheHoodNotes: [
          '`CREATE INDEX CONCURRENTLY` cannot execute inside an explicit `BEGIN ... COMMIT` block (ORMs/migration tools like Prisma/Flyway/Alembic need auto-commit mode for concurrent DDL).',
          'If a `CREATE INDEX CONCURRENTLY` fails (e.g., a duplicate violates `UNIQUE`), it leaves behind an `INVALID` index (`pg_index.indisvalid = false`) that still slows writes without serving reads — drop it!',
          '`REINDEX INDEX CONCURRENTLY` (PG 12+) rebuilds fragmented/bloated indexes online without blocking traffic.'
        ],
        keyTakeaways: [
          'Always use `CREATE INDEX CONCURRENTLY` and `DROP INDEX CONCURRENTLY` in production.',
          'Remember concurrent index DDL cannot run inside a transaction block.',
          'Audit `pg_stat_user_indexes` regularly to prune zero-scan unused indexes.'
        ],
        codeSample: {
          title: 'Online Index Maintenance & Unused Index Audit',
          description: 'Zero-lock builds, invalid index detection & dead-index cleanup',
          language: 'sql',
          code: `-- 1. Build & rebuild online (run outside BEGIN/COMMIT!):
CREATE INDEX CONCURRENTLY IF NOT EXISTS idx_orders_ext ON orders (external_ref);
REINDEX INDEX CONCURRENTLY idx_orders_ext;

-- 2. Find leftover INVALID indexes from failed concurrent builds:
SELECT indexrelid::regclass AS bad_index FROM pg_index WHERE NOT indisvalid;

-- 3. Spot unused indexes slowing down writes:
SELECT indexrelname, idx_scan, pg_size_pretty(pg_relation_size(indexrelid))
FROM pg_stat_user_indexes WHERE idx_scan = 0 ORDER BY pg_relation_size(indexrelid) DESC;`
        },
        quiz: [
          {
            id: 'q-pg-2-11',
            question: 'Why do migration runners often fail with an error when running `CREATE INDEX CONCURRENTLY`?',
            options: [
              'Postgres forbids concurrent indexes on B-Trees',
              'Many migration tools wrap each file in `BEGIN ... COMMIT`, and `CONCURRENTLY` cannot run inside a transaction block',
              'It requires `VACUUM FULL` first',
              'Concurrent indexes only work on empty tables'
            ],
            correctIndex: 1,
            explanation: '`CONCURRENTLY` performs multiple internal transactions to stay non-blocking, so it must run in autocommit mode outside `BEGIN/COMMIT`.'
          },
          {
            id: 'q-pg-2-12',
            question: 'What happens if `CREATE UNIQUE INDEX CONCURRENTLY` fails midway because two rows had duplicate emails?',
            options: [
              'It deletes the duplicate rows automatically',
              'It leaves behind an `INVALID` index (`indisvalid = false`) that still slows writes and must be dropped',
              'It converts itself to a BRIN index',
              'Nothing is left behind'
            ],
            correctIndex: 1,
            explanation: 'Failed concurrent builds leave an `INVALID` index in `pg_index` that must be cleaned up with `DROP INDEX CONCURRENTLY`.'
          }
        ],
        badgeReward: 'Zero-Lock Builder'
      }
    ]
  },

  // ==================== CHAPTER 3: QUERY PLANNER & EXPLAIN ANALYZE ====================
  {
    id: 'ch-planner',
    number: 3,
    title: 'Query Planner, Statistics & EXPLAIN ANALYZE',
    subtitle: 'Cost model & pg_statistic, Scan types, Join algorithms, BUFFERS X-ray & Sargable SQL',
    description: 'Stop guessing why queries crawl. Learn how the Postgres Cost-Based Optimizer uses MCVs & histograms, chooses between Seq/Bitmap/Index scans and Nested/Hash/Merge joins, and exposes bottlenecks in EXPLAIN (ANALYZE, BUFFERS).',
    level: 'Advanced',
    iconName: 'Activity',
    color: 'from-amber-500 to-orange-600',
    gradient: 'from-amber-500/20 via-orange-500/10 to-transparent',
    topics: [
      {
        id: 'planner-statistics-histograms',
        title: 'Planner Cost Model, Statistics & Histograms',
        subtitle: 'How `pg_statistic`, MCV lists & `CREATE STATISTICS` drive row cardinality estimates',
        chapterId: 'ch-planner',
        level: 'Advanced',
        estimatedMinutes: 8,
        playgroundType: 'explain',
        summary: 'Understand how `ANALYZE` populates `pg_statistic` (MCV + equi-depth histograms) and fix multi-column estimation errors using `CREATE STATISTICS`.',
        realWorldScenarioTitle: 'Fixing a 50,000x Row Misestimate on Correlated Filters',
        realWorldScenarioDescription: 'A query filtering `WHERE country = "DE" AND currency = "EUR"` multiplied two probabilities assuming independence, estimating 1 row instead of 400,000 and choosing a slow Nested Loop. Adding `CREATE STATISTICS` fixed the plan immediately.',
        mentalModelAnalogy: 'The planner is a GPS route finder and `pg_statistic` is live traffic telemetry; stale or missing multi-column stats make the GPS send a freight truck down a footpath.',
        underTheHoodNotes: [
          '`ANALYZE` samples ~30,000 rows by default (`default_statistics_target = 100`) to record Most Common Values (`most_common_vals`) and quantile histograms.',
          'Increase `ALTER TABLE ... ALTER COLUMN ... SET STATISTICS 1000` on heavily skewed columns so rare/frequent buckets stay accurate.',
          'Extended statistics (`CREATE STATISTICS ... (dependencies, ndistinct, mcv)`) teach the planner when two columns correlate.'
        ],
        keyTakeaways: [
          'Always run `ANALYZE table_name;` right after large bulk `COPY` / `INSERT` loads.',
          'Compare `rows=` (estimated) vs `actual rows=` in `EXPLAIN ANALYZE` to spot bad stats.',
          'Use `CREATE STATISTICS` whenever two filtered columns are strongly correlated.'
        ],
        codeSample: {
          title: 'Extended Multi-Column Statistics & Target Tuning',
          description: 'Eliminate cardinality misestimates on skewed or correlated columns',
          language: 'sql',
          code: `-- 1. Refresh table statistics immediately after bulk load:
ANALYZE orders;

-- 2. Increase histogram precision on skewed column:
ALTER TABLE orders ALTER COLUMN merchant_id SET STATISTICS 500;

-- 3. Teach planner that country & currency are correlated:
CREATE STATISTICS stts_orders_country_curr (dependencies, mcv)
  ON country, currency FROM orders;
ANALYZE orders;`
        },
        quiz: [
          {
            id: 'q-pg-3-1',
            question: 'In `EXPLAIN ANALYZE`, a node says `rows=2` (estimated) while `actual rows=850000`. What is the most likely cause?',
            options: [
              'The SSD is full',
              'Stale `ANALYZE` statistics or correlated multi-column filters causing bad selectivity estimates',
              'Too many B-Tree indexes',
              'PgBouncer disabled statistics'
            ],
            correctIndex: 1,
            explanation: 'Large discrepancies between estimated `rows` and `actual rows` nearly always point to missing/stale `ANALYZE` stats or correlated columns.'
          },
          {
            id: 'q-pg-3-2',
            question: 'What does `CREATE STATISTICS ... (dependencies, mcv) ON a, b FROM t` solve?',
            options: [
              'It creates a composite B-Tree index',
              'It records joint distribution between correlated columns `a` and `b` so the planner doesn’t naively multiply their independent probabilities',
              'It runs VACUUM automatically',
              'It partitions table t'
            ],
            correctIndex: 1,
            explanation: 'By default Postgres assumes columns are statistically independent (`P(A and B) = P(A)*P(B)`). Extended statistics capture real-world correlations.'
          }
        ],
        badgeReward: 'Cardinality Oracle'
      },
      {
        id: 'scan-types-seq-bitmap-index',
        title: 'Scan Types: Seq Scan, Index Scan, Bitmap Scan & Index-Only',
        subtitle: 'Why Postgres intentionally chooses Seq Scan on broad filters & SSD `random_page_cost` tuning',
        chapterId: 'ch-planner',
        level: 'Advanced',
        estimatedMinutes: 8,
        playgroundType: 'explain',
        summary: 'Demystify PostgreSQL’s 4 scan operators, see how `Bitmap Index + Bitmap Heap Scan` sorts page reads and combines `OR` indexes, and tune `random_page_cost` for modern NVMe SSDs.',
        realWorldScenarioTitle: 'Unlocking Index Scans on Cloud NVMe SSDs',
        realWorldScenarioDescription: 'Default `random_page_cost = 4.0` was tuned for 1990s spinning hard drives, causing Postgres to pick Seq Scans prematurely on fast NVMe disks. Lowering it to `1.1` unlocked instant Index Scans.',
        mentalModelAnalogy: 'Index Scan jumps directly to 3 pages; Bitmap Heap Scan collects 500 matching page numbers, sorts them, and walks cleanly down the book once; Seq Scan reads straight through when you need 30%+ of the book.',
        underTheHoodNotes: [
          'Bitmap Scans can combine TWO separate indexes with `BitmapAnd` or `BitmapOr` in memory before touching the heap!',
          'If `work_mem` is too small for a huge bitmap, Postgres marks it `lossy` (page-level instead of row-level) and rechecks rows inside each page.',
          'On SSDs/cloud volumes where random reads are nearly as fast as sequential reads, set `random_page_cost = 1.1` (default is `4.0`).'
        ],
        keyTakeaways: [
          'Do NOT panic over `Seq Scan` on small tables (<1,000 rows) or broad (>20%) filters — it is faster!',
          'Understand `Bitmap Heap Scan` as Postgres’s smart bridge between random Index Scans and full Seq Scans.',
          'Set `random_page_cost = 1.1` on NVMe SSDs (leave `4.0` only for spinning HDDs).'
        ],
        codeSample: {
          title: 'SSD Cost Tuning & BitmapOr Multi-Index Merge',
          description: 'How Postgres combines two separate indexes via BitmapOr',
          language: 'sql',
          code: `-- Modern SSD / NVMe cost setting (instead of spinning-disk default 4.0):
ALTER SYSTEM SET random_page_cost = 1.1;
SELECT pg_reload_conf();

-- Query with OR can merge TWO separate indexes via BitmapOr:
EXPLAIN (ANALYZE, BUFFERS)
SELECT id FROM orders WHERE customer_id = 42 OR promo_code = 'NEWYEAR';`
        },
        quiz: [
          {
            id: 'q-pg-3-3',
            question: 'Why does PostgreSQL often choose a `Seq Scan` instead of an `Index Scan` on a tiny 80-row lookup table?',
            options: [
              'Indexes only work above 1,000 rows',
              'All 80 rows fit on 1 single 8KB page — reading 1 page sequentially beats traversing B-Tree root/leaf + heap pages',
              'B-Trees disable Seq Scans automatically',
              '80 rows cannot fit in shared_buffers'
            ],
            correctIndex: 1,
            explanation: 'Reading one 8KB heap page directly is fewer I/Os than reading index pages plus the heap page.'
          },
          {
            id: 'q-pg-3-4',
            question: 'Why is `random_page_cost = 1.1` recommended on cloud NVMe SSDs instead of PostgreSQL’s default `4.0`?',
            options: [
              'SSDs disable MVCC',
              'Default 4.0 assumes slow spinning disk seek penalties, biasing the planner away from perfectly fast SSD index lookups',
              '1.1 doubles shared_buffers',
              '4.0 disables Bitmap Scans'
            ],
            correctIndex: 1,
            explanation: 'Lowering `random_page_cost` reflects modern SSD random-read speed so the planner chooses index scans appropriately.'
          }
        ],
        badgeReward: 'Scan Whisperer'
      },
      {
        id: 'join-algorithms-nested-hash-merge',
        title: 'Join Algorithms: Nested Loop, Hash Join & Merge Join',
        subtitle: 'How Postgres joins millions of rows and how `work_mem` spills show up in EXPLAIN',
        chapterId: 'ch-planner',
        level: 'Advanced',
        estimatedMinutes: 9,
        playgroundType: 'explain',
        summary: 'Compare Nested Loop, Hash Join, and Merge Join; learn when each wins; and diagnose `Batches > 1` / `temp written` `work_mem` spills.',
        realWorldScenarioTitle: 'Fixing a 6-Second Report Query With Session `work_mem`',
        realWorldScenarioDescription: 'A nightly analytics Hash Join spilled 320MB across 32 disk batches because `work_mem` was 4MB. Setting `SET LOCAL work_mem = "64MB"` kept `Batches: 1` in RAM and cut runtime to 280ms.',
        mentalModelAnalogy: 'Nested Loop looks up 5 VIPs in an index; Hash Join tosses one pile into labeled RAM buckets; Merge Join zips two already-sorted stacks together.',
        underTheHoodNotes: [
          'Nested Loop is blazing fast when the outer input is small (1–1,000 rows) and the inner table has an index on the join key — and disastrous when outer is 500,000 rows without an inner index!',
          'Hash Join builds an in-memory hash table on the smaller input; if it exceeds `work_mem`, Postgres splits into multi-batch temp files on disk (`Batches: 8`, `Disk Usage`).',
          'Note `work_mem` is allocated PER sort/hash operator per query — never blindly set global `work_mem = 512MB` on high-concurrency OLTP!'
        ],
        keyTakeaways: [
          'Watch `Batches > 1` in Hash Joins and `External Merge Disk` in Sorts to spot `work_mem` pressure.',
          'Keep global `work_mem` conservative for OLTP concurrency; use `SET LOCAL work_mem` for heavy analytics sessions.',
          'Missing Foreign Key indexes often turn fast Nested Loops into horrific multi-minute queries.'
        ],
        codeSample: {
          title: 'Diagnosing & Fixing a Hash Join Disk Spill',
          description: 'Use SET LOCAL work_mem cleanly inside an analytics transaction',
          language: 'sql',
          code: `BEGIN;
SET LOCAL work_mem = '64MB'; -- Scoped ONLY to this transaction!

EXPLAIN (ANALYZE, BUFFERS)
SELECT o.region, COUNT(*), SUM(oi.price_cents)
FROM orders o
JOIN order_items oi ON oi.order_id = o.id
GROUP BY o.region;
COMMIT;`
        },
        quiz: [
          {
            id: 'q-pg-3-5',
            question: 'Which join algorithm is usually fastest when joining two huge unsorted tables (1M rows × 5M rows) on an equality key `=`?',
            options: [
              'Nested Loop without indexes',
              'Hash Join (building an in-memory hash table of the smaller table)',
              'Cartesian Cross Join',
              'Sequential Loop'
            ],
            correctIndex: 1,
            explanation: 'Hash Join runs in linear O(N + M) time on unsorted inputs when the smaller side fits in `work_mem`.'
          },
          {
            id: 'q-pg-3-6',
            question: 'In `EXPLAIN ANALYZE`, a Hash node reports `Buckets: 65536 Batches: 16 Memory Usage: 4096kB`. What does `Batches: 16` tell you?',
            options: [
              'The query used 16 CPU cores in parallel',
              'The hash table exceeded `work_mem` and spilled temporary batches onto disk',
              '16 indexes were scanned',
              'The table has 16 partitions'
            ],
            correctIndex: 1,
            explanation: '`Batches > 1` means `work_mem` wasn’t large enough to hold the hash table in RAM, forcing slower temporary disk batching.'
          }
        ],
        badgeReward: 'Join Tactician'
      },
      {
        id: 'explain-analyze-buffers',
        title: 'Mastering `EXPLAIN (ANALYZE, BUFFERS)` & `pg_stat_statements`',
        subtitle: 'Reading execution trees bottom-up, `shared hit` vs `read`, `loops` multipliers & top-N query hunting',
        chapterId: 'ch-planner',
        level: 'Advanced',
        estimatedMinutes: 9,
        playgroundType: 'explain',
        summary: 'Read `EXPLAIN (ANALYZE, BUFFERS)` output systematically from innermost child nodes up, account for `actual time * loops`, and monitor production workloads with `pg_stat_statements`.',
        realWorldScenarioTitle: 'Finding the Real Culprit Behind 80% DB CPU Usage',
        realWorldScenarioDescription: 'Everyone blamed a 3-second admin report run once a day, until `pg_stat_statements` revealed a 12ms `SELECT` running 4,000 times/second was eating 78% of total CPU time!',
        mentalModelAnalogy: '`EXPLAIN (ANALYZE, BUFFERS)` is a hospital X-ray for one query; `pg_stat_statements` is the 24/7 ICU monitor tracking which query consumes the most total DB time all day.',
        underTheHoodNotes: [
          'CRITICAL: `EXPLAIN ANALYZE` actually EXECUTES the query! Always wrap `INSERT`/`UPDATE`/`DELETE` tests in `BEGIN; EXPLAIN (ANALYZE, BUFFERS) ...; ROLLBACK;`!',
          '`actual time=0.05..0.12` is PER LOOP — always multiply by `loops=N` to see real wall-clock impact!',
          'Enable `pg_stat_statements` (`shared_preload_libraries`) and sort by `total_exec_time` to find high-frequency "death by a thousand cuts" queries.'
        ],
        keyTakeaways: [
          'Always include `BUFFERS` (`EXPLAIN (ANALYZE, BUFFERS)`) to distinguish RAM (`hit`) from disk (`read`) and temp spills.',
          'Wrap write queries in `BEGIN; ... ROLLBACK;` when testing with `EXPLAIN ANALYZE`.',
          'Use `pg_stat_statements` to prioritize optimization by total cumulative DB time, not just slowest single run.'
        ],
        codeSample: {
          title: 'Safe EXPLAIN (ANALYZE, BUFFERS) & Top Slow Queries Audit',
          description: 'Find highest total-CPU queries with pg_stat_statements',
          language: 'sql',
          code: `-- 1. Safe write inspection (rolls back changes!):
BEGIN;
EXPLAIN (ANALYZE, BUFFERS)
DELETE FROM sessions WHERE expires_at < NOW() - INTERVAL '30 days';
ROLLBACK;

-- 2. Top 10 queries burning total DB execution time:
SELECT
  calls,
  ROUND(total_exec_time::numeric, 1) AS total_ms,
  ROUND(mean_exec_time::numeric, 2) AS avg_ms,
  LEFT(query, 80) AS query_preview
FROM pg_stat_statements
ORDER BY total_exec_time DESC
LIMIT 10;`
        },
        quiz: [
          {
            id: 'q-pg-3-7',
            question: 'What happens if you run `EXPLAIN ANALYZE DELETE FROM users;` WITHOUT wrapping it in `BEGIN; ... ROLLBACK;`?',
            options: [
              'Nothing — EXPLAIN ANALYZE only simulates deletes',
              'It ACTUALLY DELETES every row in `users` and commits the deletion!',
              'Postgres asks for confirmation',
              'It runs on a read replica automatically'
            ],
            correctIndex: 1,
            explanation: '`EXPLAIN ANALYZE` genuinely executes the statement to gather real timings and buffer counts; always wrap DML in `BEGIN ... ROLLBACK`.'
          },
          {
            id: 'q-pg-3-8',
            question: 'In `EXPLAIN (ANALYZE, BUFFERS)`, a node shows `actual time=0.20..0.50 rows=3 loops=10000`. Roughly how much total time did that node spend?',
            options: ['0.5 ms', '5,000 ms (5 seconds!)', '3 ms', '10 ms'],
            correctIndex: 1,
            explanation: 'Node `actual time` is reported as an average per iteration; `0.50 ms × 10,000 loops = 5,000 ms` (5 full seconds).'
          }
        ],
        badgeReward: 'X-Ray Diagnostician'
      },
      {
        id: 'index-killer-antipatterns',
        title: 'Sargable SQL: 7 Anti-Patterns That Kill Indexes',
        subtitle: 'Avoiding functions on columns, leading `%` wildcards, implicit type casts & `OFFSET` slowdowns',
        chapterId: 'ch-planner',
        level: 'Advanced',
        estimatedMinutes: 8,
        playgroundType: 'btree',
        summary: 'Write "Sargable" (Search ARGument ABLE) predicates so B-Trees stay active, fix `%substring%` searches with `pg_trgm`, and avoid implicit cast index bypasses.',
        realWorldScenarioTitle: 'Speeding Up a Date Dashboard 400x by Unwrapping `DATE(created_at)`',
        realWorldScenarioDescription: 'A dashboard queried `WHERE DATE(created_at) = "2026-12-09"`, scanning 80M rows every load. Rewriting as a half-open range `>= "2026-12-09" AND < "2026-12-10"` used the B-Tree and dropped runtime from 9s to 2ms.',
        mentalModelAnalogy: 'Wrapping an indexed column in `DATE(created_at)` or `price * 1.1 > 100` forces Postgres to open every single envelope and do math before checking — move the math to the constant side!',
        underTheHoodNotes: [
          'Always use half-open intervals (`created_at >= $start AND created_at < $end`) instead of `BETWEEN` on timestamps (which misses `23:59:59.999` or double-counts midnight!).',
          'For `%substring%` `ILIKE` searches, install `pg_trgm` and create `USING GIN (col gin_trgm_ops)`.',
          'Implicit casts (e.g., passing an integer `123` to a `TEXT` column) force Postgres to cast the column (`col::int = 123`), disabling B-Tree lookup!'
        ],
        keyTakeaways: [
          'Keep indexed columns bare on one side of comparisons (`col >= const`, not `fn(col) = const`).',
          'Use `pg_trgm` GIN indexes for `%like%` / `ILIKE` substring searches.',
          'Always match query parameter types strictly to column types.'
        ],
        codeSample: {
          title: 'Converting Index-Killing Queries Into Sargable SQL',
          description: 'Half-open date ranges & pg_trgm for %LIKE% searches',
          language: 'sql',
          code: `-- ❌ BAD: WHERE DATE(created_at) = '2026-12-09'
-- ✅ GOOD (Sargable half-open range hits B-Tree!):
SELECT id, total_cents FROM orders
WHERE created_at >= TIMESTAMPTZ '2026-12-09 00:00:00Z'
  AND created_at <  TIMESTAMPTZ '2026-12-10 00:00:00Z';

-- ✅ Substring %search% with pg_trgm GIN index:
CREATE EXTENSION IF NOT EXISTS pg_trgm;
CREATE INDEX CONCURRENTLY idx_users_name_trgm ON users USING GIN (name gin_trgm_ops);
SELECT id, name FROM users WHERE name ILIKE '%ada%';`
        },
        quiz: [
          {
            id: 'q-pg-3-9',
            question: 'Why does `WHERE EXTRACT(YEAR FROM created_at) = 2026` ignore a standard B-Tree index on `created_at`?',
            options: [
              'B-Trees don’t support timestamps',
              'Applying a function (`EXTRACT`) to the column prevents direct sorted B-Tree range lookup unless an expression index matches it',
              '2026 is an integer',
              'Postgres forbids EXTRACT inside WHERE'
            ],
            correctIndex: 1,
            explanation: 'Non-sargable expressions wrap the indexed column; rewrite as `created_at >= "2026-01-01" AND created_at < "2027-01-01"`.'
          },
          {
            id: 'q-pg-3-10',
            question: 'Which PostgreSQL extension enables fast index-accelerated `ILIKE "%substring%"` searches?',
            options: ['pg_stat_statements', 'pg_trgm (with GIN or GiST `gin_trgm_ops`)', 'uuid-ossp', 'btree_gist'],
            correctIndex: 1,
            explanation: '`pg_trgm` splits strings into 3-character trigrams and indexes them in GIN/GiST for fast arbitrary substring matching.'
          }
        ],
        badgeReward: 'Sargable Samurai'
      }
    ]
  },

  // ==================== CHAPTER 4: COMPLEX QUERIES, WINDOWS & PGVECTOR ====================
  {
    id: 'ch-queries',
    number: 4,
    title: 'Complex Queries, CTEs, Window Functions & pgvector',
    subtitle: 'CTEs & MATERIALIZED, Recursive trees + CYCLE, Window frames, LATERAL/MERGE & pgvector AI search',
    description: 'Unlock PostgreSQL’s analytical superpowers: modular CTEs, unlimited-depth Recursive hierarchies, single-pass Window Functions, LATERAL top-N joins, atomic MERGE upserts, and Hybrid Keyword + pgvector AI search.',
    level: 'Advanced',
    iconName: 'Code2',
    color: 'from-emerald-500 to-teal-600',
    gradient: 'from-emerald-500/20 via-teal-500/10 to-transparent',
    topics: [
      {
        id: 'ctes-subqueries-materialized',
        title: 'CTEs (`WITH`), Materialization & Data-Modifying CTEs',
        subtitle: 'PG 12+ automatic inlining, `AS MATERIALIZED` fences & atomic archive-delete pipelines',
        chapterId: 'ch-queries',
        level: 'Advanced',
        estimatedMinutes: 8,
        playgroundType: 'explain',
        summary: 'Write clean multi-stage queries with Common Table Expressions, understand Postgres 12+ inlining (`NOT MATERIALIZED`) vs explicit `MATERIALIZED`, and move rows atomically with writeable CTEs.',
        realWorldScenarioTitle: 'Atomic Archive-and-Purge in One Statement',
        realWorldScenarioDescription: 'Instead of running separate SELECT, INSERT, and DELETE queries (risking race conditions if rows arrive mid-job), a single writeable CTE moved expired rows atomically into `orders_archive`.',
        mentalModelAnalogy: 'CTEs are labeled prep bowls on a kitchen counter; since Postgres 12, single-use bowls inline smoothly so filters reach right into underlying table indexes.',
        underTheHoodNotes: [
          'In Postgres 12+, non-recursive CTEs referenced only ONCE are inlined (`NOT MATERIALIZED`) automatically so outer `WHERE` filters push down to indexes.',
          'CTEs referenced multiple times default to `MATERIALIZED` (computed once into a temp structure) unless you force `NOT MATERIALIZED`.',
          'Data-modifying CTEs (`WITH moved AS (DELETE ... RETURNING *) INSERT INTO archive SELECT * FROM moved`) execute atomically in a single snapshot!'
        ],
        keyTakeaways: [
          'Use CTEs to turn nested subquery spaghetti into clear top-down stages.',
          'Control optimization fences explicitly with `AS MATERIALIZED` / `AS NOT MATERIALIZED` when needed.',
          'Use writeable CTEs (`DELETE ... RETURNING *` -> `INSERT`) for atomic row migrations.'
        ],
        codeSample: {
          title: 'Atomic Archive Move With a Data-Modifying CTE',
          description: 'Deletes & archives expired rows atomically in 1 statement',
          language: 'sql',
          code: `WITH archived_batch AS (
  DELETE FROM events
  WHERE id IN (
    SELECT id FROM events
    WHERE created_at < NOW() - INTERVAL '180 days'
    LIMIT 5000
  )
  RETURNING *
)
INSERT INTO events_archive
SELECT * FROM archived_batch;`
        },
        quiz: [
          {
            id: 'q-pg-4-1',
            question: 'How did PostgreSQL 12 change CTE (`WITH`) query optimization behavior?',
            options: [
              'CTEs were deprecated',
              'Non-recursive CTEs referenced once are now automatically inlined (`NOT MATERIALIZED`) so outer `WHERE` filters can use indexes',
              'All CTEs run on separate servers',
              'CTEs only allow SELECT statements'
            ],
            correctIndex: 1,
            explanation: 'Before PG 12, CTEs always materialized as optimization fences; PG 12+ inlines single-use non-recursive CTEs automatically while offering `AS MATERIALIZED` when desired.'
          },
          {
            id: 'q-pg-4-2',
            question: 'What happens if you use `WITH deleted AS (DELETE FROM t RETURNING *) INSERT INTO archive SELECT * FROM deleted;`?',
            options: [
              'Syntax error — DELETE cannot appear inside WITH',
              'Rows are deleted from `t` and inserted into `archive` atomically in a single statement',
              'Only half the rows are copied',
              'It requires `VACUUM FULL`'
            ],
            correctIndex: 1,
            explanation: 'PostgreSQL supports data-modifying CTEs (`INSERT`/`UPDATE`/`DELETE ... RETURNING`) executing atomically within the same snapshot.'
          }
        ],
        badgeReward: 'CTE Composer'
      },
      {
        id: 'recursive-ctes-trees',
        title: 'Recursive CTEs (`WITH RECURSIVE`) & Graph Cycle Guards',
        subtitle: 'Traversing arbitrary-depth org charts, comment trees & BOMs in 1 query with `CYCLE`',
        chapterId: 'ch-queries',
        level: 'Advanced',
        estimatedMinutes: 8,
        playgroundType: 'explain',
        summary: 'Query hierarchical trees and DAGs of unknown depth using `WITH RECURSIVE`, avoid O(N) backend loops, and protect against circular data with `depth` caps and PG 14+ `CYCLE`.',
        realWorldScenarioTitle: 'Loading an Entire 9-Level Nested Comment Tree in 3ms',
        realWorldScenarioDescription: 'Fetching nested replies previously made 9 sequential API/DB calls. A single `WITH RECURSIVE` query backed by an index on `parent_id` returned the entire sorted thread in 1 round-trip.',
        mentalModelAnalogy: 'A recursive CTE drops pebbles at the root nodes, then repeatedly asks "who points to the pebbles from the previous round?" until no new children appear.',
        underTheHoodNotes: [
          'Always index the parent pointer column (`CREATE INDEX ON nodes (parent_id)`) so each recursive step does an instant Index Scan.',
          'Prefer `UNION ALL` over `UNION` for strict trees (`UNION` builds a hash table to deduplicate every pass).',
          'PostgreSQL 14 introduced native `SEARCH BREADTH/DEPTH FIRST` and `CYCLE id SET is_cycle USING path` clauses!'
        ],
        keyTakeaways: [
          'Always create an index on `parent_id` for fast recursive traversal.',
          'Use `UNION ALL` + a `depth < max_depth` check or PG 14+ `CYCLE` clause to stop infinite loops.',
          'Use `SEARCH DEPTH FIRST BY id SET ordercol` (PG 14+) for clean pre-sorted tree rendering.'
        ],
        codeSample: {
          title: 'Cycle-Safe Recursive Category Tree (PostgreSQL 14+)',
          description: 'Walks arbitrary depth with automatic loop protection',
          language: 'sql',
          code: `WITH RECURSIVE cat_tree AS (
  SELECT id, name, parent_id, 0 AS depth
  FROM categories WHERE parent_id IS NULL
  UNION ALL
  SELECT c.id, c.name, c.parent_id, t.depth + 1
  FROM categories c
  JOIN cat_tree t ON c.parent_id = t.id
  WHERE t.depth < 15
) CYCLE id SET is_cycle USING path
SELECT id, REPEAT('  ', depth) || name AS indented_name, depth
FROM cat_tree
WHERE NOT is_cycle;`
        },
        quiz: [
          {
            id: 'q-pg-4-3',
            question: 'Why should you generally use `UNION ALL` instead of `UNION` inside a tree-traversal `WITH RECURSIVE` CTE?',
            options: [
              'UNION is illegal in recursive CTEs',
              'Tree nodes only have one parent, so `UNION ALL` skips unnecessary deduplication hashing/sorting overhead on every iteration',
              'UNION ALL prevents infinite cycles automatically',
              'UNION sorts descending'
            ],
            correctIndex: 1,
            explanation: '`UNION` deduplicates intermediate rows across iterations, adding overhead when your hierarchy has no duplicate paths (use `CYCLE` or `UNION` only for cyclic graphs).'
          },
          {
            id: 'q-pg-4-4',
            question: 'What does `CYCLE id SET is_cycle USING path` (PostgreSQL 14+) protect against?',
            options: [
              'Slow disk writes',
              'Infinite loops caused by circular parent-child references (e.g. A -> B -> A)',
              'Missing NOT NULL constraints',
              'Integer overflow'
            ],
            correctIndex: 1,
            explanation: 'The SQL-standard `CYCLE` clause tracks visited keys along the traversal path and halts cyclic branches automatically.'
          }
        ],
        badgeReward: 'Tree Climber'
      },
      {
        id: 'window-functions-frames',
        title: 'Window Functions (`OVER`) & Frame Clauses (`ROWS` vs `RANGE`)',
        subtitle: 'Top-N per group, running totals, `LAG`/`LEAD` deltas & why `RANGE` surprises ties',
        chapterId: 'ch-queries',
        level: 'Advanced',
        estimatedMinutes: 9,
        playgroundType: 'explain',
        summary: 'Compute rankings, moving averages, running balances, and previous-row comparisons without collapsing rows, and master `ROWS BETWEEN` vs default `RANGE` frames.',
        realWorldScenarioTitle: 'Computing Running Account Balances & Top-3 Products Per Category',
        realWorldScenarioDescription: 'Replacing an O(N^2) self-join ledger query with `SUM(delta) OVER (PARTITION BY account_id ORDER BY ts, id ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW)` cut runtime from 18s to 45ms.',
        mentalModelAnalogy: 'While `GROUP BY` squashes rows into one summary row per bucket, Window Functions let every row keep its seat while peeking across its partition window.',
        underTheHoodNotes: [
          'Remember SQL evaluation order: `WHERE` -> `GROUP BY` -> `HAVING` -> **Window Functions** -> `ORDER BY` -> `LIMIT`. You cannot filter a window alias in `WHERE` directly — wrap in a CTE!',
          'GOTCHA: When `ORDER BY` is inside `OVER (...)`, the default frame is `RANGE BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW` — which groups TIES together! Always specify `ROWS BETWEEN ...` for exact per-row running totals.',
          'Use `WINDOW w AS (PARTITION BY ...)` at the bottom of a query to reuse the same window spec across 4 columns cleanly.'
        ],
        keyTakeaways: [
          'Know `ROW_NUMBER()` (1,2,3) vs `RANK()` (1,1,3) vs `DENSE_RANK()` (1,1,2).',
          'Specify `ROWS BETWEEN` explicitly for running sums and N-day moving averages.',
          'Wrap window outputs in a CTE to filter `WHERE rnk <= 3` (Top-N per group).'
        ],
        codeSample: {
          title: 'Top-3 Revenue Days Per Region + Exact Running Total',
          description: 'Uses DENSE_RANK, LAG delta & strict ROWS frame',
          language: 'sql',
          code: `WITH ranked AS (
  SELECT
    region,
    day,
    revenue_cents,
    DENSE_RANK() OVER (PARTITION BY region ORDER BY revenue_cents DESC) AS rev_rank,
    SUM(revenue_cents) OVER (
      PARTITION BY region ORDER BY day
      ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW
    ) AS running_revenue,
    revenue_cents - LAG(revenue_cents) OVER (PARTITION BY region ORDER BY day) AS wow_delta
  FROM daily_sales
)
SELECT * FROM ranked WHERE rev_rank <= 3;`
        },
        quiz: [
          {
            id: 'q-pg-4-5',
            question: 'Why does `SUM(amount) OVER (ORDER BY created_at)` sometimes show identical totals for two transactions that share the exact same timestamp?',
            options: [
              'SUM() ignores duplicates',
              'The default window frame when `ORDER BY` is present is `RANGE`, which lumps peer/tied `ORDER BY` rows together — use `ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW` instead',
              'Because `GROUP BY` is missing',
              'Postgres rounds timestamps to minutes'
            ],
            correctIndex: 1,
            explanation: 'Specifying `ROWS BETWEEN ...` computes a strict physical row-by-row running sum even when timestamps tie.'
          },
          {
            id: 'q-pg-4-6',
            question: 'How do you filter rows where `ROW_NUMBER() OVER (...) <= 3` in PostgreSQL?',
            options: [
              'Put `ROW_NUMBER() OVER (...) <= 3` directly in the `WHERE` clause',
              'Put it in `HAVING`',
              'Compute the window function inside a CTE or subquery and filter `WHERE rn <= 3` in the outer query',
              'Use `ORDER BY rn <= 3`'
            ],
            correctIndex: 2,
            explanation: 'Window functions execute AFTER `WHERE`, `GROUP BY`, and `HAVING`, so filtering on a window result requires wrapping it in a CTE or derived table.'
          }
        ],
        badgeReward: 'Window Virtuoso'
      },
      {
        id: 'lateral-upsert-merge',
        title: '`JOIN LATERAL`, Atomic `UPSERT` & PostgreSQL `MERGE`',
        subtitle: 'Indexed Top-N per parent via LATERAL, race-free `ON CONFLICT` & PG 15–17 `MERGE ... RETURNING`',
        chapterId: 'ch-queries',
        level: 'Advanced',
        estimatedMinutes: 8,
        playgroundType: 'locks',
        summary: 'Fetch per-parent top-N rows cleanly with `LEFT JOIN LATERAL`, write race-free upserts with `ON CONFLICT`, and synchronize tables atomically using SQL `MERGE`.',
        realWorldScenarioTitle: 'Eliminating `23505 unique_violation` Errors in Webhook Sync Workers',
        realWorldScenarioDescription: 'Parallel webhook workers raced to insert customer metrics. Replacing check-then-insert with `INSERT ... ON CONFLICT (customer_id) DO UPDATE` dropped error rates to zero.',
        mentalModelAnalogy: '`JOIN LATERAL` is an indexed `for-each` loop inside SQL; `ON CONFLICT` / `MERGE` is an atomic turnstile handling inserts and updates in one unbreakable step.',
        underTheHoodNotes: [
          'Remember `LEFT JOIN LATERAL (...) ON true` (not `JOIN LATERAL`), or parents with 0 matching children get dropped!',
          'Note that `ON CONFLICT` still increments the `SERIAL`/`IDENTITY` sequence counter even when the conflict branch runs (`DO UPDATE`/`DO NOTHING`) — gaps in IDs are normal!',
          'PostgreSQL 15 introduced standard SQL `MERGE`, and PostgreSQL 17 added `RETURNING` support to `MERGE`!'
        ],
        keyTakeaways: [
          'Use `LEFT JOIN LATERAL (... ORDER BY ... LIMIT N) ON true` for top-N-per-user queries.',
          'Never `SELECT` then `INSERT` — use `INSERT ... ON CONFLICT DO UPDATE` (using `EXCLUDED`).',
          'Use `MERGE` (PG 15+, with `RETURNING` in PG 17+) for multi-action staging table syncs.'
        ],
        codeSample: {
          title: 'LATERAL Top-3 Per User + Atomic MERGE Sync',
          description: 'Indexed correlated subquery & multi-branch MERGE statement',
          language: 'sql',
          code: `-- 1. Latest 3 orders per active user (uses idx_orders_user_created!):
SELECT u.id, u.email, o.id AS order_id, o.total_cents
FROM users u
LEFT JOIN LATERAL (
  SELECT id, total_cents FROM orders
  WHERE user_id = u.id ORDER BY created_at DESC LIMIT 3
) o ON true;

-- 2. SQL MERGE sync from staging table:
MERGE INTO inventory AS target
USING incoming_stock AS src ON target.sku = src.sku
WHEN MATCHED AND src.qty = 0 THEN DELETE
WHEN MATCHED THEN UPDATE SET qty = src.qty, updated_at = NOW()
WHEN NOT MATCHED THEN INSERT (sku, qty) VALUES (src.sku, src.qty);`
        },
        quiz: [
          {
            id: 'q-pg-4-7',
            question: 'Why should you use `LEFT JOIN LATERAL (...) ON true` instead of inner `JOIN LATERAL (...) ON true` when fetching each user’s latest 3 orders?',
            options: [
              'Inner JOIN LATERAL is invalid syntax',
              'Inner JOIN LATERAL drops users who currently have 0 orders, whereas LEFT JOIN LATERAL preserves them with NULL order columns',
              'LEFT JOIN disables indexes',
              'Inner JOIN returns duplicate rows'
            ],
            correctIndex: 1,
            explanation: 'Just like normal JOINs, `LEFT JOIN LATERAL` retains parent rows even when the lateral subquery returns zero rows.'
          },
          {
            id: 'q-pg-4-8',
            question: 'Inside `INSERT INTO items (sku, qty) VALUES ($1, $2) ON CONFLICT (sku) DO UPDATE SET ...`, what does `EXCLUDED.qty` refer to?',
            options: [
              'The existing row’s old quantity already in the table',
              'The new incoming quantity from the conflicting VALUES row',
              'NULL always',
              'The maximum integer'
            ],
            correctIndex: 1,
            explanation: '`EXCLUDED` is Postgres’s special table alias representing the proposed row that conflicted with the unique index.'
          }
        ],
        badgeReward: 'Atomic Syncer'
      },
      {
        id: 'fts-pgvector-hybrid-search',
        title: 'Full-Text Search (`tsvector`) + `pgvector` AI Hybrid Search',
        subtitle: 'Stemmed keyword ranking, HNSW vector indexes, ACL-safe RAG & Reciprocal Rank Fusion',
        chapterId: 'ch-queries',
        level: 'Advanced',
        estimatedMinutes: 9,
        playgroundType: 'btree',
        summary: 'Combine PostgreSQL’s built-in `tsvector` + GIN keyword search with `pgvector` HNSW semantic embeddings for ACID-compliant Hybrid RAG search in one database.',
        realWorldScenarioTitle: 'Replacing a Separate Vector SaaS With One Postgres Hybrid Query',
        realWorldScenarioDescription: 'A SaaS team’s external vector DB leaked deleted docs and ignored tenant permissions. Moving embeddings to `pgvector` (`halfvec` / `vector` + HNSW) inside Postgres unified permissions, transactions, and keyword + semantic ranking.',
        mentalModelAnalogy: '`tsvector` is a precision librarian matching exact part numbers and stems; `pgvector` HNSW is a mind-reading assistant matching meaning even when exact words differ. Hybrid Search fuses both!',
        underTheHoodNotes: [
          'Always use `GENERATED ALWAYS AS (...) STORED` for `tsvector` columns with `setweight` (Title = `A`, Body = `B`) and index with `GIN`.',
          'In `pgvector`, prefer `HNSW` indexes (`vector_cosine_ops` `<=>` or `vector_ip_ops` `<#>`) over `IVFFlat`, and consider `halfvec` (16-bit float) to cut embedding RAM by 50%!',
          'Note: Post-filtering (`WHERE tenant_id = $1`) inside an HNSW index scan can return fewer than `LIMIT 10` if `hnsw.iterative_scan` (pgvector 0.8+) isn’t enabled or tenant is tiny!'
        ],
        keyTakeaways: [
          'Use `GENERATED ALWAYS AS (to_tsvector(...)) STORED` + GIN + `websearch_to_tsquery` for keyword search.',
          'Use `pgvector` with `HNSW` (`halfvec` for 50% memory savings) for AI semantic search inside ACID transactions.',
          'Combine Keyword + Vector ranks via Reciprocal Rank Fusion (RRF) for best RAG accuracy.'
        ],
        codeSample: {
          title: 'Generated tsvector + pgvector HNSW Hybrid Search',
          description: 'Full-text + AI semantic search inside one tenant-safe query',
          language: 'sql',
          code: `CREATE EXTENSION IF NOT EXISTS vector;

ALTER TABLE kb_articles ADD COLUMN fts TSVECTOR GENERATED ALWAYS AS (
  setweight(to_tsvector('english', COALESCE(title, '')), 'A') ||
  setweight(to_tsvector('english', COALESCE(body, '')), 'B')
) STORED;

CREATE INDEX CONCURRENTLY idx_kb_fts ON kb_articles USING GIN (fts);
CREATE INDEX CONCURRENTLY idx_kb_vec ON kb_articles USING hnsw (embedding vector_cosine_ops);

-- Semantic top-10 scoped to tenant:
SELECT id, title, 1 - (embedding <=> $1::vector) AS similarity
FROM kb_articles
WHERE tenant_id = $2
ORDER BY embedding <=> $1::vector
LIMIT 10;`
        },
        quiz: [
          {
            id: 'q-pg-4-9',
            question: 'Why does Hybrid Search (combining `tsvector` keyword search + `pgvector` semantic similarity) outperform vector search alone?',
            options: [
              'Vector search cannot run in SQL',
              'Vectors excel at conceptual synonyms, while `tsvector` catches exact error codes, SKUs, and proper nouns that embeddings often blur',
              'tsvector makes embeddings 10x larger',
              'GIN indexes replace HNSW'
            ],
            correctIndex: 1,
            explanation: 'Pure semantic embeddings struggle with exact IDs (`ERR_504` or SKU numbers); fusing keyword + vector scores gives high precision on both.'
          },
          {
            id: 'q-pg-4-10',
            question: 'Which `pgvector` index type generally offers superior query speed/recall without requiring an initial data-training step on an empty table?',
            options: ['BRIN', 'HNSW', 'IVFFlat', 'Hash'],
            correctIndex: 1,
            explanation: 'HNSW builds a navigable multi-layer graph incrementally on insert and achieves higher recall/latency than IVFFlat without manual list retraining.'
          }
        ],
        badgeReward: 'AI Search Engineer'
      }
    ]
  },

  // ==================== CHAPTER 5: SCALE-OUT, PARTITIONING & POOLING ====================
  {
    id: 'ch-scale',
    number: 5,
    title: 'Scale-Out: Partitioning, Locking, Replication & PgBouncer',
    subtitle: 'Declarative partitioning & pruning, SKIP LOCKED queues, PgBouncer pooling, replication & zero-downtime DDL',
    description: 'Operate PostgreSQL calmly at massive scale. Slice multi-billion-row tables via Partitioning, build deadlock-free SKIP LOCKED queues, multiplex 5,000 clients via PgBouncer, scale reads with replicas, and migrate schemas with zero downtime.',
    level: 'Master',
    iconName: 'Server',
    color: 'from-violet-500 to-purple-600',
    gradient: 'from-violet-500/20 via-purple-500/10 to-transparent',
    topics: [
      {
        id: 'declarative-partitioning-pruning',
        title: 'Declarative Partitioning & Partition Pruning',
        subtitle: 'RANGE/LIST/HASH slices, PK partition-key rules, keeping hot indexes in RAM & 2ms drops',
        chapterId: 'ch-scale',
        level: 'Master',
        estimatedMinutes: 9,
        playgroundType: 'pool',
        summary: 'Scale massive tables past 100GB+ with Declarative Partitioning, ensure Partition Pruning triggers in `EXPLAIN`, and retire old slices in milliseconds with `DETACH CONCURRENTLY` + `DROP TABLE`.',
        realWorldScenarioTitle: 'Replacing 6-Hour Purge Jobs With 2ms Partition Drops',
        realWorldScenarioDescription: 'Purging 90-day-old telemetry rows via `DELETE` overwhelmed autovacuum and bloated disk by 200GB. Switching to monthly `RANGE` partitions made retention cleanup an instant 2ms `DROP TABLE`.',
        mentalModelAnalogy: 'Partitioning splits one giant 2,000-page binder into 24 sleek monthly folders: queries open only December, and retiring last year’s folder is tossing one folder instead of erasing millions of lines.',
        underTheHoodNotes: [
          'Every `PRIMARY KEY` and `UNIQUE` constraint on a partitioned table MUST include all partition key columns (e.g. `PRIMARY KEY (id, created_at)`).',
          'Queries MUST include a sargable filter on the partition key (`created_at >= ...`) so the planner prunes irrelevant partitions (`Subplans Removed`).',
          'Use `ALTER TABLE ... DETACH PARTITION ... CONCURRENTLY` (PG 14+) before dropping old partitions to avoid blocking live queries.'
        ],
        keyTakeaways: [
          'Consider partitioning once tables grow past ~50–100GB or require bulk time-based retention drops.',
          'Always include the partition key in `PRIMARY KEY` / `UNIQUE` definitions and hot `WHERE` clauses.',
          'Never delete millions of rows in a partitioned table when you can `DETACH CONCURRENTLY` + `DROP TABLE`.'
        ],
        codeSample: {
          title: 'Monthly Declarative Range Partitioning & Online Detach',
          description: 'Keeps current month B-Trees hot in RAM & drops old data in 2ms',
          language: 'sql',
          code: `CREATE TABLE events (
  id BIGINT GENERATED ALWAYS AS IDENTITY,
  created_at TIMESTAMPTZ NOT NULL,
  event_type TEXT NOT NULL,
  PRIMARY KEY (id, created_at)
) PARTITION BY RANGE (created_at);

CREATE TABLE events_2026_12 PARTITION OF events
  FOR VALUES FROM ('2026-12-01Z') TO ('2027-01-01Z');

-- Online retention cleanup (zero long locks, zero dead tuples!):
ALTER TABLE events DETACH PARTITION events_2025_12 CONCURRENTLY;
DROP TABLE events_2025_12;`
        },
        quiz: [
          {
            id: 'q-pg-5-1',
            question: 'Why MUST the partition key (`created_at`) be included in the `PRIMARY KEY (id, created_at)` of a partitioned table?',
            options: [
              'Postgres forbids BIGINT alone',
              'Each partition maintains its own local unique index, so global uniqueness can only be enforced locally if the partition key is part of the key',
              'It makes BRIN unnecessary',
              'JSONB requires composite keys'
            ],
            correctIndex: 1,
            explanation: 'Because PostgreSQL indexes each partition independently, a global unique constraint across partitions can only be guaranteed if the partition key is included.'
          },
          {
            id: 'q-pg-5-2',
            question: 'What happens if you query a `created_at`-partitioned table with `WHERE id = 99812` WITHOUT specifying `created_at`?',
            options: [
              'Postgres errors immediately',
              'Partition Pruning cannot occur — Postgres must scan ALL partitions to find `id = 99812`',
              'Postgres checks only the newest partition',
              'It converts to a Hash Join'
            ],
            correctIndex: 1,
            explanation: 'Without a filter on the partition key (or encoded timestamp in UUIDv7), the planner cannot prune partitions and scans every child table.'
          }
        ],
        badgeReward: 'Partition Strategist'
      },
      {
        id: 'locks-deadlocks-skip-locked',
        title: 'Locks, Deadlocks & `FOR UPDATE SKIP LOCKED` Queues',
        subtitle: 'Lock hierarchy queues, diagnosing `pg_blocking_pids`, sorted deadlock prevention & SQL job queues',
        chapterId: 'ch-scale',
        level: 'Master',
        estimatedMinutes: 9,
        playgroundType: 'locks',
        summary: 'Navigate PostgreSQL’s 8 table lock modes, prevent lock-queue outages with `lock_timeout`, eliminate multi-row deadlocks by sorting lock order, and build lock-free worker queues using `SKIP LOCKED`.',
        realWorldScenarioTitle: 'Building a 5,000-Jobs/Sec Background Queue Inside Postgres',
        realWorldScenarioDescription: 'Workers polling a `jobs` table blocked each other waiting on row #1. Adding `FOR UPDATE SKIP LOCKED` inside an atomic `UPDATE ... RETURNING` let 50 workers claim distinct jobs with zero lock contention.',
        mentalModelAnalogy: '`SKIP LOCKED` is a ticket counter where workers skip any ticket already held by a coworker and grab the next free one immediately — zero waiting in line.',
        underTheHoodNotes: [
          'Lock Queue Trap: An `ACCESS EXCLUSIVE` DDL lock waiting behind 1 slow `SELECT` immediately blocks ALL *subsequent* `SELECT`s and `INSERT`s behind it!',
          'Prevent deadlocks (`40P01`) when transferring between two rows (`from_id`, `to_id`) by ALWAYS locking rows in deterministic sorted order (`ORDER BY id ASC`)!',
          'Inspect live blockers instantly with: `SELECT pid, pg_blocking_pids(pid), wait_event, query FROM pg_stat_activity WHERE wait_event_type = "Lock";`.'
        ],
        keyTakeaways: [
          'Always set `lock_timeout` before DDL so waiting locks fail fast instead of blocking app reads.',
          'Always acquire multi-row locks in deterministic sorted PK order to make deadlocks impossible.',
          'Use `FOR UPDATE SKIP LOCKED` + partial pending index for high-throughput Postgres job queues.'
        ],
        codeSample: {
          title: 'Concurrent SKIP LOCKED Job Claim + Blocker Diagnostic Query',
          description: 'Zero-wait worker claim & instant lock-blocker inspection',
          language: 'sql',
          code: `-- 1. Atomic concurrent worker claim (zero contention!):
WITH next_job AS (
  SELECT id FROM jobs
  WHERE status = 'pending' AND run_at <= NOW()
  ORDER BY run_at ASC
  LIMIT 1
  FOR UPDATE SKIP LOCKED
)
UPDATE jobs j SET status = 'running', started_at = NOW()
FROM next_job nj WHERE j.id = nj.id
RETURNING j.*;

-- 2. Find exactly which PID is blocking queries right now:
SELECT pid, pg_blocking_pids(pid) AS blocked_by, state, LEFT(query, 70)
FROM pg_stat_activity WHERE cardinality(pg_blocking_pids(pid)) > 0;`
        },
        quiz: [
          {
            id: 'q-pg-5-3',
            question: 'How does `SELECT ... FOR UPDATE SKIP LOCKED` help build a concurrent job queue in PostgreSQL?',
            options: [
              'It disables transactions completely',
              'Each worker skips rows already locked by other workers and immediately claims the next available unlocked row without blocking',
              'It deletes locked rows',
              'It runs VACUUM on every job'
            ],
            correctIndex: 1,
            explanation: '`SKIP LOCKED` prevents worker serialization by skipping in-flight rows locked by peer transactions.'
          },
          {
            id: 'q-pg-5-4',
            question: 'How do you guarantee two concurrent wallet transfer transactions (A->B and B->A) NEVER deadlock?',
            options: [
              'Use `READ UNCOMMITTED`',
              'Always lock both account rows in deterministic sorted ID order (`WHERE id IN ($1, $2) ORDER BY id ASC FOR UPDATE`)',
              'Disable FOREIGN KEYs',
              'Increase `max_connections`'
            ],
            correctIndex: 1,
            explanation: 'Acquiring locks in a global canonical order (smallest `id` first) eliminates circular lock-wait cycles, preventing deadlocks.'
          }
        ],
        badgeReward: 'Lock & Queue Ninja'
      },
      {
        id: 'pgbouncer-connection-pooling',
        title: 'PgBouncer & Transaction Connection Pooling',
        subtitle: 'Process-per-connection limits, multiplexing 5,000 clients onto 30 backends & `SET LOCAL` hygiene',
        chapterId: 'ch-scale',
        level: 'Master',
        estimatedMinutes: 8,
        playgroundType: 'pool',
        summary: 'Understand why PostgreSQL’s process-per-connection model chokes at 1,000+ connections and deploy PgBouncer in `transaction` pooling mode without hitting session-state bugs.',
        realWorldScenarioTitle: 'Surviving a Serverless Traffic Spike From 10 to 800 Containers',
        realWorldScenarioDescription: 'Auto-scaling API pods opened 3,200 connections, exhausting `max_connections` and thrashing CPU. Putting PgBouncer (`transaction` mode, pool size 40) in front dropped DB CPU from 98% to 22%!',
        mentalModelAnalogy: 'PgBouncer is a sharp maître d’: 2,000 guests hold client connections while 30 active kitchen burners (Postgres backends) swap in only for the 3 milliseconds a transaction runs.',
        underTheHoodNotes: [
          'Pool modes: `session` (returns backend on disconnect — doesn’t multiplex!), `transaction` (returns backend on COMMIT/ROLLBACK — massive scaling!), `statement` (rare, no multi-statement Tx).',
          'In `transaction` pooling, NEVER rely on session state across transactions (`SET TIME ZONE`, `PREPARE`, `TEMP TABLE`, `LISTEN/NOTIFY`) — use `SET LOCAL` inside `BEGIN ... COMMIT`!',
          'PgBouncer 1.21+ added `max_prepared_statements` support so modern ORMs/drivers work seamlessly in `transaction` mode!'
        ],
        keyTakeaways: [
          'Keep active PostgreSQL backend connections small (~2–4× CPU cores) via PgBouncer `transaction` pooling.',
          'Use `SET LOCAL` instead of session-level `SET` in transaction-pooled environments.',
          'Route `LISTEN/NOTIFY` or long session tools through a direct/session-pooled connection.'
        ],
        codeSample: {
          title: 'Production PgBouncer INI + Transaction-Safe Session Vars',
          description: 'Multiplex 5,000 clients cleanly onto 32 PostgreSQL backends',
          language: 'ini',
          code: `; /etc/pgbouncer/pgbouncer.ini
[pgbouncer]
pool_mode = transaction
max_client_conn = 5000
default_pool_size = 32
reserve_pool_size = 8
max_prepared_statements = 200 ; Supported in PgBouncer 1.21+!

; Inside app transactions (safe for RLS / timeouts under transaction pooling!):
; BEGIN;
; SET LOCAL app.current_tenant_id = '42';
; SET LOCAL statement_timeout = '5s';
; SELECT * FROM invoices;
; COMMIT;`
        },
        quiz: [
          {
            id: 'q-pg-5-5',
            question: 'Why does raising `max_connections = 3000` directly on PostgreSQL usually HURT performance instead of helping?',
            options: [
              'Postgres stops using indexes above 500 connections',
              'Each Postgres connection is an OS process consuming ~5–10MB RAM + OS context-switch and lock-array contention; pooling at 20–60 backends is faster',
              'TCP ports max out at 1,000',
              'B-Trees only support 100 readers'
            ],
            correctIndex: 1,
            explanation: 'PostgreSQL uses a process-per-connection architecture; thousands of active/idle processes waste RAM and thrash CPU caches compared to multiplexing via PgBouncer.'
          },
          {
            id: 'q-pg-5-6',
            question: 'When using PgBouncer in `pool_mode = transaction`, how should you set a per-tenant variable (e.g. for Row-Level Security)?',
            options: [
              'Run `SET app.tenant_id = 42` once at app boot',
              'Run `SET LOCAL app.tenant_id = 42` inside each `BEGIN ... COMMIT` transaction block',
              'Disable RLS',
              'Use `VACUUM`'
            ],
            correctIndex: 1,
            explanation: 'In transaction pooling, different users’ transactions share the same backend connection sequentially — `SET LOCAL` resets automatically at transaction end so tenant state never leaks!'
          }
        ],
        badgeReward: 'Pool Multiplexer'
      },
      {
        id: 'streaming-logical-replication',
        title: 'Physical Streaming vs Logical Replication & Read Replicas',
        subtitle: 'Read scaling, sync vs async RPO, zero-downtime upgrades via Logical CDC & `max_slot_wal_keep_size`',
        chapterId: 'ch-scale',
        level: 'Master',
        estimatedMinutes: 8,
        playgroundType: 'pool',
        summary: 'Scale read traffic and HA with Physical Streaming Replicas, perform zero-downtime major Postgres upgrades or Kafka CDC using Logical Replication, and guard against runaway replication slots.',
        realWorldScenarioTitle: 'Upgrading PostgreSQL 14 -> 17 With Under 10 Seconds of Cutover',
        realWorldScenarioDescription: 'An in-place dump/restore would have required 4 hours of downtime. Streaming changes via Logical Replication to a fresh PG 17 cluster synced 2TB online and cut over in 6 seconds!',
        mentalModelAnalogy: 'Physical Replication is a photocopier cloning every disk byte for HA/read scaling; Logical Replication is a live newsletter publishing table row changes across versions or to Kafka.',
        underTheHoodNotes: [
          'Physical replicas are read-only whole-cluster clones (same major PG version & architecture). Logical replication (`PUBLICATION`/`SUBSCRIPTION`) works across major versions and selective tables!',
          'Always account for **replication lag**: right after a user updates their profile (`POST`), route their immediate `GET` to the Primary (not an async Read Replica) to prevent stale UI!',
          'ALWAYS configure `max_slot_wal_keep_size` so a crashed replica/Debezium consumer holding an inactive slot cannot fill primary disk with un-recycled `pg_wal`!'
        ],
        keyTakeaways: [
          'Use Physical Streaming Replicas for High Availability failover and offloading analytics/read traffic.',
          'Use Logical Replication (`PUBLICATION`/`SUBSCRIPTION`) for zero-downtime major version upgrades and CDC.',
          'Always set `max_slot_wal_keep_size` to protect the primary disk from stalled replication slots.'
        ],
        codeSample: {
          title: 'Logical Publication + Primary Disk Slot Guard',
          description: 'Safe CDC / cross-version replication with WAL disk cap',
          language: 'sql',
          code: `-- 1. Protect primary disk from dead consumers/replicas:
ALTER SYSTEM SET max_slot_wal_keep_size = '20GB';
SELECT pg_reload_conf();

-- 2. On source Primary: publish specific tables
CREATE PUBLICATION analytics_pub FOR TABLE orders, users;

-- 3. On target PG 17 / analytics DB:
CREATE SUBSCRIPTION analytics_sub
  CONNECTION 'host=primary.internal dbname=app user=repl password=...'
  PUBLICATION analytics_pub;`
        },
        quiz: [
          {
            id: 'q-pg-5-7',
            question: 'Which PostgreSQL replication mode lets you stream ONLY two tables (`orders`, `users`) from Postgres 14 to Postgres 17 for a zero-downtime major upgrade?',
            options: [
              'Physical Streaming Replication',
              'Logical Replication (`CREATE PUBLICATION` / `CREATE SUBSCRIPTION`)',
              'BRIN Replication',
              'pg_dumpall'
            ],
            correctIndex: 1,
            explanation: 'Physical replication requires identical major versions and clones the entire cluster; Logical Replication decodes WAL into table-level changes across major versions.'
          },
          {
            id: 'q-pg-5-8',
            question: 'Why is `max_slot_wal_keep_size` a lifesaving setting when using replication slots or Debezium CDC?',
            options: [
              'It doubles read replica query speed',
              'It stops an inactive/crashed slot consumer from forcing the primary to retain infinite `pg_wal` files until the disk hits 100% and crashes',
              'It encrypts WAL segments',
              'It disables replication lag'
            ],
            correctIndex: 1,
            explanation: 'Without a cap, an abandoned replication slot blocks WAL recycling indefinitely until the primary server runs out of disk space.'
          }
        ],
        badgeReward: 'Replication Captain'
      },
      {
        id: 'zero-downtime-migrations',
        title: 'Zero-Downtime Schema Migrations Playbook',
        subtitle: '`lock_timeout`, PG 11+ O(1) defaults, `NOT VALID` constraints & Expand-Contract column renames',
        chapterId: 'ch-scale',
        level: 'Master',
        estimatedMinutes: 8,
        playgroundType: 'locks',
        summary: 'Deploy schema changes safely alongside live traffic using `lock_timeout`, instant metadata defaults, two-phase `NOT VALID` + `VALIDATE CONSTRAINT`, batched backfills, and Expand-Contract renames.',
        realWorldScenarioTitle: 'Deploying 400 Schema Migrations a Year With Zero Downtime',
        realWorldScenarioDescription: 'Adding a `FOREIGN KEY` on a 60M-row table previously stalled production. Adopting `lock_timeout = "2s"` + `ADD CONSTRAINT ... NOT VALID` + `VALIDATE CONSTRAINT` made every migration invisible to users.',
        mentalModelAnalogy: 'Zero-downtime migrations change airplane tires mid-flight by adding the new column first (Expand), dual-writing and backfilling gently, switching code, and dropping the old column last (Contract).',
        underTheHoodNotes: [
          'Since PostgreSQL 11, `ALTER TABLE ADD COLUMN col INT NOT NULL DEFAULT 0` is an instant O(1) metadata operation — EXCEPT if the default is volatile like `DEFAULT random()` or `clock_timestamp()`!',
          '`NOT VALID` skips scanning existing rows during `ACCESS EXCLUSIVE` (<5ms!), then `VALIDATE CONSTRAINT` checks historical rows under a non-blocking `SHARE UPDATE EXCLUSIVE` lock!',
          'Never run unbatched `UPDATE big_table SET new_col = old_col;` — backfill in chunks of 2,000–5,000 rows with brief pauses so autovacuum and replication keep up!'
        ],
        keyTakeaways: [
          'Prefix every migration with `SET lock_timeout = "2s";` and retry cleanly if busy.',
          'Add `CHECK` and `FOREIGN KEY` constraints in two steps: `NOT VALID`, then `VALIDATE CONSTRAINT`.',
          'Never rename or drop columns in-place during rolling deploys — use Expand-and-Contract.'
        ],
        codeSample: {
          title: 'Two-Phase Zero-Lock Constraint & Safe Migration Template',
          description: 'Enforces new constraints instantly without blocking reads or writes',
          language: 'sql',
          code: `SET lock_timeout = '2s';
SET statement_timeout = '10s';

-- 1. Instant metadata ADD COLUMN with constant default (PG 11+):
ALTER TABLE orders ADD COLUMN IF NOT EXISTS currency TEXT NOT NULL DEFAULT 'USD';

-- 2. Add CHECK/FK constraint WITHOUT full table scan lock:
ALTER TABLE orders
  ADD CONSTRAINT chk_orders_total_nonneg CHECK (total_cents >= 0) NOT VALID;

-- 3. Validate historical rows online without blocking reads or writes:
ALTER TABLE orders VALIDATE CONSTRAINT chk_orders_total_nonneg;`
        },
        quiz: [
          {
            id: 'q-pg-5-9',
            question: 'How does adding a `CHECK` or `FOREIGN KEY` constraint with `NOT VALID` followed by `VALIDATE CONSTRAINT` prevent production downtime?',
            options: [
              'It skips checking constraints forever',
              '`ADD ... NOT VALID` takes a brief <5ms lock to enforce the rule on new writes, while `VALIDATE CONSTRAINT` scans existing rows under a weaker lock that allows concurrent reads and writes',
              'It disables MVCC temporarily',
              'It forces a table rewrite'
            ],
            correctIndex: 1,
            explanation: 'Splitting constraint creation into metadata registration (`NOT VALID`) + online validation (`VALIDATE CONSTRAINT`) avoids holding an `ACCESS EXCLUSIVE` lock during a full table scan.'
          },
          {
            id: 'q-pg-5-10',
            question: 'In PostgreSQL 11+, when does `ALTER TABLE t ADD COLUMN c ... DEFAULT ...` still rewrite the entire table instead of finishing instantaneously?',
            options: [
              'When `DEFAULT 0` or `DEFAULT "USD"` is used',
              'When the `DEFAULT` expression is volatile (such as `DEFAULT random()` or `DEFAULT uuid_generate_v4()` per existing row)',
              'When the column is `TEXT`',
              'When `NOT NULL` is included'
            ],
            correctIndex: 1,
            explanation: 'Constant or transaction-stable defaults (`DEFAULT 0`, `DEFAULT false`, `DEFAULT NOW()`) are stored in metadata in O(1); volatile defaults that evaluate differently per row still require a full rewrite.'
          }
        ],
        badgeReward: 'Zero-Downtime DBA'
      }
    ]
  }
];

export function getAllTopics(): Topic[] {
  return chapters.flatMap((c) => c.topics);
}

export function getTopicById(topicId: string): { topic: Topic; chapter: Chapter } | undefined {
  for (const chapter of chapters) {
    const topic = chapter.topics.find((t) => t.id === topicId);
    if (topic) {
      return { topic, chapter };
    }
  }
  return undefined;
}
