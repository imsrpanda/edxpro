import { Chapter } from '../types';

export const ch1Http: Chapter = {
  id: 'ch-api-http',
  number: 1,
  title: 'HTTP Foundations, Postman/Bruno & Core Assertions',
  subtitle: 'HTTP anatomy, Postman vs Bruno, assertions, request chaining & Newman/Bruno CLI',
  description:
    'Build rock-solid API testing fundamentals: understand HTTP verbs, headers, and status codes, choose Git-friendly API clients, write meaningful assertions, chain tokens/IDs dynamically, and automate headless CLI runs.',
  level: 'Beginner',
  iconName: 'Globe',
  color: '#06b6d4',
  gradient: 'from-cyan-500 to-sky-600',
  topics: [
    {
      id: 'http-anatomy-status-codes',
      title: 'HTTP Anatomy: Methods, Headers, Status Codes & JSON Payloads',
      subtitle: 'Reading requests and responses like a backend engineer instead of guessing',
      chapterId: 'ch-api-http',
      level: 'Beginner',
      estimatedMinutes: 11,
      summary:
        'Every REST call consists of a **Method** (`GET`, `POST`, `PUT`, `PATCH`, `DELETE`), **URL + Query**, **Headers** (`Authorization`, `Content-Type`, `Accept`), and an optional **Body**. Responses return a **Status Code** family (`2xx` success, `4xx` client error, `5xx` server fault) plus headers and JSON.',
      realWorldScenarioTitle: 'The 200 OK That Actually Returned an Error',
      realWorldScenarioDescription:
        'An endpoint returned HTTP `200 OK` with `{"error": "Payment declined"}`. Weak tests checking only `status == 200` stayed green while customers failed to pay!',
      mentalModelAnalogy:
        'An HTTP call is a sealed envelope: verb + path is the instruction on the front, headers are routing stamps, body is the letter inside, and status code is the big red/green stamp on the reply.',
      underTheHoodNotes: [
        'Know idempotency: `GET`, `PUT`, and `DELETE` are idempotent; `POST` is not (unless protected with an `Idempotency-Key`).',
        'Always verify `Content-Type: application/json` before parsing JSON bodies — HTML 502 proxy error pages crash naive parsers.',
        'Distinguish `401 Unauthorized` (unauthenticated) from `403 Forbidden` (authenticated but lacking permission).'
      ],
      keyTakeaways: [
        'Assert exact status semantics (`201` on create, `204` on empty delete, `401` vs `403`).',
        'Always check `Content-Type` and response body — never trust `200 OK` blindly.',
        'Understand safe vs idempotent methods before writing retry tests.'
      ],
      codeSample: {
        title: 'Clean HTTP Request & Response Contract Example',
        description: 'Inspect headers, status code, and JSON body semantics.',
        language: 'http',
        code: `POST /v1/orders HTTP/1.1
Host: api.edxpro.in
Authorization: Bearer eyJhbGciOi...
Content-Type: application/json
Idempotency-Key: 9b2c1a4e-8f12-4a2b-9d3e

{"sku": "kb-pro", "qty": 1}

# Expected response:
# HTTP/1.1 201 Created
# Location: /v1/orders/ord_9081
# {"id": "ord_9081", "status": "pending", "totalCents": 4900}`
      },
      quiz: [
        {
          id: 'q-api-1-1',
          question: 'Which HTTP status code properly indicates "authenticated user, but NOT allowed to access this resource"?',
          options: ['`200 OK`', '`401 Unauthorized`', '`403 Forbidden`', '`404 Not Found`'],
          correctIndex: 2,
          explanation: '`401` means missing/invalid identity; `403` means valid identity without permission.'
        },
        {
          id: 'q-api-1-2',
          question: 'Which HTTP methods are defined as idempotent by default?',
          options: ['`POST` only', '`GET`, `PUT`, and `DELETE`', 'None', '`CONNECT` only'],
          correctIndex: 1,
          explanation: 'Repeating `GET`, `PUT`, or `DELETE` produces the same server state (unlike unguarded `POST`).'
        }
      ],
      badgeReward: 'HTTP Inspector',
      playgroundType: 'http'
    },
    {
      id: 'postman-vs-bruno-insomnia',
      title: 'API Clients in Practice: Postman vs. Git-Friendly Bruno / Insomnia',
      subtitle: 'Choosing local plain-text Git collections vs cloud-synced team workspaces',
      chapterId: 'ch-api-http',
      level: 'Beginner',
      estimatedMinutes: 10,
      summary:
        '**Postman** shines with rich enterprise collaboration and Newman. **Bruno** stores collections as clean plain-text `.bru` files directly inside your **Git repo** — giving PR diffs, offline privacy, and zero cloud lock-in.',
      realWorldScenarioTitle: 'A 4,000-Line Unreviewable Postman JSON Export',
      realWorldScenarioDescription:
        'Every time someone edited 1 header in Postman, re-exporting produced noisy 400-line JSON diffs. Moving collections into Git-tracked Bruno `.bru` files made API changes reviewable right alongside backend code.',
      mentalModelAnalogy:
        'Postman Cloud is Google Docs (great live sharing); Bruno is Markdown in Git (versioned cleanly right next to your source code).',
      underTheHoodNotes: [
        'Never sync live production secrets or admin tokens into shared public workspaces.',
        'Store API specs right next to the service code (`/api-tests`) so backend PRs update tests in the same commit.',
        'Insomnia works well for GraphQL/gRPC exploration alongside REST.'
      ],
      keyTakeaways: [
        'Use **Bruno** when you want Git-native `.bru` diffs, offline use, and zero cloud lock-in.',
        'Use **Postman** if your org already relies on its shared team governance/mocking.',
        'Always commit collections with blank secret placeholders (`.env.example`).'
      ],
      codeSample: {
        title: 'Git-Friendly Bruno Request File (.bru)',
        description: 'Plain-text readable diff right inside your repository.',
        language: 'text',
        code: `meta {
  name: Create Order
  type: http
  seq: 1
}

post {
  url: {{baseUrl}}/v1/orders
  body: json
  auth: bearer
}

body:json {
  { "sku": "kb-pro", "qty": 1 }
}

tests {
  test("returns 201", function() {
    expect(res.getStatus()).to.equal(201);
  });
}`
      },
      quiz: [
        {
          id: 'q-api-1-3',
          question: 'What is the biggest workflow advantage of Bruno over traditional cloud-synced API clients?',
          options: [
            'It skips HTTP entirely',
            'Collections live as clean plain-text files inside Git for offline work and readable PR diffs',
            'It disables assertions',
            'It only works in Safari'
          ],
          correctIndex: 1,
          explanation: 'Plain-text `.bru` files version alongside backend code without noisy monolithic JSON exports.'
        },
        {
          id: 'q-api-1-4',
          question: 'Where should actual API keys and passwords live in a Git-tracked collection?',
          options: ['Hardcoded inside request headers', 'In untracked local `.env` files / CI secret variables', 'In README.md', 'In branch names'],
          correctIndex: 1,
          explanation: 'Commit only variable placeholders; inject secret values locally or in CI.'
        }
      ],
      badgeReward: 'Client Selector',
      playgroundType: 'http'
    },
    {
      id: 'automated-api-assertions',
      title: 'Writing Automated Assertions: Status, Schema, Response Time & Body Checks',
      subtitle: 'Going beyond "status is 200" to catch wrong types, silent errors, and latency spikes',
      chapterId: 'ch-api-http',
      level: 'Beginner',
      estimatedMinutes: 12,
      summary:
        'A reliable API test asserts **4 layers**: (1) exact HTTP **status**, (2) **`Content-Type` header**, (3) **business body values + types**, and (4) reasonable **latency ceiling** (generous enough to avoid CI flake).',
      realWorldScenarioTitle: 'Empty Array `[]` Passed Status Check for 2 Weeks',
      realWorldScenarioDescription:
        'A broken SQL filter made `GET /products` return `200 OK` with `[]`. Adding `expect(body.items.length).to.be.above(0)` caught the silent outage immediately.',
      mentalModelAnalogy:
        'Don’t just confirm a delivery box arrived (`200 OK`) — check the label (`Content-Type`), open the box (`body`), and verify the right item isn’t broken (`types`).',
      underTheHoodNotes: [
        'Use generous latency ceilings in functional tests (e.g. `< 1500ms`) and reserve strict `p95 < 300ms` SLAs for dedicated k6 runs.',
        'Avoid asserting volatile auto-generated timestamps verbatim — match ISO-8601 format instead.',
        'Verify error responses follow a consistent error envelope (e.g. RFC 9457 Problem Details).'
      ],
      keyTakeaways: [
        'Assert status + `Content-Type` + concrete body fields/types + non-empty invariants.',
        'Check negative error shapes just as carefully as happy paths.',
        'Avoid brittle hard-coded millisecond assertions on shared CI runners.'
      ],
      codeSample: {
        title: 'Four-Layer Postman / Bruno Assertion Script',
        description: 'Validate status, headers, latency, and concrete JSON invariants.',
        language: 'javascript',
        code: `pm.test("Status is 201 Created", () => pm.response.to.have.status(201));
pm.test("JSON Content-Type", () =>
  pm.expect(pm.response.headers.get("Content-Type")).to.include("application/json")
);
pm.test("Functional latency OK", () => pm.expect(pm.response.responseTime).to.be.below(1500));
pm.test("Order payload valid", () => {
  const body = pm.response.json();
  pm.expect(body.id).to.match(/^ord_/);
  pm.expect(body.totalCents).to.be.a("number").and.above(0);
});`
      },
      quiz: [
        {
          id: 'q-api-1-5',
          question: 'Why is asserting ONLY `status == 200` insufficient for API testing?',
          options: [
            'Status 200 is invalid in HTTP/1.1',
            'APIs can still return empty arrays, wrong types, or embedded error payloads with HTTP 200',
            'It slows down DNS',
            'Postman ignores status codes'
          ],
          correctIndex: 1,
          explanation: 'Deep assertions verify actual content, types, headers, and business invariants.'
        },
        {
          id: 'q-api-1-6',
          question: 'Why use a generous response-time assert (e.g. `< 1500ms`) in functional API tests?',
          options: [
            'Because k6 does not exist',
            'Shared CI runners jitter; strict p95/p99 latency SLOs belong in dedicated load tests',
            'Because JSON takes 1 second to parse',
            'To skip assertions'
          ],
          correctIndex: 1,
          explanation: 'Strict latency checks in functional suites create noisy false-positive flakes.'
        }
      ],
      badgeReward: 'Assertion Pro',
      playgroundType: 'http'
    },
    {
      id: 'environments-chaining-variables',
      title: 'Environments, Dynamic Variables & Request Chaining (Extract -> Reuse)',
      subtitle: 'Passing fresh auth tokens and created resource IDs cleanly across a flow',
      chapterId: 'ch-api-http',
      level: 'Beginner',
      estimatedMinutes: 11,
      summary:
        'Never hardcode staging URLs or `orderId = "123"`. Define **environment profiles** (`local`, `dev`, `staging`), extract dynamic values (`authToken`, `orderId`) in post-response scripts, and chain them into downstream requests.',
      realWorldScenarioTitle: 'Hardcoded Token Expired Every Hour',
      realWorldScenarioDescription:
        'Engineers manually pasted fresh Bearer JWTs into 14 requests every morning until adding a chained `POST /auth` login step populated `{{authToken}}` automatically.',
      mentalModelAnalogy:
        'Variables are relay batons passed cleanly from runner 1 (`POST /orders`) to runner 2 (`GET /orders/{{orderId}}`) to runner 3 (`DELETE /orders/{{orderId}}`).',
      underTheHoodNotes: [
        'Use scope discipline: **collection/runtime** vars for chained IDs, **environment** vars for URLs/config.',
        'Always pair `POST` creation with a final `DELETE` cleanup request using the extracted `{{orderId}}`.',
        'Reset stale runtime variables at the start of a collection run so leftover IDs don’t mask failures.'
      ],
      keyTakeaways: [
        'Swap `local` / `dev` / `staging` using `{{baseUrl}}` with zero request edits.',
        'Chain `Login -> Create -> Read -> Update -> Delete` dynamically via extracted IDs.',
        'Never commit populated secret environment values to Git.'
      ],
      codeSample: {
        title: 'Extracting & Reusing Chained Variables',
        description: 'Capture freshly created orderId and clear it after cleanup.',
        language: 'javascript',
        code: `// Post-response script on POST /v1/orders
const data = pm.response.json();
pm.expect(data.id).to.be.a("string");
pm.collectionVariables.set("orderId", data.id);

// Next request URL:
// GET {{baseUrl}}/v1/orders/{{orderId}}

// Final cleanup request (DELETE /v1/orders/{{orderId}}):
pm.collectionVariables.unset("orderId");`
      },
      quiz: [
        {
          id: 'q-api-1-7',
          question: 'Why chain a freshly extracted `{{orderId}}` instead of hardcoding `ord_123`?',
          options: [
            'To make URLs longer',
            'Hardcoded IDs fail in fresh/parallel environments and collide across concurrent runs',
            'JSON rejects numeric IDs',
            'To disable DELETE requests'
          ],
          correctIndex: 1,
          explanation: 'Self-contained Create → Use → Delete chains run reliably against any clean environment.'
        },
        {
          id: 'q-api-1-8',
          question: 'Why unset runtime variables like `orderId` after cleanup?',
          options: [
            'To prevent stale values from hiding broken extraction steps in later runs',
            'To speed up TLS handshakes',
            'To delete the database',
            'To bypass CORS'
          ],
          correctIndex: 0,
          explanation: 'Clearing temporary variables guarantees each run proves extraction actually worked.'
        }
      ],
      badgeReward: 'Chain Builder',
      playgroundType: 'http'
    },
    {
      id: 'collections-prerequest-newman-bruno-cli',
      title: 'Collection Organization, Pre-Request Scripts & Newman / Bruno CLI Runs',
      subtitle: 'Running collections headless in CI with JUnit XML reports and zero manual clicks',
      chapterId: 'ch-api-http',
      level: 'Beginner',
      estimatedMinutes: 12,
      summary:
        'A GUI button click doesn’t protect deployments. Organize collections by domain (`01-Auth`, `02-Orders`, `03-Cleanup`), compute dynamic signatures/timestamps in **pre-request scripts**, and execute headless via **Newman** or **Bruno CLI** in CI.',
      realWorldScenarioTitle: 'A Broken Endpoint Merged Because Nobody Clicked "Run"',
      realWorldScenarioDescription:
        'The team kept a great Postman collection locally, but never ran it in CI. Wiring `bru run --reporter-junit report.xml` into GitHub Actions caught regressions on every Pull Request.',
      mentalModelAnalogy:
        'GUI collections are like practice laps; Newman / Bruno CLI turns them into an automated starting gate guarding every merge.',
      underTheHoodNotes: [
        'Use pre-request scripts for nonces, unique emails (`qa+${Date.now()}@edxpro.in`), or HMAC signatures.',
        'Export JUnit XML (`--reporter-junit`) so GitHub/Jenkins displays failing API checks natively.',
        'Exit non-zero automatically on any failed assertion to block bad deploys.'
      ],
      keyTakeaways: [
        'Run your API collections headless on every PR via Newman or Bruno CLI.',
        'Keep unique test identifiers generated inside pre-request scripts.',
        'Emit JUnit XML or HTML reports for fast CI diagnostics.'
      ],
      codeSample: {
        title: 'Running Bruno & Postman Collections Headless in CI',
        description: 'Execute suites from the terminal with JUnit reporting.',
        language: 'bash',
        code: `# Bruno CLI (runs directly from Git repo)
bru run --env staging --reporter-junit reports/api.xml

# Newman (Postman CLI)
newman run collections/orders.json \\
  -e envs/staging.json \\
  --env-var "apiToken=$API_TOKEN" \\
  --reporters cli,junit \\
  --reporter-junit-export reports/newman.xml`
      },
      quiz: [
        {
          id: 'q-api-1-9',
          question: 'Which CLI tool executes Postman collections headlessly in CI/CD pipelines?',
          options: ['`webpack`', '`newman`', '`docker-compose`', '`eslint`'],
          correctIndex: 1,
          explanation: 'Newman is Postman’s official headless CLI runner with JUnit/HTML reporter support.'
        },
        {
          id: 'q-api-1-10',
          question: 'What is a classic use case for a pre-request script?',
          options: [
            'Rendering screenshots',
            'Generating dynamic timestamps, unique test emails, or HMAC request signatures before send',
            'Deleting Git branches',
            'Compressing Docker layers'
          ],
          correctIndex: 1,
          explanation: 'Pre-request scripts prepare fresh per-request dynamic inputs automatically.'
        }
      ],
      badgeReward: 'CLI Automator',
      playgroundType: 'http'
    }
  ]
};
