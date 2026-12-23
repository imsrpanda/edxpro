import { Chapter } from '../types';

export const ch2Waits: Chapter = {
  id: 'ch-sel-waits',
  number: 2,
  title: 'Synchronization, Waits & Flake Elimination',
  subtitle: 'Killing Thread.sleep(), WebDriverWait, FluentWait, StaleElement & PageLoadStrategy',
  description:
    'Modern SPAs render asynchronously after HTTP clicks return. Master explicit and fluent waits, avoid the implicit+explicit timeout trap, survive StaleElementReferenceException during React/Angular re-renders, and eliminate ClickIntercepted flakiness.',
  level: 'Intermediate',
  iconName: 'Clock',
  color: '#14b8a6',
  gradient: 'from-teal-500 to-cyan-600',
  topics: [
    {
      id: 'thread-sleep-vs-implicit-explicit',
      title: 'Why Thread.sleep() Fails & Implicit vs. Explicit Wait Traps',
      subtitle: 'Eliminating slow hardcoded pauses and unpredictable 20s+ mixed-wait blowouts',
      chapterId: 'ch-sel-waits',
      level: 'Intermediate',
      estimatedMinutes: 13,
      summary:
        '`Thread.sleep()` either **wastes seconds** on fast machines or **still flakes** on slow CI runners. Meanwhile, mixing **Implicit Wait** with **Explicit Wait** creates undocumented multiplicative timeouts where a 10s check secretly hangs for 20s+.',
      realWorldScenarioTitle: 'Adding 45 Minutes to CI With "Just a Small Sleep"',
      realWorldScenarioDescription:
        'A suite of 400 tests averaged two `Thread.sleep(3000)` calls each — burning 40 minutes of pure idle waiting every build while still flaking during CPU spikes.',
      mentalModelAnalogy:
        '`Thread.sleep(5000)` is setting a kitchen timer for 5 minutes to watch a kettle that boils in 10 seconds (or 6 minutes). **Explicit Wait** turns off the stove the exact millisecond it whistles.',
      underTheHoodNotes: [
        'Keep `implicitlyWait(Duration.ZERO)` whenever your framework uses `WebDriverWait`.',
        'Implicit waits only check *presence in DOM* — not visibility, clickability, or invisibility of spinners!',
        'Explicit waits poll every 500ms by default and exit the moment the condition returns truthy.'
      ],
      keyTakeaways: [
        'Ban `Thread.sleep()` from test code (use code review / lint rules).',
        'Never mix Implicit Wait and Explicit Wait in the same WebDriver session.',
        'Set implicit wait to `0s` and centralize Explicit Wait helpers.'
      ],
      codeSample: {
        title: 'Safe Explicit-Only Wait Setup',
        description: 'Zero out implicit wait and rely on targeted WebDriverWait.',
        language: 'java',
        code: `// ✅ Disable implicit wait so explicit waits stay predictable
driver.manage().timeouts().implicitlyWait(Duration.ZERO);

WebDriverWait wait = new WebDriverWait(driver, Duration.ofSeconds(10));
// Exits immediately once visible (e.g. 320ms), not after a fixed sleep!
WebElement toast = wait.until(
    ExpectedConditions.visibilityOfElementLocated(By.cssSelector("[role='status']"))
);`
      },
      quiz: [
        {
          id: 'q-sel-w1-1',
          question: 'Why should you NEVER mix Implicit Wait and Explicit Wait in Selenium?',
          options: [
            'They cause compile errors',
            'They compound unpredictably, turning a short explicit check into a much longer combined timeout',
            'Explicit wait disables Chrome',
            'Implicit wait only works on mobile'
          ],
          correctIndex: 1,
          explanation: 'Selenium explicitly warns that mixing implicit and explicit waits causes unpredictable wait times.'
        },
        {
          id: 'q-sel-w1-2',
          question: 'What is the main drawback of `Thread.sleep(5000)` in E2E tests?',
          options: [
            'It uses too much RAM',
            'It wastes time when the UI is ready early and still fails if CI takes 5.1s',
            'It disables assertions',
            'It breaks CSS styling'
          ],
          correctIndex: 1,
          explanation: 'Hard sleeps are blind to actual DOM state — both slow and flaky.'
        }
      ],
      badgeReward: 'Sleep Slayer',
      playgroundType: 'waits'
    },
    {
      id: 'webdriverwait-expected-conditions',
      title: 'WebDriverWait & ExpectedConditions: Visibility, Clickability & Staleness',
      subtitle: 'Picking the exact readiness predicate instead of guessing presenceOfElementLocated',
      chapterId: 'ch-sel-waits',
      level: 'Intermediate',
      estimatedMinutes: 13,
      summary:
        'An element can exist in the DOM (`presence`) while still hidden (`display: none`) or disabled. `WebDriverWait` lets you wait for the **exact state transition** your action needs: visibility, clickability, spinner invisibility, or URL/text changes.',
      realWorldScenarioTitle: 'Clicking Before the Loading Spinner Disappeared',
      realWorldScenarioDescription:
        'Using `presenceOfElementLocated` found the Pay button behind a transparent modal overlay. Waiting for `invisibilityOfElementLocated(spinner)` then `elementToBeClickable(payBtn)` eliminated 100% of flakes.',
      mentalModelAnalogy:
        'Don’t just check whether the elevator is in the building (`presence`) — wait until the doors open and it’s safe to step in (`elementToBeClickable`).',
      underTheHoodNotes: [
        '`presenceOfElementLocated`: exists in DOM (may be hidden or offscreen).',
        '`visibilityOfElementLocated`: exists AND has width/height > 0 and isn’t hidden.',
        '`elementToBeClickable`: visible AND enabled (ideal before `.click()`).'
      ],
      keyTakeaways: [
        'Use `visibilityOfElementLocated` before reading text or asserting UI state.',
        'Use `elementToBeClickable` before clicking buttons and links.',
        'Wait for `invisibilityOfElementLocated` on skeleton loaders/spinners before asserting updated tables.'
      ],
      codeSample: {
        title: 'Chaining Exact ExpectedConditions',
        description: 'Wait for overlay dismissal, clickability, and URL confirmation.',
        language: 'java',
        code: `WebDriverWait wait = new WebDriverWait(driver, Duration.ofSeconds(10));

// 1. Wait for loading overlay to disappear
wait.until(ExpectedConditions.invisibilityOfElementLocated(By.cssSelector(".loading-spinner")));

// 2. Click only when visible + enabled
wait.until(ExpectedConditions.elementToBeClickable(By.id("pay-now"))).click();

// 3. Assert navigation via explicit condition
wait.until(ExpectedConditions.urlContains("/receipt/"));`
      },
      quiz: [
        {
          id: 'q-sel-w2-1',
          question: 'Which condition verifies an element is BOTH visible AND enabled before clicking?',
          options: [
            '`presenceOfElementLocated`',
            '`elementToBeClickable`',
            '`frameToBeAvailableAndSwitchToIt`',
            '`titleContains`'
          ],
          correctIndex: 1,
          explanation: '`elementToBeClickable` checks both visibility and enabled state.'
        },
        {
          id: 'q-sel-w2-2',
          question: 'What does `presenceOfElementLocated` guarantee?',
          options: [
            'The element is visible on screen',
            'The element exists in the DOM (even if hidden or zero-sized)',
            'The element has no overlapping modals',
            'The element is focused'
          ],
          correctIndex: 1,
          explanation: 'DOM presence alone does not mean a user can see or click the element.'
        }
      ],
      badgeReward: 'Sync Specialist',
      playgroundType: 'waits'
    },
    {
      id: 'fluentwait-custom-polling',
      title: 'FluentWait: Custom Polling Intervals & Ignored Exceptions',
      subtitle: 'Fine-tuning retry cadence and custom lambda predicates for eventually consistent UIs',
      chapterId: 'ch-sel-waits',
      level: 'Intermediate',
      estimatedMinutes: 12,
      summary:
        '`WebDriverWait` is actually a subclass of **`FluentWait`**. Use `FluentWait` directly when you need custom polling intervals (e.g. `250ms` or `2s`), custom failure messages, and explicit `.ignoring(...)` lists for transient DOM exceptions.',
      realWorldScenarioTitle: 'Waiting for an Async Export Job Banner',
      realWorldScenarioDescription:
        'A PDF export job polled the backend every 2 seconds and swapped DOM nodes dynamically. A `FluentWait` polling every 1s while ignoring `NoSuchElementException` and `StaleElementReferenceException` made the test rock solid.',
      mentalModelAnalogy:
        'Checking a slow-cooker every 15 minutes instead of opening the lid every half-second — while ignoring brief steam clouds.',
      underTheHoodNotes: [
        'Use shorter polls (`150–250ms`) for snappy local animations and longer polls (`1–2s`) for backend async jobs to reduce HTTP chatter.',
        'Always add `.withMessage("...")` so CI timeout failures explain *what* the test was waiting for.',
        'Return `false` or `null` from custom lambda predicates to keep polling until timeout.'
      ],
      keyTakeaways: [
        'Always customize `withMessage(...)` for faster CI triage.',
        'Ignore specific transient exceptions (`StaleElementReferenceException`), never generic `Exception.class`.',
        'Use lambda predicates for complex multi-element readiness checks.'
      ],
      codeSample: {
        title: 'Custom FluentWait With Polling & Diagnostics',
        description: 'Poll every 250ms while ignoring stale re-renders cleanly.',
        language: 'java',
        code: `Wait<WebDriver> fluent = new FluentWait<>(driver)
    .withTimeout(Duration.ofSeconds(15))
    .pollingEvery(Duration.ofMillis(250))
    .ignoring(NoSuchElementException.class, StaleElementReferenceException.class)
    .withMessage("Export status badge never reached READY");

Boolean ready = fluent.until(d ->
    d.findElement(By.id("export-status")).getText().equalsIgnoreCase("READY")
);`
      },
      quiz: [
        {
          id: 'q-sel-w3-1',
          question: 'What is the relationship between `WebDriverWait` and `FluentWait`?',
          options: [
            'They are completely unrelated',
            '`WebDriverWait` is a convenience subclass of `FluentWait` with sensible defaults',
            '`FluentWait` replaces ChromeDriver',
            '`FluentWait` only works with XPath'
          ],
          correctIndex: 1,
          explanation: '`WebDriverWait` extends `FluentWait<WebDriver>` and pre-ignores `NotFoundException`.'
        },
        {
          id: 'q-sel-w3-2',
          question: 'Why should you add `.withMessage(...)` to custom FluentWait checks?',
          options: [
            'To bypass timeouts',
            'So CI logs clearly describe the missing UI state instead of a cryptic TimeoutException',
            'To disable polling',
            'To speed up CSS animations'
          ],
          correctIndex: 1,
          explanation: 'Clear failure messages cut debugging time significantly on flaky CI pipelines.'
        }
      ],
      badgeReward: 'Polling Tactician',
      playgroundType: 'waits'
    },
    {
      id: 'stale-element-reference',
      title: 'Surviving StaleElementReferenceException & Dynamic DOM Re-Renders',
      subtitle: 'Understanding why cached WebElement handles die during React/Vue/Angular updates',
      chapterId: 'ch-sel-waits',
      level: 'Intermediate',
      estimatedMinutes: 13,
      summary:
        'A `WebElement` is just a pointer to a specific DOM node instance. The instant React, Vue, or Angular re-renders that row, the old pointer dies and any `.click()` or `.getText()` throws **`StaleElementReferenceException`**.',
      realWorldScenarioTitle: 'Table Search Refactored the Row Mid-Click',
      realWorldScenarioDescription:
        'Typing into a filter box triggered a debounced API refresh 180ms later, swapping out the matching table row right as Selenium clicked it.',
      mentalModelAnalogy:
        'It’s like bookmarking "the coffee cup currently on table 4." If the waiter clears the table and sets down a fresh cup, your old reference points to thin air — ask for the *locator* again instead.',
      underTheHoodNotes: [
        'Store **`By` locators** — NOT cached `WebElement` instances — inside your Page Objects.',
        'Use `ExpectedConditions.stalenessOf(oldElement)` to *intentionally* wait for an old page/row to unmount before querying the new one.',
        'For rare mid-animation races, wrap the find+action pair inside a short `FluentWait` ignoring `StaleElementReferenceException`.'
      ],
      keyTakeaways: [
        'Never cache `WebElement` references across state-changing actions or navigations.',
        'Always re-locate from `By` on every interaction.',
        'Use `stalenessOf(oldEl)` to synchronize full table reloads or SPA route transitions.'
      ],
      codeSample: {
        title: 'Refetch-on-Stale Helper Using By Locator',
        description: 'Safely re-locate and click across React/Angular re-renders.',
        language: 'java',
        code: `public void safeClick(By locator) {
    new WebDriverWait(driver, Duration.ofSeconds(10))
        .ignoring(StaleElementReferenceException.class)
        .until(d -> {
            d.findElement(locator).click();
            return true;
        });
}`
      },
      quiz: [
        {
          id: 'q-sel-stale-1',
          question: 'What causes `StaleElementReferenceException`?',
          options: [
            'Wrong password',
            'The DOM node referenced by an earlier `WebElement` was detached or replaced by a re-render',
            'Driver binary expired',
            'Screenshot folder full'
          ],
          correctIndex: 1,
          explanation: 'Frameworks replace DOM nodes on state updates, invalidating previously stored `WebElement` pointers.'
        },
        {
          id: 'q-sel-stale-2',
          question: 'What is the cleanest structural way to prevent stale references in Page Objects?',
          options: [
            'Store `By` locators and call `findElement` inside each action method',
            'Add `Thread.sleep(2000)` before every click',
            'Disable JavaScript in the browser',
            'Cache all elements in a global static List'
          ],
          correctIndex: 0,
          explanation: 'Locating via `By` on demand guarantees you always interact with the current DOM node.'
        }
      ],
      badgeReward: 'DOM Stabilizer',
      playgroundType: 'waits'
    },
    {
      id: 'click-intercepted-page-load',
      title: 'Handling ElementClickInterceptedException, Animations & PageLoadStrategy',
      subtitle: 'Clearing sticky headers/toasts and tuning normal vs eager vs none load strategies',
      chapterId: 'ch-sel-waits',
      level: 'Intermediate',
      estimatedMinutes: 12,
      summary:
        'When a sticky navbar, cookie banner, or fading toast sits on top of your target button, Chrome throws **`ElementClickInterceptedException`**. Meanwhile, tuning **`PageLoadStrategy.EAGER`** stops slow third-party ad scripts from stalling `driver.get()`.',
      realWorldScenarioTitle: 'Cookie Banner Covering the Footer Submit Button',
      realWorldScenarioDescription:
        'On CI’s 1280×720 viewport, a fixed bottom cookie banner covered the Save button — passing on 4K dev monitors while failing every single CI run.',
      mentalModelAnalogy:
        '`ElementClickInterceptedException` is Selenium refusing to punch through a closed glass door. Fix the real obstruction — don’t cheat with JS unless truly necessary.',
      underTheHoodNotes: [
        'Use `scrollToElement` or `scrollIntoView({block: "center"})` so sticky headers don’t obscure targets.',
        '`PageLoadStrategy.NORMAL` waits for all images/CSS/scripts (`load`). `EAGER` stops at `DOMContentLoaded` (often 2–3x faster!).',
        'Avoid blind `arguments[0].click()` JS workarounds — they bypass real user clickability checks and hide genuine UI bugs!'
      ],
      keyTakeaways: [
        'Always fix fixed-viewport mismatches and dismiss real overlays before falling back to JS click.',
        'Center elements inside the viewport when sticky headers intercept clicks.',
        'Test `PageLoadStrategy.EAGER` when slow third-party analytics stall page loads.'
      ],
      codeSample: {
        title: 'PageLoadStrategy.EAGER & Centered Scroll Before Click',
        description: 'Avoid sticky header interception and slow third-party resources.',
        language: 'java',
        code: `ChromeOptions options = new ChromeOptions();
options.setPageLoadStrategy(PageLoadStrategy.EAGER); // Stop at DOMContentLoaded
WebDriver driver = new ChromeDriver(options);

// Center target away from sticky header/footer before clicking
WebElement btn = wait.until(ExpectedConditions.elementToBeClickable(By.id("save-btn")));
((JavascriptExecutor) driver).executeScript(
    "arguments[0].scrollIntoView({block: 'center', inline: 'nearest'});", btn
);
btn.click();`
      },
      quiz: [
        {
          id: 'q-sel-int-1',
          question: 'Why should you avoid blindly replacing `.click()` with JavaScript `arguments[0].click()`?',
          options: [
            'JS click is illegal in Chrome',
            'It bypasses real user hit-testing, masking genuine UI bugs where overlays block real users',
            'It clears all cookies',
            'It runs only in IE11'
          ],
          correctIndex: 1,
          explanation: 'Real clicks prove an actual user can reach and press the button.'
        },
        {
          id: 'q-sel-int-2',
          question: 'When does `PageLoadStrategy.EAGER` complete navigation?',
          options: [
            'Before TCP connects',
            'Once the initial HTML is parsed and `DOMContentLoaded` fires, without waiting for every image/ad',
            'Only after 30 seconds',
            'After all fonts fail'
          ],
          correctIndex: 1,
          explanation: '`EAGER` avoids blocking on slow external trackers/images while letting explicit waits handle dynamic components.'
        }
      ],
      badgeReward: 'Flake Terminator',
      playgroundType: 'waits'
    }
  ]
};
