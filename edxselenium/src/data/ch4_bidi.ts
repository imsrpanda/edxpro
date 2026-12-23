import { Chapter } from '../types';

export const ch4Bidi: Chapter = {
  id: 'ch-sel-bidi',
  number: 4,
  title: 'Chrome DevTools Protocol (BiDi), Network & Hybrid API Testing',
  subtitle: 'WebDriver BiDi events, auth bypass, screenshots, hybrid API seeding & axe-core audits',
  description:
    'Supercharge Selenium 4 beyond clicks: listen to console/network events via WebDriver BiDi & CDP, bypass UI logins in milliseconds, capture failure screenshots cleanly, seed state via REST APIs, and run automated accessibility & performance checks.',
  level: 'Advanced',
  iconName: 'Radio',
  color: '#06b6d4',
  gradient: 'from-cyan-500 to-blue-600',
  topics: [
    {
      id: 'webdriver-bidi-cdp-events',
      title: 'WebDriver BiDi & CDP: Console Errors, JS Exceptions & Network Interception',
      subtitle: 'Cross-browser bidirectional event streaming and catching silent frontend crashes',
      chapterId: 'ch-sel-bidi',
      level: 'Advanced',
      estimatedMinutes: 14,
      summary:
        'Classic WebDriver is strictly request→response. Selenium 4 adds **WebDriver BiDi** (W3C standard across Chrome, Firefox & Edge) and **CDP**, unlocking real-time **console log capture**, uncaught JS exception listeners, and **network request interception/mocking**.',
      realWorldScenarioTitle: 'A Test Passed While Console Threw Uncaught TypeError',
      realWorldScenarioDescription:
        'The page rendered a blank analytics widget with a fatal `TypeError` in DevTools. Hooking a BiDi log listener failed the test immediately on uncaught console errors.',
      mentalModelAnalogy:
        'Classic WebDriver is texting questions back and forth; **WebDriver BiDi** is an open phone line where the browser immediately alerts you the second a JS crash or 500 response happens.',
      underTheHoodNotes: [
        'Prefer **WebDriver BiDi** over browser-specific CDP when possible — BiDi works across Chromium *and* Firefox without version lock-in.',
        'CDP (`devTools.createSession()`) is tied closely to Chromium versions; keep Selenium dependencies aligned with CI Chrome.',
        'Use network interception (`NetworkInterceptor`) to stub flaky third-party APIs or abort heavy ad trackers.'
      ],
      keyTakeaways: [
        'Capture `console.error` and uncaught JS exceptions on every E2E run.',
        'Use BiDi/NetworkInterceptor to stub slow third-party services and test error states deterministically.',
        'Prefer W3C BiDi APIs over version-locked CDP where supported.'
      ],
      codeSample: {
        title: 'WebDriver BiDi Log Listener (Selenium 4)',
        description: 'Capture browser console errors and uncaught JS exceptions cleanly.',
        language: 'java',
        code: `try (LogInspector logInspector = new LogInspector(driver)) {
    List<String> jsErrors = Collections.synchronizedList(new ArrayList<>());
    logInspector.onJavaScriptException(err -> jsErrors.add(err.getText()));
    logInspector.onConsoleEntry(entry -> {
        if ("error".equalsIgnoreCase(entry.getLevel().toString())) {
            jsErrors.add(entry.getText());
        }
    });

    driver.get("https://app.edxpro.in/dashboard");
    assertTrue(jsErrors.isEmpty(), "Console/JS errors: " + jsErrors);
}`
      },
      quiz: [
        {
          id: 'q-sel-bidi-1',
          question: 'Why is W3C WebDriver BiDi preferred over raw Chrome DevTools Protocol (CDP) for long-term suites?',
          options: [
            'CDP disables HTML',
            'BiDi is a cross-browser W3C standard that avoids Chromium-version coupling',
            'BiDi removes the need for browsers',
            'CDP cannot read console logs'
          ],
          correctIndex: 1,
          explanation: 'BiDi gives bidirectional events across Chrome, Firefox, and Edge without brittle version-specific CDP jars.'
        },
        {
          id: 'q-sel-bidi-2',
          question: 'What bug can a console/JS exception listener catch that normal element assertions often miss?',
          options: [
            'Missing Maven dependencies',
            'Silent uncaught JavaScript errors or broken widgets that do not stop the main heading from rendering',
            'Wrong Git branch name',
            'Slow Docker pulls'
          ],
          correctIndex: 1,
          explanation: 'Monitoring console errors catches hidden runtime regressions even when visible layout looks okay.'
        }
      ],
      badgeReward: 'BiDi Listener',
      playgroundType: 'bidi'
    },
    {
      id: 'sub-second-auth-bypass',
      title: 'Sub-Second Auth Bypass: Injecting Cookies & localStorage via JS/BiDi',
      subtitle: 'Stopping 150 UI tests from wasting 5 seconds each typing into the login page',
      chapterId: 'ch-sel-bidi',
      level: 'Advanced',
      estimatedMinutes: 13,
      summary:
        'Test the Login page thoroughly in **2–3 dedicated login tests**. For the other 150 tests, obtain a session token via **REST API**, navigate once to the origin, and inject the **auth cookie or `localStorage` JWT** directly!',
      realWorldScenarioTitle: 'Cutting 12 Minutes Off Regression Just by Skipping Login',
      realWorldScenarioDescription:
        '180 tests each spent 4 seconds typing email/password through the UI. Switching to REST API login + cookie injection cut total suite runtime by 12 minutes immediately.',
      mentalModelAnalogy:
        'You don’t re-run airport security check-in every time you walk from Gate A to the coffee shop — you keep your stamped boarding pass (auth cookie/JWT).',
      underTheHoodNotes: [
        'WebDriver only lets you call `addCookie()` / `localStorage.setItem()` *after* navigating to the target domain origin (a lightweight `/favicon.ico` or `/health` route works great!).',
        'Set `isHttpOnly`, `isSecure`, and `domain` accurately so the browser sends the cookie on subsequent API calls.',
        'Always keep a tiny dedicated UI login suite so the login form itself remains covered.'
      ],
      keyTakeaways: [
        'Use UI login only in login tests; bypass it via API + cookie/storage injection everywhere else.',
        'Navigate to the same origin first before adding domain cookies or localStorage.',
        'Refresh after injecting storage/cookies so the app boots authenticated.'
      ],
      codeSample: {
        title: 'API Login + Cookie & localStorage Injection',
        description: 'Skip repetitive UI logins in under 250ms.',
        language: 'java',
        code: `String jwt = AuthApiClient.fetchToken("qa@edxpro.in", TestConfig.testPassword());

// Must be on target origin before setting cookies/localStorage
driver.get(TestConfig.baseUrl() + "/robots.txt");
driver.manage().addCookie(new Cookie.Builder("session_token", jwt)
    .isHttpOnly(true)
    .isSecure(true)
    .path("/")
    .build());

((JavascriptExecutor) driver).executeScript(
    "window.localStorage.setItem('auth_token', arguments[0]);", jwt
);
driver.get(TestConfig.baseUrl() + "/dashboard");`
      },
      quiz: [
        {
          id: 'q-sel-auth-1',
          question: 'Why must you call `driver.get(origin)` before calling `driver.manage().addCookie(...)`?',
          options: [
            'To warm up the CPU',
            'Browsers enforce same-origin rules and reject cookies for a domain you are not currently on',
            'To clear RAM',
            'Cookies only work on localhost'
          ],
          correctIndex: 1,
          explanation: 'Adding a cookie before loading the matching origin throws `InvalidCookieDomainException`.'
        },
        {
          id: 'q-sel-auth-2',
          question: 'Should you delete your UI login tests when adding API auth bypass?',
          options: [
            'Yes — never test login again',
            'No — keep a small dedicated suite testing the real login UI while bypassing login in all other tests',
            'Only delete password assertions',
            'Test login via SQL only'
          ],
          correctIndex: 1,
          explanation: 'Dedicated login tests protect the login flow; bypass accelerates every downstream feature test.'
        }
      ],
      badgeReward: 'Auth Accelerator',
      playgroundType: 'bidi'
    },
    {
      id: 'screenshots-failure-listeners',
      title: 'Visual Screenshots, Full-Page Captures & Failure Attachment Listeners',
      subtitle: 'Automatic PNG screenshots, page source & URL capture whenever a CI assertion fails',
      chapterId: 'ch-sel-bidi',
      level: 'Advanced',
      estimatedMinutes: 12,
      summary:
        'A bare `TimeoutException` in CI logs tells you almost nothing. Wire a **test failure listener** (`ITestListener` / `TestWatcher` / pytest hook) to automatically attach a **screenshot, current URL, and DOM snippet** directly to Allure or ExtentReports.',
      realWorldScenarioTitle: 'Debugging a Phantom Failure in 10 Seconds Instead of 2 Hours',
      realWorldScenarioDescription:
        'One glance at the auto-attached failure PNG revealed a maintenance banner pushing the button offscreen — saving hours of local reproduction guesswork.',
      mentalModelAnalogy:
        'Like a car dashcam that automatically saves the last 30 seconds whenever an airbag deploys.',
      underTheHoodNotes: [
        'Use `((TakesScreenshot) driver).getScreenshotAs(OutputType.BYTES)` for direct Allure attachment without cluttering disk.',
        'In Firefox, `((HasFullPageScreenshot) driver).getFullPageScreenshotAs(...)` captures the entire scrollable page natively.',
        'Capture screenshots **inside `onTestFailure` before `@AfterMethod` quits the browser!**'
      ],
      keyTakeaways: [
        'Always attach screenshot + URL + timestamp automatically on failure.',
        'Ensure screenshot capture runs *before* `driver.quit()`.',
        'Use `OutputType.BYTES` for clean report attachments.'
      ],
      codeSample: {
        title: 'TestNG Failure Listener Attaching Screenshot to Allure',
        description: 'Capture PNG bytes automatically on every failed test.',
        language: 'java',
        code: `public class AllureFailureListener implements ITestListener {
    @Override
    public void onTestFailure(ITestResult result) {
        WebDriver driver = DriverFactory.get();
        if (driver instanceof TakesScreenshot ts) {
            byte[] png = ts.getScreenshotAs(OutputType.BYTES);
            Allure.addAttachment("Failure Screenshot", "image/png",
                new ByteArrayInputStream(png), ".png");
            Allure.addAttachment("Current URL", driver.getCurrentUrl());
        }
    }
}`
      },
      quiz: [
        {
          id: 'q-sel-ss-1',
          question: 'When must a failure listener capture a screenshot relative to `driver.quit()`?',
          options: [
            'After `driver.quit()` finishes',
            'Before `driver.quit()` runs, while the browser session is still alive',
            'Only in `@BeforeSuite`',
            'It does not matter'
          ],
          correctIndex: 1,
          explanation: 'Calling `getScreenshotAs()` after `quit()` throws `NoSuchSessionException`.'
        },
        {
          id: 'q-sel-ss-2',
          question: 'Why attach `driver.getCurrentUrl()` alongside the failure screenshot?',
          options: [
            'To bypass CSS',
            'It immediately shows unexpected redirects, 404 routes, or login timeouts',
            'To shrink PNG size',
            'To restart Chrome'
          ],
          correctIndex: 1,
          explanation: 'URL + screenshot together make CI failure triage nearly instantaneous.'
        }
      ],
      badgeReward: 'Visual Detective',
      playgroundType: 'bidi'
    },
    {
      id: 'hybrid-e2e-api-seeding',
      title: 'Hybrid E2E: Seeding State & Cleaning Up via REST API Before UI Checks',
      subtitle: 'Creating isolated test data via HTTP so UI tests never depend on fragile shared records',
      chapterId: 'ch-sel-bidi',
      level: 'Advanced',
      estimatedMinutes: 13,
      summary:
        'Don’t click through 6 admin screens just to create a test order before testing "Cancel Order." **Seed prerequisite data via REST API**, verify the single target flow in the UI, and **clean up in `@AfterMethod`**.',
      realWorldScenarioTitle: 'Two Parallel Tests Canceled the Same Shared Order',
      realWorldScenarioDescription:
        'Both tests used hardcoded `order_id = 101` in staging. One deleted it first, causing random failures for the second. Per-test API seeding eliminated shared-state flakes forever.',
      mentalModelAnalogy:
        'A cooking show pre-chops ingredients backstage (`API seed`) so the camera rolls cleanly on the actual recipe step (`UI test`).',
      underTheHoodNotes: [
        'Use unique prefixes (`qa-${UUID}`) on created resources for easy debugging and orphan cleanup.',
        'Clean up created records via `finally` / `@AfterMethod` even if the UI assertion fails.',
        'Hybrid API+UI tests run 3–5x faster and stay safe at high parallel concurrency.'
      ],
      keyTakeaways: [
        'Seed preconditions via API; reserve the browser for verifying the user-facing journey under test.',
        'Never share mutable staging records across parallel tests.',
        'Clean up test data reliably in teardown hooks.'
      ],
      codeSample: {
        title: 'API Seed → UI Verify → API Cleanup',
        description: 'Fast, isolated, parallel-safe hybrid test flow.',
        language: 'java',
        code: `@Test
public void userCanCancelPendingOrder() {
    String orderId = orderApi.createPendingOrder("item-sku-9", 2);
    try {
        OrderPage page = new OrderPage(DriverFactory.get()).open(orderId);
        page.clickCancelAndConfirm();
        assertEquals(page.getStatusBadge(), "CANCELLED");
    } finally {
        orderApi.deleteOrderQuietly(orderId); // Leave environment clean!
    }
}`
      },
      quiz: [
        {
          id: 'q-sel-hyb-1',
          question: 'Why should each parallel E2E test seed its own unique data via API?',
          options: [
            'To fill up the database',
            'To guarantee isolation, cut setup time, and eliminate race conditions on shared staging records',
            'To avoid using assertions',
            'Because UI forms cannot create data'
          ],
          correctIndex: 1,
          explanation: 'Unique per-test API seeding keeps parallel suites fast, repeatable, and flake-free.'
        },
        {
          id: 'q-sel-hyb-2',
          question: 'Where should API cleanup logic execute so failed tests don’t leak junk data?',
          options: [
            'Only at the end of a passing test',
            'Inside a `finally` block or `@AfterMethod(alwaysRun = true)` hook',
            'Manually once a month',
            'Never — leave all records'
          ],
          correctIndex: 1,
          explanation: 'Guaranteed teardown keeps test environments clean regardless of assertion outcome.'
        }
      ],
      badgeReward: 'Hybrid Strategist',
      playgroundType: 'bidi'
    },
    {
      id: 'axe-core-a11y-perf-marks',
      title: 'Automated Accessibility Audits (axe-core) & Performance Timing Marks',
      subtitle: 'Catching WCAG contrast/ARIA regressions and slow page-load spikes inside Selenium runs',
      chapterId: 'ch-sel-bidi',
      level: 'Advanced',
      estimatedMinutes: 12,
      summary:
        'Your Selenium tests already render every key screen in a real browser! Plug in **Deque `axe-core`** to catch critical WCAG accessibility bugs automatically and read **`window.performance.getEntriesByType("navigation")`** to spot latency regressions.',
      realWorldScenarioTitle: 'Unlabeled Icon Buttons Shipped Across Checkout',
      realWorldScenarioDescription:
        'A UI refresh dropped `aria-label` from 3 icon buttons. Adding an `axe-core` check to the checkout smoke test caught missing labels on the very next PR.',
      mentalModelAnalogy:
        'Since you’re already driving the car on the test track, check the headlights (a11y) and stopwatch (perf marks) on the same lap!',
      underTheHoodNotes: [
        'Start by failing CI only on `critical` and `serious` axe violations so adoption stays frictionless.',
        'Use `withTags(List.of("wcag2a", "wcag2aa"))` to target standard compliance rules.',
        'Track Navigation Timing (`domContentLoadedEventEnd`, `loadEventEnd`) as trend metrics rather than brittle hard ms asserts on shared CI.'
      ],
      keyTakeaways: [
        'Embed `axe-core` checks on high-value routes (login, home, checkout, forms).',
        'Gate PRs on `critical` / `serious` WCAG violations first.',
        'Log real Navigation Timing metrics cleanly to spot major regressions.'
      ],
      codeSample: {
        title: 'Running axe-core Accessibility Scan in Selenium 4',
        description: 'Scan the rendered DOM and assert zero critical violations.',
        language: 'java',
        code: `Results a11y = new AxeBuilder()
    .withTags(Arrays.asList("wcag2a", "wcag2aa"))
    .analyze(driver);

List<Rule> critical = a11y.getViolations().stream()
    .filter(v -> "critical".equals(v.getImpact()))
    .toList();

assertTrue(critical.isEmpty(), "Critical WCAG violations: " + critical);`
      },
      quiz: [
        {
          id: 'q-sel-a11y-1',
          question: 'What is the recommended rollout strategy when adding `axe-core` to an existing Selenium suite?',
          options: [
            'Fail immediately on every minor warning across 200 pages',
            'Start by gating critical/serious WCAG violations on key user flows and burn down the rest incrementally',
            'Disable CSS before scanning',
            'Run scans only once per year'
          ],
          correctIndex: 1,
          explanation: 'Focusing on critical/serious issues keeps signal high and prevents team alert fatigue.'
        },
        {
          id: 'q-sel-a11y-2',
          question: 'Which browser API gives real page navigation timing metrics inside Selenium via JS executor?',
          options: ['`window.alert()`', '`window.performance.getEntriesByType("navigation")`', '`document.cookie`', '`navigator.clipboard`'],
          correctIndex: 1,
          explanation: 'The PerformanceNavigationTiming API reports DNS, TTFB, DOMContentLoaded, and load durations.'
        }
      ],
      badgeReward: 'Quality Auditor',
      playgroundType: 'bidi'
    }
  ]
};
