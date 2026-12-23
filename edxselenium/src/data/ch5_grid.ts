import { Chapter } from '../types';

export const ch5Grid: Chapter = {
  id: 'ch-sel-grid',
  number: 5,
  title: 'Selenium Grid 4, Parallel Execution & CI/CD Pipelines',
  subtitle: 'Grid 4 architecture, Docker Compose + VNC, cloud grids, GitHub Actions & Allure reports',
  description:
    'Scale Selenium across dozens of concurrent browsers: understand Grid 4’s Router/Distributor/Session Map internals, run Dockerized Chrome/Firefox/Edge nodes with video and live VNC, integrate cloud grids, and build fast GitHub Actions pipelines with Allure reporting.',
  level: 'Master',
  iconName: 'Server',
  color: '#6366f1',
  gradient: 'from-indigo-500 to-violet-600',
  topics: [
    {
      id: 'selenium-grid-4-architecture',
      title: 'Selenium Grid 4 Architecture: Router, Distributor, Session Map & Node',
      subtitle: 'How modern Grid 4 routes RemoteWebDriver sessions cleanly in standalone or distributed mode',
      chapterId: 'ch-sel-grid',
      level: 'Master',
      estimatedMinutes: 13,
      summary:
        'Selenium Grid 4 replaced Grid 3’s fragile Hub with a clean **microservice architecture**: **Router** (public entry point), **Distributor** (picks a free Node slot), **Session Map** (maps `sessionId -> node`), **Event Bus**, and **Nodes** (actual browser workers).',
      realWorldScenarioTitle: 'Scaling From 1 Laptop Browser to 20 Concurrent CI Browsers',
      realWorldScenarioDescription:
        'A 300-test regression suite took 52 minutes serially on one machine. Pointing `RemoteWebDriver` at a Grid 4 Router backed by 10 browser slots dropped runtime under 6 minutes.',
      mentalModelAnalogy:
        'Think of an airport terminal: **Router** is the ticket counter, **Distributor** assigns the open gate (**Node**), and **Session Map** tracks which passenger sits at which gate.',
      underTheHoodNotes: [
        'Deploy **Standalone** for local/small CI, **Hub + Node** for medium Docker stacks, and **Fully Distributed** (K8s) for massive enterprise fleets.',
        'All client tests simply pass the single Grid Router URL (`http://grid:4444`) into `new RemoteWebDriver(url, options)`.',
        'Grid 4 supports **W3C WebDriver** and **WebDriver BiDi** forwarding natively.'
      ],
      keyTakeaways: [
        'Clients only talk to the **Router** (`:4444`); Grid routes subsequent commands via **Session Map**.',
        'Start simple with Standalone or Hub+Node before adopting Fully Distributed mode.',
        'Keep Grid and browser Node versions pinned together for predictable runs.'
      ],
      codeSample: {
        title: 'Connecting RemoteWebDriver to Selenium Grid 4',
        description: 'Run the exact same tests locally or remotely via URL switch.',
        language: 'java',
        code: `String gridUrl = System.getProperty("grid.url", "");
ChromeOptions options = new ChromeOptions();
options.addArguments("--headless=new", "--window-size=1440,900");

WebDriver driver = gridUrl.isBlank()
    ? new ChromeDriver(options)
    : new RemoteWebDriver(new URL(gridUrl), options);`
      },
      quiz: [
        {
          id: 'q-sel-g1-1',
          question: 'Which Selenium Grid 4 component receives all incoming client requests and forwards them to the right Node?',
          options: ['Session Queue only', 'Router', 'LocalStorage', 'VNC viewer'],
          correctIndex: 1,
          explanation: 'The Router is the single public entry point for Grid 4 sessions.'
        },
        {
          id: 'q-sel-g1-2',
          question: 'Which Grid 4 component tracks which active `sessionId` lives on which `Node`?',
          options: ['Session Map', 'ChromeDriver', 'Dockerfile', 'Allure'],
          correctIndex: 0,
          explanation: 'Session Map stores the live mapping from `sessionId` to node URI.'
        }
      ],
      badgeReward: 'Grid Architect',
      playgroundType: 'grid'
    },
    {
      id: 'dockerized-grid-vnc-video',
      title: 'Dockerized Grid (docker-compose), Video Recording & Live VNC Debugging',
      subtitle: 'Running Chrome, Firefox, and Edge reliably with shm_size: 2gb and visual replays',
      chapterId: 'ch-sel-grid',
      level: 'Master',
      estimatedMinutes: 14,
      summary:
        'Spin up a reproducible cross-browser Grid 4 cluster in seconds with **Docker Compose**. Two essential rules: set **`shm_size: 2gb`** (prevents mysterious Chrome tab crashes) and use **noVNC (`:7900`)** or video sidecars to watch CI failures live.',
      realWorldScenarioTitle: 'Random "Tab Crashed" Errors Inside Docker Containers',
      realWorldScenarioDescription:
        'Docker defaults `/dev/shm` shared memory to just `64MB`. Chrome tabs crashed randomly under parallel load until `shm_size: 2gb` fixed it instantly.',
      mentalModelAnalogy:
        'Docker Grid nodes are clean, identical hotel rooms that reset after every guest — and noVNC is the viewing window when you need to watch a test run live.',
      underTheHoodNotes: [
        'Event Bus ports `4442` (publish) and `4443` (subscribe) connect Nodes to the Hub; port `4444` serves WebDriver HTTP.',
        'Always expose `shm_size: 2gb` (or `--disable-dev-shm-usage`) on Chromium containers.',
        'Attach `selenium/video` sidecar containers in CI to record failing browser sessions cleanly.'
      ],
      keyTakeaways: [
        'Always set `shm_size: 2gb` on Dockerized browser nodes.',
        'Pin image tags (e.g. `4.27.0`) instead of floating `:latest`.',
        'Use noVNC (`http://localhost:7900`, default password `secret`) to inspect live node execution.'
      ],
      codeSample: {
        title: 'Production Docker Compose Selenium Grid 4',
        description: 'Hub + Chrome & Firefox nodes with 2GB shared memory.',
        language: 'yaml',
        code: `services:
  selenium-hub:
    image: selenium/hub:4.27.0
    ports: ["4442-4444:4442-4444"]

  chrome:
    image: selenium/node-chrome:4.27.0
    shm_size: 2gb
    depends_on: [selenium-hub]
    environment:
      - SE_EVENT_BUS_HOST=selenium-hub
      - SE_EVENT_BUS_PUBLISH_PORT=4442
      - SE_EVENT_BUS_SUBSCRIBE_PORT=4443
      - SE_NODE_MAX_SESSIONS=2
    ports: ["7900:7900"] # Live noVNC debug view`
      },
      quiz: [
        {
          id: 'q-sel-g2-1',
          question: 'Why must Dockerized Chrome Grid nodes set `shm_size: 2gb`?',
          options: [
            'To store Maven JARs',
            'Docker’s default 64MB `/dev/shm` causes Chrome renderer tabs to crash unpredictably under load',
            'To enable SSL certificates',
            'To speed up DNS'
          ],
          correctIndex: 1,
          explanation: 'Chromium uses `/dev/shm` heavily; 64MB is far too small for modern multi-tab/parallel tests.'
        },
        {
          id: 'q-sel-g2-2',
          question: 'Which port exposes the live noVNC browser debugger on standard Selenium Docker nodes?',
          options: ['4444', '7900', '5432', '22'],
          correctIndex: 1,
          explanation: 'Port `7900` serves the browser-based noVNC viewer on Selenium 4 Docker nodes.'
        }
      ],
      badgeReward: 'Container Captain',
      playgroundType: 'grid'
    },
    {
      id: 'parallel-tuning-cloud-grids',
      title: 'Parallel Execution Tuning, Cross-Browser Matrix & Cloud Grids',
      subtitle: 'Sizing CPU/RAM per browser, matrix strategies & integrating BrowserStack / Sauce Labs',
      chapterId: 'ch-sel-grid',
      level: 'Master',
      estimatedMinutes: 13,
      summary:
        'More threads aren’t always faster — overloading a 4-CPU runner with 16 Chrome instances causes CPU throttling and **false timeouts**. Tune concurrency to hardware limits (~1–1.5 sessions/vCPU) or burst to **cloud grids** (BrowserStack / Sauce Labs) for Safari/iOS/Android.',
      realWorldScenarioTitle: 'Raising threadCount From 4 to 20 Made Tests 3x Flakier',
      realWorldScenarioDescription:
        'A 4-core CI runner saturated at 100% CPU with 20 headless browsers fighting for cycles. Tuning back to 4–6 sessions per node cut both runtime and flake rate.',
      mentalModelAnalogy:
        'Adding 20 delivery trucks to a 2-lane road creates a traffic jam instead of faster deliveries. Match concurrency to lane capacity.',
      underTheHoodNotes: [
        'Run fast **Chromium** suites on every PR; reserve **Firefox/Safari/mobile cloud matrix** for nightly or release branches.',
        'Cloud grids plug right into `RemoteWebDriver` with vendor capabilities (`bstack:options`, `sauce:options`).',
        'Pass build name, test name, and pass/fail status back to the cloud dashboard for effortless triage.'
      ],
      keyTakeaways: [
        'Right-size parallel sessions to available vCPU and RAM (typically 1 session per 1–2 GB RAM).',
        'Keep PR gates fast on Chrome; run full cross-browser matrices nightly.',
        'Use cloud grids when you need real macOS Safari or physical mobile devices.'
      ],
      codeSample: {
        title: 'Cloud Grid Capabilities (BrowserStack Example)',
        description: 'Swap local Grid for real Safari/macOS via RemoteWebDriver.',
        language: 'java',
        code: `SafariOptions options = new SafariOptions();
Map<String, Object> bstack = Map.of(
    "os", "OS X",
    "osVersion", "Sequoia",
    "projectName", "edxpro-web",
    "buildName", System.getenv().getOrDefault("GITHUB_RUN_ID", "local")
);
options.setCapability("bstack:options", bstack);
WebDriver driver = new RemoteWebDriver(new URL(CLOUD_HUB_URL), options);`
      },
      quiz: [
        {
          id: 'q-sel-g3-1',
          question: 'What happens if you launch 20 Chrome sessions concurrently on a small 2-vCPU CI runner?',
          options: [
            'Tests run 10x faster with zero issues',
            'CPU/memory starvation slows rendering and triggers false Wait timeout flakes',
            'Chrome upgrades automatically',
            'GitHub cancels billing'
          ],
          correctIndex: 1,
          explanation: 'Over-subscribing CPU causes sluggish rendering and spurious timeout failures.'
        },
        {
          id: 'q-sel-g3-2',
          question: 'What is the main advantage of pairing a Docker Grid with a Cloud Grid?',
          options: [
            'Avoiding HTTP entirely',
            'Cheap fast Chrome PR checks in Docker plus real macOS Safari & mobile device coverage in the cloud',
            'Skipping test reports',
            'Deleting `ThreadLocal`'
          ],
          correctIndex: 1,
          explanation: 'Hybrid infrastructure optimizes both CI cost/speed and real device coverage.'
        }
      ],
      badgeReward: 'Fleet Tuner',
      playgroundType: 'grid'
    },
    {
      id: 'cicd-allure-quarantine',
      title: 'CI/CD Integration (GitHub Actions), Allure Reports & Quarantine Strategies',
      subtitle: 'Automated PR gates, rich artifact uploads, trend history & zero-noise quarantine lanes',
      chapterId: 'ch-sel-grid',
      level: 'Master',
      estimatedMinutes: 14,
      summary:
        'A test suite only delivers value when teams **trust the red build**. Wire Selenium into **GitHub Actions** with uploaded **Allure/Extent HTML reports**, publish failure screenshots on every failed run (`if: always()`), and isolate known flakes into a **quarantine lane** with an SLA to fix.',
      realWorldScenarioTitle: 'Developers Stopped Reading Red CI Checks',
      realWorldScenarioDescription:
        'Three chronically flaky tests broke 1 in 4 PRs, so engineers began clicking "Merge anyway." Moving those 3 into a separate tracked quarantine job restored 99% trust in the main PR gate.',
      mentalModelAnalogy:
        'Keep the main highway clear (`PR gate`): pull broken-down cars to the shoulder (`quarantine`) with a tow ticket (`JIRA SLA`) so traffic keeps moving safely.',
      underTheHoodNotes: [
        'Always use `if: always()` on the report/screenshot upload step so artifacts survive failed test steps!',
        'Cache Maven/pip dependencies in GitHub Actions to shave 1–2 minutes off every run.',
        'Track flake rate, duration p95, and quarantine age weekly so tests never rot in quarantine forever.'
      ],
      keyTakeaways: [
        'Protect PR gate signal — keep it fast, reliable, and green when code is healthy.',
        'Always upload Allure reports and failure screenshots with `if: always()`.',
        'Quarantine known flakes with an owner + expiry date rather than leaving broken builds noisy.'
      ],
      codeSample: {
        title: 'GitHub Actions Workflow Running Selenium + Allure',
        description: 'Run parallel suite and always upload Allure artifacts on failure.',
        language: 'yaml',
        code: `name: Selenium E2E
on: [pull_request]
jobs:
  e2e:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-java@v4
        with: { distribution: temurin, java-version: "21", cache: maven }
      - name: Run Smoke Suite
        env:
          BASE_URL: \${{ vars.STAGING_URL }}
          TEST_PASSWORD: \${{ secrets.TEST_PASSWORD }}
        run: mvn -B test -Dgroups=smoke -Dgrid.url=http://localhost:4444
      - name: Upload Allure Results
        if: always()
        uses: actions/upload-artifact@v4
        with:
          name: allure-results
          path: target/allure-results`
      },
      quiz: [
        {
          id: 'q-sel-ci-1',
          question: 'Why must the report/screenshot upload step in GitHub Actions include `if: always()`?',
          options: [
            'To skip running tests',
            'Because GitHub Actions skips subsequent steps when the test step fails — right when you need failure artifacts most',
            'To enable dark mode',
            'To cache Maven faster'
          ],
          correctIndex: 1,
          explanation: 'Without `if: always()`, failing test runs never upload their Allure reports or screenshots.'
        },
        {
          id: 'q-sel-ci-2',
          question: 'What is the purpose of a quarantine lane for chronically flaky tests?',
          options: [
            'To delete tests silently forever',
            'To keep the main PR gate trustworthy while tracking and fixing flaky tests on a visible schedule',
            'To bypass code review',
            'To disable CI on weekends'
          ],
          correctIndex: 1,
          explanation: 'Quarantining protects team trust in red builds while making flakes visible until resolved.'
        }
      ],
      badgeReward: 'Selenium Master',
      playgroundType: 'grid'
    }
  ]
};
