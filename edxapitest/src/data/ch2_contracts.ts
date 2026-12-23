import { Chapter } from '../types';

export const ch2Contracts: Chapter = {
  id: 'ch-api-contracts',
  number: 2,
  title: 'Contract Validation, Data-Driven Testing & Negative Paths',
  subtitle: 'JSON Schema drift, negative status codes, CSV/Faker data, pagination & file uploads',
  description:
    'Catch subtle backend bugs before UI tests ever run: enforce strict JSON Schemas, hammer negative/boundary paths, iterate CSV/JSON + Faker payloads, verify cursor pagination & idempotency keys, and test multipart file transfers.',
  level: 'Intermediate',
  iconName: 'FileJson2',
  color: '#0ea5e9',
  gradient: 'from-sky-500 to-blue-600',
  topics: [
    {
      id: 'json-schema-field-drift',
      title: 'JSON Schema Validation & Catching Breaking Field Drift Early',
      subtitle: 'Enforcing required keys, exact types, formats, and blocking leaked extra fields',
      chapterId: 'ch-api-contracts',
      level: 'Intermediate',
      estimatedMinutes: 13,
      summary:
        'Hand-checking 3 fields misses accidental renames (`total` → `totalAmount`), stringified numbers (`"49"` vs `49`), and leaked internal fields. **JSON Schema** validates the entire response shape strictly in one assertion.',
      realWorldScenarioTitle: 'Stringified `price` Silently Broke Mobile Checkout',
      realWorldScenarioDescription:
        'A backend refactor serialized `totalCents` as `"4900"` instead of `4900`. Manual happy-path checks passed until JSON Schema validation flagged `expected integer, got string` in CI.',
      mentalModelAnalogy:
        'A custom-cut stencil placed over the JSON payload: any missing hole, wrong shape, or extra bump lights up red immediately.',
      underTheHoodNotes: [
        'Always specify `required: [...]` and `type: "integer"` / `"string"` / `"boolean"` explicitly.',
        'Set `additionalProperties: false` on sensitive endpoints so accidental internal field leaks (`passwordHash`, `costCents`) fail immediately!',
        'Validate directly against your live **OpenAPI 3.x** schema to avoid duplicate definitions.'
      ],
      keyTakeaways: [
        'Validate full response structure via JSON Schema / OpenAPI — not just 2 spot checks.',
        'Use `additionalProperties: false` to catch accidental internal data leaks.',
        'Check nullable vs missing fields explicitly.'
      ],
      codeSample: {
        title: 'Strict JSON Schema Validation (ajv / Postman)',
        description: 'Catch missing keys, wrong types, and unexpected extra fields.',
        language: 'json',
        code: `{
  "type": "object",
  "required": ["id", "status", "totalCents"],
  "additionalProperties": false,
  "properties": {
    "id": { "type": "string", "pattern": "^ord_" },
    "status": { "enum": ["pending", "paid", "failed", "cancelled"] },
    "totalCents": { "type": "integer", "minimum": 0 }
  }
}`
      },
      quiz: [
        {
          id: 'q-api-2-1',
          question: 'What does setting `"additionalProperties": false` in a JSON Schema catch?',
          options: [
            'Slow database queries',
            'Unexpected extra fields (such as accidental internal/PII data leaks) in the API response',
            'Missing HTTP verbs',
            'Expired TLS certs'
          ],
          correctIndex: 1,
          explanation: 'Disallowing undeclared properties catches silent contract drift and accidental data exposure.'
        },
        {
          id: 'q-api-2-2',
          question: 'Which bug would JSON Schema validation catch that `expect(body.id).to.exist` misses?',
          options: [
            'Wrong CSS color',
            '`totalCents` quietly changing from integer `4900` to string `"4900"`',
            'Slow server boot',
            'Bad README formatting'
          ],
          correctIndex: 1,
          explanation: 'Schema validators enforce exact types, formats, enums, and required fields across the full object.'
        }
      ],
      badgeReward: 'Schema Enforcer',
      playgroundType: 'schema'
    },
    {
      id: 'boundary-equivalence-negative-testing',
      title: 'Boundary, Equivalence & Negative Testing (400, 404, 409, 422, 429)',
      subtitle: 'Proving the API rejects invalid, duplicate, and oversized inputs gracefully — never 500!',
      chapterId: 'ch-api-contracts',
      level: 'Intermediate',
      estimatedMinutes: 12,
      summary:
        'Happy-path tests only prove half your API works. **Negative & boundary testing** probes `0`, `-1`, max+1, missing required fields, duplicate keys (`409`), semantic validation failures (`422`), and malformed JSON (`400`) — making sure the server **never crashes with `500`**.',
      realWorldScenarioTitle: 'Negative Quantity `-5` Credited Customer Wallets',
      realWorldScenarioDescription:
        'Checkout only checked happy-path `qty = 1`. A negative-path test sending `qty: -5` uncovered a missing `minimum: 1` guard that turned orders into instant credits!',
      mentalModelAnalogy:
        'Testing a bridge by checking not just one passenger car, but also the max weight limit, bad tires, and guardrails.',
      underTheHoodNotes: [
        '`400` = malformed syntax/bad request; `422` = syntactically valid JSON failing business/domain validation; `409` = conflict (duplicate email/version).',
        'Verify error responses never leak raw SQL errors or Java/Python stack traces!',
        'Use **equivalence partitioning** + **boundary values** (`min-1`, `min`, `max`, `max+1`) instead of guessing random inputs.'
      ],
      keyTakeaways: [
        'Test `min-1`, `min`, `max`, `max+1`, empty, null, and wrong-type payloads.',
        'Assert exact `4xx` codes (`400`/`404`/`409`/`422`/`429`) and safe error messages.',
        'No user-controlled input should ever trigger a raw `500 Internal Server Error`.'
      ],
      codeSample: {
        title: 'Negative Boundary Test Matrix (Pytest)',
        description: 'Parametrize invalid quantities and verify safe 422 rejection.',
        language: 'python',
        code: `@pytest.mark.parametrize("bad_qty", [0, -1, -999, 10001, "two", None])
def test_create_order_rejects_invalid_qty(client, bad_qty):
    res = client.post("/v1/orders", json={"sku": "kb-pro", "qty": bad_qty})
    assert res.status_code in (400, 422)
    assert "traceback" not in res.text.lower()`
      },
      quiz: [
        {
          id: 'q-api-2-3',
          question: 'Which HTTP status code best fits trying to register an email address that already exists?',
          options: ['`200 OK`', '`409 Conflict`', '`502 Bad Gateway`', '`204 No Content`'],
          correctIndex: 1,
          explanation: '`409 Conflict` expresses uniqueness or state conflicts cleanly.'
        },
        {
          id: 'q-api-2-4',
          question: 'Why should negative-path tests assert `"traceback" not in res.text.lower()` (or equivalent)?',
          options: [
            'Tracebacks slow JSON parsing',
            'Stack traces leak internal file paths, SQL queries, and library versions to attackers',
            'HTTP forbids lowercase text',
            'To skip assertions'
          ],
          correctIndex: 1,
          explanation: 'Production APIs must return clean structured error messages without exposing internals.'
        }
      ],
      badgeReward: 'Boundary Tester',
      playgroundType: 'schema'
    },
    {
      id: 'data-driven-api-faker',
      title: 'Data-Driven API Suites with CSV/JSON Iteration & Faker Test Data',
      subtitle: 'Scaling coverage with dynamic realistic data and zero uniqueness collisions',
      chapterId: 'ch-api-contracts',
      level: 'Intermediate',
      estimatedMinutes: 11,
      summary:
        'Combine **CSV/JSON data files** (for deterministic rule matrices) with **Faker** (for fresh unique names, emails, UUIDs, and addresses) so suites run cleanly in parallel without duplicate-key collisions.',
      realWorldScenarioTitle: 'Second CI Run Failed on "Email Already Exists"',
      realWorldScenarioDescription:
        'Static `"john@test.com"` passed Run #1 and failed every subsequent run. Switching to Faker-generated unique emails with a `qa+` prefix made every run repeatable forever.',
      mentalModelAnalogy:
        'Use printed scorecards (CSV/JSON) for fixed business rules, and a random name generator (Faker) for disposable test accounts.',
      underTheHoodNotes: [
        'Use deterministic **Faker seeds** (`faker.seed(42)`) when you want reproducible failure data.',
        'Tag generated emails (`qa+${uuid}@example.test`) so cleanup jobs can sweep orphans safely.',
        'Run `newman run suite.json -d cases.csv` for headless CSV iteration.'
      ],
      keyTakeaways: [
        'Use CSV/JSON for known boundary tables; use Faker for fresh unique records.',
        'Seed Faker when reproducing tricky edge cases deterministically.',
        'Always use safe non-routable test email domains (`.test` / `example.com`).'
      ],
      codeSample: {
        title: 'Unique Disposable Test User Factory',
        description: 'Avoid duplicate-key failures across parallel CI runs.',
        language: 'typescript',
        code: `import { faker } from '@faker-js/faker';

export function buildTestUser() {
  return {
    name: faker.person.fullName(),
    email: \`qa.\${faker.string.alphanumeric(10)}@example.test\`,
    country: faker.helpers.arrayElement(['IN', 'US', 'DE'])
  };
}`
      },
      quiz: [
        {
          id: 'q-api-2-5',
          question: 'When should you use a fixed Faker seed in automated tests?',
          options: [
            'Never',
            'When you need deterministic, reproducible random test inputs for debugging CI failures',
            'To bypass authentication',
            'To disable JSON validation'
          ],
          correctIndex: 1,
          explanation: 'Seeding lets you replay the exact dataset that triggered a bug.'
        },
        {
          id: 'q-api-2-6',
          question: 'Why use `example.test` or `example.com` for fake test user emails?',
          options: [
            'They load faster',
            'They are reserved domains, preventing accidental emails from being sent to real strangers',
            'They skip validation',
            'Postman requires them'
          ],
          correctIndex: 1,
          explanation: 'RFC 2606 reserved domains guarantee test traffic never hits real inboxes.'
        }
      ],
      badgeReward: 'Data Synthesizer',
      playgroundType: 'schema'
    },
    {
      id: 'pagination-filtering-idempotency',
      title: 'Testing Pagination (Cursor vs. Offset), Filtering, Sorting & Idempotency Keys',
      subtitle: 'Catching duplicate rows, off-by-one page bugs, and double-charged payment retries',
      chapterId: 'ch-api-contracts',
      level: 'Intermediate',
      estimatedMinutes: 13,
      summary:
        'Verify list endpoints return **disjoint pages** with no duplicates or skipped items, confirm sort order is actually monotonic, and prove **`Idempotency-Key`** retries on payment/create `POST`s return the *same* record instead of charging twice.',
      realWorldScenarioTitle: 'Network Retry Charged a Customer $299 Twice',
      realWorldScenarioDescription:
        'Mobile clients retried timed-out `POST /payments` requests without idempotency enforcement. An API test sending the exact same `Idempotency-Key` twice proved the fix permanently.',
      mentalModelAnalogy:
        'Idempotency keys are like a unique claim ticket at coat check: hand the attendant the same ticket twice and you get the same coat, not two coats.',
      underTheHoodNotes: [
        'Cursor pagination handles live inserts cleanly without offset page drift/duplicates.',
        'Test filter combinations (`?status=paid&sort=-createdAt&limit=5`) and verify out-of-range limits cap gracefully.',
        'Send the same `Idempotency-Key` concurrently *and* sequentially to verify atomic locking!'
      ],
      keyTakeaways: [
        'Verify page 1 ∩ page 2 == ∅ (zero duplicate items across pages).',
        'Verify final page returns `nextCursor: null` cleanly.',
        'Always test duplicate `POST` calls with matching `Idempotency-Key` headers.'
      ],
      codeSample: {
        title: 'Testing Cursor Pagination & Idempotency Key Replay',
        description: 'Confirm zero duplicate IDs and safe duplicate payment retries.',
        language: 'typescript',
        code: `// 1. Disjoint cursor pages
const p1 = await (await request.get('/v1/orders?limit=2')).json();
const p2 = await (await request.get(\`/v1/orders?limit=2&cursor=\${p1.nextCursor}\`)).json();
const overlap = p1.items.filter(x => p2.items.some(y => y.id === x.id));
expect(overlap).toHaveLength(0);

// 2. Idempotent POST replay
const key = crypto.randomUUID();
const r1 = await (await request.post('/v1/payments', { headers: { 'Idempotency-Key': key }, data })).json();
const r2 = await (await request.post('/v1/payments', { headers: { 'Idempotency-Key': key }, data })).json();
expect(r2.paymentId).toBe(r1.paymentId);`
      },
      quiz: [
        {
          id: 'q-api-2-7',
          question: 'What proves a paginated API handles cursor boundaries properly across Page 1 and Page 2?',
          options: [
            'Both pages return status 200',
            'Zero overlapping/duplicate item IDs between pages, and final page returns a null/empty cursor',
            'Page 2 is faster than Page 1',
            'Responses are sorted alphabetically by header'
          ],
          correctIndex: 1,
          explanation: 'Checking disjoint IDs catches subtle off-by-one and unstable-sort pagination bugs.'
        },
        {
          id: 'q-api-2-8',
          question: 'What should happen when a client sends the exact same `POST /payments` request twice with the same `Idempotency-Key`?',
          options: [
            'Charge the card twice',
            'Return the original payment result without executing a second charge',
            'Crash with 500',
            'Delete the customer account'
          ],
          correctIndex: 1,
          explanation: 'Idempotency prevents duplicate financial or mutating side effects during retries.'
        }
      ],
      badgeReward: 'Consistency Guard',
      playgroundType: 'schema'
    },
    {
      id: 'multipart-uploads-binary-content-type',
      title: 'File Uploads (multipart/form-data), Binary Downloads & Content-Type Negotiation',
      subtitle: 'Testing PDF/image uploads, oversized rejections, byte hashes & Accept headers',
      chapterId: 'ch-api-contracts',
      level: 'Intermediate',
      estimatedMinutes: 12,
      summary:
        'Beyond JSON, APIs upload images/PDFs via **`multipart/form-data`**, stream binary downloads (`application/pdf`), and honor **`Accept`** content negotiation. Test valid files, oversized limits (`413`), spoofed extensions, and exact download integrity.',
      realWorldScenarioTitle: 'Empty 0-Byte PDF Downloads Passed `status == 200`',
      realWorldScenarioDescription:
        'A broken S3 stream returned `200 OK` with `0` bytes. Adding `byteLength > 1000` and checking the `%PDF-` magic header caught it immediately.',
      mentalModelAnalogy:
        'Don’t just check the receipt for a shipped package — weigh the box (`Content-Length`) and verify it actually contains a PDF (`%PDF-` header).',
      underTheHoodNotes: [
        'Test oversized files against upload caps expecting **`413 Payload Too Large`**.',
        'Test mismatched extensions (e.g., `.exe` renamed `.png`) expecting **`415 Unsupported Media Type`**.',
        'Verify `Content-Disposition: attachment; filename="..."` on download endpoints.'
      ],
      keyTakeaways: [
        'Verify upload returns metadata AND subsequent download returns non-empty valid bytes.',
        'Test `413` size limits and `415` disallowed MIME types.',
        'Check `%PDF-` / PNG magic bytes or SHA-256 hash on binary downloads.'
      ],
      codeSample: {
        title: 'Testing Multipart Upload & Binary PDF Download',
        description: 'Verify size, MIME type, and PDF magic bytes.',
        language: 'python',
        code: `with open("sample.pdf", "rb") as f:
    up = client.post("/v1/documents", files={"file": ("sample.pdf", f, "application/pdf")})
assert up.status_code == 201
doc_id = up.json()["id"]

dl = client.get(f"/v1/documents/{doc_id}/download")
assert dl.status_code == 200
assert dl.headers["content-type"] == "application/pdf"
assert dl.content.startswith(b"%PDF-") and len(dl.content) > 500`
      },
      quiz: [
        {
          id: 'q-api-2-9',
          question: 'Which HTTP status code indicates an uploaded file exceeded the server’s maximum allowed size?',
          options: ['`200 OK`', '`413 Payload Too Large`', '`302 Found`', '`204 No Content`'],
          correctIndex: 1,
          explanation: '`413` cleanly tells clients the upload exceeded configured size limits.'
        },
        {
          id: 'q-api-2-10',
          question: 'How can an API test quickly prove a downloaded binary is genuinely a PDF (not a 0-byte or HTML error)?',
          options: [
            'Check `status == 200` only',
            'Verify `content-type`, non-empty length, and `%PDF-` magic bytes',
            'Print the binary to stdout',
            'Check the filename string only'
          ],
          correctIndex: 1,
          explanation: 'Checking magic bytes and length catches corrupted, truncated, or mis-routed downloads.'
        }
      ],
      badgeReward: 'Binary Inspector',
      playgroundType: 'schema'
    }
  ]
};
