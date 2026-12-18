import { VisualStory } from '../types';

export const visualStories: Record<string, VisualStory> = {
  // ==================== CHAPTER 1: SQL FOUNDATIONS, STORAGE & MVCC ====================
  'sql-modeling-joins-constraints': {
    title: 'The Sticky-Note Shoebox vs The Ironclad Ledger 📒',
    emoji: '📒',
    tagline: 'Why trusting "our backend JS validates emails" without SQL constraints ends in orphan invoices and duplicate accounts.',
    storyScenario: 'Imagine running a bank using loose sticky notes in a shoebox: nothing stops Bob from writing two accounts with the same email, an order for customer_id=-999, or a negative bank balance! PostgreSQL constraints (PRIMARY KEY, FOREIGN KEY, UNIQUE, CHECK, NOT NULL) are the strict bouncers at the vault door — even if 4 different apps write to your database, invalid data NEVER gets past the threshold.',
    theProblemWithoutIt: {
      codeSnippet: `-- ❌ THE WILD-WEST SHOEBOX TABLE:
CREATE TABLE orders (
  id INT,
  user_id INT,          -- No FOREIGN KEY! Points to deleted users!
  total_cents INT,      -- Negative -$500 order? Sure, why not!
  status TEXT           -- "shiped", "SHIPPED", "bananas" all accepted!
);`,
      description: 'Without relational constraints, app bugs, race conditions, and manual scripts silently corrupt foreign keys, duplicate records, and leave negative prices in production.'
    },
    theSolution: {
      codeSnippet: `-- ✅ IRONCLAD RELATIONAL CONSTRAINTS:
CREATE TABLE orders (
  id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  user_id BIGINT NOT NULL REFERENCES users(id) ON DELETE RESTRICT,
  total_cents INT NOT NULL CHECK (total_cents >= 0),
  status TEXT NOT NULL CHECK (status IN ('pending', 'paid', 'shipped'))
);`,
      description: 'Let Postgres enforce data integrity atomically at the storage engine level using IDENTITY keys, FOREIGN KEYs, NOT NULL, and CHECK constraints.'
    },
    visualSteps: [
      { label: 'Model Entities', sublabel: 'users 1:N orders with clean FKs', accent: 'cyan' },
      { label: 'Enforce CHECKs', sublabel: 'total_cents >= 0 guaranteed by DB', accent: 'purple' },
      { label: 'Pick INNER vs LEFT JOIN', sublabel: 'Keep unmatched rows with LEFT JOIN', accent: 'amber' },
      { label: 'Zero Orphan Data', sublabel: 'Every app obeys one truth', accent: 'emerald' }
    ],
    realLifeExamples: [
      { icon: '🚧', title: 'Height Limit Bar', desc: 'CHECK constraints stop bad data at the gate before it ever enters the table.' },
      { icon: '🔗', title: 'Passport & Visa Link', desc: 'FOREIGN KEY guarantees an order cannot belong to a non-existent user.' },
      { icon: '🆔', title: 'GENERATED ALWAYS AS IDENTITY', desc: 'Modern SQL-standard auto-incrementing keys — cleaner than legacy SERIAL.' },
      { icon: '🤝', title: 'INNER vs LEFT JOIN', desc: 'INNER JOIN drops users with 0 orders; LEFT JOIN keeps them with NULL order fields.' }
    ],
    teachingTakeaway: 'Application validation is polite advice; PostgreSQL constraints are the law. Always model PRIMARY KEY, FOREIGN KEY, NOT NULL, UNIQUE, and CHECK constraints in SQL.'
  },

  'pages-tuples-toast': {
    title: 'The 8KB Filing Cabinet & The Giant Poster Tube (TOAST) 📦',
    emoji: '📦',
    tagline: 'How PostgreSQL packs rows onto 8KB disk pages and quietly banishes huge 5MB JSON blobs to TOAST.',
    storyScenario: 'Postgres stores every table as a stack of numbered 8KB (8,192-byte) filing folders called Pages. Small columns like `id` and `price` sit neatly inside the folder. But what happens when you stuff a 2MB blog post or JSON document into a row? It won’t fit in an 8KB folder! So Postgres rolls it up, compresses it, slices it into chunks inside a side-table called TOAST (The Oversized-Attribute Storage Technique), and leaves a tiny 18-byte claim pointer behind!',
    theProblemWithoutIt: {
      codeSnippet: `-- ❌ SELECT * DRAGGING GIANT TOAST BLOBS ON EVERY LIST CALL:
SELECT * FROM articles ORDER BY created_at DESC LIMIT 50;
-- Fetches huge 500KB 'body_html' & 'raw_json' columns from TOAST side-tables
-- just to render a title list!`,
      description: 'Running `SELECT *` on tables with wide text/JSONB columns forces extra disk reads into TOAST tables and bloats network/RAM buffers.'
    },
    theSolution: {
      codeSnippet: `-- ✅ COLUMN PROJECTION + ALIGNMENT-SMART SCHEMA:
SELECT id, title, published_at FROM articles ORDER BY created_at DESC LIMIT 50;
-- Never touches TOAST! Reads compact 8KB heap pages straight from shared_buffers!`,
      description: 'Project only the columns you need so Postgres skips TOAST decompression entirely, and keep hot narrow columns compact inside 8KB pages.'
    },
    visualSteps: [
      { label: '8KB Heap Page', sublabel: 'Line pointers at top, tuples at bottom', accent: 'cyan' },
      { label: 'Tuple Header (23B)', sublabel: 'Stores xmin, xmax, ctid & null bitmap', accent: 'purple' },
      { label: 'Row > ~2KB? TOAST!', sublabel: 'LZ4/pglz compressed into pg_toast table', accent: 'amber' },
      { label: 'Fast Narrow Scans', sublabel: 'Skip SELECT * to avoid TOAST I/O', accent: 'emerald' }
    ],
    realLifeExamples: [
      { icon: '📁', title: '8KB Manila Folder', desc: 'Every page holds ~80–150 compact rows, tracked by a page offset (`ctid` like `(0, 14)`).' },
      { icon: '🗞️', title: 'Rolled Blueprint Tube', desc: 'TOAST stores giant JSON/text separately so your main index pages stay skinny and fast.' },
      { icon: '🗜️', title: 'LZ4 Compression', desc: 'PostgreSQL 14+ supports ultra-fast LZ4 TOAST compression (`ALTER TABLE ... SET COMPRESSION lz4`).' },
      { icon: '⚖️', title: 'Column Packing', desc: 'Putting BIGINT/TIMESTAMPTZ before INT/BOOLEAN avoids CPU alignment padding waste.' }
    ],
    teachingTakeaway: 'Postgres stores tuples in 8KB pages and moves >2KB values to TOAST. Always avoid `SELECT *` on tables with large text/JSONB columns so hot queries skip TOAST.'
  },

  'mvcc-snapshots-isolation': {
    title: 'The Time-Traveling Photographer & The Ghost Rows 👻',
    emoji: '👻',
    tagline: 'Why PostgreSQL UPDATEs never overwrite data in-place — and why readers NEVER block writers!',
    storyScenario: 'In old databases, if Bob ran a 10-second `SELECT SUM(balance)` report, Alice trying to `UPDATE` one row froze waiting for Bob’s lock! Postgres solves this with MVCC (Multi-Version Concurrency Control): an `UPDATE` does NOT erase the old row! It stamps the old row with an expiry `xmax` ("dead after tx #500") and writes a brand-new row version with `xmin = 501`. Bob’s transaction takes a photographic snapshot at tx #499 and calmly reads the old version with ZERO locks!',
    theProblemWithoutIt: {
      codeSnippet: `-- ❌ THINKING UPDATE OVERWRITES IN PLACE:
-- Running 1,000,000 blind UPDATEs on a single hot counter row:
UPDATE page_views SET count = count + 1 WHERE id = 1;
-- Creates 1,000,000 dead row versions (bloat!) on disk in minutes!`,
      description: 'Because every PostgreSQL UPDATE is actually DELETE + INSERT under the hood, high-frequency hot-row updates generate massive dead-tuple bloat unless batched or HOT-updated.'
    },
    theSolution: {
      codeSnippet: `-- ✅ UNDERSTANDING xmin / xmax & HOT UPDATES:
-- Inspect hidden MVCC system columns on any table:
SELECT xmin, xmax, ctid, balance FROM accounts WHERE id = 42;
-- Tip: Keep fillfactor=80 on heavy-UPDATE tables so new versions fit on the SAME 8KB page (HOT Update)!`,
      description: 'MVCC gives every transaction a consistent snapshot without read-locks; tuning `fillfactor` enables Heap-Only Tuple (HOT) updates that avoid updating indexes.'
    },
    visualSteps: [
      { label: 'Old Tuple Version', sublabel: 'xmin=100, xmax=0 (Visible to all)', accent: 'cyan' },
      { label: 'Tx #501 Runs UPDATE', sublabel: 'Sets old xmax=501; writes new tuple xmin=501', accent: 'amber' },
      { label: 'Concurrent Snapshot', sublabel: 'Tx #499 sees old row; Tx #502 sees new', accent: 'purple' },
      { label: 'Zero Read Blocking', sublabel: 'Readers never block writers (and vice versa)', accent: 'emerald' }
    ],
    realLifeExamples: [
      { icon: '📸', title: 'Consistent Snapshot', desc: 'Your `BEGIN` starts a time-stamped snapshot; edits committed later don’t photobomb your report.' },
      { icon: '📝', title: 'Append-Only Ledger', desc: 'Instead of scribbling over old ink, accountants strike out the old line (`xmax`) and write a new line (`xmin`).' },
      { icon: '🔥', title: 'HOT Updates (Heap-Only)', desc: 'If no indexed column changed AND there is free space on the 8KB page, Postgres skips index updates completely!' },
      { icon: '👻', title: 'Dead Tuples', desc: 'Once no active transaction can see `xmax=501` anymore, that old version becomes a ghost waiting for VACUUM.' }
    ],
    teachingTakeaway: 'In Postgres MVCC, UPDATE = mark old version `xmax` + insert new version `xmin`. Readers never block writers, but dead tuples accumulate until VACUUM sweeps them.'
  },

  'vacuum-autovacuum-wraparound': {
    title: 'The Janitor Crew & The 2-Billion Transaction Apocalypse 🧹',
    emoji: '🧹',
    tagline: 'Why disabling autovacuum is like firing all city garbage collectors and wondering why streets overflow.',
    storyScenario: 'Every PostgreSQL UPDATE or DELETE leaves behind dead tuple ghosts. Autovacuum is the silent night-shift janitor that sweeps dead tuples so new rows can reuse that 8KB page space — AND updates the Visibility Map so Index-Only Scans fly! Even more critical: Postgres transaction IDs are 32-bit (~4 billion cycle). Autovacuum "freezes" ancient rows before 2 billion transactions wrap around, or else Postgres hits the emergency brake and refuses writes to protect your data!',
    theProblemWithoutIt: {
      codeSnippet: `-- ❌ THE SILENT BLOAT & WRAPAROUND TIMEBOMB:
ALTER TABLE events SET (autovacuum_enabled = false); -- NEVER DO THIS!
-- Result: Table grows from 2GB to 45GB of dead ghosts, queries crawl,
-- and one day Postgres shuts down writes for XID wraparound!`,
      description: 'Turning off autovacuum (or leaving default thresholds too lazy on 100M-row tables) causes severe bloat, slows Index-Only Scans, and risks XID wraparound outages.'
    },
    theSolution: {
      codeSnippet: `-- ✅ TUNE PER-TABLE AUTOVACUUM FOR HIGH-CHURN TABLES:
ALTER TABLE hot_orders SET (
  autovacuum_vacuum_scale_factor = 0.02,   -- Vacuum at 2% dead rows (not 20%!)
  autovacuum_analyze_scale_factor = 0.01,  -- Refresh planner stats at 1%!
  autovacuum_vacuum_cost_limit = 1000
);`,
      description: 'Lower `autovacuum_vacuum_scale_factor` on huge tables so vacuum runs often in small fast bites, and monitor `pg_stat_user_tables.n_dead_tup`.'
    },
    visualSteps: [
      { label: 'Updates Leave Ghosts', sublabel: 'n_dead_tup climbs on 8KB pages', accent: 'amber' },
      { label: 'Autovacuum Sweeps', sublabel: 'Reclaims slots inside pages (no OS lock!)', accent: 'cyan' },
      { label: 'Updates Visibility Map', sublabel: 'Marks all-visible pages -> Index-Only Scans!', accent: 'purple' },
      { label: 'Freezes Old XIDs', sublabel: 'Prevents 32-bit wraparound catastrophe', accent: 'emerald' }
    ],
    realLifeExamples: [
      { icon: '🧹', title: 'VACUUM vs VACUUM FULL', desc: 'Regular `VACUUM` sweeps in the background with ZERO table locks; `VACUUM FULL` locks the entire table (`ACCESS EXCLUSIVE`) to shrink disk size!' },
      { icon: '🗺️', title: 'Visibility Map Shortcut', desc: 'Clean pages get an "all visible" stamp so queries don’t even visit the heap!' },
      { icon: '❄️', title: 'XID Freeze', desc: 'Turns old transaction IDs into timeless "Frozen" fossils immune to wraparound.' },
      { icon: '⏳', title: 'Idle-in-Transaction Villain', desc: 'One forgotten `BEGIN;` left open in a developer’s terminal prevents VACUUM from cleaning ANY newer dead rows!' }
    ],
    teachingTakeaway: 'Never disable autovacuum, never run `VACUUM FULL` in production traffic (use `pg_repack`), and set `idle_in_transaction_session_timeout` so zombie transactions don’t block cleanup.'
  },

  'wal-checkpoints-acid': {
    title: 'The Black-Box Flight Recorder (WAL) & Isolation Paradoxes ✈️',
    emoji: '✈️',
    tagline: 'How Postgres survives sudden power plugs intact — and why Read Committed isn’t enough for bank transfers.',
    storyScenario: 'Updating scattered 8KB pages randomly on SSDs is slow, and if the power cord gets kicked mid-write, your index and table go out of sync! So Postgres writes every change sequentially to the Write-Ahead Log (WAL) FIRST — like an airplane black box. Once WAL hits disk, `COMMIT` returns fast! Meanwhile, under default `READ COMMITTED`, two concurrent withdrawals can BOTH read balance=$100 and overdraw your bank unless you use `SELECT ... FOR UPDATE`, atomic `UPDATE ... WHERE balance >= 100`, or `REPEATABLE READ` / `SERIALIZABLE`!',
    theProblemWithoutIt: {
      codeSnippet: `-- ❌ THE LOST UPDATE RACE IN DEFAULT READ COMMITTED:
-- Tx A & Tx B both run: SELECT balance FROM wallets WHERE id = 1; -> Both see $100!
-- Tx A: UPDATE wallets SET balance = 20 WHERE id = 1;
-- Tx B: UPDATE wallets SET balance = 50 WHERE id = 1; -- Overwrites A silently!`,
      description: 'Check-then-act in separate SELECT + UPDATE statements under default `READ COMMITTED` causes classic lost updates and double-spend bugs.'
    },
    theSolution: {
      codeSnippet: `-- ✅ ATOMIC PREDICATE UPDATE OR REPEATABLE READ / SERIALIZABLE:
UPDATE wallets
SET balance = balance - 80
WHERE id = $1 AND balance >= 80
RETURNING balance;
-- Or BEGIN ISOLATION LEVEL SERIALIZABLE; (and retry on SQLSTATE 40001!)`,
      description: 'Use atomic conditional updates or row locks (`FOR UPDATE`) for counters/balances, and use `REPEATABLE READ` / `SERIALIZABLE` (with 40001 retry) when multi-row invariants matter.'
    },
    visualSteps: [
      { label: 'Modify Page in RAM', sublabel: 'Dirty buffer updated in shared_buffers', accent: 'cyan' },
      { label: 'Append WAL Record', sublabel: 'Sequential fsync to pg_wal BEFORE commit', accent: 'purple' },
      { label: 'Checkpoint Flushes', sublabel: 'Background writer syncs data files cleanly', accent: 'amber' },
      { label: 'Crash? Replay WAL!', sublabel: '100% Durability (D in ACID) guaranteed', accent: 'emerald' }
    ],
    realLifeExamples: [
      { icon: '✈️', title: 'Aircraft Black Box (WAL)', desc: 'Every change is logged sequentially first; if the server crashes, Postgres replays the black box on reboot.' },
      { icon: '🏦', title: 'Write Skew Anomaly', desc: 'Two on-call doctors both check "2 doctors on shift", both clock out at once -> 0 doctors left! Only `SERIALIZABLE` (SSI) catches this.' },
      { icon: '🔁', title: '40001 Retry Loop', desc: 'When using `REPEATABLE READ` or `SERIALIZABLE`, always wrap transactions in an app retry loop on `40001 serialization_failure`.' },
      { icon: '⚡', title: 'synchronous_commit = off', desc: 'Optional trading durability of last ~200ms for insane analytics write speed (never for money!).' }
    ],
    teachingTakeaway: 'WAL guarantees Durability and powers replication. For financial balances, prefer atomic `UPDATE ... WHERE balance >= amount` or `SERIALIZABLE` with `40001` retries.'
  },

  // ==================== CHAPTER 2: INDEXING STRATEGIES ====================
  'btree-internals-composite': {
    title: 'The Phonebook Sorted by Last Name Only 📖',
    emoji: '📖',
    tagline: 'Why an index on (a, b) handles `WHERE a = 1 AND b > 5`, yet ignores `WHERE b > 5` alone!',
    storyScenario: 'Imagine a giant phonebook sorted by `(last_name, first_name)`. Finding "Smith, Ada" takes 3 page flips (O(log N) B-Tree descent!). Finding everyone with `last_name = "Smith"` is also instant. Now try finding everyone whose `first_name = "Ada"` regardless of last name: "Ada" is scattered across every single page from A to Z! That is the Leftmost Prefix Rule of composite B-Tree indexes — column order is everything!',
    theProblemWithoutIt: {
      codeSnippet: `-- ❌ WRONG COMPOSITE COLUMN ORDER:
CREATE INDEX idx_orders_created_tenant ON orders (created_at, tenant_id);
-- Query: WHERE tenant_id = 42 ORDER BY created_at DESC LIMIT 20;
-- Range/mixed order wastes index efficiency!`,
      description: 'Putting a high-cardinality range column before an equality column prevents Postgres from narrowing cleanly to one tenant’s contiguous B-Tree slice.'
    },
    theSolution: {
      codeSnippet: `-- ✅ EQUALITY FIRST, SORT/RANGE SECOND:
CREATE INDEX idx_orders_tenant_created
  ON orders (tenant_id, created_at DESC);
-- Matches BOTH: WHERE tenant_id = 42
-- AND:         WHERE tenant_id = 42 AND created_at >= '2026-01-01'`,
      description: 'Follow the Equality-before-Range rule on composite B-Tree indexes: put equality (`=`) columns first, then `ORDER BY` / range (`>`, `<`, `BETWEEN`) columns.'
    },
    visualSteps: [
      { label: 'B-Tree Root & Branch', sublabel: '3–4 hops reach 100M+ rows fast', accent: 'cyan' },
      { label: 'Equality Columns First', sublabel: 'tenant_id = 42 narrows to 1 slice', accent: 'purple' },
      { label: 'Range / Sort Next', sublabel: 'created_at DESC already pre-sorted!', accent: 'amber' },
      { label: 'Zero Sort Step Needed', sublabel: 'Streams top 20 rows immediately', accent: 'emerald' }
    ],
    realLifeExamples: [
      { icon: '📖', title: 'Phonebook (Last, First)', desc: 'Looking up Last+First is instant; looking up First alone forces a full book scan.' },
      { icon: '🗂️', title: 'Pre-Sorted Folders', desc: 'Indexing `(tenant_id, created_at DESC)` eliminates expensive `Sort` nodes in EXPLAIN.' },
      { icon: '⚖️', title: 'Write Amplification Tax', desc: 'Every extra index speeds up reads by 100x but slows INSERT/UPDATE/DELETE — don’t index every column blindly!' },
      { icon: '🔑', title: 'UUIDv7 vs UUIDv4', desc: 'Random UUIDv4 scatters B-Tree leaf inserts across every 8KB page; time-ordered UUIDv7 appends cleanly at the right edge!' }
    ],
    teachingTakeaway: 'Order composite B-Tree columns Equality -> Sort/Range, and prefer time-ordered keys (BIGINT IDENTITY or UUIDv7) over random UUIDv4 to keep B-Tree pages cache-friendly.'
  },

  'covering-include-index-only': {
    title: 'The Envelope Window That Saves Opening the Letter ✉️',
    emoji: '✉️',
    tagline: 'How `INCLUDE (status, total)` turns slow Heap fetches into blazing-fast Index-Only Scans.',
    storyScenario: 'Normally, an index only holds the search key + a pointer (`ctid`) to the 8KB table page — so Postgres finds the key in the B-Tree and STILL has to jump over to the main table heap to read `status` and `total`! With a Covering Index (`CREATE INDEX ... ON orders (user_id) INCLUDE (status, total)`), those extra columns ride right inside the B-Tree leaf pages. If the Visibility Map confirms the page is clean, Postgres answers the query WITHOUT TOUCHING THE TABLE AT ALL!',
    theProblemWithoutIt: {
      codeSnippet: `-- ❌ RANDOM HEAP JUMPS FOR 2 EXTRA COLUMNS:
CREATE INDEX idx_orders_user ON orders (user_id);
SELECT status, total_cents FROM orders WHERE user_id = 42;
-- Index Scan finds 500 rows -> makes 500 random jumps to Heap pages!`,
      description: 'Standard non-covering indexes force random heap lookups for every matching row to fetch unindexed SELECT columns.'
    },
    theSolution: {
      codeSnippet: `-- ✅ COVERING INDEX WITH INCLUDE (INDEX-ONLY SCAN):
CREATE INDEX idx_orders_user_covering
  ON orders (user_id) INCLUDE (status, total_cents);
-- EXPLAIN shows: Index Only Scan + Heap Fetches: 0!`,
      description: '`INCLUDE` appends non-searchable payload columns strictly to leaf pages (keeping branch nodes slim) so Postgres satisfies the entire query from the index.'
    },
    visualSteps: [
      { label: 'B-Tree Search on Key', sublabel: 'Locates user_id = 42 in leaf page', accent: 'cyan' },
      { label: 'Payload In Leaf', sublabel: 'Reads status & total_cents right there', accent: 'purple' },
      { label: 'Check Visibility Map', sublabel: 'All-visible bit set by VACUUM?', accent: 'amber' },
      { label: 'Index Only Scan!', sublabel: 'Heap Fetches: 0 — 10x faster!', accent: 'emerald' }
    ],
    realLifeExamples: [
      { icon: '✉️', title: 'Windowed Bill Envelope', desc: 'You read the account number and amount due right through the plastic window without tearing open the envelope.' },
      { icon: '🏷️', title: 'Book Spine Summary', desc: 'Seeing title + author + rating on the spine saves pulling 50 books off the shelf.' },
      { icon: '🧹', title: 'Why VACUUM Matters Here', desc: 'If autovacuum falls behind, the Visibility Map bit clears and Postgres must peek at the heap anyway (`Heap Fetches > 0`).' },
      { icon: '📐', title: 'INCLUDE vs Key Column', desc: 'Put columns only in `SELECT` (never `WHERE`/`ORDER BY`) inside `INCLUDE` so internal B-Tree split nodes stay tiny.' }
    ],
    teachingTakeaway: 'Use `CREATE INDEX ... ON t (filter_col) INCLUDE (select_cols)` to unlock zero-heap-fetch Index-Only Scans on hot read queries.'
  },

  'partial-expression-indexes': {
    title: 'Indexing Only the 1% Unshipped Orders Instead of 100M Archived Rows 🎯',
    emoji: '🎯',
    tagline: 'Partial (`WHERE`) and Expression (`LOWER(email)`) indexes: 99% smaller, 10x faster.',
    storyScenario: 'Your `orders` table has 100 million rows, and 99.9% of them are already `delivered`. Your background worker polls `WHERE status = "pending"` every second. Indexing ALL 100 million rows wastes gigabytes of RAM! A Partial Index (`WHERE status = "pending"`) builds a tiny 5MB B-Tree containing ONLY the 50,000 pending orders — fitting 100% inside RAM!',
    theProblemWithoutIt: {
      codeSnippet: `-- ❌ BLOATED FULL-TABLE INDEX + CASE-INSENSITIVE MISS:
CREATE INDEX idx_orders_status ON orders (status); -- 3 GB indexing 'delivered'!
SELECT * FROM users WHERE LOWER(email) = 'ada@edxpro.in'; -- Ignores idx_users_email!`,
      description: 'Indexing low-selectivity completed rows wastes gigabytes of buffer pool, while wrapping a column in `LOWER(email)` disables plain B-Tree indexes completely.'
    },
    theSolution: {
      codeSnippet: `-- ✅ TINY PARTIAL INDEX + EXPRESSION / CITEXT INDEX:
CREATE INDEX idx_orders_pending
  ON orders (created_at)
  WHERE status = 'pending'; -- Tiny 5MB index!

CREATE UNIQUE INDEX idx_users_lower_email
  ON users (LOWER(email)); -- Matches WHERE LOWER(email) = ...!`,
      description: 'Partial indexes shrink index size by up to 99% and eliminate write overhead on archived rows; expression indexes index exact computed expressions.'
    },
    visualSteps: [
      { label: 'Filter at Index Time', sublabel: 'WHERE status = \'pending\' skips 99.9%', accent: 'cyan' },
      { label: 'Microscopic RAM Footprint', sublabel: 'Stays pinned in shared_buffers 100%', accent: 'purple' },
      { label: 'Match Exact Predicate', sublabel: 'Query WHERE must imply index WHERE', accent: 'amber' },
      { label: 'Expression Index', sublabel: 'LOWER(email) & JSONB keys indexed!', accent: 'emerald' }
    ],
    realLifeExamples: [
      { icon: '📌', title: 'Active To-Do Clipboard', desc: 'Keep only today’s 12 active tasks on your desk instead of carrying 10 years of completed archives.' },
      { icon: '🔑', title: 'Partial UNIQUE Constraint', desc: '`CREATE UNIQUE INDEX ON users (email) WHERE deleted_at IS NULL;` lets soft-deleted users re-register!' },
      { icon: '🔤', title: 'LOWER(email) Trap', desc: 'A plain index on `email` will NEVER be used by `WHERE LOWER(email) = $1` unless you index `(LOWER(email))`.' },
      { icon: '⚡', title: 'Zero Write Tax on History', desc: 'Once an order turns `delivered`, it drops out of the partial index automatically.' }
    ],
    teachingTakeaway: 'Use Partial Indexes (`WHERE deleted_at IS NULL` or `WHERE status = "pending"`) for massive RAM wins, and Expression Indexes whenever queries filter on `LOWER(col)` or functions.'
  },

  'gin-jsonb-indexing': {
    title: 'The Back-of-Book Index for JSONB & Arrays (GIN) 🏷️',
    emoji: '🏷️',
    tagline: 'Why querying JSONB without a GIN index scans every document on disk — and `jsonb_path_ops` cuts index size in half.',
    storyScenario: 'PostgreSQL’s `JSONB` stores binary parsed JSON so you can blend rigid relational columns with flexible metadata (`attrs`). But a normal B-Tree only knows how to sort single scalar values — it has no clue what keys live inside a nested JSON blob! A GIN (Generalized Inverted Index) works just like the index at the back of a textbook: mapping every key/value pair (`"brand":"apple" -> pages 4, 19, 88`) for sub-millisecond `@>` containment lookups!',
    theProblemWithoutIt: {
      codeSnippet: `-- ❌ SEQUENTIAL SCANNING 10 MILLION JSONB BLOBS:
SELECT * FROM products WHERE attrs->>'color' = 'cyan';
-- Without an index, Postgres unpacks every single row!`,
      description: 'Using `->>` without an expression or GIN index forces sequential scans across the whole table.'
    },
    theSolution: {
      codeSnippet: `-- ✅ GIN INDEX WITH jsonb_path_ops + @> CONTAINMENT:
CREATE INDEX idx_products_attrs_gin
  ON products USING GIN (attrs jsonb_path_ops);

-- Fast sub-millisecond containment query:
SELECT * FROM products WHERE attrs @> '{"color": "cyan", "inStock": true}';`,
      description: 'GIN with `jsonb_path_ops` hashes full JSON paths for `@>` containment queries at roughly half the disk size and 2–3x faster speed than default `jsonb_ops`.'
    },
    visualSteps: [
      { label: 'Store Binary JSONB', sublabel: 'Pre-parsed binary (unlike text JSON)', accent: 'cyan' },
      { label: 'Inverted Posting Lists', sublabel: 'Maps keys/values -> matching TIDs', accent: 'purple' },
      { label: 'Use @> Containment', sublabel: 'attrs @> \'{"tier":"pro"}\' hits GIN', accent: 'amber' },
      { label: 'jsonb_path_ops Boost', sublabel: 'Smaller index, faster lookups!', accent: 'emerald' }
    ],
    realLifeExamples: [
      { icon: '📚', title: 'Textbook Word Index', desc: 'Instead of reading all 800 pages to find "MVCC", flip to the back index -> pages 14, 92, 311.' },
      { icon: '🏷️', title: 'Postgres Arrays Too!', desc: 'GIN natively indexes `TEXT[]` tag arrays for `tags @> ARRAY[\'postgres\',\'api\']`.' },
      { icon: '⚖️', title: 'GIN Write Tradeoff', desc: 'GIN updates are slower than B-Tree (Postgres uses a `fastupdate` pending list to batch writes).' },
      { icon: '🔍', title: 'JSON vs JSONB', desc: 'Always pick `JSONB` unless you strictly must preserve exact whitespace/key order.' }
    ],
    teachingTakeaway: 'Always use `JSONB` (not `JSON`), index it with `USING GIN (col jsonb_path_ops)` for `@>` queries, or use a tiny B-Tree expression index `((attrs->>"key"))` if you only query 1 field.'
  },

  'brin-gist-exclusion': {
    title: 'The Chapter Summary Bookmarks (BRIN) & Double-Booking Shield (GiST) 📅',
    emoji: '📅',
    tagline: 'Indexing a 500GB time-series table in 40KB with BRIN, and preventing overlapping hotel bookings at the DB level with GiST!',
    storyScenario: 'Two magic non-B-Tree indexes exist in Postgres: (1) You have a 5-billion-row append-only IoT/logs table sorted by `created_at`. A B-Tree index would eat 100GB of SSD! A BRIN (Block Range Index) simply stores the `min` and `max` timestamp for every 128-page block — shrinking the index from 100GB down to 40KB! (2) You’re building Airbnb/Calendly: how do you stop two users from booking overlapping date ranges `[Jan 5, Jan 8)` and `[Jan 7, Jan 10)` simultaneously? A GiST `EXCLUDE USING gist` constraint makes overlapping rows mathematically impossible!',
    theProblemWithoutIt: {
      codeSnippet: `-- ❌ 100GB TIME-SERIES B-TREE & BOOKING RACE CONDITION:
-- 1. B-Tree on 5B append-only logs wastes 100GB of RAM & slows every INSERT!
-- 2. App-level SELECT check for overlapping bookings fails under concurrent requests!`,
      description: 'B-Trees are overkill for naturally ordered append-only timestamps, and app-level overlap checks fail under concurrent booking transactions.'
    },
    theSolution: {
      codeSnippet: `-- ✅ 40KB BRIN FOR TIME-SERIES + GiST ANTI-DOUBLE-BOOKING:
CREATE INDEX idx_logs_ts_brin ON sensor_logs USING BRIN (created_at);

CREATE EXTENSION IF NOT EXISTS btree_gist;
ALTER TABLE room_bookings ADD CONSTRAINT no_double_booking
  EXCLUDE USING gist (room_id WITH =, stay_dates WITH &&);`,
      description: 'BRIN summarizes min/max ranges per 128-page chunk for tiny storage footprint; GiST `EXCLUDE` enforces non-overlapping ranges (`daterange`, PostGIS, IPs) atomically.'
    },
    visualSteps: [
      { label: 'Append-Only Logs', sublabel: 'Physical disk order matches timestamp', accent: 'cyan' },
      { label: 'BRIN Block Summary', sublabel: 'Stores [min, max] per 1MB block -> 40KB!', accent: 'purple' },
      { label: 'GiST Range Geometry', sublabel: 'Indexes daterange / tstzrange overlaps', accent: 'amber' },
      { label: 'Zero Double-Bookings', sublabel: 'DB rejects overlapping && ranges', accent: 'emerald' }
    ],
    realLifeExamples: [
      { icon: '📖', title: 'Encyclopedia Spine Labels (BRIN)', desc: 'Volume 1 says "A–C", Volume 2 says "D–F". Skip Volumes 1–11 immediately when searching for "Postgres"!' },
      { icon: '🏨', title: 'Hotel Calendar Lock (GiST)', desc: 'EXCLUDE USING gist guarantees two guests can never book Room 101 for overlapping nights.' },
      { icon: '⚠️', title: 'BRIN Correlation Rule', desc: 'BRIN ONLY works when physical table order correlates with column values (like append-only `created_at` or `id`)!' },
      { icon: '🗺️', title: 'PostGIS & pg_trgm', desc: 'GiST also powers geospatial bounding boxes (`ST_DWithin`) and fuzzy trigram search.' }
    ],
    teachingTakeaway: 'Use `BRIN` for massive append-only time-series tables (tiny footprint), and `GiST` + `EXCLUDE USING gist` to make overlapping reservations impossible.'
  },

  'index-concurrently-bloat': {
    title: 'How CREATE INDEX Locked Production for 18 Minutes 🔒',
    emoji: '🔒',
    tagline: 'Why `CREATE INDEX` blocks all writes by default, and how `CONCURRENTLY` + bloat checks save deployments.',
    storyScenario: 'It is Tuesday at 2 PM. You run `CREATE INDEX idx_orders_email ON orders (email);` on a 40-million-row table. For the next 18 minutes, EVERY checkout `INSERT` and `UPDATE` freezes waiting for a `SHARE` lock! Your site goes completely down. Adding one magic word — `CREATE INDEX CONCURRENTLY` — builds the index in two online background scans while reads and writes keep flowing at 100%!',
    theProblemWithoutIt: {
      codeSnippet: `-- ❌ PRODUCTION OUTAGE IN ONE LINE:
CREATE INDEX idx_users_phone ON users (phone);
-- Acquires SHARE lock -> BLOCKS ALL INSERTS/UPDATES/DELETES until finished!`,
      description: 'Plain `CREATE INDEX` locks the table against all writes for the entire duration of the index build.'
    },
    theSolution: {
      codeSnippet: `-- ✅ ZERO-DOWNTIME ONLINE INDEX BUILD:
SET lock_timeout = '3s';
CREATE INDEX CONCURRENTLY IF NOT EXISTS idx_users_phone ON users (phone);
-- Note: Cannot run inside a BEGIN/COMMIT transaction block!
-- If interrupted, check pg_index.indisvalid = false and DROP INDEX CONCURRENTLY!`,
      description: '`CREATE INDEX CONCURRENTLY` builds indexes without blocking writes; remember it runs outside a transaction block and leaves an `INVALID` index if cancelled.'
    },
    visualSteps: [
      { label: 'Phase 1: Metadata Register', sublabel: 'Creates invalid index entry quickly', accent: 'cyan' },
      { label: 'Phase 2: First Table Scan', sublabel: 'Reads rows while writes continue!', accent: 'purple' },
      { label: 'Phase 3: Catch-Up Scan', sublabel: 'Merges concurrent changes safely', accent: 'amber' },
      { label: 'Mark indisvalid = true', sublabel: 'Planner activates index zero-downtime', accent: 'emerald' }
    ],
    realLifeExamples: [
      { icon: '🛣️', title: 'Paving One Lane at a Time', desc: 'Regular `CREATE INDEX` closes the entire highway; `CONCURRENTLY` keeps traffic moving.' },
      { icon: '🧹', title: 'Unused Index Pruning', desc: 'Check `pg_stat_user_indexes` where `idx_scan = 0` to drop dead indexes slowing down writes!' },
      { icon: '🩹', title: 'REINDEX CONCURRENTLY', desc: 'Rebuild bloated indexes online in Postgres 12+ without blocking writes.' },
      { icon: '⚠️', title: 'INVALID Index Cleanup', desc: 'If `CREATE INDEX CONCURRENTLY` fails (e.g., duplicate key on UNIQUE), drop the leftover `INVALID` index!' }
    ],
    teachingTakeaway: 'NEVER run plain `CREATE INDEX` or `DROP INDEX` on active prod tables — always use `CONCURRENTLY` (outside a transaction) and audit unused indexes in `pg_stat_user_indexes`.'
  },

  // ==================== CHAPTER 3: QUERY PLANNER & EXPLAIN ANALYZE ====================
  'planner-statistics-histograms': {
    title: 'The Overconfident GPS That Hasn’t Updated Its Maps Since 2021 🗺️',
    emoji: '🗺️',
    tagline: 'How `ANALYZE`, Most Common Values (MCV), and `CREATE STATISTICS` prevent terrible query plans.',
    storyScenario: 'PostgreSQL’s Cost-Based Optimizer doesn’t guess randomly — it reads statistical summaries in `pg_statistic` (`n_distinct`, `most_common_vals`, `histogram_bounds`). Suppose you bulk-loaded 5 million rows and didn’t run `ANALYZE`: the planner still thinks the table has 10 rows and picks a disastrous Nested Loop that takes 40 minutes! Or suppose `city` and `zip_code` are correlated ("New York" + "10001") — creating extended statistics fixes bad multi-column row estimates!',
    theProblemWithoutIt: {
      codeSnippet: `-- ❌ STALE STATS AFTER BULK IMPORT -> 1000x BAD PLAN:
COPY events FROM '/tmp/50m_rows.csv' CSV;
-- Immediately query without ANALYZE -> planner estimates rows=1 instead of 5,000,000!`,
      description: 'Stale statistics or correlated multi-column filters (`WHERE make = "Toyota" AND model = "Camry"`) cause wildly wrong row estimates and catastrophic join choices.'
    },
    theSolution: {
      codeSnippet: `-- ✅ REFRESH STATS + CORRELATED MULTI-COLUMN STATISTICS:
ANALYZE events;

-- Teach planner that city + state are correlated (not independent!):
CREATE STATISTICS stts_city_state (dependencies, mcv) ON city, state FROM addresses;
ANALYZE addresses;`,
      description: 'Run `ANALYZE` right after bulk loads, increase `default_statistics_target` on skewed columns, and use `CREATE STATISTICS` for correlated column pairs.'
    },
    visualSteps: [
      { label: 'Sample Table Pages', sublabel: 'ANALYZE inspects random 30,000 rows', accent: 'cyan' },
      { label: 'Build MCV & Histograms', sublabel: 'Tracks top frequencies & bucket ranges', accent: 'purple' },
      { label: 'Estimate Selectivity', sublabel: 'Predicts how many rows match WHERE', accent: 'amber' },
      { label: 'Spot Estimate Drift', sublabel: 'EXPLAIN estimated=1 vs actual=500,000!', accent: 'emerald' }
    ],
    realLifeExamples: [
      { icon: '🗺️', title: 'Live Traffic Map', desc: 'Good stats (`ANALYZE`) are live GPS traffic data; stale stats send a semi-truck down a 1-lane alley.' },
      { icon: '🎯', title: 'Skewed Data (MCV)', desc: 'If 99% of orders have `status="done"` and 0.1% are `"failed"`, MCV tells Postgres: use Seq Scan for "done", Index Scan for "failed"!' },
      { icon: '🤝', title: 'Correlated Columns', desc: 'Without `CREATE STATISTICS`, Postgres assumes `country="Japan"` and `currency="JPY"` are independent coins!' },
      { icon: '🔬', title: 'Dead Giveaway in EXPLAIN', desc: 'Whenever `rows=12` (estimated) vs `actual rows=980,000`, suspect stale stats or correlated columns immediately.' }
    ],
    teachingTakeaway: 'When a query plan goes rogue, compare `rows=` vs `actual rows=` in `EXPLAIN ANALYZE`; fix with `ANALYZE`, higher `STATISTICS` target, or `CREATE STATISTICS`.'
  },

  'scan-types-seq-bitmap-index': {
    title: 'Seq Scan vs Index Scan vs Bitmap Heap Scan 🔍',
    emoji: '🔍',
    tagline: 'Why PostgreSQL sometimes ignores your shiny new index — and why it’s actually smarter than you think!',
    storyScenario: 'Beginners panic whenever they see `Seq Scan` in `EXPLAIN`! Think about reading a book: if you need 3 words from page 412, use the index (`Index Scan`). If you need 45% of the entire book, jumping back and forth between the index and pages is SLOWER than just reading straight through (`Seq Scan`)! And in the middle (say 5% of rows scattered everywhere), Postgres collects all matching page numbers first, sorts them in disk order, and sweeps each 8KB page ONCE (`Bitmap Heap Scan`)!',
    theProblemWithoutIt: {
      codeSnippet: `-- ❌ FORCING INDEXES ON LOW-SELECTIVITY QUERIES:
SET enable_seqscan = off; -- Dangerous cargo-cult hack!
-- Makes a query returning 60% of the table 4x SLOWER via random index I/O!`,
      description: 'Random disk hops for >15–20% of a table cost far more than sequential prefetching; disabling `enable_seqscan` in app code ruins performance.'
    },
    theSolution: {
      codeSnippet: `-- ✅ KNOW THE 4 SCAN TYPES IN POSTGRES:
-- 1. Index Only Scan: Zero heap reads (fastest!)
-- 2. Index Scan:      Tiny fraction (<1-5%) via B-Tree -> Heap
-- 3. Bitmap Scan:     Medium slice (5-20%) or OR'd indexes -> sorted page reads
-- 4. Seq Scan:        Tiny tables OR >20% rows (fast sequential I/O!)`,
      description: 'Let Postgres pick the optimal scan based on selectivity, and tune `random_page_cost = 1.1` on modern NVMe SSDs so Postgres values fast index lookups accurately.'
    },
    visualSteps: [
      { label: 'Index Only Scan', sublabel: '0 heap visits — pure B-Tree + VM', accent: 'emerald' },
      { label: 'Index Scan', sublabel: 'Fetches <5% rows directly by ctid', accent: 'cyan' },
      { label: 'Bitmap Index + Heap', sublabel: 'Sorts page IDs to avoid revisiting pages', accent: 'purple' },
      { label: 'Seq Scan', sublabel: 'Fastest for small tables or >20% rows', accent: 'amber' }
    ],
    realLifeExamples: [
      { icon: '📄', title: 'Index Scan', desc: 'Look up 2 recipes in the index and flip straight to pages 42 and 119.' },
      { icon: '📋', title: 'Bitmap Heap Scan', desc: 'Need 400 recipes? Make a sorted checklist of page numbers first so you walk down the book once in order!' },
      { icon: '📚', title: 'Seq Scan', desc: 'Table has 15 rows (fits in 1 8KB page) OR you want 70% of rows — reading page 1 straight through wins!' },
      { icon: '⚡', title: 'SSD Tuning Tip', desc: 'Default `random_page_cost = 4.0` assumes spinning HDDs; on cloud NVMe SSDs, set `random_page_cost = 1.1`!' }
    ],
    teachingTakeaway: '`Seq Scan` is optimal for small tables and broad queries; `Bitmap Heap Scan` bridges medium selectivity and `OR` index merges; set `random_page_cost = 1.1` on SSDs.'
  },

  'join-algorithms-nested-hash-merge': {
    title: 'Nested Loop vs Hash Join vs Merge Join 🔀',
    emoji: '🔀',
    tagline: 'How PostgreSQL pairs up millions of rows in milliseconds — and what `work_mem` spilling to disk looks like.',
    storyScenario: 'Suppose you have a deck of 500 red cards and 500 blue cards and must match pairs. (1) If you only have 5 red cards, grab each and look up its blue card in the index (**Nested Loop**). (2) If both piles are huge and unsorted, put the smaller pile into a quick hash bucket in RAM and stream the big pile past it (**Hash Join**). (3) If both piles are ALREADY pre-sorted by ID (e.g. from B-Tree indexes), zip them together in one linear pass (**Merge Join**)!',
    theProblemWithoutIt: {
      codeSnippet: `-- ❌ TINY work_mem SPILLING HASH JOINS TO TEMP DISK FILES:
-- EXPLAIN ANALYZE shows:
-- Hash Join -> Batches: 16  Memory Usage: 4096kB -> Disk: 185MB!
-- Query drops from 40ms in RAM to 4.2s thrashing temp disk!`,
      description: 'Default `work_mem = 4MB` forces large Hash Joins and Sorts to spill temporary batches onto disk.'
    },
    theSolution: {
      codeSnippet: `-- ✅ BOOST work_mem CAREFULLY (PER-SESSION OR MODERATE GLOBAL):
SET LOCAL work_mem = '64MB'; -- Fits Hash Join cleanly in RAM for analytics!
-- Watch EXPLAIN: Batches: 1 (all in memory!)`,
      description: 'Keep global `work_mem` safe for total concurrency (remember each query node can allocate `work_mem`!), and bump `SET LOCAL work_mem` for heavy reporting queries.'
    },
    visualSteps: [
      { label: 'Nested Loop', sublabel: 'Small outer + indexed inner (<1ms)', accent: 'emerald' },
      { label: 'Hash Join', sublabel: 'Builds RAM hash table of smaller side', accent: 'cyan' },
      { label: 'Merge Join', sublabel: 'Zips two pre-sorted streams cleanly', accent: 'purple' },
      { label: 'Watch Batches / Disk', sublabel: 'Batches > 1 means work_mem spilled!', accent: 'amber' }
    ],
    realLifeExamples: [
      { icon: '🔎', title: 'Nested Loop', desc: 'Checking 3 VIP guests against a sorted 1-million-name index.' },
      { icon: '🪣', title: 'Hash Join', desc: 'Toss 10,000 receipts into labeled buckets in RAM, then match invoices in O(N + M).' },
      { icon: '🤐', title: 'Merge Join', desc: 'Zipping up two already-alphabetized stacks of paper side by side.' },
      { icon: '💾', title: 'work_mem Caution', desc: 'Setting global `work_mem = 1GB` with 200 connections can OOM your server (200 * N nodes)!' }
    ],
    teachingTakeaway: 'Postgres picks Nested Loop (small + indexed), Hash Join (unsorted big tables), or Merge Join (pre-sorted). Watch `Batches > 1` or `External Merge Disk` to spot `work_mem` spills.'
  },

  'explain-analyze-buffers': {
    title: 'Reading `EXPLAIN (ANALYZE, BUFFERS)` Like an X-Ray Machine 🩻',
    emoji: '🩻',
    tagline: 'Never optimize blind! See exact milliseconds, actual vs estimated rows, and memory vs disk I/O.',
    storyScenario: 'Saying "my SQL query is slow" without running `EXPLAIN (ANALYZE, BUFFERS)` is like a mechanic guessing why your car rattles without opening the hood! Plain `EXPLAIN` only shows the planner’s GUESS. `EXPLAIN (ANALYZE, BUFFERS)` ACTUALLY EXECUTES the query (wrap writes in `BEGIN; ... ROLLBACK;`!), shows real timing at every tree node, reveals where `actual rows` diverged from `estimated rows`, and exposes whether data came from fast RAM (`shared hit`) or slow disk (`shared read`)!',
    theProblemWithoutIt: {
      codeSnippet: `-- ❌ GUESSING OPTIMIZATIONS WITHOUT BUFFERS:
EXPLAIN SELECT * FROM orders WHERE customer_id = 42;
-- Only shows planner estimates! Hides slow disk reads, wrong row counts,
-- and triggers firing behind the scenes!`,
      description: 'Plain `EXPLAIN` hides actual runtime costs, buffer cache misses, temp disk spills, and actual row counts.'
    },
    theSolution: {
      codeSnippet: `-- ✅ THE GOLD-STANDARD DIAGNOSTIC COMMAND:
BEGIN;
EXPLAIN (ANALYZE, BUFFERS, VERBOSE)
SELECT id, total_cents FROM orders WHERE customer_id = 42;
ROLLBACK; -- Safe even if testing UPDATE/DELETE!
-- Also inspect top slow queries globally via pg_stat_statements!`,
      description: 'Read EXPLAIN trees from the innermost indented child outward, hunting for huge `actual rows` vs `rows` gaps, `shared read` spikes, and `Buffers: temp written`.'
    },
    visualSteps: [
      { label: 'Always Add BUFFERS', sublabel: 'hit = RAM • read = disk • temp = spill', accent: 'cyan' },
      { label: 'Read Innermost First', sublabel: 'Bottom/indented nodes feed parent nodes', accent: 'purple' },
      { label: 'Compare Est vs Actual', sublabel: '10x mismatch -> stale ANALYZE stats', accent: 'amber' },
      { label: 'Monitor pg_stat_statements', sublabel: 'Finds top total_exec_time DB hogs', accent: 'emerald' }
    ],
    realLifeExamples: [
      { icon: '🩻', title: 'Hospital X-Ray', desc: 'Reveals the exact broken bone (one Sort node taking 94% of query time) instead of guessing.' },
      { icon: '🔁', title: 'Loops: 50,000 Trap', desc: 'A tiny node taking 0.2ms × `loops=50,000` equals 10 full seconds!' },
      { icon: '💾', title: 'Shared Hit vs Read', desc: '`shared hit=12000` is RAM; `shared read=12000` hit storage I/O.' },
      { icon: '📊', title: 'pg_stat_statements', desc: 'A query running in 15ms × 50,000 calls/min hurts more than a 2-second query run once a day!' }
    ],
    teachingTakeaway: 'Always run `EXPLAIN (ANALYZE, BUFFERS)` (wrapped in `BEGIN ... ROLLBACK` for writes), watch `actual time * loops`, and install `pg_stat_statements` on every Postgres cluster.'
  },

  'index-killer-antipatterns': {
    title: '7 Sneaky Ways Devs Accidentally Murder Their Own Indexes 🔪',
    emoji: '🔪',
    tagline: 'Wrapping columns in `WHERE YEAR(created_at) = 2026`, `LIKE "%foo%"`, implicit casts, and `OFFSET` traps.',
    storyScenario: 'You carefully built a B-Tree index on `created_at` and `phone`. Yet your query still runs a 12-second Seq Scan! Why? Because you wrote `WHERE EXTRACT(YEAR FROM created_at) = 2026` — forcing Postgres to run `EXTRACT()` on ALL 50 million rows before checking! Or you compared an `INT` string `WHERE phone = 987654` when `phone` is `TEXT`, forcing an implicit cast that voids the index. Keep indexed columns bare ("Sargable")!',
    theProblemWithoutIt: {
      codeSnippet: `-- ❌ NON-SARGABLE INDEX KILLERS:
WHERE DATE(created_at) = '2026-12-09'   -- Function on column kills B-Tree!
WHERE email LIKE '%@gmail.com'          -- Leading % wildcard kills B-Tree!
WHERE phone_text = 9876543210           -- Type mismatch cast kills B-Tree!
WHERE status = 'paid' OR amount > 900   -- Mixed OR can defeat single index!`,
      description: 'Non-sargable expressions, leading wildcards, and mismatched data types prevent the planner from using standard B-Tree indexes.'
    },
    theSolution: {
      codeSnippet: `-- ✅ SARGABLE REWRITES THAT FLY ON B-TREES:
WHERE created_at >= '2026-12-09' AND created_at < '2026-12-10'
-- For '%gmail%' substring search, use pg_trgm GIN index:
CREATE INDEX idx_users_email_trgm ON users USING GIN (email gin_trgm_ops);
-- Always match exact column types ($1::text)!`,
      description: 'Leave indexed columns unwrapped on the left side of comparisons, use `pg_trgm` GIN indexes for `%substring%` searches, and match parameter types strictly.'
    },
    visualSteps: [
      { label: 'Keep Columns Bare', sublabel: 'created_at >= ... (never DATE(col))', accent: 'cyan' },
      { label: 'Use pg_trgm for %LIKE%', sublabel: 'GIN trigram indexes speed up %search%', accent: 'purple' },
      { label: 'Match Exact Types', sublabel: 'Avoid implicit TEXT <-> INT casts', accent: 'amber' },
      { label: 'UNION ALL Over Mixed OR', sublabel: 'Lets each branch use its own index', accent: 'emerald' }
    ],
    realLifeExamples: [
      { icon: '☎️', title: 'Reverse Phonebook (%1234)', desc: 'Searching for phone numbers ENDING in 1234 breaks a normal sorted list — unless you index trigrams (`pg_trgm`) or `reverse(phone)`!' },
      { icon: '📅', title: 'Half-Open Date Range', desc: '`>= start AND < next_day` handles timestamps cleanly AND hits the B-Tree directly.' },
      { icon: '⚖️', title: 'ORM Type Traps', desc: 'Passing an integer parameter into a VARCHAR column disables the index silently!' },
      { icon: '✂️', title: 'EXISTS vs IN (NULL Trap)', desc: '`NOT IN (subquery)` returns ZERO rows if the subquery contains a single `NULL`! Always prefer `NOT EXISTS`!' }
    ],
    teachingTakeaway: 'Write Sargable queries (bare indexed columns + half-open date ranges), use `pg_trgm` for `%LIKE%`, and ALWAYS prefer `NOT EXISTS` over `NOT IN`.'
  },

  // ==================== CHAPTER 4: COMPLEX QUERIES, WINDOWS & PGVECTOR ====================
  'ctes-subqueries-materialized': {
    title: 'CTEs (`WITH`), Subqueries & The PostgreSQL 12 Materialization Twist 🧱',
    emoji: '🧱',
    tagline: 'How `WITH` makes gnarly SQL readable — and when `MATERIALIZED` vs `NOT MATERIALIZED` saves or wrecks speed.',
    storyScenario: 'Before PostgreSQL 12, CTEs (`WITH active_users AS (...)`) were an "optimization fence": Postgres ALWAYS computed and buffered the entire CTE into memory even if the outer query only wanted 5 rows! Since Postgres 12, non-recursive CTEs referenced once are automatically inlined (`NOT MATERIALIZED`) so outer `WHERE` filters push right down into indexes — while you can explicitly write `AS MATERIALIZED` whenever you WANT an expensive subquery computed once and reused 4 times!',
    theProblemWithoutIt: {
      codeSnippet: `-- ❌ REPEATED CORRELATED SUBQUERIES & ACCIDENTAL FENCES:
SELECT *, (SELECT COUNT(*) FROM orders o WHERE o.user_id = u.id)
FROM users u; -- Runs inner count 100,000 times!`,
      description: 'Correlated subqueries in SELECT lists execute repeatedly per outer row, while forcing materialization unnecessarily blocks index pushdown.'
    },
    theSolution: {
      codeSnippet: `-- ✅ CLEAN CTE WITH EXPLICIT MATERIALIZATION CONTROL (PG 12+):
WITH recent_orders AS NOT MATERIALIZED (
  SELECT user_id, total_cents FROM orders WHERE created_at >= NOW() - INTERVAL '30 days'
),
heavy_summary AS MATERIALIZED (
  SELECT user_id, SUM(total_cents) AS spend FROM recent_orders GROUP BY user_id
)
SELECT u.name, COALESCE(h.spend, 0)
FROM users u LEFT JOIN heavy_summary h ON h.user_id = u.id;`,
      description: 'Use CTEs to break complex analytics into readable stages; rely on automatic inlining (`NOT MATERIALIZED`) for predicate pushdown and `MATERIALIZED` when caching multi-use results.'
    },
    visualSteps: [
      { label: 'Readable Top-Down SQL', sublabel: 'WITH stages replace deeply nested (...)', accent: 'cyan' },
      { label: 'PG 12+ Auto-Inlining', sublabel: 'Outer WHERE pushes into CTE indexes', accent: 'emerald' },
      { label: 'AS MATERIALIZED', sublabel: 'Evaluate once, reuse in multiple joins', accent: 'purple' },
      { label: 'Data-Modifying CTEs', sublabel: 'WITH moved AS (DELETE ... RETURNING *)', accent: 'amber' }
    ],
    realLifeExamples: [
      { icon: '🧪', title: 'Cooking Prep Bowls', desc: 'CTEs chop veggies into named bowls (`recent_orders`) before the final stir-fry.' },
      { icon: '📦', title: 'Writeable CTEs!', desc: 'Postgres lets you `DELETE FROM inbox RETURNING *` inside a CTE and `INSERT` those rows into `archive` atomically!' },
      { icon: '🚧', title: 'Intentional Fence', desc: 'Use `AS MATERIALIZED` to prevent volatile functions like `random()` from evaluating multiple times.' },
      { icon: '⚡', title: 'Predicate Pushdown', desc: 'Inlining lets `WHERE id = 42` jump straight to the index inside the CTE.' }
    ],
    teachingTakeaway: 'Write clean modular CTEs (`WITH`); in Postgres 12+, single-use CTEs inline automatically, and you control caching explicitly with `MATERIALIZED` / `NOT MATERIALIZED`.'
  },

  'recursive-ctes-trees': {
    title: 'Climbing Unlimited Org Charts & Category Trees (`WITH RECURSIVE`) 🌳',
    emoji: '🌳',
    tagline: 'Query arbitrary-depth hierarchies, BOMs, and graph paths in 1 SQL statement — plus `CYCLE` safety!',
    storyScenario: 'How do you fetch an entire company reporting chain (CEO -> VP -> Director -> Manager -> Intern) or nested Reddit comments without writing a 15-round-trip loop in your backend code? `WITH RECURSIVE`! Start with a Base Anchor (`WHERE manager_id IS NULL`), `UNION ALL` a Recursive Step joining `employees` back to the CTE, and use PostgreSQL 14+’s built-in `CYCLE id SET is_cycle` guard so an accidental circular boss loop never hangs your database!',
    theProblemWithoutIt: {
      codeSnippet: `// ❌ 12 SEQUENTIAL ROUND-TRIPS FROM NODE/PYTHON OR INFINITE LOOP:
let level = await db.query('SELECT * FROM categories WHERE parent_id IS NULL');
while (level.length > 0) { /* Round trip per tree depth! */ }`,
      description: 'Walking trees in application code triggers depth-N network waterfalls, and naive SQL recursion without cycle guards runs forever on cyclic graphs.'
    },
    theSolution: {
      codeSnippet: `-- ✅ SAFE RECURSIVE CTE WITH DEPTH & CYCLE GUARD (PG 14+):
WITH RECURSIVE org_tree AS (
  SELECT id, name, manager_id, 0 AS depth
  FROM employees WHERE manager_id IS NULL
  UNION ALL
  SELECT e.id, e.name, e.manager_id, t.depth + 1
  FROM employees e
  JOIN org_tree t ON e.manager_id = t.id
  WHERE t.depth < 20
) CYCLE id SET is_cycle USING path
SELECT id, name, depth FROM org_tree WHERE NOT is_cycle;`,
      description: '`WITH RECURSIVE` traverses trees/graphs in a single query; `UNION ALL` + `depth < max` + `CYCLE` clause prevents infinite graph loops.'
    },
    visualSteps: [
      { label: 'Base Anchor Row(s)', sublabel: 'Root nodes (manager_id IS NULL)', accent: 'cyan' },
      { label: 'Recursive Working Table', sublabel: 'Finds direct children via UNION ALL', accent: 'purple' },
      { label: 'Repeat Until Empty', sublabel: 'Stops when working table produces 0 rows', accent: 'amber' },
      { label: 'CYCLE & Depth Guard', sublabel: 'Blocks accidental circular parent links', accent: 'emerald' }
    ],
    realLifeExamples: [
      { icon: '🌳', title: 'Nested Comment Threads', desc: 'Fetch a root post and all 8 levels of replies in a single Postgres round-trip.' },
      { icon: '🏢', title: 'Company Org Charts', desc: 'Roll up total headcount or salary budgets across every sub-department.' },
      { icon: '🔄', title: 'Why UNION ALL?', desc: '`UNION` (without `ALL`) deduplicates every iteration — use `UNION ALL` for trees unless graph cycles exist!' },
      { icon: '🛡️', title: 'PG 14 CYCLE Clause', desc: 'If Bob manages Alice and Alice manages Bob, `CYCLE id SET is_cycle` stops infinite loops automatically.' }
    ],
    teachingTakeaway: 'Use `WITH RECURSIVE` with `UNION ALL`, a depth cap, and `CYCLE ... SET` (PG 14+) to query arbitrary-depth trees and graphs in one round-trip.'
  },

  'window-functions-frames': {
    title: 'The Window-Seat Accountants (`OVER PARTITION BY`) 🪟',
    emoji: '🪟',
    tagline: 'Rankings, running totals, and 7-day moving averages WITHOUT collapsing rows via `GROUP BY`!',
    storyScenario: '`GROUP BY` is a meat grinder: put 100 individual employee salaries in, and you only get 5 department average rows back — losing every employee’s name! Window Functions (`OVER (PARTITION BY dept ORDER BY salary DESC)`) keep ALL 100 rows intact while letting each row peek out its "window" at siblings in the same department to compute `DENSE_RANK()`, running `SUM()`, or `LAG()` vs last month!',
    theProblemWithoutIt: {
      codeSnippet: `-- ❌ PAINFUL SELF-JOIN JUST TO COMPUTE RUNNING TOTALS OR TOP-3 PER GROUP:
SELECT a.id, SUM(b.amount)
FROM sales a JOIN sales b ON a.user_id = b.user_id AND b.id <= a.id
GROUP BY a.id; -- O(N^2) quadratic explosion!`,
      description: 'Emulating running totals or top-N-per-category with self-joins scales quadratically O(N^2) and turns simple analytics into slow nightmares.'
    },
    theSolution: {
      codeSnippet: `-- ✅ SINGLE-PASS WINDOW FUNCTIONS (O(N log N)):
SELECT
  dept,
  employee_name,
  salary,
  DENSE_RANK() OVER (PARTITION BY dept ORDER BY salary DESC) AS dept_rank,
  SUM(salary) OVER (PARTITION BY dept ORDER BY hired_at
                    ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW) AS running_payroll,
  salary - LAG(salary) OVER (PARTITION BY dept ORDER BY hired_at) AS delta_from_prev
FROM employees;`,
      description: 'Window functions compute rankings (`ROW_NUMBER`, `RANK`, `DENSE_RANK`), offsets (`LAG`, `LEAD`), and custom frame aggregates (`ROWS BETWEEN`) in a single linear pass.'
    },
    visualSteps: [
      { label: 'PARTITION BY', sublabel: 'Groups rows logically (without collapsing)', accent: 'cyan' },
      { label: 'ORDER BY Inside Window', sublabel: 'Sets sequence for rank, LAG & sums', accent: 'purple' },
      { label: 'Frame Clause (ROWS)', sublabel: 'ROWS BETWEEN 6 PRECEDING AND CURRENT ROW', accent: 'amber' },
      { label: 'Qualify Top-N Per Group', sublabel: 'Wrap in CTE & filter WHERE rnk <= 3', accent: 'emerald' }
    ],
    realLifeExamples: [
      { icon: '🏆', title: 'ROW_NUMBER vs DENSE_RANK', desc: 'Tie for 1st? `ROW_NUMBER` picks 1,2,3; `RANK` goes 1,1,3; `DENSE_RANK` goes 1,1,2.' },
      { icon: '📈', title: '7-Day Moving Average', desc: '`AVG(rev) OVER (ORDER BY day ROWS BETWEEN 6 PRECEDING AND CURRENT ROW)`.' },
      { icon: '⏮️', title: 'LAG() / LEAD()', desc: 'Compare today’s revenue to yesterday’s row with zero self-joins!' },
      { icon: '⚠️', title: 'RANGE vs ROWS Trap', desc: 'Default frame with `ORDER BY` is `RANGE` (groups tied values together!) — use `ROWS BETWEEN` for strict row-by-row running totals!' }
    ],
    teachingTakeaway: 'Use `OVER (PARTITION BY ... ORDER BY ...)` for rankings, `LAG`/`LEAD`, and moving averages (`ROWS BETWEEN ...`) instead of slow O(N^2) self-joins.'
  },

  'lateral-upsert-merge': {
    title: '`LATERAL` Loops, Atomic `UPSERT` & PostgreSQL `MERGE` 🔄',
    emoji: '🔄',
    tagline: 'Fetching "top 3 latest orders per user" cleanly, plus race-free `ON CONFLICT` and `MERGE` syncs.',
    storyScenario: 'Two everyday superpowers: (1) How do you fetch each user’s 3 most recent orders in 1 query? A `JOIN LATERAL (...) LIMIT 3` acts like a correlated `for-each` loop that uses your `(user_id, created_at DESC)` index per user! (2) How do you insert-or-update safely when 20 workers race on the same key? Never run `SELECT` then `INSERT`! Use atomic `INSERT ... ON CONFLICT DO UPDATE` — or PostgreSQL 15+/17+ standard SQL `MERGE` for full multi-action syncing!',
    theProblemWithoutIt: {
      codeSnippet: `-- ❌ THE CLASSIC SELECT-THEN-INSERT RACE CONDITION:
-- Worker A & B both SELECT -> row missing -> BOTH INSERT -> Duplicate Key Crash!
-- And fetching "latest 3 orders per user" via naive JOIN pulls 10,000 rows per user first!`,
      description: 'Check-then-insert fails under concurrency with `23505 unique_violation`, and plain JOINs cannot apply per-parent `LIMIT 3` cleanly.'
    },
    theSolution: {
      codeSnippet: `-- ✅ 1. LATERAL TOP-3 PER USER + 2. ATOMIC UPSERT / MERGE:
SELECT u.id, u.name, o.id AS order_id, o.total_cents
FROM users u
LEFT JOIN LATERAL (
  SELECT id, total_cents FROM orders
  WHERE user_id = u.id ORDER BY created_at DESC LIMIT 3
) o ON true;

INSERT INTO user_stats (user_id, logins) VALUES ($1, 1)
ON CONFLICT (user_id) DO UPDATE SET logins = user_stats.logins + 1;`,
      description: '`LEFT JOIN LATERAL` executes an index-backed `LIMIT N` per outer row; `ON CONFLICT` and `MERGE` (with `RETURNING` in PG 17!) perform race-free upserts.'
    },
    visualSteps: [
      { label: 'JOIN LATERAL', sublabel: 'Subquery reads outer u.id + hits index', accent: 'cyan' },
      { label: 'ON CONFLICT Target', sublabel: 'Matches UNIQUE index atomically', accent: 'purple' },
      { label: 'EXCLUDED Virtual Row', sublabel: 'References incoming rejected values', accent: 'amber' },
      { label: 'SQL MERGE (PG 15–17)', sublabel: 'WHEN MATCHED / NOT MATCHED + RETURNING', accent: 'emerald' }
    ],
    realLifeExamples: [
      { icon: '🔁', title: 'JOIN LATERAL = Indexed For-Each', desc: 'For each user, dive straight into `(user_id, created_at DESC)` and grab 3 items.' },
      { icon: '⚡', title: 'EXCLUDED Keyword', desc: '`SET price = EXCLUDED.price` updates using the new value that triggered the conflict.' },
      { icon: '🤝', title: 'MERGE (PG 15+ / 17)', desc: 'Sync staging tables in 1 atomic statement: INSERT new, UPDATE changed, DELETE missing!' },
      { icon: '🛡️', title: 'Concurrency Safe', desc: 'PostgreSQL handles index-page locking internally so `ON CONFLICT` never drops concurrent increments.' }
    ],
    teachingTakeaway: 'Use `LEFT JOIN LATERAL (... LIMIT N)` for top-N-per-parent queries, and `INSERT ... ON CONFLICT DO UPDATE` (or `MERGE`) for atomic race-free upserts.'
  },

  'fts-pgvector-hybrid-search': {
    title: 'Full-Text Search (`tsvector`) + `pgvector` AI Hybrid Search 🤖',
    emoji: '🤖',
    tagline: 'Why `LIKE "%postgres%"` is painfully slow — and how one Postgres instance runs both BM25-style keyword & AI vector similarity!',
    storyScenario: 'Before spinning up a separate $400/month vector database AND an Elasticsearch cluster, check what lives right inside PostgreSQL! Built-in `tsvector` + GIN indexes handle stemmed keyword search ("running" matches "run", weighted titles > bodies) in milliseconds. Pair that with the **`pgvector`** extension (`vector(1536)` + `HNSW` index) and Reciprocal Rank Fusion (RRF) inside a single SQL query, and you get exact-keyword + AI semantic Hybrid Search with full ACID transactions and row-level permissions!',
    theProblemWithoutIt: {
      codeSnippet: `-- ❌ SLOW %LIKE% + OUT-OF-SYNC EXTERNAL VECTOR DB:
SELECT * FROM docs WHERE body ILIKE '%postgresql indexing%'; -- Full Seq Scan!
-- Plus: syncing deletes & ACL permissions to a separate vector SaaS drifts constantly!`,
      description: 'Substring `ILIKE` cannot use B-Tree indexes, while duplicating data into external vector stores introduces stale deletes and security-permission drift.'
    },
    theSolution: {
      codeSnippet: `-- ✅ STORED tsvector + pgvector HNSW HYBRID SEARCH IN ONE QUERY:
CREATE INDEX idx_docs_fts ON docs USING GIN (search_tsv);
CREATE INDEX idx_docs_vec ON docs USING hnsw (embedding vector_cosine_ops);

-- Combine exact keyword match + AI semantic cosine similarity via RRF:
SELECT id, title,
  ts_rank(search_tsv, websearch_to_tsquery('english', $1)) AS kw_score,
  1 - (embedding <=> $2::vector) AS vec_score
FROM docs WHERE tenant_id = $3
ORDER BY (embedding <=> $2::vector) ASC LIMIT 10;`,
      description: 'Store generated `tsvector` columns indexed by GIN alongside `pgvector` HNSW embeddings so keyword + vector hybrid search respects `WHERE tenant_id = $3` natively!'
    },
    visualSteps: [
      { label: 'Generated tsvector', sublabel: 'Stems words & ranks A/B/C/D weights', accent: 'cyan' },
      { label: 'pgvector HNSW Index', sublabel: 'Fast approximate nearest-neighbor graph', accent: 'purple' },
      { label: 'Single ACID Tenant Filter', sublabel: 'WHERE tenant_id = $3 enforced natively', accent: 'amber' },
      { label: 'RRF Hybrid Ranking', sublabel: 'Fuses exact SKUs + semantic AI meaning', accent: 'emerald' }
    ],
    realLifeExamples: [
      { icon: '🔎', title: 'Keyword vs Semantic', desc: 'Keyword finds exact error code `42P01`; `pgvector` finds "table missing" even if exact words differ!' },
      { icon: '🕸️', title: 'HNSW vs IVFFlat', desc: 'Prefer `HNSW` in `pgvector` for better speed/recall tradeoffs and zero empty-table training headaches.' },
      { icon: '🔐', title: 'No Permission Leaks', desc: 'Because embeddings live in the same Postgres table, user ACLs (`WHERE org_id = ...`) apply automatically.' },
      { icon: '📝', title: 'websearch_to_tsquery', desc: 'Safely parses user search syntax like `"exact phrase" -excluded` without syntax crashes!' }
    ],
    teachingTakeaway: 'Use generated `tsvector` + GIN for fast keyword search and `pgvector` (`HNSW`) for AI semantic search — fused via Hybrid Search inside one ACID-safe Postgres database.'
  },

  // ==================== CHAPTER 5: SCALE-OUT, LOCKING & PGBOUNCER ====================
  'declarative-partitioning-pruning': {
    title: 'Slicing a 2-Billion-Row Elephant Into Monthly Slices (Partitioning) 🍰',
    emoji: '🍰',
    tagline: 'Why `DELETE FROM logs WHERE created_at < 1 year ago` destroys vacuum, while `DROP TABLE logs_2025_01` finishes in 2ms!',
    storyScenario: 'Deleting 100 million old rows from a giant monolith table takes hours, locks buffers, generates gigabytes of WAL, and leaves behind a 100GB graveyard of dead tuples! With Declarative Partitioning (`PARTITION BY RANGE (created_at)`), your giant table is actually 24 crisp monthly child tables (`logs_2026_01`, `logs_2026_02`...). Querying December automatically prunes the other 23 tables (`Partition Pruning`), and archiving old data is an instant 2ms `DROP TABLE logs_2024_12` with ZERO bloat!',
    theProblemWithoutIt: {
      codeSnippet: `-- ❌ THE 4-HOUR PURGE NIGHTMARE ON A MONOLITH TABLE:
DELETE FROM audit_logs WHERE created_at < NOW() - INTERVAL '90 days';
-- Generates 40GB of WAL, stalls replication, leaves massive dead-tuple bloat!`,
      description: 'Mass `DELETE`s on huge unpartitioned tables thrash WAL, stall autovacuum, and never immediately shrink file size on disk.'
    },
    theSolution: {
      codeSnippet: `-- ✅ DECLARATIVE RANGE PARTITIONING + INSTANT DROP:
CREATE TABLE audit_logs (
  id BIGINT GENERATED ALWAYS AS IDENTITY,
  created_at TIMESTAMPTZ NOT NULL,
  payload JSONB,
  PRIMARY KEY (id, created_at) -- Partition key MUST be in PK/UNIQUE!
) PARTITION BY RANGE (created_at);

CREATE TABLE audit_logs_2026_12 PARTITION OF audit_logs
  FOR VALUES FROM ('2026-12-01') TO ('2027-01-01');
-- Instant 2ms retention cleanup: DROP TABLE audit_logs_2025_12;`,
      description: 'Partition huge time-series or multi-tenant tables by RANGE, LIST, or HASH so queries prune irrelevant slices and old partitions drop instantaneously.'
    },
    visualSteps: [
      { label: 'Include Key in PK', sublabel: 'PRIMARY KEY (id, created_at) required', accent: 'cyan' },
      { label: 'Always Include Key in WHERE', sublabel: 'Planner prunes 23 of 24 partitions!', accent: 'purple' },
      { label: 'Smaller Per-Slice Indexes', sublabel: 'Hot month’s B-Tree stays 100% in RAM', accent: 'amber' },
      { label: '2ms Retention Drops', sublabel: 'DETACH CONCURRENTLY -> DROP TABLE', accent: 'emerald' }
    ],
    realLifeExamples: [
      { icon: '🗄️', title: 'Monthly Filing Cabinets', desc: 'Looking for December’s receipt? Open ONLY the December drawer instead of searching 5 years of drawers.' },
      { icon: '🗑️', title: 'Shredding Old Folders', desc: 'Tossing out 2024’s cabinet takes 1 second (`DROP TABLE`) vs erasing every page with a pencil (`DELETE`).' },
      { icon: '⚠️', title: 'Partition Key Rule', desc: 'Every `PRIMARY KEY` / `UNIQUE` index on a partitioned table MUST include the partition key!' },
      { icon: '🔌', title: 'DETACH PARTITION CONCURRENTLY', desc: 'Unplug an old partition online in Postgres 14+ without blocking active queries.' }
    ],
    teachingTakeaway: 'Partition tables once they exceed ~50–100GB or have time-based retention; always filter by the partition key to trigger Partition Pruning and drop old slices in milliseconds.'
  },

  'locks-deadlocks-skip-locked': {
    title: 'Deadlocks, Lock Queues & `FOR UPDATE SKIP LOCKED` Job Queues 🔒',
    emoji: '🔒',
    tagline: 'Why `ALTER TABLE` behind a slow query stalls the whole app, and how `SKIP LOCKED` builds rock-solid SQL queues.',
    storyScenario: 'Two locking dramas in production: (1) A 30-second analytics `SELECT` holds `ACCESS SHARE`. You run a tiny `ALTER TABLE ADD COLUMN` (`ACCESS EXCLUSIVE`) — it queues behind the slow SELECT AND blocks ALL new `SELECT`/`INSERT`s behind IT! Always set `lock_timeout = "2s"`! (2) You build a worker queue in Postgres: without `SKIP LOCKED`, 20 workers fight over Row #1! With `FOR UPDATE SKIP LOCKED`, every worker grabs the next unclaimed row with ZERO waiting!',
    theProblemWithoutIt: {
      codeSnippet: `-- ❌ LOCK QUEUE STAMPEDE + WORKER CONTENTION:
-- 1. Naked migration: ALTER TABLE orders ADD COLUMN note TEXT; (No lock_timeout!)
-- 2. Naive job worker:
SELECT * FROM jobs WHERE status = 'pending' LIMIT 1 FOR UPDATE;
-- 20 workers all freeze waiting on the exact same row #1!`,
      description: 'Unbounded `ALTER TABLE` lock waits pile up all app traffic behind them, while plain `FOR UPDATE` serializes concurrent job workers onto row #1.'
    },
    theSolution: {
      codeSnippet: `-- ✅ 1. SAFE LOCK TIMEOUT + 2. CONCURRENT SKIP LOCKED WORKER:
SET lock_timeout = '2s'; -- Fail fast instead of piling up app traffic!

UPDATE jobs SET status = 'running', locked_at = NOW()
WHERE id = (
  SELECT id FROM jobs WHERE status = 'pending'
  ORDER BY created_at LIMIT 1 FOR UPDATE SKIP LOCKED
) RETURNING *;`,
      description: 'Use `lock_timeout` on every migration, update multi-row accounts in deterministic sorted ID order to avoid deadlocks, and use `SKIP LOCKED` for high-throughput Postgres queues.'
    },
    visualSteps: [
      { label: 'Know Lock Levels', sublabel: 'Reads never block Writes; DDL blocks ALL', accent: 'cyan' },
      { label: 'Enforce lock_timeout', sublabel: 'Abort DDL in 2s instead of outage!', accent: 'rose' },
      { label: 'Sort Lock Order', sublabel: 'Lock ID 10 before ID 20 -> 0 deadlocks', accent: 'purple' },
      { label: 'SKIP LOCKED Queue', sublabel: 'Workers claim distinct rows concurrently', accent: 'emerald' }
    ],
    realLifeExamples: [
      { icon: '🚪', title: 'Revolving Door Jam (Lock Queue)', desc: 'If maintenance waits at the door (`ACCESS EXCLUSIVE`) behind 1 slow walker, nobody behind maintenance can enter either!' },
      { icon: '🍴', title: 'Dining Philosophers Deadlock', desc: 'Tx A locks Row 1 -> wants Row 2; Tx B locks Row 2 -> wants Row 1. Fix: always lock `LEAST(a,b)` first!' },
      { icon: '🎟️', title: 'SKIP LOCKED Ticket Booth', desc: 'Workers skip any ticket already stamped by a coworker and immediately grab the next free ticket.' },
      { icon: '🩺', title: 'pg_locks Inspector', desc: 'Join `pg_stat_activity` + `pg_blocking_pids(pid)` to spot the exact blocker in 3 seconds!' }
    ],
    teachingTakeaway: 'Always set `lock_timeout` before DDL, lock rows in sorted primary-key order to prevent deadlocks, and use `FOR UPDATE SKIP LOCKED` for concurrent job queues.'
  },

  'pgbouncer-connection-pooling': {
    title: '500 Microservices vs 100 PostgreSQL Connections (PgBouncer) 🔌',
    emoji: '🔌',
    tagline: 'Why Postgres hates 2,000 idle connections — and how PgBouncer Transaction Pooling multiplexes 5,000 clients onto 30 backends.',
    storyScenario: 'Unlike Node.js or Go goroutines, every PostgreSQL connection spawns a separate OS backend process (~5–10MB RAM + context-switch overhead!). If 200 Kubernetes pods each open a pool of 20 connections, that’s 4,000 backend processes thrashing your CPU! Put **PgBouncer** in `transaction` pool mode in front of Postgres: 5,000 app connections share just 30–50 blazing-fast Postgres backend processes, borrowing a server socket only for the 3ms each transaction runs!',
    theProblemWithoutIt: {
      codeSnippet: `// ❌ 200 SERVERLESS FUNCTIONS / PODS DIRECTLY HITTING POSTGRES:
// Each container opens max: 20 connections -> 4,000 connections!
// Postgres throws: FATAL: sorry, too many clients already!`,
      description: 'Direct connections from auto-scaling pods or serverless Lambdas exhaust `max_connections`, waste gigabytes of RAM, and collapse CPU via context switching.'
    },
    theSolution: {
      codeSnippet: `# ✅ PGBOUNCER TRANSACTION POOLING + SAFE PREPARED STATEMENTS:
[pgbouncer]
pool_mode = transaction   # Returns backend connection on COMMIT/ROLLBACK!
max_client_conn = 5000    # Handles thousands of pods/Lambdas effortlessly
default_pool_size = 30    # Keeps Postgres sweet spot (~2-4x vCPU cores)
max_prepared_statements = 200 # PgBouncer 1.21+ supports protocol prepared statements!`,
      description: 'Deploy PgBouncer (or Supabase Supavisor / RDS Proxy) in `transaction` mode; keep Postgres backend connections near `(2–4 × CPU cores)` and mind session-level state traps.'
    },
    visualSteps: [
      { label: '5,000 App Clients', sublabel: 'Microservices & Lambdas connect cheap', accent: 'cyan' },
      { label: 'PgBouncer Multiplexer', sublabel: 'Assigns backend only during active Tx', accent: 'purple' },
      { label: '30 Active PG Backends', sublabel: 'Optimal CPU cache & zero thrashing', accent: 'emerald' },
      { label: 'Mind Session Traps', sublabel: 'Use SET LOCAL (never bare SET/LISTEN)', accent: 'amber' }
    ],
    realLifeExamples: [
      { icon: '🍽️', title: '100-Table Restaurant, 20 Chefs', desc: 'Guests (connections) can sit comfortably while 20 chefs (active backends) cook orders fast without tripping over 500 chefs!' },
      { icon: '⚠️', title: 'Transaction Mode Gotcha', desc: 'Bare `SET search_path`, `TEMP TABLE`, and `LISTEN/NOTIFY` persist per session — use `SET LOCAL` inside transactions or a direct session pool for LISTEN.' },
      { icon: '🚀', title: 'PgBouncer 1.21+ Bonus', desc: 'Modern PgBouncer finally supports protocol-level prepared statements in transaction mode!' },
      { icon: '🧮', title: 'Pool Sizing Formula', desc: 'Fewer active Postgres backends (20–60) often yields HIGHER throughput than 500!' }
    ],
    teachingTakeaway: 'Never crank `max_connections` to 2,000. Use PgBouncer in `transaction` pooling mode, keep backend pool size small, and use `SET LOCAL` instead of session-level `SET`.'
  },

  'streaming-logical-replication': {
    title: 'Physical Clones vs Selective Event Streams (Replication) 📡',
    emoji: '📡',
    tagline: 'Scaling read traffic with Read Replicas, zero-downtime upgrades with Logical Replication & replication slot dangers.',
    storyScenario: 'Your single Postgres primary is sweating under heavy analytics SELECTs. You attach a **Physical Streaming Replica**: it streams raw WAL bytes continuously to stay an exact byte-for-byte mirror for high availability and read scaling! Need to upgrade Postgres 14 -> 17 with zero downtime, or stream only the `orders` table to Snowflake/Kafka? **Logical Replication** (`PUBLICATION` / `SUBSCRIPTION`) decodes WAL into table-level row changes! Just watch `pg_replication_slots`: a dead consumer holding an abandoned slot stops WAL deletion until your primary disk hits 100% and crashes!',
    theProblemWithoutIt: {
      codeSnippet: `-- ❌ ABANDONED REPLICATION SLOT FILLING PRIMARY DISK TO 100%:
-- Consumer crashed 3 days ago; replication slot is still 'active = false'!
-- Primary keeps 400GB of un-recycled pg_wal until disk fills and DB panics!`,
      description: 'Inactive replication slots prevent Postgres from recycling old WAL segments, causing sudden disk-full primary outages.'
    },
    theSolution: {
      codeSnippet: `-- ✅ SAFE REPLICATION SLOT CAP + LOGICAL PUBLICATION:
-- In postgresql.conf: protect primary disk if a replica dies!
max_slot_wal_keep_size = '20GB'

-- Selective zero-downtime Logical Replication:
CREATE PUBLICATION orders_pub FOR TABLE orders, order_items;
-- On target PG 17 cluster:
CREATE SUBSCRIPTION orders_sub CONNECTION '...' PUBLICATION orders_pub;`,
      description: 'Use Physical Streaming Replication for HA failover and read scaling, Logical Replication for major version upgrades/CDC, and ALWAYS set `max_slot_wal_keep_size`.'
    },
    visualSteps: [
      { label: 'Physical Replication', sublabel: 'Byte-identical WAL clone -> HA & reads', accent: 'cyan' },
      { label: 'Logical Replication', sublabel: 'Row-level CDC -> PG upgrades & Kafka', accent: 'purple' },
      { label: 'Sync vs Async Commit', sublabel: 'Trade ~1ms RTT for zero RPO data loss', accent: 'amber' },
      { label: 'Guard Primary Disk', sublabel: 'Set max_slot_wal_keep_size!', accent: 'emerald' }
    ],
    realLifeExamples: [
      { icon: '🪞', title: 'Physical = Exact Mirror', desc: 'Whole-cluster byte clone; great for failover and read replicas (cannot filter single tables).' },
      { icon: '📰', title: 'Logical = Selective Newsletter', desc: 'Publish only `orders` changes to Postgres 17 or Debezium/Kafka.' },
      { icon: '⏱️', title: 'Replication Lag Trap', desc: 'User updates profile -> immediately refreshes -> reads stale Replica! Route read-after-write to Primary briefly.' },
      { icon: '💾', title: 'max_slot_wal_keep_size', desc: 'Your seatbelt against a crashed CDC pipeline filling up primary disk with old WAL.' }
    ],
    teachingTakeaway: 'Use Physical Replication for HA/read replicas, Logical Replication for zero-downtime major upgrades & CDC, handle read-after-write lag, and cap slot WAL retention.'
  },

  'zero-downtime-migrations': {
    title: 'Zero-Downtime Schema Migrations: Changing Tires at 120 MPH 🛠️',
    emoji: '🛠️',
    tagline: 'Why `ALTER TABLE ... ADD COLUMN ... DEFAULT` used to rewrite 500GB tables, and the `NOT VALID` + Expand-Contract playbook.',
    storyScenario: 'Two things bring down SaaS apps on deploy day: (1) Renaming a column while old pods are still running queries against the old name (`500 column does not exist`!). (2) Adding a `CHECK` or `FOREIGN KEY` constraint that scans 100 million rows under an `ACCESS EXCLUSIVE` lock! Master the Postgres Zero-Downtime Playbook: `lock_timeout = "2s"`, `NOT VALID` + `VALIDATE CONSTRAINT`, `CREATE INDEX CONCURRENTLY`, and Expand-and-Contract column migrations!',
    theProblemWithoutIt: {
      codeSnippet: `-- ❌ DEPLOYMENT OUTAGE IN 2 COMMANDS:
ALTER TABLE users RENAME COLUMN name TO full_name; -- Old pods crash immediately!
ALTER TABLE orders ADD CONSTRAINT fk_user FOREIGN KEY (user_id) REFERENCES users(id);
-- Locks BOTH tables for minutes while validating 100M rows!`,
      description: 'In-place column renames break rolling-deploy pods, and validating constraints synchronously locks tables against concurrent reads and writes.'
    },
    theSolution: {
      codeSnippet: `-- ✅ TWO-STEP NOT VALID + VALIDATE CONSTRAINT + LOCK TIMEOUT:
SET lock_timeout = '2s';
SET statement_timeout = '10s';

-- Step 1: Instant metadata-only check for NEW writes (<5ms lock!):
ALTER TABLE orders ADD CONSTRAINT chk_total_pos CHECK (total_cents >= 0) NOT VALID;

-- Step 2: Validate existing 100M rows online under weak SHARE UPDATE EXCLUSIVE lock:
ALTER TABLE orders VALIDATE CONSTRAINT chk_total_pos;`,
      description: 'Use `NOT VALID` + `VALIDATE CONSTRAINT` to enforce constraints without blocking writes, leverage PG 11+ instant `ADD COLUMN DEFAULT`, and rename via Expand-Contract.'
    },
    visualSteps: [
      { label: 'Set lock_timeout = 2s', sublabel: 'Never stall app traffic behind DDL', accent: 'rose' },
      { label: 'PG 11+ Fast Defaults', sublabel: 'Non-volatile ADD COLUMN DEFAULT is O(1)!', accent: 'cyan' },
      { label: 'NOT VALID -> VALIDATE', sublabel: 'Validates constraints with zero write locks', accent: 'purple' },
      { label: 'Expand-Contract Rename', sublabel: 'Dual-write -> backfill -> swap -> drop', accent: 'emerald' }
    ],
    realLifeExamples: [
      { icon: '✈️', title: 'Dual-Control Cockpit', desc: 'Add `full_name` alongside `name`, dual-write & backfill in batches, deploy new code, then drop `name`.' },
      { icon: '🛡️', title: 'NOT VALID Trick', desc: 'Enforces the rule on all NEW inserts instantly in 5ms, then checks old rows gently in the background.' },
      { icon: '⚡', title: 'PG 11+ Metadata Default', desc: 'Adding `is_verified BOOLEAN DEFAULT false` no longer rewrites the whole table (unless default is volatile like `random()`!).' },
      { icon: '📦', title: 'Batched Backfills', desc: 'Never `UPDATE 100M rows` in one giant transaction — backfill 5,000 IDs at a time with `SKIP LOCKED` or keyset loops!' }
    ],
    teachingTakeaway: 'Every production migration should set `lock_timeout`, batch large backfills, use `CONCURRENTLY` for indexes, `NOT VALID` + `VALIDATE CONSTRAINT` for checks/FKs, and Expand-Contract for renames.'
  }
};

