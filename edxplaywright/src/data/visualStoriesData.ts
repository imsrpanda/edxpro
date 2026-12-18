import { VisualStory } from '../types';

export const visualStories: Record<string, VisualStory> = {
  // ==================== CHAPTER 1: CORE & LOCATORS ====================
  'browser-context-page-isolation': {
    title: 'Browser vs Context vs Page: Incognito Profiles in 5ms 🕵️',
    emoji: '🕵️',
    tagline: 'Why Playwright launches 1 Browser and isolates every test in a fresh incognito BrowserContext.',
    storyScenario: 'In legacy tools, launching a fresh Chrome window per test took 4 seconds each — 500 tests wasted 33 minutes just booting browsers! Playwright boots Chromium once and spins up isolated `BrowserContext` incognito profiles in ~5ms!',
    theProblemWithoutIt: {
      codeSnippet: `// ❌ Sharing one global browser session across tests:
// Test 1 logs in as Admin -> Test 2 inherits Admin cookies and passes by accident!`,
      description: 'Shared cookies/localStorage cause order-dependent tests that pass locally and fail randomly in parallel.'
    },
    theSolution: {
      codeSnippet: `// ✅ Each test gets its own isolated BrowserContext:
const adminCtx = await browser.newContext();
const guestCtx = await browser.newContext(); // Zero shared cookies or storage!`,
      description: 'Every Playwright `test()` automatically receives an isolated `BrowserContext` (separate cookies, localStorage, IndexedDB, cache).'
    },
    visualSteps: [
      { label: 'Browser (1 Process)', sublabel: 'Launched once per worker (~200ms)', accent: 'cyan' },
      { label: 'BrowserContext (~5ms)', sublabel: 'Fresh incognito profile per test', accent: 'emerald' },
      { label: 'Page (Tab)', sublabel: 'Your app tab inside that isolated context', accent: 'purple' }
    ],
    realLifeExamples: [
      { icon: '🧪', title: 'Zero Flaky Bleed', desc: 'Test 1 cannot pollute Test 2’s localStorage or cookies.' },
      { icon: '📱', title: 'Per-Context Emulation', desc: 'Give one context `iPhone 15` viewport and another `de-DE` locale.' }
    ],
    teachingTakeaway: 'Playwright shares 1 Browser process per worker while giving every test a clean, 5ms incognito `BrowserContext`.'
  },
  'role-locators-strict-mode': {
    title: 'The CSS Selector `.btn.mt-4 > div:nth-child(3)` That Broke Every Friday 💔',
    emoji: '💔',
    tagline: 'User-facing `getByRole` locators + Strict Mode catching duplicate buttons.',
    storyScenario: 'A Tailwind refactor changes `mt-4` to `mt-6` and wraps a `<span>` inside a `<div>`. Forty-seven brittle CSS/XPath tests explode overnight! Switching to `page.getByRole("button", { name: "Checkout" })` survives every CSS refactor.',
    theProblemWithoutIt: {
      codeSnippet: `await page.locator('.flex > div:nth-child(2) > button.bg-blue-500').click(); // ❌ Fragile!`,
      description: 'Implementation-detail CSS/XPath selectors break whenever styling or DOM nesting changes.'
    },
    theSolution: {
      codeSnippet: `await page.getByRole('button', { name: 'Checkout' }).click(); // ✅ Accessible & resilient!`,
      description: '`getByRole`, `getByLabel`, `getByText`, and `getByTestId` test the app the way real users and screen readers see it — and Strict Mode fails loudly if 2 elements match!'
    },
    visualSteps: [
      { label: '1. getByRole / getByLabel', sublabel: 'Tests real accessibility & semantics first', accent: 'emerald' },
      { label: '2. getByTestId', sublabel: 'Fallback when text is dynamic/ambiguous', accent: 'cyan' },
      { label: 'Strict Mode', sublabel: 'Throws immediately if locator matches > 1 node', accent: 'amber' }
    ],
    realLifeExamples: [
      { icon: '♿', title: 'Free A11y Audit', desc: 'If `getByRole("button", { name: "Save" })` fails, screen readers can’t use your button either!' },
      { icon: '🛑', title: 'No Silent .first()', desc: 'Strict Mode prevents clicking the wrong hidden duplicate button.' }
    ],
    teachingTakeaway: 'Prefer user-facing locators (`getByRole`, `getByLabel`) over CSS/XPath, and embrace Strict Mode.'
  },
  'auto-waiting-actionability-checks': {
    title: 'Banning `waitForTimeout(5000)` Forever ⏱️',
    emoji: '⏱️',
    tagline: 'How Playwright’s 5 Actionability Checks (Visible, Stable, Enabled) kill sleep() flakiness.',
    storyScenario: 'A dev adds `await page.waitForTimeout(3000)` before clicking Submit. On a fast laptop it wastes 3s; on a busy CI runner the spinner takes 3.2s and the test fails anyway!',
    theProblemWithoutIt: {
      codeSnippet: `await page.waitForTimeout(3000); // ❌ Slow on fast machines, flaky on slow CI!
await page.click('#submit');`,
      description: 'Hardcoded sleeps waste hours in CI and still flake whenever network or CPU slows down.'
    },
    theSolution: {
      codeSnippet: `await page.getByRole('button', { name: 'Submit' }).click();
// ✅ Automatically waits until: Attached, Visible, Stable (no animation),
//    Receives Events (not covered by modal), and Enabled!`,
      description: 'Every Playwright action runs built-in actionability checks in a tight retry loop and clicks the exact millisecond the button is ready.'
    },
    visualSteps: [
      { label: 'Visible & Attached', sublabel: 'In DOM with non-zero bounding box', accent: 'cyan' },
      { label: 'Stable', sublabel: 'Bounding box unchanged across 2 frames', accent: 'purple' },
      { label: 'Enabled & Hit-Target', sublabel: 'Not disabled and not covered by overlay', accent: 'emerald' }
    ],
    realLifeExamples: [
      { icon: '🎭', title: 'Animated Modals', desc: 'Playwright waits for slide-in CSS animations to finish (`Stable`) before clicking!' },
      { icon: '🚫', title: 'Zero Sleep Rule', desc: 'ESLint `playwright/no-wait-for-timeout` bans `waitForTimeout` in PRs.' }
    ],
    teachingTakeaway: 'Never use `waitForTimeout`; let Playwright’s actionability checks and web-first assertions wait deterministically.'
  },
  'web-first-assertions-tobevisible': {
    title: 'The `expect(await loc.isVisible()).toBe(true)` Trap 💣',
    emoji: '💣',
    tagline: 'Why `isVisible()` checks once and fails, while `expect(loc).toBeVisible()` auto-retries.',
    storyScenario: 'A dev writes `expect(await toast.isVisible()).toBe(true)`. Because `isVisible()` returns a boolean *immediately* before the API response arrives 80ms later, the test flakes constantly!',
    theProblemWithoutIt: {
      codeSnippet: `// ❌ INSTANT SNAPSHOT (ZERO RETRIES!):
expect(await page.getByText('Saved!').isVisible()).toBe(true);`,
      description: 'Evaluating `.isVisible()` or `.textContent()` before `expect()` freezes a single instant boolean with no auto-waiting!'
    },
    theSolution: {
      codeSnippet: `// ✅ WEB-FIRST ASSERTION (AUTO-RETRIES UNTIL TIMEOUT!):
await expect(page.getByText('Saved!')).toBeVisible();`,
      description: 'Web-first `await expect(locator)...` assertions poll the DOM smoothly until the condition becomes true (default 5s) or fail with a clear diff.'
    },
    visualSteps: [
      { label: 'expect(boolean)', sublabel: 'Evaluated ONCE immediately -> flaky!', accent: 'rose' },
      { label: 'await expect(locator)', sublabel: 'Auto-retries smoothly until condition passes', accent: 'emerald' },
      { label: 'expect.poll()', sublabel: 'Retry custom async API/DB checks cleanly', accent: 'cyan' }
    ],
    realLifeExamples: [
      { icon: '📝', title: 'Text & URL', desc: '`await expect(page).toHaveURL(/dashboard/)` and `toHaveText(...)`.' },
      { icon: '🔄', title: 'Async Polling', desc: 'Use `await expect.poll(() => api.status()).toBe("DONE")` for background jobs.' }
    ],
    teachingTakeaway: 'Always `await expect(locator).toBeVisible()` (web-first assertions); never `expect(await locator.isVisible()).toBe(true)`.'
  },
  'chaining-filtering-iframes-shadow': {
    title: 'Clicking "Delete" on Row #3 (Without Clicking Row #1) 🎯',
    emoji: '🎯',
    tagline: 'Locator chaining, `.filter({ hasText })`, Stripe `frameLocator`, and Shadow DOM.',
    storyScenario: 'A table has 10 rows, each with a `"Delete"` button. `page.getByRole("button", { name: "Delete" })` throws a Strict Mode error (10 matches!). Using `.filter({ hasText: "Alice" })` targets the exact row cleanly.',
    theProblemWithoutIt: {
      codeSnippet: `await page.getByRole('button', { name: 'Delete' }).nth(2).click(); // ❌ Breaks if sorted!`,
      description: 'Hardcoded `.nth(2)` indices break the moment table sorting or pagination changes.'
    },
    theSolution: {
      codeSnippet: `const aliceRow = page.getByRole('row').filter({ hasText: 'Alice' });
await aliceRow.getByRole('button', { name: 'Delete' }).click();`,
      description: 'Chain locators and `.filter({ hasText / has })` for rock-solid scoping, and use `frameLocator()` for Stripe/payment iframes (Shadow DOM pierces automatically!).'
    },
    visualSteps: [
      { label: 'Scope to Container', sublabel: 'getByRole("row").filter({ hasText: "Alice" })', accent: 'cyan' },
      { label: 'Chain Child Action', sublabel: '.getByRole("button", { name: "Delete" })', accent: 'emerald' },
      { label: 'frameLocator()', sublabel: 'Cleanly pierces Stripe/OAuth iframes', accent: 'purple' }
    ],
    realLifeExamples: [
      { icon: '💳', title: 'Stripe Elements', desc: '`page.frameLocator("iframe[title*=card]").getByLabel("Card number")`' },
      { icon: '👻', title: 'Shadow DOM', desc: 'Playwright locators pierce open Shadow DOM automatically — zero extra syntax!' }
    ],
    teachingTakeaway: 'Scope locators with `.filter({ hasText / has })` instead of `.nth()`, and use `frameLocator()` for iframes.'
  },

  // ==================== CHAPTER 2: POM & FIXTURES ====================
  'page-object-model-boundaries': {
    title: 'Page Object Model (POM) Without Turning Tests Into Java Enterprise Soup 🍲',
    emoji: '🍲',
    tagline: 'Keep locators & actions inside Page Objects, and keep `expect()` assertions inside tests.',
    storyScenario: 'A team builds a 900-line `BasePage` inheritance hierarchy with `assertUserLoggedInAndCheckTitle()` hidden inside helper methods. When a test fails, the stack trace points inside 4 layers of helpers!',
    theProblemWithoutIt: {
      codeSnippet: `// ❌ Assertions buried deep inside Page Objects + raw selectors in tests`,
      description: 'Mixing assertions into Page Objects hides *what* a test is verifying and breaks trace readability.'
    },
    theSolution: {
      codeSnippet: `// ✅ Clean POM: Locators + User-Intent Actions in POM; expect() in test!
export class LoginPage {
  readonly email = this.page.getByLabel('Email');
  async signIn(e: string, p: string) { ... }
}
// In test: await expect(page).toHaveURL('/dashboard');`,
      description: 'Store `Locator` properties and domain actions (`loginPage.signIn()`) in thin, composition-based Page Objects; keep `expect()` assertions visible in the test file.'
    },
    visualSteps: [
      { label: 'Thin Page Object', sublabel: 'Locators + domain actions (`addToCart`)', accent: 'cyan' },
      { label: 'Composition > Inheritance', sublabel: 'Attach `navbar` component, avoid `BasePage`', accent: 'purple' },
      { label: 'Assertions in Spec', sublabel: 'Readable Given-When-Then in `*.spec.ts`', accent: 'emerald' }
    ],
    realLifeExamples: [
      { icon: '🧩', title: 'Component Objects', desc: 'Reuse a `NavbarComponent` across `HomePage` and `SettingsPage`.' },
      { icon: '📖', title: 'Readable Failures', desc: 'Seeing `expect(...)` directly in the spec makes PRs self-documenting.' }
    ],
    teachingTakeaway: 'Keep Page Objects thin (locators + user actions, composition over inheritance) and keep `expect()` assertions in the test spec.'
  },
  'custom-test-extend-fixtures': {
    title: 'Ditching `beforeEach` Boilerplate With `test.extend()` Fixtures 🧩',
    emoji: '🧩',
    tagline: 'Playwright’s dependency-injection superpowers for Page Objects and seeded test data.',
    storyScenario: 'Every spec file has 25 lines of `let loginPage; let db; beforeEach(async ({ page }) => { ... })` AND forgets to delete seeded test users when a test fails early!',
    theProblemWithoutIt: {
      codeSnippet: `let checkoutPage: CheckoutPage;
test.beforeEach(async ({ page }) => { checkoutPage = new CheckoutPage(page); }); // ❌`,
      description: '`beforeEach`/`afterEach` forces mutable `let` variables, runs even for tests that don’t need it, and mixes setup with teardown.'
    },
    theSolution: {
      codeSnippet: `export const test = base.extend<{ checkoutPage: CheckoutPage }>({
  checkoutPage: async ({ page }, use) => {
    const cp = new CheckoutPage(page);
    await use(cp); // Runs the test!
    // Guaranteed cleanup runs right here even if test fails!
  },
});`,
      description: '`test.extend()` lazy-initializes only what each test requests, injects typed Page Objects cleanly, and guarantees post-`use()` teardown.'
    },
    visualSteps: [
      { label: 'Lazy Dependency Injection', sublabel: 'Runs only if test asks for `{ checkoutPage }`', accent: 'cyan' },
      { label: 'await use(value)', sublabel: 'Hands initialized fixture to the test', accent: 'purple' },
      { label: 'Guaranteed Teardown', sublabel: 'Code after `use()` runs even on failure', accent: 'emerald' }
    ],
    realLifeExamples: [
      { icon: '🧹', title: 'Auto-Seed & Cleanup', desc: 'Create a temporary project via API before `use(project)`, delete it after `use()`.' },
      { icon: '🔗', title: 'Merge Fixtures', desc: 'Use `mergeTests(authTest, dbTest)` to compose fixture modules cleanly.' }
    ],
    teachingTakeaway: 'Replace `beforeEach`/`afterEach` boilerplate with lazy, self-cleaning `test.extend()` fixtures.'
  },
  'worker-scoped-vs-test-fixtures': {
    title: 'Test-Scoped vs Worker-Scoped Fixtures: Stop Seeding 10,000 Rows 50 Times ⚡',
    emoji: '⚡',
    tagline: 'Using `{ scope: "worker" }` for expensive per-worker setup while keeping tests isolated.',
    storyScenario: 'A suite of 80 tests takes 14 minutes because a fixture seeds a fresh database schema before *every single test*. Moving one-time heavy setup to `{ scope: "worker" }` drops runtime to 2 minutes!',
    theProblemWithoutIt: {
      codeSnippet: `// ❌ Running 10-second Docker/DB seed before all 80 tests (800s wasted!)`,
      description: 'Test-scoped fixtures run once per test; expensive static setup should run once per parallel worker.'
    },
    theSolution: {
      codeSnippet: `dbSeed: [async ({}, use, workerInfo) => {
  const tenant = await seedWorkerTenant(workerInfo.parallelIndex);
  await use(tenant);
}, { scope: 'worker' }]`,
      description: 'Use `{ scope: "worker" }` + `workerInfo.parallelIndex` so each parallel worker gets its own isolated seeded tenant once!'
    },
    visualSteps: [
      { label: 'scope: "test" (Default)', sublabel: 'Fresh per test (page, context, temp order)', accent: 'cyan' },
      { label: 'scope: "worker"', sublabel: 'Once per CPU worker (tenant seed, auth account)', accent: 'amber' },
      { label: 'workerInfo.parallelIndex', sublabel: 'Prevents parallel workers colliding on same user', accent: 'emerald' }
    ],
    realLifeExamples: [
      { icon: '👥', title: 'Per-Worker Accounts', desc: 'Worker 0 uses `qa-0@test.com`, Worker 1 uses `qa-1@test.com`.' },
      { icon: '🚀', title: 'Massive Speedup', desc: 'Expensive seeding runs 4 times (once per worker) instead of 200 times.' }
    ],
    teachingTakeaway: 'Use `{ scope: "worker" }` + `parallelIndex` for expensive one-time setup without cross-worker collisions.'
  },
  'test-steps-soft-assertions': {
    title: 'Readable Reports With `test.step()` & Soft Assertions 📋',
    emoji: '📋',
    tagline: 'Grouping actions into collapsible Trace Viewer steps and checking 5 fields at once.',
    storyScenario: 'A checkout test fails on line 42 (`Billing ZIP`), so you fix it and re-run — only to discover line 43 (`Tax`) and line 44 (`Total`) were also broken!',
    theProblemWithoutIt: {
      codeSnippet: `// ❌ Hard assert stops on field 1 of 5, hiding 4 other broken fields!`,
      description: 'Hard assertions abort immediately on the first mismatch.'
    },
    theSolution: {
      codeSnippet: `await test.step('Verify invoice summary', async () => {
  await expect.soft(subtotal).toHaveText('$100.00');
  await expect.soft(tax).toHaveText('$8.00');
  await expect.soft(total).toHaveText('$108.00');
});`,
      description: '`expect.soft()` records all mismatches before failing the test, and `test.step()` groups actions cleanly in HTML Report & Trace Viewer.'
    },
    visualSteps: [
      { label: 'test.step("Name", fn)', sublabel: 'Creates collapsible chapters in Trace Viewer', accent: 'cyan' },
      { label: 'expect.soft()', sublabel: 'Collects all UI assertion failures in one run', accent: 'amber' },
      { label: 'Zero Silent Pass', sublabel: 'Test still fails at end if any soft assert failed', accent: 'emerald' }
    ],
    realLifeExamples: [
      { icon: '🧾', title: 'Form Validation', desc: 'Check all 6 field error messages in one pass.' },
      { icon: '🔍', title: 'Trace Clarity', desc: 'On-call engineers spot which business step failed immediately.' }
    ],
    teachingTakeaway: 'Use `test.step()` for crystal-clear trace grouping and `expect.soft()` for multi-field summary checks.'
  },
  'visual-screenshots-aria-snapshots': {
    title: 'Pixel-Flaky Screenshots vs ARIA Snapshots (`toMatchAriaSnapshot`) 🌳',
    emoji: '🌳',
    tagline: 'Testing page structure without macOS vs Linux font-rendering pixel diffs.',
    storyScenario: 'A `toHaveScreenshot()` test passes on macOS, then fails in Linux CI because Arial vs Liberation Sans anti-aliasing differs by 1.2% pixels!',
    theProblemWithoutIt: {
      codeSnippet: `await expect(page).toHaveScreenshot(); // ❌ Breaks across OS font renderers!`,
      description: 'Raw pixel snapshots are sensitive to OS fonts, GPU drivers, and dynamic timestamps.'
    },
    theSolution: {
      codeSnippet: `await expect(page.getByRole('navigation')).toMatchAriaSnapshot(\`
  - navigation:
    - link "Home"
    - link "Pricing"
\`);`,
      description: 'Use `toMatchAriaSnapshot()` for fast, OS-independent structural/accessibility assertions — and run pixel `toHaveScreenshot({ mask: [...] })` inside matching Linux Docker containers!'
    },
    visualSteps: [
      { label: 'toMatchAriaSnapshot()', sublabel: 'OS-independent YAML accessibility tree check', accent: 'emerald' },
      { label: 'mask: [clock, avatar]', sublabel: 'Hide dynamic dates/ads in pixel tests', accent: 'amber' },
      { label: 'Docker Parity', sublabel: 'Generate pixel baselines in same Linux image as CI', accent: 'cyan' }
    ],
    realLifeExamples: [
      { icon: '🧭', title: 'Nav & Tables', desc: 'ARIA snapshots verify headings, links, and roles across all OSes.' },
      { icon: '🎨', title: 'Canvas / Charts', desc: 'Save `toHaveScreenshot()` for true visual/CSS regressions inside Docker.' }
    ],
    teachingTakeaway: 'Prefer `toMatchAriaSnapshot()` for cross-OS structural checks; mask dynamic elements and match OS/Docker for pixel screenshots.'
  },

  // ==================== CHAPTER 3: AUTH & STORAGE STATE ====================
  'setup-project-storage-state': {
    title: 'Stop Logging In Through the UI 200 Times (`storageState`) 🔑',
    emoji: '🔑',
    tagline: 'Logging in ONCE in `auth.setup.ts` and reusing cookies/localStorage across all tests.',
    storyScenario: 'Every single one of 200 tests spends 4 seconds typing email + password + waiting for OAuth redirect = **13 minutes wasted** just logging in!',
    theProblemWithoutIt: {
      codeSnippet: `test.beforeEach(async ({ page }) => {
  await page.goto('/login'); // ❌ Wastes 4s × 200 tests = 13+ minutes!
  await page.getByLabel('Email').fill('...');
});`,
      description: 'Repeating UI login in every test wastes huge CI time and hammers your auth rate limits.'
    },
    theSolution: {
      codeSnippet: `// In auth.setup.ts (runs ONCE via project dependencies):
await page.context().storageState({ path: 'playwright/.auth/user.json' });
// All tests start already logged in at t=0ms!`,
      description: 'Playwright Project Dependencies run `auth.setup.ts` once, save `storageState` JSON (cookies + localStorage), and inject it into all tests!'
    },
    visualSteps: [
      { label: 'setup Project', sublabel: 'Runs auth.setup.ts once before test suite', accent: 'cyan' },
      { label: 'storageState JSON', sublabel: 'Saves cookies & localStorage (gitignored!)', accent: 'amber' },
      { label: 'Instant Auth', sublabel: '200 tests start logged in at 0ms', accent: 'emerald' }
    ],
    realLifeExamples: [
      { icon: '🔒', title: 'Gitignore Auth JSON', desc: 'NEVER commit `playwright/.auth/*.json` — it holds live session tokens!' },
      { icon: '🧪', title: 'Dedicated Login Spec', desc: 'Keep 1–2 tests with `storageState: { cookies: [], origins: [] }` to test the login form itself.' }
    ],
    teachingTakeaway: 'Log in once via a Playwright `setup` project, save `storageState`, and gitignore `.auth/*.json`.'
  },
  'api-login-bypass-speed': {
    title: 'API Login (`request.post`) + `storageState`: Sub-Second Setup 🚀',
    emoji: '🚀',
    tagline: 'Skipping the login UI altogether using Playwright’s `APIRequestContext`.',
    storyScenario: 'Your SSO/OAuth login UI has animations and captchas in staging, slowing down `auth.setup.ts`. Using `request.post("/api/auth/login")` obtains the session cookie in 60ms!',
    theProblemWithoutIt: {
      codeSnippet: `// ❌ Fragile slow UI clicks just to get an auth cookie`,
      description: 'UI login setup is slower and breaks if login styling changes.'
    },
    theSolution: {
      codeSnippet: `const api = await request.newContext();
await api.post('/api/auth/login', { data: { email, password } });
await api.storageState({ path: 'playwright/.auth/user.json' });`,
      description: 'Playwright’s `request` fixture shares the same `storageState()` API — authenticate via REST in 60ms and hand the cookies straight to browser tests!'
    },
    visualSteps: [
      { label: 'request.newContext()', sublabel: 'Fast headless HTTP client with cookie jar', accent: 'cyan' },
      { label: 'POST /api/login', sublabel: 'Receives Set-Cookie / JWT in ~60ms', accent: 'purple' },
      { label: 'api.storageState()', sublabel: 'Exports browser-ready auth JSON', accent: 'emerald' }
    ],
    realLifeExamples: [
      { icon: '🌱', title: 'Seed + Auth Together', desc: 'Create test user via API, log in via API, export `storageState`.' },
      { icon: '⚡', title: 'Zero UI Flake', desc: 'Setup never flakes on login page animations.' }
    ],
    teachingTakeaway: 'Use `request` API login + `storageState()` in setup for 60ms, rock-solid authentication.'
  },
  'multi-role-contexts-chat': {
    title: 'Testing Admin + Customer Simultaneously in One Test 👥',
    emoji: '👥',
    tagline: 'Opening two isolated `BrowserContext`s with different `storageState` files in real time.',
    storyScenario: 'You need to verify that when a Customer sends a support message, the Admin sees it appear live via WebSockets — without logging out and back in!',
    theProblemWithoutIt: {
      codeSnippet: `// ❌ Logging out as Customer, logging in as Admin, losing live WebSocket state`,
      description: 'Single-session tests cannot verify real-time multi-user interactions.'
    },
    theSolution: {
      codeSnippet: `const adminCtx = await browser.newContext({ storageState: 'admin.json' });
const userCtx  = await browser.newContext({ storageState: 'user.json' });
const adminPage = await adminCtx.newPage();
const userPage  = await userCtx.newPage();`,
      description: 'Create two separate `BrowserContext`s with distinct `storageState` files in the same test — testing live chat, collaborative editing, and RBAC side-by-side!'
    },
    visualSteps: [
      { label: 'adminCtx (admin.json)', sublabel: 'Watches live dashboard', accent: 'purple' },
      { label: 'userCtx (user.json)', sublabel: 'Submits order / sends chat message', accent: 'cyan' },
      { label: 'Live Verification', sublabel: 'Admin sees update instantly in same test', accent: 'emerald' }
    ],
    realLifeExamples: [
      { icon: '💬', title: 'Real-Time Chat', desc: 'Verify typing indicators and message delivery across two tabs.' },
      { icon: '🛡️', title: 'RBAC Checks', desc: 'Ensure `userPage` gets 403 on `/admin` while `adminPage` succeeds.' }
    ],
    teachingTakeaway: 'Use multiple `browser.newContext({ storageState })` instances in one test for real-time multi-role and RBAC verification.'
  },
  'oauth-cookies-localstorage-gotchas': {
    title: 'Why `storageState` Missed Your `sessionStorage` or `IndexedDB` Token 🍪',
    emoji: '🍪',
    tagline: 'Handling `sessionStorage`, short-lived JWTs, and `indexedDB: true` cleanly.',
    storyScenario: 'Your SPA stores its MSAL/Firebase auth token in `sessionStorage` or `IndexedDB` instead of cookies/localStorage. You load `storageState`, and the app still redirects to `/login`!',
    theProblemWithoutIt: {
      codeSnippet: `// ❌ Default storageState() captures cookies + localStorage, NOT sessionStorage!`,
      description: 'Tokens kept only in `sessionStorage` or memory vanish on new `BrowserContext` unless handled.'
    },
    theSolution: {
      codeSnippet: `// ✅ Pass indexedDB: true (Playwright 1.51+) OR hydrate sessionStorage via addInitScript:
await page.context().storageState({ path: authFile, indexedDB: true });`,
      description: 'Enable `indexedDB: true` for Firebase/MSAL IndexedDB tokens, or copy `sessionStorage` via `page.addInitScript()` before navigation.'
    },
    visualSteps: [
      { label: 'Cookies + localStorage', sublabel: 'Captured automatically by storageState()', accent: 'emerald' },
      { label: 'IndexedDB', sublabel: 'Pass `{ indexedDB: true }` to storageState()', accent: 'cyan' },
      { label: 'sessionStorage', sublabel: 'Restore via `context.addInitScript()`', accent: 'amber' }
    ],
    realLifeExamples: [
      { icon: '🔥', title: 'Firebase / MSAL', desc: '`indexedDB: true` preserves client-side SDK sessions.' },
      { icon: '⏳', title: 'Token Expiry', desc: 'Re-run `auth.setup.ts` in CI instead of committing stale 1-hour JWTs.' }
    ],
    teachingTakeaway: 'Know where your app stores auth: pass `indexedDB: true` for IndexedDB and `addInitScript` for `sessionStorage`.'
  },

  // ==================== CHAPTER 4: NETWORK & MOCKING ====================
  'page-route-mocking-responses': {
    title: 'Simulating a 500 Server Error Without Actually Breaking Staging 🔥',
    emoji: '🔥',
    tagline: 'Intercepting & mocking API responses cleanly with `page.route()`.',
    storyScenario: 'QA needs to verify the Checkout UI shows a friendly retry banner when Stripe/Payments returns `HTTP 503` — without actually taking down the staging payment server!',
    theProblemWithoutIt: {
      codeSnippet: `// ❌ Untested error states because staging APIs only return 200 OK`,
      description: 'Real backends rarely trigger 500s, timeouts, or empty states on demand.'
    },
    theSolution: {
      codeSnippet: `await page.route('**/api/checkout', (route) =>
  route.fulfill({ status: 503, json: { error: 'Gateway busy' } })
);`,
      description: '`page.route()` intercepts matching browser requests in-flight and fulfills them with custom status codes, headers, or JSON payloads.'
    },
    visualSteps: [
      { label: 'Browser Fetch', sublabel: 'Requests POST /api/checkout', accent: 'cyan' },
      { label: 'page.route() Hook', sublabel: 'Intercepts before hitting real network', accent: 'amber' },
      { label: 'route.fulfill(503)', sublabel: 'Tests UI error banner deterministically', accent: 'emerald' }
    ],
    realLifeExamples: [
      { icon: '📭', title: 'Empty States', desc: 'Mock `[]` to test "No orders yet" onboarding UI.' },
      { icon: '⚠️', title: 'Mock Wisely', desc: 'Mock third-party/error edge cases; keep core happy paths hitting real staging APIs!' }
    ],
    teachingTakeaway: 'Use `page.route()` + `route.fulfill()` to test 500s, timeouts, and edge states deterministically.'
  },
  'modify-responses-response-fetch': {
    title: 'Patching Real Backend Responses In-Flight (`route.fetch()`) 🩹',
    emoji: '🩹',
    tagline: 'Letting the real API respond, then tweaking one JSON field before the browser sees it.',
    storyScenario: 'You want real backend data for 19 fields, and only want to flip `"maintenance_mode": true` on the 20th field without maintaining a huge fake JSON fixture!',
    theProblemWithoutIt: {
      codeSnippet: `// ❌ Copy-pasting a 300-line mock JSON file that goes stale next week`,
      description: 'Full static mocks drift from real backend schemas over time.'
    },
    theSolution: {
      codeSnippet: `await page.route('**/api/config', async (route) => {
  const res = await route.fetch();
  const json = await res.json();
  json.maintenance_mode = true;
  await route.fulfill({ response: res, json });
});`,
      description: '`route.fetch()` forwards the request to the real server, lets you mutate the real JSON response, and delivers the patched payload to the browser.'
    },
    visualSteps: [
      { label: 'route.fetch()', sublabel: 'Calls real backend API', accent: 'cyan' },
      { label: 'Mutate JSON', sublabel: 'Flips 1 feature flag or injects edge case', accent: 'purple' },
      { label: 'route.fulfill({ response, json })', sublabel: 'Preserves real headers + patched body', accent: 'emerald' }
    ],
    realLifeExamples: [
      { icon: '🚩', title: 'Feature Flags', desc: 'Toggle one flag in E2E without mutating global LaunchDarkly state.' },
      { icon: '📈', title: 'Latency Injection', desc: 'Add `await new Promise(r => setTimeout(r, 2000))` to test loading skeletons.' }
    ],
    teachingTakeaway: 'Use `route.fetch()` + `route.fulfill({ response, json })` to modify real API responses without maintaining stale mock files.'
  },
  'wait-for-response-race-conditions': {
    title: 'The `click()` Before `waitForResponse()` Race Condition 🏎️',
    emoji: '🏎️',
    tagline: 'Why you MUST start `page.waitForResponse()` BEFORE clicking the button.',
    storyScenario: 'A dev writes `await btn.click(); await page.waitForResponse("**/save");`. On a fast local server, `/save` responds in 4ms *before* `waitForResponse()` even starts listening — so the test hangs for 30s and times out!',
    theProblemWithoutIt: {
      codeSnippet: `await saveBtn.click(); // ❌ Response finishes BEFORE listener attaches!
await page.waitForResponse('**/api/save'); // Hangs 30s!`,
      description: 'Attaching a listener after an async action creates a classic race condition.'
    },
    theSolution: {
      codeSnippet: `const resPromise = page.waitForResponse((r) => r.url().includes('/api/save') && r.status() === 200);
await saveBtn.click(); // ✅ Listener is already armed!
const res = await resPromise;`,
      description: 'Always create the `waitForResponse` promise (without `await`) BEFORE triggering the click, or bundle both in `Promise.all([...])`.'
    },
    visualSteps: [
      { label: '1. Arm Listener', sublabel: 'const p = page.waitForResponse(...) (no await!)', accent: 'amber' },
      { label: '2. Trigger Action', sublabel: 'await button.click()', accent: 'cyan' },
      { label: '3. Await Promise', sublabel: 'const res = await p (0ms race possible)', accent: 'emerald' }
    ],
    realLifeExamples: [
      { icon: '📥', title: 'File Downloads', desc: 'Same pattern for `page.waitForEvent("download")` and `"popup"`!' },
      { icon: '🤝', title: 'Promise.all', desc: '`const [res] = await Promise.all([page.waitForResponse(...), btn.click()])`' }
    ],
    teachingTakeaway: 'Always arm `waitForResponse` / `waitForEvent` BEFORE triggering `click()`, then `await` the promise (or use `Promise.all`).'
  },
  'har-record-replay-deterministic': {
    title: 'HAR Record & Replay: Offline Time-Machine Testing 📼',
    emoji: '📼',
    tagline: 'Recording real API traffic into a `.har` archive with `routeFromHAR()` for flaky-free replay.',
    storyScenario: 'Your dashboard calls 14 third-party analytics and currency APIs that randomly rate-limit CI runners. Recording a `.har` file once lets CI replay all 14 responses locally in 5ms!',
    theProblemWithoutIt: {
      codeSnippet: `# ❌ CI fails because external third-party API returned 429 Too Many Requests`,
      description: 'Third-party SaaS APIs introduce rate limits and flakiness outside your control.'
    },
    theSolution: {
      codeSnippet: `await page.routeFromHAR('tests/hars/dashboard.har', {
  url: '**/api/external/**',
  update: false, // Replay deterministically in CI!
});`,
      description: '`routeFromHAR()` records network traffic with `update: true` locally, then replays exact responses offline in CI with `update: false`.'
    },
    visualSteps: [
      { label: 'Record (update: true)', sublabel: 'Captures real HTTP requests -> .har', accent: 'cyan' },
      { label: 'Filter URL Scope', sublabel: 'Scope to external APIs or specific routes', accent: 'purple' },
      { label: 'Replay (update: false)', sublabel: 'Zero external flakiness in CI', accent: 'emerald' }
    ],
    realLifeExamples: [
      { icon: '🔒', title: 'Scrub Secrets', desc: 'Always scrub Authorization headers/tokens before committing `.har` files.' },
      { icon: '⚡', title: '5ms Replay', desc: 'Complex multi-API dashboards load deterministically.' }
    ],
    teachingTakeaway: 'Use `routeFromHAR()` scoped to noisy third-party APIs for fast, deterministic replay (and scrub auth headers!).'
  },
  'websockets-graphql-error-simulation': {
    title: 'Intercepting GraphQL Operations & WebSockets (`routeWebSocket`) 🔌',
    emoji: '🔌',
    tagline: 'Mocking specific GraphQL queries on `/graphql` and live WebSocket frames.',
    storyScenario: 'Every GraphQL request hits the exact same URL `/graphql`! A naive `page.route("**/graphql")` breaks all 12 queries when you only wanted to mock `GetUserOrders`.',
    theProblemWithoutIt: {
      codeSnippet: `// ❌ Mocking **/graphql blindly breaks every query on the page!`,
      description: 'GraphQL multiplexes all operations onto one `/graphql` endpoint.'
    },
    theSolution: {
      codeSnippet: `await page.route('**/graphql', async (route) => {
  const post = route.request().postDataJSON();
  if (post?.operationName === 'GetOrders') {
    return route.fulfill({ json: { data: { orders: [] } } });
  }
  return route.fallback(); // Let all other GraphQL ops pass through!
});`,
      description: 'Inspect `postDataJSON().operationName` and call `route.fallback()` for unmatched operations — and use `page.routeWebSocket()` (Playwright 1.48+) for live WebSocket streams!'
    },
    visualSteps: [
      { label: 'Inspect operationName', sublabel: 'Target only `GetOrders` on /graphql', accent: 'cyan' },
      { label: 'route.fallback()', sublabel: 'Pass all other GraphQL queries cleanly', accent: 'amber' },
      { label: 'page.routeWebSocket()', sublabel: 'Mock or inspect live WS frames', accent: 'emerald' }
    ],
    realLifeExamples: [
      { icon: '📡', title: 'Live Tickers', desc: '`routeWebSocket` lets you push deterministic stock/chat messages.' },
      { icon: '🔌', title: 'Offline Mode', desc: '`context.setOffline(true)` tests PWA/offline banner recovery.' }
    ],
    teachingTakeaway: 'Filter GraphQL mocks by `operationName` + `route.fallback()`, and use `routeWebSocket()` for real-time sockets.'
  },

  // ==================== CHAPTER 5: TRACES & CI SHARDING ====================
  'trace-viewer-on-first-retry': {
    title: 'Trace Viewer: Time-Traveling Through Crashed CI Tests 🕰️',
    emoji: '🕰️',
    tagline: 'Why `trace: "on-first-retry"` gives you DOM snapshots, network logs & console in CI.',
    storyScenario: 'A test passes locally and fails in GitHub Actions with `Timeout 30000ms exceeded`. Reading text logs tells you nothing — opening `trace.zip` in **Playwright Trace Viewer** shows the exact cookie banner covering the button at millisecond 4,120!',
    theProblemWithoutIt: {
      codeSnippet: `// ❌ Only text stack traces or static final-frame PNGs in CI`,
      description: 'Static screenshots show the aftermath, not the network 401 or DOM animation that caused the failure.'
    },
    theSolution: {
      codeSnippet: `// playwright.config.ts:
use: {
  trace: 'on-first-retry', // ✅ Zero overhead on green tests, full flight recorder on retry!
  screenshot: 'only-on-failure',
}`,
      description: '`on-first-retry` keeps passing tests blazing fast and captures interactive before/after DOM snapshots, console logs, and network waterfall on any retry.'
    },
    visualSteps: [
      { label: 'Run #1 Fails', sublabel: 'Playwright retries once automatically', accent: 'amber' },
      { label: 'trace.zip Recorded', sublabel: 'Full DOM, Network, Console & Action timeline', accent: 'cyan' },
      { label: 'show-trace', sublabel: 'Inspect exact failing millisecond locally', accent: 'emerald' }
    ],
    realLifeExamples: [
      { icon: '🌐', title: 'trace.playwright.dev', desc: 'Drag-and-drop `trace.zip` right in your browser (runs 100% client-side!).' },
      { icon: '⚡', title: 'Minimal Overhead', desc: '`on-first-retry` avoids slowing down 99% green runs.' }
    ],
    teachingTakeaway: 'Configure `trace: "on-first-retry"` in CI and upload `playwright-report/` with `if: failure()`.'
  },
  'flaky-test-quarantine-anti-patterns': {
    title: 'Defeating Flaky Tests: Shared State, Timezones & `retries` Abuse 🩺',
    emoji: '🩺',
    tagline: 'Fixing root causes of flakiness instead of hiding them behind `retries: 5`.',
    storyScenario: 'A suite sets `retries: 5` to hide flakiness. CI passes, yet real bugs slip to prod and test runs take 3x longer retrying broken tests!',
    theProblemWithoutIt: {
      codeSnippet: `retries: 5, // ❌ Sweeping race conditions & shared-DB collisions under the rug!`,
      description: 'High retry counts mask real app race conditions and waste massive CI minutes.'
    },
    theSolution: {
      codeSnippet: `// ✅ Fix root causes:
// 1. Unique per-test IDs (crypto.randomUUID()) instead of shared "Test User"
// 2. Pin timezoneId: 'UTC' and page.clock for date tests
// 3. Keep retries: process.env.CI ? 2 : 0 + --repeat-each=20 locally to repro!`,
      description: 'Use `--repeat-each=20` to reproduce and squash flakes locally, isolate test data with unique IDs, and mock clocks/timezones deterministically.'
    },
    visualSteps: [
      { label: 'Unique Test Data', sublabel: 'Zero collisions across parallel workers', accent: 'cyan' },
      { label: 'Pin Clock & Timezone', sublabel: 'page.clock.setFixedTime() prevents midnight bugs', accent: 'purple' },
      { label: '--repeat-each=20', sublabel: 'Stress-test fixes locally before merging', accent: 'emerald' }
    ],
    realLifeExamples: [
      { icon: '🕛', title: 'Midnight Flakes', desc: 'Tests comparing `"Today"` fail at 11:59 PM UTC without `page.clock`.' },
      { icon: '🏷️', title: '@flaky Tag', desc: 'Quarantine genuine infra flakes briefly with a tracked ticket, never silently.' }
    ],
    teachingTakeaway: 'Diagnose flakes with `--repeat-each=20` and Trace Viewer; isolate data per test and pin clocks/timezones.'
  },
  'parallel-workers-fullyparallel': {
    title: 'Workers, `fullyParallel` & Serializing Only When Needed ⚙️',
    emoji: '⚙️',
    tagline: 'Running tests across all CPU cores without stepping on shared state.',
    storyScenario: 'A suite of 120 tests runs one file per worker (`fullyParallel: false`), so one huge 40-test file hogs the last 8 minutes while 3 other CPU cores sit completely idle!',
    theProblemWithoutIt: {
      codeSnippet: `// ❌ One giant 40-test spec file running sequentially while 3 workers sit idle`,
      description: 'File-level parallelism bottlenecks on your longest spec file.'
    },
    theSolution: {
      codeSnippet: `// ✅ Enable test-level parallelism globally:
fullyParallel: true,
workers: process.env.CI ? 4 : undefined,`,
      description: '`fullyParallel: true` distributes individual `test()` blocks across all workers evenly; opt rare stateful flows into `test.describe.configure({ mode: "serial" })`.'
    },
    visualSteps: [
      { label: 'fullyParallel: true', sublabel: 'Balances individual tests across all workers', accent: 'emerald' },
      { label: 'Isolated Data', sublabel: 'Each test owns its own entities', accent: 'cyan' },
      { label: 'mode: "serial"', sublabel: 'Escape hatch for rare multi-step sequences', accent: 'amber' }
    ],
    realLifeExamples: [
      { icon: '⚡', title: '4x Faster Suites', desc: 'Evenly distributed tests eliminate long-tail idle workers.' },
      { icon: '🔄', title: 'Serial Retry', desc: 'In `serial` mode, if step 1 fails, Playwright skips step 2 and retries from step 1!' }
    ],
    teachingTakeaway: 'Enable `fullyParallel: true` with isolated test data so all CPU workers stay evenly utilized.'
  },
  'ci-sharding-blob-merge-reports': {
    title: 'CI Sharding (`--shard=1/4`) & Merging Blob Reports in GitHub Actions 🚀',
    emoji: '🚀',
    tagline: 'Splitting a 20-minute E2E suite across 4 parallel GitHub runners into a 5-minute PR check.',
    storyScenario: 'Your E2E suite grows to 400 tests and takes 22 minutes on 1 GitHub runner. Adding `matrix: shard: [1/4, 2/4, 3/4, 4/4]` + `merge-reports` cuts PR wall-clock time to 5.5 minutes with ONE unified HTML report!',
    theProblemWithoutIt: {
      codeSnippet: `# ❌ 400 tests crammed onto 1 2-vCPU GitHub runner (22-minute PR bottleneck!)`,
      description: 'A single runner caps out on CPU/RAM and slows down every developer PR.'
    },
    theSolution: {
      codeSnippet: `npx playwright test --shard=\${{ matrix.shard }}/4
# Each shard uploads \`blob-report/\`; final job runs:
npx playwright merge-reports --reporter html ./all-blob-reports`,
      description: 'Playwright Sharding distributes tests evenly across N CI machines, and `blob` + `merge-reports` stitches them into one unified HTML report.'
    },
    visualSteps: [
      { label: 'Matrix 4 Runners', sublabel: '--shard=1/4, 2/4, 3/4, 4/4 in parallel', accent: 'cyan' },
      { label: 'Blob Reports', sublabel: 'Each shard uploads compact blob-report/', accent: 'purple' },
      { label: 'merge-reports', sublabel: 'Final job stitches 1 unified HTML report', accent: 'emerald' }
    ],
    realLifeExamples: [
      { icon: '🐳', title: 'Official PW Image', desc: 'Use `mcr.microsoft.com/playwright` container or cache browsers cleanly.' },
      { icon: '📊', title: 'Single Report', desc: 'Reviewers inspect one merged report, not 4 separate shard zips.' }
    ],
    teachingTakeaway: 'Use `--shard=i/N` across GitHub Actions matrix runners and combine outputs with `blob` + `merge-reports`.'
  },
  'api-testing-a11y-axe-playwright': {
    title: 'Beyond Clicks: Playwright API Testing & Automated Accessibility (Axe) ♿',
    emoji: '♿',
    tagline: 'Testing REST endpoints (`request`) and catching WCAG violations (`@axe-core/playwright`) in 1 suite.',
    storyScenario: 'Your team runs Postman/Newman separately for API tests and manual screen-reader checks once a quarter. With Playwright’s `request` fixture and `@axe-core/playwright`, every PR validates APIs AND WCAG contrast/ARIA rules automatically!',
    theProblemWithoutIt: {
      codeSnippet: `// ❌ Separate disconnected API tools + zero automated accessibility checks`,
      description: 'WCAG regressions (missing labels, broken contrast) slip to prod unnoticed.'
    },
    theSolution: {
      codeSnippet: `const results = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa']).analyze();
expect(results.violations).toEqual([]);`,
      description: 'Run fast `request` API tests alongside browser E2E, and embed `@axe-core/playwright` scans on key user flows.'
    },
    visualSteps: [
      { label: 'APIRequestContext', sublabel: 'Fast REST/GraphQL checks without booting browser', accent: 'cyan' },
      { label: 'AxeBuilder Scan', sublabel: 'Detects contrast, ARIA, and label violations', accent: 'purple' },
      { label: 'Zero Regressions', sublabel: 'Clean WCAG 2.1 AA compliance on every PR', accent: 'emerald' }
    ],
    realLifeExamples: [
      { icon: '♿', title: 'Inclusive UI', desc: 'Catch missing alt text and form labels before merge.' },
      { icon: '⚡', title: 'Hybrid E2E + API', desc: 'Verify UI action -> inspect DB/API state via `request.get()`!' }
    ],
    teachingTakeaway: 'Combine Playwright’s fast `request` API assertions with `@axe-core/playwright` WCAG scans in one unified test suite.'
  }
};

