import { Chapter } from '../types';

export const ch5LoadCi: Chapter = {
  id: 'ch-api-load-ci',
  number: 5,
  title: 'Performance Testing, CI/CD Gates & Production Monitoring',
  subtitle: 'k6 load/spike/soak tests, Testcontainers CI gates, synthetic monitoring & OTel traces',
  description:
    'Validate real scalability and stay ahead of outages: script k6 load tests with p95/p99 SLO thresholds, spot memory leaks with soak tests, run isolated Testcontainers API suites in GitHub Actions, and correlate synthetic checks with OpenTelemetry.',
  level: 'Master',
  iconName: 'Gauge',
  color: '#f59e0b',
  gradient: 'from-amber-500 to-orange-600',
  topics: [
    {
      id: 'k6-load-stress-thresholds',
      title: 'Load & Stress Testing APIs with k6: VUs, Thresholds & p95/p99 Latency',
      subtitle: 'Catching latency cliffs before launch day with code-defined SLO thresholds',
      chapterId: 'ch-api-load-ci',
      level: 'Master',
      estimatedMinutes: 13,
      summary:
        '**k6** runs high-concurrency load tests written in clean JavaScript with minimal CPU overhead. Never judge performance by *average* latency — always enforce **`p95` and `p99` thresholds** plus error-rate ceilings (`http_req_failed < 1%`).',
      realWorldScenarioTitle: 'Average Latency Looked Great (80ms) While p99 Hit 4.2s',
      realWorldScenarioDescription:
        'A missing DB index hurt 1 in 20 users severely while averages stayed green. Adding `http_req_duration: ["p(95)<300", "p(99)<600"]` in k6 caught the regression immediately.',
      mentalModelAnalogy:
        'If 9 diners wait 5 minutes and 1 waits 2 hours, the "average" looks fine — **p95/p99** tells you how badly your slowest real users suffer.',
      underTheHoodNotes: [
        'Use **`stages`** to ramp smoothly up, hold steady at expected peak, and ramp down.',
        'Include realistic `sleep(1)` think-time between requests so VUs simulate real user cadence.',
        'Always verify **functional checks** (`check(res, { "200": r => r.status === 200 })`) — fast `500` errors are not a win!'
      ],
      keyTakeaways: [
        'Gate on `p95`, `p99`, and `http_req_failed` rate — never average latency alone.',
        'Ramp VUs gracefully with `stages` and include realistic `sleep()` pacing.',
        'Never load-test third-party APIs or prod without explicit approval & rate limits.'
      ],
      codeSample: {
        title: 'Production k6 Load Test With SLO Thresholds',
        description: 'Ramp to 50 VUs and fail CI automatically if p95 or errors breach SLO.',
        language: 'javascript',
        code: `import http from 'k6/http';
import { check, sleep } from 'k6';

export const options = {
  stages: [
    { duration: '30s', target: 50 },
    { duration: '1m', target: 50 },
    { duration: '15s', target: 0 },
  ],
  thresholds: {
    http_req_duration: ['p(95)<300', 'p(99)<600'],
    http_req_failed: ['rate<0.01'],
  },
};

export default function () {
  const res = http.get('https://staging-api.edxpro.in/v1/products');
  check(res, { 'status is 200': (r) => r.status === 200 });
  sleep(1);
}`
      },
      quiz: [
        {
          id: 'q-api-5-1',
          question: 'Why should k6 thresholds track `p95`/`p99` latency instead of just average latency?',
          options: [
            'Averages cannot be calculated for HTTP',
            'Averages hide severe tail-latency spikes experienced by your slowest 1–5% of real users',
            'p95 removes errors',
            'k6 disables averages'
          ],
          correctIndex: 1,
          explanation: 'Tail percentiles reveal slow queries, GC pauses, and lock contention invisible in averages.'
        },
        {
          id: 'q-api-5-2',
          question: 'What happens in CI when a k6 `thresholds` expression fails?',
          options: [
            'k6 prints a smiley face and exits 0',
            'k6 exits with a non-zero exit code, failing the CI gate automatically',
            'It deletes the staging DB',
            'It retries forever'
          ],
          correctIndex: 1,
          explanation: 'Threshold failures turn k6 into an automated performance regression gate.'
        }
      ],
      badgeReward: 'Load Engineer',
      playgroundType: 'load'
    },
    {
      id: 'spike-soak-breakpoint-testing',
      title: 'Spike, Soak & Breakpoint Testing (Finding Memory Leaks & Pool Exhaustion)',
      subtitle: 'Matching the right stress shape to each real-world production failure mode',
      chapterId: 'ch-api-load-ci',
      level: 'Master',
      estimatedMinutes: 12,
      summary:
        'Steady load tests miss hidden production killers. **Spike tests** simulate sudden flash-sale bursts, **Soak tests** run moderate load for hours to catch **memory leaks & DB connection leaks**, and **Breakpoint tests** ramp upward until the system bends.',
      realWorldScenarioTitle: 'A Slow Connection-Pool Leak Only Crashed After 6 Hours',
      realWorldScenarioDescription:
        'Every 2-minute load test passed green. Running a 4-hour **soak test** exposed an unclosed DB connection in an error branch that exhausted the pool slowly over time.',
      mentalModelAnalogy:
        'Load is a 5K jog, **Spike** is a sprint start, **Soak** is a marathon checking endurance, and **Breakpoint** finds the exact speed where the engine overheats.',
      underTheHoodNotes: [
        'Watch **RAM RSS**, **open DB connections**, **GC pause time**, and **CPU throttling** during soak tests — not just HTTP latency.',
        'Always verify **recovery** after a spike test: latency should return to baseline once traffic drops!',
        'Run heavy soak/breakpoint tests on dedicated isolated environments mirroring prod sizing.'
      ],
      keyTakeaways: [
        'Match test shape to risk: Load (normal peak), Spike (flash burst), Soak (leaks), Breakpoint (ceiling).',
        'Verify your API *recovers cleanly* after a spike subsides.',
        'Pair k6 metrics with infra telemetry (RAM, DB pool, CPU).'
      ],
      codeSample: {
        title: 'k6 Spike Test Profile (Flash Sale Burst)',
        description: 'Jump rapidly from baseline to 10x traffic and confirm clean recovery.',
        language: 'javascript',
        code: `export const options = {
  stages: [
    { duration: '30s', target: 10 },   // Baseline
    { duration: '10s', target: 150 },  // Sudden flash-sale spike!
    { duration: '1m', target: 150 },   // Hold burst
    { duration: '15s', target: 10 },   // Drop back
    { duration: '1m', target: 10 },    // Verify full recovery!
  ],
};`
      },
      quiz: [
        {
          id: 'q-api-5-3',
          question: 'Which performance test type is specifically designed to uncover slow memory leaks and DB connection-pool exhaustion?',
          options: ['10-second smoke check', 'Soak (endurance) test running moderate load over a long period', 'Single curl call', 'Unit test'],
          correctIndex: 1,
          explanation: 'Long-duration soak tests reveal gradual resource leaks invisible in short bursts.'
        },
        {
          id: 'q-api-5-4',
          question: 'What crucial check follows the drop back down to baseline in a spike test?',
          options: [
            'Deleting logs',
            'Confirming latency and error rates recover cleanly back to healthy baseline levels',
            'Ignoring 500s',
            'Changing TLS certs'
          ],
          correctIndex: 1,
          explanation: 'Healthy systems bounce back quickly after traffic bursts instead of staying degraded.'
        }
      ],
      badgeReward: 'Stress Strategist',
      playgroundType: 'load'
    },
    {
      id: 'cicd-testcontainers-junit-gates',
      title: 'CI/CD Pipeline Gates (GitHub Actions): Parallel Suites, Testcontainers & JUnit',
      subtitle: 'Spinning up real ephemeral Postgres/Redis containers per PR for rock-solid API gates',
      chapterId: 'ch-api-load-ci',
      level: 'Master',
      estimatedMinutes: 13,
      summary:
        'Shared staging databases cause flaky API tests. Use **Testcontainers** (or GitHub Actions `services:`) to boot a **clean ephemeral Postgres + Redis** per pipeline run, execute API tests in parallel, and publish JUnit XML summaries with `if: always()`.',
      realWorldScenarioTitle: 'Eliminating "Works on My Machine" SQL Migration Bugs',
      realWorldScenarioDescription:
        'SQLite in-memory tests passed while Postgres failed on a JSONB index in staging. Switching CI to a real ephemeral Postgres container caught migration bugs on every PR.',
      mentalModelAnalogy:
        'Test against the *real* engine in a disposable test track (`Postgres container`) rather than pretending a bicycle behaves like a truck (`SQLite mock`).',
      underTheHoodNotes: [
        'Use GitHub Actions `services:` for fast Postgres/Redis bootstrapping, or **Testcontainers** inside Java/TS/Python code for full local+CI parity.',
        'Always seed fresh schemas via real migrations (`Flyway`/`Prisma`/`Alembic`) so migrations are tested too!',
        'Upload JUnit XML and k6 summary JSON with `if: always()`.'
      ],
      keyTakeaways: [
        'Run API tests against real ephemeral databases matching production engines.',
        'Execute real DB migrations during test startup.',
        'Preserve JUnit XML reports on failed runs using `if: always()`.'
      ],
      codeSample: {
        title: 'GitHub Actions API Gate With Ephemeral Postgres Service',
        description: 'Zero shared staging state — clean DB on every PR.',
        language: 'yaml',
        code: `jobs:
  api-tests:
    runs-on: ubuntu-latest
    services:
      postgres:
        image: postgres:16-alpine
        env: { POSTGRES_PASSWORD: test, POSTGRES_DB: app_test }
        ports: ["5432:5432"]
        options: >-
          --health-cmd pg_isready --health-interval 5s --health-retries 5
    steps:
      - uses: actions/checkout@v4
      - run: pytest tests/api --junitxml=reports/api-junit.xml
      - uses: actions/upload-artifact@v4
        if: always()
        with: { name: api-report, path: reports/ }`
      },
      quiz: [
        {
          id: 'q-api-5-5',
          question: 'Why test APIs against an ephemeral Postgres container instead of mocking with SQLite?',
          options: [
            'SQLite cannot run on Linux',
            'Real Postgres catches dialect differences, JSONB operators, constraints, and migration bugs accurately',
            'Postgres ignores indexes',
            'It skips CI'
          ],
          correctIndex: 1,
          explanation: 'Production-engine parity eliminates nasty dialect mismatches between CI and prod.'
        },
        {
          id: 'q-api-5-6',
          question: 'What does `services.postgres.options: --health-cmd pg_isready` prevent?',
          options: [
            'Slow git clones',
            'Tests starting and failing before Postgres finishes booting and accepting connections',
            'High CPU bills',
            'Missing JUnit XML'
          ],
          correctIndex: 1,
          explanation: 'Health checks ensure the database is genuinely ready before migrations/tests run.'
        }
      ],
      badgeReward: 'CI Gatekeeper',
      playgroundType: 'load'
    },
    {
      id: 'synthetic-monitoring-otel-drift',
      title: 'Synthetic API Monitoring, OpenTelemetry Trace Correlation & Drift Alerts',
      subtitle: 'Reusing your smoke tests after deploy to catch live outages in under 60 seconds',
      chapterId: 'ch-api-load-ci',
      level: 'Master',
      estimatedMinutes: 13,
      summary:
        'Testing doesn’t stop at deploy! Run lightweight **synthetic canary checks** every 1–5 minutes against production, inject W3C **`traceparent`** headers so failing checks link straight to **OpenTelemetry traces**, and alert on **OpenAPI schema drift**.',
      realWorldScenarioTitle: 'Finding a Regional CDN 502 Before Customers Tweeted',
      realWorldScenarioDescription:
        'Synthetic checks running from 3 regions detected a misconfigured TLS edge rule 45 seconds after rollout — auto-linking the exact `trace_id` inside the Slack alert.',
      mentalModelAnalogy:
        'CI tests inspect the airplane in the hangar; **synthetic monitoring** is the continuous cockpit sensor panel alerting pilots in flight.',
      underTheHoodNotes: [
        'Use read-only (or safely scoped canary tenant) synthetic requests so monitoring never pollutes real customer analytics.',
        'Include `traceparent: 00-<32-hex-traceId>-<16-hex-spanId>-01` so failing synthetic checks jump straight into Jaeger/Grafana/Datadog.',
        'Diff live observed response shapes against your OpenAPI spec to catch undocumented backend drift.'
      ],
      keyTakeaways: [
        'Reuse critical smoke checks as scheduled multi-region synthetic monitors.',
        'Correlate failing API probes directly to backend logs using W3C `traceparent` headers.',
        'Run synthetics against a dedicated non-destructive canary account/endpoint.'
      ],
      codeSample: {
        title: 'Synthetic Probe Sending W3C traceparent Header',
        description: 'Correlate failing production health checks directly to backend spans.',
        language: 'javascript',
        code: `const traceId = crypto.randomBytes(16).toString('hex');
const spanId = crypto.randomBytes(8).toString('hex');
const traceparent = \`00-\${traceId}-\${spanId}-01\`;

const res = await fetch('https://api.edxpro.in/v1/health/deep', {
  headers: { traceparent, 'X-Synthetic-Check': 'true' }
});

if (!res.ok) {
  alertSlack(\`Synthetic FAILED (\${res.status}) — traceId=\${traceId}\`);
}`
      },
      quiz: [
        {
          id: 'q-api-5-7',
          question: 'Why attach a W3C `traceparent` header to synthetic API monitoring probes?',
          options: [
            'To bypass TLS',
            'So any failing probe links directly to the exact distributed OpenTelemetry trace in your observability backend',
            'To speed up DNS',
            'To cache responses forever'
          ],
          correctIndex: 1,
          explanation: 'Trace correlation turns alert debugging from guesswork into an instant waterfall view.'
        },
        {
          id: 'q-api-5-8',
          question: 'Why should production synthetic checks use read-only calls or a dedicated canary tenant?',
          options: [
            'To run slower',
            'To avoid polluting real customer data, billing, or analytics metrics with monitoring traffic',
            'Because POST is blocked in HTTP/2',
            'To skip alerts'
          ],
          correctIndex: 1,
          explanation: 'Isolated canary traffic monitors live health safely with zero customer impact.'
        }
      ],
      badgeReward: 'API QA Master',
      playgroundType: 'load'
    }
  ]
};
