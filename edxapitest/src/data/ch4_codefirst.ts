import { Chapter } from '../types';

export const ch4Codefirst: Chapter = {
  id: 'ch-api-codefirst',
  number: 4,
  title: 'Code-First API Automation, Mocking & Contract Testing',
  subtitle: 'Playwright request, REST Assured, GraphQL, gRPC/WebSockets, WireMock & Pact',
  description:
    'Scale beyond GUI collections into versioned code-first suites: pick the right framework for your stack, test GraphQL, gRPC & WebSockets, virtualize flaky third-party APIs, and stop microservice drift with Pact consumer-driven contracts.',
  level: 'Advanced',
  iconName: 'Code2',
  color: '#6366f1',
  gradient: 'from-indigo-500 to-violet-600',
  topics: [
    {
      id: 'code-first-api-frameworks',
      title: 'Code-First Frameworks: Playwright request, Supertest, Pytest+httpx & REST Assured',
      subtitle: 'Matching your API test stack to your app language for maximum developer adoption',
      chapterId: 'ch-api-codefirst',
      level: 'Advanced',
      estimatedMinutes: 13,
      summary:
        'When teams already write TypeScript, Python, or Java, **code-first API suites** unlock types, fixtures, IDE refactors, and seamless CI. Pick **Playwright `request` / Supertest** (TS), **Pytest + `httpx`** (Python), or **REST Assured** (Java).',
      realWorldScenarioTitle: 'Developers Ignored Separate GUI API Repo',
      realWorldScenarioDescription:
        'Backend engineers kept forgetting to update a separate Postman repo. Moving API tests into `tests/api/` using `pytest + httpx` meant tests shipped in the exact same PR as endpoints.',
      mentalModelAnalogy:
        'Put your tools on the same workbench as the project — tests written in your app’s language get fixed and loved by the whole team.',
      underTheHoodNotes: [
        'Use **Supertest** or FastAPI **`TestClient`** for ultra-fast in-process route checks; use Playwright `request` / REST Assured for live deployed HTTP.',
        'Reuse your app’s Zod/Pydantic/DTO types directly so breaking changes fail at compile time!',
        'Keep reusable API client wrappers (`OrdersClient`) separate from test assertions.'
      ],
      keyTakeaways: [
        'Prefer your team’s primary language for code-first API automation.',
        'Wrap raw HTTP calls in thin domain clients (`OrdersClient`) for clean readable tests.',
        'Share DTO/schema types between app and tests whenever possible.'
      ],
      codeSample: {
        title: 'Clean Code-First API Test (Playwright APIRequestContext)',
        description: 'Fast HTTP test sharing fixtures & assertions with your E2E suite.',
        language: 'typescript',
        code: `import { test, expect } from '@playwright/test';

test('creates and fetches an order', async ({ request }) => {
  const created = await request.post('/v1/orders', {
    data: { sku: 'kb-pro', qty: 2 }
  });
  expect(created.status()).toBe(201);
  const { id } = await created.json();

  const fetched = await request.get(\`/v1/orders/\${id}\`);
  expect(fetched.status()).toBe(200);
  expect(await fetched.json()).toMatchObject({ id, status: 'pending' });
});`
      },
      quiz: [
        {
          id: 'q-api-4-1',
          question: 'Why do code-first API suites often achieve better adoption than separate GUI-only collections?',
          options: [
            'They skip HTTP status codes',
            'They share the app’s language, types, PR reviews, and CI tooling right inside the same repository',
            'They remove assertions',
            'They never need auth'
          ],
          correctIndex: 1,
          explanation: 'Colocating typed tests with app code lowers friction for both Dev and QA.'
        },
        {
          id: 'q-api-4-2',
          question: 'Which library is a standard fluent API testing tool in the Java ecosystem?',
          options: ['REST Assured', 'jQuery', 'Tailwind', 'Axios'],
          correctIndex: 0,
          explanation: 'REST Assured provides expressive `given().when().then()` HTTP assertions for JVM projects.'
        }
      ],
      badgeReward: 'Code-First Pro',
      playgroundType: 'contract'
    },
    {
      id: 'graphql-testing-errors-nplus1',
      title: 'GraphQL Testing: Queries, Mutations, Error Arrays & N+1 Performance Checks',
      subtitle: 'Catching partial `errors[]` inside HTTP 200 replies and query-depth abuse',
      chapterId: 'ch-api-codefirst',
      level: 'Advanced',
      estimatedMinutes: 13,
      summary:
        'GraphQL always returns **`HTTP 200 OK`**, even when a resolver crashes! Always assert **`expect(body.errors).toBeUndefined()`**, verify nullable partial responses, test **query depth/complexity limits**, and catch **N+1 SQL blowups** on nested fields.',
      realWorldScenarioTitle: 'All GraphQL Tests Stayed Green While Resolvers Threw Exceptions',
      realWorldScenarioDescription:
        'Because GraphQL returned `200 OK` with `"data": {"user": null}, "errors": [...]`, tests checking only status code missed a broken resolver for days!',
      mentalModelAnalogy:
        'GraphQL is a multi-item takeout bag: the bag always arrives (`200 OK`), so you must check the **incident slip (`errors[]`)** inside every single time.',
      underTheHoodNotes: [
        'Test deeply nested queries (`user -> orders -> items -> user -> ...`) to confirm depth/cost limits block DoS queries.',
        'Measure query count when fetching 20 list items with a nested relation — flat SQL count means DataLoader batching works (no N+1!).',
        'Verify **introspection** is disabled in production environments if your policy requires it.'
      ],
      keyTakeaways: [
        'Always assert `errors` is absent/empty on valid GraphQL queries.',
        'Assert exact `errors[0].extensions.code` on negative/auth GraphQL tests.',
        'Check SQL query count and depth limits on nested list resolvers.'
      ],
      codeSample: {
        title: 'GraphQL Query Assertion Checking errors[] Explicitly',
        description: 'Never trust HTTP 200 alone for GraphQL APIs.',
        language: 'typescript',
        code: `const res = await request.post('/graphql', {
  data: {
    query: \`query GetOrder($id: ID!) { order(id: $id) { id totalCents } }\`,
    variables: { id: 'ord_9081' }
  }
});
expect(res.status()).toBe(200);
const body = await res.json();
expect(body.errors).toBeUndefined(); // Critical GraphQL check!
expect(body.data.order.totalCents).toBeGreaterThan(0);`
      },
      quiz: [
        {
          id: 'q-api-4-3',
          question: 'Why must every valid GraphQL test explicitly assert `body.errors` is undefined/empty?',
          options: [
            'GraphQL returns 404 on valid calls',
            'GraphQL servers routinely return HTTP `200 OK` even when resolvers fail and populate `body.errors`',
            'JSON hides keys automatically',
            'To skip auth'
          ],
          correctIndex: 1,
          explanation: 'Checking HTTP 200 alone completely misses resolver errors in GraphQL.'
        },
        {
          id: 'q-api-4-4',
          question: 'How do you verify a nested GraphQL list resolver does NOT suffer from an N+1 query bug?',
          options: [
            'Check font size',
            'Request 20 parent items with nested children and assert SQL query count stays small/constant (batched)',
            'Send 1 item only',
            'Disable variables'
          ],
          correctIndex: 1,
          explanation: 'DataLoader batching keeps SQL queries roughly constant regardless of list size.'
        }
      ],
      badgeReward: 'GraphQL Verifier',
      playgroundType: 'contract'
    },
    {
      id: 'grpc-websocket-testing',
      title: 'gRPC & WebSocket Testing: Protobuf Contracts, Streams & Event Ordering',
      subtitle: 'Validating binary Protobuf schemas, bidirectional streams & reconnect behavior',
      chapterId: 'ch-api-codefirst',
      level: 'Advanced',
      estimatedMinutes: 13,
      summary:
        'Modern low-latency services use **gRPC (HTTP/2 + Protobuf)** and **WebSockets**. Test gRPC with **`grpcurl` / typed stubs** verifying gRPC status codes (`OK`, `NOT_FOUND`, `UNAUTHENTICATED`), and test WebSockets for **auth handshake, message order, heartbeats, and clean reconnect**.',
      realWorldScenarioTitle: 'Out-of-Order Live Price Ticks Corrupted Client Charts',
      realWorldScenarioDescription:
        'Under burst traffic, a WebSocket broadcaster emitted older sequence numbers after newer ones. Adding a monotonic sequence assertion caught the race immediately.',
      mentalModelAnalogy:
        'REST is sending postcards; **gRPC/WebSockets** is a live two-way radio — you must test connection drops, message ordering, and clear hang-ups.',
      underTheHoodNotes: [
        'Use `buf breaking` in CI to catch backward-incompatible `.proto` field-number changes instantly!',
        'Never reuse or change a Protobuf field tag number once shipped.',
        'Always close WebSocket connections cleanly in test teardown so workers don’t hang.'
      ],
      keyTakeaways: [
        'Use `buf breaking` + `grpcurl` for fast Protobuf contract checks.',
        'Assert gRPC status codes (`PERMISSION_DENIED`, `INVALID_ARGUMENT`), not HTTP 200.',
        'For WebSockets, test auth rejection, event ordering, timeout bounds, and clean disconnect.'
      ],
      codeSample: {
        title: 'Testing gRPC Endpoint via grpcurl in CI',
        description: 'Call a typed Protobuf RPC without boilerplate client code.',
        language: 'bash',
        code: `# Verify unary RPC returns expected JSON payload
grpcurl -plaintext \\
  -d '{"order_id":"ord_9081"}' \\
  localhost:50051 orders.OrderService/GetOrder

# Catch breaking .proto changes in PRs
buf breaking --against '.git#branch=main'`
      },
      quiz: [
        {
          id: 'q-api-4-5',
          question: 'Which CLI tool detects backward-incompatible `.proto` changes against your `main` branch?',
          options: ['`buf breaking`', '`eslint`', '`newman`', '`curl`'],
          correctIndex: 0,
          explanation: '`buf breaking` catches deleted fields, changed types, and reused Protobuf tag numbers automatically.'
        },
        {
          id: 'q-api-4-6',
          question: 'What is a key extra assertion for real-time WebSocket stream tests?',
          options: ['CSS grid alignment', 'Message ordering/sequence, heartbeat survival, auth handshake, and clean disconnect', 'HTML doctype', 'LocalStorage size'],
          correctIndex: 1,
          explanation: 'Stateful streams can drop, reorder, or hang if ordering and teardown aren’t tested.'
        }
      ],
      badgeReward: 'Stream Specialist',
      playgroundType: 'contract'
    },
    {
      id: 'service-virtualization-mocking',
      title: 'Service Virtualization & Mocking Third-Party APIs (WireMock, MSW, Prism)',
      subtitle: 'Stopping Stripe/Twilio sandbox flakes by stubbing external dependencies deterministically',
      chapterId: 'ch-api-codefirst',
      level: 'Advanced',
      estimatedMinutes: 12,
      summary:
        'If your CI fails whenever a third-party sandbox (Stripe, Twilio, Maps) hiccups, your tests aren’t deterministic. **Mock external APIs** using **WireMock** (HTTP stub server), **MSW** (JS/Node intercept), or **Prism** (instant OpenAPI mock).',
      realWorldScenarioTitle: 'Twilio Sandbox Rate Limit Turned Every Friday Deploy Red',
      realWorldScenarioDescription:
        'Running 40 parallel CI jobs hit Twilio’s sandbox limit constantly. Pointing `SMS_BASE_URL` at a local WireMock stub made SMS tests 100% deterministic and 10x faster.',
      mentalModelAnalogy:
        'Flight simulators let pilots practice engine failures (`503`, `timeout`) safely without risking a real plane (`Stripe sandbox`).',
      underTheHoodNotes: [
        'Use mocks to test hard-to-reproduce errors: **timeouts**, **503 Service Unavailable**, **malformed JSON**, and **429 Retry-After**!',
        'Verify your mocks match the vendor’s real contract — stale mocks give false confidence.',
        'Keep 1 tiny scheduled smoke test against the real vendor sandbox if allowed.'
      ],
      keyTakeaways: [
        'Stub external third-party vendors so CI stays fast, free, and flake-free.',
        'Test fault scenarios (timeouts, 500, 429) deterministically via WireMock/MSW.',
        'Pair local mocks with contract checks or periodic sandbox smoke runs.'
      ],
      codeSample: {
        title: 'WireMock Stub Simulating 503 Fault & Retry Recovery',
        description: 'Verify your backend handles downstream vendor outages gracefully.',
        language: 'json',
        code: `{
  "request": { "method": "POST", "url": "/v1/charges" },
  "response": {
    "status": 503,
    "headers": { "Content-Type": "application/json" },
    "jsonBody": { "error": "upstream_unavailable" },
    "fixedDelayMilliseconds": 200
  }
}`
      },
      quiz: [
        {
          id: 'q-api-4-7',
          question: 'What is a major advantage of mocking third-party APIs with WireMock or MSW in CI?',
          options: [
            'You never need to test your own code',
            'Deterministic CI runs and easy simulation of rare errors like timeouts, 429s, and 503 outages',
            'Zero memory usage',
            'Automatic database indexing'
          ],
          correctIndex: 1,
          explanation: 'Mocks decouple CI reliability from flaky vendor sandboxes and let you test failure paths on demand.'
        },
        {
          id: 'q-api-4-8',
          question: 'What is the main risk of over-relying on mocks without verifying contracts?',
          options: [
            'Mocks run too slowly',
            'Mocks can drift from the real vendor/provider API, hiding breaking changes until production',
            'Mocks delete Git history',
            'Mocks disable TLS'
          ],
          correctIndex: 1,
          explanation: 'Keep mocks grounded in OpenAPI specs, Pact contracts, or scheduled sandbox checks.'
        }
      ],
      badgeReward: 'Mock Virtualizer',
      playgroundType: 'contract'
    },
    {
      id: 'consumer-driven-contracts-pact',
      title: 'Consumer-Driven Contract Testing with Pact',
      subtitle: 'Preventing microservice breakages without slow, brittle all-services-up staging envs',
      chapterId: 'ch-api-codefirst',
      level: 'Advanced',
      estimatedMinutes: 14,
      summary:
        'End-to-end staging environments with 15 microservices are slow and constantly broken. **Pact (Consumer-Driven Contract Testing)** lets each consumer publish the *exact fields it uses*, and the provider verifies **all consumer contracts** in CI before deploying!',
      realWorldScenarioTitle: 'Backend Renamed `userName` -> `username` and Broke Mobile App',
      realWorldScenarioDescription:
        'All backend unit tests stayed green when `userName` was renamed. Adding a Pact contract check blocked the breaking PR before it ever left the backend repo.',
      mentalModelAnalogy:
        'A signed checklist exchanged between buyer (`consumer`) and supplier (`provider`): the supplier can remodel their warehouse freely as long as every promised box still arrives.',
      underTheHoodNotes: [
        'Workflow: Consumer tests generate a **Pact JSON file** → push to **Pact Broker** → Provider CI verifies every consumer’s Pact → `can-i-deploy` gates prod release!',
        'Use flexible **matchers** (`like("ord_1")`, `integer(4900)`), NOT brittle exact IDs/timestamps.',
        'Keep contracts focused on *fields the consumer actually reads*, not every field on the server.'
      ],
      keyTakeaways: [
        'Pact replaces fragile full-mesh E2E checks with fast independent service verification.',
        'Use type matchers (`like`, `eachLike`), never hardcoded volatile values.',
        'Gate deploys cleanly with `pact-broker can-i-deploy`.'
      ],
      codeSample: {
        title: 'Pact Consumer Test With Flexible Matchers',
        description: 'Assert required contract shape without brittle hardcoded IDs.',
        language: 'typescript',
        code: `import { MatchersV3 } from '@pact-foundation/pact';
const { like, integer } = MatchersV3;

await provider
  .given('order 9081 exists')
  .uponReceiving('a request for order 9081')
  .withRequest({ method: 'GET', path: '/v1/orders/ord_9081' })
  .willRespondWith({
    status: 200,
    body: { id: like('ord_9081'), status: like('pending'), totalCents: integer(4900) }
  });`
      },
      quiz: [
        {
          id: 'q-api-4-9',
          question: 'In Pact consumer-driven contract testing, who defines the contract?',
          options: [
            'The database administrator',
            'Each consumer service (web, mobile, downstream API) declaring only the requests & response fields it actually depends on',
            'Only the CDN provider',
            'DNS records'
          ],
          correctIndex: 1,
          explanation: 'Consumer-driven contracts let providers evolve unused fields safely while blocking real breaking changes.'
        },
        {
          id: 'q-api-4-10',
          question: 'Why should Pact contracts use matchers like `like(...)` and `integer(...)` instead of exact dates/UUIDs?',
          options: [
            'Exact values are illegal in JSON',
            'Matchers verify shape and types reliably across live provider runs without failing on dynamic values',
            'To skip verification',
            'To compress HTTP'
          ],
          correctIndex: 1,
          explanation: 'Flexible matchers prevent false failures on generated IDs and timestamps.'
        }
      ],
      badgeReward: 'Contract Architect',
      playgroundType: 'contract'
    }
  ]
};
