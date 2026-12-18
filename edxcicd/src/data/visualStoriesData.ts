import { VisualStory } from '../types';

export const visualStories: Record<string, VisualStory> = {
  // ==================== CHAPTER 1: GITHUB ACTIONS BASICS ====================
  'events-triggers-paths': {
    title: 'The README Edit That Triggered a 40-Minute Build 🦥',
    emoji: '🦥',
    tagline: 'How `on: push`, `paths-ignore`, and `pull_request` stop CI from burning $500 because you fixed a typo.',
    storyScenario: 'A developer fixes a comma in `README.md` and pushes to `main`. Because the workflow had `on: [push]` with zero path filters, GitHub Actions spins up 12 runners, compiles Rust, runs 900 Playwright tests, and deploys to staging — all for a comma!',
    theProblemWithoutIt: {
      codeSnippet: `# ❌ RUNS EVERYTHING ON EVERY SINGLE PUSH:
on: [push]
# Even a typo fix in docs/ triggers a 30-min full test & deploy!`,
      description: 'Without event/path filters, documentation commits waste runner minutes and block real PRs in the queue.'
    },
    theSolution: {
      codeSnippet: `# ✅ SMART TRIGGERS & PATH FILTERS:
on:
  push:
    branches: [main]
    paths-ignore: ['**.md', 'docs/**']
  pull_request:
    branches: [main]`,
      description: 'Filter by branch, PR target, and changed file paths so CI only runs when actual code or infra changes.'
    },
    visualSteps: [
      { label: 'Event Webhook', sublabel: 'push / pull_request / workflow_dispatch', accent: 'cyan' },
      { label: 'Branch & Path Filter', sublabel: 'Skip docs-only commits cleanly', accent: 'amber' },
      { label: 'Merge Queue Ready', sublabel: 'PR checks run on merge commit', accent: 'emerald' }
    ],
    realLifeExamples: [
      { icon: '📝', title: 'Docs-Only PRs', desc: '`paths-ignore: ["**.md"]` saves 30%+ CI minutes in active monorepos.' },
      { icon: '⏰', title: 'Nightly Security', desc: '`schedule: cron` runs Trivy/CodeQL deep scans at 2 AM.' },
      { icon: '🎛️', title: 'Manual Hotfix', desc: '`workflow_dispatch` lets on-call engineers trigger deploys with inputs.' }
    ],
    teachingTakeaway: 'Never trigger expensive builds blindly; scope `on:` with `branches`, `paths`, and `workflow_dispatch`.'
  },
  'runners-jobs-needs-steps': {
    title: 'The Stateless Amnesia Runner 🧠',
    emoji: '🧠',
    tagline: 'Why Job 2 cannot see files created in Job 1 unless you pass artifacts or use `needs:`.',
    storyScenario: 'A dev builds `dist/` in `job-build` and tries to upload `dist/` in `job-deploy`. `job-deploy` fails with `dist/: No such file or directory`. Why? Because every `job:` runs on a brand-new, wiped VM!',
    theProblemWithoutIt: {
      codeSnippet: `jobs:
  build:
    runs-on: ubuntu-latest
    steps: [{ run: npm run build }]
  deploy:
    runs-on: ubuntu-latest # ❌ Brand new VM! Zero dist/!
    steps: [{ run: aws s3 sync dist/ s3://prod }]`,
      description: 'Jobs run in parallel on separate ephemeral VMs by default — `deploy` runs simultaneously with `build` and sees an empty workspace.'
    },
    theSolution: {
      codeSnippet: `jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - run: npm run build
      - uses: actions/upload-artifact@v4
        with: { name: dist, path: dist/ }
  deploy:
    needs: build # ✅ Wait for build!
    runs-on: ubuntu-latest
    steps:
      - uses: actions/download-artifact@v4
        with: { name: dist, path: dist/ }`,
      description: 'Use `needs:` to enforce DAG ordering, and `upload-artifact` / `download-artifact` (or job `outputs`) to share data across VMs.'
    },
    visualSteps: [
      { label: 'Job 1: Fresh VM', sublabel: 'Checkout, build, upload artifact', accent: 'cyan' },
      { label: 'needs: [build]', sublabel: 'DAG waits for green exit code 0', accent: 'purple' },
      { label: 'Job 2: Fresh VM', sublabel: 'Download artifact & deploy', accent: 'emerald' }
    ],
    realLifeExamples: [
      { icon: '🏗️', title: 'Fan-Out DAG', desc: 'Lint, Unit Test, and Typecheck run in parallel; Deploy waits with `needs: [lint, test, tsc]`.' },
      { icon: '🖥️', title: 'Ephemeral VMs', desc: 'GitHub-hosted runners wipe `/home/runner` after every job.' }
    ],
    teachingTakeaway: 'Steps share one VM filesystem; Jobs run on separate VMs in parallel unless linked with `needs:`.'
  },
  'matrix-builds-concurrency': {
    title: 'The Zombie Stampede of 14 Outdated PR Commits 🐂',
    emoji: '🐂',
    tagline: 'How `concurrency: cancel-in-progress: true` stops 14 old commits from fighting over staging.',
    storyScenario: 'An engineer pushes 6 quick fixups to a PR in 2 minutes. Without `concurrency:`, all 6 workflow runs execute simultaneously, clogging runners and racing to deploy commit #1 AFTER commit #6 finished!',
    theProblemWithoutIt: {
      codeSnippet: `# ❌ NO CONCURRENCY GROUP:
# Commit A (slow) finishes AFTER Commit B (fast)
# and overwrites staging with old buggy code!`,
      description: 'Out-of-order CI completions cause race conditions and waste huge runner capacity on superseded commits.'
    },
    theSolution: {
      codeSnippet: `concurrency:
  group: \${{ github.workflow }}-\${{ github.ref }}
  cancel-in-progress: true # ✅ Cancel old PR runs, NEVER prod!

strategy:
  fail-fast: false
  matrix:
    node: [20, 22]`,
      description: '`cancel-in-progress: true` kills stale PR runs immediately (keep it `false` on `main` production deploys so you never interrupt a live migration!).'
    },
    visualSteps: [
      { label: 'Commit #1 Push', sublabel: 'Starts CI run in group pr-42', accent: 'amber' },
      { label: 'Commit #2 Push', sublabel: 'Cancels run #1 immediately', accent: 'rose' },
      { label: 'Matrix Fan-Out', sublabel: 'Tests Node 20 & 22 in parallel', accent: 'emerald' }
    ],
    realLifeExamples: [
      { icon: '🛑', title: 'PR Auto-Cancel', desc: 'Saves 50%+ CI minutes on active feature branches.' },
      { icon: '🔒', title: 'Prod Deploy Lock', desc: '`cancel-in-progress: false` queues prod deploys one-at-a-time safely.' }
    ],
    teachingTakeaway: 'Always use `concurrency` with `cancel-in-progress: true` on PRs, and `false` on production deploy queues.'
  },
  'artifacts-logs-pr-gates': {
    title: 'The "It Passed Locally" Crime Scene 📸',
    emoji: '📸',
    tagline: 'Uploading Playwright traces, JUnit reports, and retaining failure evidence when `if: failure()` runs.',
    storyScenario: 'An E2E test fails flakily in CI at 3 AM. The logs only say `TimeoutError`. Without `if: always()` / `if: failure()` artifact uploads, the Playwright trace and screenshots vanish forever when the runner shuts down.',
    theProblemWithoutIt: {
      codeSnippet: `- run: npx playwright test
- uses: actions/upload-artifact@v4 # ❌ SKIPPED when test fails!
  with: { name: report, path: playwright-report/ }`,
      description: 'By default, GitHub Actions skips all remaining steps after a non-zero exit code!'
    },
    theSolution: {
      codeSnippet: `- run: npx playwright test
- uses: actions/upload-artifact@v4
  if: failure() # ✅ Runs specifically when tests fail!
  with:
    name: playwright-trace
    path: playwright-report/
    retention-days: 7`,
      description: '`if: failure()` or `if: always()` guarantees crash artifacts and `$GITHUB_STEP_SUMMARY` reports are saved.'
    },
    visualSteps: [
      { label: 'Test Fails (Exit 1)', sublabel: 'Default steps after this are skipped', accent: 'rose' },
      { label: 'if: failure()', sublabel: 'Uploads trace & screenshots anyway', accent: 'amber' },
      { label: 'Branch Protection', sublabel: 'Blocks merge until required checks pass', accent: 'emerald' }
    ],
    realLifeExamples: [
      { icon: '📊', title: 'Step Summaries', desc: 'Write Markdown tables to `$GITHUB_STEP_SUMMARY` right on the PR check page.' },
      { icon: '🛡️', title: 'Required Checks', desc: 'Lock `main` so zero PRs merge with red tests.' }
    ],
    teachingTakeaway: 'Attach `if: failure()` to diagnostic artifact uploads and publish readable reports to `$GITHUB_STEP_SUMMARY`.'
  },

  // ==================== CHAPTER 2: REUSABLE PIPELINES ====================
  'composite-actions-inputs': {
    title: 'Copy-Pasting the Same 40 Lines Across 18 Repos 📋',
    emoji: '📋',
    tagline: 'DRYing up repeated setup steps into a single versioned Composite Action (`action.yml`).',
    storyScenario: 'Your org upgrades Node from 20 to 22 and pnpm from 8 to 9. Now someone has to open 18 identical PRs across 18 microservices because every repo copy-pasted the same setup block.',
    theProblemWithoutIt: {
      codeSnippet: `# ❌ Repeated in 18 repositories:
- uses: actions/setup-node@v4
- run: corepack enable && pnpm install --frozen-lockfile`,
      description: 'Duplicated YAML across repos drifts out of sync and makes org-wide upgrades painful.'
    },
    theSolution: {
      codeSnippet: `# ✅ .github/actions/setup-app/action.yml
runs:
  using: "composite"
  steps:
    - uses: actions/setup-node@v4
      with: { node-version: \${{ inputs.node }}, cache: pnpm }
    - shell: bash
      run: pnpm install --frozen-lockfile`,
      description: 'Composite actions bundle multi-step recipes into one reusable `uses:` call (always specify `shell: bash` on `run:` steps!).'
    },
    visualSteps: [
      { label: 'inputs & outputs', sublabel: 'Typed parameters for the action', accent: 'cyan' },
      { label: 'using: composite', sublabel: 'Runs inline on the caller’s VM', accent: 'purple' },
      { label: 'Tag @v1', sublabel: 'Callers pin stable versions', accent: 'emerald' }
    ],
    realLifeExamples: [
      { icon: '⚡', title: 'Monorepo Setup', desc: 'One `setup-workspace` composite action used by 12 workflows.' },
      { icon: '🐚', title: 'Gotcha Fix', desc: 'Composite `run:` steps MUST declare `shell: bash` or YAML validation fails.' }
    ],
    teachingTakeaway: 'Use Composite Actions for reusable step sequences inside a single job; remember `shell: bash` on every `run:`.'
  },
  'reusable-workflows-call': {
    title: 'The Golden Path Pipeline (`workflow_call`) 🏛️',
    emoji: '🏛️',
    tagline: 'Sharing entire multi-job CI/CD pipelines across your whole organization with `workflow_call`.',
    storyScenario: 'Every team writes their own deploy workflow: Team A forgets Trivy scans, Team B uses `:latest`, Team C skips staging. A platform `workflow_call` template enforces security + deploy gates in one place.',
    theProblemWithoutIt: {
      codeSnippet: `# ❌ Every microservice invents its own insecure deploy YAML:
# No SBOM, no staging gate, inconsistent secret names.`,
      description: 'Without reusable workflows, platform standards are impossible to audit or enforce.'
    },
    theSolution: {
      codeSnippet: `# ✅ Caller workflow (.github/workflows/ci.yml):
jobs:
  deploy:
    uses: org/platform-ci/.github/workflows/docker-deploy.yml@v2
    with: { service: orders-api }
    secrets: inherit`,
      description: '`on: workflow_call` lets one central workflow define entire jobs, environments, and security gates.'
    },
    visualSteps: [
      { label: 'on: workflow_call', sublabel: 'Central platform YAML defines jobs', accent: 'purple' },
      { label: 'secrets: inherit', sublabel: 'Passes org/repo secrets cleanly', accent: 'amber' },
      { label: 'Uniform Compliance', sublabel: 'Every repo gets Trivy + OIDC free', accent: 'emerald' }
    ],
    realLifeExamples: [
      { icon: '🏢', title: 'Platform Engineering', desc: '50 microservices call 1 audited `k8s-deploy.yml@v3`.' },
      { icon: '🧩', title: 'Composite vs Call', desc: 'Composite = steps inside 1 job; `workflow_call` = entire multi-job graph.' }
    ],
    teachingTakeaway: 'Use Composite Actions for shared steps, and `workflow_call` for shared multi-job pipelines with secrets and environments.'
  },
  'dependency-caching-turbo': {
    title: 'Downloading 1.4GB of `node_modules` 600 Times a Day 📦',
    emoji: '📦',
    tagline: 'Mastering `actions/cache`, lockfile hashes, and Docker BuildKit GHA caching.',
    storyScenario: 'Every single PR run spends 4 minutes downloading npm/pip/Cargo packages from the internet, then 6 minutes rebuilding unchanged Docker layers.',
    theProblemWithoutIt: {
      codeSnippet: `- run: npm install # ❌ Downloads 1.2GB fresh on every PR!
- run: docker build . # ❌ Zero layer cache between ephemeral VMs!`,
      description: 'Fresh ephemeral runners start with zero package cache and zero Docker layer cache unless explicitly restored.'
    },
    theSolution: {
      codeSnippet: `- uses: actions/setup-node@v4
  with: { node-version: 22, cache: 'npm' }
- uses: docker/build-push-action@v6
  with:
    cache-from: type=gha
    cache-to: type=gha,mode=max`,
      description: 'Key caches on `hashFiles("**/package-lock.json")` and use `type=gha` for Docker BuildKit layer caching.'
    },
    visualSteps: [
      { label: 'Cache Key Hash', sublabel: 'hashFiles("**/pnpm-lock.yaml")', accent: 'cyan' },
      { label: 'restore-keys', sublabel: 'Fallback to partial prefix on lock bump', accent: 'amber' },
      { label: 'BuildKit type=gha', sublabel: '4-min builds drop to 28 seconds', accent: 'emerald' }
    ],
    realLifeExamples: [
      { icon: '🦀', title: 'Rust / Go Builds', desc: 'Caching `~/.cargo` or `~/go/pkg/mod` cuts CI time by 70%.' },
      { icon: '⚠️', title: 'PR Cache Isolation', desc: 'PR branches can read `main` caches, but cannot poison `main` caches.' }
    ],
    teachingTakeaway: 'Always key caches on lockfile hashes and pair `setup-*` built-in caching with `type=gha` for Docker.'
  },
  'gitlab-ci-dags-comparison': {
    title: 'Speaking Both Dialects: GitHub Actions vs GitLab CI 🗣️',
    emoji: '🗣️',
    tagline: 'Translating stages, `needs:` DAGs, `rules:`, and runners between GitHub and GitLab.',
    storyScenario: 'You join a company running GitLab CI (`.gitlab-ci.yml`), where everything is organized by `stages:` unless you add `needs:` to break out of stage barriers.',
    theProblemWithoutIt: {
      codeSnippet: `# ❌ Slow stage barrier in .gitlab-ci.yml:
# deploy-docs waits for slow integration-tests just because
# they are in different stages!`,
      description: 'Strict stage ordering forces unrelated jobs to wait for the slowest job in the previous stage.'
    },
    theSolution: {
      codeSnippet: `# ✅ GitLab DAG with needs: & rules:
deploy_docs:
  stage: deploy
  needs: [build_docs]
  rules:
    - if: '$CI_COMMIT_BRANCH == "main"'`,
      description: 'Both GitHub Actions and GitLab CI support DAGs via `needs:`, conditional execution (`if:` / `rules:`), and caching.'
    },
    visualSteps: [
      { label: 'GitHub Actions', sublabel: 'Jobs parallel by default; needs: orders', accent: 'purple' },
      { label: 'GitLab CI', sublabel: 'Stages sequential by default; needs: frees DAG', accent: 'amber' },
      { label: 'Unified Mental Model', sublabel: 'Triggers -> DAG -> Cache -> Artifacts', accent: 'emerald' }
    ],
    realLifeExamples: [
      { icon: '🦊', title: 'GitLab Rules', desc: 'Prefer `rules:` over legacy `only:/except:` for clean branch/MR logic.' },
      { icon: '🔄', title: 'Portable Scripts', desc: 'Keep build logic in `Makefile` or scripts so CI YAML stays thin.' }
    ],
    teachingTakeaway: 'Keep heavy build logic in repo scripts/Makefiles so switching between GitHub Actions and GitLab CI takes minutes.'
  },

  // ==================== CHAPTER 3: OIDC & ZERO-SECRET SECURITY ====================
  'secrets-environments-approvals': {
    title: 'The Intern Who `echo`ed `PROD_DB_URL` to Public Logs 😱',
    emoji: '😱',
    tagline: 'Environment protection rules, required reviewers, and why CI masks secrets (mostly).',
    storyScenario: 'A debug step base64-encodes an environment variable to check formatting. GitHub’s log masker only catches the raw secret string — NOT the base64 output — printing the production DB password in public logs!',
    theProblemWithoutIt: {
      codeSnippet: `# ❌ Any PR or unapproved workflow can access prod secrets
# if they are stored at repo level without Environments!`,
      description: 'Repo-level secrets are exposed to every workflow on `main` without human approval or branch limits.'
    },
    theSolution: {
      codeSnippet: `deploy_prod:
  environment: production # ✅ Requires reviewer approval + main branch only!
  runs-on: ubuntu-latest`,
      description: 'Scope sensitive secrets to **GitHub Environments** (`production`) with Required Reviewers and Deployment Branch Policies.'
    },
    visualSteps: [
      { label: 'Environment Gate', sublabel: 'Pauses job until SRE clicks Approve', accent: 'amber' },
      { label: 'Branch Policy', sublabel: 'Only `main` or `v*` tags can unlock', accent: 'purple' },
      { label: 'Masking Rule', sublabel: 'Never base64/hex-print secrets in logs', accent: 'emerald' }
    ],
    realLifeExamples: [
      { icon: '🚦', title: 'Two-Person Rule', desc: 'Staging auto-deploys; Production waits for manual approval.' },
      { icon: '🕵️', title: 'Secret Scanning', desc: 'Enable GitHub Push Protection so keys never hit Git history.' }
    ],
    teachingTakeaway: 'Never put production credentials in repo-level secrets; lock them behind Protected Environments with branch policies.'
  },
  'oidc-federation-jwt-sts': {
    title: 'Throwing Away Static `AWS_ACCESS_KEY_ID` Forever 🪪',
    emoji: '🪪',
    tagline: 'How OpenID Connect (OIDC) swaps a 5-minute signed JWT for short-lived cloud credentials.',
    storyScenario: 'A 2-year-old `AWS_SECRET_ACCESS_KEY` stored in GitHub Secrets leaks during a third-party vendor breach. With OIDC, there is NO static secret stored in GitHub at all!',
    theProblemWithoutIt: {
      codeSnippet: `# ❌ LONG-LIVED STATIC KEYS IN GITHUB SECRETS:
env:
  AWS_ACCESS_KEY_ID: \${{ secrets.AWS_ACCESS_KEY_ID }}
  AWS_SECRET_ACCESS_KEY: \${{ secrets.AWS_SECRET_ACCESS_KEY }}`,
      description: 'Static IAM keys never expire on their own, require manual rotation, and give attackers permanent access if leaked.'
    },
    theSolution: {
      codeSnippet: `# ✅ ZERO-SECRET OIDC FEDERATION:
permissions:
  id-token: write # Request short-lived JWT from GitHub OIDC
  contents: read
steps:
  - uses: aws-actions/configure-aws-credentials@v4
    with:
      role-to-assume: arn:aws:iam::123456789012:role/gha-deploy`,
      description: 'GitHub signs a cryptographic JWT proving `repo:org/app:ref:refs/heads/main`, and AWS STS/Azure/GCP issues a 15-minute token.'
    },
    visualSteps: [
      { label: 'id-token: write', sublabel: 'GitHub mints signed OIDC JWT', accent: 'cyan' },
      { label: 'Trust Policy Check', sublabel: 'Cloud verifies sub == repo:org/app:main', accent: 'purple' },
      { label: '15-Min STS Token', sublabel: 'Zero long-lived keys stored anywhere', accent: 'emerald' }
    ],
    realLifeExamples: [
      { icon: '☁️', title: 'AWS / Azure / GCP', desc: 'All three major clouds natively trust `token.actions.githubusercontent.com`.' },
      { icon: '🔒', title: 'Subject Claim Lock', desc: 'Lock `sub` to `environment:production` so forks/branches cannot assume the prod role!' }
    ],
    teachingTakeaway: 'Replace static cloud keys with OIDC (`id-token: write`) and strictly constrain the `sub` claim in your cloud trust policy.'
  },
  'oidc-aws-azure-gcp-deploy': {
    title: 'Trust Policies That Actually Lock Down Prod 🔐',
    emoji: '🔐',
    tagline: 'The `sub` wildcard mistake that lets *any* GitHub repo assume your AWS/Azure role.',
    storyScenario: 'An engineer configures AWS IAM OIDC trust with `repo:my-org/*` or worse `*`. Any fork or test repo in the org can now assume the production admin role!',
    theProblemWithoutIt: {
      codeSnippet: `// ❌ DANGEROUS WILDCARD IN IAM TRUST POLICY:
"StringLike": {
  "token.actions.githubusercontent.com:sub": "repo:my-org/*"
}`,
      description: 'Allowing `*` across an org lets every experimental repo and branch assume production IAM permissions.'
    },
    theSolution: {
      codeSnippet: `// ✅ STRICT EXACT-MATCH TRUST CONDITION:
"StringEquals": {
  "token.actions.githubusercontent.com:aud": "sts.amazonaws.com",
  "token.actions.githubusercontent.com:sub": "repo:my-org/prod-api:environment:production"
}`,
      description: 'Bind `aud` and `sub` to the exact repository AND protected environment (or `ref:refs/heads/main`).'
    },
    visualSteps: [
      { label: 'aud Claim', sublabel: 'Must match sts.amazonaws.com / api://AzureADTokenExchange', accent: 'cyan' },
      { label: 'sub Claim', sublabel: 'Exact repo + environment:production', accent: 'amber' },
      { label: 'Least Privilege IAM', sublabel: 'Role can only push ECR + update ECS', accent: 'emerald' }
    ],
    realLifeExamples: [
      { icon: '🔷', title: 'Azure Workload ID', desc: 'Federated Credential on Managed Identity matches `repo:org/app:environment:prod`.' },
      { icon: '🟡', title: 'GCP WIF', desc: 'Workload Identity Federation maps `attribute.repository` directly.' }
    ],
    teachingTakeaway: 'Always enforce exact `sub` + `aud` conditions in OIDC trust policies — never leave wildcards on production roles.'
  },
  'pinning-sha-supply-chain': {
    title: 'The Compromised `@v4` Tag Supply Chain Attack 🕵️',
    emoji: '🕵️',
    tagline: 'Why `uses: vendor/action@v4` is mutable, and how full-SHA pinning + `permissions:` stops token theft.',
    storyScenario: 'A popular third-party GitHub Action gets hijacked. The attacker force-pushes a malicious commit to the `v4` tag. Every repo using `@v4` automatically executes the backdoor on its next CI run!',
    theProblemWithoutIt: {
      codeSnippet: `# ❌ MUTABLE TAG + DEFAULT WRITE-ALL GITHUB_TOKEN:
- uses: some-vendor/cool-action@v2`,
      description: 'Git tags like `@v2` can be moved at any moment, and default `GITHUB_TOKEN` permissions may allow pushing code or releases.'
    },
    theSolution: {
      codeSnippet: `# ✅ LEAST-PRIVILEGE TOKEN + IMMUTABLE COMMIT SHA:
permissions:
  contents: read # Explicit minimal permissions!
steps:
  - uses: actions/checkout@11bd71901bbe5b1630ceea73d27597364c9af683 # v4.2.2`,
      description: 'Pin third-party actions to their 40-char commit SHA (Dependabot updates them automatically) and set `permissions: contents: read`.'
    },
    visualSteps: [
      { label: 'permissions: read', sublabel: 'Drop default write-all GITHUB_TOKEN', accent: 'amber' },
      { label: '40-Char Commit SHA', sublabel: 'Immutable even if upstream tag moves', accent: 'purple' },
      { label: 'Dependabot PRs', sublabel: 'Auto-bumps pinned SHAs weekly', accent: 'emerald' }
    ],
    realLifeExamples: [
      { icon: '🔗', title: 'tj-actions Incident', desc: 'Real-world 2025 supply chain compromise proved why SHA pinning matters.' },
      { icon: '🤖', title: 'Dependabot', desc: '`package-ecosystem: github-actions` keeps SHA-pinned actions fresh.' }
    ],
    teachingTakeaway: 'Declare minimal `permissions:` at workflow top and pin third-party actions to full 40-character commit SHAs.'
  },
  'pull-request-target-trap': {
    title: 'The `pull_request_target` RCE Exploit 💣',
    emoji: '💣',
    tagline: 'How checking out untrusted fork code inside `pull_request_target` hands attackers your secrets.',
    storyScenario: 'A maintainer wants a PR labeler to work on forks, so they switch `pull_request` to `pull_request_target` AND keep `actions/checkout` checking out `github.event.pull_request.head.sha`. An attacker opens a fork PR modifying `package.json` `postinstall` and exfiltrates all repo secrets!',
    theProblemWithoutIt: {
      codeSnippet: `# ❌ CRITICAL VULNERABILITY ("Pwn Request"):
on: pull_request_target
steps:
  - uses: actions/checkout@v4
    with: { ref: \${{ github.event.pull_request.head.sha }} }
  - run: npm test # Runs attacker's code WITH write token & secrets!`,
      description: '`pull_request_target` runs in the base repo context with secrets & write token; checking out fork code executes untrusted code with those privileges.'
    },
    theSolution: {
      codeSnippet: `# ✅ SAFE PATTERN:
# 1. Use normal \`pull_request\` for building/testing fork code (no secrets!)
# 2. If using \`pull_request_target\` to comment/label, NEVER checkout/run fork code!`,
      description: 'Separate untrusted build/test (`pull_request`) from privileged commenting (`workflow_run` / `pull_request_target` without checkout).'
    },
    visualSteps: [
      { label: 'pull_request', sublabel: 'Fork gets read-only token, zero secrets', accent: 'emerald' },
      { label: 'pull_request_target', sublabel: 'Has secrets + write token!', accent: 'rose' },
      { label: 'Golden Rule', sublabel: 'NEVER checkout fork head inside pull_request_target', accent: 'amber' }
    ],
    realLifeExamples: [
      { icon: '🏷️', title: 'PR Labelers', desc: 'Safe under `pull_request_target` ONLY if they call GitHub API without checking out code.' },
      { icon: '🔍', title: 'CodeQL / zizmor', desc: 'Static CI scanners flag `pull_request_target` + checkout immediately.' }
    ],
    teachingTakeaway: 'Never combine `pull_request_target` with checking out `pull_request.head.sha` or executing untrusted fork scripts.'
  },

  // ==================== CHAPTER 4: RELEASES & SEMVER ====================
  'conventional-commits-semver': {
    title: 'What Even Is `v2.4.1-final-FINAL2`? 🏷️',
    emoji: '🏷️',
    tagline: 'Turning `feat:`, `fix:`, and `BREAKING CHANGE:` commits into deterministic SemVer tags.',
    storyScenario: 'Nobody knows whether `v3.1.0` broke the billing API or just fixed a button color, because releases are tagged manually by whoever remembers on Friday afternoon.',
    theProblemWithoutIt: {
      codeSnippet: `git commit -m "updates"
git commit -m "fix stuff"
git tag v1.9.0 # ❌ Guesswork versioning!`,
      description: 'Vague commit messages make automated changelogs and safe dependency upgrades impossible.'
    },
    theSolution: {
      codeSnippet: `fix(auth): handle expired refresh token   # -> PATCH (1.0.1)
feat(api): add cursor pagination          # -> MINOR (1.1.0)
feat(api)!: remove v1 XML endpoint        # -> MAJOR (2.0.0)`,
      description: 'Conventional Commits map 1-to-1 to Semantic Versioning (`MAJOR.MINOR.PATCH`) and can be linted in CI with `commitlint`.'
    },
    visualSteps: [
      { label: 'fix: ...', sublabel: 'Increments PATCH (0.0.x)', accent: 'cyan' },
      { label: 'feat: ...', sublabel: 'Increments MINOR (0.x.0)', accent: 'emerald' },
      { label: 'feat!: / BREAKING', sublabel: 'Increments MAJOR (x.0.0)', accent: 'rose' }
    ],
    realLifeExamples: [
      { icon: '📦', title: 'Downstream Safety', desc: 'Consumers know `^1.2.0` will not break their build.' },
      { icon: '🛡️', title: 'Squash & Merge', desc: 'Lint the PR title in CI so messy WIP commits squash into one clean Conventional Commit.' }
    ],
    teachingTakeaway: 'Enforce Conventional Commits on PR titles so every merge deterministically computes the next SemVer bump.'
  },
  'automated-changelogs-changesets': {
    title: 'Zero-Drama Releases with `release-please` & Changesets 📜',
    emoji: '📜',
    tagline: 'A bot opens the Release PR, bumps versions, writes the changelog, and tags on merge.',
    storyScenario: 'Every release requires a 10-step Notion checklist: bump `package.json`, write release notes, create Git tag, wait for CI, forget to push tag. `release-please` automates the entire ceremony.',
    theProblemWithoutIt: {
      codeSnippet: `# ❌ Manual Friday release ritual:
# Edit 4 files, forget CHANGELOG.md, push tag to wrong commit.`,
      description: 'Manual releases are error-prone, inconsistent, and stall shipping.'
    },
    theSolution: {
      codeSnippet: `# ✅ release-please-action@v4:
# 1. Watches main for feat:/fix: commits
# 2. Opens/updates a "chore(main): release 1.4.0" PR
# 3. Merging that PR creates Git tag + GitHub Release automatically!`,
      description: '`release-please` (or `changesets` for monorepos) batches commits into a reviewable Release PR.'
    },
    visualSteps: [
      { label: 'PRs Merge to main', sublabel: 'release-please updates Release PR', accent: 'cyan' },
      { label: 'Human Merges Release PR', sublabel: 'Reviews generated CHANGELOG.md', accent: 'purple' },
      { label: 'Tag + Publish Triggers', sublabel: 'GitHub Release & packages fire', accent: 'emerald' }
    ],
    realLifeExamples: [
      { icon: '📚', title: 'Monorepo Packages', desc: '`changesets` versions interdependent packages cleanly.' },
      { icon: '🏷️', title: 'Tag-Driven Deploys', desc: 'Publish jobs trigger cleanly `on: push: tags: ["v*"]`.' }
    ],
    teachingTakeaway: 'Let bots maintain Release PRs (`release-please` / `changesets`) so humans only review and click Merge.'
  },
  'npm-pypi-docker-publishing': {
    title: 'Trusted Publishing: Zero-Token npm & PyPI Releases 🚀',
    emoji: '🚀',
    tagline: 'Using OIDC Trusted Publishing and immutable Git-SHA Docker tags instead of `:latest`.',
    storyScenario: 'A maintainer leaves the company and their personal `NPM_TOKEN` is revoked, breaking all releases. Worse, Docker deploys `:latest`, so nobody knows which Git commit is actually running in prod.',
    theProblemWithoutIt: {
      codeSnippet: `# ❌ Personal tokens + mutable :latest Docker tag:
docker push ghcr.io/org/api:latest`,
      description: 'Personal registry tokens break on rotation/offboarding, and `:latest` makes rollbacks impossible.'
    },
    theSolution: {
      codeSnippet: `# ✅ PyPI/npm OIDC Trusted Publishing + Immutable SHA tags:
docker/metadata-action@v5 -> ghcr.io/org/api:sha-9f8a2b1, ghcr.io/org/api:1.4.2`,
      description: 'PyPI & npm support OIDC Trusted Publishing (zero stored tokens!), and Docker images should always carry immutable Git SHA + SemVer tags.'
    },
    visualSteps: [
      { label: 'Tag v1.4.2 Pushed', sublabel: 'Triggers release workflow', accent: 'cyan' },
      { label: 'OIDC / Trusted Publisher', sublabel: 'No NPM_TOKEN or PYPI_API_TOKEN needed', accent: 'purple' },
      { label: 'Immutable Image Tag', sublabel: 'ghcr.io/org/app:1.4.2 + sha-9f8a2b1', accent: 'emerald' }
    ],
    realLifeExamples: [
      { icon: '🐍', title: 'PyPI Trusted Pub', desc: 'Configure repo + workflow filename in PyPI; `pypa/gh-action-pypi-publish` uses OIDC.' },
      { icon: '🐳', title: 'GHCR Packages', desc: 'Push multi-arch images using `GITHUB_TOKEN` with `packages: write`.' }
    ],
    teachingTakeaway: 'Tag containers with immutable Git SHAs and SemVer, and use OIDC Trusted Publishing for npm/PyPI.'
  },
  'sbom-provenance-attestations': {
    title: 'Cryptographic Receipts: SBOMs & SLSA Provenance 🧾',
    emoji: '🧾',
    tagline: 'Proving *exact* source repo + commit built your artifact using `actions/attest-build-provenance`.',
    storyScenario: 'A zero-day CVE hits a transitive Go/npm library. Security asks: "Which of our 40 production containers actually contain it?" Without SBOMs, you have to rebuild or guess.',
    theProblemWithoutIt: {
      codeSnippet: `# ❌ Mystery binary in prod:
# Nobody knows which commit built it or what libraries are inside.`,
      description: 'Unattested artifacts cannot prove origin (SLSA) or answer vulnerability audits quickly.'
    },
    theSolution: {
      codeSnippet: `- uses: actions/attest-build-provenance@v2
  with:
    subject-name: ghcr.io/org/api
    subject-digest: \${{ steps.push.outputs.digest }}`,
      description: 'Attach signed SLSA build provenance and SPDX/CycloneDX SBOMs directly to container digests and verify with `gh attestation verify`.'
    },
    visualSteps: [
      { label: 'Build Artifact', sublabel: 'Produces immutable SHA-256 digest', accent: 'cyan' },
      { label: 'Sign Provenance', sublabel: 'Sigstore / OIDC signs SLSA receipt', accent: 'purple' },
      { label: 'Admission Verify', sublabel: 'Cluster rejects unattested images', accent: 'emerald' }
    ],
    realLifeExamples: [
      { icon: '🔍', title: 'Instant CVE Triage', desc: 'Query stored SBOMs in seconds instead of scanning live nodes.' },
      { icon: '🛡️', title: 'SLSA Level 3', desc: 'Proves the binary came from CI, not someone’s infected laptop.' }
    ],
    teachingTakeaway: 'Generate SBOMs and sign SLSA provenance (`attest-build-provenance`) on every production release.'
  },

  // ==================== CHAPTER 5: GITOPS & ARGOCD ====================
  'gitops-pull-vs-push': {
    title: 'Why Giving CI `cluster-admin` Kubeconfig Is Scary 🔑',
    emoji: '🔑',
    tagline: 'Push-based CI deploys vs Pull-based GitOps (ArgoCD / Flux) where the cluster pulls from Git.',
    storyScenario: 'In push CI, GitHub Actions holds a `cluster-admin` kubeconfig for production Kubernetes. If CI is compromised — or a firewall blocks GitHub runners from reaching your private VPC — deployments break or leak.',
    theProblemWithoutIt: {
      codeSnippet: `# ❌ PUSH-BASED CI:
# GitHub Actions holds root KUBECONFIG to private prod cluster!
- run: kubectl apply -f k8s/ --kubeconfig prod.yaml`,
      description: 'External CI must punch firewall holes into production and hold superuser cluster credentials.'
    },
    theSolution: {
      codeSnippet: `# ✅ PULL-BASED GITOPS (ArgoCD inside cluster):
# CI only pushes image + updates Git tag in infra-repo.
# ArgoCD inside the VPC pulls Git & reconciles cluster state!`,
      description: 'Git is the single source of truth. An in-cluster controller (ArgoCD/Flux) continuously pulls and reconciles state.'
    },
    visualSteps: [
      { label: 'App CI Builds Image', sublabel: 'Updates image tag in GitOps repo', accent: 'cyan' },
      { label: 'Git = Source of Truth', sublabel: 'Declarative YAML reviewed via PR', accent: 'purple' },
      { label: 'ArgoCD Pulls & Syncs', sublabel: 'No inbound K8s API exposure to CI', accent: 'emerald' }
    ],
    realLifeExamples: [
      { icon: '🏰', title: 'Private VPCs', desc: 'Cluster stays 100% private; ArgoCD makes outbound HTTPS pulls to Git.' },
      { icon: '📜', title: 'Instant Audit', desc: '`git log` is your complete deployment & rollback history.' }
    ],
    teachingTakeaway: 'Keep `cluster-admin` out of CI: let CI update Git manifests and let ArgoCD pull-reconcile inside the cluster.'
  },
  'argocd-apps-sync-waves': {
    title: 'Deploying Migrations Before the App Pods Start 🌊',
    emoji: '🌊',
    tagline: 'Declarative ArgoCD `Application` CRDs, Sync Waves (`sync-wave`), and PreSync hooks.',
    storyScenario: 'ArgoCD applies all 12 Kubernetes manifests at once. The new API Deployment boots in 2 seconds and crashes because the `Secret` and DB migration `Job` had not finished yet.',
    theProblemWithoutIt: {
      codeSnippet: `# ❌ All manifests applied simultaneously:
# Deployment boots before Namespace, ConfigMap, or DB migration Job!`,
      description: 'Without ordering annotations, apps crash-loop waiting for schemas or CRDs.'
    },
    theSolution: {
      codeSnippet: `metadata:
  annotations:
    argocd.argoproj.io/hook: PreSync
    argocd.argoproj.io/sync-wave: "-1" # ✅ Runs BEFORE wave 0 Deployment!`,
      description: 'ArgoCD applies resources in ascending `sync-wave` order (negative -> 0 -> positive), waiting for each wave to become Healthy.'
    },
    visualSteps: [
      { label: 'Wave -2: Namespace/CRDs', sublabel: 'Applied & verified first', accent: 'cyan' },
      { label: 'PreSync Hook: Migrate', sublabel: 'Runs DB migration Job to completion', accent: 'amber' },
      { label: 'Wave 0: App Deployment', sublabel: 'Rolls out new pods safely', accent: 'emerald' }
    ],
    realLifeExamples: [
      { icon: '🗄️', title: 'Schema Migrations', desc: '`PreSync` hook runs `prisma migrate deploy` before pods roll.' },
      { icon: '🔔', title: 'PostSync Smoke Test', desc: 'Wave +1 or `PostSync` runs smoke tests & Slack alerts.' }
    ],
    teachingTakeaway: 'Order dependent Kubernetes resources with `sync-wave` and run DB migrations in `PreSync` hooks.'
  },
  'drift-detection-self-heal': {
    title: 'Catching the "Quick `kubectl edit` in Prod" Cowboy 🤠',
    emoji: '🤠',
    tagline: 'ArgoCD `OutOfSync` drift detection, `selfHeal: true`, and `prune: true`.',
    storyScenario: 'During an incident, someone runs `kubectl scale deploy api --replicas=10` manually and forgets to commit it to Git. Next week, another deploy wipes it out — or worse, a stray deleted service leaves an orphaned LoadBalancer billing $200/month.',
    theProblemWithoutIt: {
      codeSnippet: `# ❌ Manual kubectl edit in prod:
# Cluster state silently diverges from Git ("Configuration Drift")!`,
      description: 'Manual hotfixes create invisible snowflakes that break reproducibility and disaster recovery.'
    },
    theSolution: {
      codeSnippet: `syncPolicy:
  automated:
    prune: true    # ✅ Delete resources removed from Git
    selfHeal: true # ✅ Revert manual kubectl edits back to Git!`,
      description: '`selfHeal` immediately reverts unauthorized live changes back to Git, and `prune` cleans up deleted manifests.'
    },
    visualSteps: [
      { label: 'Live != Git', sublabel: 'ArgoCD flags OutOfSync instantly', accent: 'amber' },
      { label: 'selfHeal: true', sublabel: 'Reverts manual kubectl drift', accent: 'purple' },
      { label: 'prune: true', sublabel: 'Removes orphaned K8s objects', accent: 'emerald' }
    ],
    realLifeExamples: [
      { icon: '🔄', title: 'DR Recovery', desc: 'Spin up an identical cluster in 5 minutes because Git has 100% of truth.' },
      { icon: '⚠️', title: 'Ignore HPA', desc: 'Use `ignoreDifferences` for `spec.replicas` when HorizontalPodAutoscaler manages scaling.' }
    ],
    teachingTakeaway: 'Enable `selfHeal` and `prune` in ArgoCD, and configure `ignoreDifferences` for HPA-managed replica counts.'
  },
  'canary-bluegreen-rollouts': {
    title: 'Sending 5% of Traffic First (Not 100% Into a Fire) 🐤',
    emoji: '🐤',
    tagline: 'Argo Rollouts Canary & Blue/Green deployments with automated Prometheus metric rollbacks.',
    storyScenario: 'A standard Kubernetes `RollingUpdate` pushes a memory-leaking v2.1 to 100% of users in 90 seconds before anyone notices 5xx errors climbing.',
    theProblemWithoutIt: {
      codeSnippet: `# ❌ Blind RollingUpdate:
# ReadinessProbe says 200 OK on /health,
# while /checkout throws 500s for 100% of customers!`,
      description: 'Basic Kubernetes probes check pod startup, not business error rates or p99 latency.'
    },
    theSolution: {
      codeSnippet: `strategy:
  canary:
    steps:
      - setWeight: 10
      - pause: { duration: 5m }
      - analysis: { templates: [{ templateName: error-rate-check }] }`,
      description: 'Argo Rollouts shifts 10% traffic, runs an `AnalysisTemplate` against Prometheus/Datadog, and auto-aborts + rolls back on error spikes.'
    },
    visualSteps: [
      { label: 'Canary 10%', sublabel: 'Small blast radius for new version', accent: 'cyan' },
      { label: 'AnalysisTemplate', sublabel: 'Queries Prometheus 5xx & p99 latency', accent: 'amber' },
      { label: 'Auto-Promote or Abort', sublabel: 'Instant rollback if SLO breaches', accent: 'emerald' }
    ],
    realLifeExamples: [
      { icon: '🔵🟢', title: 'Blue/Green Preview', desc: 'Test the Green preview service internally before flipping live traffic.' },
      { icon: '📉', title: 'Zero-Human Rollback', desc: 'Automated metric gates catch regressions at 3 AM in seconds.' }
    ],
    teachingTakeaway: 'Pair Argo Rollouts Canary steps with automated metric `AnalysisTemplate` checks so bad releases self-abort.'
  },
  'multi-env-promotion-kustomize': {
    title: 'Promoting Dev → Staging → Prod Without Copy-Paste Chaos 🌍',
    emoji: '🌍',
    tagline: 'Kustomize overlays, Helm values, and ArgoCD ApplicationSets for clean environment promotion.',
    storyScenario: 'You have 3 clusters (`dev`, `staging`, `prod`) and 15 microservices. Maintaining 45 separate copy-pasted YAML folders causes staging to drift away from production.',
    theProblemWithoutIt: {
      codeSnippet: `# ❌ 3 copy-pasted 400-line YAML folders:
# Someone adds an env var to staging/ and forgets prod/!`,
      description: 'Duplicated environment manifests inevitably diverge, causing "worked in staging, crashed in prod" outages.'
    },
    theSolution: {
      codeSnippet: `# ✅ Kustomize base + overlays:
# base/deployment.yaml (shared)
# overlays/staging/kustomization.yaml (replicas: 2, tag: sha-abc)
# overlays/prod/kustomization.yaml    (replicas: 6, tag: sha-abc)`,
      description: 'Share 95% of YAML in `base/`, vary only replicas/domains/tags in `overlays/`, and promote by opening a PR updating `images[].newTag`.'
    },
    visualSteps: [
      { label: 'base/ Manifests', sublabel: 'Shared Deployment, Service, HPA', accent: 'cyan' },
      { label: 'overlays/{env}', sublabel: 'Tiny patches for replicas & image tag', accent: 'purple' },
      { label: 'Git PR Promotion', sublabel: 'Update prod overlay tag via audited PR', accent: 'emerald' }
    ],
    realLifeExamples: [
      { icon: '🧩', title: 'ApplicationSets', desc: 'One ArgoCD `ApplicationSet` generates apps for all clusters automatically.' },
      { icon: '🚀', title: 'Same Image Digest', desc: 'Promote the exact tested SHA from staging to prod — never rebuild for prod!' }
    ],
    teachingTakeaway: 'Use Kustomize `base/` + `overlays/` and promote the exact tested image SHA via PRs from staging to prod.'
  }
};

