import { Chapter, Topic } from '../types';

export const chapters: Chapter[] = [
  {
    id: 'ch-pw-core',
    number: 1,
    title: 'Playwright Core Mechanics & Auto-Waiting Locators',
    subtitle: 'BrowserContext isolation, role locators, actionability & web-first assertions',
    description:
      'Master Playwright’s 5ms incognito BrowserContext isolation, resilient user-facing locators with Strict Mode, built-in actionability checks (no sleep!), auto-retrying web-first assertions, and locator chaining/iframes.',
    level: 'Beginner',
    iconName: 'MousePointerClick',
    color: '#f43f5e',
    gradient: 'from-rose-500 to-pink-600',
    topics: [
      {
        id: 'browser-context-page-isolation',
        title: 'Project Setup, Codegen & BrowserContext Isolation',
        subtitle: 'From npm init playwright@latest & --ui mode to 5ms incognito isolation',
        chapterId: 'ch-pw-core',
        level: 'Beginner',
        estimatedMinutes: 14,
        summary:
          'Scaffold with `npm init playwright@latest` (`playwright.config.ts`, `tests/`), record/inspect tests interactively via `npx playwright test --ui` and `npx playwright codegen`, and organize setup with `test.beforeEach`. Under the hood, Playwright separates **Browser** (1 process/worker), **BrowserContext** (a ~5ms incognito profile), and **Page** (a tab) so every `test()` is 100% isolated.',
        realWorldScenarioTitle: 'Test 1 Leaks Admin Session Into Test 2',
        realWorldScenarioDescription:
          'In shared-session suites, Test 1 logs in as Admin and Test 2 (which expects a guest redirect) accidentally passes or fails depending on test execution order!',
        mentalModelAnalogy:
          '**Browser** is an apartment building; **BrowserContext** is a locked, freshly cleaned hotel room with zero leftover luggage; **Page** is a window inside that room.',
        underTheHoodNotes: [
          'Day-1 workflow: `npm init playwright@latest` creates `playwright.config.ts` and `tests/`; use `npx playwright test --ui` for time-travel debugging and `npx playwright codegen` to generate resilient locators.',
          'Use `test.beforeEach(async ({ page }) => { await page.goto("/"); })` for clean per-test navigation — each test still gets a brand-new `BrowserContext` automatically.',
          'Playwright communicates out-of-process over a single persistent WebSocket/CDP pipe, eliminating flaky Selenium HTTP round-trips.',
          'You can spin up multiple `BrowserContext`s inside a single test to simulate two different users (e.g., Buyer & Seller) simultaneously.'
        ],
        keyTakeaways: [
          'Scaffold with `npm init playwright@latest`, debug with `--ui`, and discover locators with `codegen`.',
          'Every `test()` receives a fresh, isolated `BrowserContext` automatically (even with `test.beforeEach`).',
          'Never share mutable browser state across tests; use `browser.newContext()` for multi-user tests.'
        ],
        codeSample: {
          title: 'Day-1 Setup, beforeEach & Multi-Context Isolation',
          description: 'Clean test.beforeEach hook plus two isolated incognito contexts in one test.',
          language: 'typescript',
          code: `// Quick start: npm init playwright@latest
// Interactive UI & locator recorder: npx playwright test --ui | npx playwright codegen

test.beforeEach(async ({ page }) => {
  await page.goto('/');
});

test('isolated contexts share zero cookies', async ({ browser }) => {
  const ctxA = await browser.newContext({ viewport: { width: 1280, height: 720 } });
  const ctxB = await browser.newContext({ locale: 'de-DE' });
  const pageA = await ctxA.newPage();
  const pageB = await ctxB.newPage();
  // Completely separate cookies, localStorage & cache!
  await ctxA.close();
  await ctxB.close();
});`
        },
        quiz: [
          {
            id: 'q-ctx-1',
            question: 'What does Playwright isolate per `BrowserContext`?',
            options: [
              'Only CSS files',
              'Cookies, localStorage, sessionStorage, IndexedDB, and cache — just like an incognito profile',
              'Only CPU cores',
              'Nothing; contexts share cookies'
            ],
            correctIndex: 1,
            explanation: 'Each BrowserContext is a standalone incognito-like profile taking only ~5ms to create.'
          },
          {
            id: 'q-ctx-2',
            question: 'Why is spinning up 100 `BrowserContext`s much faster than launching 100 `Browser` instances?',
            options: [
              'Contexts skip rendering',
              'One Browser OS process is reused across tests while contexts isolate storage/sessions in memory',
              'Contexts disable JavaScript',
              'Playwright caches screenshots'
            ],
            correctIndex: 1,
            explanation: 'Reusing the Browser process avoids costly OS browser startup overhead per test.'
          }
        ],
        badgeReward: 'Context Isolator',
        playgroundType: 'locators'
      },
      {
        id: 'role-locators-strict-mode',
        title: 'User-Facing Locators (getByRole) & Strict Mode',
        subtitle: 'Why CSS/XPath breaks every Tailwind refactor while ARIA roles endure',
        chapterId: 'ch-pw-core',
        level: 'Beginner',
        estimatedMinutes: 13,
        summary:
          'Playwright recommends locating elements the way users and screen readers find them: `getByRole`, `getByLabel`, `getByPlaceholder`, `getByText`, and `getByTestId`. Every locator runs in **Strict Mode** — throwing immediately if >1 element matches!',
        realWorldScenarioTitle: 'Tailwind Refactor Breaks 47 CSS Selectors',
        realWorldScenarioDescription:
          'Changing `div > button.mt-4` to `span > button.mt-6` shatters 47 brittle CSS tests, whereas `getByRole("button", { name: "Pay Now" })` doesn’t flinch.',
        mentalModelAnalogy:
          'CSS selectors give driving directions like `"turn at the 3rd red house"`. Role locators say `"go to the Checkout Button"` — it still works even if the house is repainted.',
        underTheHoodNotes: [
          'Locator priority: `getByRole` > `getByLabel` > `getByPlaceholder` > `getByText` > `getByTestId` > CSS/XPath (last resort).',
          'Locators are **lazy**: `const btn = page.getByRole("button")` does zero DOM queries until an action (`.click()`) or assertion (`expect(btn)`) runs!',
          'Strict Mode catches accidental duplicate buttons/inputs instead of silently clicking the first hidden one.'
        ],
        keyTakeaways: [
          'Prefer `getByRole()` and `getByLabel()` — they test real accessibility too.',
          'Use `getByTestId()` (`data-testid`) when visible text is dynamic or localized.',
          'Never bypass Strict Mode blindly with `.first()` unless you intentionally want the first item.'
        ],
        codeSample: {
          title: 'Resilient User-Facing Locators',
          description: 'Locate form inputs, headings, and buttons without CSS classes.',
          language: 'typescript',
          code: `await page.getByLabel('Work Email').fill('ops@edxpro.in');
await page.getByRole('button', { name: 'Create Account' }).click();
await expect(page.getByRole('heading', { name: 'Welcome' })).toBeVisible();`
        },
        quiz: [
          {
            id: 'q-loc-1',
            question: 'What happens in Playwright Strict Mode if `page.getByRole("button", { name: "Save" }).click()` matches 2 buttons?',
            options: [
              'It clicks the first button silently',
              'It clicks both buttons',
              'It throws a Strict Mode violation error telling you the locator resolved to 2 elements',
              'It skips the step'
            ],
            correctIndex: 2,
            explanation: 'Strict Mode fails loudly on ambiguous locators so tests never click the wrong duplicate element.'
          },
          {
            id: 'q-loc-2',
            question: 'Which locator strategy is recommended FIRST because it mirrors how users and assistive tech interact with the UI?',
            options: ['XPath `//div[3]/span`', '`getByRole` / `getByLabel`', '`.nth(0)`', 'CSS class `.btn-primary`'],
            correctIndex: 1,
            explanation: 'Role and label locators are resilient to styling refactors and verify accessibility semantics.'
          }
        ],
        badgeReward: 'Locator Purist',
        playgroundType: 'locators'
      },
      {
        id: 'auto-waiting-actionability-checks',
        title: 'Auto-Waiting & The 5 Actionability Checks (No More sleep!)',
        subtitle: 'Visible, Stable, Receives Events, Enabled & Editable before every click',
        chapterId: 'ch-pw-core',
        level: 'Beginner',
        estimatedMinutes: 13,
        summary:
          'Never write `waitForTimeout(3000)`! Before executing `.click()` or `.fill()`, Playwright runs **5 Actionability Checks** continuously until the element is Attached, Visible, Stable (animation stopped), Receiving Events (not covered by a modal), and Enabled.',
        realWorldScenarioTitle: 'Clicking During a Slide-In CSS Animation',
        realWorldScenarioDescription:
          'A drawer animates in over 300ms. Manual `click()` without stability checks misses the moving button; Playwright’s `Stable` check waits until 2 consecutive animation frames match coordinates!',
        mentalModelAnalogy:
          'Instead of closing your eyes and counting to 3 (`sleep(3000)`), Playwright watches the elevator door until it is fully open, stationary, and unobstructed, then steps in immediately.',
        underTheHoodNotes: [
          'Actionability checks: `Attached` -> `Visible` -> `Stable` -> `Receives Events` (hit-target test) -> `Enabled` (and `Editable` for `.fill()`).',
          'If a loading spinner overlay covers the button, `Receives Events` automatically waits until the overlay disappears!',
          'Ban `page.waitForTimeout()` in CI with ESLint `playwright/no-wait-for-timeout`.'
        ],
        keyTakeaways: [
          'Never use `waitForTimeout` for synchronization.',
          'Playwright retries actionability checks automatically until the action timeout (default 30s).',
          'Use `{ force: true }` only in rare intentional cases (it bypasses actionability checks).'
        ],
        codeSample: {
          title: 'Zero-Sleep Auto-Waiting',
          description: 'Playwright waits automatically for hydration, overlays, and animations.',
          language: 'typescript',
          code: `// ❌ NEVER: await page.waitForTimeout(3000);
// ✅ Playwright auto-waits for Visible + Stable + Enabled + Uncovered:
await page.getByRole('button', { name: 'Confirm Order' }).click();`
        },
        quiz: [
          {
            id: 'q-aw-1',
            question: 'What does Playwright’s **Stable** actionability check verify before clicking a button?',
            options: [
              'That the server CPU is < 50%',
              'That the element’s bounding box stayed in the exact same position across two consecutive animation frames',
              'That there are no console warnings',
              'That HTTPS is enabled'
            ],
            correctIndex: 1,
            explanation: 'The Stable check prevents mis-clicks while CSS transitions or layout shifts are moving an element.'
          },
          {
            id: 'q-aw-2',
            question: 'Why is `await page.waitForTimeout(2000)` an anti-pattern in Playwright?',
            options: [
              'It throws a syntax error',
              'It wastes 2s on fast runs and still flakes whenever CI takes 2.1s',
              'It deletes cookies',
              'It disables Strict Mode'
            ],
            correctIndex: 1,
            explanation: 'Arbitrary sleeps make suites slow and brittle compared to deterministic auto-waiting.'
          }
        ],
        badgeReward: 'Zero-Sleep Ninja',
        playgroundType: 'locators'
      },
      {
        id: 'web-first-assertions-tobevisible',
        title: 'Web-First Assertions (`await expect(loc).toBeVisible()`)',
        subtitle: 'Why `expect(await loc.isVisible()).toBe(true)` is the #1 beginner flake bug',
        chapterId: 'ch-pw-core',
        level: 'Beginner',
        estimatedMinutes: 13,
        summary:
          'Evaluating `await loc.isVisible()` or `await loc.textContent()` takes a single instant snapshot with **zero retries**. **Web-first assertions** (`await expect(loc).toBeVisible()`, `.toHaveText()`, `toHaveURL()`) auto-retry until passing or timeout.',
        realWorldScenarioTitle: 'Toast Notification Appears 60ms After Click',
        realWorldScenarioDescription:
          '`expect(await toast.isVisible()).toBe(true)` fails 30% of the time because the API takes 60ms. Switching to `await expect(toast).toBeVisible()` fixes 100% of flakes!',
        mentalModelAnalogy:
          '`isVisible()` is taking a single Polaroid photo (`false!`). `await expect(loc).toBeVisible()` is holding a video camera until the toast appears.',
        underTheHoodNotes: [
          'Always `await` web-first assertions (`await expect(locator)...`), because they are asynchronous retrying matchers.',
          'For non-DOM async checks (polling a REST API or database job), use `await expect.poll(async () => ...).toBe("READY")`.',
          'For multi-step retry blocks, use `await expect(async () => { ... }).toPass()`.'
        ],
        keyTakeaways: [
          'Always use `await expect(locator).toBeVisible()` / `.toHaveText()` / `.toHaveValue()`.',
          'Never `expect(await locator.isVisible()).toBe(true)`.',
          'Use `expect.poll()` or `.toPass()` for custom async polling.'
        ],
        codeSample: {
          title: 'Web-First Assertions, expect.poll() & toPass()',
          description: 'Auto-retrying DOM assertions plus async API & multi-step block polling.',
          language: 'typescript',
          code: `// ✅ Auto-retries until visible (default 5s)
await expect(page.getByRole('alert')).toHaveText('Profile updated');

// ✅ Auto-retries an arbitrary async function (eventually-consistent API)
await expect.poll(async () => {
  const res = await request.get('/api/jobs/42');
  return (await res.json()).status;
}, { intervals: [500, 1000, 2000], timeout: 15_000 }).toBe('completed');

// ✅ Retries an entire multi-step UI/API block until all assertions pass
await expect(async () => {
  await page.getByRole('button', { name: 'Refresh' }).click();
  await expect(page.getByText('Synced')).toBeVisible();
}).toPass({ timeout: 10_000 });`
        },
        quiz: [
          {
            id: 'q-wf-1',
            question: 'Why is `expect(await btn.isVisible()).toBe(true)` flaky compared to `await expect(btn).toBeVisible()`?',
            options: [
              'isVisible() only works in Firefox',
              '`isVisible()` returns a one-time boolean snapshot immediately with zero retry, whereas `expect(btn).toBeVisible()` auto-retries',
              'toBeVisible() skips Strict Mode',
              'No difference'
            ],
            correctIndex: 1,
            explanation: 'Web-first assertions continuously poll the locator until the condition holds or timeout expires.'
          },
          {
            id: 'q-wf-2',
            question: 'Which helper retries an arbitrary async function (like checking an API job status) until it matches?',
            options: ['expect.sleep()', 'expect.poll()', 'page.waitForTimeout()', 'test.slow()'],
            correctIndex: 1,
            explanation: 'expect.poll() repeatedly invokes the async callback until the assertion passes.'
          }
        ],
        badgeReward: 'Assertion Master',
        playgroundType: 'locators'
      },
      {
        id: 'chaining-filtering-iframes-shadow',
        title: 'Filtering, Iframes, Uploads, Dialogs, Tabs & Mobile',
        subtitle: 'Row filtering, Stripe iframes, setInputFiles, popup tabs & device emulation',
        chapterId: 'ch-pw-core',
        level: 'Intermediate',
        estimatedMinutes: 16,
        summary:
          'Scope table rows with `.filter({ hasText })`, pierce iframes with `frameLocator()` (open Shadow DOM pierces automatically!), and handle everyday browser flows: file uploads (`setInputFiles`), native `alert/confirm` dialogs (`page.on("dialog")`), popup tabs (`context.waitForEvent("page")`), and mobile emulation (`devices["iPhone 15"]`).',
        realWorldScenarioTitle: 'Clicking Delete on the Wrong User Row After Sorting',
        realWorldScenarioDescription:
          '`.nth(2)` deletes Bob instead of Alice whenever the table order changes. `.filter({ hasText: "alice@example.com" })` always finds Alice.',
        mentalModelAnalogy:
          'Don’t say `"click the 3rd Delete button on the page"`. Say `"find the row containing Alice, then click its Delete button."`',
        underTheHoodNotes: [
          'Combine `.filter({ hasText: "Pro Plan" })` or `.filter({ has: page.getByRole("heading", { name: "Pro" }) })` to narrow containers cleanly; open Shadow DOM pierces automatically.',
          'Uploads & Dialogs: use `await page.getByLabel("Upload").setInputFiles("avatar.png")` and register `page.on("dialog", d => d.accept())` BEFORE triggering a native `confirm()`/`alert()`.',
          'Multi-Tab & Mobile: wrap popup clicks in `Promise.all([context.waitForEvent("page"), btn.click()])`, and configure `...devices["iPhone 15"]`, `geolocation`, and `permissions` in `playwright.config.ts` projects.'
        ],
        keyTakeaways: [
          'Scope within rows/cards using `.filter({ hasText / has })` rather than `.nth()`, and `frameLocator()` for iframes.',
          'Handle uploads via `setInputFiles()`, native dialogs via `page.on("dialog")`, and popups via `context.waitForEvent("page")`.',
          'Emulate mobile viewports, touch, geolocation, and permissions cleanly with `devices["iPhone 15"]`.'
        ],
        codeSample: {
          title: 'Row Filtering, Iframes, Uploads, Dialogs & Popup Tabs',
          description: 'Everyday real-world browser interactions in Playwright.',
          language: 'typescript',
          code: `// 1. Row filtering & Stripe iframe
const row = page.getByRole('row').filter({ hasText: 'alice@example.com' });
await row.getByRole('button', { name: 'Revoke' }).click();
await page.frameLocator('iframe[title*="Secure card"]').getByLabel('Card number').fill('4242...');

// 2. File upload & native confirm() dialog
await page.getByLabel('Avatar').setInputFiles('tests/fixtures/avatar.png');
page.once('dialog', (dialog) => dialog.accept());
await page.getByRole('button', { name: 'Delete Account' }).click();

// 3. Popup / new tab + Mobile config (in playwright.config.ts: use: { ...devices['iPhone 15'] })
const [popup] = await Promise.all([
  context.waitForEvent('page'),
  page.getByRole('link', { name: 'Open Receipt' }).click(),
]);
await expect(popup).toHaveURL(/receipt/);`
        },
        quiz: [
          {
            id: 'q-ch-1',
            question: 'How should you click the "Edit" button for a specific user `"Alice"` in a multi-row table?',
            options: [
              'page.getByRole("button", { name: "Edit" }).nth(3).click()',
              'page.getByRole("row").filter({ hasText: "Alice" }).getByRole("button", { name: "Edit" }).click()',
              'page.click("tr:nth-child(4) button")',
              'Use waitForTimeout'
            ],
            correctIndex: 1,
            explanation: 'Filtering the row by text and chaining the button locator is immune to sorting/pagination shifts.'
          },
          {
            id: 'q-ch-2',
            question: 'How do Playwright locators interact with open Shadow DOM elements (e.g., Web Components)?',
            options: [
              'They require custom XPath',
              'They pierce open Shadow DOM automatically out of the box',
              'They fail unless shadowRoot is mocked',
              'Only via `page.evaluate()`'
            ],
            correctIndex: 1,
            explanation: 'Playwright’s locator engine natively pierces open Shadow DOM boundaries.'
          }
        ],
        badgeReward: 'DOM Pathfinder',
        playgroundType: 'locators'
      }
    ]
  },
  {
    id: 'ch-pw-pom',
    number: 2,
    title: 'Page Object Model (POM) & Clean Fixtures',
    subtitle: 'Thin Page Objects, test.extend() DI, worker fixtures, steps & ARIA snapshots',
    description:
      'Architect maintainable E2E suites with composition-based Page Objects, lazy self-cleaning `test.extend()` fixtures, worker-scoped seeding, `test.step()` + soft assertions, and cross-OS ARIA snapshots.',
    level: 'Intermediate',
    iconName: 'Layers',
    color: '#8b5cf6',
    gradient: 'from-violet-500 to-purple-600',
    topics: [
      {
        id: 'page-object-model-boundaries',
        title: 'Clean Page Object Model: Composition & Assertion Boundaries',
        subtitle: 'Keep locators & domain actions in POMs; keep `expect()` in tests',
        chapterId: 'ch-pw-pom',
        level: 'Intermediate',
        estimatedMinutes: 13,
        summary:
          'A good Page Object exposes `readonly` locators and high-level user-intent methods (`checkoutPage.applyCoupon("SAVE20")`). Keep `expect()` assertions inside the `*.spec.ts` file so test intent stays crystal-clear.',
        realWorldScenarioTitle: 'The 900-Line `BasePage` Inheritance Maze',
        realWorldScenarioDescription:
          'Burying `expect()` assertions inside a 4-level `BasePage` hierarchy makes test failures hard to trace and hides what each test actually verifies.',
        mentalModelAnalogy:
          'A Page Object is a remote control for your UI (`play()`, `pause()`, `volumeUp()`). The test spec is the viewer checking that the TV actually turned on (`expect(tv).toBeVisible()`).',
        underTheHoodNotes: [
          'Prefer **composition** (`this.navbar = new NavbarComponent(page)`) over deep `class BasePage` inheritance.',
          'Expose `readonly` `Locator` properties on the Page Object so tests can run web-first `await expect(loginPage.errorAlert).toBeVisible()` directly.',
          'Name methods by business intent (`submitOrder()`), not low-level clicks (`clickBlueButton()`).'
        ],
        keyTakeaways: [
          'Keep `expect()` assertions in `*.spec.ts` files, not hidden inside Page Objects.',
          'Use composition (`NavbarComponent`) instead of deep `BasePage` inheritance.',
          'Expose `readonly` locators + domain-level action methods.'
        ],
        codeSample: {
          title: 'Clean Composition Page Object',
          description: 'Expose readonly locators and domain actions cleanly.',
          language: 'typescript',
          code: `export class CartPage {
  readonly emptyBanner = this.page.getByText('Your cart is empty');
  constructor(private readonly page: Page) {}

  async removeItem(name: string) {
    await this.page.getByRole('listitem').filter({ hasText: name })
      .getByRole('button', { name: 'Remove' }).click();
  }
}`
        },
        quiz: [
          {
            id: 'q-pom-1',
            question: 'Where should `expect(...)` assertions generally live in a clean Playwright POM architecture?',
            options: [
              'Hidden inside `BasePage.ts`',
              'Directly inside the test spec (`*.spec.ts`) using locators exposed by the Page Object',
              'Inside `playwright.config.ts`',
              'In `package.json`'
            ],
            correctIndex: 1,
            explanation: 'Keeping assertions in test specs makes test behavior readable and stack traces clear.'
          },
          {
            id: 'q-pom-2',
            question: 'Why prefer Component composition (e.g., `this.header = new Header(page)`) over deep `BasePage` inheritance?',
            options: [
              'TypeScript forbids inheritance',
              'Composition keeps shared UI widgets modular without bloated 1,000-line base classes',
              'Composition skips auto-waiting',
              'Inheritance breaks Strict Mode'
            ],
            correctIndex: 1,
            explanation: 'Shared components like navbars, modals, and tables compose cleanly across pages.'
          }
        ],
        badgeReward: 'POM Architect',
        playgroundType: 'fixtures'
      },
      {
        id: 'custom-test-extend-fixtures',
        title: 'Custom Fixtures With `test.extend()` (Dependency Injection)',
        subtitle: 'Replacing `beforeEach` boilerplate with lazy, self-cleaning fixtures',
        chapterId: 'ch-pw-pom',
        level: 'Intermediate',
        estimatedMinutes: 14,
        summary:
          '`test.extend()` gives Playwright true dependency injection: fixtures initialize **lazily** only for tests that request them, inject typed Page Objects or seeded DB records, and run guaranteed teardown after `await use()`.',
        realWorldScenarioTitle: 'Orphaned Test Data When `beforeEach` Fails',
        realWorldScenarioDescription:
          'Tests using `beforeEach`/`afterEach` accumulate mutable `let` variables and run setup even on tests that don’t need it. `test.extend()` encapsulates setup + cleanup in one clean block.',
        mentalModelAnalogy:
          'A fixture is a smart valet: if your test asks for `{ cartPage, seededOrder }`, it prepares them, hands them over at `await use()`, and cleans up right after — even if the test throws!',
        underTheHoodNotes: [
          'Anything before `await use(val)` is **setup**; anything after `await use(val)` is **teardown** (runs even on test failure!).',
          'Combine independent fixture files cleanly with `mergeTests(authTest, dbTest)`.',
          'Also supports `auto: true` fixtures for global hooks like failing on uncaught `pageerror` console exceptions!'
        ],
        keyTakeaways: [
          'Replace `let` + `beforeEach` Page Object instantiation with `test.extend()`.',
          'Put guaranteed API/DB cleanup after `await use(resource)`.',
          'Use `{ auto: true }` fixtures to fail tests automatically on uncaught browser `pageerror`s.'
        ],
        codeSample: {
          title: 'Typed Page Object & Auto-Cleanup Fixture',
          description: 'Inject CartPage and auto-fail on uncaught JS exceptions.',
          language: 'typescript',
          code: `import { test as base } from '@playwright/test';

export const test = base.extend<{ cartPage: CartPage; failOnError: void }>({
  cartPage: async ({ page }, use) => {
    await use(new CartPage(page));
  },
  failOnError: [async ({ page }, use) => {
    const errors: Error[] = [];
    page.on('pageerror', (err) => errors.push(err));
    await use();
    base.expect(errors).toEqual([]);
  }, { auto: true }],
});`
        },
        quiz: [
          {
            id: 'q-fix-1',
            question: 'In a Playwright `test.extend()` fixture, when does code placed *after* `await use(value)` execute?',
            options: [
              'Before the test starts',
              'After the test finishes (as guaranteed teardown, even if the test failed)',
              'Only if the test passes',
              'Never'
            ],
            correctIndex: 1,
            explanation: 'Code after `await use()` acts like a `finally` block for fixture teardown.'
          },
          {
            id: 'q-fix-2',
            question: 'What does `{ auto: true }` do on a Playwright fixture?',
            options: [
              'Runs the fixture automatically for every test without the test having to destructure it',
              'Auto-fixes broken locators',
              'Enables sharding',
              'Disables screenshots'
            ],
            correctIndex: 0,
            explanation: 'auto: true fixtures run automatically for every test in that `test` scope (great for error listeners).'
          }
        ],
        badgeReward: 'Fixture Injector',
        playgroundType: 'fixtures'
      },
      {
        id: 'worker-scoped-vs-test-fixtures',
        title: 'Worker-Scoped vs Test-Scoped Fixtures & Parallel Isolation',
        subtitle: 'Seeding once per worker with `workerInfo.parallelIndex` for 5x faster suites',
        chapterId: 'ch-pw-pom',
        level: 'Intermediate',
        estimatedMinutes: 13,
        summary:
          'Default fixtures are **test-scoped** (fresh per test). Setting `{ scope: "worker" }` runs expensive setup once per CPU worker process — and using `workerInfo.parallelIndex` gives each worker its own isolated user/tenant!',
        realWorldScenarioTitle: '200 Tests Wasting 15 Minutes Re-Seeding the Same DB',
        realWorldScenarioDescription:
          'Seeding static catalog data before every test wastes 15 minutes. Moving it to a worker-scoped fixture runs it 4 times total (once per worker)!',
        mentalModelAnalogy:
          'Test-scoped is washing your plate after every bite (`page`, `context`). Worker-scoped is turning on the kitchen stove once at the start of the shift.',
        underTheHoodNotes: [
          'Worker-scoped fixtures CANNOT depend on test-scoped fixtures like `page` or `context` — use `browser` or `playwright.request` inside worker fixtures.',
          'Assign distinct accounts/tenants per worker via `workerInfo.parallelIndex` (`qa-worker-0@test.com`, `qa-worker-1@test.com`) so parallel workers never collide!'
        ],
        keyTakeaways: [
          'Use `{ scope: "worker" }` for expensive per-worker DB seeding or per-worker accounts.',
          'Use `workerInfo.parallelIndex` to isolate parallel workers cleanly.',
          'Keep `page` and `context` test-scoped for 100% test isolation.'
        ],
        codeSample: {
          title: 'Worker-Scoped Isolated Tenant Fixture',
          description: 'Seed one isolated test account per parallel worker.',
          language: 'typescript',
          code: `export const test = base.extend<{}, { workerUser: { email: string } }>({
  workerUser: [async ({}, use, workerInfo) => {
    const email = \`qa-\${workerInfo.parallelIndex}@example.com\`;
    await ensureSeededUser(email);
    await use({ email });
  }, { scope: 'worker' }],
});`
        },
        quiz: [
          {
            id: 'q-wk-1',
            question: 'Why can’t a `{ scope: "worker" }` fixture depend on the built-in `page` fixture?',
            options: [
              'Worker fixtures run in Python',
              '`page` is test-scoped (created and destroyed per test), whereas a worker fixture outlives individual tests',
              'Worker fixtures don’t have async support',
              'Playwright forbids `page` in fixtures'
            ],
            correctIndex: 1,
            explanation: 'A longer-lived worker fixture cannot depend on a shorter-lived test-scoped fixture.'
          },
          {
            id: 'q-wk-2',
            question: 'How does `workerInfo.parallelIndex` prevent parallel workers from colliding on the same test user?',
            options: [
              'It runs tests sequentially',
              'It gives each active worker a unique integer index (0, 1, 2...) to map to separate accounts/tenants',
              'It clears localStorage',
              'It disables retries'
            ],
            correctIndex: 1,
            explanation: 'Keying test accounts or tenants by `parallelIndex` guarantees zero cross-worker state collision.'
          }
        ],
        badgeReward: 'Worker Optimizer',
        playgroundType: 'fixtures'
      },
      {
        id: 'test-steps-soft-assertions',
        title: '`test.step()` Reporting & `expect.soft()` Multi-Field Checks',
        subtitle: 'Structured Trace Viewer chapters and catching all 5 form errors in 1 run',
        chapterId: 'ch-pw-pom',
        level: 'Beginner',
        estimatedMinutes: 12,
        summary:
          'Wrap logical user flows in `await test.step("Complete checkout", async () => { ... })` for collapsible chapters in HTML Reports & Trace Viewer. Use `expect.soft()` when verifying multiple independent fields so one mismatch doesn’t hide 4 others.',
        realWorldScenarioTitle: 'Fixing Field 1 Only to Discover Field 2 Was Also Broken',
        realWorldScenarioDescription:
          'Hard assertions abort on the first line of an invoice check, forcing 4 slow CI cycles to find all broken summary fields.',
        mentalModelAnalogy:
          '`expect.soft()` is a teacher grading the whole exam before handing it back, instead of ripping up the paper at question 1.',
        underTheHoodNotes: [
          'A failed `expect.soft()` still marks the overall test as **FAILED** once the test finishes — it just lets remaining assertions run first!',
          'You can check `expect(test.info().errors).toHaveLength(0)` mid-test if you want to bail before a later destructive step.',
          '`test.step()` also supports `{ box: true }` so helper steps hide internal lines and point stack traces cleanly to the caller!'
        ],
        keyTakeaways: [
          'Use `test.step()` to organize long E2E flows into readable report sections.',
          'Use `expect.soft()` for multi-field summaries/tables, never before dependent clicks.',
          'Use `{ box: true }` on helper `test.step`s for cleaner error locations.'
        ],
        codeSample: {
          title: 'test.step() + expect.soft() Summary Check',
          description: 'Group actions and verify all invoice totals in one pass.',
          language: 'typescript',
          code: `await test.step('Verify order totals', async () => {
  await expect.soft(page.getByTestId('subtotal')).toHaveText('$100.00');
  await expect.soft(page.getByTestId('tax')).toHaveText('$8.00');
  await expect.soft(page.getByTestId('total')).toHaveText('$108.00');
});`
        },
        quiz: [
          {
            id: 'q-step-1',
            question: 'If an `expect.soft()` assertion fails on line 10, what happens to the test?',
            options: [
              'The test passes anyway',
              'The test continues executing remaining lines, records all failures, and still fails at the end',
              'Playwright retries immediately',
              'It skips teardown'
            ],
            correctIndex: 1,
            explanation: 'Soft assertions collect all mismatches without aborting early, and still fail the test overall.'
          },
          {
            id: 'q-step-2',
            question: 'What does wrapping actions in `await test.step("Login", ...)` improve?',
            options: [
              'Execution speed',
              'Readability and collapsible grouping in Playwright HTML Reports and Trace Viewer',
              'Network latency',
              'CSS parsing'
            ],
            correctIndex: 1,
            explanation: 'test.step creates named, timed sections in reports and traces.'
          }
        ],
        badgeReward: 'Report Craftsman',
        playgroundType: 'fixtures'
      },
      {
        id: 'visual-screenshots-aria-snapshots',
        title: 'ARIA Snapshots (`toMatchAriaSnapshot`) vs Visual Pixel Diffs',
        subtitle: 'Cross-OS structural assertions without macOS vs Linux font-diff headaches',
        chapterId: 'ch-pw-pom',
        level: 'Intermediate',
        estimatedMinutes: 13,
        summary:
          'Pixel screenshots (`toHaveScreenshot()`) often break between macOS laptops and Linux CI due to font rendering. **ARIA Snapshots** (`toMatchAriaSnapshot()`) assert the accessibility tree in clean YAML — fast, deterministic, and OS-independent!',
        realWorldScenarioTitle: '1.2% Font Anti-Aliasing Diff Fails Every Linux PR',
        realWorldScenarioDescription:
          'Baselines generated on a developer’s MacBook fail in Ubuntu CI because system fonts render 1px wider.',
        mentalModelAnalogy:
          'Pixel diffs check if every brushstroke matches (`fragile across monitors`). ARIA snapshots check the architectural blueprint (`heading`, `navigation`, `3 links`).',
        underTheHoodNotes: [
          'Use `toMatchAriaSnapshot()` for navigation menus, cards, and semantic layouts across any OS.',
          'When you truly need pixel `toHaveScreenshot()`, generate baselines inside the exact same **Docker** Linux image (`mcr.microsoft.com/playwright`) used in CI, and pass `mask: [page.getByTestId("timestamp")]`!',
          'Update snapshots cleanly with `npx playwright test --update-snapshots`.'
        ],
        keyTakeaways: [
          'Use `toMatchAriaSnapshot()` for fast, cross-OS structural & accessibility testing.',
          'For pixel `toHaveScreenshot()`, mask dynamic regions and match OS/Docker between local & CI.',
          'Keep visual tests focused on critical components, not every page.'
        ],
        codeSample: {
          title: 'ARIA Snapshot + Masked Visual Screenshot',
          description: 'Verify accessibility structure and mask dynamic clocks.',
          language: 'typescript',
          code: `await expect(page.getByRole('banner')).toMatchAriaSnapshot(\`
  - banner:
    - link "Home"
    - button "Account"
\`);

await expect(page).toHaveScreenshot('dashboard.png', {
  mask: [page.getByTestId('live-clock')],
});`
        },
        quiz: [
          {
            id: 'q-vis-1',
            question: 'Why do `toHaveScreenshot()` baselines created on macOS often fail on Linux CI runners?',
            options: [
              'Linux has no GPU',
              'Different OS font-rendering and subpixel anti-aliasing produce pixel differences',
              'PNG is unsupported on Linux',
              'Strict Mode blocks screenshots'
            ],
            correctIndex: 1,
            explanation: 'Font rasterization differs across macOS, Windows, and Linux, so pixel baselines should match CI OS/Docker.'
          },
          {
            id: 'q-vis-2',
            question: 'What does `toMatchAriaSnapshot()` verify without suffering from OS font-rendering differences?',
            options: [
              'CSS hex colors',
              'The page/component’s semantic accessibility tree (roles, names, hierarchy) as YAML',
              'Network headers',
              'LocalStorage keys'
            ],
            correctIndex: 1,
            explanation: 'ARIA snapshots assert structural accessibility roles and labels deterministically across OSes.'
          }
        ],
        badgeReward: 'Snapshot Strategist',
        playgroundType: 'fixtures'
      }
    ]
  },
  {
    id: 'ch-pw-auth',
    number: 3,
    title: 'Storage State, Auth Bypass & Multi-Role Testing',
    subtitle: 'Setup projects, 60ms API logins, multi-context RBAC & IndexedDB gotchas',
    description:
      'Eliminate repetitive UI logins via Playwright setup projects + `storageState`, authenticate in 60ms with `request.post()`, test Admin + Customer live in two contexts, and handle `sessionStorage` / `indexedDB`.',
    level: 'Intermediate',
    iconName: 'KeyRound',
    color: '#f59e0b',
    gradient: 'from-amber-500 to-orange-600',
    topics: [
      {
        id: 'setup-project-storage-state',
        title: 'Project Dependencies & `storageState` Auth Reuse',
        subtitle: 'Logging in ONCE in `auth.setup.ts` instead of 200 times',
        chapterId: 'ch-pw-auth',
        level: 'Beginner',
        estimatedMinutes: 13,
        summary:
          'Configure a `setup` project in `playwright.config.ts` with `dependencies: ["setup"]` on your browser projects. `auth.setup.ts` logs in once, saves cookies + localStorage to `playwright/.auth/user.json`, and every test starts authenticated at `t=0ms`!',
        realWorldScenarioTitle: '13 Minutes Wasted Typing Passwords in Every Test',
        realWorldScenarioDescription:
          '200 tests each spending 4 seconds on `/login` burn 13+ minutes of CI time and trigger auth rate-limits. `storageState` cuts auth overhead to 4 seconds total!',
        mentalModelAnalogy:
          'Checking in once at the conference desk to get a VIP wristband (`user.json`), instead of re-proving your passport at every single session door.',
        underTheHoodNotes: [
          'ALWAYS add `playwright/.auth/` to `.gitignore` so live session cookies/tokens never hit Git!',
          'Still keep 1 dedicated `login.spec.ts` overriding `test.use({ storageState: { cookies: [], origins: [] } })` so your actual login UI stays tested!',
          'Each parallel worker still gets its own isolated `BrowserContext` initialized with a fresh copy of `user.json`.'
        ],
        keyTakeaways: [
          'Use Playwright Project Dependencies (`setup` -> `chromium`) + `storageState`.',
          'Gitignore `playwright/.auth/*.json` always.',
          'Override `storageState` to empty in `login.spec.ts` to test the login flow itself.'
        ],
        codeSample: {
          title: 'auth.setup.ts & playwright.config.ts',
          description: 'Authenticate once in setup and reuse across all browser projects.',
          language: 'typescript',
          code: `// auth.setup.ts
setup('authenticate', async ({ page }) => {
  await page.goto('/login');
  await page.getByLabel('Email').fill(process.env.QA_EMAIL!);
  await page.getByLabel('Password').fill(process.env.QA_PASS!);
  await page.getByRole('button', { name: 'Sign in' }).click();
  await expect(page).toHaveURL('/dashboard');
  await page.context().storageState({ path: 'playwright/.auth/user.json' });
});`
        },
        quiz: [
          {
            id: 'q-auth-1',
            question: 'How do you test the `/login` page itself in a project configured with `storageState: "user.json"`?',
            options: [
              'Delete `auth.setup.ts`',
              'Override `test.use({ storageState: { cookies: [], origins: [] } })` inside `login.spec.ts`',
              'Disable cookies in Chrome',
              'Use `waitForTimeout`'
            ],
            correctIndex: 1,
            explanation: 'Resetting storageState to empty inside `login.spec.ts` starts that file unauthenticated.'
          },
          {
            id: 'q-auth-2',
            question: 'Why must `playwright/.auth/*.json` be added to `.gitignore`?',
            options: [
              'Git rejects JSON',
              'It contains live session cookies and localStorage tokens that are secrets',
              'Playwright deletes tracked files',
              'It breaks sharding'
            ],
            correctIndex: 1,
            explanation: 'Storage state files hold active authentication credentials and should never be committed.'
          }
        ],
        badgeReward: 'Auth Cacher',
        playgroundType: 'auth'
      },
      {
        id: 'api-login-bypass-speed',
        title: 'Sub-Second API Login (`request.post`) + `storageState`',
        subtitle: 'Authenticating in 60ms without touching the login UI',
        chapterId: 'ch-pw-auth',
        level: 'Intermediate',
        estimatedMinutes: 12,
        summary:
          'Playwright’s `APIRequestContext` (`request`) shares the exact same `.storageState()` method as `BrowserContext`. Posting credentials directly to `/api/auth/login` in setup authenticates in ~60ms with zero UI flakiness.',
        realWorldScenarioTitle: 'Staging SSO Animations Flake During `auth.setup.ts`',
        realWorldScenarioDescription:
          'A slow login page animation causes `auth.setup.ts` to flake, blocking the entire test run. Switching to `await request.post("/api/auth/login")` makes setup instant and 100% reliable.',
        mentalModelAnalogy:
          'Walking through the employee badge API turnstile instead of waiting in the front-lobby tour line.',
        underTheHoodNotes: [
          '`await request.post("/api/login", { data: ... })` stores all `Set-Cookie` headers into that `APIRequestContext` cookie jar.',
          'Calling `await request.storageState({ path })` writes them straight into Playwright’s standard `storageState` JSON!',
          'Note: if your app uses `localStorage` JWTs rather than `HttpOnly` cookies, either set them via `addInitScript` or log in via UI once.'
        ],
        keyTakeaways: [
          'Use `request.post()` + `request.storageState()` when auth uses HTTP cookies.',
          'Combine API test-user creation + API login in one 100ms setup step.',
          'Keep 1 UI login spec to still verify the login form works for real users.'
        ],
        codeSample: {
          title: '60ms Cookie Auth Setup via API',
          description: 'Authenticate via REST and export browser-compatible storageState.',
          language: 'typescript',
          code: `setup('api auth', async ({ request }) => {
  const res = await request.post('/api/auth/login', {
    data: { email: process.env.QA_EMAIL, password: process.env.QA_PASS },
  });
  expect(res.ok()).toBeTruthy();
  await request.storageState({ path: 'playwright/.auth/user.json' });
});`
        },
        quiz: [
          {
            id: 'q-apil-1',
            question: 'When `request.post("/api/login")` sets an `HttpOnly` session cookie, how do you pass it to browser tests?',
            options: [
              'Read `document.cookie` in JS',
              'Call `await request.storageState({ path })` and load that file in `BrowserContext`',
              'Pass it in URL query params',
              'Disable HttpOnly'
            ],
            correctIndex: 1,
            explanation: 'APIRequestContext shares the exact `storageState` format, including HttpOnly cookies.'
          },
          {
            id: 'q-apil-2',
            question: 'What is the main limitation of pure `request.post()` + `request.storageState()` if your SPA stores tokens ONLY in `localStorage`?',
            options: [
              'Cookies don’t work',
              'REST responses don’t run browser JS to write `localStorage`, so you’d inject it via `addInitScript` or use UI login in setup',
              'Playwright blocks POST',
              'Strict Mode fails'
            ],
            correctIndex: 1,
            explanation: 'APIRequestContext captures HTTP cookies, not client-side JS `localStorage` writes.'
          }
        ],
        badgeReward: 'API Auth Bypass',
        playgroundType: 'auth'
      },
      {
        id: 'multi-role-contexts-chat',
        title: 'Multi-Role Testing: Admin & Customer Live in One Spec',
        subtitle: 'Verifying real-time WebSockets & RBAC across two isolated contexts',
        chapterId: 'ch-pw-auth',
        level: 'Intermediate',
        estimatedMinutes: 13,
        summary:
          'Save separate `admin.json` and `customer.json` storage states in setup, then open both in a single test via `browser.newContext({ storageState })`. Verify live notifications, chat, and RBAC boundaries side-by-side!',
        realWorldScenarioTitle: 'Testing Live Support Chat Without Logging Out',
        realWorldScenarioDescription:
          'Testing real-time agent-customer chat by logging out and back in drops the WebSocket connection. Two simultaneous `BrowserContext`s keep both users online live!',
        mentalModelAnalogy:
          'Putting two laptops side-by-side on your desk — one logged in as Admin, one as Customer — inside a single deterministic test.',
        underTheHoodNotes: [
          'Create a custom fixture `{ adminPage, customerPage }` that auto-opens and auto-closes both contexts cleanly.',
          'Always verify RBAC negative paths (`customerPage` visiting `/admin` sees 403/redirect).'
        ],
        keyTakeaways: [
          'Generate per-role `storageState` files (`admin.json`, `user.json`).',
          'Use two `browser.newContext({ storageState })` instances for live multi-user flows.',
          'Wrap multi-role pages in clean `test.extend()` fixtures.'
        ],
        codeSample: {
          title: 'Live Multi-Role Context Test',
          description: 'Customer sends message while Admin sees it appear in real time.',
          language: 'typescript',
          code: `test('live customer-to-admin chat', async ({ browser }) => {
  const adminCtx = await browser.newContext({ storageState: 'playwright/.auth/admin.json' });
  const userCtx  = await browser.newContext({ storageState: 'playwright/.auth/user.json' });
  const adminPage = await adminCtx.newPage();
  const userPage  = await userCtx.newPage();

  await adminPage.goto('/support-inbox');
  await userPage.goto('/help');
  await userPage.getByRole('textbox').fill('Need invoice #42');
  await userPage.getByRole('button', { name: 'Send' }).click();
  await expect(adminPage.getByText('Need invoice #42')).toBeVisible();
});`
        },
        quiz: [
          {
            id: 'q-mr-1',
            question: 'How do you keep an Admin and a Customer logged in simultaneously inside one Playwright test?',
            options: [
              'Open 2 tabs (`context.newPage()`) in the same `BrowserContext`',
              'Create 2 separate `BrowserContext`s with `browser.newContext({ storageState })`',
              'Use `waitForTimeout`',
              'Disable cookies'
            ],
            correctIndex: 1,
            explanation: 'Tabs in the same context share cookies; separate BrowserContexts isolate each user’s session.'
          },
          {
            id: 'q-mr-2',
            question: 'Why won’t `context.newPage()` (two tabs in the SAME context) work for testing Admin + Customer together?',
            options: [
              'Playwright only allows 1 tab',
              'Pages in the same BrowserContext share the exact same cookies and localStorage',
              'Two tabs crash Chromium',
              'WebSockets stop working'
            ],
            correctIndex: 1,
            explanation: 'All tabs in one BrowserContext share one session jar.'
          }
        ],
        badgeReward: 'Multi-Role Tester',
        playgroundType: 'auth'
      },
      {
        id: 'oauth-cookies-localstorage-gotchas',
        title: 'IndexedDB, `sessionStorage` & Short-Lived Token Gotchas',
        subtitle: 'Why Firebase/MSAL apps redirect to `/login` unless you pass `indexedDB: true`',
        chapterId: 'ch-pw-auth',
        level: 'Advanced',
        estimatedMinutes: 13,
        summary:
          'Default `storageState()` saves cookies and `localStorage`, NOT `sessionStorage` or `IndexedDB` (unless `{ indexedDB: true }` is passed in Playwright 1.51+). Knowing where your auth SDK stores tokens saves hours of debugging.',
        realWorldScenarioTitle: 'MSAL / Firebase Session Missing After `storageState` Load',
        realWorldScenarioDescription:
          'A Firebase/MSAL app stores refresh tokens in IndexedDB or `sessionStorage`. Loading `user.json` without `indexedDB: true` (or `addInitScript`) redirects straight back to `/login`!',
        mentalModelAnalogy:
          'Packing your suitcase (`cookies` + `localStorage`) while forgetting your passport in the desk drawer (`IndexedDB` / `sessionStorage`).',
        underTheHoodNotes: [
          'In Playwright 1.51+, pass `await page.context().storageState({ path, indexedDB: true })` to include IndexedDB!',
          'For `sessionStorage`, save `JSON.stringify(sessionStorage)` in setup and restore it via `context.addInitScript()` before page scripts run.',
          'Run `auth.setup.ts` fresh in every CI job so short-lived 15-minute JWTs never expire mid-suite.'
        ],
        keyTakeaways: [
          'Pass `{ indexedDB: true }` to `storageState()` for Firebase/MSAL/IndexedDB auth.',
          'Hydrate `sessionStorage` via `addInitScript()` if your app uses tab-scoped storage.',
          'Generate `storageState` dynamically per CI run — never commit static JWTs.'
        ],
        codeSample: {
          title: 'Capturing IndexedDB & Hydrating sessionStorage',
          description: 'Handle modern SPA token stores cleanly.',
          language: 'typescript',
          code: `// 1. Include IndexedDB (Playwright 1.51+):
await page.context().storageState({ path: authFile, indexedDB: true });

// 2. Or restore sessionStorage before app scripts boot:
await context.addInitScript((token) => {
  window.sessionStorage.setItem('auth_token', token);
}, capturedToken);`
        },
        quiz: [
          {
            id: 'q-idb-1',
            question: 'Which option must you pass to `context.storageState()` (Playwright 1.51+) if your app stores auth tokens in IndexedDB?',
            options: ['sessionStorage: true', 'indexedDB: true', 'httpOnly: false', 'persist: true'],
            correctIndex: 1,
            explanation: 'Passing `indexedDB: true` includes IndexedDB databases in the exported storageState JSON.'
          },
          {
            id: 'q-idb-2',
            question: 'How do you restore a `sessionStorage` token before your SPA boots in a new `BrowserContext`?',
            options: [
              'Call `page.evaluate()` after `page.goto()`',
              'Use `context.addInitScript(...)` so it runs before the page’s own JavaScript executes',
              'Put it in cookies',
              'Use `toMatchAriaSnapshot`'
            ],
            correctIndex: 1,
            explanation: 'addInitScript runs on every navigation before page scripts load, avoiding login redirects.'
          }
        ],
        badgeReward: 'Token Sleuth',
        playgroundType: 'auth'
      }
    ]
  },
  {
    id: 'ch-pw-network',
    number: 4,
    title: 'Network Mocking, Route Interception & HAR Replay',
    subtitle: 'page.route(), patching real APIs, waitForResponse races, HAR & WebSockets',
    description:
      'Simulate 500s and empty states with `page.route()`, patch real backend JSON via `route.fetch()`, avoid `waitForResponse` race conditions, replay `.har` archives, and intercept GraphQL + WebSockets.',
    level: 'Intermediate',
    iconName: 'Wifi',
    color: '#06b6d4',
    gradient: 'from-cyan-500 to-sky-600',
    topics: [
      {
        id: 'page-route-mocking-responses',
        title: 'Network Interception & Error Simulation (`page.route`)',
        subtitle: 'Testing 503 outages, timeouts, and empty states without breaking staging',
        chapterId: 'ch-pw-network',
        level: 'Beginner',
        estimatedMinutes: 13,
        summary:
          '`page.route(urlPattern, handler)` intercepts browser network requests before they leave Chromium. Use `route.fulfill()` to return synthetic 503 errors or empty arrays, and `route.abort("failed")` to test offline/network drop handling.',
        realWorldScenarioTitle: 'Untested Payment Gateway 503 Banner',
        realWorldScenarioDescription:
          'Because staging always returns `200 OK`, nobody notices the error toast is broken until a real outage hits. Mocking `503` in Playwright catches it in 1 second.',
        mentalModelAnalogy:
          '`page.route()` is a flight simulator instructor injecting engine-failure alerts on demand without damaging the real airplane.',
        underTheHoodNotes: [
          'Mock **external/third-party APIs and error edge cases**; keep core happy-path tests hitting your real staging backend so integration bugs don’t hide behind mocks!',
          'Register `page.route(...)` BEFORE `page.goto(...)` if the request fires on page load.',
          'Note `context.route(...)` intercepts across all tabs/popups in that context, while `page.route(...)` scopes to one tab.'
        ],
        keyTakeaways: [
          'Register `page.route()` before triggering the navigation or click.',
          'Use `route.fulfill({ status: 503, json: ... })` for deterministic error UI tests.',
          'Don’t over-mock your own backend on happy-path E2E tests.'
        ],
        codeSample: {
          title: 'Simulating 503 Errors & Network Drops',
          description: 'Test error handling UI cleanly with page.route().',
          language: 'typescript',
          code: `await page.route('**/api/checkout', (route) =>
  route.fulfill({ status: 503, json: { message: 'Payment gateway unavailable' } })
);
await page.getByRole('button', { name: 'Pay Now' }).click();
await expect(page.getByRole('alert')).toContainText('Payment gateway unavailable');`
        },
        quiz: [
          {
            id: 'q-rt-1',
            question: 'Why should you register `await page.route("**/api/feed", ...)` BEFORE `await page.goto("/feed")`?',
            options: [
              'Playwright throws an error otherwise',
              'Because `/api/feed` fires during initial page load; registering after `goto()` misses the request',
              'It makes CSS load faster',
              'To enable Strict Mode'
            ],
            correctIndex: 1,
            explanation: 'Interceptors must be active before the browser initiates the matching request.'
          },
          {
            id: 'q-rt-2',
            question: 'Which `route` method simulates a hard network connection failure (like `ERR_INTERNET_DISCONNECTED`)?',
            options: ['route.fulfill({ status: 200 })', 'route.abort()', 'route.continue()', 'route.fallback()'],
            correctIndex: 1,
            explanation: 'route.abort() aborts the network request at the browser layer.'
          }
        ],
        badgeReward: 'Route Interceptor',
        playgroundType: 'network'
      },
      {
        id: 'modify-responses-response-fetch',
        title: 'Modifying Real API Responses In-Flight (`route.fetch()`)',
        subtitle: 'Tweaking 1 field on a real backend response without stale mock JSONs',
        chapterId: 'ch-pw-network',
        level: 'Intermediate',
        estimatedMinutes: 13,
        summary:
          'Static mock JSON files drift out of sync with backend schemas. Calling `const res = await route.fetch()` forwards the request to your real server, lets you mutate 1 JSON field, and fulfills it back to the browser.',
        realWorldScenarioTitle: 'Maintaining 40 Stale Mock JSON Fixtures',
        realWorldScenarioDescription:
          'Every time the backend adds a required field to `/api/profile`, 40 static mock JSON files break. `route.fetch()` uses the real live payload and patches only the single flag under test!',
        mentalModelAnalogy:
          'Ordering a real meal from the kitchen (`route.fetch()`) and just sprinkling extra chili on top before serving it (`route.fulfill({ response, json })`).',
        underTheHoodNotes: [
          'Always pass `response: res` alongside `json` in `route.fulfill({ response: res, json })` so original HTTP status and headers are preserved.',
          'You can also inspect or modify outgoing headers/body with `route.continue({ headers: { ... } })`!'
        ],
        keyTakeaways: [
          'Use `route.fetch()` to patch real API payloads without maintaining full mock fixtures.',
          'Pass `{ response: res, json }` to preserve status codes and headers.',
          'Great for toggling feature flags or injecting 1 edge-case item.'
        ],
        codeSample: {
          title: 'Patching One JSON Field With route.fetch()',
          description: 'Keep real backend data while forcing one banner flag true.',
          language: 'typescript',
          code: `await page.route('**/api/features', async (route) => {
  const response = await route.fetch();
  const json = await response.json();
  json.showPromoBanner = true;
  await route.fulfill({ response, json });
});`
        },
        quiz: [
          {
            id: 'q-rf-1',
            question: 'What is the main advantage of `route.fetch()` + `route.fulfill({ response, json })` over static JSON mocks?',
            options: [
              'It runs offline without a server',
              'It hits the real backend so schemas stay live and accurate while you only override the specific field under test',
              'It disables CORS',
              'It records a HAR file'
            ],
            correctIndex: 1,
            explanation: 'Patching real responses prevents mock drift from hiding real API contract changes.'
          },
          {
            id: 'q-rf-2',
            question: 'Why pass `response` alongside `json` in `route.fulfill({ response, json })`?',
            options: [
              'To preserve the real response’s HTTP status code and headers',
              'To encrypt the JSON',
              'To abort the request',
              'To enable sharding'
            ],
            correctIndex: 0,
            explanation: 'Passing `response` inherits status and headers from the fetched server response.'
          }
        ],
        badgeReward: 'Payload Patcher',
        playgroundType: 'network'
      },
      {
        id: 'wait-for-response-race-conditions',
        title: 'Eliminating `waitForResponse` & `download` Race Conditions',
        subtitle: 'Why you MUST arm the promise BEFORE calling `click()`',
        chapterId: 'ch-pw-network',
        level: 'Intermediate',
        estimatedMinutes: 12,
        summary:
          'Writing `await btn.click(); await page.waitForResponse(...)` creates a race condition: if the API replies during `click()`, `waitForResponse` starts listening too late and hangs for 30s! Always start the promise *before* clicking.',
        realWorldScenarioTitle: 'Random 30-Second Timeouts on Fast Localhost APIs',
        realWorldScenarioDescription:
          'Tests pass in slow staging (150ms API) and time out on fast localhost (3ms API) because the response finished before `waitForResponse()` was even called!',
        mentalModelAnalogy:
          'You throw a ball and *then* tell your friend "catch!" (`race condition`). Instead, say "ready, catch!" (`const p = waitForResponse(...)`), *then* throw (`await click()`).',
        underTheHoodNotes: [
          'Applies to ALL event waiters: `page.waitForResponse()`, `page.waitForRequest()`, `page.waitForEvent("download")`, and `context.waitForEvent("page")` (popups)!',
          'Prefer web-first UI assertions (`await expect(toast).toBeVisible()`) when you don’t strictly need the raw HTTP payload.'
        ],
        keyTakeaways: [
          'Always create `const resPromise = page.waitForResponse(...)` WITHOUT `await` before clicking.',
          'Trigger `await btn.click()`, then `const res = await resPromise`.',
          'Same rule for `download` and `popup` events.'
        ],
        codeSample: {
          title: 'Race-Free Response & Download Waiting',
          description: 'Arm the listener before clicking, then await the result.',
          language: 'typescript',
          code: `const responsePromise = page.waitForResponse(
  (r) => r.url().includes('/api/orders') && r.request().method() === 'POST'
);
await page.getByRole('button', { name: 'Place Order' }).click();
const response = await responsePromise;
expect(response.status()).toBe(201);`
        },
        quiz: [
          {
            id: 'q-rc-1',
            question: 'Why does `await btn.click(); await page.waitForResponse("**/save");` frequently time out on fast servers?',
            options: [
              'Playwright blocks POST requests',
              'The HTTP response can arrive while `click()` is still completing, before `waitForResponse()` starts listening',
              'Strict Mode cancels the listener',
              'Cookies expire in 1ms'
            ],
            correctIndex: 1,
            explanation: 'Arming `waitForResponse` before `click()` guarantees the listener is active when the request fires.'
          },
          {
            id: 'q-rc-2',
            question: 'Which other Playwright methods follow the exact same "arm before click" rule?',
            options: [
              'getByRole and getByLabel',
              '`waitForEvent("download")` and `waitForEvent("popup")`',
              'toBeVisible and toHaveText',
              'storageState'
            ],
            correctIndex: 1,
            explanation: 'All event-waiting APIs must be started prior to the triggering action.'
          }
        ],
        badgeReward: 'Race Eliminator',
        playgroundType: 'network'
      },
      {
        id: 'har-record-replay-deterministic',
        title: 'HAR Record & Replay (`routeFromHAR`) for Third-Party APIs',
        subtitle: 'Turning flaky external SaaS dependencies into 5ms deterministic replays',
        chapterId: 'ch-pw-network',
        level: 'Intermediate',
        estimatedMinutes: 13,
        summary:
          'When your app calls rate-limited third-party APIs (Stripe, Maps, Analytics), `page.routeFromHAR()` records real traffic into a `.har` file locally (`update: true`) and replays it deterministically in CI (`update: false`).',
        realWorldScenarioTitle: 'External Currency API 429 Breaks All Nightly Builds',
        realWorldScenarioDescription:
          'CI runners share an IP and get rate-limited (`429`) by an external FX rates API. Recording `fx.har` once eliminates 100% of external 429 flakes.',
        mentalModelAnalogy:
          'Recording a live concert on tape (`update: true`) so you can replay the exact acoustics anytime offline (`update: false`).',
        underTheHoodNotes: [
          'Scope `url: "**/api/external/**"` in `routeFromHAR()` so your own app’s APIs still hit your real test server!',
          'Use `updateContent: "embed"` or keep binary/JSON bodies clean, and ALWAYS scrub auth tokens/API keys before committing `.har` files to Git.'
        ],
        keyTakeaways: [
          'Scope `routeFromHAR` to external/noisy URLs with `url:`.',
          'Flip `update: false` in CI so missing routes fail loudly instead of hitting the internet.',
          'Scrub Authorization headers from `.har` files before committing.'
        ],
        codeSample: {
          title: 'Scoped HAR Replay',
          description: 'Replay third-party API calls offline while hitting real local APIs.',
          language: 'typescript',
          code: `await page.routeFromHAR('tests/hars/fx-rates.har', {
  url: '**/api.exchangerate.host/**',
  update: false, // Fail if unmatched in CI, never hit live SaaS!
});`
        },
        quiz: [
          {
            id: 'q-har-1',
            question: 'Why should `routeFromHAR` be scoped with a `url:` pattern (e.g. `**/external/**`)?',
            options: [
              'HAR files only store 1 URL',
              'So only flaky third-party APIs are replayed while your own app assets/APIs still hit your real server',
              'To disable caching',
              'Because Playwright requires regexes'
            ],
            correctIndex: 1,
            explanation: 'Scoping `url:` avoids accidentally freezing your own app’s evolving endpoints.'
          },
          {
            id: 'q-har-2',
            question: 'What should `update` be set to in CI when using `routeFromHAR()`?',
            options: ['true', 'false (so CI replays deterministically from the committed HAR)', 'auto', 'strict'],
            correctIndex: 1,
            explanation: 'update: true is for recording locally; CI should run with update: false.'
          }
        ],
        badgeReward: 'Time-Machine QA',
        playgroundType: 'network'
      },
      {
        id: 'websockets-graphql-error-simulation',
        title: 'GraphQL `operationName` Mocking & `routeWebSocket`',
        subtitle: 'Multiplexing `/graphql` mocks cleanly and testing live WebSocket frames',
        chapterId: 'ch-pw-network',
        level: 'Advanced',
        estimatedMinutes: 14,
        summary:
          'Unlike REST, GraphQL sends every query/mutation to `/graphql`. Inspect `route.request().postDataJSON().operationName` and call `route.fallback()` for everything else. For live WebSockets, use `page.routeWebSocket()` (Playwright 1.48+)!',
        realWorldScenarioTitle: 'Mocking `/graphql` Breaks All 12 Other Queries on the Page',
        realWorldScenarioDescription:
          'A naive `page.route("**/graphql", ...)` intercepts `GetUser`, `GetCart`, and `GetNotifications` indiscriminately. Filtering on `operationName` + `route.fallback()` fixes it.',
        mentalModelAnalogy:
          'A mailroom sorting envelopes by `operationName` inside `/graphql` instead of throwing away every letter addressed to the building.',
        underTheHoodNotes: [
          'Use `route.fallback()` (not `route.continue()`) when handing off to other registered `page.route` handlers or the network.',
          '`page.routeWebSocket("**/ws", ws => { ... })` lets you intercept, modify, or push synthetic WebSocket frames cleanly.',
          'Test offline/reconnect UX anytime with `await context.setOffline(true)`!'
        ],
        keyTakeaways: [
          'Always filter `/graphql` routes by `postDataJSON().operationName` + `route.fallback()`.',
          'Use `page.routeWebSocket()` to test real-time WS feeds deterministically.',
          'Test PWA/offline recovery with `context.setOffline(true)`.'
        ],
        codeSample: {
          title: 'Targeted GraphQL Mock + WebSocket Mock',
          description: 'Mock one GraphQL operation and simulate a live WebSocket push.',
          language: 'typescript',
          code: `await page.route('**/graphql', async (route) => {
  const body = route.request().postDataJSON();
  if (body?.operationName === 'GetNotifications') {
    return route.fulfill({ json: { data: { notifications: [] } } });
  }
  return route.fallback();
});

await page.routeWebSocket('**/ws/ticker', (ws) => {
  ws.send(JSON.stringify({ symbol: 'AAPL', price: 245.5 }));
});`
        },
        quiz: [
          {
            id: 'q-gql-1',
            question: 'How do you mock ONLY the `GetCart` GraphQL query without breaking other queries hitting `/graphql`?',
            options: [
              'Use `route.abort()`',
              'Check `route.request().postDataJSON().operationName === "GetCart"` and call `route.fallback()` for all others',
              'Change the GraphQL URL',
              'Disable Strict Mode'
            ],
            correctIndex: 1,
            explanation: 'Checking `operationName` + `route.fallback()` lets unmatched GraphQL operations proceed normally.'
          },
          {
            id: 'q-gql-2',
            question: 'Which Playwright API lets you intercept and push synthetic WebSocket messages?',
            options: ['page.route()', 'page.routeWebSocket()', 'page.waitForResponse()', 'request.post()'],
            correctIndex: 1,
            explanation: 'page.routeWebSocket() (Playwright 1.48+) provides native WebSocket interception and mocking.'
          }
        ],
        badgeReward: 'Socket & GraphQL Pro',
        playgroundType: 'network'
      }
    ]
  },
  {
    id: 'ch-pw-ci',
    number: 5,
    title: 'Trace Viewer, Video Recording & CI Sharding',
    subtitle: 'Flight-recorder traces, squashing flakes, workers, `--shard` & Axe a11y',
    description:
      'Debug CI failures in seconds with Trace Viewer (`on-first-retry`), eliminate flaky tests at the root, scale with `fullyParallel` + `--shard=i/N` + `merge-reports`, and add API + Axe accessibility checks.',
    level: 'Advanced',
    iconName: 'Activity',
    color: '#10b981',
    gradient: 'from-emerald-500 to-cyan-600',
    topics: [
      {
        id: 'trace-viewer-on-first-retry',
        title: 'Trace Viewer Forensics & `trace: "on-first-retry"`',
        subtitle: 'Time-traveling through failed CI runs with DOM, Network & Console snapshots',
        chapterId: 'ch-pw-ci',
        level: 'Beginner',
        estimatedMinutes: 13,
        summary:
          'Playwright’s **Trace Viewer** records every action’s before/after DOM snapshot, network waterfall, console logs, and source line into `trace.zip`. Setting `trace: "on-first-retry"` gives zero overhead on passing runs and full flight-recorder diagnostics on any retry.',
        realWorldScenarioTitle: 'Mystery `Timeout 30000ms` Only in GitHub Actions',
        realWorldScenarioDescription:
          'A button click times out in CI. Opening `trace.zip` immediately reveals an unexpected cookie consent modal covering the button!',
        mentalModelAnalogy:
          'Screenshots are a photo of a car crash; Trace Viewer is an interactive 60fps dashcam where you can inspect the DOM and network requests at every millisecond.',
        underTheHoodNotes: [
          'Always upload `playwright-report/` (which embeds trace links) using `if: failure()` or `if: always()` in GitHub Actions.',
          'Open traces locally with `npx playwright show-trace trace.zip` or drag-and-drop into `trace.playwright.dev` (runs locally in browser).',
          'Avoid `video: "on"` for every passing test — `trace: "on-first-retry"` + `screenshot: "only-on-failure"` is faster and richer.'
        ],
        keyTakeaways: [
          'Set `trace: "on-first-retry"` in `playwright.config.ts`.',
          'Upload `playwright-report/` on `if: always()` / `if: failure()` in CI.',
          'Inspect DOM + Network + Console together in Trace Viewer.'
        ],
        codeSample: {
          title: 'playwright.config.ts — CI Observability Config',
          description: 'Capture full traces on retry with minimal overhead.',
          language: 'typescript',
          code: `export default defineConfig({
  retries: process.env.CI ? 2 : 0,
  use: {
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
  },
});`
        },
        quiz: [
          {
            id: 'q-tr-1',
            question: 'Why is `trace: "on-first-retry"` the recommended default for CI?',
            options: [
              'It disables retries',
              'Passing tests run at full speed with zero trace overhead, while any flaky/failing test automatically records a full trace on retry',
              'It skips screenshots',
              'It runs tests sequentially'
            ],
            correctIndex: 1,
            explanation: 'on-first-retry gives rich diagnostics only when needed without slowing down healthy runs.'
          },
          {
            id: 'q-tr-2',
            question: 'What does Playwright Trace Viewer let you inspect?',
            options: [
              'Only stdout text',
              'Interactive before/after DOM snapshots, action targets, network requests, console logs, and test source lines',
              'Only MP4 video',
              'Only Git diffs'
            ],
            correctIndex: 1,
            explanation: 'Trace Viewer captures full interactive DOM snapshots alongside network and console telemetry.'
          }
        ],
        badgeReward: 'Trace Detective',
        playgroundType: 'traces'
      },
      {
        id: 'flaky-test-quarantine-anti-patterns',
        title: 'Root-Causing Flaky Tests (`--repeat-each`, Clocks & Isolation)',
        subtitle: 'Why `retries: 5` hides bugs, and how to squash flakes permanently',
        chapterId: 'ch-pw-ci',
        level: 'Intermediate',
        estimatedMinutes: 14,
        summary:
          'Flaky tests usually stem from 4 root causes: shared mutable test data across workers, missing web-first assertions, unmocked clocks/timezones (`timezoneId: "UTC"`), or `waitForResponse` race conditions. Stress-test fixes locally with `--repeat-each=20`!',
        realWorldScenarioTitle: 'Tests Fail Every Day Between 6 PM and Midnight PST',
        realWorldScenarioDescription:
          'A date-picker test compares `new Date().toLocaleDateString()` locally against a UTC CI runner! Pinning `timezoneId: "UTC"` and `page.clock.setFixedTime(...)` eliminates it forever.',
        mentalModelAnalogy:
          'Cranking `retries: 5` is turning up the radio so you don’t hear the engine knocking. `--repeat-each=20` puts the car on a dyno until the knock is fixed.',
        underTheHoodNotes: [
          'Generate unique names/emails per test (`crypto.randomUUID()`) so parallel tests never edit or delete the same record.',
          'Use Playwright’s Clock API (`page.clock.install()`, `page.clock.setFixedTime(...)`, and `page.clock.fastForward("30:00")`) to replace fragile `Date.now()` checks and timer waits.',
          'Run `npx playwright test my.spec.ts --repeat-each=20` to verify a flake is truly dead before merging.'
        ],
        keyTakeaways: [
          'Never hide systemic flakiness behind high `retries`.',
          'Isolate test entities with unique IDs per test and control time via `page.clock.install()` / `fastForward()` / `setFixedTime()`.',
          'Reproduce and verify flake fixes with `--repeat-each=20`.'
        ],
        codeSample: {
          title: 'Deterministic Time (page.clock) & Stress-Testing Flakes',
          description: 'Install fake browser clock, fast-forward timers, and stress-test locally.',
          language: 'typescript',
          code: `test('session timeout & due date are 100% deterministic', async ({ page }) => {
  await page.clock.install({ time: new Date('2026-06-15T12:00:00Z') });
  await page.goto('/invoices/new');
  await expect(page.getByTestId('due-date')).toHaveText('2026-07-15');

  // Fast-forward 30 minutes without sleeping 30 minutes!
  await page.clock.fastForward('30:00');
  await expect(page.getByText('Session expired')).toBeVisible();
});
// Verify zero flakes locally:
// npx playwright test invoices.spec.ts --repeat-each=20`
        },
        quiz: [
          {
            id: 'q-flk-1',
            question: 'Which CLI flag helps you reproduce and verify a flaky test fix locally by running it 20 times in a row?',
            options: ['--shard=20', '--repeat-each=20', '--retries=20', '--headed'],
            correctIndex: 1,
            explanation: '--repeat-each=N runs each matched test N times to expose intermittent race conditions.'
          },
          {
            id: 'q-flk-2',
            question: 'How do you prevent date/timezone flakes between developer laptops and UTC CI runners?',
            options: [
              'Use `waitForTimeout`',
              'Set `timezoneId: "UTC"` in config and use `page.clock.setFixedTime(...)` for time-sensitive tests',
              'Run tests only at noon',
              'Disable assertions'
            ],
            correctIndex: 1,
            explanation: 'Pinning timezoneId and browser clock makes date formatting 100% deterministic everywhere.'
          }
        ],
        badgeReward: 'Flake Terminator',
        playgroundType: 'traces'
      },
      {
        id: 'parallel-workers-fullyparallel',
        title: 'Workers, `fullyParallel` & Safe Serial Opt-Ins',
        subtitle: 'Balancing tests evenly across CPU cores without idle-worker bottlenecks',
        chapterId: 'ch-pw-ci',
        level: 'Intermediate',
        estimatedMinutes: 12,
        summary:
          'By default, Playwright runs *files* in parallel and tests *inside* a file sequentially. Setting `fullyParallel: true` distributes individual `test()` blocks across all workers so one large spec file never bottlenecks the whole suite.',
        realWorldScenarioTitle: 'One 40-Test File Keeps 3 CPU Cores Idle for 6 Minutes',
        realWorldScenarioDescription:
          'With `fullyParallel: false`, 3 workers finish early and sit idle while worker #4 grinds through a huge `checkout.spec.ts`. Flipping `fullyParallel: true` cuts runtime in half!',
        mentalModelAnalogy:
          'Assigning 1 cashier per shopping cart (`file-level`) vs letting 4 cashiers scan items from a shared queue (`fullyParallel`).',
        underTheHoodNotes: [
          'Keep `fullyParallel: true` as your default in `playwright.config.ts`, and tag tests natively with `{ tag: "@smoke" }` or `{ tag: ["@smoke", "@checkout"] }`.',
          'Run fast PR checks with `npx playwright test --grep @smoke` and full nightly suites with `--grep-invert @slow`.',
          'For rare intentionally sequential workflows, opt just that `describe` block in with `test.describe.configure({ mode: "serial" })`, and set `forbidOnly: !!process.env.CI`!'
        ],
        keyTakeaways: [
          'Enable `fullyParallel: true` for even worker load balancing.',
          'Tag critical flows with `{ tag: "@smoke" }` and filter with `--grep` / `--grep-invert`.',
          'Always set `forbidOnly: !!process.env.CI` in `playwright.config.ts`.'
        ],
        codeSample: {
          title: 'Parallel Config, Tagging (@smoke) & forbidOnly Guard',
          description: 'Maximize worker utilization, filter suites by tag, and block test.only in CI.',
          language: 'typescript',
          code: `export default defineConfig({
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  workers: process.env.CI ? 4 : undefined,
});

// Native object-literal tagging -> run via: npx playwright test --grep @smoke
test('checkout completes', { tag: ['@smoke', '@regression'] }, async ({ page }) => {
  await page.goto('/checkout');
});`
        },
        quiz: [
          {
            id: 'q-par-1',
            question: 'What does `forbidOnly: !!process.env.CI` prevent?',
            options: [
              'Running tests in parallel',
              'Accidentally merging a `test.only(...)` that skips 99% of your test suite in CI',
              'Trace recording',
              'Headless mode'
            ],
            correctIndex: 1,
            explanation: 'forbidOnly fails the CI build immediately if `test.only` or `describe.only` was left in code.'
          },
          {
            id: 'q-par-2',
            question: 'What does `fullyParallel: true` change compared to Playwright’s file-level default?',
            options: [
              'Runs all tests in 1 browser tab',
              'Allows individual `test()` blocks within the same file to run concurrently across workers',
              'Disables fixtures',
              'Runs tests twice'
            ],
            correctIndex: 1,
            explanation: 'fullyParallel schedules individual tests across all available workers for better load balance.'
          }
        ],
        badgeReward: 'Parallel Tuner',
        playgroundType: 'traces'
      },
      {
        id: 'ci-sharding-blob-merge-reports',
        title: 'CI Sharding (`--shard`) & Merging Blob Reports',
        subtitle: 'Turning a 20-minute E2E suite into a 5-minute parallel GitHub Actions check',
        chapterId: 'ch-pw-ci',
        level: 'Advanced',
        estimatedMinutes: 14,
        summary:
          'When one CI VM’s CPU/RAM maxes out, Playwright **Sharding** (`--shard=1/4` .. `--shard=4/4`) splits tests across 4 parallel CI runners. Each shard emits a `blob` report, and a final job stitches them into one unified HTML report via `merge-reports`!',
        realWorldScenarioTitle: '22-Minute E2E Bottleneck Blocking Every PR',
        realWorldScenarioDescription:
          'Running 400 browser tests on a single 2-vCPU GitHub runner takes 22 minutes. Sharding across 4 matrix runners drops PR feedback to 5.5 minutes.',
        mentalModelAnalogy:
          'Splitting a 400-page book across 4 proofreaders (`--shard=1/4..4/4`), then stapling their notes into one master summary (`merge-reports`).',
        underTheHoodNotes: [
          'Use `reporter: process.env.CI ? [["blob"]] : [["html"]]` on sharded runs so each shard outputs a compact `.zip` in `blob-report/`.',
          'Set `if: ${{ !cancelled() }}` on the `merge-reports` job so you still get the unified HTML report even when a shard has test failures!',
          'Run CI jobs inside the official `mcr.microsoft.com/playwright` Linux Docker image so visual screenshot diffs (`toHaveScreenshot`) never fail from macOS vs. Linux font-rendering mismatches.'
        ],
        keyTakeaways: [
          'Scale beyond 1 CI runner with `--shard=${{ matrix.shard }}/4`.',
          'Use `blob` reporter + `npx playwright merge-reports --reporter html` with `if: ${{ !cancelled() }}`.',
          'Use `mcr.microsoft.com/playwright` Docker container in CI for consistent fonts and browser binaries.'
        ],
        codeSample: {
          title: 'GitHub Actions Sharded Playwright Pipeline',
          description: 'Run 4 parallel shards and merge into one HTML report.',
          language: 'yaml',
          code: `strategy:
  fail-fast: false
  matrix:
    shard: [1, 2, 3, 4]
steps:
  - uses: actions/checkout@v4
  - run: npx playwright test --shard=\${{ matrix.shard }}/4
  - uses: actions/upload-artifact@v4
    if: \${{ !cancelled() }}
    with: { name: blob-report-\${{ matrix.shard }}, path: blob-report/ }`
        },
        quiz: [
          {
            id: 'q-shd-1',
            question: 'Why must the `merge-reports` job in GitHub Actions use `if: ${{ !cancelled() }}` instead of default `success()`?',
            options: [
              'To run faster',
              'So the unified HTML report & traces are still generated even when one of the shards had a failing test',
              'To skip uploading artifacts',
              'Because blob reports require cancellation'
            ],
            correctIndex: 1,
            explanation: 'If a shard fails, you need the merged HTML report most of all to debug the failure!'
          },
          {
            id: 'q-shd-2',
            question: 'Which Playwright reporter format is designed to be combined across CI shards using `npx playwright merge-reports`?',
            options: ['json', 'blob', 'list', 'junit'],
            correctIndex: 1,
            explanation: 'The `blob` reporter captures sharded results and traces for lossless merging into HTML.'
          }
        ],
        badgeReward: 'Shard Orchestrator',
        playgroundType: 'traces'
      },
      {
        id: 'api-testing-a11y-axe-playwright',
        title: 'API Testing (`request`) & Automated Accessibility (`@axe-core/playwright`)',
        subtitle: 'Catching REST regressions and WCAG 2.1 AA violations in the same suite',
        chapterId: 'ch-pw-ci',
        level: 'Intermediate',
        estimatedMinutes: 13,
        summary:
          'Playwright isn’t just for clicks: its `request` fixture runs fast headless REST/GraphQL contract tests, and `@axe-core/playwright` scans rendered pages for WCAG color-contrast, missing labels, and ARIA violations automatically.',
        realWorldScenarioTitle: 'Missing `<label>` & Low-Contrast Button Ships to Prod',
        realWorldScenarioDescription:
          'A redesigned modal ships with unlabelled icon buttons and unreadable gray-on-gray text. Adding a 3-line `AxeBuilder` scan catches WCAG violations on every PR!',
        mentalModelAnalogy:
          'Your E2E test suite becomes a full-stack quality inspector: checking UI behavior, backend API contracts (`request`), AND wheelchair ramps/braille signs (`AxeBuilder`).',
        underTheHoodNotes: [
          'Use `withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])` in `AxeBuilder` for standard compliance.',
          'Combine UI + API in one test: click "Create Invoice" in browser, then assert `await request.get("/api/invoices/...")` matches in the backend!',
          'Use `testInfo.attach("accessibility-scan-results", { body: JSON.stringify(results.violations), contentType: "application/json" })` for clean debugging.'
        ],
        keyTakeaways: [
          'Use `request` fixture for fast API contract checks and UI+API cross-verification.',
          'Run `AxeBuilder` accessibility scans on key pages/modals in CI.',
          'Verify zero `wcag2a` / `wcag2aa` violations on every PR.'
        ],
        codeSample: {
          title: 'Automated WCAG Accessibility Scan + API Check',
          description: 'Run AxeBuilder on a rendered page and verify API state.',
          language: 'typescript',
          code: `import AxeBuilder from '@axe-core/playwright';

test('checkout has zero WCAG AA violations', async ({ page }) => {
  await page.goto('/checkout');
  const results = await new AxeBuilder({ page })
    .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
    .analyze();
  expect(results.violations).toEqual([]);
});`
        },
        quiz: [
          {
            id: 'q-a11y-1',
            question: 'What does `new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa"]).analyze()` check?',
            options: [
              'Database indexes',
              'Automated WCAG accessibility rules (color contrast, missing form labels, ARIA attributes, heading order)',
              'Bundle gzip size',
              'Docker layers'
            ],
            correctIndex: 1,
            explanation: 'axe-core evaluates rendered DOM nodes against WCAG accessibility standards.'
          },
          {
            id: 'q-a11y-2',
            question: 'How can you verify in an E2E test that clicking "Save" actually persisted the record on the backend?',
            options: [
              'Use `waitForTimeout`',
              'Use Playwright’s `request` fixture (`await request.get(...)`) to verify the backend API state directly',
              'Check `localStorage` only',
              'Take a screenshot'
            ],
            correctIndex: 1,
            explanation: 'Combining browser actions with `request` API assertions verifies true end-to-end persistence.'
          }
        ],
        badgeReward: 'Full-Stack QA Master',
        playgroundType: 'traces'
      }
    ]
  }
];

export function getAllTopics(): Topic[] {
  return chapters.flatMap((chapter) => chapter.topics);
}

export function getTopicById(topicId: string): Topic | undefined {
  return getAllTopics().find((topic) => topic.id === topicId);
}
