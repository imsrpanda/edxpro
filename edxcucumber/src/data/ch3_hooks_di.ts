import { Chapter } from '../types';

export const ch3HooksDi: Chapter = {
  id: 'ch-bdd-hooks-di',
  number: 3,
  title: 'Hooks, Tags, Dependency Injection & State Sharing',
  subtitle: 'Lifecycle hooks, tag expressions, PicoContainer/Spring/World DI & failure attachments',
  description:
    'Master scenario lifecycle hygiene: run setup/teardown cleanly with ordered hooks, slice suites precisely via tag expressions, share state safely across steps using DI instead of static globals, and attach rich failure screenshots.',
  level: 'Intermediate',
  iconName: 'GitBranch',
  color: '#f59e0b',
  gradient: 'from-amber-500 to-orange-600',
  topics: [
    {
      id: 'lifecycle-hooks-order',
      title: 'Lifecycle Hooks: @Before, @After, @BeforeStep, @AfterStep & Order Priority',
      subtitle: 'Knowing the exact concentric execution order so cleanup never breaks',
      chapterId: 'ch-bdd-hooks-di',
      level: 'Intermediate',
      estimatedMinutes: 12,
      summary:
        'Hooks wrap every scenario for browser launch, test data cleanup, and failure capture. Watch the **concentric order**: `@Before` runs **lowest order first** (`0 -> 1 -> 2`), while `@After` runs **highest order first** (`2 -> 1 -> 0`)!',
      realWorldScenarioTitle: 'Browser Quit Before Failure Screenshot Hook Ran',
      realWorldScenarioDescription:
        'Both `@After` hooks used default order. `quitBrowser()` ran *before* `attachScreenshot()`, throwing `NoSuchSessionException` on every failure until orders were set explicitly.',
      mentalModelAnalogy:
        'Like putting on clothes vs taking them off: socks (`order=1`) then shoes (`order=2`) in `@Before`; shoes (`order=2`) then socks (`order=1`) in `@After`.',
      underTheHoodNotes: [
        'Scope hooks with tags: `@Before("@ui")` launches browsers ONLY for UI scenarios — API scenarios stay blazing fast!',
        '`@BeforeAll` / `@AfterAll` run once per suite (ideal for reading config or starting shared mock servers).',
        'Avoid heavy logic inside `@BeforeStep`/`@AfterStep` — they fire on *every single line* of Gherkin.'
      ],
      keyTakeaways: [
        'Always tag UI hooks (`@Before("@ui")`) so API scenarios never launch idle browsers.',
        'Set lower `order` on outer resources (driver) and higher `order` on inner teardown (screenshot).',
        'Remember: `@After` runs in **reverse order** of `@Before`!'
      ],
      codeSample: {
        title: 'Tag-Scoped Ordered Lifecycle Hooks',
        description: 'Ensure screenshot attaches BEFORE quitting the WebDriver.',
        language: 'java',
        code: `@Before(value = "@ui", order = 1)
public void startBrowser() { DriverFactory.init("chrome"); }

@After(value = "@ui", order = 2) // Runs FIRST on teardown!
public void attachOnFailure(Scenario scenario) {
    if (scenario.isFailed()) {
        byte[] png = ((TakesScreenshot) DriverFactory.get()).getScreenshotAs(BYTES);
        scenario.attach(png, "image/png", "failure");
    }
}

@After(value = "@ui", order = 1) // Runs LAST on teardown!
public void quitBrowser() { DriverFactory.quit(); }`
      },
      quiz: [
        {
          id: 'q-bdd-3-1',
          question: 'If `@After(order = 1)` quits the browser and `@After(order = 2)` captures a screenshot, which runs FIRST?',
          options: [
            '`order = 1` runs first',
            '`order = 2` runs first (reverse concentric order), so screenshot succeeds before quit!',
            'Neither runs on failure',
            'They run randomly'
          ],
          correctIndex: 1,
          explanation: 'In Cucumber, `@After` hooks execute from highest `order` down to lowest `order`.'
        },
        {
          id: 'q-bdd-3-2',
          question: 'Why should browser startup hooks be annotated with `@Before("@ui")` instead of bare `@Before`?',
          options: [
            'To skip assertions',
            'So fast `@api` scenarios never waste seconds launching unused browsers',
            'Because tags are mandatory',
            'To disable parallel runs'
          ],
          correctIndex: 1,
          explanation: 'Scoped hooks keep hybrid API+UI suites blazing fast.'
        }
      ],
      badgeReward: 'Hook Orchestrator',
      playgroundType: 'hooks'
    },
    {
      id: 'tag-expressions-filtering',
      title: 'Tag Expressions (@smoke and not @wip), Filtering & Suite Organization',
      subtitle: 'Slicing PR gates, nightly regressions, and quarantined scenarios without duplicate suites',
      chapterId: 'ch-bdd-hooks-di',
      level: 'Intermediate',
      estimatedMinutes: 11,
      summary:
        'Tags turn one unified `.feature` repository into targeted execution lanes using **boolean tag expressions**: `@smoke and not @wip`, `(@checkout or @billing) and @api`, or `not @quarantine`.',
      realWorldScenarioTitle: 'Old Comma-Separated Tag Syntax Broke CI Filtering',
      realWorldScenarioDescription:
        'Migrating from Cucumber 4 to 7 silently broke legacy `--tags ~@wip` flags. Updating to modern boolean expressions (`not @wip`) restored clean PR filtering.',
      mentalModelAnalogy:
        'Tags are smart playlists over your single music library — no need to copy MP3 files into separate folders.',
      underTheHoodNotes: [
        'Tags placed on `Feature:` or `Rule:` are inherited automatically by every child scenario.',
        'Keep your tag taxonomy small and documented (`@smoke`, `@regression`, `@ui`, `@api`, `@wip`, `@quarantine`).',
        'Never invent throwaway ticket tags like `@JIRA-4821` that nobody removes later.'
      ],
      keyTakeaways: [
        'Use modern boolean expressions (`and`, `or`, `not`, parentheses) — never deprecated `~` or comma syntax.',
        'Put `@smoke` on critical happy paths; exclude `@wip` and `@quarantine` in PR gates.',
        'Keep your tag dictionary concise and team-owned.'
      ],
      codeSample: {
        title: 'Modern Tag Expressions in Maven & cucumber-js',
        description: 'Filter fast PR gates cleanly across Java and JS runners.',
        language: 'bash',
        code: `# Cucumber-JVM (Maven / JUnit 5)
mvn test -Dcucumber.filter.tags="@smoke and not @wip"

# Cucumber.js (TypeScript / Playwright)
npx cucumber-js --tags "(@checkout or @auth) and not @quarantine"`
      },
      quiz: [
        {
          id: 'q-bdd-3-3',
          question: 'Which tag expression runs scenarios tagged `@smoke` while excluding `@wip`?',
          options: [
            '`@smoke, ~@wip`',
            '`@smoke and not @wip`',
            '`@smoke && !wip`',
            '`smoke - wip`'
          ],
          correctIndex: 1,
          explanation: 'Modern Cucumber uses readable boolean keywords: `and`, `or`, and `not`.'
        },
        {
          id: 'q-bdd-3-4',
          question: 'What happens to a tag placed directly above the `Feature:` keyword?',
          options: [
            'It is ignored',
            'Every `Rule`, `Scenario`, and `Examples` inside that feature inherits it automatically',
            'It applies only to the last scenario',
            'It deletes hooks'
          ],
          correctIndex: 1,
          explanation: 'Tags cascade downward from `Feature` -> `Rule` -> `Scenario` -> `Examples`.'
        }
      ],
      badgeReward: 'Tag Tactician',
      playgroundType: 'hooks'
    },
    {
      id: 'sharing-state-without-statics',
      title: 'Sharing State Safely Across Steps Without Static Globals',
      subtitle: 'Passing orderId, auth tokens & API responses between Given/When/Then cleanly',
      chapterId: 'ch-bdd-hooks-di',
      level: 'Intermediate',
      estimatedMinutes: 13,
      summary:
        'A scenario’s `Given` creates an order, `When` cancels it, and `Then` verifies the status. Storing `static String orderId` works serially — and **explodes in parallel**. Always share state via a **per-scenario context object** injected fresh per run.',
      realWorldScenarioTitle: 'Scenario B Asserted Against Scenario A’s Order ID',
      realWorldScenarioDescription:
        'Both scenarios wrote to `public static String lastOrderId`. Parallel CI randomly asserted a cancelled order was still active until replaced with a scoped `ScenarioContext`.',
      mentalModelAnalogy:
        'Give each restaurant table its own order slip (`ScenarioContext`), never one giant shared notepad taped to the wall (`static`).',
      underTheHoodNotes: [
        'Use a clean typed `ScenarioContext` class (POJO in Java / `CustomWorld` in JS) instead of an untyped `Map<String, Object>`!',
        'Typed fields (`orderId`, `lastResponse`, `currentUser`) give IDE autocomplete and compile-time safety.',
        'Cucumber automatically creates a brand-new context instance per scenario and discards it when finished.'
      ],
      keyTakeaways: [
        'Never store mutable scenario state in `static` fields.',
        'Use a strongly typed `ScenarioContext` object scoped strictly to one scenario.',
        'Reset/discard context automatically via DI container lifecycle.'
      ],
      codeSample: {
        title: 'Strongly Typed ScenarioContext (Zero Static Globals)',
        description: 'Share state cleanly between Auth, Order, and Assertion steps.',
        language: 'java',
        code: `public class ScenarioContext {
    private String authToken;
    private String orderId;
    private Response lastResponse;

    public String getOrderId() { return orderId; }
    public void setOrderId(String orderId) { this.orderId = orderId; }
    public Response getLastResponse() { return lastResponse; }
    public void setLastResponse(Response r) { this.lastResponse = r; }
}`
      },
      quiz: [
        {
          id: 'q-bdd-3-5',
          question: 'Why is `public static String orderId` dangerous in Cucumber suites?',
          options: [
            'Java forbids static Strings',
            'Parallel scenarios overwrite each other’s values, causing random cross-test data corruption',
            'It uses too much CSS',
            'It disables tags'
          ],
          correctIndex: 1,
          explanation: 'Static state is shared across the entire JVM instead of scoped to one scenario.'
        },
        {
          id: 'q-bdd-3-6',
          question: 'Why prefer typed fields on `ScenarioContext` over `Map<String, Object>`?',
          options: [
            'Maps cannot hold Strings',
            'Typed getters/setters prevent typos in string keys and catch mismatches at compile time',
            'Maps break Docker',
            'It removes hooks'
          ],
          correctIndex: 1,
          explanation: 'Strong typing eliminates fragile string-key bugs and casting errors.'
        }
      ],
      badgeReward: 'State Guard',
      playgroundType: 'hooks'
    },
    {
      id: 'dependency-injection-pico-spring-world',
      title: 'Dependency Injection in Cucumber: PicoContainer, Spring & Playwright Fixtures',
      subtitle: 'Constructor injection in Java and Custom World context in Cucumber.js',
      chapterId: 'ch-bdd-hooks-di',
      level: 'Intermediate',
      estimatedMinutes: 13,
      summary:
        'Cucumber wires `ScenarioContext` and helpers into every step class automatically using **Dependency Injection**: **PicoContainer** (lightweight zero-config for Java), **Spring** (enterprise apps), or **Custom World** (Cucumber.js + Playwright).',
      realWorldScenarioTitle: 'Zero Boilerplate Sharing Across 8 Step Classes',
      realWorldScenarioDescription:
        'Adding `cucumber-picocontainer` let `OrderSteps`, `PaymentSteps`, and `Hooks` all share the exact same per-scenario `ScenarioContext` via a single constructor parameter.',
      mentalModelAnalogy:
        'Instead of every worker building their own toolbox, DI hands each scenario a fresh identical toolbox automatically.',
      underTheHoodNotes: [
        '**PicoContainer**: add 1 Maven dependency, put `ScenarioContext` in step constructors — zero annotations or XML needed!',
        '**Spring (`cucumber-spring`)**: great when reusing existing Spring repositories/services in backend BDD.',
        '**Cucumber.js `World`**: subclass `World` via `setWorldConstructor(PlaywrightWorld)` so `this.page` & `this.orderId` stay isolated per scenario.'
      ],
      keyTakeaways: [
        'Use **PicoContainer** for lightweight Java suites (constructor injection only).',
        'Use **Spring** only when reusing existing Spring app beans.',
        'In Cucumber.js, store `page`, `context`, and scenario data on `this` inside a custom `World`.'
      ],
      codeSample: {
        title: 'PicoContainer Constructor Injection (Java)',
        description: 'Same ScenarioContext injected into multiple step classes automatically.',
        language: 'java',
        code: `public class OrderSteps {
    private final ScenarioContext ctx;

    // PicoContainer injects a fresh shared instance per scenario!
    public OrderSteps(ScenarioContext ctx) {
        this.ctx = ctx;
    }

    @When("I cancel the order")
    public void cancelOrder() {
        ctx.setLastResponse(orderApi.cancel(ctx.getOrderId()));
    }
}`
      },
      quiz: [
        {
          id: 'q-bdd-3-7',
          question: 'Which DI library is the lightest, zero-config choice for Cucumber-JVM?',
          options: ['EJB', 'PicoContainer (`cucumber-picocontainer`)', 'Hibernate', 'Webpack'],
          correctIndex: 1,
          explanation: 'PicoContainer gives automatic per-scenario constructor injection with minimal setup.'
        },
        {
          id: 'q-bdd-3-8',
          question: 'What is the Cucumber.js equivalent of a per-scenario DI context?',
          options: ['`window.globalState`', 'Custom `World` (`setWorldConstructor`)', '`process.env`', '`localStorage`'],
          correctIndex: 1,
          explanation: 'Cucumber.js creates a fresh `World` instance (`this`) for every scenario execution.'
        }
      ],
      badgeReward: 'DI Engineer',
      playgroundType: 'hooks'
    },
    {
      id: 'failure-attachments-scenario-attach',
      title: 'Failure Screenshot & Log Attachments via scenario.attach()',
      subtitle: 'Embedding PNGs, API JSON payloads, and URLs straight into living reports',
      chapterId: 'ch-bdd-hooks-di',
      level: 'Intermediate',
      estimatedMinutes: 11,
      summary:
        'A red Gherkin step without context forces engineers to guess what went wrong. Use **`scenario.attach(bytes, mimeType, name)`** (Java or JS) inside `@After` hooks to embed failure screenshots, Playwright traces, and raw API response JSON right next to the failed step.',
      realWorldScenarioTitle: 'Debugging API + UI Failures Directly From the PR Report',
      realWorldScenarioDescription:
        'Attaching the failed HTTP response JSON and failure PNG via `scenario.attach()` cut CI investigation time from 30 minutes to under 1 minute.',
      mentalModelAnalogy:
        'Staple the polaroid photo and receipt directly onto the incident ticket instead of writing "something broke."',
      underTheHoodNotes: [
        'Use proper MIME types (`image/png`, `application/json`, `text/plain`) so HTML/Allure render previews inline.',
        'Attach API response bodies only on failure (or redact tokens/PII!) to keep reports small and secure.',
        'In Cucumber.js + Playwright, `await this.attach(await this.page.screenshot(), "image/png")` works cleanly in `After`.'
      ],
      keyTakeaways: [
        'Attach screenshots on UI failures and compact response JSON on API failures.',
        'Always capture attachments *before* closing the browser context.',
        'Redact auth headers and PII from attached logs.'
      ],
      codeSample: {
        title: 'Cucumber.js + Playwright Screenshot Attachment',
        description: 'Attach failure PNG and current URL in an After hook.',
        language: 'typescript',
        code: `import { After, Status } from '@cucumber/cucumber';
import { PlaywrightWorld } from './world';

After({ tags: '@ui' }, async function (this: PlaywrightWorld, scenario) {
  if (scenario.result?.status === Status.FAILED && this.page) {
    const img = await this.page.screenshot({ fullPage: true });
    await this.attach(img, 'image/png');
    await this.attach(\`URL: \${this.page.url()}\`, 'text/plain');
  }
  await this.close();
});`
      },
      quiz: [
        {
          id: 'q-bdd-3-9',
          question: 'Why must you specify the MIME type (e.g. `"image/png"`, `"application/json"`) in `scenario.attach()`?',
          options: [
            'To bypass authentication',
            'So Cucumber HTML and Allure render images, JSON, and logs inline properly',
            'To compress git history',
            'To skip failed steps'
          ],
          correctIndex: 1,
          explanation: 'Report formatters inspect MIME type to display inline screenshots or formatted payloads.'
        },
        {
          id: 'q-bdd-3-10',
          question: 'What sensitive data should you avoid attaching blindly in `scenario.attach()`?',
          options: ['Page URL', 'Auth tokens, passwords, and unmasked PII', 'Screenshot dimensions', 'Timestamp'],
          correctIndex: 1,
          explanation: 'CI reports are widely shared; always scrub credentials and sensitive user data.'
        }
      ],
      badgeReward: 'Report Sleuth',
      playgroundType: 'hooks'
    }
  ]
};
