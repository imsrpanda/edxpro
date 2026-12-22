import { Chapter } from '../types';

export const ch2MemoryPlanning: Chapter = {
  id: 'ch-memory-planning',
  number: 2,
  title: 'Memory, Planning & Reflection',
  subtitle: 'Working/episodic/semantic memory, context compaction, planning trees & HITL gates',
  description:
    'Move from short-lived loops to capable long-horizon agents: design tiered memory systems, compact bloated contexts without losing facts, decompose goals dynamically, add reflection loops, and wire safe Human-in-the-Loop interrupts.',
  level: 'Intermediate',
  iconName: 'Brain',
  color: '#06b6d4',
  gradient: 'from-cyan-500 to-blue-600',
  topics: [
    {
      id: 'short-vs-long-memory',
      title: 'Working, Episodic & Semantic Agent Memory',
      subtitle: 'Choosing the right storage tier instead of stuffing everything into one vector DB',
      chapterId: 'ch-memory-planning',
      level: 'Intermediate',
      estimatedMinutes: 14,
      summary:
        'Effective agents mirror cognitive memory tiers: **Working memory** (active prompt window), **Episodic memory** (past task runs & outcomes), and **Semantic memory** (durable facts, user preferences, and procedures).',
      realWorldScenarioTitle: 'The Support Agent With Goldfish Amnesia',
      realWorldScenarioDescription:
        'Every new ticket asked the customer to repeat their cloud region and Python version because preferences were discarded when the chat session closed.',
      mentalModelAnalogy:
        'Working memory is your desk surface, episodic memory is your diary of past projects, and semantic memory is your well-indexed reference wiki.',
      underTheHoodNotes: [
        'Scope long-term memories strictly by `user_id` and `tenant_id` to prevent cross-user leakage.',
        'Include timestamps and provenance so stale preferences can be superseded or deleted (GDPR right-to-be-forgotten).',
        'Use **procedural memory** (saved instructions/skills) when the agent repeatedly solves the same class of workflow.'
      ],
      keyTakeaways: [
        'Keep working memory small and crisp; retrieve only top-K relevant long-term items.',
        'Separate facts (semantic) from past experiences (episodic) and active state (working).',
        'Always attach timestamps and owner scopes to persisted memories.'
      ],
      codeSample: {
        title: 'Three-Tier Agent Memory Interface',
        description: 'Clean separation between working window, episodic logs, and semantic profile.',
        language: 'python',
        code: `class MemoryManager:
    def build_context(self, user_id: str, query: str) -> dict:
        # Semantic: durable preferences & facts
        profile = self.semantic_store.get_facts(user_id=user_id)
        # Episodic: similar past resolved runs
        past_runs = self.episodic_store.search(
            user_id=user_id, query=query, top_k=3
        )
        return {
            "user_profile": profile,
            "similar_past_runs": [r.summary for r in past_runs],
        }

    def record_episode(self, user_id: str, goal: str, outcome: str):
        self.episodic_store.upsert(user_id=user_id, goal=goal, outcome=outcome)`
      },
      quiz: [
        {
          id: 'q-mem-1',
          question: 'Which memory tier holds durable user preferences like timezone or preferred coding language?',
          options: ['Working memory', 'Semantic memory', 'Stack frame', 'GPU L1 cache'],
          correctIndex: 1,
          explanation: 'Semantic memory stores structured, reusable facts and preferences across sessions.'
        },
        {
          id: 'q-mem-2',
          question: 'Why must long-term agent memories always be scoped by `user_id` / `tenant_id`?',
          options: [
            'To make prompts longer',
            'To prevent cross-user data leakage and enable deletion/compliance',
            'Vector DBs require it for cosine math',
            'To increase temperature'
          ],
          correctIndex: 1,
          explanation: 'Tenant/user scoping is mandatory for privacy, security, and regulatory deletion requests.'
        }
      ],
      badgeReward: 'Memory Engineer',
      playgroundType: 'memory'
    },
    {
      id: 'context-compaction',
      title: 'Context Compaction & Sliding-Window Pruning',
      subtitle: 'Preventing context rot by summarizing old turns and offloading huge tool outputs',
      chapterId: 'ch-memory-planning',
      level: 'Intermediate',
      estimatedMinutes: 13,
      summary:
        'Longer context windows do not eliminate **context rot** — models lose precision when prompts are stuffed with 80KB stack traces and stale chatter. **Compaction** summarizes completed phases and replaces huge blobs with short artifact pointers.',
      realWorldScenarioTitle: 'The 90,000-Token Test Log Explosion',
      realWorldScenarioDescription:
        'One `npm test` run pasted 4,000 lines into message #4, which then got re-sent on turns #5 through #20 — ballooning cost 15x and degrading reasoning.',
      mentalModelAnalogy:
        'Keep the executive memo on your desk and file the 500-page binder in the cabinet with a sticky note: `See Binder #B-12`.',
      underTheHoodNotes: [
        'Keep the newest N turns verbatim plus the pinned goal/state, and summarize older completed turns.',
        'Truncate or offload tool outputs larger than ~4KB to disk/object storage and pass an `artifact_id` plus head/tail lines.',
        'Never lose exact identifiers (file paths, error codes, commit SHAs) during summarization.'
      ],
      keyTakeaways: [
        'Offload large tool blobs to artifacts and pass pointers + excerpts.',
        'Trigger compaction around 60–75% of your effective working budget, not at 99%.',
        'Preserve exact IDs, paths, and decisions verbatim inside compaction summaries.'
      ],
      codeSample: {
        title: 'Tool Output Offloader & Compaction Trigger',
        description: 'Truncate bulky outputs and summarize older turns safely.',
        language: 'python',
        code: `def compact_tool_output(raw: str, store, max_chars: int = 3500) -> str:
    if len(raw) <= max_chars:
        return raw
    artifact_id = store.save_text(raw)
    head = raw[:1400]
    tail = raw[-1200:]
    return (
        f"[Output truncated: {len(raw)} chars saved to artifact://{artifact_id}]\\n"
        f"--- HEAD ---\\n{head}\\n--- TAIL ---\\n{tail}"
    )`
      },
      quiz: [
        {
          id: 'q-comp-1',
          question: 'What is the cleanest way to handle a 200KB build log returned by a shell tool?',
          options: [
            'Paste all 200KB into every future turn',
            'Drop the entire log silently so the agent sees nothing',
            'Save the full log as an artifact and return head/tail excerpts with the artifact ID',
            'Convert the log into base64'
          ],
          correctIndex: 2,
          explanation: 'Offloading preserves full auditability while keeping the active prompt lean and accurate.'
        },
        {
          id: 'q-comp-2',
          question: 'What must survive verbatim when summarizing earlier agent turns?',
          options: [
            'Polite greetings',
            'Exact file paths, IDs, verified facts, and key decisions',
            'Every raw HTML tag',
            'Model latency timestamps'
          ],
          correctIndex: 1,
          explanation: 'Preserving concrete identifiers prevents the agent from hallucinating paths or redoing finished work.'
        }
      ],
      badgeReward: 'Context Curator',
      playgroundType: 'memory'
    },
    {
      id: 'planning-patterns',
      title: 'Plan-and-Solve, Decomposition & Dynamic Replanning',
      subtitle: 'Breaking vague goals into verifiable sub-tasks that adapt when reality changes',
      chapterId: 'ch-memory-planning',
      level: 'Intermediate',
      estimatedMinutes: 13,
      summary:
        'Complex tasks fail when agents improvise blindly. **Plan-and-Solve** drafts a structured milestone checklist upfront; **dynamic replanning** updates remaining steps whenever a tool reveals unexpected constraints.',
      realWorldScenarioTitle: 'Blindly Editing 12 Files Before Discovering an API Break',
      realWorldScenarioDescription:
        'A coding agent jumped straight into editing components before realizing the backend schema lacked the required field. Upfront planning would have caught the dependency first.',
      mentalModelAnalogy:
        'A mountaineer maps base camps before climbing — and adjusts the route when a storm blocks ridge #2.',
      underTheHoodNotes: [
        'Keep plans concise (3–8 milestones), ordered by dependencies, with clear done criteria.',
        'Replan only on concrete surprises (failed assumption, new constraint), not after every trivial tool call.',
        'Using a stronger reasoning model for the planner and a faster model for routine execution cuts costs sharply.'
      ],
      keyTakeaways: [
        'Draft a lightweight plan before executing multi-step changes.',
        'Pair every milestone with an observable verification step.',
        'Replan explicitly when reality diverges from assumptions.'
      ],
      codeSample: {
        title: 'Structured Plan & Replan Schema',
        description: 'Represent milestones explicitly with statuses and verification hooks.',
        language: 'python',
        code: `class PlanStep(BaseModel):
    id: str
    title: str
    verify_with: str
    status: Literal["pending", "in_progress", "done", "blocked"] = "pending"

class AgentPlan(BaseModel):
    goal: str
    steps: list[PlanStep]
    replan_reason: str | None = None`
      },
      quiz: [
        {
          id: 'q-plan-1',
          question: 'When should a Plan-and-Solve agent update its plan?',
          options: [
            'Never — even if the API returns errors',
            'When an observation invalidates an assumption or reveals a new blocker',
            'Randomly every 30 seconds',
            'Only after the entire run crashes'
          ],
          correctIndex: 1,
          explanation: 'Dynamic replanning adapts to live feedback while avoiding unnecessary churn on routine steps.'
        },
        {
          id: 'q-plan-2',
          question: 'How can teams reduce cost in a planner-executor architecture?',
          options: [
            'Run the largest model for every single log read',
            'Use a strong reasoning model for planning and a fast, cheaper model for simple tool execution',
            'Remove verification steps',
            'Disable JSON output'
          ],
          correctIndex: 1,
          explanation: 'Model tiering allocates expensive intelligence where leverage is highest.'
        }
      ],
      badgeReward: 'Task Strategist',
      playgroundType: 'memory'
    },
    {
      id: 'reflection-self-critique',
      title: 'Reflection, Critique & Iterative Self-Correction',
      subtitle: 'Why objective compiler/test feedback destroys blind LLM self-critique',
      chapterId: 'ch-memory-planning',
      level: 'Intermediate',
      estimatedMinutes: 12,
      summary:
        '**Reflection** loops generate a draft, evaluate it, and revise it. The secret: **grounded feedback** (unit tests, linters, SQL dry-runs, schema validators) produces huge gains, while ungrounded "double-check your answer" prompts often introduce new bugs.',
      realWorldScenarioTitle: 'The Polite Sycophant Reviewer',
      realWorldScenarioDescription:
        'Asked to "critique your SQL query", an LLM kept rewriting a correct query into an increasingly complex wrong one. Hooking in `EXPLAIN` validation fixed it immediately.',
      mentalModelAnalogy:
        'A spell-checker and compiler beat staring at your own essay saying "looks fine to me!"',
      underTheHoodNotes: [
        'Always cap reflection loops at 2–3 revision rounds to avoid diminishing returns.',
        'Use a separate rubric/reviewer prompt (or different model family) when objective validators don’t exist.',
        'Track whether round 2 actually scored higher than round 1 so you can keep the best version.'
      ],
      keyTakeaways: [
        'Prefer deterministic verifiers (tests, types, linters) as the critique signal.',
        'Cap reflection iterations to prevent oscillation and runaway cost.',
        'Keep the highest-scoring draft rather than blindly returning the last one.'
      ],
      codeSample: {
        title: 'Grounded Test-Driven Reflection Loop',
        description: 'Feed real pytest failures back into the repair step.',
        language: 'python',
        code: `def generate_and_verify(task: str, max_rounds: int = 3) -> str:
    code = draft_solution(task)
    for round_num in range(1, max_rounds + 1):
        passed, feedback = run_pytest_in_sandbox(code)
        if passed:
            return code
        code = revise_solution(task, previous=code, test_errors=feedback)
    raise RuntimeError(f"Failed verification after {max_rounds} rounds")`
      },
      quiz: [
        {
          id: 'q-ref-1',
          question: 'Which critique signal produces the most reliable agent self-correction?',
          options: [
            'Asking the same LLM "are you really sure?"',
            'Objective external feedback like unit tests, type checks, or schema validation',
            'Raising temperature to 1.5',
            'Shortening the system prompt'
          ],
          correctIndex: 1,
          explanation: 'Grounded external signals prevent sycophantic guessing and verify real correctness.'
        },
        {
          id: 'q-ref-2',
          question: 'Why should reflection loops keep the best-scoring draft across rounds?',
          options: [
            'Because later revisions can occasionally regress quality',
            'Because older drafts are always smaller',
            'To bypass API rate limits',
            'To skip unit tests'
          ],
          correctIndex: 0,
          explanation: 'Without monotonic tracking, an extra revision round can break something that previously passed.'
        }
      ],
      badgeReward: 'Critic Loop Pro',
      playgroundType: 'memory'
    },
    {
      id: 'human-in-the-loop',
      title: 'Human-in-the-Loop (HITL) Checkpoints & Interrupts',
      subtitle: 'Pausing destructive actions safely with durable state snapshots and resume tokens',
      chapterId: 'ch-memory-planning',
      level: 'Intermediate',
      estimatedMinutes: 13,
      summary:
        'Autonomous agents should act freely on **read-only** or reversible steps, and pause cleanly at **HITL checkpoints** before high-impact side effects (refunds, deletes, prod deploys, external emails).',
      realWorldScenarioTitle: 'The Unapproved Mass Customer Email',
      realWorldScenarioDescription:
        'An ops agent drafted an apology email for a billing bug and immediately sent it to 14,000 users before confirming the discount code was active.',
      mentalModelAnalogy:
        'Like dual-key launch authorization: the autopilot flies the checklist smoothly, then waits for the pilot to flip the confirm switch.',
      underTheHoodNotes: [
        'Persist the full agent state/checkpoint to Postgres or Redis when interrupting so no HTTP request sits open waiting for a human.',
        'Classify tools into tiers: `read` (auto), `reversible_write` (auto with log), `irreversible_external` (require HITL approval).',
        'Show reviewers the exact structured payload (diff, recipient count, USD amount) rather than vague summaries.'
      ],
      keyTakeaways: [
        'Never block an open worker thread waiting for human approval — checkpoint and resume asynchronously.',
        'Gate tools by blast radius, not by gut feeling.',
        'Support Approve, Edit-Arguments, and Reject-with-Feedback actions.'
      ],
      codeSample: {
        title: 'Risk-Tiered Tool Gate with Checkpoint Interrupt',
        description: 'Pause execution cleanly when a tool requires human approval.',
        language: 'python',
        code: `HIGH_RISK_TOOLS = {"issue_refund", "delete_branch", "send_bulk_email"}

def dispatch_tool(state, tool_name: str, args: dict):
    if tool_name in HIGH_RISK_TOOLS and not state.approved_action:
        checkpoint_id = save_checkpoint(state, pending={"tool": tool_name, "args": args})
        return {
            "status": "awaiting_approval",
            "checkpoint_id": checkpoint_id,
            "preview": {"tool": tool_name, "args": args},
        }
    return execute_tool(tool_name, args)`
      },
      quiz: [
        {
          id: 'q-hitl-1',
          question: 'How should a production agent wait for a human to approve a high-risk action?',
          options: [
            'Sleep inside the HTTP request thread for 6 hours',
            'Persist a state checkpoint, emit an approval request, and resume asynchronously when approved',
            'Execute the action first and ask afterward',
            'Retry the tool call in a loop'
          ],
          correctIndex: 1,
          explanation: 'Checkpointing decouples agent runtime from human response latency safely.'
        },
        {
          id: 'q-hitl-2',
          question: 'What information must the HITL approval UI display to the reviewer?',
          options: [
            'Only a green spinner',
            'The exact concrete payload/diff, blast radius, and Approve/Edit/Reject controls',
            'Raw model weights',
            'Only the user’s IP address'
          ],
          correctIndex: 1,
          explanation: 'Humans cannot make safe approval decisions without seeing exact arguments and impact.'
        }
      ],
      badgeReward: 'HITL Guardian',
      playgroundType: 'memory'
    }
  ]
};
