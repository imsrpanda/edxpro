import { Chapter, Topic } from '../types';

export const chapters: Chapter[] = [
  // ==================== CHAPTER 1: RESTFUL API ENGINEERING ====================
  {
    id: 'ch-rest',
    number: 1,
    title: 'RESTful API Engineering & Richardson Maturity',
    subtitle: 'HTTP semantics, idempotency keys, cursor pagination, ETags & RFC 9457 Problem JSON',
    description: 'Stop treating HTTP like a dumb tunnel for POST /doEverything. Master clean resource modeling, idempotent retries, O(1) cursor pagination, conditional 304 caching, and standardized error envelopes.',
    level: 'Beginner',
    iconName: 'Globe',
    color: 'from-cyan-500 to-blue-600',
    gradient: 'from-cyan-500/20 via-blue-500/10 to-transparent',
    topics: [
      {
        id: 'http-anatomy-status-codes',
        title: 'Anatomy of an HTTP Message, Headers & Status Code Semantics',
        subtitle: 'Request/Response anatomy, Content-Type negotiation, and 200 vs 201 vs 204 vs 401/403/409/422/429',
        chapterId: 'ch-rest',
        level: 'Beginner',
        estimatedMinutes: 7,
        playgroundType: 'rest',
        summary: 'Start from first principles: dissect HTTP request lines, headers, and bodies; negotiate formats with Content-Type/Accept; and pick exact status codes instead of lying with 200 OK.',
        realWorldScenarioTitle: 'Eliminating "200 OK { error: true }" Confusion',
        realWorldScenarioDescription: 'A junior API returned HTTP 200 for missing logins, invalid forms, and rate limits alike. Adding crisp 201+Location, 204, 401, 403, 409, 422, and 429 semantics made client retries and Datadog alerts work out of the box.',
        mentalModelAnalogy: 'An HTTP message is a diner order slip: the top line is the request ("POST /pancakes"), headers are dietary notes ("Accept: application/json"), and status codes are the waiter’s instant shorthand.',
        underTheHoodNotes: [
          '200 OK returns a representation; 201 Created means a new resource was born (attach `Location: /v1/users/42`); 204 No Content succeeds with zero body.',
          '400 Bad Request = malformed JSON syntax; 422 Unprocessable Content = valid JSON that violates business rules; 409 Conflict = state clash (e.g., duplicate email).',
          '415 Unsupported Media Type rejects wrong upload `Content-Type` (e.g. XML sent to JSON-only API); 406 Not Acceptable rejects unsupported `Accept` formats.'
        ],
        keyTakeaways: [
          'Never return 2xx status codes when an operation failed.',
          'Distinguish 401 (who are you?) from 403 (you are logged in, but forbidden).',
          'Always set `Content-Type` on responses and honor `Accept` headers cleanly.'
        ],
        codeSample: {
          title: 'HTTP Message Anatomy & Status Code Cheat Handler',
          description: 'Clean status codes and Content-Type negotiation',
          language: 'typescript',
          code: `// Request: POST /v1/users | Content-Type: application/json | Accept: application/json
app.post('/v1/users', async (req, res) => {
  if (!req.is('application/json')) return res.status(415).end(); // Unsupported Media Type
  if (!req.user) return res.status(401).end();                   // Unauthenticated
  if (!req.user.isAdmin) return res.status(403).end();           // Forbidden
  if (await db.users.exists(req.body.email)) return res.status(409).end(); // Conflict

  const user = await db.users.create(req.body);
  res.status(201).set('Location', \`/v1/users/\${user.id}\`).json(user);
});`
        },
        quiz: [
          {
            id: 'q-api-1-0a',
            question: 'Which HTTP status code is most appropriate when a client sends valid JSON `{ "quantity": -5 }`, which violates business rules?',
            options: ['200 OK', '401 Unauthorized', '422 Unprocessable Content', '502 Bad Gateway'],
            correctIndex: 2,
            explanation: '422 Unprocessable Content indicates the request syntax was valid JSON, but semantic/domain validation failed.'
          },
          {
            id: 'q-api-1-0b',
            question: 'When `POST /v1/orders` successfully creates a brand-new order, which status code and response header are best practice?',
            options: [
              '200 OK with no headers',
              '201 Created + Location: /v1/orders/{newId}',
              '204 No Content',
              '304 Not Modified'
            ],
            correctIndex: 1,
            explanation: '201 Created explicitly signals a new resource was created, and `Location` points directly to its canonical URI.'
          }
        ],
        badgeReward: 'HTTP Linguist'
      },
      {
        id: 'http-verbs-idempotency',
        title: 'HTTP Verbs, Safety & Idempotency-Key Guards',
        subtitle: 'Safe vs Idempotent methods and preventing accidental double-charges on flaky Wi-Fi',
        chapterId: 'ch-rest',
        level: 'Beginner',
        estimatedMinutes: 8,
        playgroundType: 'rest',
        summary: 'Understand Safe (GET, HEAD) vs Idempotent (PUT, DELETE) vs Non-Idempotent (POST) methods, and implement Stripe-style Idempotency-Key headers so mobile retries never duplicate payments.',
        realWorldScenarioTitle: 'Surviving Subway Tunnel Retry Storms',
        realWorldScenarioDescription: 'A food-delivery mobile app retries failed HTTP requests 3 times automatically when LTE drops. Without Idempotency-Key storage backed by Redis + DB unique constraints, customers get charged 3 times for one burger.',
        mentalModelAnalogy: 'Idempotency is an elevator floor button: pressing "Floor 5" once or nineteen times still lands you on Floor 5. Non-idempotent POST is an arcade coin slot: every tap drops another quarter unless you show a claimed receipt key.',
        underTheHoodNotes: [
          'Safe methods (GET, HEAD, OPTIONS) must never mutate server state, allowing browsers and CDNs to prefetch and cache them freely.',
          'PUT replaces a resource at a known URI idempotently; PATCH applies partial deltas (only idempotent if operations are absolute, not relative like increment).',
          'Store Idempotency-Key + a SHA-256 hash of the request payload! If a client reuses the same key with a DIFFERENT body, return 422 Unprocessable Content.'
        ],
        keyTakeaways: [
          'Never mutate state in GET handlers — link crawlers and browser pre-fetchers will trigger them.',
          'Require an Idempotency-Key UUID header on payment, order, and email-sending POST endpoints.',
          'Compare payload fingerprints on key replay to catch buggy client reuse.'
        ],
        codeSample: {
          title: 'Production Idempotency Middleware (Node / TypeScript)',
          description: 'Atomic lock + cached response replay with payload fingerprint guard',
          language: 'typescript',
          code: `import crypto from 'node:crypto';

export async function idempotencyMiddleware(req, res, next) {
  const key = req.headers['idempotency-key'];
  if (!key) return res.status(400).json({ title: 'Missing Idempotency-Key header' });

  const bodyHash = crypto.createHash('sha256').update(JSON.stringify(req.body)).digest('hex');
  const cacheKey = \`idem:\${req.user.id}:\${key}\`;

  const existing = await redis.get(cacheKey);
  if (existing) {
    const parsed = JSON.parse(existing);
    if (parsed.bodyHash !== bodyHash) {
      return res.status(422).json({ title: 'Idempotency-Key reused with different payload' });
    }
    res.setHeader('Idempotent-Replayed', 'true');
    return res.status(parsed.status).json(parsed.body);
  }

  // Acquire short-lived lock (NX) to block concurrent in-flight duplicates -> 409 Conflict
  const locked = await redis.set(\`\${cacheKey}:lock\`, '1', { NX: true, EX: 30 });
  if (!locked) return res.status(409).json({ title: 'Request with this key is still in progress' });

  req.saveIdempotentResult = async (status: number, body: unknown) => {
    await redis.set(cacheKey, JSON.stringify({ bodyHash, status, body }), { EX: 86400 });
    await redis.del(\`\${cacheKey}:lock\`);
  };
  next();
}`
        },
        quiz: [
          {
            id: 'q-api-1-1',
            question: 'Which pair of HTTP methods are BOTH idempotent by specification (RFC 9110)?',
            options: ['POST and PATCH', 'PUT and DELETE', 'POST and GET', 'CONNECT and POST'],
            correctIndex: 1,
            explanation: 'Repeating PUT (full replacement at URI) or DELETE leaves the resource in the same state as doing it once (aside from status 200 vs 404 on second delete). POST is not idempotent.'
          },
          {
            id: 'q-api-1-2',
            question: 'A client retries a POST /payments call with the SAME Idempotency-Key, but accidentally changed amount from 2000 to 5000. What should the API return?',
            options: [
              '200 OK with the old $20 receipt',
              'Charge the extra $30 difference',
              '422 Unprocessable Content (or 400) rejecting the mismatched payload',
              '304 Not Modified'
            ],
            correctIndex: 2,
            explanation: 'Stripe and modern API gateways hash the original payload; reusing an Idempotency-Key with different parameters indicates a client bug and must be rejected.'
          }
        ],
        badgeReward: 'Double-Charge Slayer'
      },
      {
        id: 'resource-modeling-urls',
        title: 'Resource Modeling & Clean RESTful URIs',
        subtitle: 'Plural nouns, shallow nesting, query filters, and why verbs in URLs belong in 2009',
        chapterId: 'ch-rest',
        level: 'Beginner',
        estimatedMinutes: 7,
        playgroundType: 'rest',
        summary: 'Design intuitive, self-documenting resource hierarchies using plural nouns, avoid deeply nested URI chains, and model state transitions cleanly without RPC soup.',
        realWorldScenarioTitle: 'Taming a 400-Endpoint Legacy Monolith',
        realWorldScenarioDescription: 'A startup accumulated endpoints like /getUserOrders2, /fetchOrdersByUser, and /cancel_order_now. Consolidating them into /v1/users/:id/orders and /v1/orders/:id/cancellations cut onboarding time in half.',
        mentalModelAnalogy: 'Think of a URL like a street address ("/apartments/42/residents") and the HTTP method like the action you take at the door ("GET to peek, POST to move someone in, DELETE to evict").',
        underTheHoodNotes: [
          'Keep nesting max 2 levels deep (/users/:id/orders). Beyond that, expose top-level resources (/orders/:orderId/items) so clients do not need 4 parent IDs.',
          'Use kebab-case for multi-word path segments (/payment-methods) and consistent snake_case or camelCase for JSON keys.',
          'For non-CRUD actions (like cancelling an order or resetting a password), model an action sub-resource: POST /orders/:id/cancellations.'
        ],
        keyTakeaways: [
          'Use plural nouns (/users, /orders), never verbs (/getUsers, /deleteOrder).',
          'Use query parameters strictly for filtering, sorting, searching, and pagination.',
          'Keep URI paths shallow so resources remain addressable without deep parent chains.'
        ],
        codeSample: {
          title: 'Clean Resource Hierarchy vs RPC Soup',
          description: 'Standard RESTful route mapping for an e-commerce domain',
          language: 'http',
          code: `# Collection & Item CRUD
GET    /v1/orders?status=pending&sort=-created_at
POST   /v1/orders
GET    /v1/orders/ord_8812
PATCH  /v1/orders/ord_8812
DELETE /v1/orders/ord_8812

# Relationship (Shallow)
GET    /v1/customers/cus_42/orders

# Explicit State Transition Sub-Resource (for non-CRUD actions)
POST   /v1/orders/ord_8812/cancellations
{ "reason": "ordered_wrong_size" }`
        },
        quiz: [
          {
            id: 'q-api-1-3',
            question: 'Why is GET /api/users/42/delete a dangerous anti-pattern?',
            options: [
              'GET requests cannot accept numeric IDs',
              'Web crawlers, browser link-prefetchers, and HTTP caches assume GET is safe and may automatically trigger it',
              'JSON bodies are required for all DELETE operations',
              'HTTP/2 blocks GET routes containing the word delete'
            ],
            correctIndex: 1,
            explanation: 'Search crawlers, email scanners, and browser prefetchers follow GET links freely. State-destroying GET routes regularly cause accidental data wipes.'
          },
          {
            id: 'q-api-1-4',
            question: 'How should you model an explicit workflow action like "refund an invoice" in clean REST?',
            options: [
              'GET /invoices/99/doRefund',
              'POST /invoices/99/refunds (creating a refund sub-resource)',
              'PUT /refundInvoiceNow?id=99',
              'OPTIONS /invoices/99'
            ],
            correctIndex: 1,
            explanation: 'Modelling actions as sub-resource creations (POST /invoices/99/refunds) preserves noun-based URIs, produces an auditable refund ID, and fits REST cleanly.'
          }
        ],
        badgeReward: 'Noun Architect'
      },
      {
        id: 'pagination-filtering-sorting',
        title: 'Cursor vs Offset Pagination, Filtering & Sorting',
        subtitle: 'Why OFFSET 1000000 melts PostgreSQL and how opaque keyset cursors fly in O(log N)',
        chapterId: 'ch-rest',
        level: 'Beginner',
        estimatedMinutes: 9,
        playgroundType: 'rest',
        summary: 'Compare Offset pagination vs Keyset/Cursor pagination, design clean filter/sort query syntax, and avoid expensive COUNT(*) queries on massive tables.',
        realWorldScenarioTitle: 'Fixing Infinite Scroll Duplicates & Slow Feeds',
        realWorldScenarioDescription: 'Users scrolling a social feed saw duplicate posts whenever someone posted a new item, and page 500 took 6.4 seconds. Switching to Base64 keyset cursors dropped latency to 3ms.',
        mentalModelAnalogy: 'Offset pagination makes a chef cook and throw away 10,000 plates just to hand you plate #10,001. Cursor pagination opens directly to your ribbon bookmark.',
        underTheHoodNotes: [
          'Always enforce a strict max limit (e.g., Math.min(req.query.limit, 100)) so clients cannot request ?limit=9999999 and OOM your API.',
          'Fetch limit + 1 rows in SQL! If you receive 21 rows when limit=20, set hasMore=true and slice to 20 — zero separate COUNT(*) query needed.',
          'Because timestamps can tie, always include a unique tie-breaker column in keyset cursors: WHERE (created_at, id) < ($cursorTs, $cursorId).'
        ],
        keyTakeaways: [
          'Use opaque Base64 cursor pagination for feeds, timelines, and large tables.',
          'Always pair non-unique sort columns with a unique id tie-breaker.',
          'Fetch limit + 1 rows to detect next page existence without COUNT(*).'
        ],
        codeSample: {
          title: 'Zero-Drift Keyset Cursor Pagination Endpoint',
          description: 'Uses composite index (created_at DESC, id DESC) and limit+1 trick',
          language: 'typescript',
          code: `app.get('/v1/posts', async (req, res) => {
  const limit = Math.min(Math.max(Number(req.query.limit) || 20, 1), 100);
  const cursor = req.query.cursor ? decodeCursor(String(req.query.cursor)) : null;

  const rows = await db.query(
    \`SELECT id, title, created_at FROM posts
     WHERE ($1::timestamptz IS NULL OR (created_at, id) < ($1, $2))
     ORDER BY created_at DESC, id DESC
     LIMIT $3\`,
    [cursor?.createdAt ?? null, cursor?.id ?? null, limit + 1]
  );

  const hasMore = rows.length > limit;
  const items = hasMore ? rows.slice(0, limit) : rows;
  const last = items[items.length - 1];

  res.json({
    data: items,
    pageInfo: {
      hasMore,
      nextCursor: hasMore && last ? encodeCursor({ createdAt: last.created_at, id: last.id }) : null
    }
  });
});`
        },
        quiz: [
          {
            id: 'q-api-1-5',
            question: 'Why must a cursor pagination query include a unique column like `id` alongside `created_at`?',
            options: [
              'SQL forbids ORDER BY on timestamp columns alone',
              'Two rows can share the exact same created_at timestamp; without a unique tie-breaker, rows can be skipped across pages',
              'Base64 encoding requires at least two fields',
              'PostgreSQL only uses indexes when two columns appear in ORDER BY'
            ],
            correctIndex: 1,
            explanation: 'If 5 items are created in the same millisecond, sorting solely by created_at is non-deterministic and skips items between pages.'
          },
          {
            id: 'q-api-1-6',
            question: 'How can an API determine `hasMore: true` without running a slow `SELECT COUNT(*)` query?',
            options: [
              'Estimate using table statistics',
              'Query LIMIT (pageSize + 1) rows and check if rows.length > pageSize',
              'Always return hasMore: true until the client hits an empty array',
              'Store row counts in client localStorage'
            ],
            correctIndex: 1,
            explanation: 'Requesting limit + 1 rows costs virtually nothing on an indexed scan and definitively reveals whether another page exists.'
          }
        ],
        badgeReward: 'Cursor Navigator'
      },
      {
        id: 'http-caching-etags',
        title: 'HTTP Caching, ETags & Optimistic Concurrency',
        subtitle: '304 Not Modified, stale-while-revalidate, Vary headers, and If-Match lost-update protection',
        chapterId: 'ch-rest',
        level: 'Beginner',
        estimatedMinutes: 8,
        playgroundType: 'rest',
        summary: 'Slash bandwidth and database load with Cache-Control directives and ETag conditional requests, and prevent concurrent write overwrites using If-Match + 412 Precondition Failed.',
        realWorldScenarioTitle: 'Stopping Two Admins From Overwriting Each Other',
        realWorldScenarioDescription: 'Alice and Bob opened the same product pricing form. Alice saved $29, then Bob clicked Save 5 seconds later and silently wiped Alice’s edit. Adding ETag + If-Match stopped lost updates instantly.',
        mentalModelAnalogy: 'ETag + If-None-Match is texting your roommate "Did the fridge milk change since sticker v42? Reply 304 if no." ETag + If-Match is saying "Only paint the wall blue IF it is still white (v42)!"',
        underTheHoodNotes: [
          'Use `Cache-Control: private, no-store` for sensitive personalized or banking endpoints so shared CDN caches never leak user A’s data to user B.',
          'If responses depend on Authorization or Accept-Encoding headers, set `Vary` appropriately — or keep public CDN endpoints auth-free.',
          'Strong ETags ("v42") guarantee byte-for-byte identity and work for `If-Match`; weak ETags (W/"v42") indicate semantic equivalence.'
        ],
        keyTakeaways: [
          'Use Cache-Control + ETag / If-None-Match to turn repeat reads into 0-byte 304 responses.',
          'Never mark user-specific authenticated responses as `public` cacheable.',
          'Use `If-Match` on PUT/PATCH writes to prevent lost-update race conditions (412 Precondition Failed).'
        ],
        codeSample: {
          title: 'Optimistic Locking With ETag & If-Match',
          description: 'Prevents silent lost updates when two clients edit concurrently',
          language: 'typescript',
          code: `app.get('/v1/articles/:id', async (req, res) => {
  const article = await db.articles.findById(req.params.id);
  const etag = \`"v\${article.version}"\`;
  res.setHeader('ETag', etag);
  res.setHeader('Cache-Control', 'private, max-age=0, must-revalidate');

  if (req.headers['if-none-match'] === etag) {
    return res.status(304).end();
  }
  res.json(article);
});

app.patch('/v1/articles/:id', async (req, res) => {
  const expected = req.headers['if-match']; // e.g. "v3"
  const updated = await db.articles.updateIfVersionMatches(req.params.id, expected, req.body);
  if (!updated) {
    return res.status(412).json({ title: 'Precondition Failed: resource modified by another user' });
  }
  res.setHeader('ETag', \`"v\${updated.version}"\`);
  res.json(updated);
});`
        },
        quiz: [
          {
            id: 'q-api-1-7',
            question: 'Which status code should an API return when a conditional `GET` with `If-None-Match` matches the current resource ETag?',
            options: ['200 OK with empty JSON', '204 No Content', '304 Not Modified (no body)', '412 Precondition Failed'],
            correctIndex: 2,
            explanation: '304 Not Modified tells the client or CDN that its cached copy is still fresh, saving body serialization and network transfer.'
          },
          {
            id: 'q-api-1-8',
            question: 'Which header & status code pair prevents two users from silently overwriting each other’s edits?',
            options: [
              'If-None-Match -> 304',
              'If-Match -> 412 Precondition Failed',
              'Cache-Control: public -> 202',
              'Retry-After -> 429'
            ],
            correctIndex: 1,
            explanation: 'Clients send the ETag they last read in `If-Match`; if someone else incremented the version first, the server rejects the stale write with 412.'
          }
        ],
        badgeReward: 'Cache Whisperer'
      },
      {
        id: 'async-jobs-bulk-sparse-fields',
        title: 'Bulk Operations, Sparse Fieldsets & Async Jobs (202 Accepted)',
        subtitle: 'Handling >5s batch jobs with 202 + Location polling, 207 partial batch results & ?fields= trimming',
        chapterId: 'ch-rest',
        level: 'Beginner',
        estimatedMinutes: 8,
        playgroundType: 'rest',
        summary: 'Prevent 504 Gateway Timeouts on heavy exports or bulk imports using the `202 Accepted` + `Location` polling / webhook callback pattern, and trim wide JSON payloads with `?fields=` sparse fieldsets.',
        realWorldScenarioTitle: 'Eliminating 504 Timeouts on 100k-Row CSV Exports & Bulk Imports',
        realWorldScenarioDescription: 'A synchronous `/export` endpoint hung for 45 seconds and timed out at Cloudflare. Moving to `202 Accepted` + `/v1/jobs/:id` polling let exports scale to millions of rows cleanly.',
        mentalModelAnalogy: 'A `202 Accepted` response is a restaurant buzzer puck: the cashier accepts your order in 5 seconds and hands you a pager instead of blocking the checkout line while your steak grills.',
        underTheHoodNotes: [
          'Include `Location: /v1/jobs/{jobId}` and `Retry-After: 5` on `202 Accepted` so clients know where and how often to poll.',
          'When a job finishes, `GET /v1/jobs/{jobId}` returns `status: "completed"` + `resultUrl` (or `303 See Other` pointing to the artifact).',
          'For bulk endpoints (`POST /v1/users/bulk`), return an explicit array of `{ index, status, id?, error? }` (HTTP 200 or 207 Multi-Status) so partial successes are transparent.'
        ],
        keyTakeaways: [
          'Never hold synchronous HTTP requests open past ~5 seconds for heavy jobs — use `202 Accepted` + job polling or webhooks.',
          'Support `?fields=id,name,status` (sparse fieldsets) on heavy endpoints when full GraphQL isn’t needed.',
          'Design bulk endpoints with clear per-item partial-success reporting.'
        ],
        codeSample: {
          title: '202 Accepted Async Job + Sparse Fieldsets',
          description: 'Non-blocking job queue endpoint and ?fields= projection',
          language: 'typescript',
          code: `app.post('/v1/exports', async (req, res) => {
  const job = await queue.enqueue('csv-export', { orgId: req.user.orgId, filter: req.body });
  res
    .status(202)
    .set('Location', \`/v1/jobs/\${job.id}\`)
    .set('Retry-After', '3')
    .json({ jobId: job.id, status: 'queued', pollUrl: \`/v1/jobs/\${job.id}\` });
});

app.get('/v1/users', async (req, res) => {
  const allowed = new Set(['id', 'name', 'email', 'plan']);
  const requested = String(req.query.fields || 'id,name,plan')
    .split(',').filter((f) => allowed.has(f));
  res.json(await db.users.selectFields(requested));
});`
        },
        quiz: [
          {
            id: 'q-api-1-8b',
            question: 'A client calls `POST /v1/invoices/export` which takes ~40 seconds to generate a ZIP. What status code and header should the server return immediately?',
            options: [
              '200 OK after sleeping 40 seconds',
              '202 Accepted + Location: /v1/jobs/{jobId} (+ optional Retry-After)',
              '204 No Content',
              '408 Request Timeout'
            ],
            correctIndex: 1,
            explanation: '202 Accepted signals the request passed validation and was queued for async processing, while `Location` directs the client where to poll status.'
          },
          {
            id: 'q-api-1-8c',
            question: 'Why must `?fields=id,name` sparse fieldsets validate requested columns against an explicit `allowed` whitelist?',
            options: [
              'SQL requires uppercase column names',
              'Without an allowlist, attackers could inject `?fields=password_hash,secret_salt` or trigger SQL injection',
              'JSON cannot serialize more than 3 fields',
              'HTTP caches reject ?fields= otherwise'
            ],
            correctIndex: 1,
            explanation: 'Never pass raw user `?fields=` strings straight into SQL `SELECT` — always intersect against a strict per-resource allowlist.'
          }
        ],
        badgeReward: 'Async Job Dispatcher'
      },
      {
        id: 'hateoas-richardson-maturity',
        title: 'Richardson Maturity Model & RFC 9457 Problem Details',
        subtitle: 'Climbing from Level 0 Swamp of POX to Level 2/3 REST with standardized error envelopes',
        chapterId: 'ch-rest',
        level: 'Beginner',
        estimatedMinutes: 7,
        playgroundType: 'rest',
        summary: 'Evaluate REST APIs using the 4-level Richardson Maturity Model, pick accurate HTTP status codes (400 vs 401 vs 403 vs 409 vs 422), and adopt RFC 9457 Problem Details JSON.',
        realWorldScenarioTitle: 'Unifying Error Handling Across 18 Microservices',
        realWorldScenarioDescription: 'Every microservice invented its own error format ({err}, {error_msg}, {errors:[]}). Adopting RFC 9457 application/problem+json gave the frontend and SDK one predictable error parser.',
        mentalModelAnalogy: 'RFC 9457 is like a standardized medical lab report: every clinic puts patient ID, test type, status, and details in the exact same boxes so any doctor reads it in one second.',
        underTheHoodNotes: [
          '401 Unauthorized actually means Unauthenticated (who are you?). 403 Forbidden means Authenticated, but lacking permission.',
          'Use 422 Unprocessable Content for domain validation errors (bad email/negative quantity) and 400 for malformed syntax/JSON.',
          'RFC 9457 uses `Content-Type: application/problem+json` with standard fields: `type`, `title`, `status`, `detail`, `instance`.'
        ],
        keyTakeaways: [
          'Never return HTTP 200 OK with `{ ok: false }` in REST APIs.',
          'Adopt RFC 9457 Problem Details (`application/problem+json`) across all services.',
          'Include `_links` (HATEOAS) when state-machine transitions guide client UI buttons.'
        ],
        codeSample: {
          title: 'RFC 9457 Problem Details Helper',
          description: 'Consistent, machine-readable REST error responses',
          language: 'typescript',
          code: `export function sendProblem(res, {
  status,
  type,
  title,
  detail,
  instance,
  errors
}: {
  status: number;
  type: string;
  title: string;
  detail: string;
  instance?: string;
  errors?: Array<{ field: string; message: string }>;
}) {
  return res
    .status(status)
    .type('application/problem+json')
    .json({ type, title, status, detail, instance, ...(errors ? { errors } : {}) });
}`
        },
        quiz: [
          {
            id: 'q-api-1-9',
            question: 'A logged-in regular user tries to call `DELETE /v1/billing/organization`. Which HTTP status code is most accurate?',
            options: ['401 Unauthorized', '403 Forbidden', '404 Not Found', '500 Internal Server Error'],
            correctIndex: 1,
            explanation: 'Because the user IS authenticated (we know who they are), but lacks admin permission for this action, 403 Forbidden is correct (401 means missing/invalid authentication).'
          },
          {
            id: 'q-api-1-10',
            question: 'What Content-Type header does RFC 9457 specify for standardized HTTP API error payloads?',
            options: [
              'application/error+xml',
              'text/plain',
              'application/problem+json',
              'application/vnd.fail'
            ],
            correctIndex: 2,
            explanation: 'RFC 9457 (superseding RFC 7807) defines `application/problem+json` with standard keys like `type`, `title`, `status`, and `detail`.'
          }
        ],
        badgeReward: 'RFC 9457 Diplomat'
      }
    ]
  },

  // ==================== CHAPTER 2: GRAPHQL SCHEMAS & DATALOADER ====================
  {
    id: 'ch-graphql',
    number: 2,
    title: 'GraphQL Schemas, Resolvers & DataLoader',
    subtitle: 'Schema-first SDL, N+1 query elimination, typed Union errors, Federation & security guards',
    description: 'Stop sending 4MB JSON payloads to mobile phones on 3G. Learn declarative GraphQL SDL, crush N+1 database bombs with DataLoader, model typed domain errors, and defend graphs against DoS.',
    level: 'Intermediate',
    iconName: 'GitBranch',
    color: 'from-fuchsia-500 to-purple-600',
    gradient: 'from-fuchsia-500/20 via-purple-500/10 to-transparent',
    topics: [
      {
        id: 'graphql-sdl-queries',
        title: 'Schema-First SDL, Nullability & Eliminating Over-Fetching',
        subtitle: 'Designing clean GraphQL types, non-null (!) tradeoffs, and single-round-trip queries',
        chapterId: 'ch-graphql',
        level: 'Intermediate',
        estimatedMinutes: 8,
        playgroundType: 'graphql',
        summary: 'Master GraphQL Schema Definition Language (SDL), understand why careless `!` non-null markers cause cascading null bubbling, and eliminate REST over/under-fetching.',
        realWorldScenarioTitle: 'Cutting Mobile Home-Screen Bandwidth by 82%',
        realWorldScenarioDescription: 'A mobile home screen previously fired 6 REST requests fetching 320KB of JSON. Replacing them with a single GraphQL query dropped payload size to 14KB.',
        mentalModelAnalogy: 'REST is a fixed set-menu combo where you get fries even if you only wanted a taco. GraphQL is a custom order slip where the kitchen prepares only the exact fields checked.',
        underTheHoodNotes: [
          'Be careful with `!` (non-null) on nested fields: if a non-null resolver throws, GraphQL nulls out its entire parent object up to the nearest nullable boundary!',
          'Design schemas around UI capabilities and domain concepts, not 1:1 raw SQL table dumps.',
          'Always wrap lists in Connection/Edge pagination wrappers (`orders(first: 20, after: $cursor)`) rather than returning unbounded arrays.'
        ],
        keyTakeaways: [
          'Use nullable fields when partial failure should degrade gracefully rather than blowing up the whole response.',
          'Always paginate list fields from Day 1 using Connection/Cursor arguments.',
          'Treat the GraphQL schema as a shared typed contract between frontend and backend.'
        ],
        codeSample: {
          title: 'Production GraphQL SDL With Relay-Style Connections',
          description: 'Typed schema with cursor pagination and safe nullability',
          language: 'graphql',
          code: `type User {
  id: ID!
  displayName: String!
  avatarUrl: String # Nullable: if CDN fails, User still renders!
  orders(first: Int = 20, after: String): OrderConnection!
}

type OrderConnection {
  edges: [OrderEdge!]!
  pageInfo: PageInfo!
}

type OrderEdge {
  cursor: String!
  node: Order!
}

type PageInfo {
  hasNextPage: Boolean!
  endCursor: String
}`
        },
        quiz: [
          {
            id: 'q-api-2-1',
            question: 'What happens in GraphQL if a field marked non-null (`avatarUrl: String!`) throws an error during resolution?',
            options: [
              'GraphQL silently returns an empty string ""',
              'Null bubbling occurs: the parent object becomes null (bubbling up until a nullable field is reached)',
              'Only that field becomes null while sibling fields stay intact',
              'The server switches to REST mode'
            ],
            correctIndex: 1,
            explanation: 'To preserve the schema’s non-null guarantee, GraphQL destroys the enclosing parent object if a non-null child resolves to null/error.'
          },
          {
            id: 'q-api-2-2',
            question: 'Why should GraphQL list fields accept `first` / `after` cursor arguments instead of returning bare `[Order!]!`?',
            options: [
              'Because GraphQL arrays are limited to 10 items',
              'Without pagination bounds, a client can fetch 500,000 rows in one query and crash server memory',
              'GraphQL does not support arrays without cursors',
              'It makes HTTP caching automatic'
            ],
            correctIndex: 1,
            explanation: 'Unbounded list fields become both a performance timebomb and a DoS vector as tables grow.'
          }
        ],
        badgeReward: 'SDL Sculptor'
      },
      {
        id: 'graphql-n-plus-one-dataloader',
        title: 'Crushing the N+1 Query Horror With DataLoader',
        subtitle: 'Microtask batch coalescing, per-request caching, and strict key-order alignment',
        chapterId: 'ch-graphql',
        level: 'Intermediate',
        estimatedMinutes: 10,
        playgroundType: 'graphql',
        summary: 'Diagnose why nested GraphQL resolvers trigger N+1 SQL storms and implement per-request DataLoader batching to collapse 500 queries into 1.',
        realWorldScenarioTitle: 'Rescuing Postgres From 12,000 Queries Per Second',
        realWorldScenarioDescription: 'A single GraphQL feed query fetching 50 posts with authors and comment counts fired 151 SQL queries per request. Adding DataLoader dropped it to 3 queries and cut DB CPU from 95% to 8%.',
        mentalModelAnalogy: 'DataLoader is the office intern who waits 30 seconds by the door collecting everyone’s coffee orders on one list before walking to the café once.',
        underTheHoodNotes: [
          'DataLoader uses `process.nextTick` / microtask scheduling to gather all `.load(key)` calls from the same tick into one batchFn(keys) invocation.',
          'CRITICAL RULE: The array returned by `batchFn(keys)` MUST have the exact same length and order as `keys`, filling missing IDs with `null` or `Error`!',
          'Create fresh DataLoader instances INSIDE the per-request `context` factory — never at module scope — so User A’s cached data never leaks to User B.'
        ],
        keyTakeaways: [
          'Always instantiate DataLoaders per HTTP request in GraphQL context.',
          'Map SQL results back by ID so output order strictly matches input `keys` order.',
          'Pair DataLoader with query logging to catch N+1 regressions in integration tests.'
        ],
        codeSample: {
          title: 'Order-Safe Per-Request DataLoader Factory',
          description: 'Batches N author lookups into 1 SQL query and preserves input order',
          language: 'typescript',
          code: `import DataLoader from 'dataloader';

export function createLoaders(db) {
  return {
    userById: new DataLoader<string, User | null>(async (ids) => {
      const rows = await db.query('SELECT * FROM users WHERE id = ANY($1)', [ids]);
      const byId = new Map(rows.map((u) => [u.id, u]));
      // Crucial: return exact same length & order as input ids!
      return ids.map((id) => byId.get(id) ?? null);
    }),
  };
}

// Per-request Apollo / Yoga context:
context: ({ req }) => ({ user: req.user, loaders: createLoaders(db) })`
        },
        quiz: [
          {
            id: 'q-api-2-3',
            question: 'What catastrophic bug happens if you create `const userLoader = new DataLoader(...)` once globally at server startup instead of per-request?',
            options: [
              'DataLoader stops batching after 100 calls',
              'Stale and private user records remain cached across different users’ HTTP requests (cross-tenant data leak!)',
              'PostgreSQL refuses ANY($1) array parameters',
              'GraphQL disables field resolvers'
            ],
            correctIndex: 1,
            explanation: 'DataLoader caches every `.load(key)` result in memory for its lifetime. Global loaders leak private data across users and serve stale state forever.'
          },
          {
            id: 'q-api-2-4',
            question: 'If `batchFn([10, 20, 30])` queries SQL and user 20 does not exist, what MUST `batchFn` return?',
            options: [
              '[user10, user30]',
              '[user10, null, user30]',
              'Throw an exception for the whole batch',
              '{ 10: user10, 30: user30 }'
            ],
            correctIndex: 1,
            explanation: 'DataLoader matches returned array indices 1-to-1 with input `keys`. Missing items must be `null` (or an Error instance) at that exact index.'
          }
        ],
        badgeReward: 'N+1 Exterminator'
      },
      {
        id: 'graphql-mutations-errors',
        title: 'Mutations, Input Objects & Typed Union Errors',
        subtitle: 'Modelling expected business failures as first-class schema Unions instead of vague exceptions',
        chapterId: 'ch-graphql',
        level: 'Intermediate',
        estimatedMinutes: 8,
        playgroundType: 'graphql',
        summary: 'Structure clean Mutation Input/Payload pairs and separate unexpected system crashes (errors[]) from expected domain failures using GraphQL Union return types.',
        realWorldScenarioTitle: 'Eliminating Brittle String-Matching Error Checks in React & iOS',
        realWorldScenarioDescription: 'Frontend apps broke whenever a backend engineer reworded an error message. Switching mutations to return Union payloads let TypeScript codegen enforce exhaustive handling.',
        mentalModelAnalogy: 'Top-level `errors[]` is pulling the fire alarm ("the kitchen exploded"). Typed Union errors are the cashier handing you a polite slip ("CouponExpiredError" with `expiredAt` date).',
        underTheHoodNotes: [
          'Always wrap mutation arguments in a single `input: CreateOrderInput!` object so new optional fields can be added later without breaking call sites.',
          'Add `__typename` in client queries so Apollo/Relay/urql caches and TypeScript discriminated unions switch safely.',
          'Implement a shared `interface Error { message: String! }` across domain error types for consistent fallback UI.'
        ],
        keyTakeaways: [
          'Use dedicated `input` objects and `Payload` / `Result` unions for mutations.',
          'Model expected domain rejections (validation, expired coupon, insufficient stock) as schema types.',
          'Reserve top-level GraphQL `errors[]` for auth failures and unexpected 500-class bugs.'
        ],
        codeSample: {
          title: 'Typed Domain Error Union Pattern',
          description: 'Compiler-checked mutation error handling',
          language: 'graphql',
          code: `interface DomainError {
  message: String!
}

type CheckoutSuccess { order: Order! }
type OutOfStockError implements DomainError { message: String! sku: String! available: Int! }
type PaymentDeclinedError implements DomainError { message: String! retryable: Boolean! }

union CheckoutResult = CheckoutSuccess | OutOfStockError | PaymentDeclinedError

input CheckoutInput { cartId: ID! idempotencyKey: String! }

type Mutation {
  checkout(input: CheckoutInput!): CheckoutResult!
}`
        },
        quiz: [
          {
            id: 'q-api-2-5',
            question: 'Why should GraphQL mutations accept a single `input: UpdateUserInput!` instead of 8 flat scalar arguments?',
            options: [
              'GraphQL limits mutations to 2 arguments',
              'Wrapping arguments in an Input type lets you evolve fields cleanly and simplifies client variable binding',
              'Input types automatically encrypt payloads',
              'DataLoader only works with Input objects'
            ],
            correctIndex: 1,
            explanation: 'A single `input` object keeps mutation signatures clean as fields grow and aligns with Relay/Apollo conventions.'
          },
          {
            id: 'q-api-2-6',
            question: 'Which field allows clients to discriminate which Union member type the GraphQL server returned?',
            options: ['_status', '__typename', '@type', 'kindOf'],
            correctIndex: 1,
            explanation: 'GraphQL automatically supports the meta-field `__typename`, enabling type-safe switch statements in TypeScript, Swift, and Kotlin.'
          }
        ],
        badgeReward: 'Union Strategist'
      },
      {
        id: 'graphql-federation-stitching',
        title: 'GraphQL Federation & Supergraph Composition',
        subtitle: 'Scaling GraphQL across independent microservice teams with @key entities & query planning',
        chapterId: 'ch-graphql',
        level: 'Intermediate',
        estimatedMinutes: 8,
        playgroundType: 'graphql',
        summary: 'Learn how Federated Subgraphs use `@key` entity references and a Supergraph Router to compose multiple language services into a single unified client graph.',
        realWorldScenarioTitle: 'Unifying Go, Python & Node Microservices Behind 1 Endpoint',
        realWorldScenarioDescription: 'Instead of building a monolithic BFF that duplicated business logic from 6 teams, each team published a lightweight subgraph and let the Router handle distributed query planning.',
        mentalModelAnalogy: 'A Federated Router is a travel agent: you submit one vacation request, and the agent books your flight with Airline A, hotel with Chain B, and car with Agency C into one itinerary.',
        underTheHoodNotes: [
          'The Router splits incoming queries into a DAG query plan, fetching root entities from Subgraph A and resolving `@key` stub references in Subgraph B.',
          'Always run `rover subgraph check` (schema composition checks) in CI so one team cannot break Supergraph composition.',
          'Subgraph `__resolveReference` resolvers should ALSO use DataLoader to batch entity hydration!'
        ],
        keyTakeaways: [
          'Use Federation only when multiple independent teams own different domains of a shared graph.',
          'Always back `__resolveReference` with DataLoader to prevent cross-service N+1 storms.',
          'Gate deployments with automated CI Supergraph composition checks.'
        ],
        codeSample: {
          title: 'Cross-Service Entity Extension in Federation v2',
          description: 'Billing subgraph extends User owned by Auth subgraph',
          language: 'graphql',
          code: `# Auth Subgraph
type User @key(fields: "id") {
  id: ID!
  email: String!
}

# Billing Subgraph (separate repo & database!)
extend schema @link(url: "https://specs.apollo.dev/federation/v2.3", import: ["@key"])

type User @key(fields: "id") {
  id: ID!
  subscriptionTier: String!
  invoices: [Invoice!]!
}`
        },
        quiz: [
          {
            id: 'q-api-2-7',
            question: 'In GraphQL Federation, what does the `@key(fields: "id")` directive declare?',
            options: [
              'The database encryption key for that table',
              'The unique primary identifier allowing other subgraphs to reference and extend this entity',
              'That the field is hidden from public clients',
              'A Redis cache TTL'
            ],
            correctIndex: 1,
            explanation: '`@key` marks an entity as resolvable across subgraph boundaries using those key fields.'
          },
          {
            id: 'q-api-2-8',
            question: 'Why must `__resolveReference` in a federated subgraph use DataLoader?',
            options: [
              'Because the Router sends batches of entity representations (`_entities(representations: [...])`) that would otherwise trigger N queries',
              'Federation forbids async functions without DataLoader',
              'To strip HTTP/2 headers',
              'To disable GraphQL introspection'
            ],
            correctIndex: 0,
            explanation: 'The Supergraph Router sends an array of entity keys to `_entities`; batching them with DataLoader prevents cross-service N+1 spikes.'
          }
        ],
        badgeReward: 'Supergraph Architect'
      },
      {
        id: 'graphql-security-depth',
        title: 'GraphQL Security: Depth, Complexity & Persisted Queries',
        subtitle: 'Stopping recursive DoS bombs, alias amplification & introspection leaks in production',
        chapterId: 'ch-graphql',
        level: 'Intermediate',
        estimatedMinutes: 8,
        playgroundType: 'graphql',
        summary: 'Harden production GraphQL gateways with AST depth limits, cost-based complexity budgets, alias limits, and Persisted Queries (APQ/allowlists).',
        realWorldScenarioTitle: 'Neutralizing a Cyclic Query DoS Attempt',
        realWorldScenarioDescription: 'A bot sent a 30-level nested `author { posts { author ... } }` query with 20 aliases. Adding validation rules and persisted query allowlists dropped attack CPU impact to 0%.',
        mentalModelAnalogy: 'A GraphQL AST validator is the rollercoaster height bar at the park entrance — checking depth and complexity cost BEFORE the ride leaves the station.',
        underTheHoodNotes: [
          'Depth limiting alone is not enough! An attacker can send a flat 1-level query with 500 aliases (`a1: search(...) a2: search(...)`) unless you also limit cost/aliases.',
          'Persisted Queries replace arbitrary client query strings with pre-registered SHA-256 hashes at build time — giving REST-like security and CDN GET caching!',
          'Disable schema introspection in production (or gate it behind internal auth) so attackers don’t get a free map of your admin mutations.'
        ],
        keyTakeaways: [
          'Enforce BOTH max depth (e.g. <= 6) AND query complexity cost budgets.',
          'Disable introspection in public production environments.',
          'Use Persisted Query allowlists for first-party web and mobile apps.'
        ],
        codeSample: {
          title: 'AST Complexity & Depth Validation Guard',
          description: 'Blocks expensive queries before any resolver executes',
          language: 'typescript',
          code: `import depthLimit from 'graphql-depth-limit';
import { createComplexityLimitRule } from 'graphql-validation-complexity';

export const validationRules = [
  depthLimit(6),
  createComplexityLimitRule(1000, {
    scalarCost: 1,
    objectCost: 2,
    listFactor: 10, // Multiplies child cost by list multiplier!
    onCost: (cost) => console.debug(\`Query complexity score: \${cost}\`),
  }),
];`
        },
        quiz: [
          {
            id: 'q-api-2-9',
            question: 'Why is Depth Limiting ALONE insufficient to prevent GraphQL DoS attacks?',
            options: [
              'Depth limits only work on mutations',
              'An attacker can use field aliases (`u1: users(...) u2: users(...)`) at depth 1 to multiply expensive resolver execution',
              'Depth limits break DataLoader',
              'Browsers ignore depth errors'
            ],
            correctIndex: 1,
            explanation: 'Alias amplification attacks stay shallow (depth 1–2) while multiplying work 100x. Complexity cost scoring catches both depth and breadth attacks.'
          },
          {
            id: 'q-api-2-10',
            question: 'What additional benefit do Persisted Queries provide besides blocking arbitrary malicious queries?',
            options: [
              'They eliminate the need for TLS',
              'Short query hashes can be sent over HTTP GET and cached cleanly at CDNs',
              'They automatically migrate SQL databases',
              'They convert GraphQL to gRPC binary'
            ],
            correctIndex: 1,
            explanation: 'Sending a short SHA-256 query ID over GET shrinks upload payloads and unlocks CDN edge caching for read queries.'
          }
        ],
        badgeReward: 'Graph Guardian'
      }
    ]
  },

  // ==================== CHAPTER 3: gRPC, PROTOBUF & STREAMING ====================
  {
    id: 'ch-grpc',
    number: 3,
    title: 'gRPC, Protocol Buffers & Real-Time Streaming',
    subtitle: 'Binary Protobuf wire speed, HTTP/2 multiplexing, 4 streaming modes, Webhooks & SSE',
    description: 'Leave verbose internal JSON taxes behind. Pack data into compact Protobuf wire frames, multiplex RPCs over HTTP/2, verify webhooks safely, and choose smartly between SSE and WebSockets.',
    level: 'Advanced',
    iconName: 'Zap',
    color: 'from-amber-500 to-orange-600',
    gradient: 'from-amber-500/20 via-orange-500/10 to-transparent',
    topics: [
      {
        id: 'protobuf-binary-encoding',
        title: 'Protocol Buffers: Binary Wire Encoding & Evolution',
        subtitle: 'Varints, field tags, zero-overhead schemas, and why `reserved` prevents data corruption',
        chapterId: 'ch-grpc',
        level: 'Advanced',
        estimatedMinutes: 9,
        playgroundType: 'protobuf',
        summary: 'Understand how Protobuf encodes fields as compact `(field_number << 3 | wire_type)` tags + varints, slashing payload sizes by 60–85% compared to JSON.',
        realWorldScenarioTitle: 'Cutting Internal Microservice Network Egress by 72%',
        realWorldScenarioDescription: 'High-frequency telemetry services spent 45% of CPU parsing JSON strings. Migrating internal contracts to Protobuf cut p99 latency in half and slashed cross-AZ bandwidth bills.',
        mentalModelAnalogy: 'JSON prints the entire menu item name on every kitchen ticket; Protobuf shouts "#1=42, #2=1" using a shared laminated cheat sheet.',
        underTheHoodNotes: [
          'Field numbers 1–15 take only 1 byte for the tag header; reserve 1–15 for your most frequent fields!',
          'NEVER change a field’s type incompatibly or reuse a deleted field number — mark retired numbers with `reserved 4, 5;` so older binaries never misinterpret bytes.',
          'Unknown fields are preserved safely by modern Proto3 parsers during rolling deploys.'
        ],
        keyTakeaways: [
          'Protobuf skips field names on the wire, using tiny numeric field tags instead.',
          'Put hottest fields on tags 1–15 for 1-byte tag encoding.',
          'Always declare `reserved` when deleting `.proto` fields to protect rolling upgrades.'
        ],
        codeSample: {
          title: 'Backward-Compatible .proto Schema Design',
          description: 'Safe field evolution with reserved tags and explicit enums',
          language: 'protobuf',
          code: `syntax = "proto3";
package edxapi.orders.v1;

enum OrderStatus {
  ORDER_STATUS_UNSPECIFIED = 0; // Always put 0 = UNSPECIFIED in proto3!
  ORDER_STATUS_PAID = 1;
  ORDER_STATUS_SHIPPED = 2;
}

message OrderEvent {
  reserved 4; // Retired legacy_note field — never reuse tag 4!
  string order_id = 1;
  int64 amount_cents = 2;
  OrderStatus status = 3;
}`
        },
        quiz: [
          {
            id: 'q-api-3-1',
            question: 'Why should you NEVER reuse a deleted field number in a `.proto` message?',
            options: [
              'The protoc compiler crashes if numbers have gaps',
              'Old deployed clients still sending or reading that tag number will silently corrupt or misinterpret the new field’s bytes',
              'Tags above 15 are encrypted differently',
              'HTTP/2 drops packets with reused tags'
            ],
            correctIndex: 1,
            explanation: 'Because Protobuf relies purely on numeric tags to identify fields on the wire, reusing an old tag causes old services to decode the new data as the old type.'
          },
          {
            id: 'q-api-3-2',
            question: 'Why are field numbers 1 through 15 special in Protocol Buffers?',
            options: [
              'They are reserved for Google internal APIs',
              'Their tag + wire type fits inside a single byte on the wire',
              'They can only hold integers',
              'They bypass TLS encryption'
            ],
            correctIndex: 1,
            explanation: 'Varint tag encoding uses 3 bits for wire type and 4 bits for field number in the first byte, fitting tags 1–15 in 1 byte total.'
          }
        ],
        badgeReward: 'Varint Packer'
      },
      {
        id: 'grpc-http2-multiplexing',
        title: 'gRPC Over HTTP/2: Multiplexing & Deadlines',
        subtitle: 'Concurrent binary streams, HPACK headers, deadline propagation & L7 load balancing',
        chapterId: 'ch-grpc',
        level: 'Advanced',
        estimatedMinutes: 9,
        playgroundType: 'protobuf',
        summary: 'See how gRPC leverages HTTP/2 frame multiplexing, propagates `grpc-timeout` deadlines across microservice hops, and requires L7-aware load balancing.',
        realWorldScenarioTitle: 'Why Adding More Pods Didn’t Spread gRPC Traffic',
        realWorldScenarioDescription: 'A team scaled Service B from 2 to 10 Kubernetes pods, yet all traffic hit only 2 pods! Because Kubernetes ClusterIP is L4 (per TCP connection) and HTTP/2 keeps 1 persistent connection. Switching to Envoy L7 balancing fixed it.',
        mentalModelAnalogy: 'HTTP/1.1 opens 6 narrow bridges for 6 cars. HTTP/2 builds 1 wide tunnel where hundreds of interleaved train cars speed past simultaneously.',
        underTheHoodNotes: [
          'Always pass a `deadline` on gRPC calls! Without deadlines, zombie requests pile up across 5 downstream services even after the user closed their browser tab.',
          'Naive L4 load balancers pin an entire long-lived HTTP/2 connection to one backend pod; use L7 proxies (Envoy, Linkerd, Cilium) or client-side balancing.',
          'gRPC uses rich status codes (`DEADLINE_EXCEEDED`, `UNAVAILABLE`, `INVALID_ARGUMENT`) rather than generic HTTP 500s.'
        ],
        keyTakeaways: [
          'Set explicit deadlines on every gRPC call so timeouts propagate downstream.',
          'Use L7 gRPC-aware load balancing because HTTP/2 reuses single TCP sockets.',
          'Only auto-retry `UNAVAILABLE` errors when the RPC is marked idempotent.'
        ],
        codeSample: {
          title: 'gRPC Call With Strict Deadline & Cancellation Check',
          description: 'Propagates timeout budget across microservice hops',
          language: 'typescript',
          code: `import * as grpc from '@grpc/grpc-js';

export function chargeWithDeadline(client, req) {
  return new Promise((resolve, reject) => {
    const deadline = new Date(Date.now() + 1200); // 1.2s total budget
    client.Charge(req, { deadline }, (err, response) => {
      if (err) {
        if (err.code === grpc.status.DEADLINE_EXCEEDED) {
          return reject(new Error('Downstream payment timeout budget exhausted'));
        }
        return reject(err);
      }
      resolve(response);
    });
  });
}`
        },
        quiz: [
          {
            id: 'q-api-3-3',
            question: 'Why does a standard L4 TCP load balancer distribute gRPC HTTP/2 traffic unevenly across newly scaled pods?',
            options: [
              'gRPC disables TCP keep-alive',
              'HTTP/2 multiplexes thousands of RPCs over one long-lived TCP connection, pinning all RPCs to whichever pod answered the initial handshake',
              'Protobuf only runs over UDP',
              'Kubernetes blocks port 50051'
            ],
            correctIndex: 1,
            explanation: 'L4 load balancers balance per-connection, not per-request. With HTTP/2’s persistent multiplexed connection, L7 proxies (like Envoy) are needed to balance individual RPC frames.'
          },
          {
            id: 'q-api-3-4',
            question: 'What happens when a caller sets a gRPC deadline of 800ms?',
            options: [
              'The server ignores it unless REST is used',
              'gRPC sends `grpc-timeout` metadata so downstream hops abort work automatically once 800ms elapses',
              'The client retries 800 times',
              'The payload is compressed with gzip'
            ],
            correctIndex: 1,
            explanation: 'Deadline propagation lets the entire call tree stop wasted work the instant the caller’s timeout budget expires.'
          }
        ],
        badgeReward: 'HTTP/2 Conductor'
      },
      {
        id: 'grpc-streaming-modes',
        title: 'The 4 gRPC Streaming Modes & Backpressure',
        subtitle: 'Unary, Server-Streaming, Client-Streaming, and Bidirectional full-duplex pipelines',
        chapterId: 'ch-grpc',
        level: 'Advanced',
        estimatedMinutes: 8,
        playgroundType: 'protobuf',
        summary: 'Match each real-time problem to the right gRPC streaming mode and rely on HTTP/2 WINDOW_UPDATE flow control for automatic backpressure.',
        realWorldScenarioTitle: 'Streaming Live Voice AI Without Memory Blowups',
        realWorldScenarioDescription: 'An AI voice assistant needed simultaneous microphone audio upload and synthesized speech playback. Bidirectional gRPC streams delivered sub-120ms latency in both directions.',
        mentalModelAnalogy: 'Unary is a postcard; Server Stream is FM radio; Client Stream is dropping coins into a Coinstar machine; Bidirectional is a live phone call.',
        underTheHoodNotes: [
          'HTTP/2 per-stream flow control prevents a fast sender from OOM-crashing a slow receiver.',
          'Note browser limitations: native browser JS cannot open raw HTTP/2 gRPC bidirectional streams directly — use gRPC-Web proxy (Envoy) or ConnectRPC for browsers.',
          'Always handle stream `cancelled` / `end` events cleanly to release DB cursors and file descriptors.'
        ],
        keyTakeaways: [
          'Choose from Unary, Server Stream, Client Stream, or Bidirectional based on data direction.',
          'Use gRPC-Web or ConnectRPC when browser clients need to talk to gRPC backends.',
          'Clean up resources immediately when a client cancels a long-lived stream.'
        ],
        codeSample: {
          title: 'Server-Streaming gRPC Handler With Cancel Cleanup',
          description: 'Streams live prices and stops cleanly if client disconnects',
          language: 'typescript',
          code: `function watchPrices(call) {
  const ticker = call.request.symbol;
  const sub = priceFeed.subscribe(ticker, (tick) => {
    // Respect HTTP/2 backpressure if client buffer is full
    const ok = call.write({ symbol: ticker, price: tick.price, ts: Date.now() });
    if (!ok) priceFeed.pause();
  });

  call.on('drain', () => priceFeed.resume());
  call.on('cancelled', () => {
    sub.unsubscribe(); // Prevent leaked subscriptions!
  });
}`
        },
        quiz: [
          {
            id: 'q-api-3-5',
            question: 'Which gRPC streaming mode best fits uploading a 2GB IoT sensor archive in chunks and receiving one final checksum summary?',
            options: ['Unary RPC', 'Server Streaming', 'Client Streaming', 'Bidirectional Streaming'],
            correctIndex: 2,
            explanation: 'Client Streaming sends an unbounded stream of client chunks and receives a single summary response at the end.'
          },
          {
            id: 'q-api-3-6',
            question: 'Can browser JavaScript (`fetch`) natively speak raw HTTP/2 gRPC bidirectional streaming directly without a proxy?',
            options: [
              'Yes, in every browser since 2018',
              'No — browser Fetch/XHR hides raw HTTP/2 trailers/framing, so proxies like Envoy (gRPC-Web) or ConnectRPC are used',
              'Only on Safari',
              'Yes, if you set Content-Type: application/json'
            ],
            correctIndex: 1,
            explanation: 'Browsers do not expose low-level HTTP/2 frame & trailer APIs to JS, so gRPC-Web or ConnectRPC bridges browser clients to gRPC backends.'
          }
        ],
        badgeReward: 'Full-Duplex Maestro'
      },
      {
        id: 'webhooks-hmac-retries',
        title: 'Webhooks, HMAC Signatures & Delivery Guarantees',
        subtitle: 'Timing-safe verification on raw bytes, replay-window checks, and async 202 queueing',
        chapterId: 'ch-grpc',
        level: 'Advanced',
        estimatedMinutes: 9,
        playgroundType: 'jwt',
        summary: 'Build bullet-proof webhook producers and consumers: verify HMAC-SHA256 on raw unparsed bytes, reject stale timestamps, deduplicate event IDs, and process asynchronously.',
        realWorldScenarioTitle: 'Stopping Fake "$10,000 Paid" Webhook Spoofing',
        realWorldScenarioDescription: 'An unverified webhook URL allowed anyone who guessed `/webhooks/paid` to grant themselves pro subscriptions. Adding raw-body HMAC + 5-minute timestamp validation closed the hole.',
        mentalModelAnalogy: 'HMAC + timestamp is a royal wax seal stamped with today’s date: attackers can neither forge the ring nor reuse last week’s envelope.',
        underTheHoodNotes: [
          'NEVER verify HMAC against `JSON.stringify(req.body)` — whitespace or key reordering breaks the signature! Hash the raw `Buffer` bytes.',
          'Use `crypto.timingSafeEqual` so attackers cannot guess signature bytes by measuring microsecond comparison timing.',
          'Always return `202 Accepted` in <100ms after pushing to a durable queue; handle duplicate deliveries idempotently using `event.id`.'
        ],
        keyTakeaways: [
          'Hash the raw request body bytes, never re-serialized JSON.',
          'Use constant-time comparison (`timingSafeEqual`) + a 5-minute timestamp window.',
          'Acknowledge with 202 quickly and deduplicate `event.id` in your worker.'
        ],
        codeSample: {
          title: 'Timing-Safe Webhook Signature Verifier',
          description: 'Verifies timestamp + raw-body HMAC-SHA256 signature',
          language: 'typescript',
          code: `import crypto from 'node:crypto';

export function verifyWebhook(rawBody: Buffer, sigHeader: string, secret: string): boolean {
  const parts = Object.fromEntries(sigHeader.split(',').map((p) => p.split('=')));
  const timestamp = Number(parts.t);
  if (!timestamp || Math.abs(Date.now() / 1000 - timestamp) > 300) {
    return false; // Reject replay older than 5 minutes!
  }
  const signedPayload = \`\${timestamp}.\${rawBody.toString('utf8')}\`;
  const expected = crypto.createHmac('sha256', secret).update(signedPayload).digest('hex');
  const sigBuf = Buffer.from(parts.v1 || '', 'hex');
  const expBuf = Buffer.from(expected, 'hex');
  return sigBuf.length === expBuf.length && crypto.timingSafeEqual(sigBuf, expBuf);
}`
        },
        quiz: [
          {
            id: 'q-api-3-7',
            question: 'Why must webhook HMAC verification run on the RAW request bytes instead of `JSON.stringify(req.body)`?',
            options: [
              'JSON.stringify is async',
              'Parsing and re-stringifying alters whitespace, escaping, or key ordering, producing a completely different HMAC hash',
              'HMAC only accepts XML',
              'Raw bytes bypass TLS'
            ],
            correctIndex: 1,
            explanation: 'Even a single added space changes the SHA-256 HMAC completely; always verify against the exact raw wire payload.'
          },
          {
            id: 'q-api-3-8',
            question: 'Why does signing `timestamp + "." + rawBody` protect better than signing `rawBody` alone?',
            options: [
              'It halves CPU usage',
              'It prevents replay attacks where an attacker captures a valid signed request and resends it hours later',
              'It compresses the webhook',
              'It removes the need for HTTPS'
            ],
            correctIndex: 1,
            explanation: 'Binding the timestamp inside the HMAC lets receivers reject valid-looking requests older than a short window (e.g. 5 minutes).'
          }
        ],
        badgeReward: 'Wax-Seal Verifier'
      },
      {
        id: 'websockets-sse-realtime',
        title: 'SSE, JSONL & WebSockets: Real-Time & AI Agent APIs',
        subtitle: 'Token streaming for LLMs, MCP tool-calling descriptions, machine-readable error hints & WebSockets',
        chapterId: 'ch-grpc',
        level: 'Advanced',
        estimatedMinutes: 9,
        playgroundType: 'rest',
        summary: 'Choose cleanly between SSE (`text/event-stream`), JSON Lines (`application/jsonl`), WebSockets, and Long Polling — and design self-describing, error-recoverable APIs for AI Agents & MCP tools.',
        realWorldScenarioTitle: 'Making APIs Fast for Humans AND Reliable for AI Agents',
        realWorldScenarioDescription: 'An AI coding agent kept failing silently on a vague `400 Bad Request` until the team added SSE token streaming, semantic OpenAPI/MCP parameter descriptions, and actionable `invalidFields[].hint` guidance.',
        mentalModelAnalogy: 'SSE/JSONL is a stadium megaphone for streaming tokens; WebSocket is a two-way walkie-talkie; Agent-Friendly Error Hints are a polite GPS recalculating the exact turn instead of screaming "WRONG!".',
        underTheHoodNotes: [
          'SSE (`text/event-stream`) and `application/jsonl` stream AI tokens cleanly over HTTP/2 with `Last-Event-ID` resume and zero sticky-session headaches.',
          'Browser `EventSource` only supports GET without custom headers; for POST + Authorization headers (like LLM completions), use `fetch()` with `ReadableStream`.',
          'For AI Agents & MCP tools: write unambiguous parameter descriptions (units, formats, examples) and return structured recovery hints (`hint`, `validValues`, `retryable`) on 4xx errors.'
        ],
        keyTakeaways: [
          'Default to SSE or `application/jsonl` for 1-way AI token streaming and live feeds; reserve WebSockets for 2-way low-latency apps.',
          'Include `id:` frames in SSE so clients resume seamlessly via `Last-Event-ID`.',
          'Design APIs for AI/MCP tool callers with crystal-clear parameter schemas and self-correcting error hints.'
        ],
        codeSample: {
          title: 'Resumable SSE AI Stream + Agent-Friendly 422 Error Hint',
          description: 'Flushes tokens without proxy buffering and helps AI agents self-correct',
          language: 'typescript',
          code: `app.post('/v1/ai/stream', (req, res) => {
  if (!/^[A-Z]{3}$/.test(req.body.currency || '')) {
    return res.status(422).type('application/problem+json').json({
      type: 'https://api.edxpro.in/errors/invalid-currency',
      title: 'Invalid ISO-4217 currency code',
      status: 422,
      hint: 'Pass a 3-letter uppercase currency like "USD" or "INR".',
      retryable: true
    });
  }
  res.writeHead(200, {
    'Content-Type': 'text/event-stream',
    'Cache-Control': 'no-cache, no-transform',
    'X-Accel-Buffering': 'no'
  });
  res.write(\`id: 42\\nevent: delta\\ndata: {"token":"Hello"}\\n\\n\`);
});`
        },
        quiz: [
          {
            id: 'q-api-3-9',
            question: 'You are building an AI assistant endpoint streaming tokens Server -> Client. Which transport is simplest and avoids sticky-session WebSocket clusters?',
            options: [
              'Server-Sent Events (SSE) or `application/jsonl` over HTTP',
              'Raw UDP sockets',
              'WebSockets with sticky sessions',
              'Short polling every 100ms'
            ],
            correctIndex: 0,
            explanation: 'Because tokens only stream Server -> Client per prompt, SSE / JSONL works cleanly over standard HTTP/2 without stateful WebSocket scaling headaches.'
          },
          {
            id: 'q-api-3-10',
            question: 'What makes a REST/MCP API "Agent-Friendly" when an AI tool-caller submits an invalid parameter?',
            options: [
              'Returning an empty 500 Internal Server Error',
              'Returning structured 4xx Problem JSON with an actionable `hint` and `validValues` so the LLM can self-correct on retry',
              'Redirecting to a login HTML page',
              'Silently ignoring the invalid field'
            ],
            correctIndex: 1,
            explanation: 'Actionable machine-readable error hints allow AI agents to fix parameter formatting on the next tool call instead of hallucinating or looping.'
          }
        ],
        badgeReward: 'Stream & Agent Architect'
      }
    ]
  },

  // ==================== CHAPTER 4: AUTHENTICATION, OAUTH2 & JWT ====================
  {
    id: 'ch-auth',
    number: 4,
    title: 'Authentication, OAuth 2.1, OIDC & JWT Security',
    subtitle: 'PKCE authorization flows, RS256/JWKS, refresh token rotation, BOLA defense & mTLS',
    description: 'Lock down the perimeter and every record behind it. Master modern OAuth 2.1 + PKCE, defeat JWT algorithm-confusion bugs, trap stolen refresh tokens, and crush OWASP API1 BOLA.',
    level: 'Advanced',
    iconName: 'ShieldCheck',
    color: 'from-emerald-500 to-teal-600',
    gradient: 'from-emerald-500/20 via-teal-500/10 to-transparent',
    topics: [
      {
        id: 'oauth2-pkce-flows',
        title: 'OAuth 2.1, OIDC & Authorization Code + PKCE',
        subtitle: 'Why Implicit Flow died and how PKCE protects SPAs & mobile apps from code interception',
        chapterId: 'ch-auth',
        level: 'Advanced',
        estimatedMinutes: 9,
        playgroundType: 'jwt',
        summary: 'Distinguish OAuth 2.1 (delegated authorization) from OpenID Connect (user identity), and trace the Authorization Code + PKCE S256 handshake.',
        realWorldScenarioTitle: 'Eliminating Token Leaks in Browser History & Mobile Deep Links',
        realWorldScenarioDescription: 'A mobile app used Implicit Flow and lost tokens to malicious apps hijacking custom URL schemes. Switching to Authorization Code + PKCE stopped interception cold.',
        mentalModelAnalogy: 'OAuth is a car valet key (limited driving access without opening your trunk). PKCE is a secret handshake code you generate before handing off the ticket so nobody else can claim your car.',
        underTheHoodNotes: [
          'OAuth 2.1 officially deprecates both the Implicit Grant (`response_type=token`) and the Resource Owner Password Credentials Grant.',
          'Always verify the `state` parameter on callback to prevent Login CSRF attacks!',
          'OIDC adds an `id_token` (JWT for the client about WHO logged in), whereas the `access_token` is meant for calling APIs.'
        ],
        keyTakeaways: [
          'Use Authorization Code + PKCE (S256) for ALL web and mobile clients.',
          'Always validate the random `state` parameter to stop Login CSRF.',
          'Use OIDC ID Tokens for client identity and Access Tokens for API authorization.'
        ],
        codeSample: {
          title: 'PKCE Verifier & Challenge Generation (Web Crypto)',
          description: 'Generates high-entropy verifier and SHA-256 Base64URL challenge',
          language: 'typescript',
          code: `function base64UrlEncode(bytes: Uint8Array): string {
  return btoa(String.fromCharCode(...bytes))
    .replace(/\\+/g, '-').replace(/\\//g, '_').replace(/=+$/, '');
}

export async function createPkcePair() {
  const verifierBytes = crypto.getRandomValues(new Uint8Array(32));
  const codeVerifier = base64UrlEncode(verifierBytes);
  const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(codeVerifier));
  const codeChallenge = base64UrlEncode(new Uint8Array(digest));
  return { codeVerifier, codeChallenge, method: 'S256' };
}`
        },
        quiz: [
          {
            id: 'q-api-4-1',
            question: 'How does PKCE protect an OAuth Authorization Code even if a malicious app intercepts it during redirect?',
            options: [
              'It encrypts the entire URL using the client secret',
              'The token endpoint requires the original raw `code_verifier` whose SHA-256 matches `code_challenge`',
              'It sends the access token in an email instead',
              'It uses HTTP/1.1 basic auth'
            ],
            correctIndex: 1,
            explanation: 'Only the legitimate client instance that started the flow holds the raw `code_verifier` in memory, making an intercepted `?code=` useless to attackers.'
          },
          {
            id: 'q-api-4-2',
            question: 'What is the primary purpose of the OAuth `state` parameter?',
            options: [
              'Choosing dark mode or light mode',
              'Preventing Cross-Site Request Forgery (CSRF) during the OAuth callback',
              'Selecting the JWT signing algorithm',
              'Compressing the ID token'
            ],
            correctIndex: 1,
            explanation: 'Checking an unpredictable, session-bound `state` value ensures an attacker cannot trick a victim into linking the attacker’s OAuth account.'
          }
        ],
        badgeReward: 'PKCE Guardian'
      },
      {
        id: 'jwt-signing-rs256',
        title: 'JWT Internals: RS256, JWKS & Defeating `alg: none`',
        subtitle: 'Signed != Encrypted, key-confusion prevention, and stateless microservice verification',
        chapterId: 'ch-auth',
        level: 'Advanced',
        estimatedMinutes: 9,
        playgroundType: 'jwt',
        summary: 'Dissect JWT Header, Payload, and Signature; configure asymmetric RS256/EdDSA signing with JWKS rotation; and harden `jwt.verify()` against algorithm confusion.',
        realWorldScenarioTitle: 'Fixing a Critical JWT Signature Bypass Audit Finding',
        realWorldScenarioDescription: 'A security pentest forged admin JWTs because the verifier accepted the header’s `alg` dynamically. Pinning `algorithms: ["RS256"]`, `issuer`, and `audience` remediated it immediately.',
        mentalModelAnalogy: 'A JWT is a transparent tamper-evident passport: anyone can read the printed fields (Base64), so never print your bank PIN inside — only the cryptographic signature stops forgery.',
        underTheHoodNotes: [
          'Publish public keys at `/.well-known/jwks.json` keyed by `kid` (Key ID) so zero-downtime key rotation works across all microservices.',
          'HS256 vs RS256: in HS256 every verifying service holds the signing secret (blast radius!); in RS256/ES256 only the Auth service holds the private signing key.',
          'Keep JWT claims minimal (`sub`, `scope`, `iss`, `aud`, `exp`, `jti`) so Authorization headers stay fast and under proxy limits.'
        ],
        keyTakeaways: [
          'Never put passwords, PII secrets, or API keys inside a signed JWT (JWS) payload.',
          'Always hardcode allowed `algorithms` (e.g. `["RS256"]`) server-side — never trust `header.alg`.',
          'Validate `iss`, `aud`, and `exp` on every single verification.'
        ],
        codeSample: {
          title: 'Hardened Asymmetric JWT Verification With JWKS',
          description: 'Pins algorithm, issuer, and audience to defeat forgery & key confusion',
          language: 'typescript',
          code: `import { createRemoteJWKSet, jwtVerify } from 'jose';

const JWKS = createRemoteJWKSet(new URL('https://auth.edxpro.in/.well-known/jwks.json'));

export async function verifyAccessToken(token: string) {
  const { payload } = await jwtVerify(token, JWKS, {
    algorithms: ['RS256'], // Strictly pinned! Blocks alg:none & HS256 confusion
    issuer: 'https://auth.edxpro.in',
    audience: 'https://api.edxpro.in',
    clockTolerance: 5, // 5s skew tolerance
  });
  return payload;
}`
        },
        quiz: [
          {
            id: 'q-api-4-3',
            question: 'If a client sends a JWT containing `{"userId": 42, "apiKey": "sk_live_123"}`, who can read `"sk_live_123"`?',
            options: [
              'Only the server holding the RS256 private key',
              'Anyone who intercepts or holds the token, because standard JWS payloads are only Base64URL-encoded, not encrypted',
              'Only browsers with TLS 1.3',
              'Nobody unless they have the JWKS `kid`'
            ],
            correctIndex: 1,
            explanation: 'Standard JWTs (JWS) guarantee integrity via signatures, NOT confidentiality. Anyone can decode Base64URL payloads effortlessly.'
          },
          {
            id: 'q-api-4-4',
            question: 'Why is RS256/ES256 preferred over HS256 when 25 microservices verify tokens?',
            options: [
              'HS256 tokens expire every 5 seconds',
              'With RS256, only the Auth server holds the private signing key; microservices only get the public verification key',
              'RS256 produces shorter tokens than HS256',
              'Browsers automatically verify HS256'
            ],
            correctIndex: 1,
            explanation: 'If 25 services hold a shared HS256 secret, compromising any 1 service lets attackers mint admin tokens. Asymmetric keys isolate signing power.'
          }
        ],
        badgeReward: 'JWKS Cryptographer'
      },
      {
        id: 'refresh-token-rotation',
        title: 'Refresh Token Rotation & Theft Detection',
        subtitle: 'Short-lived access tokens, HttpOnly cookies, and nuclear family revocation on reuse',
        chapterId: 'ch-auth',
        level: 'Advanced',
        estimatedMinutes: 8,
        playgroundType: 'jwt',
        summary: 'Pair 10-minute stateless Access JWTs with single-use rotating Refresh Tokens stored in HttpOnly cookies, triggering automatic family revocation if theft is detected.',
        realWorldScenarioTitle: 'Catching & Neutralizing Stolen Session Tokens Automatically',
        realWorldScenarioDescription: 'When an XSS bug or malware steals a static refresh token, attackers stay logged in for months. Rotation + Reuse Detection immediately invalidates the entire session family.',
        mentalModelAnalogy: 'A rotating refresh token is a one-time theater ticket tear-off: each exchange gives you a new stub. If someone tries to enter with yesterday’s torn stub, security locks down all tickets in that order.',
        underTheHoodNotes: [
          'Always hash refresh tokens with SHA-256 before storing in Postgres/Redis — treat them like passwords!',
          'Add a brief grace window (e.g., 5–10s) for concurrent browser tabs refreshing simultaneously, or coordinate refresh with a BroadcastChannel/mutex in the browser.',
          'Store refresh tokens in `HttpOnly; Secure; SameSite=Lax/Strict` cookies on web clients so JS/XSS cannot exfiltrate them.'
        ],
        keyTakeaways: [
          'Keep Access JWTs short-lived (5–15 min); store Refresh Tokens in HttpOnly Secure cookies.',
          'Rotate refresh tokens on every refresh and store only their cryptographic hash.',
          'Revoke the entire token family immediately if a previously used token is replayed.'
        ],
        codeSample: {
          title: 'Refresh Rotation With Family Reuse Detection',
          description: 'Revokes entire login family when a spent refresh token reappears',
          language: 'typescript',
          code: `async function handleRefresh(rawRefreshToken: string) {
  const tokenHash = sha256(rawRefreshToken);
  const record = await db.refreshTokens.findUnique({ where: { tokenHash } });
  if (!record || record.revokedAt) throw new UnauthorizedError('Invalid session');

  if (record.usedAt) {
    // 🚨 Replay of already-rotated token -> compromised session!
    await db.refreshTokens.updateMany({
      where: { familyId: record.familyId },
      data: { revokedAt: new Date() },
    });
    throw new UnauthorizedError('Refresh token reuse detected');
  }

  return db.$transaction(async (tx) => {
    await tx.refreshTokens.update({ where: { id: record.id }, data: { usedAt: new Date() } });
    return issueNewTokenPair(tx, record.userId, record.familyId);
  });
}`
        },
        quiz: [
          {
            id: 'q-api-4-5',
            question: 'Why should browser web apps avoid storing long-lived Refresh Tokens in `localStorage`?',
            options: [
              'localStorage is cleared on every page refresh',
              'Any XSS script running on the page can read `localStorage` and steal the token, whereas `HttpOnly` cookies are invisible to JS',
              'localStorage only supports numbers',
              'HTTPS blocks localStorage access'
            ],
            correctIndex: 1,
            explanation: '`HttpOnly` cookies cannot be read by `document.cookie` or JavaScript, protecting refresh tokens from XSS exfiltration.'
          },
          {
            id: 'q-api-4-6',
            question: 'What action should the auth server take when a previously rotated (already used) Refresh Token is submitted again?',
            options: [
              'Return the cached access token',
              'Revoke the entire token family (`familyId`) so both thief and victim must re-authenticate',
              'Extend the token expiry by 30 days',
              'Ignore it and issue a third token'
            ],
            correctIndex: 1,
            explanation: 'Reuse of a spent single-use refresh token proves either theft or replay; nuking the whole family stops the attacker immediately.'
          }
        ],
        badgeReward: 'Session Warden'
      },
      {
        id: 'api-keys-scopes-rbac',
        title: 'API Keys, Least-Privilege Scopes & Defeating BOLA',
        subtitle: 'Stopping OWASP API1 Broken Object Level Authorization (IDOR) and crafting developer-friendly keys',
        chapterId: 'ch-auth',
        level: 'Advanced',
        estimatedMinutes: 8,
        playgroundType: 'jwt',
        summary: 'Design prefix-tagged API keys (`edx_live_...`), enforce fine-grained RBAC/scopes, and eliminate BOLA/IDOR vulnerabilities by binding tenant/owner checks into every query.',
        realWorldScenarioTitle: 'Plugging the #1 Vulnerability in Public APIs (OWASP API1)',
        realWorldScenarioDescription: 'A security researcher changed `/v1/reports/1042` to `1043` and downloaded another company’s financial report despite valid auth. Moving tenant ownership checks into the data-access layer stopped BOLA permanently.',
        mentalModelAnalogy: 'Authentication checks your hotel wristband at the lobby; Authorization checks if your keycard actually belongs to Room 204 before unlocking the door.',
        underTheHoodNotes: [
          'Prefix API keys (`edx_live_...`, `edx_test_...`) so GitHub Secret Scanning can detect accidental commits automatically!',
          'Never store plaintext API keys in DB: store `keyPrefix` for display + `sha256(key)` (or Argon2) for lookup.',
          'Enforce object-level authorization inside the repository/ORM query (`WHERE id = $1 AND org_id = $2`), not as an afterthought `if` statement.'
        ],
        keyTakeaways: [
          'Verify BOTH endpoint scope/role AND object-level ownership (BOLA defense) on every route.',
          'Prefix API keys for secret-scanning hygiene and hash them before database storage.',
          'Return 404 (not 403) when leaking record existence across tenants would be sensitive.'
        ],
        codeSample: {
          title: 'Prefix-Tagged API Key Hashing & Tenant-Scoped Lookup',
          description: 'Defeats secret leaks and BOLA/IDOR in one pattern',
          language: 'typescript',
          code: `export async function generateApiKey(orgId: string, scopes: string[]) {
  const random = crypto.randomBytes(24).toString('base64url');
  const rawKey = \`edx_live_\${random}\`; // GitHub-scannable prefix!
  const keyHash = crypto.createHash('sha256').update(rawKey).digest('hex');

  await db.apiKeys.create({
    orgId,
    prefix: rawKey.slice(0, 14),
    keyHash,
    scopes,
  });
  return rawKey; // Shown ONCE to user, never stored in plaintext!
}`
        },
        quiz: [
          {
            id: 'q-api-4-7',
            question: 'What is BOLA (Broken Object Level Authorization, OWASP API1)?',
            options: [
              'Forgetting to enable HTTPS on localhost',
              'An authenticated user accesses or modifies another user’s/tenant’s resource simply by swapping its ID in the URL or body',
              'Using JSON instead of XML',
              'Returning HTTP 429 on login'
            ],
            correctIndex: 1,
            explanation: 'BOLA/IDOR happens when an endpoint verifies the caller is logged in, but forgets to verify they own or have access to the specific target object ID.'
          },
          {
            id: 'q-api-4-8',
            question: 'Why do modern API platforms (Stripe, GitHub, OpenAI) add distinct prefixes like `sk_live_` to API keys?',
            options: [
              'To make keys run faster in CPU caches',
              'So automated secret scanners (GitHub, CI) immediately spot leaked keys and humans can distinguish test vs live environments',
              'Because HTTP headers require underscores',
              'To bypass rate limiting'
            ],
            correctIndex: 1,
            explanation: 'Distinct prefixes enable instant high-confidence secret scanning in git repos and prevent accidentally using prod keys in dev.'
          }
        ],
        badgeReward: 'BOLA Buster'
      },
      {
        id: 'mtls-zero-trust',
        title: 'mTLS & Zero-Trust Service-to-Service APIs',
        subtitle: 'Mutual X.509 authentication, SPIFFE identities & automated service-mesh cert rotation',
        chapterId: 'ch-auth',
        level: 'Advanced',
        estimatedMinutes: 7,
        playgroundType: 'jwt',
        summary: 'Move beyond "trust everything inside our VPC" using Mutual TLS (mTLS), certificate pinning/rotation, and Zero-Trust workload identity.',
        realWorldScenarioTitle: 'Securing B2B Banking & Internal Payment Microservices',
        realWorldScenarioDescription: 'Open Banking regulations required cryptographic proof of both calling bank and receiving bank on every API hop. Enabling mTLS via Envoy sidecars satisfied compliance with zero app rewrites.',
        mentalModelAnalogy: 'Standard TLS is showing your passport to a bank teller; mTLS is BOTH the teller and the customer checking cryptographic government badges before sliding money across the glass.',
        underTheHoodNotes: [
          'In mTLS, the server sends `CertificateRequest` during the TLS handshake; the client proves possession of its private key via `CertificateVerify`.',
          'Short-lived certificates (1–24 hours) rotated automatically by Istio/Linkerd/Cert-Manager eliminate manual CRL/OCSP revocation nightmares.',
          'Always combine transport-level mTLS (which service is calling) with end-user JWT propagation (which human initiated the request).'
        ],
        keyTakeaways: [
          'Never assume internal VPC or Kubernetes networks are immune to lateral movement.',
          'Use mTLS for high-trust B2B partner integrations and internal microservice meshes.',
          'Automate short-lived certificate rotation rather than managing multi-year static certs.'
        ],
        codeSample: {
          title: 'Zero-Trust Node.js mTLS Server Configuration',
          description: 'Rejects any caller without a valid CA-signed client certificate',
          language: 'typescript',
          code: `import https from 'node:https';
import fs from 'node:fs';

const server = https.createServer({
  key: fs.readFileSync('/run/secrets/tls.key'),
  cert: fs.readFileSync('/run/secrets/tls.crt'),
  ca: fs.readFileSync('/run/secrets/mesh-ca.crt'),
  requestCert: true,
  rejectUnauthorized: true, // TLS handshake aborts if client cert is missing/invalid!
}, (req, res) => {
  const peer = (req.socket as any).getPeerCertificate();
  res.end(\`Verified workload SAN: \${peer.subjectaltname}\`);
});`
        },
        quiz: [
          {
            id: 'q-api-4-9',
            question: 'How does mTLS differ from standard HTTPS (one-way TLS)?',
            options: [
              'mTLS skips encryption inside VPCs',
              'In mTLS, BOTH client and server present and verify X.509 certificates during the TLS handshake',
              'mTLS uses Base64 instead of RSA/ECDSA',
              'mTLS works only over HTTP/1.0'
            ],
            correctIndex: 1,
            explanation: 'Mutual TLS cryptographically authenticates the client workload to the server as well as the server to the client.'
          },
          {
            id: 'q-api-4-10',
            question: 'Why do production service meshes issue mTLS certificates that expire in hours instead of years?',
            options: [
              'TLS 1.3 forbids certificates longer than 1 day',
              'Short-lived automated certs drastically limit the blast radius of a stolen key without brittle revocation lists',
              'Shorter expiry makes RSA keys smaller',
              'Kubernetes deletes secrets every night'
            ],
            correctIndex: 1,
            explanation: 'If a short-lived workload cert leaks, it expires naturally in hours while automated control planes rotate healthy pods seamlessly.'
          }
        ],
        badgeReward: 'Zero-Trust Sentinel'
      }
    ]
  },

  // ==================== CHAPTER 5: GATEWAYS, RATE LIMITING & RESILIENCY ====================
  {
    id: 'ch-gateway',
    number: 5,
    title: 'API Gateways, Rate Limiting, Resiliency & OpenAPI 3.2',
    subtitle: 'Gateway vs Mesh, CORS traps, Token Bucket, Circuit Breakers, Sunset versioning, OpenAPI 3.2, AsyncAPI & Pact',
    description: 'Build APIs that stay standing at 100k RPS and evolve cleanly for years. Master Edge Gateways vs Service Meshes, CORS preflight, Redis Token Buckets, Circuit Breakers, OpenAPI 3.2, AsyncAPI, and Pact contract testing.',
    level: 'Master',
    iconName: 'Layers',
    color: 'from-violet-500 to-indigo-600',
    gradient: 'from-violet-500/20 via-indigo-500/10 to-transparent',
    topics: [
      {
        id: 'api-gateway-edge-cors',
        title: 'API Gateways vs Reverse Proxies vs Service Mesh (CORS & Edge Limits)',
        subtitle: 'North-South vs East-West boundaries, surviving browser OPTIONS preflights & 413 payload caps',
        chapterId: 'ch-gateway',
        level: 'Master',
        estimatedMinutes: 8,
        playgroundType: 'rate-limit',
        summary: 'Clarify the roles of Reverse Proxies, API Gateways, and Service Meshes; eliminate CORS preflight bugs with custom headers/credentials; and enforce strict edge payload size limits (`413`).',
        realWorldScenarioTitle: 'Fixing a Broken SPA Release Caused by CORS Preflight + 401 Auth',
        realWorldScenarioDescription: 'Frontend added an `Idempotency-Key` header, triggering browser `OPTIONS` preflight requests. The API Gateway demanded a JWT on `OPTIONS`, returning 401 without CORS headers and locking out every web user.',
        mentalModelAnalogy: 'An API Gateway is airport security guarding external visitors (North-South); a Service Mesh is the internal badge system between staff corridors (East-West); CORS preflight is the clipboard check before letting custom luggage through.',
        underTheHoodNotes: [
          'Reverse Proxy (Nginx/Caddy): TLS termination, compression, static routing. API Gateway (Kong/Envoy/AWS): auth, rate limits, quotas, billing, CORS. Service Mesh (Istio/Linkerd): East-West mTLS, retries, tracing.',
          'CORS `OPTIONS` preflight requests NEVER include `Authorization` cookies/headers — your gateway must permit `OPTIONS` unauthenticated and return `Access-Control-Allow-Headers` + `Access-Control-Max-Age: 86400`.',
          'Never combine `Access-Control-Allow-Origin: *` with `Access-Control-Allow-Credentials: true`; always echo validated allowlisted origins and cap body sizes (`413 Content Too Large`).'
        ],
        keyTakeaways: [
          'Use an API Gateway for North-South edge enforcement and a Service Mesh for East-West microservice mTLS.',
          'Always allow unauthenticated CORS `OPTIONS` preflights and list custom headers (`Idempotency-Key`, `Authorization`).',
          'Enforce strict body size (`413`) and header limits at the gateway before requests reach app RAM.'
        ],
        codeSample: {
          title: 'Hardened Edge CORS & Payload Guard Configuration',
          description: 'Handles preflight caching, explicit origins & 413 body limits',
          language: 'typescript',
          code: `const ALLOWED_ORIGINS = new Set(['https://edxpro.in', 'https://app.edxpro.in']);

app.use(cors({
  origin: (origin, cb) => cb(null, !origin || ALLOWED_ORIGINS.has(origin)),
  methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization', 'Idempotency-Key'],
  credentials: true,
  maxAge: 86400, // Cache OPTIONS preflight for 24h!
}));

// Reject huge payloads at edge before memory spikes (413 Content Too Large)
app.use(express.json({ limit: '256kb' }));`
        },
        quiz: [
          {
            id: 'q-api-5-0a',
            question: 'Why did adding a custom `Idempotency-Key` header cause a React app’s `POST` request to suddenly fail with a CORS error in production?',
            options: [
              'Browsers forbid hyphens in HTTP headers',
              'Custom headers trigger a browser `OPTIONS` preflight without auth tokens; the gateway must allow `OPTIONS` and include `Idempotency-Key` in `Access-Control-Allow-Headers`',
              'POST requests cannot carry headers in HTTPS',
              'Service meshes block custom headers'
            ],
            correctIndex: 1,
            explanation: 'Non-simple headers trigger an unauthenticated `OPTIONS` preflight. If auth middleware blocks `OPTIONS` or omits the header from `Access-Control-Allow-Headers`, browsers block the request.'
          },
          {
            id: 'q-api-5-0b',
            question: 'Which architecture component is best suited for North-South concerns like API key auth, billing quotas, and CORS vs East-West pod-to-pod mTLS?',
            options: [
              'API Gateway for North-South edge; Service Mesh for East-West internal traffic',
              'Database triggers for both',
              'Browser localStorage for both',
              'Reverse Proxy only for East-West'
            ],
            correctIndex: 0,
            explanation: 'API Gateways manage external ingress (North-South), whereas Service Meshes handle internal service-to-service mTLS, telemetry, and routing (East-West).'
          }
        ],
        badgeReward: 'Edge Gatekeeper'
      },
      {
        id: 'rate-limiting-token-bucket',
        title: 'Rate Limiting: Token Bucket, Sliding Window & 429 Headers',
        subtitle: 'Stopping boundary burst exploits with atomic Redis Lua scripts and IETF RateLimit headers',
        chapterId: 'ch-gateway',
        level: 'Master',
        estimatedMinutes: 9,
        playgroundType: 'rate-limit',
        summary: 'Compare Fixed Window, Sliding Window, Leaky Bucket, and Token Bucket algorithms; implement distributed Redis rate limits; and return standard `RateLimit-*` and `Retry-After` headers.',
        realWorldScenarioTitle: 'Stopping a Scrapers’ 200-RPS Boundary Spike',
        realWorldScenarioDescription: 'A fixed-window 100 req/min limiter let scrapers fire 100 requests at :59 and 100 more at :01 (200 in 2s). Moving to an atomic Redis Token Bucket smoothed traffic and protected search nodes.',
        mentalModelAnalogy: 'Token Bucket is an arcade token cup with a max capacity of 10 tokens that gets 1 new token every second — allowing short bursts while capping sustained speed.',
        underTheHoodNotes: [
          'Always execute token math inside an atomic Redis Lua script (`EVALSHA`) so two concurrent API pods never read-modify-write the same count with race conditions.',
          'Key rate limits by authenticated `orgId`/`userId` first, falling back to IP only for unauthenticated routes (remember corporate/university NATs share 1 IP!).',
          'Consider weighted costs: `POST /ai/generate` might cost 10 tokens while `GET /health` costs 0.'
        ],
        keyTakeaways: [
          'Prefer Token Bucket or Sliding Window over naive Fixed Window counters.',
          'Run distributed counters atomically in Redis via Lua.',
          'Always emit `RateLimit-Remaining`, `RateLimit-Reset`, and `Retry-After` on HTTP 429.'
        ],
        codeSample: {
          title: 'Atomic Redis Token Bucket Lua Script',
          description: 'Race-free distributed rate limiting in 1 Redis round-trip',
          language: 'lua',
          code: `-- KEYS[1] = bucket key, ARGV = [capacity, refillPerSec, nowSec, requested]
local cap = tonumber(ARGV[1])
local rate = tonumber(ARGV[2])
local now = tonumber(ARGV[3])
local cost = tonumber(ARGV[4])

local data = redis.call('HMGET', KEYS[1], 'tokens', 'ts')
local tokens = tonumber(data[1]) or cap
local lastTs = tonumber(data[2]) or now

tokens = math.min(cap, tokens + (now - lastTs) * rate)
if tokens < cost then
  return {0, math.floor(tokens), math.ceil((cost - tokens) / rate)}
end

tokens = tokens - cost
redis.call('HMSET', KEYS[1], 'tokens', tokens, 'ts', now)
redis.call('EXPIRE', KEYS[1], math.ceil(cap / rate) * 2)
return {1, math.floor(tokens), 0}`
        },
        quiz: [
          {
            id: 'q-api-5-1',
            question: 'What flaw affects a naive Fixed Window rate limiter (e.g. 60 req/min reset on the minute mark)?',
            options: [
              'It cannot count past 10',
              'A client can send 60 requests at 12:00:59 and 60 more at 12:01:01 — bursting 2x the allowed rate across the window boundary',
              'It requires GraphQL',
              'It returns 200 instead of 429'
            ],
            correctIndex: 1,
            explanation: 'Boundary spikes allow twice the configured quota in a couple of seconds right around window resets.'
          },
          {
            id: 'q-api-5-2',
            question: 'Which HTTP status code and header tell a polite client SDK how long to wait before retrying a rate-limited request?',
            options: [
              '503 + X-Slow-Down',
              '429 Too Many Requests + Retry-After',
              '403 Forbidden + Expires',
              '304 Not Modified + ETag'
            ],
            correctIndex: 1,
            explanation: 'HTTP 429 paired with `Retry-After` lets well-behaved clients sleep for the exact cooldown before retrying.'
          }
        ],
        badgeReward: 'Bucket Bouncer'
      },
      {
        id: 'circuit-breaker-retries',
        title: 'Circuit Breakers, Timeouts & Jittered Backoff',
        subtitle: 'Preventing cascading outages and thundering-herd retry storms across microservices',
        chapterId: 'ch-gateway',
        level: 'Master',
        estimatedMinutes: 9,
        playgroundType: 'rate-limit',
        summary: 'Combine strict timeouts, Exponential Backoff with Full Jitter, and 3-state Circuit Breakers (Closed, Open, Half-Open) with graceful fallbacks.',
        realWorldScenarioTitle: 'Stopping a 5-Second Shipping API Blip From Crashing Checkout',
        realWorldScenarioDescription: 'When a third-party shipping rate API stalled for 25s, checkout threads piled up and crashed the entire store. Adding a 1.5s timeout + Circuit Breaker returned flat-rate fallback shipping seamlessly.',
        mentalModelAnalogy: 'A Circuit Breaker is your home fuse box: it flips OPEN instantly to stop an overloaded appliance from burning the whole house down, then cautiously tests once after cooling off.',
        underTheHoodNotes: [
          'Every single outbound HTTP/gRPC/DB call MUST have an explicit connect + read timeout — default infinite timeouts are outage magnets.',
          'Never multiply retries across multiple layers! If Service A retries 3x -> Service B retries 3x -> Service C retries 3x, 1 user click generates 27x load!',
          'Full Jitter (`Math.random() * Math.min(cap, base * 2 ** attempt)`) desynchronizes thousands of retrying clients.'
        ],
        keyTakeaways: [
          'Always set explicit timeouts on every external network call.',
          'Use Exponential Backoff + Full Jitter — and only retry idempotent, transient errors.',
          'Trip Circuit Breakers OPEN on error spikes and serve degraded fallbacks rather than hanging.'
        ],
        codeSample: {
          title: 'Minimal 3-State Circuit Breaker + Full Jitter Retry',
          description: 'Fails fast when downstream is unhealthy and tests recovery cleanly',
          language: 'typescript',
          code: `export async function retryWithFullJitter<T>(fn: () => Promise<T>, maxAttempts = 4): Promise<T> {
  for (let attempt = 0; attempt < maxAttempts; attempt++) {
    try {
      return await fn();
    } catch (err: any) {
      const isLast = attempt === maxAttempts - 1;
      if (isLast || !err.retryable) throw err;
      const capMs = 8000;
      const backoff = Math.min(capMs, 150 * 2 ** attempt);
      const jitteredDelay = Math.random() * backoff; // Full Jitter!
      await new Promise((r) => setTimeout(r, jitteredDelay));
    }
  }
  throw new Error('Unreachable');
}`
        },
        quiz: [
          {
            id: 'q-api-5-3',
            question: 'Why is random "Jitter" critical when implementing exponential backoff retries?',
            options: [
              'It encrypts the retry payload',
              'It spreads retries randomly across time so thousands of clients do not slam the recovering server at the exact same millisecond (thundering herd)',
              'It halves JSON size',
              'It bypasses circuit breakers'
            ],
            correctIndex: 1,
            explanation: 'Without jitter, clients failing at the same moment all sleep 1s, 2s, 4s in lockstep, creating synchronized traffic spikes that keep knocking the server back down.'
          },
          {
            id: 'q-api-5-4',
            question: 'In a 3-state Circuit Breaker, what happens in the `HALF-OPEN` state?',
            options: [
              'All requests fail immediately forever',
              'A limited canary probe request (or few requests) is allowed through to test if the downstream dependency has recovered',
              'Rate limits are doubled',
              'The server restarts itself'
            ],
            correctIndex: 1,
            explanation: 'After the OPEN cooldown expires, HALF-OPEN lets a test request through: success resets to CLOSED; failure trips back to OPEN.'
          }
        ],
        badgeReward: 'Resiliency Engineer'
      },
      {
        id: 'api-versioning-deprecation',
        title: 'API Versioning, Expand-Contract & Sunset Headers',
        subtitle: 'Evolving schemas without breaking old mobile builds, plus RFC 8594 Deprecation/Sunset signals',
        chapterId: 'ch-gateway',
        level: 'Master',
        estimatedMinutes: 7,
        playgroundType: 'rest',
        summary: 'Compare URI (`/v1`), Header, and Date-based versioning; evolve JSON payloads safely via additive Expand-and-Contract; and communicate retirements via RFC 8594 headers.',
        realWorldScenarioTitle: 'Retiring `/v1/billing` Without Breaking Enterprise Partners',
        realWorldScenarioDescription: 'Adding `Deprecation`, `Sunset`, and `Link: rel="successor-version"` headers plus dashboard alerts gave partners 6 months of automated warning before `/v1` shut off.',
        mentalModelAnalogy: 'Expand-and-Contract is building the new highway bridge right next to the old one so traffic crosses both smoothly before demolishing the old bridge.',
        underTheHoodNotes: [
          'Non-breaking changes: adding optional response fields, adding optional request parameters, adding new endpoints.',
          'Breaking changes: renaming/removing fields, narrowing types, making optional inputs required, changing enum semantics.',
          'Clients should follow Tolerant Reader (Postel’s Law): ignore unknown new JSON fields rather than crashing strict decoders!'
        ],
        keyTakeaways: [
          'Avoid bumping major versions for additive changes — keep payloads backward-compatible.',
          'Use Expand-and-Contract migrations whenever renaming fields or changing types.',
          'Emit RFC 8594 `Deprecation`, `Sunset`, and `Link` headers before retiring old versions.'
        ],
        codeSample: {
          title: 'RFC 8594 Deprecation & Sunset Middleware',
          description: 'Warns consumers cleanly on deprecated v1 endpoints',
          language: 'typescript',
          code: `export function deprecateRoute(sunsetIsoDate: string, successorUrl: string) {
  const sunsetHttpDate = new Date(sunsetIsoDate).toUTCString();
  return (_req, res, next) => {
    res.setHeader('Deprecation', 'true');
    res.setHeader('Sunset', sunsetHttpDate);
    res.setHeader('Link', \`<\${successorUrl}>; rel="successor-version"\`);
    next();
  };
}`
        },
        quiz: [
          {
            id: 'q-api-5-5',
            question: 'Which of the following is considered a SAFE, non-breaking change to a REST JSON response?',
            options: [
              'Renaming `total` to `totalCents`',
              'Changing `id` from integer `42` to string `"42"`',
              'Adding a brand-new optional property `currency: "USD"` alongside existing fields',
              'Removing `createdAt` from the response'
            ],
            correctIndex: 2,
            explanation: 'Adding a new optional output field is additive and safe for tolerant readers; renaming, removing, or changing types breaks existing clients.'
          },
          {
            id: 'q-api-5-6',
            question: 'Which HTTP header announces the exact date/time an API endpoint is scheduled to stop operating?',
            options: ['Retry-After', 'Sunset (RFC 8594)', 'Cache-Control', 'ETag'],
            correctIndex: 1,
            explanation: 'RFC 8594 defines the `Sunset` header to indicate when a URI is likely to become unresponsive.'
          }
        ],
        badgeReward: 'Zero-Downtime Evolver'
      },
      {
        id: 'openapi-contract-testing',
        title: 'OpenAPI 3.2, Contract-First Design & SDK Code Generation',
        subtitle: 'OpenAPI 3.2 streaming (`itemSchema`) & `QUERY`, AsyncAPI 3.0 events, SDK codegen, `oasdiff` & Pact testing',
        chapterId: 'ch-gateway',
        level: 'Master',
        estimatedMinutes: 10,
        playgroundType: 'rest',
        summary: 'Use OpenAPI 3.2 (first-class SSE/JSONL `itemSchema` streaming, `QUERY` method, hierarchical `tags`, `deviceAuthorization`) plus AsyncAPI 3.0 as executable contracts for SDK generation, `oasdiff`, and Pact consumer-driven tests.',
        realWorldScenarioTitle: 'Unifying REST, AI Streams & Kafka Events Under Automated CI Contracts',
        realWorldScenarioDescription: 'Wiki docs drifted, AI SSE streams had no schema, and Kafka consumers broke on silent renames. Adopting OpenAPI 3.2 + AsyncAPI 3.0 + Pact + `oasdiff` caught every breaking change in GitHub Actions before merge.',
        mentalModelAnalogy: 'OpenAPI 3.2 is the signed architectural blueprint (even for streaming pipes); AsyncAPI is the event wiring diagram for Kafka/WebSockets; Pact is each room’s outlet test proving plugs actually fit.',
        underTheHoodNotes: [
          'OpenAPI 3.2.0 adds `itemSchema` for sequential streams (`text/event-stream`, `application/jsonl`), the idempotent `QUERY` HTTP method for complex filter bodies, hierarchical `tags` (`parent`, `summary`, `kind`), and OAuth 2.0 `deviceAuthorization` flows.',
          'AsyncAPI 3.0 brings the same contract-first rigor to event-driven APIs (Kafka, RabbitMQ, WebSockets) with explicit `channels`, `operations`, and `messages`.',
          'Combine `oasdiff breaking` (spec compatibility) with Consumer-Driven Contract Testing (**Pact**), where consumers publish exact interaction expectations verified against the provider in CI, plus `openapi-typescript` SDK codegen.'
        ],
        keyTakeaways: [
          'Adopt OpenAPI 3.2 for REST + streaming (`itemSchema`, `QUERY`, hierarchical tags) and AsyncAPI 3.0 for message brokers.',
          'Generate typed TypeScript/Go/Python SDKs and mock servers directly from your contract.',
          'Gate CI with Spectral linting, `oasdiff breaking`, and Pact consumer-driven contract verification.'
        ],
        codeSample: {
          title: 'OpenAPI 3.2 Spec (QUERY + Streaming itemSchema) + AsyncAPI',
          description: 'Modern 3.2 contract supporting AI streams, QUERY search & Device Auth',
          language: 'yaml',
          code: `openapi: 3.2.0
info:
  title: edxpro Orders & AI API
  version: 2.0.0
tags:
  - name: ai
    summary: AI Streams
  - name: tokens
    summary: Token Streaming
    parent: ai
paths:
  /v1/orders/search:
    query: # OpenAPI 3.2 idempotent QUERY method with rich filter body!
      operationId: searchOrders
      requestBody:
        content:
          application/json:
            schema: { $ref: '#/components/schemas/OrderFilter' }
  /v1/ai/tokens:
    get:
      tags: [tokens]
      responses:
        '200':
          content:
            text/event-stream:
              itemSchema: { $ref: '#/components/schemas/TokenDelta' }`
        },
        quiz: [
          {
            id: 'q-api-5-7',
            question: 'Which OpenAPI 3.2 feature finally lets teams define the schema of each chunk in an SSE (`text/event-stream`) or `application/jsonl` stream?',
            options: [
              'x-stream-magic',
              '`itemSchema` inside the streaming media type object (plus native `QUERY` method & hierarchical tags)',
              'Converting all streams to SOAP XML',
              'Removing `responses` from the YAML'
            ],
            correctIndex: 1,
            explanation: 'OpenAPI 3.2 introduces first-class streaming media type support using `itemSchema` alongside the `QUERY` HTTP method, hierarchical `tags`, and OAuth `deviceAuthorization`.'
          },
          {
            id: 'q-api-5-8',
            question: 'How do AsyncAPI and Consumer-Driven Contract Testing (Pact) complement OpenAPI 3.2?',
            options: [
              'They replace HTTPS with FTP',
              'AsyncAPI specifies event-driven Kafka/RabbitMQ/WebSocket contracts, while Pact verifies that provider changes never break real consumer expectations in CI',
              'They disable CORS preflight checks',
              'They compress Docker images'
            ],
            correctIndex: 1,
            explanation: 'OpenAPI covers HTTP/REST & streams, AsyncAPI covers message brokers/events, and Pact verifies consumer-provider expectations automatically without brittle full-staging environments.'
          }
        ],
        badgeReward: 'Contract Grandmaster'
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
