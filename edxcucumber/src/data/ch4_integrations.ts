import { Chapter } from '../types';

export const ch4Integrations: Chapter = {
  id: 'ch-bdd-integrations',
  number: 4,
  title: 'Integrating Cucumber with Playwright, Selenium 4 & REST APIs',
  subtitle: 'Clean layering, Selenium ThreadLocal, Playwright World, Hybrid BDD & anti-patterns',
  description:
    'Connect expressive Gherkin specs cleanly to real automation engines: keep strict layering between features, step glue, and Page Objects/API clients, run Cucumber-JVM with Selenium 4, run Cucumber.js with Playwright, and dodge classic BDD anti-patterns.',
  level: 'Advanced',
  iconName: 'Layers',
  color: '#06b6d4',
  gradient: 'from-cyan-500 to-blue-600',
  topics: [
    {
      id: 'bdd-layering-architecture',
      title: 'Layering Architecture: Feature Files -> Step Defs -> Page Objects / API Clients',
      subtitle: 'Strict separation of concerns so UI changes never touch your business specifications',
      chapterId: 'ch-bdd-integrations',
      level: 'Advanced',
      estimatedMinutes: 13,
      summary:
        'A scalable Cucumber repo obeys **three strict layers**: (1) **`.feature` files** (pure business intent), (2) **Step Definitions** (thin glue translating Gherkin to domain calls + assertions), and (3) **Page Objects / API Clients** (all selectors, waits, and HTTP wiring).',
      realWorldScenarioTitle: 'Putting `driver.findElement(By.xpath(...))` Inside Step Defs',
      realWorldScenarioDescription:
        'When XPaths and `WebDriverWait` lived directly inside step definitions, renaming one button meant hunting through 25 glue files and breaking shared steps.',
      mentalModelAnalogy:
        'Like a clean restaurant: Menu (`.feature`), Waiter (`Step Defs`), and Kitchen (`Page Objects / API Clients`). The menu never explains how to light the stove.',
      underTheHoodNotes: [
        'Rule of thumb: **Zero `By.*` locators** or raw HTTP URLs inside Step Definition methods.',
        'Thin Step Defs (2–5 lines each) read effortlessly during PR reviews.',
        'Because Step Defs delegate to POMs/API Clients, you can swap Selenium for Playwright (or API!) without rewriting `.feature` files.'
      ],
      keyTakeaways: [
        'Keep `.feature` focused on behavior, Step Defs thin, and selectors/HTTP inside POMs & API clients.',
        'Zero `By.*` or `page.locator(...)` calls directly inside step files.',
        'Think of Step Defs as a thin **translation adapter**, not the test engine itself.'
      ],
      codeSample: {
        title: 'Thin Step Definition Delegating to Page Object & API',
        description: 'Zero selectors, zero raw HTTP, crystal-clear intent.',
        language: 'java',
        code: `@When("I apply promo code {string}")
public void applyPromoCode(String code) {
    checkoutPage.applyCoupon(code); // All locators & waits live inside POM!
}

@Then("the order total should be {string}")
public void verifyTotal(String expected) {
    assertEquals(expected, checkoutPage.getTotalAmount());
}`
      },
      quiz: [
        {
          id: 'q-bdd-4-1',
          question: 'Where should CSS/XPath locators and `WebDriverWait` calls live in a clean Cucumber framework?',
          options: [
            'Inside `.feature` files',
            'Inside Page Objects / UI helper classes (NOT in features or Step Defs)',
            'Inside `README.md`',
            'Inside `testng.xml`'
          ],
          correctIndex: 1,
          explanation: 'Strict layering keeps both business specs and glue code clean and resilient.'
        },
        {
          id: 'q-bdd-4-2',
          question: 'What is the ideal length/role of a well-written Step Definition method?',
          options: [
            '100+ lines containing loops and SQL',
            'Thin 2–5 line adapter delegating to a Page Object, API client, or service',
            'Empty placeholder',
            'Contains hardcoded passwords'
          ],
          correctIndex: 1,
          explanation: 'Thin glue keeps steps reusable, readable, and easy to swap across UI/API layers.'
        }
      ],
      badgeReward: 'Layer Architect',
      playgroundType: 'layers'
    },
    {
      id: 'cucumber-jvm-selenium-threadlocal',
      title: 'Running Cucumber-JVM with Selenium 4 & ThreadLocal<WebDriver>',
      subtitle: 'Wiring PicoContainer + ThreadLocal driver lifecycle cleanly for parallel JUnit 5 runs',
      chapterId: 'ch-bdd-integrations',
      level: 'Advanced',
      estimatedMinutes: 14,
      summary:
        'Combine **Cucumber-JVM**, **JUnit 5 Platform Engine**, **PicoContainer**, and **`ThreadLocal<WebDriver>`** so every parallel scenario spins up an isolated browser, shares Page Objects cleanly, and quits without leaks.',
      realWorldScenarioTitle: 'Two Scenarios Sharing One Browser Tab in Parallel Cucumber-JVM',
      realWorldScenarioDescription:
        'Turning on JUnit 5 parallel scenarios broke immediately until `DriverManager` moved from a static `WebDriver` to `ThreadLocal<WebDriver>` (or per-scenario PicoContainer wrapper).',
      mentalModelAnalogy:
        'Each scenario worker checks out its own rental car (`ThreadLocal` or DI `DriverHolder`), drives independently, and returns the keys in `@After`.',
      underTheHoodNotes: [
        'Either `ThreadLocal<WebDriver>` OR a PicoContainer-injected `BrowserContext` bean gives full parallel isolation.',
        'Lazy-initialize Page Objects (`new LoginPage(driver)`) inside the step class constructor or getter.',
        'Run via `junit-platform.properties` with `cucumber.execution.parallel.enabled=true`.'
      ],
      keyTakeaways: [
        'Isolate `WebDriver` strictly per scenario using PicoContainer or `ThreadLocal`.',
        'Pair with Selenium 4 explicit waits and Selenium Manager for zero binary friction.',
        'Always clean up with `driver.quit()` inside `@After(value = "@ui", order = 1)`.'
      ],
      codeSample: {
        title: 'Cucumber-JVM + PicoContainer Scoped DriverHolder',
        description: 'Zero static fields — full parallel safety via DI scope.',
        language: 'java',
        code: `public class DriverHolder {
    private WebDriver driver;

    public WebDriver getOrCreate() {
        if (driver == null) {
            driver = new ChromeDriver(new ChromeOptions());
        }
        return driver;
    }

    public void quit() {
        if (driver != null) {
            driver.quit();
            driver = null;
        }
    }
}`
      },
      quiz: [
        {
          id: 'q-bdd-4-3',
          question: 'How does injecting a per-scenario `DriverHolder` via PicoContainer avoid static driver bugs?',
          options: [
            'It disables multi-threading',
            'Each parallel scenario gets its own separate `DriverHolder` and browser session automatically',
            'It skips closing browsers',
            'It uses HTTP GET only'
          ],
          correctIndex: 1,
          explanation: 'DI-scoped objects eliminate shared mutable globals across parallel threads.'
        },
        {
          id: 'q-bdd-4-4',
          question: 'Which Selenium 4 feature removes manual chromedriver downloads in Cucumber-JVM CI?',
          options: ['PageFactory', 'Selenium Manager', 'DataTableType', 'Tag Expressions'],
          correctIndex: 1,
          explanation: 'Selenium Manager resolves and caches matching driver binaries automatically.'
        }
      ],
      badgeReward: 'JVM Integrator',
      playgroundType: 'layers'
    },
    {
      id: 'cucumber-js-playwright-world',
      title: 'Running Cucumber.js with Playwright (World Context & Auto-Waiting)',
      subtitle: 'Building a typed TypeScript Custom World managing BrowserContext, Page & API context',
      chapterId: 'ch-bdd-integrations',
      level: 'Advanced',
      estimatedMinutes: 14,
      summary:
        'In **TypeScript**, pair **`@cucumber/cucumber`** with **Playwright**: launch **one shared `Browser`** in `BeforeAll`, create a fresh **`BrowserContext` + `Page`** per scenario inside a custom `PlaywrightWorld`, and enjoy 5ms incognito isolation + auto-waiting!',
      realWorldScenarioTitle: 'Launching a Fresh Chromium Binary for Every Scenario',
      realWorldScenarioDescription:
        'Calling `chromium.launch()` inside `Before` added 2 seconds of overhead per scenario. Sharing the `Browser` in `BeforeAll` and creating lightweight `BrowserContext`s per scenario made the suite 4x faster.',
      mentalModelAnalogy:
        'One Chrome building (`Browser` in `BeforeAll`), and every scenario gets a brand-new sealed hotel room (`BrowserContext`) in 5 milliseconds.',
      underTheHoodNotes: [
        'Use `this.context = await browser.newContext()` inside `Before` and `await this.context.close()` inside `After`.',
        'Reuse Playwright’s web-first `expect(locator).toBeVisible()` assertions directly in `Then` steps.',
        'Save traces on failure (`context.tracing.stop({ path })`) and attach them cleanly!'
      ],
      keyTakeaways: [
        'Launch `Browser` once in `BeforeAll`; isolate scenarios with `BrowserContext` in `Before`.',
        'Store `page`, `context`, and scenario state on your typed `PlaywrightWorld` (`this`).',
        'Always use Playwright’s auto-waiting role locators & web-first `expect()`.'
      ],
      codeSample: {
        title: 'Typed PlaywrightWorld for Cucumber.js',
        description: 'Fast incognito BrowserContext isolation per scenario.',
        language: 'typescript',
        code: `import { setWorldConstructor, World, IWorldOptions } from '@cucumber/cucumber';
import { BrowserContext, Page, chromium, Browser } from '@playwright/test';

export let sharedBrowser: Browser;

export class PlaywrightWorld extends World {
  context?: BrowserContext;
  page?: Page;
  orderId?: string;

  constructor(options: IWorldOptions) { super(options); }

  async init() {
    this.context = await sharedBrowser.newContext();
    this.page = await this.context.newPage();
  }
  async close() {
    await this.context?.close();
  }
}
setWorldConstructor(PlaywrightWorld);`
      },
      quiz: [
        {
          id: 'q-bdd-4-5',
          question: 'Why should Cucumber.js + Playwright create a new `BrowserContext` per scenario instead of relaunching `Browser`?',
          options: [
            'Browsers cannot close',
            'A `BrowserContext` gives full incognito isolation (cookies/storage) in ~5ms instead of seconds',
            'It removes auto-waiting',
            'It disables TypeScript'
          ],
          correctIndex: 1,
          explanation: 'Reusing the browser process while isolating contexts delivers huge speedups safely.'
        },
        {
          id: 'q-bdd-4-6',
          question: 'Where should `expect(locator).toBeVisible()` assertions live in Cucumber.js?',
          options: ['Inside `BeforeAll`', 'Inside `Then` step definitions (using Playwright’s web-first expect)', 'Inside `.feature` comments', 'Inside `package.json`'],
          correctIndex: 1,
          explanation: 'Web-first assertions auto-retry until timeout, eliminating flaky race conditions.'
        }
      ],
      badgeReward: 'Playwright BDD Pro',
      playgroundType: 'layers'
    },
    {
      id: 'hybrid-bdd-api-given-ui-then',
      title: 'Hybrid BDD: Seeding Preconditions via API (Given) & Verifying via UI (Then)',
      subtitle: 'Cutting scenario setup from 8 seconds to 240ms while testing the exact same Gherkin',
      chapterId: 'ch-bdd-integrations',
      level: 'Advanced',
      estimatedMinutes: 13,
      summary:
        'The superpower of declarative Gherkin: **`Given "Maya" has a "$100" cart`** doesn’t force you to click through login and catalog pages! Implement `Given` via **REST API seeding**, then execute `When`/`Then` through Playwright or Selenium.',
      realWorldScenarioTitle: 'From 35-Minute Regression Down to 7 Minutes',
      realWorldScenarioDescription:
        'Rewriting 4 common `Given` steps from UI clicking to REST API calls left every single `.feature` file untouched while slashing total runtime by 80%!',
      mentalModelAnalogy:
        'Teleport straight to the boss level (`API Given`) so you spend your testing budget fighting the boss (`UI When/Then`), not re-walking Level 1.',
      underTheHoodNotes: [
        'Keep 1–2 dedicated E2E smoke scenarios covering login/add-to-cart through the real UI.',
        'Inject the API-created auth token/cookie directly into the browser context before opening the target route.',
        'Clean up API-seeded data via unique IDs in `@After` hooks.'
      ],
      keyTakeaways: [
        'Declarative `Given` steps free you to seed preconditions via fast, reliable REST APIs.',
        'Reserve browser clicks for the specific behavior named in `When` / `Then`.',
        'Never change your `.feature` prose when upgrading a step from UI setup to API setup.'
      ],
      codeSample: {
        title: 'Hybrid Given (API Seed) + When/Then (Browser Verify)',
        description: 'Fast, readable, and completely decoupled from UI setup.',
        language: 'typescript',
        code: `Given('{string} is signed in with a {string} cart', async function (user, amount) {
  const token = await apiClient.login(user); // ~80ms
  this.cartId = await apiClient.seedCart(token, amount); // ~120ms
  await this.context!.addCookies([{ name: 'session', value: token, url: BASE_URL }]);
});

When('she applies promo code {string}', async function (code) {
  await this.page!.goto(\`\${BASE_URL}/checkout/\${this.cartId}\`);
  await new CheckoutPage(this.page!).applyPromo(code);
});`
      },
      quiz: [
        {
          id: 'q-bdd-4-7',
          question: 'Why does declarative Gherkin make Hybrid API+UI testing effortless?',
          options: [
            'Because it disables REST APIs',
            'Because `Given` describes the desired state rather than clicks, so you can swap slow UI setup for fast API calls transparently',
            'Because it deletes assertions',
            'Because browsers run SQL'
          ],
          correctIndex: 1,
          explanation: 'State-oriented `Given` steps let engineers optimize setup speed without rewriting specs.'
        },
        {
          id: 'q-bdd-4-8',
          question: 'What should you still cover with a couple of dedicated UI scenarios?',
          options: [
            'Every single database index',
            'The real login and core happy-path flows that other tests bypass via API seeding',
            'Nothing at all',
            'Static README links'
          ],
          correctIndex: 1,
          explanation: 'Keeping a tiny real-UI smoke test ensures the bypassed forms never silently break.'
        }
      ],
      badgeReward: 'Hybrid Ninja',
      playgroundType: 'layers'
    },
    {
      id: 'bdd-anti-patterns-ruin-suites',
      title: 'Anti-Patterns That Ruin BDD Suites',
      subtitle: 'Spot and fix imperative click scripts, over-abstracted steps, and giant slow hooks',
      chapterId: 'ch-bdd-integrations',
      level: 'Advanced',
      estimatedMinutes: 12,
      summary:
        'Teams blame Cucumber when their suites turn slow and unreadable — usually because of **3 avoidable anti-patterns**: (1) imperative UI click scripts, (2) "universal" `When I perform action {string}` over-abstraction, and (3) bloated untagged `@Before` hooks.',
      realWorldScenarioTitle: 'Rescuing a Dying Cucumber Repo Everyone Wanted to Delete',
      realWorldScenarioDescription:
        'By deleting `I click {string}`, tagging `@ui` hooks, and moving `Given` setup to APIs, a hated 45-minute suite became a trusted 6-minute living spec.',
      mentalModelAnalogy:
        'Cucumber is a sharp chef’s knife — great for clean slices, miserable if you try to hammer nails with it.',
      underTheHoodNotes: [
        'If a feature file has **zero business stakeholders** who will ever read it (e.g. testing low-level math helpers), plain JUnit/Vitest/Playwright tests are simpler!',
        'Watch out for **mega-steps** that do 10 unrelated things and hide what actually failed.',
        'Keep scenarios short: **3–6 lines** is the sweet spot.'
      ],
      keyTakeaways: [
        'Kill click-script Gherkin (`#css` in `.feature`), generic mega-steps, and untagged slow hooks.',
        'Use BDD where business rules & shared understanding matter; use plain unit/E2E tests elsewhere.',
        'Aim for short, punchy 3–6 line scenarios.'
      ],
      codeSample: {
        title: 'Spotting Over-Abstracted Generic Steps',
        description: 'Avoid hiding real behavior behind meaningless catch-all strings.',
        language: 'gherkin',
        code: `# ❌ Over-abstracted (hides all business meaning!)
When I execute workflow "flow_42" with data "case_b"
Then validation "check_7" passes

# ✅ Clear domain language (self-documenting!)
When an expired promo code "OLD20" is applied
Then checkout should keep the original subtotal`
      },
      quiz: [
        {
          id: 'q-bdd-4-9',
          question: 'When is plain Playwright/Vitest/JUnit a BETTER choice than Cucumber BDD?',
          options: [
            'When testing complex business rules with Product & QA',
            'When testing pure technical internals or utility functions that have no business-readable spec value',
            'When running in CI',
            'Never'
          ],
          correctIndex: 1,
          explanation: 'Don’t pay Gherkin glue overhead for low-level technical tests nobody outside engineering reads.'
        },
        {
          id: 'q-bdd-4-10',
          question: 'What is the sweet spot length for a readable Cucumber scenario?',
          options: ['1 line', '3–6 concise declarative lines', '45+ click steps', '200 lines'],
          correctIndex: 1,
          explanation: 'Short declarative scenarios communicate business rules clearly at a glance.'
        }
      ],
      badgeReward: 'Anti-Pattern Hunter',
      playgroundType: 'layers'
    }
  ]
};