export function getStoryForTopic(topicId: string, title: string, analogy: string): VisualStory {
  if (visualStories[topicId]) {
    return visualStories[topicId];
  }

  return {
    title: `${title} 🐘`,
    emoji: '🐘',
    tagline: `Mastering PostgreSQL storage, planner internals, and production scaling for ${title}.`,
    storyScenario: analogy || `Imagine running a mission-critical PostgreSQL cluster serving 50,000 QPS. ${title} is the difference between effortless sub-millisecond reads and a 2 AM lock-queue meltdown.`,
    theProblemWithoutIt: {
      codeSnippet: `-- ❌ ANTI-PATTERN WITHOUT ${title.toUpperCase()}:
SELECT * FROM giant_table WHERE LOWER(email) = 'bob@edxpro.in';`,
      description: `Without ${title}, PostgreSQL falls back to slow sequential scans, accumulates dead-tuple bloat, or stalls behind table locks.`
    },
    theSolution: {
      codeSnippet: `-- ✅ PRODUCTION POSTGRESQL PATTERN FOR ${title.toUpperCase()}:
-- Clean indexes, EXPLAIN (ANALYZE, BUFFERS) verification & MVCC-friendly writes`,
      description: `Applying ${title} unlocks predictable query plans, clean MVCC snapshots, and zero-downtime scalability.`
    },
    visualSteps: [
      { label: 'Parse & Plan', sublabel: 'Cost-based optimizer reads pg_statistic', accent: 'cyan' },
      { label: 'Index / Scan', sublabel: 'B-Tree, GIN, BRIN or Partition Pruning', accent: 'purple' },
      { label: 'MVCC & Buffers', sublabel: 'Reads 8KB pages cleanly from RAM', accent: 'amber' },
      { label: 'ACID Commit', sublabel: 'Sequential WAL fsync guarantees safety', accent: 'emerald' }
    ],
    realLifeExamples: [
      { icon: '📖', title: 'Book Index vs Full Read', desc: 'Jump straight to page 412 instead of scanning 2,000 pages.' },
      { icon: '📸', title: 'MVCC Time Snapshot', desc: 'Readers never wait for writers.' },
      { icon: '🧹', title: 'Autovacuum Sweep', desc: 'Keeps 8KB pages lean and Visibility Maps clean.' },
      { icon: '🩻', title: 'EXPLAIN ANALYZE', desc: 'Always measure actual buffers and loops before guessing.' }
    ],
    teachingTakeaway: `Master ${title} to keep your PostgreSQL database fast, bloat-free, and rock-solid under heavy load.`
  };
}