export function getStoryForTopic(topicId: string, title: string, analogy: string): VisualStory {
  if (visualStories[topicId]) {
    return visualStories[topicId];
  }

  return {
    title: `${title} — Visual Breakdown`,
    emoji: '🎭',
    tagline: 'Mastering reliable Playwright E2E automation with clear mental models.',
    storyScenario: analogy,
    theProblemWithoutIt: {
      codeSnippet: `// ❌ waitForTimeout(5000) + brittle CSS selectors`,
      description: 'Sleeps and implementation-detail selectors create slow, flaky CI suites.'
    },
    theSolution: {
      codeSnippet: `// ✅ getByRole() + web-first expect() + trace: 'on-first-retry'`,
      description: 'Auto-waiting locators, isolated contexts, and Trace Viewer make E2E fast and trustworthy.'
    },
    visualSteps: [
      { label: 'Isolated Context', sublabel: 'Fresh 5ms incognito BrowserContext', accent: 'cyan' },
      { label: 'Auto-Wait + Expect', sublabel: 'Zero sleep(), web-first retries', accent: 'purple' },
      { label: 'Trace + Shard', sublabel: 'Debuggable trace.zip & fast CI shards', accent: 'emerald' }
    ],
    realLifeExamples: [
      { icon: '🎭', title: 'Zero-Flake E2E', desc: 'Deterministic tests give teams confidence to deploy continuously.' }
    ],
    teachingTakeaway: analogy
  };
}
