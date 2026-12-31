---
title: "Playwright Network Mocking (page.route), HAR Replay & Hybrid API Seeding"
category: "Playwright"
date: "2027-01-01"
readTime: "8 min read"
excerpt: "Test rare 500 errors, loading skeletons, and offline states deterministically using Playwright page.route(), HAR replay, and fast hybrid API test seeding."
subdomainUrl: "https://playwright.edxpro.in"
tags: ["playwright", "mocking", "qa", "e2e-testing", "automation"]
---

## The Core Mental Model: Mock Edge Cases, Keep Critical Paths Real

End-to-end tests that hit live third-party services (payment processors, SMS gateways, flaky external weather APIs) fail randomly whenever a partner hiccups—and make it nearly impossible to test rare states like **`500 Internal Server Error`**, **`429 Rate Limit`**, or a slow 3-second loading skeleton!

**Playwright** gives you two complementary tools to build rock-solid, fast test suites without turning your entire suite into brittle fake unit tests:
1. **`page.route()` network interception** lets you stub, delay, modify, or abort specific HTTP endpoints deterministically inside the browser—ideal for testing error banners, empty states, retries, and third-party services you do not own.
2. **Hybrid API Seeding (`request` fixture)** uses real HTTP `POST`/`DELETE` calls to prepare preconditions (creating a user, order, or workspace) in **50 milliseconds** before navigating the browser to test the actual UI behavior—skipping slow, fragile setup clicks!

## A Realistic Production Scenario: Untestable Stripe Outages & Slow Empty-State Setup

Consider an invoicing dashboard whose QA team skipped testing the *"Payment gateway unavailable — retry in a moment"* banner and the *"Empty workspace — create your first invoice"* screen simply because setting them up against a real staging backend required manually deleting records and toggling feature flags!

By adding focused **`page.route()`** mocks specifically for those rare failure states—and using Playwright's **`request` fixture** to seed fresh invoices directly via the backend API for happy-path E2E tests—the suite gained full error-state coverage while cutting test setup time in half.

## Before and After: Untested Error Paths vs. Targeted `page.route()` & API Seeding

Always register `page.route()` **before** calling `page.goto()` so initial page-load API requests get intercepted reliably!

```ts
// 1. Test rare 500 error recovery deterministically (no staging hacks needed!)
test('shows retry banner when billing API returns 500', async ({ page }) => {
  await page.route('**/api/v1/invoices', async (route) => {
    await route.fulfill({
      status: 500,
      contentType: 'application/json',
      body: JSON.stringify({ error: 'Upstream timeout' }),
    });
  });

  await page.goto('/billing');
  await expect(page.getByRole('alert')).toContainText('Unable to load invoices');
});

// 2. Hybrid E2E: seed real state via REST API, then verify UI end-to-end
test('displays newly seeded invoice in real billing list', async ({ page, request }) => {
  const created = await request.post('/api/v1/invoices', {
    data: { customer: 'Acme Corp', amountCents: 4900 },
  });
  expect(created.ok()).toBeTruthy();

  await page.goto('/billing');
  await expect(page.getByText('Acme Corp')).toBeVisible();
});
```

You can also use `const response = await route.fetch();` inside a route handler to let the **real** API call complete, mutate just one JSON field in the response, and forward it via `route.fulfill({ response, json })`—testing edge cases without maintaining giant stale JSON fixtures!

## Common Pitfalls and Debugging Tips

**1. Registering `page.route()` *after* `page.goto()`.** By the time `page.goto()` resolves, the initial API requests have already left the browser! Always set up your `page.route()` interceptors *before* navigating or clicking the trigger button.

**2. Mocking *every* internal API across your entire E2E suite.** Over-mocking hides real breaking contract changes between your frontend and backend (renamed JSON fields, changed status codes, broken auth headers). Keep **happy-path E2E specs** hitting your real backend/staging stack, and reserve `page.route()` for **third-party services and hard-to-reproduce edge/error states**.

**3. Matching URL globs too broadly.** A loose pattern like `page.route('**/api/**', ...)` accidentally swallows unrelated auth, feature-flag, and analytics calls, breaking the page mysteriously. Always match narrow, specific paths (or regexes with HTTP method checks like `if (route.request().method() === 'POST')`).

**4. Using `page.route()` mocks that drift silently from real backend schemas.** When mocking large API responses, validate or generate mock payloads using the same TypeScript interfaces/Zod schemas as your app—or record clean **HAR files** via `page.routeFromHAR()` and refresh them regularly in CI.

**5. Forgetting to clean up seeded records on real staging DBs.** Hybrid tests that `POST` fresh invoices via the `request` fixture should include unique test prefixes or clean up created IDs inside `test.afterEach` (or run against ephemeral per-PR test databases) so staging tables don't accumulate junk over time.

## Comparison: Full Live E2E vs. `page.route()` Mock vs. Hybrid API Seeding

| Approach | Catches Backend Drift? | Tests `500`/Edge States? | Execution Speed | Best Role in Suite |
| --- | --- | --- | --- | --- |
| Live UI-only E2E | Yes | Hard / flaky | Slowest | Core checkout & smoke journeys |
| Hybrid API seed + UI | Yes | Partial | **Fast** | Feature regression specs |
| `page.route()` mock | No | **Effortless & 100%** | Fastest | Error banners, empty/loading states |
| HAR replay | Only when refreshed | Good for read flows | Very fast | Deterministic demo/snapshot specs |

## Keeping Tests Readable With Custom Playwright Fixtures

If ten different specs need to intercept analytics scripts or seed a fresh workspace via API, wrap that logic into a reusable **`test.extend()` fixture** inside `tests/fixtures.ts`. Every spec stays crisp and focused strictly on *what* user behavior is being verified rather than repeating setup plumbing—and Playwright automatically tears down every fixture cleanly after each test completes.

When verifying that a form actually sent the right JSON payload without mocking the backend response, combine `const reqPromise = page.waitForRequest('**/api/v1/invoices');` with your click action, then assert `expect((await reqPromise).postDataJSON()).toMatchObject({ amountCents: 4900 })`. That keeps your real end-to-end integration intact while giving you razor-sharp visibility into outbound API contracts alongside UI state.

## Master Playwright Network Interception & Testing Hands-On

To explore interactive `page.route()` glob matchers, HAR replay workflows, hybrid API+UI fixture architectures, auto-waiting assertions, and Trace Viewer debugging, visit the **[Playwright Interactive Studio](https://playwright.edxpro.in)** on edxpro.in.

## Frequently Asked Questions

**How do I simulate a slow network loading spinner with `page.route()`?**
Inside the route handler, await a short delay (`await new Promise(r => setTimeout(r, 800))`) before calling `route.continue()` or `route.fulfill()`, then assert the skeleton or spinner is visible while pending and disappears cleanly once resolved.

**Can `page.route()` block noisy third-party trackers or fonts during E2E runs?**
Yes. Call `await page.route('**/*google-analytics*', (route) => route.abort())` inside a fixture to prevent external analytics or ad scripts from slowing down tests or causing sporadic network timeouts in CI.

**When should I use `routeFromHAR()` vs. inline `route.fulfill()`?**
Use inline `route.fulfill()` for small targeted stubs (one `500` error or a 2-field payload). Use `page.routeFromHAR('tests/fixtures/api.har', { update: false })` when a screen triggers a dozen complex read requests you want replayed deterministically offline.
