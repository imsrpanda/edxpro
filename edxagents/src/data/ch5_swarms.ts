import { Chapter } from '../types';

export const ch5Swarms: Chapter = {
  id: 'ch-swarms',
  number: 5,
  title: 'Agent Swarms & Emergent Coordination',
  subtitle: 'Shared boards, git worktree isolation, debate/verifiers, failure modes & waves',
  description:
    'Master true swarm systems: design decentralized peer coordination with shared message boards, isolate parallel coding agents with git worktrees, prevent groupthink and token storms, and run wave-based hierarchical teams.',
  level: 'Advanced',
  iconName: 'Orbit',
  color: '#d946ef',
  gradient: 'from-fuchsia-500 to-purple-600',
  topics: [
    {
      id: 'swarm-primitives',
      title: 'Swarm Anatomy: Shared Boards, Roles & Dynamic Spawning',
      subtitle: 'Coordinating peers with roster names, public briefs, and wake-on-mention',
      chapterId: 'ch-swarms',
      level: 'Advanced',
      estimatedMinutes: 14,
      summary:
        'A **swarm** is a pool of autonomous peers collaborating over a **shared message board** (blackboard architecture). Each member has a roster name (`@backend-1`, `@verifier`), owns a clear slice via a **brief**, and sleeps cheaply until `@mentioned`.',
      realWorldScenarioTitle: 'Coordinating a Full-Stack Feature Across 5 Specialists',
      realWorldScenarioDescription:
        'Instead of routing every tiny clarification through a bottleneck coordinator, `@frontend` posted the exact API contract question directly to `@backend` on the shared board.',
      mentalModelAnalogy:
        'A swarm is an engineering Slack channel where agents sleep quietly until someone `@mentions` them with an assignment or question.',
      underTheHoodNotes: [
        'Event-driven **wake-on-mention** prevents idle polling and wasted tokens.',
        'Fresh workers start with zero hidden chat history — so every **brief** must be self-contained: what you own, constraints, and what "done" looks like.',
        'Public briefs let peers see who owns which files/modules so they don’t duplicate work.'
      ],
      keyTakeaways: [
        'Write self-contained briefs: scope, interfaces, constraints, and exact done criteria.',
        'Use explicit `@mentions` to wake only the relevant peer (avoid broadcast storms).',
        'Keep idle workers asleep until a task or review needs them.'
      ],
      codeSample: {
        title: 'Event-Driven Swarm Board Message Schema',
        description: 'Structured wake-on-mention messages avoid polling loops.',
        language: 'json',
        code: `{
  "from": "coordinator",
  "mentions": ["backend-1"],
  "kind": "brief",
  "slice": "src/routes/orders.ts",
  "done_when": "POST /orders validates stock and unit tests pass",
  "body": "Implement idempotent POST /orders using OrderSchema. Report endpoint contract to @frontend-1 when ready."
}`
      },
      quiz: [
        {
          id: 'q-swm-1',
          question: 'Why must a fresh swarm worker’s brief be completely self-contained?',
          options: [
            'Because swarm workers have no disk',
            'Because a newly spawned worker starts fresh and cannot see the parent’s earlier private conversation',
            'To make prompts slower',
            'Because JSON rejects short strings'
          ],
          correctIndex: 1,
          explanation: 'Fresh workers only know what is in their brief and workspace — missing context guarantees rework.'
        },
        {
          id: 'q-swm-2',
          question: 'How does wake-on-mention keep swarm costs low?',
          options: [
            'Idle workers sleep at zero token cost until a board post explicitly addresses them',
            'It turns off all tests',
            'It removes model weights',
            'It lowers network MTU'
          ],
          correctIndex: 0,
          explanation: 'Reactive wakeup eliminates wasteful busy-wait polling across idle agents.'
        }
      ],
      badgeReward: 'Swarm Architect',
      playgroundType: 'swarm'
    },
    {
      id: 'workspace-isolation',
      title: 'Parallel Workspaces, Git Worktrees & Merge Hygiene',
      subtitle: 'Eliminating file clobbering when 5 coding agents edit the same repo simultaneously',
      chapterId: 'ch-swarms',
      level: 'Advanced',
      estimatedMinutes: 13,
      summary:
        'Running 4 coding agents in the same checkout guarantees race conditions, overwritten edits, and broken builds. Give every author worker its own **isolated workspace** (`git worktree` or branch clone), then merge cleanly after verification.',
      realWorldScenarioTitle: 'Two Agents Editing package.json at the Same Second',
      realWorldScenarioDescription:
        'Without worktree isolation, `@ui` and `@api` both overwrote the same working directory and caused corrupted partial tests for an hour.',
      mentalModelAnalogy:
        'Don’t ask four chefs to chop vegetables on the exact same cutting board — give each chef a station and plate together at the pass.',
      underTheHoodNotes: [
        '`git worktree` shares the underlying `.git` object store (fast & low disk) while giving each worker an independent working tree and branch.',
        'Read-only reviewers and verifiers can safely share `inherit` mode since they never mutate files.',
        'Always **land/merge** a worker’s branch before tearing down its isolated workspace!'
      ],
      keyTakeaways: [
        'Use isolated worktrees/branches for parallel authors; share read-only context for verifiers.',
        'Assign non-overlapping file slices whenever possible to minimize merge conflicts.',
        'Always merge and verify a worker’s commits before deleting its workspace.'
      ],
      codeSample: {
        title: 'Creating & Cleaning Up Per-Agent Git Worktrees',
        description: 'Fast isolated working copies sharing one repository store.',
        language: 'bash',
        code: `# Spawn isolated worktrees for parallel authors
git worktree add ../wt-backend -b swarm/backend main
git worktree add ../wt-frontend -b swarm/frontend main

# After verifier passes, merge into integration branch and clean up
git merge --no-ff swarm/backend
git merge --no-ff swarm/frontend
git worktree remove ../wt-backend
git worktree remove ../wt-frontend`
      },
      quiz: [
        {
          id: 'q-wt-1',
          question: 'What is the main advantage of `git worktree` for parallel coding swarms?',
          options: [
            'It deletes git history',
            'Each author gets an isolated working directory and branch without duplicating the entire .git store',
            'It removes the need to merge code',
            'It runs code without a CPU'
          ],
          correctIndex: 1,
          explanation: 'Worktrees give full working-copy isolation cheaply and cleanly.'
        },
        {
          id: 'q-wt-2',
          question: 'When should you tear down a worker’s isolated worktree/branch?',
          options: [
            'Before it commits any work',
            'Immediately after it starts',
            'Only after its changes are merged/landed or explicitly discarded',
            'During a failing build'
          ],
          correctIndex: 2,
          explanation: 'Deleting an unmerged workspace destroys the worker’s unlanded edits permanently.'
        }
      ],
      badgeReward: 'Worktree Captain',
      playgroundType: 'swarm'
    },
    {
      id: 'consensus-debate-verifier',
      title: 'Debate, Voting & Verifier-Guided Swarms',
      subtitle: 'Maker-checker pairs, adversarial review, and test-driven convergence',
      chapterId: 'ch-swarms',
      level: 'Advanced',
      estimatedMinutes: 13,
      summary:
        'Single authors have blind spots. Swarms boost quality using **Maker-Checker** pairs (author + independent verifier), **majority voting** on high-stakes classifications, or **structured debate** capped at 2 rounds with a judge.',
      realWorldScenarioTitle: 'Catching a Subtle Race Condition Before Merge',
      realWorldScenarioDescription:
        'An author agent thought its caching fix worked because the happy-path unit test passed. An independent `@verifier` agent wrote a concurrency stress test and exposed a deadlock.',
      mentalModelAnalogy:
        'Aviation safety uses Pilot Flying + Pilot Monitoring: a fresh pair of eyes catches mistakes the busy builder skips.',
      underTheHoodNotes: [
        'Use a **different prompt lens** (or model family) for the verifier so it doesn’t share the author’s blind spots.',
        'Tie convergence to **objective evidence** (passing tests, linter exit 0, reproducible benchmark), not polite agreement.',
        'Avoid endless debates: cap debate at 2 rounds and let a coordinator or deterministic check break ties.'
      ],
      keyTakeaways: [
        'Never let the same agent grade its own high-stakes output unchallenged.',
        'Prefer executable verification (tests, builds, diffs) over prose "LGTM" votes.',
        'Cap debate rounds so swarms converge decisively.'
      ],
      codeSample: {
        title: 'Maker-Checker Verifier Protocol',
        description: 'Require objective pass evidence before marking a slice complete.',
        language: 'python',
        code: `async def maker_checker_slice(slice_brief: str) -> dict:
    patch = await author_agent.run(slice_brief)
    verdict = await verifier_agent.run(
        f"Independently run tests and inspect edge cases for:\\n{patch.diff}"
    )
    if verdict.tests_exit_code == 0 and verdict.approved:
        return {"status": "merged", "patch": patch, "evidence": verdict.log_summary}
    return {"status": "rework", "feedback": verdict.blocking_issues}`
      },
      quiz: [
        {
          id: 'q-deb-1',
          question: 'Why should a verifier agent run independently from the author agent?',
          options: [
            'To double latency on purpose',
            'Fresh context and an adversarial lens catch blind spots the author rationalized away',
            'Authors cannot run bash',
            'To skip running tests'
          ],
          correctIndex: 1,
          explanation: 'Independent review breaks confirmation bias and catches subtle bugs before merge.'
        },
        {
          id: 'q-deb-2',
          question: 'What is the strongest convergence signal for a coding swarm?',
          options: [
            'Both agents saying "Looks great!"',
            'Objective passing checks (tests, typecheck, build, and clean diff)',
            'Using uppercase letters',
            'Running 10 rounds of debate'
          ],
          correctIndex: 1,
          explanation: 'Executable checks prevent sycophantic false consensus.'
        }
      ],
      badgeReward: 'Verifier Lead',
      playgroundType: 'swarm'
    },
    {
      id: 'swarm-failure-modes',
      title: 'Deadlocks, Groupthink, Cascade Errors & Token Storms',
      subtitle: 'Diagnosing and preventing the classic ways decentralized agent swarms melt down',
      chapterId: 'ch-swarms',
      level: 'Advanced',
      estimatedMinutes: 14,
      summary:
        'Swarms fail differently than single agents. Watch out for **token storms** (recursive spawning), **deadlocks** (A waits for B while B waits for A), **groupthink** (confident echoed hallucinations), and **cascade errors**.',
      realWorldScenarioTitle: 'The 40-Agent `@all` Echo Chamber',
      realWorldScenarioDescription:
        'One worker accidentally broadcast an error message with `@all`, waking 12 sleeping peers who each replied "Acknowledged, standing by!" — triggering an exponential reply storm.',
      mentalModelAnalogy:
        'A busy Slack channel with no moderator: one accidental `@channel` can spiral into 200 replies in seconds.',
      underTheHoodNotes: [
        '**Hard worker cap**: limit max concurrent live workers (e.g. 8–20) and max spawn depth (e.g. 2).',
        '**Ban recursive `@all` wakes** from workers — only a coordinator should broadcast widely.',
        '**Stall watchdog**: detect when two agents mention each other back and forth with zero file/state progress.'
      ],
      keyTakeaways: [
        'Always cap max live workers, spawn depth, and total swarm USD budget.',
        'Disallow unmoderated `@all` wake storms and require concrete evidence to break groupthink.',
        'Use structured heartbeats/progress diffs to detect deadlocks and ping-ponging early.'
      ],
      codeSample: {
        title: 'Swarm Safety Governor (Spawn & Mention Guard)',
        description: 'Prevent runaway worker spawning and broadcast echo storms.',
        language: 'python',
        code: `class SwarmGovernor:
    MAX_LIVE_WORKERS = 12
    MAX_SPAWN_DEPTH = 2

    def allow_spawn(self, live_count: int, depth: int) -> bool:
        return live_count < self.MAX_LIVE_WORKERS and depth <= self.MAX_SPAWN_DEPTH

    def allow_post(self, sender: str, mentions: list[str]) -> bool:
        if "all" in mentions and sender != "coordinator":
            return False  # Prevent broadcast reply storms
        return True`
      },
      quiz: [
        {
          id: 'q-fail-1',
          question: 'What causes a "token storm" in a dynamic agent swarm?',
          options: [
            'Running tests once',
            'Unbounded recursive spawning or workers triggering `@all` broadcast reply chains',
            'Using TypeScript strict mode',
            'Enabling git worktrees'
          ],
          correctIndex: 1,
          explanation: 'Hard concurrency caps, spawn-depth limits, and restricted broadcasts stop exponential storms.'
        },
        {
          id: 'q-fail-2',
          question: 'What is swarm "groupthink"?',
          options: [
            'Agents running in parallel',
            'Multiple agents mutually validating a shared wrong assumption without checking objective evidence',
            'Closing idle terminals',
            'Compacting logs'
          ],
          correctIndex: 1,
          explanation: 'Grounding consensus in external tools/tests prevents echo-chamber hallucinations.'
        }
      ],
      badgeReward: 'Swarm Stabilizer',
      playgroundType: 'swarm'
    },
    {
      id: 'hierarchical-org-swarms',
      title: 'Hierarchical Teams & Wave-Based Execution',
      subtitle: 'Coordinator → leads → sharded workers running cleanly in bounded waves',
      chapterId: 'ch-swarms',
      level: 'Advanced',
      estimatedMinutes: 13,
      summary:
        'For large projects (20+ files or migrations), schedule swarms in **waves**: spawn a bounded batch of sharded workers (`worker-1..N`), verify & land their outputs, retire finished workers cleanly, and launch the next wave.',
      realWorldScenarioTitle: 'Migrating 48 Microservice Tests Without Hitting Rate Limits',
      realWorldScenarioDescription:
        'Spawning all 48 agents at once tripped API 429 limits immediately. Running 6 waves of 8 sharded workers finished reliably with zero dropped jobs.',
      mentalModelAnalogy:
        'Think like a construction foreman: pour foundation (Wave 1), inspect, frame walls (Wave 2), inspect, wire electrical (Wave 3).',
      underTheHoodNotes: [
        'Each wave ends with a **gate**: merge completed branches, run integration checks, and free concurrency slots.',
        'Shard homogeneous work cleanly (e.g., 1 module/directory per worker) with identical brief + unique slice target.',
        'Retire finished workers once their work is landed so live worker counts stay well below caps.'
      ],
      keyTakeaways: [
        'Batch large parallel jobs into bounded waves aligned with dependency layers.',
        'Run an integration gate between waves so errors don’t compound into Wave N+1.',
        'Land work first, then cleanly retire finished workers to reclaim slots.'
      ],
      codeSample: {
        title: 'Wave-Based Swarm Scheduler',
        description: 'Execute sharded tasks in bounded concurrent waves with gates.',
        language: 'python',
        code: `def chunked(items: list[str], size: int):
    for i in range(0, len(items), size):
        yield items[i : i + size]

async def run_migration_waves(modules: list[str], wave_size: int = 6):
    for wave_idx, batch in enumerate(chunked(modules, wave_size), start=1):
        results = await asyncio.gather(*(run_worker(m) for m in batch))
        merge_verified_branches(results)
        if not run_integration_suite():
            raise RuntimeError(f"Wave {wave_idx} failed integration gate")`
      },
      quiz: [
        {
          id: 'q-wave-1',
          question: 'Why run a 40-task swarm in waves of 6–8 workers instead of all 40 at once?',
          options: [
            'To bypass version control',
            'To respect rate limits, enforce integration gates between stages, and limit blast radius',
            'Because loops cannot count to 40',
            'To avoid writing briefs'
          ],
          correctIndex: 1,
          explanation: 'Wave scheduling balances throughput with reliability, rate-limit safety, and incremental verification.'
        },
        {
          id: 'q-wave-2',
          question: 'What should happen at the boundary between Wave 1 and Wave 2?',
          options: [
            'Ignore Wave 1 failures',
            'Land/merge Wave 1 outputs, run integration verification, and retire finished workers',
            'Delete the git repository',
            'Disable logging'
          ],
          correctIndex: 1,
          explanation: 'Wave gates catch integration issues early before the next wave builds on top of them.'
        }
      ],
      badgeReward: 'Fleet Commander',
      playgroundType: 'swarm'
    }
  ]
};
