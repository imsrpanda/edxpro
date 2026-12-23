import { Chapter } from '../types';

export const ch3Framework: Chapter = {
  id: 'ch-sel-framework',
  number: 3,
  title: 'Framework Design, Page Object Model & Data-Driven Testing',
  subtitle: 'Clean POM vs PageFactory, ThreadLocal drivers, runners, data providers & config hygiene',
  description:
    'Turn loose scripts into a maintainable enterprise framework: design clean By-locator Page Objects, make parallel execution thread-safe with ThreadLocal<WebDriver>, structure TestNG/JUnit/pytest suites, drive tests from external datasets, and isolate secrets cleanly.',
  level: 'Intermediate',
  iconName: 'Layers',
  color: '#f59e0b',
  gradient: 'from-amber-500 to-orange-600',
  topics: [
    {
      id: 'clean-pom-vs-pagefactory',
      title: 'Clean Page Object Model (POM) vs. Over-Engineered PageFactory',
      subtitle: 'Keep By locators & domain actions in pages; keep test assertions in test classes',
      chapterId: 'ch-sel-framework',
      level: 'Intermediate',
      estimatedMinutes: 14,
      summary:
        'A clean **Page Object Model (POM)** isolates DOM locators from test logic so a UI change updates *one* file instead of 50. Prefer explicit **`By` locators + `BasePage` wait helpers** over legacy `@FindBy` `PageFactory` proxies.',
      realWorldScenarioTitle: 'A 1,800-Line God Page Object',
      realWorldScenarioDescription:
        'One `DashboardPage` mixed header, sidebar, modals, billing tables, and 40 `Assert.assertEquals()` calls. Splitting it into cohesive Page + Component objects made reviews 5x faster.',
      mentalModelAnalogy:
        'A Page Object is a TV remote control: clean buttons (`login(user, pass)`) hide all the wiring (`By.id(...)`). Assertions belong in the test script checking whether the channel actually changed.',
      underTheHoodNotes: [
        'Return the *next* Page Object from navigation actions (`loginAs(...) -> DashboardPage`) for fluent readable tests.',
        'Avoid `PageFactory.initElements()` in modern SPAs — it breaks dynamic parameterized locators and masks stale element behavior.',
        'Compose reusable widgets (`NavbarComponent`, `ToastComponent`) instead of deep inheritance trees.'
      ],
      keyTakeaways: [
        'Keep locators & domain actions in POMs; keep business assertions inside tests.',
        'Use `By` locators resolved through `WebDriverWait` helpers — not `@FindBy` proxies.',
        'Compose shared UI components cleanly instead of giant monolithic page classes.'
      ],
      codeSample: {
        title: 'Clean By-Locator LoginPage (No PageFactory)',
        description: 'Encapsulate locators and actions; leave assertions to the test.',
        language: 'java',
        code: `public class LoginPage {
    private final WebDriver driver;
    private final WebDriverWait wait;

    private final By email    = By.cssSelector("[data-testid='email']");
    private final By password = By.cssSelector("[data-testid='password']");
    private final By submit   = By.cssSelector("[data-testid='login-btn']");

    public LoginPage(WebDriver driver) {
        this.driver = driver;
        this.wait = new WebDriverWait(driver, Duration.ofSeconds(10));
    }

    public DashboardPage loginAs(String user, String pass) {
        wait.until(ExpectedConditions.visibilityOfElementLocated(email)).sendKeys(user);
        driver.findElement(password).sendKeys(pass);
        driver.findElement(submit).click();
        return new DashboardPage(driver);
    }
}`
      },
      quiz: [
        {
          id: 'q-sel-pom-1',
          question: 'Where should test assertions (`assertEquals`, `assertTrue`) normally live in clean POM architecture?',
          options: [
            'Inside constructor of every page class',
            'Inside the test methods themselves, while Page Objects expose state/actions',
            'Inside `testng.xml`',
            'Inside CSS files'
          ],
          correctIndex: 1,
          explanation: 'Keeping assertions in tests makes intent readable and keeps Page Objects reusable across positive and negative tests.'
        },
        {
          id: 'q-sel-pom-2',
          question: 'Why do many modern Selenium 4 teams avoid `@FindBy` / `PageFactory`?',
          options: [
            'It requires paid licenses',
            'It cannot cleanly handle dynamic parameterized locators and hides stale element lookup overhead',
            'It disables headless mode',
            'It only works with Python'
          ],
          correctIndex: 1,
          explanation: 'Direct `By` locators paired with explicit wait helpers are simpler, more dynamic, and easier to debug.'
        }
      ],
      badgeReward: 'POM Architect',
      playgroundType: 'pom'
    },
    {
      id: 'threadlocal-webdriver-factory',
      title: 'Thread-Safe WebDriver Factory Using ThreadLocal<WebDriver>',
      subtitle: 'Eliminating cross-test browser collisions when running parallel suites',
      chapterId: 'ch-sel-framework',
      level: 'Intermediate',
      estimatedMinutes: 13,
      summary:
        'Using `public static WebDriver driver;` works until you flip on parallel execution — then Thread B calls `driver.quit()` right while Thread A is clicking Checkout! **`ThreadLocal<WebDriver>`** gives every worker thread its own isolated browser instance.',
      realWorldScenarioTitle: 'Enabling parallel="methods" Broke Half the Suite',
      realWorldScenarioDescription:
        'All tests shared one static driver field. Turning on 4 parallel threads caused interleaved URLs and random `NoSuchSessionException` crashes until replaced with `ThreadLocal`.',
      mentalModelAnalogy:
        'Instead of 4 chefs fighting over one stove, `ThreadLocal` gives each chef a dedicated private station labeled with their thread ID.',
      underTheHoodNotes: [
        'Always call `DRIVER_TL.remove()` right after `driver.quit()` to prevent memory leaks in long-lived thread pools.',
        'Centralize Chrome/Firefox/Edge options and remote Grid URL switching inside one `DriverFactory`.',
        'Never store a `WebDriver` inside a shared static field on `BaseTest`.'
      ],
      keyTakeaways: [
        'Wrap `WebDriver` in `ThreadLocal<WebDriver>` before turning on parallel execution.',
        'Call `quit()` AND `remove()` in `@AfterMethod(alwaysRun = true)`.',
        'Keep browser selection and options centralized inside `DriverFactory`.'
      ],
      codeSample: {
        title: 'Thread-Safe DriverFactory With Cleanup',
        description: 'Isolate WebDriver per thread and prevent thread-pool leaks.',
        language: 'java',
        code: `public final class DriverFactory {
    private static final ThreadLocal<WebDriver> TL = new ThreadLocal<>();

    public static WebDriver get() {
        return TL.get();
    }

    public static void init(String browser) {
        WebDriver driver = switch (browser.toLowerCase()) {
            case "firefox" -> new FirefoxDriver(new FirefoxOptions());
            default -> new ChromeDriver(new ChromeOptions());
        };
        TL.set(driver);
    }

    public static void quit() {
        WebDriver d = TL.get();
        if (d != null) {
            d.quit();
            TL.remove(); // Critical: avoid thread-pool memory leak!
        }
    }
}`
      },
      quiz: [
        {
          id: 'q-sel-tl-1',
          question: 'Why must you call `TL.remove()` after `driver.quit()` in a `ThreadLocal` factory?',
          options: [
            'To delete browser history',
            'To prevent retaining dead `WebDriver` references in reused thread-pool threads (memory leak)',
            'To restart Maven',
            'To close the network card'
          ],
          correctIndex: 1,
          explanation: 'Thread pools reuse threads; calling `remove()` ensures clean garbage collection and fresh state.'
        },
        {
          id: 'q-sel-tl-2',
          question: 'What classic error happens if parallel tests share a single `static WebDriver driver`?',
          options: [
            'Out of disk space',
            'Interleaved navigation, mixed cookies, and random `NoSuchSessionException` crashes',
            'Lower font resolution',
            'Missing imports'
          ],
          correctIndex: 1,
          explanation: 'Multiple threads mutate and quit the same browser session concurrently.'
        }
      ],
      badgeReward: 'Concurrency Pro',
      playgroundType: 'pom'
    },
    {
      id: 'test-runners-hooks-retries',
      title: 'Test Runners (TestNG / JUnit 5 / pytest): Lifecycle Hooks, Grouping & Retries',
      subtitle: 'Fast smoke/regression tagging, reliable teardown hooks & bounded flaky-retry policies',
      chapterId: 'ch-sel-framework',
      level: 'Intermediate',
      estimatedMinutes: 13,
      summary:
        'A mature test suite separates **smoke** (fast PR gate), **regression** (nightly), and **quarantine** tags cleanly, guarantees browser teardown with `alwaysRun = true`, and logs **every retry** instead of silently hiding flakes.',
      realWorldScenarioTitle: 'Silent Retry Analyzer Hid a Real Checkout Bug',
      realWorldScenarioDescription:
        'A suite blindly retried failing tests 3 times and marked passing retries green. A real 50% intermittent payment outage shipped to production unnoticed!',
      mentalModelAnalogy:
        'Think of a safety checklist: smoke tests are the quick pre-flight walkaround, regression is the full hangar inspection, and retries must be logged as yellow warnings — never ignored.',
      underTheHoodNotes: [
        'Keep tests independent: never rely on `priority = 1 -> 2 -> 3` execution order across methods.',
        'Use `alwaysRun = true` on `@AfterMethod` teardown hooks so setup errors still close browsers.',
        'Report retried-and-passed tests as **flaky** metrics in Allure/CI so teams fix root causes.'
      ],
      keyTakeaways: [
        'Tag tests cleanly (`smoke`, `regression`, `api`, `slow`) to keep PR pipelines fast.',
        'Keep every test 100% independent and safe to run in any parallel order.',
        'Cap retries at 1 and track flaky pass rate explicitly.'
      ],
      codeSample: {
        title: 'TestNG BaseTest Lifecycle & Smoke Group',
        description: 'Guaranteed browser setup/teardown with safe parallel isolation.',
        language: 'java',
        code: `public abstract class BaseTest {
    @BeforeMethod(alwaysRun = true)
    @Parameters({"browser"})
    public void setUp(@Optional("chrome") String browser) {
        DriverFactory.init(browser);
    }

    @AfterMethod(alwaysRun = true)
    public void tearDown() {
        DriverFactory.quit();
    }
}

@Test(groups = {"smoke", "checkout"})
public void guestCanCompleteOrder() { /* independent test */ }`
      },
      quiz: [
        {
          id: 'q-sel-run-1',
          question: 'Why should you add `alwaysRun = true` on TestNG `@AfterMethod` browser teardown hooks?',
          options: [
            'It skips failed assertions',
            'So the browser still quits cleanly even when running filtered groups or when setup partially fails',
            'It speeds up compilation',
            'It enables video recording'
          ],
          correctIndex: 1,
          explanation: 'Group filters skip non-matching lifecycle hooks unless `alwaysRun = true` is set.'
        },
        {
          id: 'q-sel-run-2',
          question: 'What is the danger of silently retrying failed tests 3 times and reporting them as normal passes?',
          options: [
            'Tests take zero seconds',
            'Real intermittent production bugs and growing flakiness stay hidden until customers hit them',
            'It deletes git branches',
            'Browsers stop supporting CSS'
          ],
          correctIndex: 1,
          explanation: 'Always surface retried tests as "flaky" so root causes get fixed rather than buried.'
        }
      ],
      badgeReward: 'Suite Conductor',
      playgroundType: 'pom'
    },
    {
      id: 'data-driven-testing',
      title: 'Data-Driven Testing: CSV, JSON, Excel & Parameterized Data Providers',
      subtitle: 'Covering 20 validation permutations cleanly with one focused test method',
      chapterId: 'ch-sel-framework',
      level: 'Intermediate',
      estimatedMinutes: 12,
      summary:
        'Copy-pasting the same test 12 times for different countries, promo codes, or invalid emails destroys maintainability. **Data-Driven Testing** feeds typed records from **JSON/CSV/Excel** (or inline providers) into one parameterized test.',
      realWorldScenarioTitle: 'Maintaining 18 Duplicate Tax-Calculation Tests',
      realWorldScenarioDescription:
        'When the checkout flow added a phone field, engineers had to patch 18 copy-pasted test methods. Switching to a single JSON-backed `@DataProvider` turned future changes into 1 edit.',
      mentalModelAnalogy:
        'One cookie cutter (`testCheckout`) stamping out 20 different dough flavors (`JSON`/`CSV` rows) cleanly.',
      underTheHoodNotes: [
        'Prefer **JSON or CSV** over binary `.xlsx` files in Git — text diffs review cleanly in Pull Requests!',
        'Give each test row a descriptive `caseName` so CI failure logs immediately identify the exact broken input.',
        'Run heavy matrix permutations at the API/unit layer, keeping UI data-driven suites focused on high-value user flows.'
      ],
      keyTakeaways: [
        'Prefer Git-friendly CSV/JSON over binary Excel spreadsheets when possible.',
        'Include a readable test-case label in every data row.',
        'Use `parallel = true` on independent `@DataProvider` rows when safe.'
      ],
      codeSample: {
        title: 'TestNG Parallel DataProvider Backed by Records',
        description: 'Feed clean immutable test cases without copy-paste duplication.',
        language: 'java',
        code: `public record LoginCase(String name, String email, String pass, boolean shouldPass) {}

@DataProvider(name = "loginCases", parallel = true)
public Object[][] loginCases() {
    return new Object[][] {
        { new LoginCase("valid_user", "qa@edxpro.in", "Secret1!", true) },
        { new LoginCase("bad_password", "qa@edxpro.in", "wrong", false) },
        { new LoginCase("empty_email", "", "Secret1!", false) }
    };
}`
      },
      quiz: [
        {
          id: 'q-sel-ddt-1',
          question: 'Why are CSV and JSON generally preferred over binary Excel (`.xlsx`) files for test data in Git?',
          options: [
            'JSON cannot store numbers',
            'Plain text files produce readable PR diffs and merge cleanly in version control',
            'Browsers execute CSV directly',
            'Excel cannot hold strings'
          ],
          correctIndex: 1,
          explanation: 'Text-based data formats make code review, conflict resolution, and CI maintenance far easier.'
        },
        {
          id: 'q-sel-ddt-2',
          question: 'Why include a descriptive `caseName` field in each parameterized test row?',
          options: [
            'To bypass authentication',
            'So CI reports immediately show which exact scenario failed without inspecting raw arrays',
            'To slow down TestNG',
            'To hide assertions'
          ],
          correctIndex: 1,
          explanation: 'Named scenarios dramatically speed up failure triage.'
        }
      ],
      badgeReward: 'Data Driver',
      playgroundType: 'pom'
    },
    {
      id: 'config-env-secrets-hygiene',
      title: 'Configuration Management, Environment Profiles & Secrets Hygiene',
      subtitle: 'Switching dev/staging/prod cleanly via layered config and CI environment secrets',
      chapterId: 'ch-sel-framework',
      level: 'Intermediate',
      estimatedMinutes: 11,
      summary:
        'Never hardcode `https://staging.example.com` or test passwords inside Java/Python classes. Layer **defaults → env file (`staging.properties`) → CLI/env overrides (`-Denv=staging`, `TEST_PASSWORD`)** with zero secrets committed to Git.',
      realWorldScenarioTitle: 'Test Passwords Committed in config.properties',
      realWorldScenarioDescription:
        'A QA repo checked in live staging admin credentials inside `config.properties`. Moving secrets to GitHub Actions Secrets + env vars fixed the security audit permanently.',
      mentalModelAnalogy:
        'One car chassis (`framework`) with swappable fuel maps (`dev`, `staging`, `prod`) — and the ignition key stays in your pocket (CI secret vault), never taped to the dashboard.',
      underTheHoodNotes: [
        'Resolution precedence: `System.getenv()` / `-D` CLI flags override profile files so CI can override anything cleanly.',
        'Fail fast on startup if a required variable (`BASE_URL`, `TEST_USER`) is missing rather than throwing `NullPointerException` mid-test.',
        'Mask or avoid logging raw credentials in Allure/Extent reports.'
      ],
      keyTakeaways: [
        'Switch environments via `-Denv=staging` — zero code changes required.',
        'Never commit passwords, API keys, or tokens into `.properties`, `.json`, or `.env` files.',
        'Validate required config keys eagerly at suite startup.'
      ],
      codeSample: {
        title: 'Layered Config Loader With Env-Var Priority',
        description: 'Support CLI/CI overrides while keeping secrets out of Git.',
        language: 'java',
        code: `public final class TestConfig {
    public static String get(String key) {
        String sys = System.getProperty(key);
        if (sys != null && !sys.isBlank()) return sys;
        String env = System.getenv(key.toUpperCase().replace('.', '_'));
        if (env != null && !env.isBlank()) return env;
        throw new IllegalStateException("Missing required config: " + key);
    }

    public static String baseUrl() { return get("base.url"); }
    public static String testPassword() { return get("test.password"); }
}`
      },
      quiz: [
        {
          id: 'q-sel-cfg-1',
          question: 'Where should sensitive test account passwords and API tokens be stored?',
          options: [
            'Hardcoded in `LoginPage.java`',
            'In CI/CD encrypted secrets injected via environment variables at runtime',
            'In a public README',
            'In commit messages'
          ],
          correctIndex: 1,
          explanation: 'Environment-injected CI secrets keep credentials completely out of source control.'
        },
        {
          id: 'q-sel-cfg-2',
          question: 'Why fail fast when a required configuration key is missing?',
          options: [
            'To run slower',
            'So the pipeline stops immediately with a clear error instead of wasting 10 minutes hitting cryptic NullPointerExceptions',
            'To disable parallel mode',
            'To delete logs'
          ],
          correctIndex: 1,
          explanation: 'Early validation gives instant, actionable feedback on misconfigured CI runs.'
        }
      ],
      badgeReward: 'Config Steward',
      playgroundType: 'pom'
    }
  ]
};
