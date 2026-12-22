import { Chapter } from '../types';

export const ch4MultiAgent: Chapter = {
  id: 'ch-multi-agent',
  number: 4,
  title: 'Multi-Agent Orchestration Patterns',
  subtitle: 'Supervisor, handoffs vs sub-agents, fan-out/fan-in & durable stateful graphs',
  description:
    'Scale beyond a single overloaded prompt: know when multi-agent actually beats a single agent, choose between supervisor routing, peer handoffs, and parallel fan-out/fan-in, and build resilient checkpointed graphs.',
  level: 'Advanced',
  iconName: 'Network',
  color: '#6366f1',
  gradient: 'from-indigo-500 to-violet-600',
  topics: [
    {
      id: 'why-multi-agent',
      title: 'When to Split Into Multiple Agents (and When Not To)',
      subtitle: 'Context isolation, tool specialization & model routing vs coordination overhead',
      chapterId: 'ch-multi-agent',
      level: 'Advanced',
      estimatedMinutes: 12,
      summary:
        'Don’t split a single working agent into five agents just because it sounds cool. Multi-agent systems earn their **coordination tax** when you need **context isolation**, >15–20 distinct tools, parallel wall-clock speed, or distinct security boundaries.',
      realWorldScenarioTitle: 'The 6-Agent Support Bot That Took 22 Seconds to Say Hello',
      realWorldScenarioDescription:
        'A team split greeting, intent, FAQ, tone check, compliance, and formatting into 6 sequential agents. Latency quadrupled and telephone-game paraphrasing degraded answers.',
      mentalModelAnalogy:
        'Splitting one clear role into five tiny departments adds meetings and memos. Only hire specialists when one person’s desk genuinely overflows.',
      underTheHoodNotes: [
        'Each agent boundary introduces a potential **lossy summary** ("telephone game") if structured data isn’t passed cleanly.',
        'Strong trigger to split: one tool’s huge output pollutes reasoning for unrelated subtasks (research, code search, browser DOM).',
        'Strong trigger to split: a cheap fast model can handle 80% of triage while an expensive model handles only hard synthesis.'
      ],
      keyTakeaways: [
        'Start single-agent; split only when context bloat, tool count, parallelism, or permissions demand it.',
        'Pass structured artifacts between agents instead of vague prose summaries.',
        'Always benchmark multi-agent accuracy, latency, AND cost against your single-agent baseline.'
      ],
      codeSample: {
        title: 'Multi-Agent Readiness Checklist Score',
        description: 'Quick heuristic to decide whether splitting is justified.',
        language: 'python',
        code: `def should_split_multi_agent(
    tool_count: int,
    needs_parallelism: bool,
    context_bloat_high: bool,
    distinct_auth_boundaries: bool,
) -> bool:
    signals = sum([
        tool_count >= 15,
        needs_parallelism,
        context_bloat_high,
        distinct_auth_boundaries,
    ])
    return signals >= 2`
      },
      quiz: [
        {
          id: 'q-wma-1',
          question: 'Which is a strong engineering reason to split a single agent into multiple agents?',
          options: [
            'To make the architecture diagram look impressive',
            'Context isolation when heavy search/tool outputs pollute unrelated reasoning steps',
            'To guarantee zero token usage',
            'Because single agents cannot call Python functions'
          ],
          correctIndex: 1,
          explanation: 'Context isolation keeps each specialist focused on high-signal inputs with smaller toolsets.'
        },
        {
          id: 'q-wma-2',
          question: 'What is the "telephone game" failure mode in multi-agent systems?',
          options: [
            'Agents run too fast',
            'Exact facts and constraints get paraphrased away as messages pass through multiple agent boundaries',
            'Too many unit tests pass',
            'Servers run out of disk space'
          ],
          correctIndex: 1,
          explanation: 'Passing structured schemas/artifacts prevents lossy prose paraphrasing between agents.'
        }
      ],
      badgeReward: 'Topology Thinker',
      playgroundType: 'orchestration'
    },
    {
      id: 'supervisor-router-pattern',
      title: 'Supervisor, Router & Hub-and-Spoke Topologies',
      subtitle: 'Central coordinator dispatching focused specialists and synthesizing verified results',
      chapterId: 'ch-multi-agent',
      level: 'Advanced',
      estimatedMinutes: 13,
      summary:
        'In a **Supervisor (Hub-and-Spoke)** architecture, one orchestrator agent decomposes the user’s request, routes subtasks to specialist workers (SQL, Docs, Billing, Code), inspects their outputs, and produces the final cohesive response.',
      realWorldScenarioTitle: 'Unified Incident Response Coordinator',
      realWorldScenarioDescription:
        'An SRE supervisor delegated log queries to `@logs`, deploy history to `@ci`, and runbooks to `@docs`, then synthesized the root cause in one coherent timeline.',
      mentalModelAnalogy:
        'A hospital attending physician orders targeted consults from radiology, lab, and pharmacy — and integrates them into one treatment plan.',
      underTheHoodNotes: [
        'Use deterministic **routers** (or structured enum classification) when routes are simple and cheap.',
        'Give the supervisor crisp visibility into each worker’s *scope* and *expected output schema*.',
        'Guard against ping-ponging: cap total supervisor delegations per request.'
      ],
      keyTakeaways: [
        'Keep the supervisor lightweight — it plans, delegates, checks, and synthesizes.',
        'Workers stay narrow with small toolsets and isolated working memory.',
        'Always cap total supervisor routing hops to prevent infinite delegation cycles.'
      ],
      codeSample: {
        title: 'Structured Supervisor Routing Decision',
        description: 'Force the hub to pick a valid specialist or finish explicitly.',
        language: 'python',
        code: `class RouteDecision(BaseModel):
    next_agent: Literal["sql_analyst", "docs_researcher", "code_fixer", "FINISH"]
    task_brief: str
    rationale: str

def supervisor_step(state: TeamState) -> RouteDecision:
    return llm.structured_call(
        system="Delegate the smallest missing slice or choose FINISH when complete.",
        user=f"Goal: {state.goal}\\nFindings: {state.findings}",
        schema=RouteDecision,
    )`
      },
      quiz: [
        {
          id: 'q-sup-1',
          question: 'What is the main risk of an unconstrained Supervisor routing loop?',
          options: [
            'The UI becomes too dark',
            'Ping-pong delegation loops where the supervisor repeatedly calls the same workers without finishing',
            'Workers lose network drivers',
            'JSON stops supporting strings'
          ],
          correctIndex: 1,
          explanation: 'Bounded delegation counts and clear FINISH criteria prevent supervisor ping-ponging.'
        },
        {
          id: 'q-sup-2',
          question: 'When does a simple deterministic router beat an LLM Supervisor?',
          options: [
            'When incoming intents map cleanly to 1-shot specialist categories',
            'When every query requires 5 interacting specialists',
            'Never — LLMs are always cheaper',
            'Only when images are uploaded'
          ],
          correctIndex: 0,
          explanation: 'A lightweight classifier/router saves tokens and latency for straightforward single-hop routing.'
        }
      ],
      badgeReward: 'Hub Orchestrator',
      playgroundType: 'orchestration'
    },
    {
      id: 'handoffs-vs-subagents',
      title: 'Handoffs vs Agents-as-Tools (Sub-Agent Calls)',
      subtitle: 'Transferring conversation ownership vs synchronous RPC returning a summary',
      chapterId: 'ch-multi-agent',
      level: 'Advanced',
      estimatedMinutes: 13,
      summary:
        'Two fundamental delegation primitives: **Agents-as-Tools (Sub-Agents)** run a scoped task in a fresh context and return a concise result to the caller. **Handoffs** permanently transfer live conversation control to another specialist.',
      realWorldScenarioTitle: 'Double-Latency Customer Support',
      realWorldScenarioDescription:
        'A triage agent wrapped the Billing agent as a tool, forcing Billing to ask the user questions *through* Triage on every single turn. Switching to a true **Handoff** cut latency in half.',
      mentalModelAnalogy:
        'A **sub-agent call** is asking a paralegal to research a case and drop a 1-page memo on your desk. A **handoff** is transferring the phone call directly to the Billing department.',
      underTheHoodNotes: [
        'Use **sub-agents** for self-contained subtasks where the caller must retain control (search, code audit, tests).',
        'Use **handoffs** in interactive multi-turn flows where the specialist should speak directly with the user.',
        'When handing off, explicitly filter or summarize history so the receiving agent doesn’t inherit irrelevant noise.'
      ],
      keyTakeaways: [
        'Sub-agent = RPC call (fresh context, returns summary, caller stays in charge).',
        'Handoff = control transfer (specialist owns subsequent turns with the user).',
        'Most production systems combine both primitives.'
      ],
      codeSample: {
        title: 'Sub-Agent Call vs Handoff Transfer',
        description: 'Contrast returning a scoped result vs swapping active_agent.',
        language: 'python',
        code: `# Pattern A: Agent-as-Tool (Sub-Agent) — caller keeps control
def ask_researcher(question: str) -> str:
    return run_agent(researcher_agent, prompt=question, fresh_context=True)

# Pattern B: Handoff — specialist takes ownership of conversation
def handoff_to_billing(state, reason: str):
    state.active_agent = "billing_specialist"
    state.messages.append({"role": "system", "content": f"Handoff reason: {reason}"})
    return state`
      },
      quiz: [
        {
          id: 'q-hof-1',
          question: 'When should you use a Handoff instead of an Agent-as-Tool call?',
          options: [
            'When running a silent background SQL query',
            'When the specialist needs to interact directly with the user across multiple turns',
            'When you want higher latency',
            'When no tools are available'
          ],
          correctIndex: 1,
          explanation: 'Handoffs avoid double-wrapping every turn through a middleman agent during specialist conversations.'
        },
        {
          id: 'q-hof-2',
          question: 'What is a key benefit of running a sub-agent in a fresh context window?',
          options: [
            'It keeps noisy intermediate tool calls out of the parent agent’s context',
            'It disables error handling',
            'It eliminates billing completely',
            'It removes JSON validation'
          ],
          correctIndex: 0,
          explanation: 'Sub-agents absorb messy exploration locally and return only a distilled answer to the parent.'
        }
      ],
      badgeReward: 'Delegation Master',
      playgroundType: 'orchestration'
    },
    {
      id: 'pipeline-fanout-fanin',
      title: 'Sequential Pipelines & Parallel Fan-Out / Fan-In',
      subtitle: 'Cutting wall-clock latency with scatter-gather workers and structured merge barriers',
      chapterId: 'ch-multi-agent',
      level: 'Advanced',
      estimatedMinutes: 12,
      summary:
        '**Sequential pipelines** pass output A → B → C when steps depend on each other. **Fan-Out / Fan-In** runs independent specialist branches concurrently (e.g. security, performance, tests, docs) and merges them at a **barrier** once all complete.',
      realWorldScenarioTitle: 'Speeding Up PR Review From 48s to 11s',
      realWorldScenarioDescription:
        'Running security, SQL perf, style, and test-coverage reviewers in series took 48s. Fanning them out via `asyncio.gather` cut wall-clock latency to 11s — the slowest single reviewer.',
      mentalModelAnalogy:
        'A kitchen preparing a 4-course meal doesn’t wait for soup to finish before chopping salad — stations cook in parallel and plate together at the pass.',
      underTheHoodNotes: [
        'Fan-out latency equals `max(worker_latencies)`, while total tokens equal `sum(worker_tokens)`.',
        'Handle partial failures gracefully (`return_exceptions=True`) so 1 flaky branch doesn’t discard 3 good ones.',
        'Deduplicate and prioritize conflicts inside the Fan-In synthesizer using strict JSON outputs.'
      ],
      keyTakeaways: [
        'Parallelize independent read/analysis subtasks; serialize dependent writes.',
        'Always set per-branch timeouts and handle partial failures gracefully.',
        'Use a dedicated Fan-In synthesizer to deduplicate findings and resolve contradictions.'
      ],
      codeSample: {
        title: 'Async Fan-Out / Fan-In with Partial-Failure Safety',
        description: 'Run independent reviewers concurrently and merge surviving results.',
        language: 'python',
        code: `import asyncio

async def review_pr(diff: str) -> dict:
    reviewers = [security_agent, perf_agent, test_agent, api_agent]
    results = await asyncio.gather(
        *(run_with_timeout(r, diff, timeout=25) for r in reviewers),
        return_exceptions=True,
    )
    ok = [r for r in results if not isinstance(r, Exception)]
    failed = [str(r) for r in results if isinstance(r, Exception)]
    return await synthesizer_agent.merge(findings=ok, warnings=failed)`
      },
      quiz: [
        {
          id: 'q-fan-1',
          question: 'What determines the wall-clock latency of a parallel Fan-Out stage?',
          options: [
            'The sum of all workers’ runtimes',
            'The runtime of the slowest individual worker (plus merge overhead)',
            'The fastest worker only',
            'Always exactly 1 second'
          ],
          correctIndex: 1,
          explanation: 'Parallel execution hides shorter branches behind the longest running branch.'
        },
        {
          id: 'q-fan-2',
          question: 'Why pass `return_exceptions=True` (or equivalent) during Fan-Out?',
          options: [
            'To hide all bugs forever',
            'So one failing branch doesn’t crash and discard valid results from the other branches',
            'To disable timeouts',
            'To force sequential execution'
          ],
          correctIndex: 1,
          explanation: 'Partial-result tolerance makes parallel multi-agent pipelines far more resilient in production.'
        }
      ],
      badgeReward: 'Parallel Conductor',
      playgroundType: 'orchestration'
    },
    {
      id: 'stateful-graphs-checkpoints',
      title: 'Stateful Graphs, Cycles & Durable Checkpointing',
      subtitle: 'LangGraph-style nodes, conditional edges, retries & time-travel replay debugging',
      chapterId: 'ch-multi-agent',
      level: 'Advanced',
      estimatedMinutes: 14,
      summary:
        'Complex agents aren’t pure chains — they have **cycles** (try → test → fix → retry), **conditional branches**, and **durable checkpoints** saved after every node so long runs survive crashes and support time-travel replay.',
      realWorldScenarioTitle: 'Resuming a 40-Minute Migration After a Network Blip',
      realWorldScenarioDescription:
        'Without checkpointing, a transient 502 error at step 18 wiped 30 minutes of migration work. Durable graph checkpoints resumed seamlessly from node #18.',
      mentalModelAnalogy:
        'Video game auto-save checkpoints before every boss room — if a node fails, you reload the last clean snapshot instead of restarting from Level 1.',
      underTheHoodNotes: [
        'Each graph node is a pure-ish transition function: `(state) -> partial_state_update` combined via reducers.',
        'Define explicit **reducers** for list/dict fields (e.g., append messages instead of overwriting concurrent updates).',
        'Checkpoints unlock human-in-the-loop pause/resume, A/B branching from a historical step, and deterministic debugging.'
      ],
      keyTakeaways: [
        'Model agent workflows explicitly as nodes + conditional edges + shared typed state.',
        'Persist state checkpoints after every superstep for crash recovery and auditability.',
        'Use deterministic reducers when parallel nodes update the same state field.'
      ],
      codeSample: {
        title: 'Conceptual Stateful Graph with Conditional Cycle',
        description: 'Route back to fix on test failure, or stop cleanly when passing.',
        language: 'python',
        code: `graph = StateGraph(DevState)
graph.add_node("plan", plan_node)
graph.add_node("code", code_node)
graph.add_node("test", test_node)
graph.add_edge("plan", "code")
graph.add_edge("code", "test")
graph.add_conditional_edges(
    "test",
    lambda s: "END" if s.tests_passed or s.attempts >= 3 else "code",
    {"END": END, "code": "code"},
)
app = graph.compile(checkpointer=PostgresSaver())`
      },
      quiz: [
        {
          id: 'q-grp-1',
          question: 'Why do stateful graphs need reducers on shared list/dict fields?',
          options: [
            'To shrink font sizes',
            'To safely combine updates (e.g. append) when multiple parallel nodes return partial state updates',
            'To remove type safety',
            'To bypass JSON serialization'
          ],
          correctIndex: 1,
          explanation: 'Reducers prevent parallel nodes from silently overwriting each other’s state updates.'
        },
        {
          id: 'q-grp-2',
          question: 'What superpower does persisting a checkpoint after every graph node provide?',
          options: [
            'Zero API charges',
            'Crash recovery, async HITL pause/resume, and time-travel replay debugging',
            'Automatic fine-tuning',
            'Unlimited context windows'
          ],
          correctIndex: 1,
          explanation: 'Durable snapshots make long-running agents reliable, interruptible, and inspectable.'
        }
      ],
      badgeReward: 'Graph Engineer',
      playgroundType: 'orchestration'
    }
  ]
};
