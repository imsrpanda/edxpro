import { VisualStory } from '../types';

export const visualStories: Record<string, VisualStory> = {
  // CHAPTER 1: BDD & GHERKIN
  'bdd-vs-tdd-three-amigos': {
    title: 'Perfect Unit Tests, Wrong Business Rule',
    emoji: '🤝',
    tagline: 'Align Product, Dev, and QA with concrete examples before writing code.',
    storyScenario: 'A team shipped 100% unit-test coverage on a refund calculator, only to discover at launch that Product expected shipping fees to be excluded after dispatch.',
    theProblemWithoutIt: {
      codeSnippet: '// ❌ Coding straight from vague Jira ticket:\nrefund(order) -> returns total including shipping!',
      description: 'Building silently on assumptions guarantees expensive rework at demo time.'
    },
    theSolution: {
      codeSnippet: 'Rule: Shipping is non-refundable after dispatch\n  Example: $100 items + $15 shipping -> refund $100',
      description: 'Short Three Amigos discovery sessions turn fuzzy requirements into shared examples.'
    },
    visualSteps: [
      { label: 'Discovery', sublabel: 'Three Amigos align on examples', accent: 'cyan' },
      { label: 'Formulation', sublabel: 'Write declarative .feature rules', accent: 'amber' },
      { label: 'Automation', sublabel: 'Bind Cucumber glue & verify', accent: 'emerald' }
    ],
    realLifeExamples: [
      { icon: '💬', title: '15-Min Huddle', desc: 'Product, Dev & QA catch edge cases before Sprint Day 1.' },
      { icon: '🧪', title: 'TDD + BDD', desc: 'BDD checks *what* to build; TDD verifies *how* it works.' }
    ],
    teachingTakeaway: 'BDD is a collaboration practice first and an automation tool second.'
  },
  'gherkin-feature-file-anatomy': {
    title: 'A 400-Line Feature File Nobody Wanted to Read',
    emoji: '📘',
    tagline: 'Group scenarios under explicit `Rule:` blocks so business constraints jump off the page.',
    storyScenario: 'Product stopped reading a flat dump of 35 unnamed scenarios. Organizing them under 4 clear `Rule:` sections immediately revealed two missing expiry edge cases.',
    theProblemWithoutIt: {
      codeSnippet: 'Scenario: Test 1\nScenario: Test 2\n... (35 flat unlabeled scenarios)',
      description: 'Flat scenario lists hide domain rules and invite duplicate tests.'
    },
    theSolution: {
      codeSnippet: 'Rule: Reset links expire after 30 minutes\n  Example: Expired link is rejected\n  Example: Active link succeeds',
      description: 'Structure `.feature` files like living specs: Feature → Rule → Example → Given/When/Then.'
    },
    visualSteps: [
      { label: 'Feature', sublabel: 'High-level business capability', accent: 'cyan' },
      { label: 'Rule', sublabel: 'Explicit constraint or policy', accent: 'amber' },
      { label: 'Example', sublabel: 'One Given / When / Then behavior', accent: 'emerald' }
    ],
    realLifeExamples: [
      { icon: '📋', title: 'Readable Specs', desc: 'Product reviews business rules directly inside PR diffs.' },
      { icon: '🎯', title: 'One When', desc: 'Keep one focused action per scenario.' }
    ],
    teachingTakeaway: 'Use `Rule:` blocks and clear `Example:` titles to turn tests into readable specs.'
  },
  'declarative-vs-imperative-gherkin': {
    title: 'Taxi Destination vs Turn-by-Turn Driving Orders',
    emoji: '🚕',
    tagline: 'Write declarative behavior (WHAT), never imperative click scripts (HOW).',
    storyScenario: 'A 2-step login redesign broke 90 `.feature` files that hardcoded `#email`, `#password`, and `#next-btn` clicks even though business behavior didn’t change.',
    theProblemWithoutIt: {
      codeSnippet: 'When I type "SAVE20" into "#promo-input"\nAnd I click "button.apply-promo"',
      description: 'Imperative Gherkin duplicates Page Objects in prose and shatters on UI changes.'
    },
    theSolution: {
      codeSnippet: 'When she applies the promo code "SAVE20"\nThen the order total should reflect a "20%" discount',
      description: 'Push DOM mechanics into Page Objects so `.feature` files stay timeless.'
    },
    visualSteps: [
      { label: 'Business Intent', sublabel: 'Describe WHAT the user achieves', accent: 'emerald' },
      { label: 'Thin Glue', sublabel: 'Translate phrase to domain call', accent: 'cyan' },
      { label: 'POM / API', sublabel: 'Hide clicks, waits & CSS selectors', accent: 'purple' }
    ],
    realLifeExamples: [
      { icon: '🎨', title: 'UI Redesigns', desc: 'Zero `.feature` edits when frontend swaps frameworks.' },
      { icon: '⚡', title: 'Hybrid Reuse', desc: 'Same Gherkin runs on API, Web, or Mobile!' }
    ],
    teachingTakeaway: 'If a non-technical Product Manager wouldn’t say it, keep it out of your `.feature` file.'
  },
  'background-and-but-readability': {
    title: 'The 12-Step Background That Slowed Every Scenario',
    emoji: '🧾',
    tagline: 'Keep `Background:` tiny (≤ 3 lines) and universal to every scenario in the file.',
    storyScenario: 'Eight billing scenarios didn’t even need the bloated 12-step `Background:`, yet every single run paid an 8-second setup tax.',
    theProblemWithoutIt: {
      codeSnippet: 'Background:\n  # 12 steps only 4 out of 12 scenarios actually use!',
      description: 'Bloated Backgrounds waste CI time and obscure scenario preconditions.'
    },
    theSolution: {
      codeSnippet: 'Background:\n  Given "Maya" is signed in as an admin\n  And her workspace has a paid invoice "#INV-104"',
      description: 'Split unrelated contexts into separate files and highlight exceptions with `But`.'
    },
    visualSteps: [
      { label: 'Shared Only', sublabel: 'Used by 100% of scenarios in file', accent: 'cyan' },
      { label: 'Short & Fast', sublabel: 'Keep ≤ 3–4 crisp lines', accent: 'amber' },
      { label: 'And / But', sublabel: 'Read like natural English flow', accent: 'emerald' }
    ],
    realLifeExamples: [
      { icon: '✂️', title: 'Split Features', desc: 'Separate Guest vs Admin contexts into two small files.' },
      { icon: '🚫', title: 'But Exceptions', desc: '`But no duplicate email is sent` calls out key rules.' }
    ],
    teachingTakeaway: '`Background:` runs before every scenario — keep it minimal and split files when contexts diverge.'
  },
  'example-mapping-discovery': {
    title: 'Four Colored Sticky Notes Beat a 5-Page Spec Doc',
    emoji: '🗂️',
    tagline: 'Yellow Story → Blue Rules → Green Examples → Red Open Questions.',
    storyScenario: 'A 20-minute Example Mapping session surfaced 5 unanswered questions around gift cards and partial refunds before a single sprint task was estimated.',
    theProblemWithoutIt: {
      codeSnippet: '# Coding started with 5 unasked edge cases -> 3-day mid-sprint stall!',
      description: 'Hidden ambiguity costs 10x more to fix during coding than during discovery.'
    },
    theSolution: {
      codeSnippet: '# BLUE Rule -> Gherkin Rule:\n# GREEN Example -> Scenario Outline rows\n# RED Question -> Sent back to Product before dev!',
      description: 'Timebox discovery to 20 minutes and turn finished cards straight into Gherkin.'
    },
    visualSteps: [
      { label: 'Blue Rules', sublabel: 'Map 1:1 to Gherkin Rule: blocks', accent: 'cyan' },
      { label: 'Green Examples', sublabel: 'Map 1:1 to Scenario / Examples', accent: 'emerald' },
      { label: 'Red Questions', sublabel: 'Resolve blockers before sprint starts', accent: 'rose' }
    ],
    realLifeExamples: [
      { icon: '⏱️', title: '20-Min Box', desc: 'Too many blue cards? Split the story right away.' },
      { icon: '📏', title: 'Boundaries', desc: '$49.99 vs $50.00 examples catch off-by-one bugs early.' }
    ],
    teachingTakeaway: 'Too many red cards means a story isn’t ready to code — clarify rules first.'
  },

  // CHAPTER 2: STEPS & DATA TABLES
  'step-defs-cucumber-expressions': {
    title: 'Human-Readable Fill-in-the-Blanks vs Cryptic Regex',
    emoji: '🧩',
    tagline: 'Use `{int}`, `{string}`, `{float}`, and optional `(s)` before reaching for regex.',
    storyScenario: 'Converting `^I add (\\d+) "([^"]*)" item(?:s)?$` to `I add {int} {string} item(s)` made step bindings readable for the whole team instantly.',
    theProblemWithoutIt: {
      codeSnippet: '@When("^I add (\\\\d+) \\"([^\\"]*)\\" item(?:s)?$")',
      description: 'Complex regex slows PR review and causes fragile escaping bugs.'
    },
    theSolution: {
      codeSnippet: '@When("I add {int} {string} item(s) for {float}")\npublic void addItems(int qty, String name, float price)',
      description: 'Built-in Cucumber Expressions parse and convert types cleanly.'
    },
    visualSteps: [
      { label: 'Feature Step', sublabel: 'I add 2 "Books" items for 19.50', accent: 'cyan' },
      { label: 'Expression', sublabel: '{int} {string} item(s) {float}', accent: 'amber' },
      { label: 'Typed Params', sublabel: 'int qty, String name, float price', accent: 'emerald' }
    ],
    realLifeExamples: [
      { icon: '🔁', title: 'Alternatives', desc: '`user is/are logged in` avoids duplicate methods.' },
      { icon: '⚠️', title: 'Keyword-Free', desc: 'Given/When/Then share one global matching registry.' }
    ],
    teachingTakeaway: 'Default to Cucumber Expressions and avoid overly broad catch-all regexes.'
  },
  'scenario-outline-examples': {
    title: 'Splitting a 40-Row Unlabeled Table Into Clear Intent Groups',
    emoji: '📊',
    tagline: 'Use multiple named `Examples:` blocks and tag happy paths `@smoke`.',
    storyScenario: 'One giant table mixed valid, expired, and malformed promo codes. Splitting into named `Examples:` blocks made CI failures immediately self-explanatory.',
    theProblemWithoutIt: {
      codeSnippet: 'Examples:\n  # 40 mixed rows with zero grouping or tags!',
      description: 'Unlabeled giant tables slow smoke suites and blur business categories.'
    },
    theSolution: {
      codeSnippet: '@smoke\nExamples: Valid coupons\n  | SAVE20 | $20.00 |\n@regression\nExamples: Expired coupons',
      description: 'Tag individual `Examples:` blocks so PR smoke checks run only critical cases.'
    },
    visualSteps: [
      { label: 'Template', sublabel: 'One declarative Scenario Outline', accent: 'cyan' },
      { label: 'Named Tables', sublabel: 'Group Valid vs Expired vs Edge', accent: 'amber' },
      { label: 'Tagged Rows', sublabel: '@smoke subset runs fast on PRs', accent: 'emerald' }
    ],
    realLifeExamples: [
      { icon: '🏷️', title: 'Fast PRs', desc: '1 smoke row runs in PR; 10 boundary rows run nightly.' },
      { icon: '🧪', title: 'Isolation', desc: 'Every row gets fresh hooks and fresh DI state.' }
    ],
    teachingTakeaway: 'Name `Examples:` blocks by intent and keep massive math matrices at the unit/API layer.'
  },
  'datatable-parsing-types': {
    title: 'Stop Repeating `Integer.parseInt(row.get("qty"))` in 15 Steps',
    emoji: '🧮',
    tagline: 'Register `@DataTableType` once to receive clean strongly typed records everywhere.',
    storyScenario: 'Renaming a column from `qty` to `quantity` broke 15 step methods until one centralized `@DataTableType` converter replaced manual map parsing.',
    theProblemWithoutIt: {
      codeSnippet: 'int qty = Integer.parseInt(row.get("qty")); // Repeated 15x!',
      description: 'Scattered raw string-map parsing breaks silently when columns change.'
    },
    theSolution: {
      codeSnippet: '@DataTableType\npublic CartItem map(Map<String,String> r) { return new CartItem(...); }',
      description: 'Convert inline tables directly into typed Java records or TypeScript interfaces.'
    },
    visualSteps: [
      { label: 'Gherkin Table', sublabel: '| sku | qty | price |', accent: 'cyan' },
      { label: '@DataTableType', sublabel: 'Centralized type converter', accent: 'amber' },
      { label: 'List<CartItem>', sublabel: 'Compile-safe domain records', accent: 'emerald' }
    ],
    realLifeExamples: [
      { icon: '🛒', title: 'Cart Seeding', desc: 'Add 3 products cleanly in one readable Given step.' },
      { icon: '👥', title: 'RBAC Roles', desc: 'Verify permission matrices without repetitive steps.' }
    ],
    teachingTakeaway: 'Centralize table conversion in `@DataTableType` for clean, refactor-safe step code.'
  },
  'doc-strings-custom-parameter-type': {
    title: 'Clean Multi-Line JSON Payloads Instead of Escaped Quote Soup',
    emoji: '📄',
    tagline: 'Use `"""` Doc Strings for payloads and `@ParameterType` for strict domain enums.',
    storyScenario: 'Escaped single-line JSON strings broke on every typo. Switching to `"""json` Doc Strings made API features readable by the entire engineering team.',
    theProblemWithoutIt: {
      codeSnippet: 'When I POST "{\\"user\\":\\"maya\\",\\"role\\":\\"admin\\"}"',
      description: 'Escaping nested quotes inside step lines makes API specs unreadable.'
    },
    theSolution: {
      codeSnippet: '@ParameterType("USD|EUR|INR")\npublic Currency currency(String c) { ... }\n# Plus triple-quoted """json Doc String!',
      description: 'Keep multi-line payloads pristine and validate domain enums at parse time.'
    },
    visualSteps: [
      { label: 'Doc String', sublabel: 'Triple-quoted """json payload', accent: 'cyan' },
      { label: '@ParameterType', sublabel: 'Strict enum pattern matching', accent: 'amber' },
      { label: 'Clean Args', sublabel: 'Typed Currency + raw JSON body', accent: 'emerald' }
    ],
    realLifeExamples: [
      { icon: '🔌', title: 'REST / GraphQL', desc: 'Show request/response contracts cleanly inline.' },
      { icon: '🛡️', title: 'Early Reject', desc: 'Invalid enum values fail before launching Chrome.' }
    ],
    teachingTakeaway: 'Pair `"""` Doc Strings for structured payloads with `@ParameterType` for domain enums.'
  },
  'avoiding-step-coupling-collisions': {
    title: 'How One Generic `I click {string}` Broke 12 Features',
    emoji: '🚧',
    tagline: 'Share code in Page Objects and services — never call steps from other steps.',
    storyScenario: 'Adding a global `@When("I click {string}")` triggered `AmbiguousStepDefinitionsException` across 12 unrelated feature files immediately.',
    theProblemWithoutIt: {
      codeSnippet: '// ❌ Step calling another step + global catch-all:\notherSteps.clickButton("Save");',
      description: 'Cross-step calls tangle glue files together and cause matching collisions.'
    },
    theSolution: {
      codeSnippet: '// ✅ Both delegate to domain service/POM:\ncartService.addAndVerify(sku, qty);\n// Verify with dryRun = true!',
      description: 'Organize step files by domain entity and extract shared code into POM/API services.'
    },
    visualSteps: [
      { label: 'Domain Files', sublabel: 'OrderSteps, CartSteps, AuthSteps', accent: 'cyan' },
      { label: 'Shared Helper', sublabel: 'Extract logic to POM / API client', accent: 'amber' },
      { label: 'dryRun Check', sublabel: 'Catch collisions in <1 second', accent: 'emerald' }
    ],
    realLifeExamples: [
      { icon: '⚡', title: 'Fast PR Lint', desc: 'Run `dryRun` before slow UI suites start.' },
      { icon: '🧼', title: 'No Collisions', desc: 'Specific domain phrasing avoids global overlaps.' }
    ],
    teachingTakeaway: 'Never call one step method from another — share logic inside Page Objects or API helpers.'
  },

  // CHAPTER 3: HOOKS, TAGS & DI
  'lifecycle-hooks-order': {
    title: 'Socks First, Shoes Second — Shoes Off First, Socks Off Last',
    emoji: '🧦',
    tagline: '`@Before` runs ascending (`1 -> 2`); `@After` runs descending (`2 -> 1`).',
    storyScenario: 'Default hook order caused `quitBrowser()` to run before `attachScreenshot()`, throwing `NoSuchSessionException` on every failed scenario.',
    theProblemWithoutIt: {
      codeSnippet: '@After public void quit() { driver.quit(); }\n@After public void snap() { /* Browser already dead! */ }',
      description: 'Unordered teardown hooks crash screenshot capture and waste startup on `@api` tests.'
    },
    theSolution: {
      codeSnippet: '@Before(value="@ui", order=1) start()\n@After(value="@ui", order=2) attachOnFail()\n@After(value="@ui", order=1) quit()',
      description: 'Scope browser hooks with `@ui` and order teardown concentrically.'
    },
    visualSteps: [
      { label: '@Before(1→2)', sublabel: 'Outer resources spin up first', accent: 'cyan' },
      { label: 'Scenario', sublabel: 'Background + Steps execute', accent: 'amber' },
      { label: '@After(2→1)', sublabel: 'Screenshot BEFORE driver.quit()', accent: 'emerald' }
    ],
    realLifeExamples: [
      { icon: '🏎️', title: 'Fast @api', desc: 'Tagging `@Before("@ui")` skips Chrome for API tests.' },
      { icon: '📸', title: 'Safe Snaps', desc: 'Higher `@After` order always runs first.' }
    ],
    teachingTakeaway: 'Remember reverse order on `@After`, and always scope UI hooks with `@ui`.'
  },
  'tag-expressions-filtering': {
    title: 'Smart Playlists Over One Unified Feature Library',
    emoji: '🏷️',
    tagline: 'Use boolean tag expressions (`@smoke and not @wip`) instead of duplicate folders.',
    storyScenario: 'Legacy comma/tilde tag flags broke silently during a Cucumber upgrade until replaced with clean boolean expressions.',
    theProblemWithoutIt: {
      codeSnippet: '# ❌ Deprecated syntax:\ncucumber --tags @smoke,~@wip',
      description: 'Old syntax fails on modern Cucumber runners and creates inconsistent CI lanes.'
    },
    theSolution: {
      codeSnippet: '# ✅ Boolean expressions:\n--tags "@smoke and not @wip"\n--tags "(@checkout or @auth) and not @quarantine"',
      description: 'Use `and`, `or`, `not`, and parentheses with a small team-owned tag dictionary.'
    },
    visualSteps: [
      { label: 'Feature Tags', sublabel: 'Cascade down to child scenarios', accent: 'cyan' },
      { label: 'Boolean Filter', sublabel: '@smoke and not @wip', accent: 'amber' },
      { label: 'CI Lane', sublabel: 'Fast PR gate vs nightly full run', accent: 'emerald' }
    ],
    realLifeExamples: [
      { icon: '🚦', title: 'PR Gate', desc: 'Run `@smoke and not @wip` in under 5 minutes.' },
      { icon: '🌙', title: 'Nightly', desc: 'Run `not @wip and not @quarantine` overnight.' }
    ],
    teachingTakeaway: 'Stick to readable boolean tag expressions and keep your tag vocabulary small.'
  },
  'sharing-state-without-statics': {
    title: 'One Order Slip Per Table — Never One Shared Wall Notepad',
    emoji: '📝',
    tagline: 'Share `orderId` and responses via a typed per-scenario context, never `static`.',
    storyScenario: 'Two parallel scenarios wrote to `public static String lastOrderId`, causing random assertions against the wrong order!',
    theProblemWithoutIt: {
      codeSnippet: '// ❌ Shared static global:\npublic static String lastOrderId; // Parallel race!',
      description: 'Static fields bleed state across concurrent scenarios silently.'
    },
    theSolution: {
      codeSnippet: '// ✅ Scoped typed POJO:\npublic class ScenarioContext { private String orderId; }',
      description: 'Hold scenario state in a strongly typed object created fresh for each scenario.'
    },
    visualSteps: [
      { label: 'Given Step', sublabel: 'Writes ctx.setOrderId(id)', accent: 'cyan' },
      { label: 'When Step', sublabel: 'Reads ctx.getOrderId()', accent: 'amber' },
      { label: 'Discarded', sublabel: 'Fresh instance per scenario', accent: 'emerald' }
    ],
    realLifeExamples: [
      { icon: '🔒', title: 'Type Safety', desc: 'Getters/setters eliminate typo bugs in `Map<String,Object>`.' },
      { icon: '🧵', title: 'Parallel Safe', desc: 'Zero cross-scenario state bleed in CI.' }
    ],
    teachingTakeaway: 'Ban `static` mutable scenario state; use a strongly typed per-scenario context.'
  },
  'dependency-injection-pico-spring-world': {
    title: 'Handing Every Scenario Its Own Fresh Toolbox Automatically',
    emoji: '🧰',
    tagline: 'Use PicoContainer, Spring, or Playwright Custom World for zero-boilerplate DI.',
    storyScenario: 'Adding `cucumber-picocontainer` let 8 separate step classes share the exact same `ScenarioContext` cleanly through constructor injection.',
    theProblemWithoutIt: {
      codeSnippet: '// ❌ Manual singleton wiring across 8 step files!',
      description: 'Without DI, teams fall back to fragile static singletons.'
    },
    theSolution: {
      codeSnippet: '// ✅ Java PicoContainer:\npublic OrderSteps(ScenarioContext ctx) { this.ctx = ctx; }\n// ✅ JS: setWorldConstructor(PlaywrightWorld)',
      description: 'Let Cucumber construct and inject a fresh isolated context per scenario.'
    },
    visualSteps: [
      { label: 'DI Container', sublabel: 'PicoContainer / Spring / World', accent: 'cyan' },
      { label: 'Inject Shared', sublabel: 'Same ctx across all step classes', accent: 'amber' },
      { label: 'Auto Cleanup', sublabel: 'Fresh instance on next scenario', accent: 'emerald' }
    ],
    realLifeExamples: [
      { icon: '☕', title: 'Java Suites', desc: 'PicoContainer needs zero XML or annotations.' },
      { icon: '🎭', title: 'JS + Playwright', desc: '`this.page` lives cleanly on `PlaywrightWorld`.' }
    ],
    teachingTakeaway: 'Constructor DI (Java) or Custom World (JS) makes parallel-safe state sharing effortless.'
  },
  'failure-attachments-scenario-attach': {
    title: 'Staple the Photo & Receipt Right Onto the Failed Step',
    emoji: '📎',
    tagline: 'Embed PNGs, URLs, and API JSON inline via `scenario.attach()`.',
    storyScenario: 'Attaching the failed HTTP JSON body and full-page screenshot via `scenario.attach()` cut CI triage from 30 minutes to under 1 minute.',
    theProblemWithoutIt: {
      codeSnippet: '// ❌ Bare red step:\n"Then order should be PAID" -> failed (no screenshot or JSON!)',
      description: 'Without attached evidence, engineers waste hours reproducing CI failures locally.'
    },
    theSolution: {
      codeSnippet: 'await this.attach(await this.page.screenshot(), "image/png");\nawait this.attach(url, "text/plain");',
      description: 'Attach failure artifacts with proper MIME types before closing the browser.'
    },
    visualSteps: [
      { label: 'Step Fails', sublabel: 'Hook checks scenario.isFailed()', accent: 'rose' },
      { label: 'Attach Evidence', sublabel: 'PNG + URL + redacted JSON', accent: 'amber' },
      { label: 'Inline Report', sublabel: 'Visible right inside Allure / HTML', accent: 'emerald' }
    ],
    realLifeExamples: [
      { icon: '🖼️', title: 'UI Failure', desc: 'Instant visual proof of modal/error state.' },
      { icon: '🔐', title: 'Scrub PII', desc: 'Redact auth tokens before attaching API logs.' }
    ],
    teachingTakeaway: 'Always call `scenario.attach()` with exact MIME types before closing browsers or contexts.'
  },

  // CHAPTER 4: INTEGRATIONS
  'bdd-layering-architecture': {
    title: 'Menu, Waiter, and Kitchen — Never Mix Them',
    emoji: '🍽️',
    tagline: 'Keep selectors & HTTP strictly inside Page Objects/API clients, never in features or glue.',
    storyScenario: 'Putting `driver.findElement(By.xpath(...))` directly inside step definitions forced edits across 25 glue files after one button rename.',
    theProblemWithoutIt: {
      codeSnippet: '@When("I apply {string}")\npublic void apply(String c) { driver.findElement(By.xpath(...)).click(); }',
      description: 'Mixing locators into glue destroys reuse and turns UI edits into nightmares.'
    },
    theSolution: {
      codeSnippet: '@When("I apply promo code {string}")\npublic void apply(String c) { checkoutPage.applyCoupon(c); }',
      description: 'Keep Step Defs thin (2–5 lines) delegating cleanly to POMs and API clients.'
    },
    visualSteps: [
      { label: '.feature', sublabel: 'Pure business behavior', accent: 'cyan' },
      { label: 'Step Defs', sublabel: 'Thin glue + assertions', accent: 'amber' },
      { label: 'POM / API', sublabel: 'Locators, waits & HTTP clients', accent: 'emerald' }
    ],
    realLifeExamples: [
      { icon: '🔄', title: 'Engine Swap', desc: 'Swap Selenium ↔ Playwright without touching `.feature`.' },
      { icon: '📖', title: 'Easy Reviews', desc: 'Short readable methods speed up PR approvals.' }
    ],
    teachingTakeaway: 'Obey strict 3-layer separation: `.feature` → thin Step Defs → Page Objects / API Clients.'
  },
  'cucumber-jvm-selenium-threadlocal': {
    title: 'Every Parallel Scenario Gets Its Own Private Rental Car',
    emoji: '☕',
    tagline: 'Pair PicoContainer `DriverHolder` or `ThreadLocal<WebDriver>` with JUnit 5 parallel runs.',
    storyScenario: 'Enabling JUnit 5 parallel scenarios broke immediately until static WebDriver fields were replaced with a DI-scoped `DriverHolder`.',
    theProblemWithoutIt: {
      codeSnippet: 'public static WebDriver driver; // Parallel scenarios fight over 1 tab!',
      description: 'Shared static drivers collide unpredictably under concurrent JUnit 5 threads.'
    },
    theSolution: {
      codeSnippet: 'public class DriverHolder { private WebDriver driver; }\n// Injected per scenario by PicoContainer!',
      description: 'Scope drivers cleanly per scenario and close them in `@After(order = 1)`.'
    },
    visualSteps: [
      { label: 'JUnit 5 Thread', sublabel: 'Spawns parallel scenario worker', accent: 'cyan' },
      { label: 'DriverHolder', sublabel: 'Isolated WebDriver per scenario', accent: 'amber' },
      { label: 'Clean Quit', sublabel: 'Terminates cleanly in @After', accent: 'emerald' }
    ],
    realLifeExamples: [
      { icon: '🚀', title: 'Selenium 4', desc: 'Pair with Selenium Manager + explicit waits.' },
      { icon: '🧵', title: 'Zero Statics', desc: '100% safe at `parallelism=4+`.' }
    ],
    teachingTakeaway: 'Isolate Selenium WebDriver per scenario via PicoContainer or `ThreadLocal` before going parallel.'
  },
  'cucumber-js-playwright-world': {
    title: 'One Chrome Building, Fresh Incognito Rooms in 5ms',
    emoji: '🎭',
    tagline: 'Launch Playwright `Browser` once in `BeforeAll`; isolate scenarios via `BrowserContext`.',
    storyScenario: 'Calling `chromium.launch()` inside `Before` wasted 2 seconds per scenario. Reusing one `Browser` with per-scenario `BrowserContext` sped the suite up 4x.',
    theProblemWithoutIt: {
      codeSnippet: 'Before(async () => { browser = await chromium.launch(); }); // Slow!',
      description: 'Relaunching the full browser binary on every scenario wastes minutes in CI.'
    },
    theSolution: {
      codeSnippet: 'this.context = await sharedBrowser.newContext();\nthis.page = await this.context.newPage(); // 5ms isolation!',
      description: 'Store `context` and `page` on a typed `PlaywrightWorld` and close context in `After`.'
    },
    visualSteps: [
      { label: 'BeforeAll', sublabel: 'Launch 1 shared Browser process', accent: 'cyan' },
      { label: 'Before (World)', sublabel: 'Fresh BrowserContext in ~5ms', accent: 'amber' },
      { label: 'Then Steps', sublabel: 'Auto-waiting expect() checks', accent: 'emerald' }
    ],
    realLifeExamples: [
      { icon: '⚡', title: '4x Faster', desc: 'Keep full cookie/storage isolation without slow launches.' },
      { icon: '🎞️', title: 'Traces', desc: 'Attach Playwright trace zip on failure.' }
    ],
    teachingTakeaway: 'Share the Playwright `Browser` process; isolate every scenario with a fresh `BrowserContext`.'
  },
  'hybrid-bdd-api-given-ui-then': {
    title: 'Teleport Straight to the Boss Level With API `Given` Steps',
    emoji: '⚡',
    tagline: 'Seed state via REST API in `Given`; verify real UX in `When`/`Then`.',
    storyScenario: 'Rewriting 4 shared `Given` steps from UI clicks to API calls left every `.feature` file unchanged while dropping regression from 35 minutes to 7!',
    theProblemWithoutIt: {
      codeSnippet: '// Clicking Login + Search + Add-to-Cart 150 times before testing Coupon!',
      description: 'Repeating unrelated UI setup bloats CI time and multiplies flake surface.'
    },
    theSolution: {
      codeSnippet: 'const token = await apiClient.login(user);\nthis.cartId = await apiClient.seedCart(token, amount);',
      description: 'Keep declarative `Given` prose unchanged while swapping setup to fast HTTP calls.'
    },
    visualSteps: [
      { label: 'Given (API)', sublabel: 'Login + seed cart in ~200ms', accent: 'cyan' },
      { label: 'When (UI)', sublabel: 'Apply coupon in real browser', accent: 'amber' },
      { label: 'Then (Assert)', sublabel: 'Verify discount & invoice state', accent: 'emerald' }
    ],
    realLifeExamples: [
      { icon: '📉', title: '80% Faster', desc: 'Huge CI savings with zero change to feature files.' },
      { icon: '🛡️', title: '1 Real UI Login', desc: 'Keep 1–2 dedicated login scenarios covered end-to-end.' }
    ],
    teachingTakeaway: 'Declarative `Given` steps let you seed preconditions via API while keeping full UI confidence.'
  },
  'bdd-anti-patterns-ruin-suites': {
    title: 'Rescuing a Dying Cucumber Repo Everyone Wanted to Delete',
    emoji: '🧹',
    tagline: 'Kill click scripts, generic mega-steps, and untagged slow hooks.',
    storyScenario: 'Teams blamed Cucumber for a 45-minute brittle suite — removing `I click {string}`, tagging `@ui` hooks, and moving setup to APIs brought it down to 6 trusted minutes.',
    theProblemWithoutIt: {
      codeSnippet: 'When I execute workflow "flow_42" with data "case_b"\nThen validation "check_7" passes',
      description: 'Over-abstracted steps hide all business meaning from readers and reviewers.'
    },
    theSolution: {
      codeSnippet: 'When an expired promo code "OLD20" is applied\nThen checkout should keep the original subtotal',
      description: 'Keep scenarios 3–6 crisp declarative lines — and use plain unit tests for pure internals.'
    },
    visualSteps: [
      { label: 'No #CSS', sublabel: 'Keep DOM out of .feature files', accent: 'rose' },
      { label: 'No Mega-Steps', sublabel: 'Keep domain language specific', accent: 'amber' },
      { label: 'Right Tool', sublabel: 'Use plain unit tests for pure math', accent: 'emerald' }
    ],
    realLifeExamples: [
      { icon: '📏', title: '3–6 Lines', desc: 'Short scenarios stay readable on every PR.' },
      { icon: '🎯', title: 'High ROI', desc: 'Reserve BDD for business-facing behaviors.' }
    ],
    teachingTakeaway: 'Use Cucumber where shared business understanding matters; avoid click-script abuse.'
  },

  // CHAPTER 5: PARALLEL & CI/CD
  'parallel-scenario-execution': {
    title: 'Four Open Checkout Lanes Beat One Long Queue',
    emoji: '🏎️',
    tagline: 'Flip on `--parallel 4` cleanly once DI state and test data are isolated.',
    storyScenario: 'Enabling 4 parallel workers after switching to `PlaywrightWorld` and API seeding shrank a 24-minute nightly run to just over 5 minutes.',
    theProblemWithoutIt: {
      codeSnippet: '# Running 150 scenarios sequentially on 1 worker -> 24 min wait!',
      description: 'Serial execution bottlenecks deployments as suites grow.'
    },
    theSolution: {
      codeSnippet: 'npx cucumber-js --parallel 4 --tags "@smoke and not @wip"\n# JUnit 5: cucumber.execution.parallel.enabled=true',
      description: 'Size worker count to runner CPU/RAM and keep every scenario independent.'
    },
    visualSteps: [
      { label: 'Verify DI', sublabel: 'Zero static globals or shared rows', accent: 'cyan' },
      { label: 'Parallel Flag', sublabel: '4 workers run concurrently', accent: 'amber' },
      { label: 'Fast Feedback', sublabel: 'PR checks stay under 5 minutes', accent: 'emerald' }
    ],
    realLifeExamples: [
      { icon: '☕', title: 'JUnit 5', desc: 'Configure fixed parallelism in `junit-platform.properties`.' },
      { icon: '🟢', title: 'cucumber-js', desc: '`--parallel N` spawns isolated child processes.' }
    ],
    teachingTakeaway: 'Isolation first, parallelism second — match worker count to available CPU/RAM.'
  },
  'rerun-plugin-flake-quarantine': {
    title: 'Re-Test One Repaired Brake — Not the Whole Engine',
    emoji: '🔁',
    tagline: 'Emit `rerun:@target/rerun.txt` for instant targeted failure reruns.',
    storyScenario: 'When 2 of 150 scenarios failed in CI, engineers stopped waiting 25 minutes on full reruns by executing `cucumber-js @target/rerun.txt` in 30 seconds.',
    theProblemWithoutIt: {
      codeSnippet: '# Re-running all 148 passing scenarios just to debug 2 failures!',
      description: 'Blind full reruns waste CI minutes and slow incident triage.'
    },
    theSolution: {
      codeSnippet: 'npx cucumber-js --format rerun:@target/rerun.txt || true\nnpx cucumber-js @target/rerun.txt --retry 0',
      description: 'Rerun only failed coordinates and track chronic flakes visibly under `@quarantine`.'
    },
    visualSteps: [
      { label: 'Emit rerun.txt', sublabel: 'Records exact feature:line failures', accent: 'cyan' },
      { label: 'Surgical Rerun', sublabel: 'Re-execute only failed scenarios', accent: 'amber' },
      { label: 'Quarantine SLA', sublabel: 'Own & fix flaky tests weekly', accent: 'emerald' }
    ],
    realLifeExamples: [
      { icon: '⏱️', title: '30s Checks', desc: 'Confirm bug fixes immediately without full suites.' },
      { icon: '📊', title: 'Flake Metrics', desc: 'Log flaky retries loudly instead of hiding them.' }
    ],
    teachingTakeaway: 'Use `rerun.txt` for surgical triage and keep `@quarantine` small with an owner & SLA.'
  },
  'rich-reporting-html-allure-json': {
    title: 'Executive Dashboard Instead of Crumpled Log Receipts',
    emoji: '📈',
    tagline: 'Emit HTML for humans and JSON for Allure trends & downstream tooling.',
    storyScenario: 'Publishing interactive Allure + Cucumber HTML artifacts let Product verify rules visually while devs debugged failing PNGs straight from the browser.',
    theProblemWithoutIt: {
      codeSnippet: '# Reading 8,000 lines of raw CI stdout to find 1 failed step!',
      description: 'Plain terminal logs hide screenshots, step timings, and flake trends.'
    },
    theSolution: {
      codeSnippet: '--format html:reports/cucumber.html \\\n--format json:reports/cucumber.json',
      description: 'Generate human-readable living docs and machine-readable JSON in one run.'
    },
    visualSteps: [
      { label: 'Dual Output', sublabel: 'HTML + JSON formatters together', accent: 'cyan' },
      { label: 'Allure Trends', sublabel: 'Duration p95 & flake history', accent: 'amber' },
      { label: 'Inline Media', sublabel: 'Screenshots & JSON per failure', accent: 'emerald' }
    ],
    realLifeExamples: [
      { icon: '🗂️', title: 'Retention', desc: 'Keep CI artifacts for 14–30 days to manage storage.' },
      { icon: '👀', title: 'Self-Serve', desc: 'Review failures in browser with zero local checkout.' }
    ],
    teachingTakeaway: 'Always pair visual HTML/Allure reports with structured JSON for trend analytics.'
  },
  'cicd-living-docs-slack-summaries': {
    title: 'A Textbook That Re-Verifies Every Sentence on Every PR',
    emoji: '🚀',
    tagline: 'Publish living documentation with `if: always()` and crisp Slack/PR summaries.',
    storyScenario: 'Linking the generated Cucumber HTML report directly on every Pull Request turned `.feature` files into the single trusted source of truth for Product and QA.',
    theProblemWithoutIt: {
      codeSnippet: '# Upload step without if: always() -> zero reports on failed PRs!',
      description: 'Missing failure artifacts force teams to rerun CI just to see what broke.'
    },
    theSolution: {
      codeSnippet: '- name: Upload Living Docs\n  if: always()\n  uses: actions/upload-artifact@v4',
      description: 'Run fast `@smoke and not @wip` PR gates and always upload living doc artifacts.'
    },
    visualSteps: [
      { label: 'PR Smoke Gate', sublabel: '@smoke and not @wip in parallel', accent: 'cyan' },
      { label: 'if: always()', sublabel: 'Upload HTML/JSON/PNGs on fail', accent: 'amber' },
      { label: 'Team Summary', sublabel: 'Link living doc in PR & Slack', accent: 'emerald' }
    ],
    realLifeExamples: [
      { icon: '⚡', title: 'Caching', desc: 'Cache npm/Maven + browser installs for fast startup.' },
      { icon: '🔔', title: 'Signal First', desc: 'Alert Slack only with pass/fail count + report link.' }
    ],
    teachingTakeaway: 'Upload living documentation on every run with `if: always()` to keep specs trusted.'
  }
};

export function getStoryForTopic(topicId: string, title: string, analogy: string): VisualStory {
  if (visualStories[topicId]) {
    return visualStories[topicId];
  }
  return {
    title,
    emoji: '🥒',
    tagline: 'Clean declarative BDD pattern for readable, scalable Cucumber suites.',
    storyScenario: analogy,
    theProblemWithoutIt: {
      codeSnippet: '# Imperative click-script Gherkin or static global state',
      description: 'Tight coupling to UI selectors or shared globals creates brittle suites.'
    },
    theSolution: {
      codeSnippet: '# Declarative Rule + DI ScenarioContext + Hybrid API/UI',
      description: 'Behavior-focused specs with clean glue stay fast, readable, and trustworthy.'
    },
    visualSteps: [
      { label: 'Discover', sublabel: 'Align with Three Amigos', accent: 'cyan' },
      { label: 'Bind Cleanly', sublabel: 'Thin glue + DI World/Pico', accent: 'amber' },
      { label: 'Publish', sublabel: 'Parallel CI + Living Docs', accent: 'emerald' }
    ],
    realLifeExamples: [],
    teachingTakeaway: 'Keep Gherkin declarative, glue thin, state isolated, and living docs automated.'
  };
}