export function getStoryForTopic(topicId: string, title: string, analogy: string): VisualStory {
  if (visualStories[topicId]) {
    return visualStories[topicId];
  }

  return {
    title: `${title} — Visual Breakdown`,
    emoji: '⚙️',
    tagline: 'Mastering CI/CD & GitOps internals with clear mental models.',
    storyScenario: analogy,
    theProblemWithoutIt: {
      codeSnippet: `# ❌ Fragile manual deploys & static secrets`,
      description: 'Without structured CI/CD and GitOps, deployments are slow, inconsistent, and risky.'
    },
    theSolution: {
      codeSnippet: `# ✅ Automated, OIDC-secured, GitOps-reconciled delivery`,
      description: 'Clean workflows, minimal permissions, and declarative state keep production reliable.'
    },
    visualSteps: [
      { label: 'Commit / PR', sublabel: 'Fast feedback with caching & matrix', accent: 'cyan' },
      { label: 'OIDC & Attestation', sublabel: 'Zero-secret cloud auth & SLSA receipt', accent: 'purple' },
      { label: 'GitOps Reconcile', sublabel: 'ArgoCD syncs cluster declaratively', accent: 'emerald' }
    ],
    realLifeExamples: [
      { icon: '⚙️', title: 'Production CI/CD', desc: 'Repeatable pipelines eliminate snowflake deployments.' }
    ],
    teachingTakeaway: analogy
  };
}
