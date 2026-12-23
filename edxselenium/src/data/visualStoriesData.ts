import { VisualStory } from '../types';

export const visualStories: Record<string, VisualStory> = {
  // CHAPTER 1: CORE & LOCATORS
  'webdriver-w3c-selenium-manager': {
    title: 'The Monday Morning Chrome Auto-Update Outage',
    emoji: '🚗',
    tagline: 'Selenium 4 speaks W3C WebDriver directly and resolves drivers automatically.',
    storyScenario: 'Chrome silently auto-updated on every dev laptop, breaking 150 tests with `SessionNotCreatedException`. Built-in Selenium Manager removes manual driver binaries completely.',
    theProblemWithoutIt: {
      codeSnippet: '// ❌ Hardcoded binary path:\nSystem.setProperty("webdriver.chrome.driver", "./drivers/chromedriver.exe");',
      description: 'Every browser update breaks local runs and CI pipelines until someone commits a new binary.'
    },
    theSolution: {
      codeSnippet: '// ✅ Selenium 4 Manager:\nWebDriver driver = new ChromeDriver(options);\n// Always call driver.quit() in finally!',
      description: 'Selenium Manager auto-fetches and caches the exact matching driver version on demand.'
    },
    visualSteps: [
      { label: 'Test Code', sublabel: 'Calls ChromeDriver(options)', accent: 'cyan' },
      { label: 'Selenium Manager', sublabel: 'Matches & caches driver binary', accent: 'amber' },
      { label: 'W3C Session', sublabel: 'Direct HTTP JSON to browser', accent: 'emerald' }
    ],
    realLifeExamples: [
      { icon: '🔁', title: 'Zero Drift', desc: 'CI upgrades Chrome smoothly without manual driver commits.' },
      { icon: '🧹', title: 'Clean Exit', desc: 'Always use `quit()` instead of `close()` to avoid zombie processes.' }
    ],
    teachingTakeaway: 'Let Selenium Manager handle browser drivers and always terminate sessions with `driver.quit()`.'
  },
  'locator-hierarchy-relative': {
    title: 'One Wrapper Div Broke 64 Tests',
    emoji: '🎯',
    tagline: 'Locate elements by semantic contract — never by brittle DOM nesting.',
    storyScenario: 'Adding a single flex wrapper div in the checkout page broke 64 tests written with `/html/body/div[2]/form/button`. Switching to `[data-testid]` and Relative Locators ended selector churn.',
    theProblemWithoutIt: {
      codeSnippet: '// ❌ Brittle absolute XPath:\nBy.xpath("/html/body/div[2]/div[3]/main/form/button[1]")',
      description: 'Any layout or CSS refactor shatters dozens of unrelated tests.'
    },
    theSolution: {
      codeSnippet: '// ✅ Semantic ID / Relative Locator:\nBy.cssSelector("[data-testid=\'checkout-submit\']")\nwith(By.tagName("input")).below(By.id("email-label"))',
      description: 'Anchor selectors on stable IDs, `data-testid`, clean CSS, or visual adjacency.'
    },
    visualSteps: [
      { label: 'ID / TestID', sublabel: 'Highest priority refactor-proof contract', accent: 'emerald' },
      { label: 'Clean CSS / XPath', sublabel: 'Use XPath only for text/parent axis', accent: 'cyan' },
      { label: 'Relative Locator', sublabel: 'above / below / toLeftOf / near', accent: 'purple' }
    ],
    realLifeExamples: [
      { icon: '🎨', title: 'CSS Refactors', desc: 'Tailwind rewrites leave `data-testid` tests 100% green.' },
      { icon: '🧾', title: 'Dynamic Forms', desc: 'Relative Locators pair labels and inputs cleanly.' }
    ],
    teachingTakeaway: 'Follow the hierarchy: `id`/`data-testid` → concise CSS → semantic XPath → Relative Locators.'
  },
  'core-actions-select-uploads-alerts': {
    title: 'The Upload Button That Opened an Uncontrollable OS Dialog',
    emoji: '📂',
    tagline: 'Send file paths straight to `<input type="file">` and wait for native alerts.',
    storyScenario: 'Clicking the styled Upload button froze CI forever behind an OS file picker dialog. Passing the absolute path via `sendKeys()` uploaded the file instantly in headless mode.',
    theProblemWithoutIt: {
      codeSnippet: '// ❌ Clicking OS dialog trigger:\ndriver.findElement(By.id("upload-btn")).click(); // Freezes CI!',
      description: 'WebDriver cannot interact with native OS file explorer popups.'
    },
    theSolution: {
      codeSnippet: '// ✅ Direct input upload + alert wait:\nfileInput.sendKeys(path.toAbsolutePath().toString());\nwait.until(ExpectedConditions.alertIsPresent()).accept();',
      description: 'Target `<input type="file">` directly, use `Select` for `<select>`, and wait for alerts explicitly.'
    },
    visualSteps: [
      { label: 'Select API', sublabel: 'Use Select only on native <select>', accent: 'cyan' },
      { label: 'File Upload', sublabel: 'sendKeys(absolutePath) to input', accent: 'amber' },
      { label: 'Alert Switch', sublabel: 'Wait for alertIsPresent() first', accent: 'emerald' }
    ],
    realLifeExamples: [
      { icon: '📄', title: 'PDF Upload', desc: 'Works identically in Linux Docker headless Chrome.' },
      { icon: '⚠️', title: 'Confirm Dialogs', desc: 'Verify alert text before calling `.accept()` or `.dismiss()`.' }
    ],
    teachingTakeaway: 'Never click OS file pickers — send absolute paths to `<input type="file">` directly.'
  },
  'windows-tabs-iframes-shadow-dom': {
    title: 'The Invisible Stripe Card Input',
    emoji: '🪟',
    tagline: 'Switch into tabs, iframes, and open Shadow Roots before locating controls.',
    storyScenario: 'A visible card number input kept throwing `NoSuchElementException` until the test switched into Stripe’s `<iframe>` — and returned via `defaultContent()` afterward.',
    theProblemWithoutIt: {
      codeSnippet: '// ❌ Searching top-level DOM only:\ndriver.findElement(By.name("cardnumber")); // NoSuchElement!',
      description: 'WebDriver scopes searches strictly to the current browsing context.'
    },
    theSolution: {
      codeSnippet: '// ✅ Cross context cleanly:\ndriver.switchTo().frame(stripeIframe);\nSearchContext root = host.getShadowRoot();',
      description: 'Step into iframes/tabs explicitly, use Selenium 4 `getShadowRoot()` for Shadow DOM, then exit.'
    },
    visualSteps: [
      { label: 'Window Handle', sublabel: 'Save parent before opening popup tab', accent: 'cyan' },
      { label: 'Iframe Context', sublabel: 'Switch in, act, call defaultContent()', accent: 'amber' },
      { label: 'Shadow Root', sublabel: 'Native host.getShadowRoot().find()', accent: 'emerald' }
    ],
    realLifeExamples: [
      { icon: '💳', title: 'Payment Iframes', desc: 'Stripe, Adyen, and PayPal render inputs inside iframes.' },
      { icon: '🧩', title: 'Web Components', desc: 'Design systems encapsulate buttons inside open Shadow DOM.' }
    ],
    teachingTakeaway: 'When a visible element can’t be found, check tab handles, iframes, and Shadow DOM boundaries.'
  },
  'actions-api-gestures': {
    title: 'The Hover Menu That Vanished Before Clicking',
    emoji: '🖱️',
    tagline: 'Chain complex pointer/keyboard gestures — and never forget `.perform()`.',
    storyScenario: 'A navigation submenu unmounted the instant the cursor moved away. Using `Actions.moveToElement().pause().click().perform()` worked reliably across browsers.',
    theProblemWithoutIt: {
      codeSnippet: '// ❌ Missing perform():\nnew Actions(driver).moveToElement(menu).click(item); // Does nothing!',
      description: 'Forgetting `.perform()` silently builds the chain without sending any browser commands.'
    },
    theSolution: {
      codeSnippet: '// ✅ Complete W3C Actions chain:\nnew Actions(driver).moveToElement(menu).click(item).perform();',
      description: 'Queue hover, drag-and-drop, keyboard chords, and scroll wheel actions and dispatch together.'
    },
    visualSteps: [
      { label: 'Build Chain', sublabel: 'Queue move, keyDown, pause, scroll', accent: 'cyan' },
      { label: 'Call .perform()', sublabel: 'Send W3C Actions payload to browser', accent: 'amber' },
      { label: 'Verify Result', sublabel: 'Assert menu/drop state cleanly', accent: 'emerald' }
    ],
    realLifeExamples: [
      { icon: '📌', title: 'Kanban Boards', desc: 'Automate card drags with `dragAndDrop(src, dst)`.' },
      { icon: '⌨️', title: 'Shortcuts', desc: 'Select-all and copy via `Keys.chord(...)`.' }
    ],
    teachingTakeaway: 'Every `Actions` sequence is lazy — always terminate it with `.perform()`.'
  },

  // CHAPTER 2: WAITS
  'thread-sleep-vs-implicit-explicit': {
    title: 'Adding 45 Minutes to CI With "Just a Small Sleep"',
    emoji: '⏱️',
    tagline: 'Thread.sleep() is simultaneously too slow on fast machines and too flaky on slow ones.',
    storyScenario: 'Two 3-second sleeps per test burned 40 idle minutes on every 400-test build — and still failed whenever CI spiked briefly past 3 seconds.',
    theProblemWithoutIt: {
      codeSnippet: '// ❌ Hard sleep + mixed implicit wait:\nimplicitlyWait(10s); Thread.sleep(3000); wait.until(...); // 20s+ hang!',
      description: 'Hard sleeps waste time while mixing implicit + explicit waits creates unpredictable delays.'
    },
    theSolution: {
      codeSnippet: '// ✅ Explicit wait only:\nimplicitlyWait(Duration.ZERO);\nwait.until(visibilityOfElementLocated(toast));',
      description: 'Zero out implicit wait and let `WebDriverWait` return the exact millisecond the UI is ready.'
    },
    visualSteps: [
      { label: 'Zero Implicit', sublabel: 'implicitlyWait(Duration.ZERO)', accent: 'rose' },
      { label: 'Explicit Poll', sublabel: 'Checks DOM state every 500ms', accent: 'cyan' },
      { label: 'Instant Exit', sublabel: 'Proceeds the moment condition passes', accent: 'emerald' }
    ],
    realLifeExamples: [
      { icon: '⚡', title: 'Faster CI', desc: 'Replacing sleeps often cuts suite time by 30–60%.' },
      { icon: '🎯', title: 'Predictable Timeouts', desc: 'No surprise 20s hangs when an element is missing.' }
    ],
    teachingTakeaway: 'Keep implicit wait at `0s` and ban `Thread.sleep()` in favor of explicit waits.'
  },
  'webdriverwait-expected-conditions': {
    title: 'Waiting for the Elevator Doors to Open, Not Just the Shaft',
    emoji: '🛗',
    tagline: 'Match your ExpectedCondition to the exact state transition your action requires.',
    storyScenario: 'Using `presenceOfElementLocated` found the Pay button hiding behind a loading spinner. Switching to `invisibilityOfElementLocated(spinner)` + `elementToBeClickable(payBtn)` killed the flake.',
    theProblemWithoutIt: {
      codeSnippet: '// ❌ Checking DOM presence only:\nwait.until(presenceOfElementLocated(payBtn)).click(); // Disabled/hidden!',
      description: 'An element can exist in the DOM while invisible or covered by a loader.'
    },
    theSolution: {
      codeSnippet: '// ✅ Exact readiness state:\nwait.until(invisibilityOfElementLocated(spinner));\nwait.until(elementToBeClickable(payBtn)).click();',
      description: 'Wait for visibility, clickability, spinner dismissal, or URL updates explicitly.'
    },
    visualSteps: [
      { label: 'Loader Gone', sublabel: 'invisibilityOfElementLocated(spinner)', accent: 'amber' },
      { label: 'Clickable', sublabel: 'Visible AND enabled before click()', accent: 'cyan' },
      { label: 'State Assert', sublabel: 'urlContains / textToBePresent', accent: 'emerald' }
    ],
    realLifeExamples: [
      { icon: '🌀', title: 'Skeletons', desc: 'Wait for shimmer loaders to unmount before counting rows.' },
      { icon: '🧾', title: 'Redirects', desc: 'Confirm checkout redirect with `urlContains("/receipt")`.' }
    ],
    teachingTakeaway: 'Pick `elementToBeClickable` for clicks and `visibilityOfElementLocated` for assertions.'
  },
  'fluentwait-custom-polling': {
    title: 'Checking a Slow-Cooker Every Minute Instead of Every Second',
    emoji: '🍲',
    tagline: 'Tune polling intervals, ignored exceptions, and custom failure messages cleanly.',
    storyScenario: 'An async CSV export polled the server and swapped badge DOM nodes dynamically. A `FluentWait` with custom message and `ignoring(StaleElementReferenceException.class)` made it rock solid.',
    theProblemWithoutIt: {
      codeSnippet: '// ❌ Cryptic timeout:\n// TimeoutException: Expected condition failed (no context!)',
      description: 'Default timeouts without messages make CI debugging painful.'
    },
    theSolution: {
      codeSnippet: '// ✅ FluentWait:\n.withTimeout(15s).pollingEvery(250ms)\n.ignoring(StaleElementReferenceException.class)\n.withMessage("Export badge never reached READY")',
      description: 'Customize cadence, narrow ignored exceptions, and write readable failure messages.'
    },
    visualSteps: [
      { label: 'Set Cadence', sublabel: '250ms UI poll or 1s async job poll', accent: 'cyan' },
      { label: 'Ignore Transient', sublabel: 'Only specific transient DOM errors', accent: 'amber' },
      { label: 'Clear Message', sublabel: 'Human-friendly CI timeout output', accent: 'emerald' }
    ],
    realLifeExamples: [
      { icon: '📤', title: 'Async Exports', desc: 'Poll status badges without hammering the browser.' },
      { icon: '🔍', title: 'Debug Speed', desc: 'Descriptive `.withMessage()` cuts triage time in half.' }
    ],
    teachingTakeaway: 'Use `FluentWait` for custom polling cadence, narrow exception ignores, and clear error context.'
  },
  'stale-element-reference': {
    title: 'Bookmarking a Coffee Cup That the Waiter Just Cleared',
    emoji: '☕',
    tagline: 'Store `By` locators — never cached `WebElement` references across re-renders.',
    storyScenario: 'Debounced table filtering replaced the matching row 180ms after typing, killing the cached `WebElement` handle mid-click with `StaleElementReferenceException`.',
    theProblemWithoutIt: {
      codeSnippet: '// ❌ Cached WebElement:\nWebElement row = driver.findElement(By.cssSelector("tr.first"));\nsearch("alice");\nrow.click(); // StaleElementReferenceException!',
      description: 'React/Angular/Vue swap DOM nodes on updates, invalidating old element pointers.'
    },
    theSolution: {
      codeSnippet: '// ✅ Refetch via By locator:\nnew WebDriverWait(driver, 10s)\n  .ignoring(StaleElementReferenceException.class)\n  .until(d -> { d.findElement(rowLocator).click(); return true; });',
      description: 'Keep `By` locators in Page Objects and re-locate fresh DOM nodes on every action.'
    },
    visualSteps: [
      { label: 'DOM Re-Renders', sublabel: 'Old WebElement handle detaches', accent: 'rose' },
      { label: 'Store By Only', sublabel: 'Never cache mutable WebElements', accent: 'cyan' },
      { label: 'Fresh Lookup', sublabel: 'Re-find & act inside wait loop', accent: 'emerald' }
    ],
    realLifeExamples: [
      { icon: '📊', title: 'Data Grids', desc: 'Wait for `stalenessOf(oldRow)` after clicking Next Page.' },
      { icon: '⚛️', title: 'React SPAs', desc: 'Re-fetching via `By` survives virtual DOM updates.' }
    ],
    teachingTakeaway: 'Keep `By` locators, not `WebElement` caches — and use `stalenessOf` intentionally for reloads.'
  },
  'click-intercepted-page-load': {
    title: 'The Cookie Banner That Only Covered the Button on CI',
    emoji: '🍪',
    tagline: 'Fix real overlays and viewport differences; use `PageLoadStrategy.EAGER` wisely.',
    storyScenario: 'Tests passed on 4K dev monitors but failed every CI run because a fixed cookie banner sat directly over the Save button at 1280×720.',
    theProblemWithoutIt: {
      codeSnippet: '// ❌ Blind JS click cheat:\njs.executeScript("arguments[0].click()", btn); // Hides real UX bug!',
      description: 'JS clicks bypass hit-testing and let broken overlays ship straight to users.'
    },
    theSolution: {
      codeSnippet: '// ✅ Scroll center + EAGER strategy:\noptions.setPageLoadStrategy(PageLoadStrategy.EAGER);\njs.executeScript("arguments[0].scrollIntoView({block:\'center\'});", btn);\nbtn.click();',
      description: 'Center targets away from sticky bars and avoid blocking on slow third-party ad assets.'
    },
    visualSteps: [
      { label: 'Dismiss Overlay', sublabel: 'Handle real banners/toasts first', accent: 'amber' },
      { label: 'Center Scroll', sublabel: 'Clear sticky navbar & footer', accent: 'cyan' },
      { label: 'Real Click', sublabel: 'Prove a real user can click it', accent: 'emerald' }
    ],
    realLifeExamples: [
      { icon: '🖥️', title: 'Viewport Parity', desc: 'Pin `--window-size=1440,900` locally and in CI.' },
      { icon: '⚡', title: 'EAGER Loads', desc: 'Stop waiting for slow external trackers on `driver.get()`.' }
    ],
    teachingTakeaway: 'Solve real click interceptions instead of cheating with JS clicks, and match CI viewport sizes.'
  },

  // CHAPTER 3: FRAMEWORK & POM
  'clean-pom-vs-pagefactory': {
    title: 'TV Remote Buttons vs Exposed Circuit Wiring',
    emoji: '📺',
    tagline: 'Clean `By`-locator Page Objects beat bloated `@FindBy` PageFactory proxies.',
    storyScenario: 'A 1,800-line `DashboardPage` mixed 40 assertions and `@FindBy` proxies. Refactoring into small `By`-locator Page + Component classes cut maintenance time dramatically.',
    theProblemWithoutIt: {
      codeSnippet: '// ❌ Legacy PageFactory + assertions inside POM:\n@FindBy(id="btn") WebElement btn;\npublic void save() { btn.click(); assertEquals(...); }',
      description: 'Mixing assertions in POMs and using static `@FindBy` breaks dynamic locators and reuse.'
    },
    theSolution: {
      codeSnippet: '// ✅ Clean By-locator POM:\nprivate final By submit = By.cssSelector("[data-testid=\'login-btn\']");\npublic DashboardPage loginAs(String u, String p) { ... }',
      description: 'Store `By` locators, expose domain actions, and keep assertions in test methods.'
    },
    visualSteps: [
      { label: 'By Locators', sublabel: 'Immutable & parameterized-friendly', accent: 'cyan' },
      { label: 'Domain Actions', sublabel: 'Readable methods returning next page', accent: 'amber' },
      { label: 'Test Assertions', sublabel: 'Explicit intent inside @Test methods', accent: 'emerald' }
    ],
    realLifeExamples: [
      { icon: '🧩', title: 'Components', desc: 'Reuse `NavbarComponent` across every page object.' },
      { icon: '🔧', title: 'Single Fix', desc: 'DOM change updates 1 page file instead of 50 tests.' }
    ],
    teachingTakeaway: 'Use clean `By`-locator POMs with cohesive components — keep assertions in tests.'
  },
  'threadlocal-webdriver-factory': {
    title: 'Four Chefs Fighting Over One Stove',
    emoji: '🧵',
    tagline: 'Parallel execution requires `ThreadLocal<WebDriver>` — never a shared static field.',
    storyScenario: 'Turning on `parallel="methods"` crashed half the suite with `NoSuchSessionException` because Thread B quit the single shared static `WebDriver` mid-test.',
    theProblemWithoutIt: {
      codeSnippet: '// ❌ Static driver race condition:\npublic static WebDriver driver; // Parallel threads collide!',
      description: 'Threads hijack each other’s cookies, URLs, and browser shutdowns.'
    },
    theSolution: {
      codeSnippet: '// ✅ ThreadLocal factory:\nprivate static final ThreadLocal<WebDriver> TL = new ThreadLocal<>();\nd.quit(); TL.remove();',
      description: 'Isolate one `WebDriver` per worker thread and call `TL.remove()` after quitting.'
    },
    visualSteps: [
      { label: 'Thread Starts', sublabel: 'DriverFactory.init(browser)', accent: 'cyan' },
      { label: 'Isolated Run', sublabel: 'DriverFactory.get() returns own browser', accent: 'purple' },
      { label: 'Clean Quit', sublabel: 'quit() + TL.remove() prevents leaks', accent: 'emerald' }
    ],
    realLifeExamples: [
      { icon: '⚡', title: '4x Speedup', desc: 'Safe parallel suites run dramatically faster in CI.' },
      { icon: '🧠', title: 'Leak-Free', desc: '`TL.remove()` frees references in reused thread pools.' }
    ],
    teachingTakeaway: 'Always isolate drivers with `ThreadLocal<WebDriver>` and call `remove()` on teardown.'
  },
  'test-runners-hooks-retries': {
    title: 'The Silent Retry Analyzer That Hid a Real Checkout Outage',
    emoji: '🚦',
    tagline: 'Keep tests independent, guarantee teardown, and log retries loudly as flakes.',
    storyScenario: 'Blindly retrying failed tests 3 times turned a real 50% payment bug green until customers reported checkout failures in production.',
    theProblemWithoutIt: {
      codeSnippet: '// ❌ Silent 3x retry + fragile ordering:\n@Test(priority = 2) // Fails alone!\nretryCount = 3; // Hides real bugs',
      description: 'Order-dependent tests break parallelism; silent retries hide degrading quality.'
    },
    theSolution: {
      codeSnippet: '// ✅ Always-run teardown + tagged suites:\n@AfterMethod(alwaysRun = true) public void tearDown() { DriverFactory.quit(); }\n@Test(groups = {"smoke"})',
      description: 'Run independent tagged groups and track flaky retries visibly in reporting.'
    },
    visualSteps: [
      { label: 'Smoke Gate', sublabel: 'Fast PR checks (<5 min)', accent: 'cyan' },
      { label: 'Safe Teardown', sublabel: 'alwaysRun = true closes every browser', accent: 'amber' },
      { label: 'Track Flakes', sublabel: 'Surface retried passes as warnings', accent: 'emerald' }
    ],
    realLifeExamples: [
      { icon: '🏷️', title: 'Group Tags', desc: 'Split `smoke`, `regression`, and `quarantine` cleanly.' },
      { icon: '📉', title: 'Flake Budget', desc: 'Measure flake rate weekly alongside pass rate.' }
    ],
    teachingTakeaway: 'Keep every test independent, guarantee teardown with `alwaysRun = true`, and never hide retries.'
  },
  'data-driven-testing': {
    title: 'One Cookie Cutter, Twenty Flavors',
    emoji: '🍪',
    tagline: 'Feed Git-friendly JSON/CSV rows into one clean parameterized test method.',
    storyScenario: 'Adding a required phone field forced engineers to patch 18 copy-pasted tax tests. Moving to one JSON-backed `@DataProvider` turned future changes into a single edit.',
    theProblemWithoutIt: {
      codeSnippet: '// ❌ Copy-paste sprawl:\ntestUS(), testUK(), testIN(), testDE()... // 18 duplicates!',
      description: 'Duplicating test bodies multiplies maintenance cost on every UI update.'
    },
    theSolution: {
      codeSnippet: '// ✅ Parameterized record rows:\n@DataProvider(name = "loginCases", parallel = true)\n// Named case label in every row!',
      description: 'Drive permutations from readable CSV/JSON/Record data providers.'
    },
    visualSteps: [
      { label: 'Text Dataset', sublabel: 'Git-friendly JSON or CSV rows', accent: 'cyan' },
      { label: 'DataProvider', sublabel: 'Streams typed named cases', accent: 'amber' },
      { label: 'One Test Body', sublabel: 'Zero duplicated assertions', accent: 'emerald' }
    ],
    realLifeExamples: [
      { icon: '🌍', title: 'Localization', desc: 'Test currency/tax rules across regions in 1 method.' },
      { icon: '🔍', title: 'PR Diffs', desc: 'JSON/CSV review cleanly unlike binary `.xlsx` blobs.' }
    ],
    teachingTakeaway: 'Prefer Git-friendly CSV/JSON datasets with readable case names for data-driven tests.'
  },
  'config-env-secrets-hygiene': {
    title: 'Don’t Tape the Ignition Key to the Dashboard',
    emoji: '🔑',
    tagline: 'Layer environment profiles with CLI/CI overrides and zero committed secrets.',
    storyScenario: 'A security scan caught staging admin passwords sitting inside `config.properties`. Moving them to CI secrets + env overrides fixed the audit cleanly.',
    theProblemWithoutIt: {
      codeSnippet: '// ❌ Hardcoded env & secret:\nString url = "https://staging.app";\nString pwd = "AdminPassword123!";',
      description: 'Hardcoded URLs block multi-env CI; committed passwords leak credentials in Git.'
    },
    theSolution: {
      codeSnippet: '// ✅ Layered env lookup:\nSystem.getProperty(key) -> System.getenv(KEY) -> fail fast!',
      description: 'Inject secrets from CI vaults and validate required keys eagerly at startup.'
    },
    visualSteps: [
      { label: 'Defaults', sublabel: 'Safe non-secret profile defaults', accent: 'cyan' },
      { label: 'CI Overrides', sublabel: '-Denv=staging & secret env vars', accent: 'amber' },
      { label: 'Fail Fast', sublabel: 'Error clearly if config key missing', accent: 'emerald' }
    ],
    realLifeExamples: [
      { icon: '🔄', title: 'Env Switching', desc: 'Run identical code against dev, staging, or preview URLs.' },
      { icon: '🛡️', title: 'Secret Vaults', desc: 'GitHub Actions Secrets stay masked in logs.' }
    ],
    teachingTakeaway: 'Keep secrets strictly out of Git and fail fast on missing environment configuration.'
  },

  // CHAPTER 4: BIDI & HYBRID
  'webdriver-bidi-cdp-events': {
    title: 'An Open Phone Line to the Browser Console & Network',
    emoji: '📡',
    tagline: 'Catch silent JS exceptions and stub flaky APIs with W3C WebDriver BiDi.',
    storyScenario: 'A test passed visually while a broken analytics widget threw uncaught `TypeError` in DevTools. A BiDi `LogInspector` caught it instantly on the next commit.',
    theProblemWithoutIt: {
      codeSnippet: '// ❌ Blind to console/network:\nassertTrue(heading.isDisplayed()); // Ignores fatal JS crashes!',
      description: 'Classic request-response WebDriver misses background JS errors and 500 API calls.'
    },
    theSolution: {
      codeSnippet: '// ✅ WebDriver BiDi LogInspector:\nlogInspector.onJavaScriptException(err -> jsErrors.add(err.getText()));',
      description: 'Stream console errors, exceptions, and network events across Chrome, Firefox & Edge.'
    },
    visualSteps: [
      { label: 'Open BiDi Socket', sublabel: 'Cross-browser W3C event stream', accent: 'cyan' },
      { label: 'Listen Events', sublabel: 'Console errors & network stubs', accent: 'amber' },
      { label: 'Fail Fast', sublabel: 'Catch hidden frontend regressions', accent: 'emerald' }
    ],
    realLifeExamples: [
      { icon: '🐞', title: 'Silent Crashes', desc: 'Fail CI on uncaught React/Angular runtime errors.' },
      { icon: '🚧', title: 'API Stubs', desc: 'Simulate 503 error banners deterministically.' }
    ],
    teachingTakeaway: 'Prefer W3C WebDriver BiDi listeners to catch silent console and network failures automatically.'
  },
  'sub-second-auth-bypass': {
    title: 'Keep Your Stamped Boarding Pass Instead of Re-Clearing Security',
    emoji: '⚡',
    tagline: 'Skip repetitive UI logins by injecting API-fetched cookies or localStorage tokens.',
    storyScenario: '180 tests each wasted 4 seconds typing email/password through the UI. REST API login + cookie injection shaved 12 minutes off the regression suite immediately.',
    theProblemWithoutIt: {
      codeSnippet: '// ❌ Typing login 180 times:\nloginPage.typeEmail(...).typePass(...).click(); // 12 mins wasted!',
      description: 'Re-running the login UI on every test makes suites slow and multiplies flake risk.'
    },
    theSolution: {
      codeSnippet: '// ✅ API token + same-origin cookie:\ndriver.get(origin + "/robots.txt");\ndriver.manage().addCookie(sessionCookie);',
      description: 'Keep 2–3 dedicated login UI tests, and bypass login everywhere else in <250ms.'
    },
    visualSteps: [
      { label: 'API Login', sublabel: 'POST /auth returns JWT/cookie', accent: 'cyan' },
      { label: 'Hit Origin', sublabel: 'Load lightweight same-origin page', accent: 'amber' },
      { label: 'Inject & Go', sublabel: 'Open /dashboard authenticated', accent: 'emerald' }
    ],
    realLifeExamples: [
      { icon: '👥', title: 'Multi-Role', desc: 'Switch between admin, editor, and guest instantly.' },
      { icon: '⏱️', title: '10x Faster Setup', desc: 'Bypass 4s UI forms in 240ms via API.' }
    ],
    teachingTakeaway: 'Test the login UI once; bypass it via same-origin cookie/localStorage injection everywhere else.'
  },
  'screenshots-failure-listeners': {
    title: 'The Dashcam That Saves Footage When a Test Crashes',
    emoji: '📸',
    tagline: 'Automatically attach PNG screenshots and current URL on every CI failure.',
    storyScenario: 'A bare `TimeoutException` gave no clue until the auto-attached Allure PNG revealed a maintenance banner pushing the Submit button offscreen.',
    theProblemWithoutIt: {
      codeSnippet: '// ❌ Bare CI log:\nTimeoutException: waiting for visibility of By.id("submit")',
      description: 'Without visual evidence, debugging CI-only failures wastes hours.'
    },
    theSolution: {
      codeSnippet: '// ✅ onTestFailure (BEFORE quit!):\nbyte[] png = ((TakesScreenshot) driver).getScreenshotAs(BYTES);\nAllure.addAttachment("Failure Screenshot", "image/png", ...);',
      description: 'Capture PNG bytes + URL inside your test listener while the browser is still open.'
    },
    visualSteps: [
      { label: 'Assert Fails', sublabel: 'ITestListener.onTestFailure fires', accent: 'rose' },
      { label: 'Snap & URL', sublabel: 'Capture screenshot BEFORE quit()', accent: 'amber' },
      { label: 'Attach Report', sublabel: 'Embed directly in Allure / Extent', accent: 'emerald' }
    ],
    realLifeExamples: [
      { icon: '🕵️', title: '10s Triage', desc: 'Spot banners, 404s, or login redirects at a glance.' },
      { icon: '📜', title: 'Full Page', desc: 'Capture full scrollable DOM in Firefox natively.' }
    ],
    teachingTakeaway: 'Capture failure screenshots and current URLs automatically *before* calling `driver.quit()`.'
  },
  'hybrid-e2e-api-seeding': {
    title: 'Pre-Chop Ingredients Backstage Before Rolling the Camera',
    emoji: '🥗',
    tagline: 'Seed isolated per-test data via REST API, verify the UI flow, and clean up.',
    storyScenario: 'Two parallel tests tried to cancel the same shared staging `order_id = 101` and collided randomly. Per-test API seeding eliminated shared-state flakes completely.',
    theProblemWithoutIt: {
      codeSnippet: '// ❌ Shared mutable record:\nopenOrder("101").cancel(); // Breaks in parallel!',
      description: 'Hardcoded shared data guarantees race conditions under parallel CI execution.'
    },
    theSolution: {
      codeSnippet: '// ✅ Seed -> Verify -> Cleanup:\nString id = orderApi.createPendingOrder(...);\ntry { uiCancel(id); } finally { orderApi.deleteQuietly(id); }',
      description: 'Create unique state per test via HTTP and always remove it in teardown.'
    },
    visualSteps: [
      { label: 'API Seed', sublabel: 'Create unique isolated resource', accent: 'cyan' },
      { label: 'UI Journey', sublabel: 'Test only the target user flow', accent: 'amber' },
      { label: 'API Cleanup', sublabel: 'Delete record in finally block', accent: 'emerald' }
    ],
    realLifeExamples: [
      { icon: '🛒', title: 'Order Flows', desc: 'Skip 6 setup clicks and jump straight to Cancel/Refund.' },
      { icon: '🧵', title: 'Parallel Safe', desc: 'Zero collisions across 10 concurrent browser threads.' }
    ],
    teachingTakeaway: 'Use REST APIs for test preconditions and cleanup; reserve the browser for user verification.'
  },
  'axe-core-a11y-perf-marks': {
    title: 'Check Headlights & Stopwatch While You’re Already on the Track',
    emoji: '♿',
    tagline: 'Piggyback WCAG `axe-core` audits and Navigation Timing onto existing Selenium runs.',
    storyScenario: 'A UI refresh dropped `aria-label` from 3 icon buttons. One `AxeBuilder` scan inside the checkout smoke test caught the accessibility regression on the very next PR.',
    theProblemWithoutIt: {
      codeSnippet: '// ❌ Zero automated a11y checks:\n// Missing labels & bad contrast reach production silently',
      description: 'Manual audits happen once a year — regressions sneak in every sprint.'
    },
    theSolution: {
      codeSnippet: '// ✅ Gate critical WCAG first:\nResults r = new AxeBuilder().withTags("wcag2a", "wcag2aa").analyze(driver);\nassertTrue(criticalViolations(r).isEmpty());',
      description: 'Scan key routes with `axe-core` and log Navigation Timing trends alongside E2E checks.'
    },
    visualSteps: [
      { label: 'Render Page', sublabel: 'Browser already loaded target route', accent: 'cyan' },
      { label: 'Run axe-core', sublabel: 'Filter critical & serious violations', accent: 'amber' },
      { label: 'Log Timings', sublabel: 'Track TTFB / DOMContentLoaded trend', accent: 'emerald' }
    ],
    realLifeExamples: [
      { icon: '🎨', title: 'Contrast', desc: 'Catch unreadable button text automatically in PRs.' },
      { icon: '📊', title: 'Perf Trends', desc: 'Notice sudden 3s load regressions early.' }
    ],
    teachingTakeaway: 'Add `axe-core` critical gates on high-value flows and track navigation timings as trends.'
  },

  // CHAPTER 5: GRID 4 & CI/CD
  'selenium-grid-4-architecture': {
    title: 'An Airport Terminal Routing Flights to Open Browser Gates',
    emoji: '🛫',
    tagline: 'Grid 4 splits Router, Distributor, Session Map, and Nodes cleanly.',
    storyScenario: 'Moving a 300-test suite from 1 serial laptop browser (52 min) to Grid 4 with 10 concurrent browser slots slashed runtime under 6 minutes.',
    theProblemWithoutIt: {
      codeSnippet: '// ❌ Serial local execution:\n// 300 tests × 10s = 50 minutes waiting on 1 browser!',
      description: 'Single-machine serial suites bottleneck every team release.'
    },
    theSolution: {
      codeSnippet: '// ✅ Single URL switch to Grid 4:\nnew RemoteWebDriver(new URL("http://grid:4444"), options);',
      description: 'Router dispatches sessions through Distributor to available browser Nodes tracked in Session Map.'
    },
    visualSteps: [
      { label: 'Router (:4444)', sublabel: 'Single entry point for CI clients', accent: 'cyan' },
      { label: 'Distributor', sublabel: 'Matches capabilities to free Node', accent: 'purple' },
      { label: 'Session Map', sublabel: 'Routes live session commands fast', accent: 'emerald' }
    ],
    realLifeExamples: [
      { icon: '🧩', title: 'Standalone', desc: 'One command for local Grid testing.' },
      { icon: '☸️', title: 'Distributed', desc: 'Auto-scale Nodes horizontally on Kubernetes.' }
    ],
    teachingTakeaway: 'Point `RemoteWebDriver` at Grid 4’s Router (`:4444`) and scale Nodes cleanly behind it.'
  },
  'dockerized-grid-vnc-video': {
    title: 'The 64MB `/dev/shm` Trap That Crashed Chrome in Docker',
    emoji: '🐳',
    tagline: 'Pin Grid images, set `shm_size: 2gb`, and debug live via noVNC (`:7900`).',
    storyScenario: 'Docker’s default 64MB shared memory caused random Chrome tab crashes until adding `shm_size: 2gb` made parallel container nodes rock solid.',
    theProblemWithoutIt: {
      codeSnippet: '# ❌ Missing shm_size + floating :latest:\nimage: selenium/node-chrome:latest  # Random tab crashes!',
      description: 'Default 64MB `/dev/shm` starves Chromium renderers under load.'
    },
    theSolution: {
      codeSnippet: '# ✅ Pinned version + 2GB shm + noVNC:\nimage: selenium/node-chrome:4.27.0\nshm_size: 2gb\nports: ["7900:7900"]',
      description: 'Run pinned Hub + browser nodes with 2GB shared memory and optional video recording sidecars.'
    },
    visualSteps: [
      { label: 'Pin Tags', sublabel: 'Lock Hub & Node versions (4.27.0)', accent: 'cyan' },
      { label: 'shm_size: 2gb', sublabel: 'Eliminate Chromium tab crashes', accent: 'amber' },
      { label: 'noVNC (:7900)', sublabel: 'Watch live runs or record video', accent: 'emerald' }
    ],
    realLifeExamples: [
      { icon: '🎥', title: 'Video Sidecars', desc: 'Save MP4 recordings for failed CI runs.' },
      { icon: '🧼', title: 'Clean Nodes', desc: 'Fresh identical browser environment every session.' }
    ],
    teachingTakeaway: 'Always set `shm_size: 2gb` and pin image versions on Dockerized Selenium Grid nodes.'
  },
  'parallel-tuning-cloud-grids': {
    title: 'Twenty Delivery Trucks on a Two-Lane Road',
    emoji: '🚚',
    tagline: 'Right-size concurrency to vCPU/RAM and burst to cloud grids for Safari/mobile.',
    storyScenario: 'Cranking `threadCount` from 4 to 20 on a 4-core CI runner saturated CPU at 100% and tripled false timeout flakes. Tuning back to 4–6 sessions fixed speed AND stability.',
    theProblemWithoutIt: {
      codeSnippet: '// ❌ Over-subscribing CI CPU:\nthreadCount = 20 on 2 vCPU -> CPU thrashing & timeouts!',
      description: 'Too many browsers fighting for CPU slow rendering and trigger spurious flakes.'
    },
    theSolution: {
      codeSnippet: '// ✅ Right-sized Docker + Cloud burst:\n// PR: 4-6 Chrome Docker slots | Nightly: BrowserStack Safari/iOS',
      description: 'Match parallel threads to hardware and delegate real macOS/mobile matrices to cloud grids.'
    },
    visualSteps: [
      { label: 'Size to Hardware', sublabel: '~1–1.5 browser sessions per vCPU', accent: 'cyan' },
      { label: 'Fast PR Lane', sublabel: 'Chromium smoke suite on every PR', accent: 'amber' },
      { label: 'Cloud Matrix', sublabel: 'Safari/iOS/Android on nightly runs', accent: 'emerald' }
    ],
    realLifeExamples: [
      { icon: '🍎', title: 'Real Safari', desc: 'Cloud grids cover macOS Safari without Mac minis.' },
      { icon: '📱', title: 'Mobile Devices', desc: 'Test real iOS/Android viewports remotely.' }
    ],
    teachingTakeaway: 'Tune parallelism to CPU/RAM capacity and pair Docker Chrome with cloud cross-browser matrices.'
  },
  'cicd-allure-quarantine': {
    title: 'Pulling Broken Cars Off the Highway So Traffic Flows',
    emoji: '🚦',
    tagline: 'Protect PR gate trust with `if: always()` Allure uploads and tracked quarantine lanes.',
    storyScenario: 'Three flaky tests turned 1 in 4 PRs red until devs stopped reading CI results. Moving them to a tracked quarantine job restored 99% trust in the PR gate.',
    theProblemWithoutIt: {
      codeSnippet: '# ❌ Missing if: always():\n- name: Upload Allure\n  uses: actions/upload-artifact@v4 # Skipped on failure!',
      description: 'Without `if: always()`, failing CI runs never publish their debugging screenshots.'
    },
    theSolution: {
      codeSnippet: '# ✅ Always upload + quarantine lane:\n- name: Upload Allure Results\n  if: always()\n  uses: actions/upload-artifact@v4',
      description: 'Upload Allure artifacts on every run and isolate known flakes with an owner & fix SLA.'
    },
    visualSteps: [
      { label: 'PR Gate', sublabel: 'Fast, trustworthy green/red signal', accent: 'cyan' },
      { label: 'if: always()', sublabel: 'Allure + PNGs uploaded on failure', accent: 'amber' },
      { label: 'Quarantine SLA', sublabel: 'Fix or retire flaky tests weekly', accent: 'emerald' }
    ],
    realLifeExamples: [
      { icon: '📈', title: 'Allure Trends', desc: 'Track duration p95 and flakiness across builds.' },
      { icon: '🤝', title: 'Dev Trust', desc: 'Engineers stop bypassing red CI when signal is high.' }
    ],
    teachingTakeaway: 'Always upload failure artifacts with `if: always()` and quarantine chronic flakes visibly.'
  }
};

export function getStoryForTopic(topicId: string, title: string, analogy: string): VisualStory {
  if (visualStories[topicId]) {
    return visualStories[topicId];
  }
  return {
    title,
    emoji: '🧪',
    tagline: 'Production-ready Selenium 4 pattern for fast, flake-free automation.',
    storyScenario: analogy,
    theProblemWithoutIt: {
      codeSnippet: '// Brittle test without explicit waits or clean isolation',
      description: 'Tight coupling to layout, sleeps, or shared state creates flaky CI runs.'
    },
    theSolution: {
      codeSnippet: '// Explicit waits, By locators, ThreadLocal & Grid 4',
      description: 'Resilient selectors, proper synchronization, and isolated execution keep suites trustworthy.'
    },
    visualSteps: [
      { label: 'Locate', sublabel: 'Use semantic ID / CSS / Relative', accent: 'cyan' },
      { label: 'Synchronize', sublabel: 'Wait explicitly for readiness', accent: 'amber' },
      { label: 'Verify', sublabel: 'Assert clearly & capture on fail', accent: 'emerald' }
    ],
    realLifeExamples: [],
    teachingTakeaway: 'Combine resilient locators, explicit waits, and isolated test data for rock-solid automation.'
  };
}
