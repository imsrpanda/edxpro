import { Chapter } from '../types';

export const ch5Cicd: Chapter = {
  id: 'ch-bdd-cicd',
  number: 5,
  title: 'Parallel Execution, CI/CD Reporting & Living Documentation',
  subtitle: 'Parallel workers, rerun plugin, Allure/HTML reports, GitHub Actions & Slack summaries',
  description:
    'Run Cucumber suites at scale in CI: execute independent scenarios in parallel across JUnit 5/TestNG/cucumber-js, rerun only failed scenarios cleanly, publish Allure & HTML living docs, and post crisp PR summaries.',
  level: 'Master',
  iconName: 'Rocket',
  color: '#6366f1',
  gradient: 'from-indigo-500 to-violet-600',
  topics: [
    {
      id: 'parallel-scenario-execution',
      title: 'Parallel Scenario Execution (JUnit 5 Platform Engine, TestNG & cucumber-js)',
      subtitle: 'Cutting suite time 4x cleanly once DI state and test data are isolated',
      chapterId: 'ch-bdd-cicd',
      level: 'Master',
      estimatedMinutes: 13,
      summary:
        'Once scenarios have **zero static globals** and **unique API-seeded data**, flip on parallel execution: **JUnit 5** (`cucumber.execution.parallel.enabled=true`), **TestNG** (`@DataProvider(parallel = true)`), or **`cucumber-js --parallel 4`**.',
      realWorldScenarioTitle: 'Shrinking a 24-Minute Nightly Suite to 5 Minutes',
      realWorldScenarioDescription:
        'Enabling 4 parallel workers in `cucumber-js` after migrating to `PlaywrightWorld` + unique API seeding cut feedback loops from 24 minutes to just over 5.',
      mentalModelAnalogy:
        'Four checkout lanes open at once instead of one long queue — only works when each cashier has their own register (`World`/DI)!',
      underTheHoodNotes: [
        'JUnit 5 can execute scenarios concurrently across threads inside `src/test/resources/junit-platform.properties`.',
        'Use `cucumber-js --parallel <N>` to spawn isolated child worker processes cleanly.',
        'Right-size worker counts to runner CPU/RAM (avoid 12 browsers on a 2-vCPU CI box).'
      ],
      keyTakeaways: [
        'Verify DI state isolation and unique test data *before* enabling parallelism.',
        'Match worker count to CI hardware limits (typically 2–6 browsers per runner).',
        'Use separate CI shards when scaling beyond one machine.'
      ],
      codeSample: {
        title: 'Enabling Parallel Execution in JUnit 5 & cucumber-js',
        description: 'Run independent scenarios concurrently with zero code changes.',
        language: 'properties',
        code: `# src/test/resources/junit-platform.properties
cucumber.execution.parallel.enabled=true
cucumber.execution.parallel.config.strategy=fixed
cucumber.execution.parallel.config.fixed.parallelism=4

# Cucumber.js equivalent:
# npx cucumber-js --parallel 4 --tags "@smoke and not @wip"`
      },
      quiz: [
        {
          id: 'q-bdd-5-1',
          question: 'Which prerequisite MUST be true before enabling `--parallel 4` in Cucumber?',
          options: [
            'All scenarios must share one static `orderId`',
            'Each scenario must have isolated DI state (`World`/PicoContainer) and non-colliding test data',
            'Delete all `@After` hooks',
            'Convert features to Excel'
          ],
          correctIndex: 1,
          explanation: 'Parallel runs fail unpredictably if scenarios share mutable globals or hardcoded staging records.'
        },
        {
          id: 'q-bdd-5-2',
          question: 'How does `cucumber-js --parallel 4` isolate execution?',
          options: [
            'By deleting cookies only',
            'By running scenarios across 4 separate worker processes',
            'By skipping `Background:`',
            'By running serially'
          ],
          correctIndex: 1,
          explanation: 'Separate worker processes prevent in-memory cross-scenario interference.'
        }
      ],
      badgeReward: 'Parallel Runner',
      playgroundType: 'parallel'
    },
    {
      id: 'rerun-plugin-flake-quarantine',
      title: 'Rerunning Failed Scenarios (rerun Plugin) & Flake Quarantine Strategies',
      subtitle: 'Fast surgical reruns for failed scenarios without re-executing 200 passing tests',
      chapterId: 'ch-bdd-cicd',
      level: 'Master',
      estimatedMinutes: 12,
      summary:
        'When 2 out of 150 scenarios fail in CI, re-running the entire suite wastes 20 minutes. Cucumber’s built-in **`rerun` formatter** writes the exact failed file+line references to `@target/rerun.txt` so you can re-execute *only* those failures cleanly.',
      realWorldScenarioTitle: 'Surgical 30-Second Triage Instead of 25-Minute Full Reruns',
      realWorldScenarioDescription:
        'Teams stopped hitting "Re-run all jobs" blindly once CI automatically emitted `target/rerun.txt` and tracked repeated failures inside a `@quarantine` lane.',
      mentalModelAnalogy:
        'Like a mechanic re-testing only the single repaired brake caliper instead of rebuilding the entire engine.',
      underTheHoodNotes: [
        'Run failures via `cucumber-js @target/rerun.txt` (or JUnit `RerunFailedScenarios` runner in Java).',
        'Distinguish **real regressions** from **flakes** by labeling retried-and-passed scenarios explicitly.',
        'Quarantine chronic flakes with `@quarantine` + ticket owner + expiry SLA.'
      ],
      keyTakeaways: [
        'Always emit `rerun:@target/rerun.txt` during full CI suite runs.',
        'Log flaky retries visibly — never silently paint unstable tests green.',
        'Keep `@quarantine` small, owned, and reviewed every sprint.'
      ],
      codeSample: {
        title: 'Using the Built-In rerun Formatter',
        description: 'Capture exact failing scenario lines and re-run only those.',
        language: 'bash',
        code: `# 1. Full run writes failed scenario coordinates to target/rerun.txt
npx cucumber-js --parallel 4 --format rerun:@target/rerun.txt || true

# 2. Re-execute ONLY failed scenarios (if file non-empty)
if [ -s target/rerun.txt ]; then
  npx cucumber-js @target/rerun.txt --retry 0
fi`
      },
      quiz: [
        {
          id: 'q-bdd-5-3',
          question: 'What does Cucumber’s `rerun` formatter write to `target/rerun.txt`?',
          options: [
            'All passing scenarios',
            'Exact feature file paths and line numbers of failed scenarios for targeted re-execution',
            'Full browser videos',
            'Environment passwords'
          ],
          correctIndex: 1,
          explanation: 'Passing `@target/rerun.txt` back to Cucumber runs only the failed scenarios.'
        },
        {
          id: 'q-bdd-5-4',
          question: 'Why should quarantined `@quarantine` scenarios always have an owner and expiry SLA?',
          options: [
            'To bypass code reviews',
            'So broken tests get fixed or deleted instead of quietly rotting forever',
            'To disable Docker',
            'To shrink JSON files'
          ],
          correctIndex: 1,
          explanation: 'Untracked quarantine buckets quickly become permanent dead-test graveyards.'
        }
      ],
      badgeReward: 'Triage Lead',
      playgroundType: 'parallel'
    },
    {
      id: 'rich-reporting-html-allure-json',
      title: 'Rich Reporting: Cucumber HTML Reports, Allure & JSON Formatter Pipelines',
      subtitle: 'Turning raw execution logs into browsable living reports with inline screenshots',
      chapterId: 'ch-bdd-cicd',
      level: 'Master',
      estimatedMinutes: 12,
      summary:
        'Cucumber outputs structured **`json`**, **`junit`**, and standalone **`html`** reports natively — plus integrates seamlessly with **Allure** for trend charts, historical flake analytics, step timings, and inline `scenario.attach()` screenshots.',
      realWorldScenarioTitle: 'Zero Guesswork Debugging Directly Inside One HTML Report',
      realWorldScenarioDescription:
        'Publishing a single Cucumber HTML + Allure artifact per CI run let Product verify business rules visually and let devs inspect failing PNGs without cloning the repo.',
      mentalModelAnalogy:
        'Raw stdout logs are crumpled receipts; **Allure & Cucumber HTML** are a clean interactive executive dashboard.',
      underTheHoodNotes: [
        'Use `--format json:reports/cucumber.json --format html:reports/cucumber.html` simultaneously in one run.',
        'Allure adds historical duration trends, retry badges, and flaky-test categorization.',
        'Keep artifacts retained for 14–30 days in CI to avoid runaway storage costs.'
      ],
      keyTakeaways: [
        'Combine machine-readable JSON/JUnit (for CI dashboards) with visual HTML/Allure (for humans).',
        'Embed failure screenshots & API snippets cleanly using `scenario.attach()`.',
        'Set sensible artifact retention windows (e.g. 14 days).'
      ],
      codeSample: {
        title: 'Multi-Formatter Output in One Cucumber Run',
        description: 'Emit progress, JSON, HTML, and rerun artifacts together.',
        language: 'bash',
        code: `npx cucumber-js \\
  --format progress-bar \\
  --format html:reports/cucumber.html \\
  --format json:reports/cucumber.json \\
  --format rerun:@reports/rerun.txt`
      },
      quiz: [
        {
          id: 'q-bdd-5-5',
          question: 'Why emit BOTH `json` and `html` formatters in CI?',
          options: [
            'HTML cannot display text',
            'HTML gives humans browsable living specs, while JSON feeds Allure, Slack bots, and trend analytics',
            'JSON speeds up Chrome',
            'It removes hooks'
          ],
          correctIndex: 1,
          explanation: 'Dual output serves both human review and downstream CI automation tools.'
        },
        {
          id: 'q-bdd-5-6',
          question: 'What extra insight does Allure add on top of a single static Cucumber HTML file?',
          options: [
            'Automatic code fixes',
            'Historical trend charts, duration tracking, retry history, and flaky-test classification across builds',
            'Free cloud servers',
            'Faster DNS'
          ],
          correctIndex: 1,
          explanation: 'Allure shines at multi-build observability and failure triage.'
        }
      ],
      badgeReward: 'Report Craftsman',
      playgroundType: 'parallel'
    },
    {
      id: 'cicd-living-docs-slack-summaries',
      title: 'CI/CD Integration (GitHub Actions), Living Documentation & Slack/PR Summaries',
      subtitle: 'Automated PR gates, always-on artifact uploads & instant team visibility',
      chapterId: 'ch-bdd-cicd',
      level: 'Master',
      estimatedMinutes: 13,
      summary:
        'Close the BDD loop in **GitHub Actions**: run `@smoke and not @wip` on every PR, upload living docs/Allure **with `if: always()`**, and post concise pass/fail summaries directly to the Pull Request or Slack channel.',
      realWorldScenarioTitle: 'Product & QA Reading Live Behavior Straight From the PR',
      realWorldScenarioDescription:
        'Publishing Cucumber HTML living docs as a GitHub Pages/artifact link on every PR turned Cucumber specs into the team’s single source of truth.',
      mentalModelAnalogy:
        'Living documentation is a textbook that **automatically re-verifies every sentence against live code** on every single Pull Request.',
      underTheHoodNotes: [
        'Use `if: always()` on report upload and Slack summary steps so failures always surface.',
        'Cache `node_modules` / Maven + Playwright browsers for fast sub-minute CI startup.',
        'Keep Slack alerts crisp: total passed/failed, link to report, and failing scenario titles only.'
      ],
      keyTakeaways: [
        'Gate PRs on fast `@smoke and not @wip`; run full `@regression` nightly.',
        'Always upload living doc artifacts with `if: always()`.',
        'Link living docs directly inside PR comments or Slack failure alerts.'
      ],
      codeSample: {
        title: 'GitHub Actions Workflow for Cucumber BDD + Living Docs',
        description: 'Fast parallel PR gate with guaranteed report upload.',
        language: 'yaml',
        code: `name: Cucumber BDD
on: [pull_request]
jobs:
  bdd-smoke:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with: { node-version: 22, cache: npm }
      - run: npm ci && npx playwright install --with-deps chromium
      - run: npx cucumber-js --parallel 4 --tags "@smoke and not @wip" \\
             --format html:reports/cucumber.html --format json:reports/cucumber.json
      - name: Upload Living Docs & Screenshots
        if: always()
        uses: actions/upload-artifact@v4
        with:
          name: cucumber-living-docs
          path: reports/
          retention-days: 14`
      },
      quiz: [
        {
          id: 'q-bdd-5-7',
          question: 'Why are automated Cucumber reports called "Living Documentation"?',
          options: [
            'They run on WebSockets',
            'Because the human-readable `.feature` specs are executed on every CI build, guaranteeing they never go stale silently',
            'They contain animated GIFs',
            'They auto-translate into 40 languages'
          ],
          correctIndex: 1,
          explanation: 'Unlike static wikis, executable specs stay continuously verified against real software behavior.'
        },
        {
          id: 'q-bdd-5-8',
          question: 'Which GitHub Actions condition ensures living docs and failure screenshots upload even when tests fail?',
          options: ['`if: success()`', '`if: always()`', '`if: never()`', '`if: cancelled()`'],
          correctIndex: 1,
          explanation: '`if: always()` ensures debugging artifacts are preserved on failed CI runs.'
        }
      ],
      badgeReward: 'BDD Master',
      playgroundType: 'parallel'
    }
  ]
};
