import { Chapter } from '../types';

export const ch1Foundations: Chapter = {
  id: 'ch-agent-foundations',
  number: 1,
  title: 'Agent Foundations & Core Loops',
  subtitle: 'Workflows vs agents, ReAct loops, tool contracts, stop conditions & typed state',
  description:
    'Start from first principles: know when a deterministic workflow beats an agent, trace the ReAct Thought→Action→Observation loop, craft crisp Agent-Computer Interface (ACI) tool schemas, and enforce hard loop budgets.',
  level: 'Beginner',
  iconName: 'Bot',
  color: '#10b981',
  gradient: 'from-emerald-500 to-teal-600',
  topics: [
    {
      id: 'workflow-vs-agent',
      title: 'Workflows vs Autonomous Agents',
      subtitle: 'When deterministic DAGs beat LLM-directed control loops — and when to graduate',
      chapterId: 'ch-agent-foundations',
      level: 'Beginner',
      estimatedMinutes: 10,
      summary:
        'A **workflow** follows predefined code paths orchestrated by developers (chaining, routing, parallelizing). An **agent** lets the LLM dynamically decide its own next step, which tools to call, and when the job is finished based on live feedback.',
      realWorldScenarioTitle: 'Over-Agentifying a Simple Invoice Parser',
      realWorldScenarioDescription:
        'A team built an autonomous 5-step agent just to extract PDF invoice fields and save them to Postgres. Latency jumped 6x and cost 10x with lower accuracy than a 3-step deterministic pipeline.',
      mentalModelAnalogy:
        'A **workflow** is a train on steel tracks — fast, cheap, predictable, and safe. An **agent** is a taxi driver navigating traffic — flexible for open-ended destinations, but you pay per mile and need guardrails.',
      underTheHoodNotes: [
        'Use deterministic workflows whenever the sequence of steps is known upfront (ETL, classification, structured extraction).',
        'Use agents when the problem requires open-ended exploration: debugging failing tests, researching unknowns, or iterative UI repair.',
        'Production systems are usually **hybrid**: a deterministic outer pipeline with a bounded agent inside the ambiguous step.'
      ],
      keyTakeaways: [
        'Start with the simplest solution: single prompt -> workflow -> single agent -> multi-agent swarm.',
        'Agents trade predictability and token cost for adaptability.',
        'Every agent step adds latency and compounding error probability.'
      ],
      codeSample: {
        title: 'Deterministic Workflow vs Bounded Agent Loop',
        description: 'Contrast a fixed pipeline with an LLM-directed tool loop.',
        language: 'python',
        code: `# Workflow: fixed control flow
def invoice_workflow(pdf_text: str) -> dict:
    fields = llm_extract_json(pdf_text, schema=Invoice)
    validate_totals(fields)
    return db.insert_invoice(fields)

# Agent: LLM chooses the next tool until done
def research_agent(goal: str, max_steps: int = 8) -> str:
    messages = [{"role": "user", "content": goal}]
    for _ in range(max_steps):
        reply = llm.chat(messages, tools=TOOLS)
        if not reply.tool_calls:
            return reply.content
        for call in reply.tool_calls:
            obs = execute_tool(call.name, call.args)
            messages.append(tool_message(call.id, obs))
    raise RuntimeError("Agent hit max_steps budget")`
      },
      quiz: [
        {
          id: 'q-wva-1',
          question: 'When is a deterministic workflow preferred over an autonomous agent?',
          options: [
            'When the task steps are known and fixed in advance',
            'Whenever the user prompt is longer than 10 words',
            'Only when using open-weights models',
            'When you want higher latency'
          ],
          correctIndex: 0,
          explanation: 'Workflows offer lower cost, lower latency, and predictable execution when control flow is known upfront.'
        },
        {
          id: 'q-wva-2',
          question: 'What defines an AI agent compared to a standard LLM call?',
          options: [
            'Using a bigger context window',
            'The LLM dynamically directs its own loop, tool calls, and stopping decision using environment feedback',
            'Always running multiple models in parallel',
            'Fine-tuning the model weights on every request'
          ],
          correctIndex: 1,
          explanation: 'Autonomy comes from the feedback loop where observations guide the model’s next action.'
        }
      ],
      badgeReward: 'Loop Architect',
      playgroundType: 'react'
    },
    {
      id: 'react-loop-internals',
      title: 'The ReAct Loop: Thought, Action & Observation',
      subtitle: 'Inside the while-loop powering modern coding, research, and ops agents',
      chapterId: 'ch-agent-foundations',
      level: 'Beginner',
      estimatedMinutes: 12,
      summary:
        '**ReAct** (Reasoning + Acting) interleaves brief reasoning traces (**Thought**), structured tool invocations (**Action**), and real-world outputs (**Observation**) inside a single iterative loop until the model emits a final answer.',
      realWorldScenarioTitle: 'The Agent That Answered Without Checking',
      realWorldScenarioDescription:
        'Without interleaving tool observations, a support bot hallucinated order status from memory instead of noticing the database call had returned HTTP 404.',
      mentalModelAnalogy:
        'Think of a mechanic fixing a car: inspect (Thought), plug in the OBD scanner (Action), read the fault code (Observation), then pick the right wrench.',
      underTheHoodNotes: [
        'Modern native tool-calling APIs pass `tool_calls` and `role: "tool"` messages instead of brittle regex text parsing (`Action: ...`).',
        'Each iteration appends the new assistant message and tool results, so prompt tokens grow across turns unless compacted.',
        'Reasoning models can think privately before emitting the next tool call, improving multi-step accuracy.'
      ],
      keyTakeaways: [
        'Ground every claim in tool observations appended to the message history.',
        'Use native structured tool calling rather than regex parsing raw text.',
        'Track step count, elapsed time, and cumulative tokens on every loop iteration.'
      ],
      codeSample: {
        title: 'Minimal Production ReAct Loop',
        description: 'Clean loop with native tool_calls and structured tool observations.',
        language: 'python',
        code: `def run_react(goal: str, tools: dict, max_steps: int = 10) -> str:
    messages = [
        {"role": "system", "content": "Think carefully. Use tools to verify facts."},
        {"role": "user", "content": goal},
    ]
    for step in range(1, max_steps + 1):
        resp = client.chat.completions.create(
            model="gpt-4.1",
            messages=messages,
            tools=[t.schema for t in tools.values()],
        )
        msg = resp.choices[0].message
        messages.append(msg)
        if not msg.tool_calls:
            return msg.content or ""
        for tc in msg.tool_calls:
            fn = tools[tc.function.name]
            result = fn.safe_invoke(tc.function.arguments)
            messages.append({
                "role": "tool",
                "tool_call_id": tc.id,
                "content": json.dumps(result),
            })
    return "Stopped: reached step limit."`
      },
      quiz: [
        {
          id: 'q-react-1',
          question: 'Why should production ReAct loops prefer native tool_calls over regex text parsing?',
          options: [
            'Regex parsing is illegal in Python',
            'Native tool_calls provide schema-constrained arguments and reliable call IDs for pairing observations',
            'Native tool_calls remove the need for observations',
            'Regex makes models refuse all questions'
          ],
          correctIndex: 1,
          explanation: 'Native tool calling pairs structured arguments with `tool_call_id` cleanly and avoids brittle parsing failures.'
        },
        {
          id: 'q-react-2',
          question: 'What happens to input token count as a ReAct loop progresses through more turns?',
          options: [
            'It stays constant at zero',
            'It shrinks automatically',
            'It grows because prior messages and tool observations are re-sent each turn',
            'Only output tokens are billed'
          ],
          correctIndex: 2,
          explanation: 'Stateless LLM APIs require resending history unless you compact or summarize older observations.'
        }
      ],
      badgeReward: 'ReAct Runner',
      playgroundType: 'react'
    },
    {
      id: 'tool-calling-contracts',
      title: 'Tool Design, Schemas & Error Recovery',
      subtitle: 'Crafting Agent-Computer Interfaces (ACI) that models call accurately on the first try',
      chapterId: 'ch-agent-foundations',
      level: 'Beginner',
      estimatedMinutes: 14,
      summary:
        'Your tools are the agent’s **UI**. Just as humans struggle with confusing APIs, LLMs misuse vague tool names, nested schemas, and opaque stack traces. Great **ACI design** uses crisp descriptions, strict enums, and actionable error messages.',
      realWorldScenarioTitle: 'The 400 Error Retry Storm',
      realWorldScenarioDescription:
        'A calendar tool returned `Error 400` when given `"next Tuesday"` instead of ISO-8601 dates. The agent retried 9 times. Changing the error to `"Use YYYY-MM-DD, e.g. 2026-12-29"` fixed it on try #2.',
      mentalModelAnalogy:
        'Design tools like foolproof cockpit switches — clear labels, guard caps, and readable indicator lights instead of raw circuit diagrams.',
      underTheHoodNotes: [
        'Use absolute paths, explicit units (`amount_cents` vs `amount_usd`), and `Literal` enums to eliminate ambiguous arguments.',
        'Return compact, relevant snippets instead of dumping 100KB raw API responses.',
        'Wrap tool execution in `try/except` and return `{"error": "...", "hint": "..."}` so the agent can self-correct.'
      ],
      keyTakeaways: [
        'Spend as much care on tool docstrings and schemas as on system prompts.',
        'Make invalid states unrepresentable with strict JSON Schema / Pydantic types.',
        'Never crash the whole agent loop on a single recoverable tool error.'
      ],
      codeSample: {
        title: 'ACI-Friendly Tool Definition with Actionable Errors',
        description: 'Return structured recovery hints rather than raw exceptions.',
        language: 'python',
        code: `def search_orders(
    customer_email: str,
    status: Literal["pending", "paid", "failed", "refunded"] = "paid",
    limit: int = 10,
) -> dict:
    """List recent orders for a customer email.
    Returns up to \`limit\` (1..25) orders sorted newest first.
    """
    if not (1 <= limit <= 25):
        return {
            "error": "limit out of range",
            "hint": "Pass an integer between 1 and 25."
        }
    rows = db.query_orders(email=customer_email, status=status, limit=limit)
    if not rows:
        return {"orders": [], "hint": f"No '{status}' orders found; try another status."}
    return {"orders": [r.to_compact_dict() for r in rows]}`
      },
      quiz: [
        {
          id: 'q-aci-1',
          question: 'What is the best thing a tool should return when the LLM passes an invalid date format?',
          options: [
            'Raise an unhandled exception that crashes the server',
            'Return an empty string',
            'Return a structured error message stating the expected format and an example',
            'Silently guess today’s date'
          ],
          correctIndex: 2,
          explanation: 'Actionable error feedback enables the agent to fix its arguments on the very next turn.'
        },
        {
          id: 'q-aci-2',
          question: 'Why should tools return compact summaries rather than raw 100KB payloads?',
          options: [
            'JSON cannot hold more than 1KB',
            'Huge raw outputs waste tokens, dilute attention, and trigger context-limit errors',
            'It improves GPU clock speed',
            'Tool schemas disallow arrays'
          ],
          correctIndex: 1,
          explanation: 'Clean, concise observations keep the agent focused and reduce token spend across every subsequent turn.'
        }
      ],
      badgeReward: 'ACI Designer',
      playgroundType: 'react'
    },
    {
      id: 'agent-stop-conditions',
      title: 'Termination, Budgets & Infinite-Loop Guards',
      subtitle: 'Preventing runaway API bills with step caps, stuck-call detectors & circuit breakers',
      chapterId: 'ch-agent-foundations',
      level: 'Beginner',
      estimatedMinutes: 11,
      summary:
        'An unbounded `while True:` agent loop is a credit-card vulnerability. Production agents enforce **multi-dimensional budgets**: max steps, max wall-clock time, max USD/token spend, and duplicate tool-call circuit breakers.',
      realWorldScenarioTitle: 'The $420 Overnight Retry Loop',
      realWorldScenarioDescription:
        'A coding agent kept running `pytest` and editing whitespace back and forth for 4 hours while a staging test was flaky, burning $420 in tokens before anyone noticed.',
      mentalModelAnalogy:
        'Like a microwave timer plus a thermal fuse — normal completion stops it cleanly, and hard limits cut power if anything goes sideways.',
      underTheHoodNotes: [
        'Hash `(tool_name, canonical_json_args)`: if the exact same call happens 2–3 times with the same error, inject a nudge or stop.',
        'Reserve a graceful final step: when `step == max_steps`, ask the model to summarize progress and blockers without calling tools.',
        'Track cumulative token cost in USD across sub-agents too, not just the root loop.'
      ],
      keyTakeaways: [
        'Always cap steps, wall-clock seconds, AND total token cost.',
        'Detect repeated identical tool calls to break oscillations early.',
        'Return a useful partial summary when a budget expires rather than throwing away work.'
      ],
      codeSample: {
        title: 'Multi-Guard Budget & Stuck-Loop Detector',
        description: 'Enforce cost, step, and duplicate-action limits in one class.',
        language: 'python',
        code: `class AgentBudget:
    def __init__(self, max_steps: int = 12, max_usd: float = 0.75):
        self.max_steps = max_steps
        self.max_usd = max_usd
        self.steps = 0
        self.spent_usd = 0.0
        self.seen_calls: dict[str, int] = {}

    def check_call(self, name: str, args_json: str) -> str | None:
        self.steps += 1
        if self.steps > self.max_steps:
            return "Exceeded max_steps budget."
        if self.spent_usd > self.max_usd:
            return "Exceeded USD spend cap."
        key = f"{name}:{args_json}"
        self.seen_calls[key] = self.seen_calls.get(key, 0) + 1
        if self.seen_calls[key] >= 3:
            return f"Loop detected: repeated {name} 3 times with identical args."
        return None`
      },
      quiz: [
        {
          id: 'q-stop-1',
          question: 'What is a practical way to detect an agent stuck in a tool-calling loop?',
          options: [
            'Lower the font size',
            'Hash (tool_name, canonical_args) and trip a circuit breaker after repeated identical calls',
            'Increase temperature to 2.0',
            'Disable logging'
          ],
          correctIndex: 1,
          explanation: 'Tracking repeated identical `(tool, args)` signatures catches stuck oscillations reliably.'
        },
        {
          id: 'q-stop-2',
          question: 'What should happen when an agent hits its `max_steps` limit?',
          options: [
            'Immediately delete the database',
            'Restart the loop from step 0 forever',
            'Stop tool calling and emit a concise partial report with blockers and next steps',
            'Hide the failure from the user'
          ],
          correctIndex: 2,
          explanation: 'Graceful degradation preserves the work done so far and lets a human or outer system resume.'
        }
      ],
      badgeReward: 'Safety Governor',
      playgroundType: 'react'
    },
    {
      id: 'structured-agent-state',
      title: 'Explicit State Machines & Scratchpads',
      subtitle: 'Why typed state objects beat relying on fragile prose chat history alone',
      chapterId: 'ch-agent-foundations',
      level: 'Beginner',
      estimatedMinutes: 12,
      summary:
        'Chat history is great for conversation, but terrible as the sole database for complex tasks. Production agents maintain an **explicit typed state** (goal, plan, verified facts, artifacts, errors, status) updated deterministically alongside messages.',
      realWorldScenarioTitle: 'The Agent That Forgot What It Already Tried',
      realWorldScenarioDescription:
        'After 20 turns of debugging, an agent forgot it had already ruled out a DNS issue and re-ran the same slow diagnostics because the conclusion was buried inside a verbose log message.',
      mentalModelAnalogy:
        'Chat history is a whiteboard full of scribbled notes; **typed state** is the structured cockpit dashboard showing exact altitude, fuel, and completed checklist items.',
      underTheHoodNotes: [
        'Keep `messages` for conversational continuity and `state` (Pydantic/TypedDict/Zod) for durable facts and routing flags.',
        'Explicit state makes retries, resuming after crashes, and UI progress indicators trivial.',
        'Never let the LLM overwrite immutable fields like `tenant_id`, `user_role`, or `approved_by`.'
      ],
      keyTakeaways: [
        'Model agent progress with explicit typed fields (`plan`, `findings`, `artifacts`, `status`).',
        'Separate untrusted LLM-writable scratchpad fields from trusted server-managed fields.',
        'Explicit state unlocks clean debugging, replay, and UI rendering.'
      ],
      codeSample: {
        title: 'Typed Agent State with Trusted vs Writable Fields',
        description: 'Define clear state boundaries using Python dataclasses/Pydantic.',
        language: 'python',
        code: `from pydantic import BaseModel, Field
from typing import Literal

class AgentState(BaseModel):
    # Trusted (server-managed, never mutated by LLM tools)
    run_id: str
    tenant_id: str
    max_steps: int = 12

    # Structured workflow scratchpad
    status: Literal["planning", "acting", "awaiting_hitl", "done", "failed"] = "planning"
    plan: list[str] = Field(default_factory=list)
    verified_facts: list[str] = Field(default_factory=list)
    artifacts: dict[str, str] = Field(default_factory=dict)  # id -> URI
    error_log: list[str] = Field(default_factory=list)`
      },
      quiz: [
        {
          id: 'q-state-1',
          question: 'Why shouldn’t chat message history be the only state store for a complex agent?',
          options: [
            'LLMs cannot read JSON',
            'Critical facts, completed steps, and flags get buried in prose and lost during compaction',
            'Message arrays only support 3 items',
            'Databases are slower than prompts'
          ],
          correctIndex: 1,
          explanation: 'Typed state keeps critical workflow data explicit, inspectable, and safe across restarts and compaction.'
        },
        {
          id: 'q-state-2',
          question: 'Which field should remain strictly server-managed rather than writable by LLM tool args?',
          options: ['plan', 'verified_facts', 'tenant_id', 'notes'],
          correctIndex: 2,
          explanation: 'Security-sensitive fields like `tenant_id` and auth scopes must always be injected by trusted backend code.'
        }
      ],
      badgeReward: 'State Architect',
      playgroundType: 'react'
    }
  ]
};
