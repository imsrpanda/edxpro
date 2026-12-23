import { VisualStory } from '../types';

export const visualStories: Record<string, VisualStory> = {
  // CHAPTER 1: HTTP & CLI
  'http-anatomy-status-codes': {
    title: 'The 200 OK That Actually Returned "Payment Declined"',
    emoji: '📬',
    tagline: 'Check status semantics, Content-Type, and body invariants — never trust 200 alone.',
    storyScenario: 'A payment endpoint returned HTTP 200 with `{"error": "declined"}`. Naive status-only tests stayed green while real customers hit checkout errors.',
    theProblemWithoutIt: {
      codeSnippet: '// ❌ Weak check:\nassert res.status_code == 200  # Passes on embedded errors!',
      description: 'Ignoring headers and payload lets broken responses masquerade as healthy.'
    },
    theSolution: {
      codeSnippet: '// ✅ Full HTTP check:\n201 Created | Content-Type: application/json | body.id matches /^ord_/',
      description: 'Verify exact HTTP verbs, 401 vs 403 semantics, headers, and structured body fields.'
    },
    visualSteps: [
      { label: 'Method + Headers', sublabel: 'Auth, Content-Type, Idempotency-Key', accent: 'cyan' },
      { label: 'Status Family', sublabel: '201 Create / 401 vs 403 / 404', accent: 'amber' },
      { label: 'Body Invariant', sublabel: 'Parse JSON & verify domain state', accent: 'emerald' }
    ],
    realLifeExamples: [
      { icon: '🔑', title: '401 vs 403', desc: 'Missing identity is 401; missing permission is 403.' },
      { icon: '♻️', title: 'Idempotency', desc: 'GET/PUT/DELETE are idempotent; POST needs a key.' }
    ],
    teachingTakeaway: 'Never rely on status code alone — verify headers, semantics, and payload content.'
  },
  'postman-vs-bruno-insomnia': {
    title: 'The 4,000-Line Unreviewable Postman JSON Diff',
    emoji: '🗂️',
    tagline: 'Store API collections cleanly in Git alongside the services they test.',
    storyScenario: 'Changing one header in Postman generated a noisy 400-line JSON export diff. Moving to plain-text Bruno `.bru` files made API changes reviewable inside normal PRs.',
    theProblemWithoutIt: {
      codeSnippet: '// ❌ Giant exported JSON blob with hardcoded staging keys',
      description: 'Noisy diffs and cloud-only collections drift out of sync with backend code.'
    },
    theSolution: {
      codeSnippet: '// ✅ Plain-text .bru inside repo:\npost { url: {{baseUrl}}/v1/orders }\ntests { expect(res.getStatus()).to.equal(201); }',
      description: 'Pick Bruno for Git-native reviews or Postman for existing enterprise governance.'
    },
    visualSteps: [
      { label: 'Plain-Text Spec', sublabel: 'Readable .bru files in Git', accent: 'cyan' },
      { label: 'Blank Secrets', sublabel: 'Commit placeholders, not tokens', accent: 'amber' },
      { label: 'Same-PR Review', sublabel: 'Update API tests alongside code', accent: 'emerald' }
    ],
    realLifeExamples: [
      { icon: '⚡', title: 'Offline Ready', desc: 'Bruno works locally with zero cloud account required.' },
      { icon: '🔍', title: 'Clean PRs', desc: '2-line diffs instead of 400-line JSON churn.' }
    ],
    teachingTakeaway: 'Keep API collections versioned in Git with secrets excluded.'
  },
  'automated-api-assertions': {
    title: 'The Empty Array `[]` That Stayed Green for Two Weeks',
    emoji: '✅',
    tagline: 'Assert all 4 layers: status, Content-Type, body invariants, and sane latency.',
    storyScenario: 'A bad SQL filter made `GET /products` return `200 OK` with `[]`. Adding `items.length > 0` caught the silent outage immediately.',
    theProblemWithoutIt: {
      codeSnippet: 'pm.test("OK", () => pm.response.to.have.status(200));',
      description: 'Empty lists, wrong field types, and HTML error pages slip right past status-only checks.'
    },
    theSolution: {
      codeSnippet: 'expect(status).toBe(201);\nexpect(contentType).toContain("json");\nexpect(body.totalCents).toBeGreaterThan(0);',
      description: 'Check headers, business invariants, and generous functional latency bounds.'
    },
    visualSteps: [
      { label: 'Status + Header', sublabel: 'Exact code + JSON Content-Type', accent: 'cyan' },
      { label: 'Body Rules', sublabel: 'Non-empty arrays, exact types', accent: 'amber' },
      { label: 'Sane Latency', sublabel: 'Strict p95 SLOs belong in k6', accent: 'emerald' }
    ],
    realLifeExamples: [
      { icon: '📅', title: 'Regex Dates', desc: 'Match ISO-8601 format instead of brittle exact timestamps.' },
      { icon: '🚨', title: 'Error Shapes', desc: 'Verify consistent RFC 9457 error envelopes.' }
    ],
    teachingTakeaway: 'Validate status, header, types, and non-empty business invariants on every endpoint.'
  },
  'environments-chaining-variables': {
    title: 'Passing the Relay Baton From Auth → Create → Read → Delete',
    emoji: '🔗',
    tagline: 'Extract dynamic tokens and IDs cleanly — never hardcode `ord_123`.',
    storyScenario: 'Engineers pasted fresh JWTs into 14 requests every hour until one chained login step populated `{{authToken}}` automatically across the suite.',
    theProblemWithoutIt: {
      codeSnippet: 'GET https://staging.api/orders/ord_123  # Fails on fresh DB!',
      description: 'Hardcoded URLs, tokens, and IDs break across environments and parallel runs.'
    },
    theSolution: {
      codeSnippet: 'pm.collectionVariables.set("orderId", data.id);\n// Reuse {{orderId}} -> DELETE -> unset("orderId")',
      description: 'Use `{{baseUrl}}` per environment and extract/cleanup dynamic IDs per run.'
    },
    visualSteps: [
      { label: 'Env Profile', sublabel: '{{baseUrl}} switches local/staging', accent: 'cyan' },
      { label: 'Extract ID', sublabel: 'Save fresh authToken & orderId', accent: 'amber' },
      { label: 'Cleanup & Unset', sublabel: 'DELETE record + clear temp vars', accent: 'emerald' }
    ],
    realLifeExamples: [
      { icon: '🧹', title: 'No Stale State', desc: 'Unsetting runtime vars catches broken extraction fast.' },
      { icon: '🔄', title: 'CRUD Loop', desc: 'Create → Read → Update → Delete stays 100% self-contained.' }
    ],
    teachingTakeaway: 'Always chain fresh IDs dynamically and clean up after yourself.'
  },
  'collections-prerequest-newman-bruno-cli': {
    title: 'A GUI Button Doesn’t Guard Your Production Branch',
    emoji: '💻',
    tagline: 'Run collections headless on every PR with Bruno CLI or Newman + JUnit XML.',
    storyScenario: 'A team had a polished collection nobody remembered to click. Wiring `bru run --reporter-junit` into GitHub Actions caught regressions automatically.',
    theProblemWithoutIt: {
      codeSnippet: '# Clicking "Run Collection" manually on Fridays only!',
      description: 'Manual API checks fail to catch breaking PRs before merge.'
    },
    theSolution: {
      codeSnippet: 'bru run --env staging --reporter-junit reports/api.xml\n# or: newman run suite.json -e staging.json',
      description: 'Generate dynamic emails/signatures in pre-request scripts and gate CI with exit codes.'
    },
    visualSteps: [
      { label: 'Pre-Request', sublabel: 'Generate timestamp, nonce, HMAC', accent: 'cyan' },
      { label: 'Headless CLI', sublabel: 'Run via bru run or newman', accent: 'amber' },
      { label: 'JUnit Gate', sublabel: 'Fail PR on non-zero exit code', accent: 'emerald' }
    ],
    realLifeExamples: [
      { icon: '📊', title: 'CI Summary', desc: 'JUnit XML renders pass/fail counts natively in PRs.' },
      { icon: '🔑', title: 'Secret Injection', desc: 'Pass `--env-var apiToken=$API_TOKEN` from CI vault.' }
    ],
    teachingTakeaway: 'Automate API collections headlessly in CI so every PR stays verified.'
  },

  // CHAPTER 2: CONTRACTS & NEGATIVE
  'json-schema-field-drift': {
    title: 'Stringified `totalCents` Silently Broke Mobile Checkout',
    emoji: '📐',
    tagline: 'Place a strict JSON Schema stencil over responses to catch drift instantly.',
    storyScenario: 'A refactor changed `totalCents` from `4900` to `"4900"`. Spot checks stayed green until JSON Schema validation failed CI immediately.',
    theProblemWithoutIt: {
      codeSnippet: 'expect(body.id).toBeDefined(); // Misses type drift & leaked keys!',
      description: 'Partial assertions miss renamed keys, wrong types, and accidental PII leaks.'
    },
    theSolution: {
      codeSnippet: '"required": ["id", "totalCents"],\n"additionalProperties": false',
      description: 'Enforce types, enums, patterns, and strict property allowlists across the payload.'
    },
    visualSteps: [
      { label: 'OpenAPI / Schema', sublabel: 'Define required keys & types', accent: 'cyan' },
      { label: 'Validate Shape', sublabel: 'Catch missing or stringified fields', accent: 'amber' },
      { label: 'Block Leaks', sublabel: 'additionalProperties: false', accent: 'emerald' }
    ],
    realLifeExamples: [
      { icon: '📱', title: 'Mobile Safety', desc: 'Old app builds crash on unexpected type changes.' },
      { icon: '🔒', title: 'No Leaks', desc: 'Stop internal DB fields from slipping into JSON.' }
    ],
    teachingTakeaway: 'Validate complete response contracts with strict types and `additionalProperties: false`.'
  },
  'boundary-equivalence-negative-testing': {
    title: 'Negative Quantity `-5` Credited Customer Wallets',
    emoji: '🚧',
    tagline: 'Hammer boundaries (`0`, `-1`, `max+1`) and verify clean `4xx` — never `500`!',
    storyScenario: 'Testing only `qty = 1` missed a missing `minimum: 1` check that allowed negative orders to credit balances.',
    theProblemWithoutIt: {
      codeSnippet: 'POST /orders {"qty": 1} # Only happy path ever tested!',
      description: 'Invalid inputs crash servers or trigger unexpected business loopholes.'
    },
    theSolution: {
      codeSnippet: '@pytest.mark.parametrize("bad_qty", [0, -1, 10001, "two", None])\nassert res.status_code in (400, 422)',
      description: 'Probe boundaries cleanly and assert no stack traces leak in error responses.'
    },
    visualSteps: [
      { label: 'Pick Boundaries', sublabel: 'min-1, min, max, max+1, null', accent: 'cyan' },
      { label: 'Assert 4xx', sublabel: '400 / 404 / 409 / 422 / 429', accent: 'amber' },
      { label: 'Zero 500s', sublabel: 'No SQL or stack-trace leaks', accent: 'emerald' }
    ],
    realLifeExamples: [
      { icon: '⚔️', title: '409 Conflict', desc: 'Reject duplicate emails/SKUs cleanly.' },
      { icon: '🛡️', title: 'Safe Errors', desc: 'Check `"traceback"` never appears in replies.' }
    ],
    teachingTakeaway: 'Every endpoint deserves negative boundary checks returning clean `4xx` errors.'
  },
  'data-driven-api-faker': {
    title: 'Run #2 Failed With "Email Already Exists"',
    emoji: '🎲',
    tagline: 'Pair CSV/JSON rule matrices with unique seeded Faker identities.',
    storyScenario: 'Static `"john@test.com"` passed Run #1 and broke every CI run afterward. Unique Faker emails on `.test` domains made suites repeatable forever.',
    theProblemWithoutIt: {
      codeSnippet: '{"email": "john@test.com"} // Breaks on second run!',
      description: 'Static unique fields collide across reruns and parallel workers.'
    },
    theSolution: {
      codeSnippet: 'email: `qa.${faker.string.alphanumeric(10)}@example.test`',
      description: 'Generate disposable realistic accounts with reserved safe domains and optional seeds.'
    },
    visualSteps: [
      { label: 'Rule Matrix', sublabel: 'CSV/JSON for fixed business rules', accent: 'cyan' },
      { label: 'Faker Factory', sublabel: 'Unique emails & UUIDs per run', accent: 'amber' },
      { label: 'Seed Replay', sublabel: 'faker.seed(42) reproduces bugs', accent: 'emerald' }
    ],
    realLifeExamples: [
      { icon: '📧', title: 'Safe Domains', desc: 'Always use `@example.test` so no real email bounces.' },
      { icon: '🧵', title: 'Parallel Safe', desc: 'Zero uniqueness collisions across workers.' }
    ],
    teachingTakeaway: 'Combine CSV/JSON matrices with unique Faker data on reserved `.test` domains.'
  },
  'pagination-filtering-idempotency': {
    title: 'The Network Retry That Charged a Customer $299 Twice',
    emoji: '🧾',
    tagline: 'Verify disjoint cursor pages and safe `Idempotency-Key` replay on POSTs.',
    storyScenario: 'Mobile retries on timed-out `POST /payments` double-charged customers until tests sent matching `Idempotency-Key` headers sequentially and concurrently.',
    theProblemWithoutIt: {
      codeSnippet: 'POST /payments (retry) -> creates payment #1 AND payment #2!',
      description: 'Missing idempotency guarantees duplicate charges on transient timeouts.'
    },
    theSolution: {
      codeSnippet: 'headers: { "Idempotency-Key": key }\nexpect(r2.paymentId).toBe(r1.paymentId);',
      description: 'Confirm Page 1 ∩ Page 2 == ∅ and duplicate POST replays return the original ID.'
    },
    visualSteps: [
      { label: 'Disjoint Pages', sublabel: 'Zero duplicate IDs across cursors', accent: 'cyan' },
      { label: 'Same Key Replay', sublabel: 'Send POST twice with same key', accent: 'amber' },
      { label: 'Single Charge', sublabel: 'Returns identical paymentId', accent: 'emerald' }
    ],
    realLifeExamples: [
      { icon: '📄', title: 'End Cursor', desc: 'Final page must return `nextCursor: null`.' },
      { icon: '💳', title: 'Payments', desc: 'Concurrent duplicate POSTs must stay atomic.' }
    ],
    teachingTakeaway: 'Test pagination disjointness and duplicate `Idempotency-Key` replays explicitly.'
  },
  'multipart-uploads-binary-content-type': {
    title: 'The 0-Byte PDF Download That Passed `status == 200`',
    emoji: '📎',
    tagline: 'Check file size caps (`413`), MIME types (`415`), and binary magic bytes (`%PDF-`).',
    storyScenario: 'A broken S3 stream served `200 OK` with 0 bytes. Checking `%PDF-` magic bytes and minimum length caught the silent corruption instantly.',
    theProblemWithoutIt: {
      codeSnippet: 'assert dl.status_code == 200  # Blind to 0-byte empty body!',
      description: 'Status alone misses truncated, spoofed, or HTML-wrapped binary downloads.'
    },
    theSolution: {
      codeSnippet: 'assert dl.headers["content-type"] == "application/pdf"\nassert dl.content.startswith(b"%PDF-") and len(dl.content) > 500',
      description: 'Test valid uploads, oversized rejects (`413`), bad MIME (`415`), and magic headers.'
    },
    visualSteps: [
      { label: 'Upload Test', sublabel: 'Valid multipart + 413/415 rejects', accent: 'cyan' },
      { label: 'Content-Type', sublabel: 'Verify exact MIME & disposition', accent: 'amber' },
      { label: 'Magic Bytes', sublabel: 'Confirm %PDF- / non-empty length', accent: 'emerald' }
    ],
    realLifeExamples: [
      { icon: '🛡️', title: 'Spoof Guard', desc: 'Reject `.exe` renamed `.png` with `415`.' },
      { icon: '📏', title: 'Size Limit', desc: 'Confirm huge uploads stop cleanly with `413`.' }
    ],
    teachingTakeaway: 'Always inspect bytes, MIME headers, and `413`/`415` negative limits on file endpoints.'
  },

  // CHAPTER 3: SECURITY
  'auth-flows-jwt-oauth-pkce': {
    title: 'Forged JWT Passed Because Middleware Called `decode()`',
    emoji: '🔑',
    tagline: 'Test missing, malformed, tampered, and wrong-issuer tokens on every route.',
    storyScenario: 'Calling `jwt.decode()` instead of `jwt.verify()` skipped signature verification completely until a negative API test sent a forged token.',
    theProblemWithoutIt: {
      codeSnippet: '// Only testing with a valid Bearer token!',
      description: 'Unverified signatures or missing auth checks leave APIs wide open.'
    },
    theSolution: {
      codeSnippet: '@pytest.mark.parametrize("header", [{}, {"Authorization": "Bearer bad"}])\nassert res.status_code == 401',
      description: 'Verify `401` across missing, garbage, tampered, and expired tokens plus PKCE code reuse.'
    },
    visualSteps: [
      { label: 'Missing / Bad', sublabel: 'Reject empty & malformed tokens', accent: 'rose' },
      { label: 'Signature Check', sublabel: 'Reject tampered JWT payloads', accent: 'amber' },
      { label: '401 + Header', sublabel: 'Return clean WWW-Authenticate', accent: 'emerald' }
    ],
    realLifeExamples: [
      { icon: '🔄', title: 'PKCE', desc: 'Verify auth codes fail with wrong `code_verifier`.' },
      { icon: '🎯', title: 'Audience', desc: 'Confirm tokens for Service A fail on Service B.' }
    ],
    teachingTakeaway: 'Test the bouncer with bad and forged credentials — not just valid tokens.'
  },
  'refresh-token-rotation-revocation': {
    title: 'Old Refresh Tokens Stayed Alive Weeks After Logout',
    emoji: '🔄',
    tagline: 'Prove `/logout` revokes server state and old rotated tokens fail immediately.',
    storyScenario: 'Logout cleared the browser cookie while leaving the refresh token active in Redis. One API test calling `/refresh` after `/logout` caught it cold.',
    theProblemWithoutIt: {
      codeSnippet: '// Frontend clears cookie only -> stolen refresh token lives forever!',
      description: 'Without server-side revocation and rotation, leaked tokens stay dangerous.'
    },
    theSolution: {
      codeSnippet: 'rotated = auth_api.refresh(old_rt)\nassert auth_api.refresh(old_rt).status_code == 401 # Burned!',
      description: 'Assert rotated old tokens AND logged-out tokens both return `401`.'
    },
    visualSteps: [
      { label: 'Rotate Pair', sublabel: 'Issue new access + refresh token', accent: 'cyan' },
      { label: 'Replay Old RT', sublabel: 'Must reject with 401 Unauthorized', accent: 'rose' },
      { label: 'Logout Revoke', sublabel: 'Invalidate server-side session', accent: 'emerald' }
    ],
    realLifeExamples: [
      { icon: '🔐', title: 'Password Reset', desc: 'Verify all existing sessions revoke immediately.' },
      { icon: '⏱️', title: 'Short TTL', desc: 'Keep access JWTs short (5–15 min).' }
    ],
    teachingTakeaway: 'Always verify rotation replay rejection and real server-side logout revocation.'
  },
  'rbac-bola-idor-testing': {
    title: 'Tenant A Downloaded Tenant B’s Invoices by Changing `?id=`',
    emoji: '🚪',
    tagline: 'Defeat the #1 OWASP API risk (BOLA/IDOR) with automated two-tenant tests.',
    storyScenario: 'A route checked `if (!loggedIn)` and forgot `tenant_id == user.tenant_id`. One cross-tenant test caught the leak across 14 endpoints immediately.',
    theProblemWithoutIt: {
      codeSnippet: '// Only testing User A reading User A’s own order!',
      description: 'Authentication checks alone never catch horizontal object-ownership bugs.'
    },
    theSolution: {
      codeSnippet: 'res = client.get(f"/v1/orders/{tenant_b_id}", headers=tenant_a)\nassert res.status_code in (403, 404)',
      description: 'Test reads AND writes (`PATCH`/`DELETE`) across tenants and role tiers.'
    },
    visualSteps: [
      { label: 'Two Tenants', sublabel: 'Seed Tenant A & Tenant B tokens', accent: 'cyan' },
      { label: 'Cross-Access', sublabel: 'Tenant A hits Tenant B resource ID', accent: 'rose' },
      { label: '403 / 404 Block', sublabel: 'Zero leak on GET, PATCH & DELETE', accent: 'emerald' }
    ],
    realLifeExamples: [
      { icon: '🕵️', title: 'Anti-Enum', desc: 'Prefer `404` to hide whether another tenant’s ID exists.' },
      { icon: '👑', title: 'Vertical RBAC', desc: 'Verify `member` cannot call `admin` routes (`403`).' }
    ],
    teachingTakeaway: 'Automate cross-tenant BOLA checks on every read and write endpoint in CI.'
  },
  'fuzzing-rate-limit-cors-audits': {
    title: 'Wildcard CORS Reflected Evil Origins With Credentials',
    emoji: '🛡️',
    tagline: 'Add benign fuzz probes, `429` burst checks, and strict CORS assertions to CI.',
    storyScenario: 'A helper reflected any incoming `Origin` alongside `Access-Control-Allow-Credentials: true`. One header assertion closed the account-takeover flaw.',
    theProblemWithoutIt: {
      codeSnippet: 'Access-Control-Allow-Origin: https://evil.example\nAccess-Control-Allow-Credentials: true',
      description: 'Misconfigured CORS lets arbitrary websites steal authenticated API responses.'
    },
    theSolution: {
      codeSnippet: 'assert res.headers.get("access-control-allow-origin") != "https://evil.example"\n# Plus verify 429 + Retry-After on burst!',
      description: 'Validate CORS allowlists, rate limiting, and safe injection handling continuously.'
    },
    visualSteps: [
      { label: 'Origin Probe', sublabel: 'Send evil.example Origin header', accent: 'rose' },
      { label: 'Burst Test', sublabel: 'Confirm 429 + Retry-After fires', accent: 'amber' },
      { label: 'Safe Fuzz', sublabel: 'No 500 SQL errors or reflections', accent: 'emerald' }
    ],
    realLifeExamples: [
      { icon: '🚦', title: 'Auth Throttle', desc: 'Protect `/login` and `/otp` with strict `429` limits.' },
      { icon: '🧼', title: 'nosniff', desc: 'Assert `X-Content-Type-Options: nosniff` on APIs.' }
    ],
    teachingTakeaway: 'Guard CORS, rate limiting, and benign injection handling automatically in CI.'
  },
  'webhook-hmac-replay-duplicates': {
    title: 'The Forged Webhook That Marked Unpaid Orders as "PAID"',
    emoji: '🔏',
    tagline: 'Verify raw-byte HMAC signatures, timestamp windows, and idempotent `event_id` dedupe.',
    storyScenario: 'Parsing JSON before verifying the HMAC header left a webhook vulnerable to spoofing. Testing valid, tampered, expired, and duplicate deliveries hardened it completely.',
    theProblemWithoutIt: {
      codeSnippet: 'POST /webhooks {"type":"payment.succeeded"} # No signature check!',
      description: 'Anyone on the internet can spoof unpaid orders against unverified webhook URLs.'
    },
    theSolution: {
      codeSnippet: 'sig = hmac_sha256(secret, f"{ts}.{raw_body}")\n# Test: valid=200, tampered=401, stale=401, dup=200 no-op',
      description: 'Compare HMAC against raw bytes in constant time and deduplicate `event_id`.'
    },
    visualSteps: [
      { label: 'Raw HMAC', sublabel: 'Hash ts + unparsed raw body', accent: 'cyan' },
      { label: 'Replay Window', sublabel: 'Reject timestamps older than 5m', accent: 'amber' },
      { label: 'Event Dedupe', sublabel: 'Duplicate event_id -> 200 no-op', accent: 'emerald' }
    ],
    realLifeExamples: [
      { icon: '💳', title: 'Stripe / Razorpay', desc: 'Both deliver webhooks at-least-once — dedupe always.' },
      { icon: '⏱️', title: 'Constant Time', desc: 'Use `compare_digest` to prevent timing attacks.' }
    ],
    teachingTakeaway: 'Test all 4 webhook cases: valid, tampered byte, expired timestamp, and duplicate ID.'
  },

  // CHAPTER 4: CODE-FIRST & CONTRACTS
  'code-first-api-frameworks': {
    title: 'Putting API Tests on the Same Workbench as App Code',
    emoji: '🧰',
    tagline: 'Write typed code-first suites in your team’s native language (TS, Python, Java).',
    storyScenario: 'Backend devs ignored a separate Postman repo until moving tests to `tests/api/` with `pytest + httpx` put API checks inside the exact same PR.',
    theProblemWithoutIt: {
      codeSnippet: '# Separate disconnected repo that falls out of date every sprint',
      description: 'Siloed tools lose PR visibility, shared types, and developer ownership.'
    },
    theSolution: {
      codeSnippet: '// Playwright request / Pytest+httpx / REST Assured\nconst res = await request.post("/v1/orders", { data });',
      description: 'Share DTO/Zod/Pydantic types and wrap HTTP details in thin domain clients.'
    },
    visualSteps: [
      { label: 'Pick Native Stack', sublabel: 'TS / Python / Java matching app', accent: 'cyan' },
      { label: 'Domain Client', sublabel: 'Thin OrdersClient wrapper', accent: 'amber' },
      { label: 'Same-Repo PR', sublabel: 'Tests evolve with every endpoint', accent: 'emerald' }
    ],
    realLifeExamples: [
      { icon: '🎭', title: 'Playwright', desc: 'Reuse auth fixtures across API & UI tests.' },
      { icon: '☕', title: 'REST Assured', desc: 'Fluent JVM API suites with JUnit 5.' }
    ],
    teachingTakeaway: 'Colocate code-first API suites in your app’s language for highest adoption.'
  },
  'graphql-testing-errors-nplus1': {
    title: 'All GraphQL Tests Stayed Green While Resolvers Crashed',
    emoji: '🕸️',
    tagline: 'Check `body.errors` explicitly — GraphQL returns HTTP `200 OK` on failures!',
    storyScenario: 'Because GraphQL returned `200` with `"errors": [...]`, status-only tests missed a broken user resolver for days.',
    theProblemWithoutIt: {
      codeSnippet: 'expect(res.status()).toBe(200); // Completely blind to body.errors!',
      description: 'Partial GraphQL errors hide silently behind HTTP 200 status codes.'
    },
    theSolution: {
      codeSnippet: 'expect(body.errors).toBeUndefined();\nexpect(body.data.order.totalCents).toBeGreaterThan(0);',
      description: 'Assert `errors` absent, check depth limits, and guard nested lists against N+1 SQL.'
    },
    visualSteps: [
      { label: 'Check errors[]', sublabel: 'Must be undefined on happy paths', accent: 'rose' },
      { label: 'Depth Limit', sublabel: 'Block deeply nested DoS queries', accent: 'amber' },
      { label: 'SQL Batching', sublabel: 'Verify DataLoader prevents N+1', accent: 'emerald' }
    ],
    realLifeExamples: [
      { icon: '🔐', title: 'Error Codes', desc: 'Assert `extensions.code` on unauthorized mutations.' },
      { icon: '📉', title: 'Constant SQL', desc: 'Fetching 20 items shouldn’t fire 21 queries.' }
    ],
    teachingTakeaway: 'Always inspect `body.errors`, query depth limits, and SQL count in GraphQL suites.'
  },
  'grpc-websocket-testing': {
    title: 'Out-of-Order Live Price Ticks Corrupted User Charts',
    emoji: '📡',
    tagline: 'Verify Protobuf compatibility (`buf breaking`) and stateful stream ordering.',
    storyScenario: 'Under burst load, a WebSocket broadcaster emitted stale sequence IDs after fresh ones until a monotonic ordering assertion caught the race.',
    theProblemWithoutIt: {
      codeSnippet: '// Only testing REST GET — ignoring binary RPC & live streams!',
      description: 'Breaking `.proto` tags and dropped stream messages slip straight to prod.'
    },
    theSolution: {
      codeSnippet: 'buf breaking --against \'.git#branch=main\'\ngrpcurl -d \'{"order_id":"ord_9081"}\' ...',
      description: 'Automate Protobuf breaking checks, gRPC status codes, and WebSocket teardown.'
    },
    visualSteps: [
      { label: 'buf breaking', sublabel: 'Catch .proto tag/type breaks', accent: 'cyan' },
      { label: 'gRPC Status', sublabel: 'Assert NOT_FOUND / UNAUTHENTICATED', accent: 'amber' },
      { label: 'Stream Order', sublabel: 'Verify sequence + clean close', accent: 'emerald' }
    ],
    realLifeExamples: [
      { icon: '⚠️', title: 'Tag Numbers', desc: 'Never reuse a deleted Protobuf field number.' },
      { icon: '🔌', title: 'Heartbeat', desc: 'Test WebSocket ping/pong & reconnect flows.' }
    ],
    teachingTakeaway: 'Guard binary RPC schemas with `buf breaking` and verify ordering on live streams.'
  },
  'service-virtualization-mocking': {
    title: 'The Twilio Sandbox Rate Limit That Broke Every Friday Deploy',
    emoji: '🎭',
    tagline: 'Stub flaky external vendors with WireMock, MSW, or Prism for deterministic CI.',
    storyScenario: 'Forty parallel CI jobs hit Twilio’s sandbox limit constantly. Pointing `SMS_BASE_URL` at a WireMock stub made runs 10x faster and 100% deterministic.',
    theProblemWithoutIt: {
      codeSnippet: '// Calling live Stripe/Twilio sandboxes on every PR run!',
      description: 'External vendor flakiness and rate limits turn healthy PRs red randomly.'
    },
    theSolution: {
      codeSnippet: 'WireMock stub: return 503 + fixedDelayMilliseconds: 200\n# Verify your retry/fallback logic deterministically!',
      description: 'Simulate timeouts, 429s, and 503 outages on demand without external flakiness.'
    },
    visualSteps: [
      { label: 'Redirect URL', sublabel: 'Point vendor URL to local mock', accent: 'cyan' },
      { label: 'Inject Faults', sublabel: 'Test 503, 429 & slow timeouts', accent: 'amber' },
      { label: 'Keep Aligned', sublabel: 'Ground mocks in OpenAPI specs', accent: 'emerald' }
    ],
    realLifeExamples: [
      { icon: '✈️', title: 'Flight Sim', desc: 'Test downstream outages safely without real pain.' },
      { icon: '⚡', title: 'Speed', desc: 'Local mocks answer in 2ms instead of 400ms.' }
    ],
    teachingTakeaway: 'Mock external vendors in CI and simulate hard failure paths cleanly.'
  },
  'consumer-driven-contracts-pact': {
    title: 'Backend Renamed `userName` → `username` and Broke Mobile',
    emoji: '🤝',
    tagline: 'Pact catches microservice breaking changes in CI — no full staging mesh needed.',
    storyScenario: 'Backend unit tests stayed green during a field rename that broke mobile apps. Adding Pact consumer-driven contracts blocked the breaking PR automatically.',
    theProblemWithoutIt: {
      codeSnippet: '// 15-service staging environment constantly down or slow!',
      description: 'Full-mesh E2E testing doesn’t scale across independent microservice teams.'
    },
    theSolution: {
      codeSnippet: 'body: { id: like("ord_9081"), totalCents: integer(4900) }\n# Broker + can-i-deploy gates prod!',
      description: 'Consumers publish exact expectations; providers verify all contracts before deploy.'
    },
    visualSteps: [
      { label: 'Consumer Pact', sublabel: 'Records only fields it actually uses', accent: 'cyan' },
      { label: 'Provider Verify', sublabel: 'Checks every consumer contract', accent: 'amber' },
      { label: 'can-i-deploy', sublabel: 'Blocks breaking microservice deploys', accent: 'emerald' }
    ],
    realLifeExamples: [
      { icon: '🧩', title: 'Flexible Match', desc: 'Use `like()` / `integer()`, never hardcoded UUIDs.' },
      { icon: '🚀', title: 'Fast Deploys', desc: 'Ship services independently with confidence.' }
    ],
    teachingTakeaway: 'Use Pact matchers to prevent breaking microservice changes without fragile staging meshes.'
  },

  // CHAPTER 5: LOAD, CI & MONITORING
  'k6-load-stress-thresholds': {
    title: 'Average Latency Looked Great (80ms) While p99 Hit 4.2s',
    emoji: '📉',
    tagline: 'Enforce `p95`, `p99`, and error-rate thresholds in k6 — never averages alone.',
    storyScenario: 'A missing DB index punished 1 in 20 users severely while averages stayed green. Adding `p(95)<300` in k6 stopped the regression before launch.',
    theProblemWithoutIt: {
      codeSnippet: '// Only eyeballing mean response time = 80ms!',
      description: 'Averages conceal painful tail latency experienced by real users under load.'
    },
    theSolution: {
      codeSnippet: 'thresholds: {\n  http_req_duration: ["p(95)<300", "p(99)<600"],\n  http_req_failed: ["rate<0.01"],\n}',
      description: 'Ramp VUs smoothly with `sleep()` pacing and fail CI on threshold breaches.'
    },
    visualSteps: [
      { label: 'Ramp Stages', sublabel: 'Gradual climb to peak VUs', accent: 'cyan' },
      { label: 'Track p95/p99', sublabel: 'Check body status too (no fast 500s)', accent: 'amber' },
      { label: 'Threshold Gate', sublabel: 'Exit non-zero on SLO breach', accent: 'emerald' }
    ],
    realLifeExamples: [
      { icon: '⚠️', title: 'No Prod Abuse', desc: 'Load test isolated staging envs, never 3rd parties.' },
      { icon: '⏱️', title: 'Think Time', desc: 'Include realistic `sleep(1)` between VU calls.' }
    ],
    teachingTakeaway: 'Gate API performance on `p95`/`p99` and error rate — never average latency.'
  },
  'spike-soak-breakpoint-testing': {
    title: 'The Slow DB Connection Leak That Only Crashed After 6 Hours',
    emoji: '🏃',
    tagline: 'Use Spike for flash sales, Soak for leaks, and Breakpoint for capacity limits.',
    storyScenario: 'Every 2-minute load test passed green. A 4-hour soak test caught an unclosed DB connection in an error branch exhausting the pool over time.',
    theProblemWithoutIt: {
      codeSnippet: '// Only running 60-second smoke load tests!',
      description: 'Short tests miss slow memory leaks, pool exhaustion, and recovery failures.'
    },
    theSolution: {
      codeSnippet: 'stages: [{ duration:"10s", target:150 }, { duration:"15s", target:10 }]\n// Plus confirm clean recovery afterward!',
      description: 'Pair stress profiles with RAM, CPU, and DB pool telemetry.'
    },
    visualSteps: [
      { label: 'Spike Test', sublabel: '10x flash burst + verify recovery', accent: 'amber' },
      { label: 'Soak Test', sublabel: 'Hours of steady load catch leaks', accent: 'cyan' },
      { label: 'Breakpoint', sublabel: 'Find exact scaling ceiling', accent: 'emerald' }
    ],
    realLifeExamples: [
      { icon: '🧠', title: 'Memory RSS', desc: 'Watch for steady upward RAM creep during soak.' },
      { icon: '♻️', title: 'Recovery', desc: 'Latency should normalize once traffic drops.' }
    ],
    teachingTakeaway: 'Pick the load shape matching the real failure mode you want to catch.'
  },
  'cicd-testcontainers-junit-gates': {
    title: 'SQLite Passed, Postgres Failed on a JSONB Index',
    emoji: '🐳',
    tagline: 'Test APIs against real ephemeral Postgres/Redis containers in GitHub Actions.',
    storyScenario: 'In-memory SQLite hid a Postgres migration failure until CI booted a disposable `postgres:16-alpine` service with health checks on every PR.',
    theProblemWithoutIt: {
      codeSnippet: '// Mocking production Postgres with SQLite or shared staging DB!',
      description: 'Dialect mismatches and shared DB state create nasty prod surprises and flakes.'
    },
    theSolution: {
      codeSnippet: 'services:\n  postgres: { image: postgres:16-alpine, options: --health-cmd pg_isready }',
      description: 'Run real DB migrations against clean per-PR containers and upload JUnit XML.'
    },
    visualSteps: [
      { label: 'Boot Container', sublabel: 'Postgres/Redis + health check', accent: 'cyan' },
      { label: 'Run Migrations', sublabel: 'Verify schema & API suite', accent: 'amber' },
      { label: 'if: always()', sublabel: 'Upload JUnit & k6 artifacts', accent: 'emerald' }
    ],
    realLifeExamples: [
      { icon: '🧼', title: 'Zero Drift', desc: 'Every PR starts with a spotless identical database.' },
      { icon: '🔄', title: 'Parity', desc: 'Testcontainers gives identical DBs locally & in CI.' }
    ],
    teachingTakeaway: 'Test against real ephemeral production-parity engines — not toy SQLite mocks.'
  },
  'synthetic-monitoring-otel-drift': {
    title: 'Catching a Regional CDN 502 45 Seconds After Rollout',
    emoji: '🛰️',
    tagline: 'Reuse smoke checks post-deploy with W3C `traceparent` OpenTelemetry correlation.',
    storyScenario: 'Multi-region synthetic probes caught a bad TLS edge rule before customers noticed — linking the exact `trace_id` directly inside the Slack alert.',
    theProblemWithoutIt: {
      codeSnippet: '// Waiting for customer tweets to learn an endpoint is down!',
      description: 'CI stops at deploy time, leaving live regressions blind until users report them.'
    },
    theSolution: {
      codeSnippet: 'headers: { traceparent: `00-${traceId}-${spanId}-01` }\n// Read-only canary check every 1-5 min!',
      description: 'Correlate live synthetic failures straight to backend traces and alert on drift.'
    },
    visualSteps: [
      { label: 'Canary Probe', sublabel: 'Safe read-only check every 1–5m', accent: 'cyan' },
      { label: 'traceparent', sublabel: 'Propagates W3C OTel traceId', accent: 'amber' },
      { label: 'Instant Alert', sublabel: 'Slack link opens exact span tree', accent: 'emerald' }
    ],
    realLifeExamples: [
      { icon: '📐', title: 'Drift Alert', desc: 'Flag live payloads diverging from OpenAPI.' },
      { icon: '🧪', title: 'Safe Account', desc: 'Never pollute real customer metrics.' }
    ],
    teachingTakeaway: 'Extend your smoke checks into production with `traceparent` trace correlation.'
  }
};

export function getStoryForTopic(topicId: string, title: string, analogy: string): VisualStory {
  if (visualStories[topicId]) {
    return visualStories[topicId];
  }
  return {
    title,
    emoji: '🔌',
    tagline: 'Production API testing pattern for reliable, secure, fast backend services.',
    storyScenario: analogy,
    theProblemWithoutIt: {
      codeSnippet: '// Weak status-200-only check without schema or auth probes',
      description: 'Shallow checks miss breaking drift, BOLA leaks, and latency regressions.'
    },
    theSolution: {
      codeSnippet: '// Strict schema + BOLA/HMAC security + Pact + k6 thresholds',
      description: 'Layered API verification catches functional, security, and scale regressions early.'
    },
    visualSteps: [
      { label: 'Request', sublabel: 'Chain dynamic env & tokens', accent: 'cyan' },
      { label: 'Validate', sublabel: 'Schema, 4xx & BOLA checks', accent: 'amber' },
      { label: 'Monitor', sublabel: 'k6 SLOs & OTel synthetics', accent: 'emerald' }
    ],
    realLifeExamples: [],
    teachingTakeaway: 'Verify contracts, negative paths, authorization boundaries, and tail latency continuously.'
  };
}
