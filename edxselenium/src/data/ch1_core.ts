import { Chapter } from '../types';

export const ch1Core: Chapter = {
  id: 'ch-sel-core',
  number: 1,
  title: 'Selenium 4 Architecture, WebDriver W3C & Locator Strategy',
  subtitle: 'Selenium Manager, locator hierarchy, Relative Locators, frames, Shadow DOM & Actions API',
  description:
    'Understand how Selenium 4 speaks the W3C WebDriver protocol directly without JSON Wire translation, eliminate manual driver downloads with Selenium Manager, build refactor-proof locators, and interact cleanly with dropdowns, iframes, Shadow DOM, and complex mouse/keyboard gestures.',
  level: 'Beginner',
  iconName: 'Globe',
  color: '#22c55e',
  gradient: 'from-green-500 to-emerald-600',
  topics: [
    {
      id: 'webdriver-w3c-selenium-manager',
      title: 'WebDriver W3C Protocol, Selenium Manager & Browser Drivers',
      subtitle: 'How Selenium 4 talks directly to ChromeDriver, GeckoDriver, and EdgeDriver with zero setup',
      chapterId: 'ch-sel-core',
      level: 'Beginner',
      estimatedMinutes: 12,
      summary:
        'Selenium 4 communicates directly over the standardized **W3C WebDriver HTTP JSON protocol**, removing Selenium 3’s flaky JSON Wire translation layer. Built-in **Selenium Manager** automatically resolves and caches matching browser driver binaries on first run.',
      realWorldScenarioTitle: 'The Monday Morning Chrome Auto-Update Outage',
      realWorldScenarioDescription:
        'Chrome silently updated from 130 to 131 on every engineer’s laptop, breaking 150 tests with `SessionNotCreatedException` because a hardcoded `chromedriver.exe` was committed to the repo.',
      mentalModelAnalogy:
        'Your test code is a restaurant diner sending standardized W3C order tickets over HTTP to the browser driver waiter, who operates the real browser kitchen. **Selenium Manager** keeps the waiter’s menu automatically up to date.',
      underTheHoodNotes: [
        'Each Selenium command (`click()`, `findElement()`) is a synchronous HTTP request to the local/remote driver endpoint (e.g. `POST /session/{id}/element`).',
        'Selenium Manager checks local cache first, downloads the matching Chrome/Firefox/Edge driver (and browser if missing), and requires zero `WebDriverManager` third-party dependency.',
        'Always call `driver.quit()` in a `finally` or `@AfterMethod` hook — `driver.close()` only closes the active tab and leaks zombie browser processes!'
      ],
      keyTakeaways: [
        'Remove hardcoded `System.setProperty("webdriver.chrome.driver", ...)` calls in Selenium 4.',
        'W3C compliance guarantees consistent capabilities and Actions behavior across browsers.',
        'Always terminate sessions with `driver.quit()` to prevent memory leaks in CI.'
      ],
      codeSample: {
        title: 'Zero-Config Selenium 4 Session With Options',
        description: 'Let Selenium Manager resolve ChromeDriver automatically.',
        language: 'java',
        code: `ChromeOptions options = new ChromeOptions();
options.addArguments("--window-size=1440,900");
// Selenium Manager resolves the matching chromedriver automatically
WebDriver driver = new ChromeDriver(options);
try {
    driver.get("https://selenium.edxpro.in");
    String title = driver.getTitle();
    assert title.contains("Selenium");
} finally {
    driver.quit(); // Always free browser + driver process
}`
      },
      quiz: [
        {
          id: 'q-sel-w3c-1',
          question: 'What problem does Selenium Manager solve in Selenium 4?',
          options: [
            'It writes unit tests automatically',
            'It automatically downloads, caches, and matches browser drivers so you avoid SessionNotCreatedException',
            'It replaces the browser with curl',
            'It removes HTTP from WebDriver'
          ],
          correctIndex: 1,
          explanation: 'Selenium Manager handles driver/browser binary resolution automatically without manual downloads.'
        },
        {
          id: 'q-sel-w3c-2',
          question: 'What is the difference between `driver.close()` and `driver.quit()`?',
          options: [
            'They are identical',
            '`close()` closes only the active tab/window; `quit()` closes all windows and terminates the WebDriver session process',
            '`quit()` leaves the browser running in headless mode',
            '`close()` deletes cookies only'
          ],
          correctIndex: 1,
          explanation: 'Using `close()` alone leaks driver processes in CI; always finish tests with `quit()`.'
        }
      ],
      badgeReward: 'W3C Navigator',
      playgroundType: 'locator'
    },
    {
      id: 'locator-hierarchy-relative',
      title: 'Locator Hierarchy: ID, CSS Selectors, XPath & Relative Locators',
      subtitle: 'Building refactor-proof selectors plus Selenium 4 above(), below(), toLeftOf(), and near()',
      chapterId: 'ch-sel-core',
      level: 'Beginner',
      estimatedMinutes: 14,
      summary:
        'Great tests break only when *behavior* breaks, not when CSS styling shifts. Follow the strict **locator hierarchy**: `id` / `data-testid` → concise **CSS selectors** → semantic **XPath** → Selenium 4 **Relative Locators** (`above`, `below`, `toLeftOf`, `toRightOf`, `near`).',
      realWorldScenarioTitle: 'One Wrapper Div Broke 64 Tests',
      realWorldScenarioDescription:
        'A designer wrapped the checkout form in a new flex container. Every test using `/html/body/div[2]/div[3]/button` failed instantly during the release pipeline.',
      mentalModelAnalogy:
        'Locate a person by their passport ID (`data-testid`), not by saying "the 3rd chair in the 2nd row past the green door."',
      underTheHoodNotes: [
        'CSS selectors are fast and readable (`[data-testid="submit"]`, `input[name="email"]`).',
        'Use XPath only when you need parent traversal (`..`), `text()` matching, or complex table row scoping.',
        'Relative Locators compute bounding-box geometry via `getBoundingClientRect()` — avoid chaining them for unrelated elements far apart on screen.'
      ],
      keyTakeaways: [
        'Prefer `id`, `name`, and `data-testid` before falling back to CSS or XPath.',
        'Never commit absolute XPath (`/html/body/...`) or generated Tailwind class chains.',
        'Use Relative Locators cleanly for unlabelled adjacent form controls.'
      ],
      codeSample: {
        title: 'Resilient Locators & Selenium 4 Relative Locators',
        description: 'Pair semantic test IDs with RelativeLocator adjacency queries.',
        language: 'java',
        code: `import static org.openqa.selenium.support.locators.RelativeLocator.with;

By checkoutBtn = By.cssSelector("[data-testid='checkout-submit']");
By emailLabel  = By.id("email-label");

// Find input visually below the label when no direct 'for' attribute exists
WebElement emailInput = driver.findElement(with(By.tagName("input")).below(emailLabel));
emailInput.sendKeys("qa@edxpro.in");
driver.findElement(checkoutBtn).click();`
      },
      quiz: [
        {
          id: 'q-sel-loc-1',
          question: 'Which locator strategy is MOST resilient to UI layout and styling refactors?',
          options: [
            'Absolute XPath `/html/body/div[2]/form/button`',
            'Tailwind utility class selectors',
            'Dedicated `id` or `[data-testid="..."]` attributes',
            'Index-based `div:nth-child(7)`'
          ],
          correctIndex: 2,
          explanation: 'Stable semantic IDs and `data-testid` attributes create an explicit contract decoupled from CSS layout.'
        },
        {
          id: 'q-sel-loc-2',
          question: 'How do Selenium 4 Relative Locators (`above`, `below`, `near`) locate elements?',
          options: [
            'By reading server logs',
            'By comparing rendered bounding-box coordinates (`getBoundingClientRect`) relative to an anchor element',
            'By guessing CSS class names',
            'Only in headless Firefox'
          ],
          correctIndex: 1,
          explanation: 'Relative Locators evaluate visual spatial proximity in the rendered DOM layout.'
        }
      ],
      badgeReward: 'Selector Craftsman',
      playgroundType: 'locator'
    },
    {
      id: 'core-actions-select-uploads-alerts',
      title: 'Core Browser Actions, Select Dropdowns, File Uploads & Native Alerts',
      subtitle: 'Mastering clear/sendKeys, Select API, headless file uploads, and Alert dialogs',
      chapterId: 'ch-sel-core',
      level: 'Beginner',
      estimatedMinutes: 12,
      summary:
        'Beyond `click()` and `sendKeys()`, real web apps use native `<select>` menus, `<input type="file">` uploaders, and blocking JavaScript `alert` / `confirm` / `prompt` dialogs that halt every DOM call until handled.',
      realWorldScenarioTitle: 'Clicking "Upload" Opened an OS Dialog That Froze CI',
      realWorldScenarioDescription:
        'A test clicked the styled upload button, opening a native Windows/Linux file picker Selenium cannot control. Sending the absolute path directly to `<input type="file">` solved it reliably.',
      mentalModelAnalogy:
        'Treat native file pickers like a locked mailbox: don’t knock on the front door — drop the file path directly into the `<input type="file">` slot.',
      underTheHoodNotes: [
        'Always call `clear()` (or `Ctrl/Cmd+A + Backspace` on React controlled inputs) before `sendKeys()` when replacing existing values.',
        'Native `<select>` tags should use Selenium’s `Select` wrapper (`selectByValue`, `selectByVisibleText`, `selectByIndex`).',
        'Wait for `ExpectedConditions.alertIsPresent()` before calling `driver.switchTo().alert()` to avoid `NoAlertPresentException`.'
      ],
      keyTakeaways: [
        'Upload files via `fileInput.sendKeys(absolutePath)` — never click the OS dialog.',
        'Use `new Select(element)` for standard `<select>` dropdowns; use explicit clicks for custom React/ARIA listboxes.',
        'Always wait explicitly before switching to a native JS alert/confirm/prompt.'
      ],
      codeSample: {
        title: 'Select Dropdown, File Upload & Native Alert Handling',
        description: 'Clean patterns for the three classic form automation traps.',
        language: 'java',
        code: `// 1. Native <select>
new Select(driver.findElement(By.id("country"))).selectByVisibleText("India");

// 2. File upload (never click the OS picker!)
Path invoice = Paths.get("src/test/resources/invoice.pdf").toAbsolutePath();
driver.findElement(By.cssSelector("input[type='file']")).sendKeys(invoice.toString());

// 3. Blocking JS confirm alert
Alert alert = wait.until(ExpectedConditions.alertIsPresent());
assert alert.getText().contains("Delete item");
alert.accept();`
      },
      quiz: [
        {
          id: 'q-sel-act-1',
          question: 'How should you automate uploading a file in Selenium?',
          options: [
            'Click the upload button and type with OS robot keys',
            'Call `sendKeys(absoluteFilePath)` directly on the `<input type="file">` element',
            'Double-click the browser address bar',
            'Rename the file to index.html'
          ],
          correctIndex: 1,
          explanation: 'WebDriver uploads files cleanly by sending the absolute file path directly to the file input.'
        },
        {
          id: 'q-sel-act-2',
          question: 'When does Selenium’s `Select` helper class work?',
          options: [
            'On every custom div dropdown',
            'Only on standard HTML `<select>` elements',
            'Only inside iframes',
            'Only for checkboxes'
          ],
          correctIndex: 1,
          explanation: 'Using `Select` on a non-`<select>` custom dropdown throws `UnexpectedTagNameException`.'
        }
      ],
      badgeReward: 'Form Operator',
      playgroundType: 'locator'
    },
    {
      id: 'windows-tabs-iframes-shadow-dom',
      title: 'Window Handles, Multiple Tabs, Iframes & Shadow DOM',
      subtitle: 'Switching contexts cleanly and piercing open Shadow Roots with getShadowRoot()',
      chapterId: 'ch-sel-core',
      level: 'Beginner',
      estimatedMinutes: 14,
      summary:
        'When `findElement` fails on a visible button, check **three context walls**: a **new tab/window** (window handle), an **`<iframe>`**, or a **Shadow DOM** boundary (`getShadowRoot()`).',
      realWorldScenarioTitle: 'The Invisible Stripe Card Number Input',
      realWorldScenarioDescription:
        'A checkout test timed out looking for `input[name="cardnumber"]` even though it was visibly blinking on screen. Switching into the Stripe `<iframe>` first fixed it in one line.',
      mentalModelAnalogy:
        'Think of a webpage like a building with locked rooms: tabs are separate wings, iframes are glass booths inside a room, and Shadow DOM is a sealed pod — you must step inside before touching controls.',
      underTheHoodNotes: [
        'In Selenium 4, `driver.switchTo().newWindow(WindowType.TAB)` opens and focuses a fresh tab cleanly.',
        'Always return from an iframe using `driver.switchTo().defaultContent()` (or `parentFrame()` for nested frames).',
        'Selenium 4 supports open Shadow DOM natively via `hostElement.getShadowRoot().findElement(...)` — no messy JavaScript executor needed.'
      ],
      keyTakeaways: [
        'Save `String parent = driver.getWindowHandle()` before triggering popup tabs.',
        'Switch into an iframe before locating elements inside it, and always exit with `defaultContent()`.',
        'Use native `getShadowRoot()` for open Web Components (note: closed Shadow DOM is intentionally inaccessible).'
      ],
      codeSample: {
        title: 'Switching Tabs, Iframes & Piercing Shadow DOM',
        description: 'Cross all three modern browser context boundaries cleanly.',
        language: 'java',
        code: `// 1. Iframe context
driver.switchTo().frame(driver.findElement(By.cssSelector("iframe[title='Payment']")));
driver.findElement(By.name("cardnumber")).sendKeys("4242");
driver.switchTo().defaultContent();

// 2. Open Shadow DOM (Selenium 4 native!)
SearchContext shadow = driver.findElement(By.cssSelector("custom-banner")).getShadowRoot();
shadow.findElement(By.cssSelector("button.accept")).click();

// 3. New Tab handle management
String original = driver.getWindowHandle();
driver.switchTo().newWindow(WindowType.TAB);
driver.get("https://docs.edxpro.in");
driver.close();
driver.switchTo().window(original);`
      },
      quiz: [
        {
          id: 'q-sel-ctx-1',
          question: 'Which Selenium 4 method pierces an open Shadow DOM without writing raw JavaScript?',
          options: ['`switchTo().shadow()`', '`hostElement.getShadowRoot()`', '`By.shadowCss()`', '`driver.pierce()`'],
          correctIndex: 1,
          explanation: 'Selenium 4 added native W3C `getShadowRoot()` returning a `SearchContext` for open shadow roots.'
        },
        {
          id: 'q-sel-ctx-2',
          question: 'After finishing interactions inside an iframe, what must you call to locate main-page elements again?',
          options: ['`driver.navigate().back()`', '`driver.switchTo().defaultContent()`', '`driver.quit()`', '`driver.refresh()`'],
          correctIndex: 1,
          explanation: '`defaultContent()` returns WebDriver focus to the top-level document.'
        }
      ],
      badgeReward: 'Context Jumper',
      playgroundType: 'locator'
    },
    {
      id: 'actions-api-gestures',
      title: 'Actions API: Hover, Drag-and-Drop, Keyboard Chords & Scroll Wheel',
      subtitle: 'Building multi-step W3C pointer and keyboard chains cleanly with perform()',
      chapterId: 'ch-sel-core',
      level: 'Beginner',
      estimatedMinutes: 12,
      summary:
        'Standard `.click()` isn’t enough for hover menus, Kanban drag-and-drop, Ctrl+A/C/V shortcuts, or wheel scrolling inside overflow panels. The W3C **Actions API** queues low-level pointer/keyboard steps and dispatches them together on `.perform()`.',
      realWorldScenarioTitle: 'The Hover Menu That Vanished Before Clicking',
      realWorldScenarioDescription:
        'A dropdown submenu only mounted while the mouse hovered over the parent link. Chaining `moveToElement(menu).pause(...).click(subItem).perform()` executed cleanly across Chrome and Firefox.',
      mentalModelAnalogy:
        'Think of `Actions` as choreographing a dance sequence on paper, then shouting "ACTION!" when you call `.perform()`.',
      underTheHoodNotes: [
        'Forgetting `.perform()` is the #1 beginner Actions bug — nothing executes until `.perform()` runs.',
        'Use `Keys.chord(Keys.CONTROL, "a")` on Windows/Linux or detect macOS for `Keys.COMMAND`.',
        'Selenium 4 adds native `scrollToElement(el)` and `scrollByAmount(x, y)` wheel actions.'
      ],
      keyTakeaways: [
        'Always end every Actions chain with `.perform()`.',
        'Prefer `scrollToElement()` over raw JS `scrollIntoView` when triggering lazy-loaded UI.',
        'For HTML5 drag-and-drop quirks, verify whether the app listens to pointer events vs native `dragstart`.'
      ],
      codeSample: {
        title: 'Hover, Drag-and-Drop, Keyboard Chord & Scroll',
        description: 'Compose reliable W3C Actions chains in Selenium 4.',
        language: 'java',
        code: `Actions actions = new Actions(driver);

// Hover -> click nested menu item
actions.moveToElement(driver.findElement(By.id("products-menu")))
       .pause(Duration.ofMillis(200))
       .click(driver.findElement(By.linkText("Pricing")))
       .perform();

// Drag and drop Kanban card
actions.dragAndDrop(sourceCard, targetColumn).perform();

// Scroll wheel to footer
actions.scrollToElement(driver.findElement(By.tagName("footer"))).perform();`
      },
      quiz: [
        {
          id: 'q-sel-actapi-1',
          question: 'Why does an `Actions` chain sometimes appear to do nothing at all?',
          options: [
            'Actions only work in Safari',
            'You forgot to call `.perform()` at the end of the chain',
            'Actions require root permissions',
            'Actions disable cookies'
          ],
          correctIndex: 1,
          explanation: '`Actions` builds a command sequence lazily; nothing is sent to the browser until `.perform()` is called.'
        },
        {
          id: 'q-sel-actapi-2',
          question: 'Which Selenium 4 Actions method scrolls an element into view natively?',
          options: ['`actions.warpTo()`', '`actions.scrollToElement(el)`', '`actions.jump()`', '`actions.focusOnly()`'],
          correctIndex: 1,
          explanation: 'Selenium 4 introduced native W3C wheel actions including `scrollToElement` and `scrollByAmount`.'
        }
      ],
      badgeReward: 'Gesture Choreographer',
      playgroundType: 'locator'
    }
  ]
};
