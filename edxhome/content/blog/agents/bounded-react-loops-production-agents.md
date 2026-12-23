---
title: "Bounded ReAct Loops & Tool Contracts for Production AI Agents"
category: "Agents"
date: "2026-12-23"
readTime: "7 min read"
excerpt: "Design reliable AI agents with strict max_steps budgets, duplicate tool-call circuit breakers, and actionable error hints that let LLMs self-correct."
subdomainUrl: "https://agents.edxpro.in"
tags: ["agents", "react", "mcp", "swarms"]
---

## The Core Mental Model: An Agent Is a Feedback Loop With a Budget

There is a crucial architectural difference between a deterministic workflow and an autonomous AI agent. In a workflow, your application code owns the control flow: step A always runs before step B, and the developer decides upfront when execution stops. In an agent, the language model participates in control flow. Using the **ReAct (Reasoning + Acting)** pattern, the model examines the goal, emits a reasoning trace, chooses a tool call, reads the real environment output as an observation, and decides whether to take another action or return a final answer.

That flexibility is precisely what makes agents useful for open-ended tasks like debugging failing tests, triaging production incidents, or synthesizing research across multiple sources. It is also what makes them risky in production. Unlike a classic `for` loop over a fixed array, an agent loop depends on a probabilistic model deciding when it is finished. If an external API returns a confusing error message, a search query yields ambiguous results, or a staging service times out intermittently, the model can happily keep trying variations forever.

The right mental model for production agents is **bounded autonomy**. Every loop should behave like a contractor working under an explicit contract: a clear list of approved tools (the Agent-Computer Interface), a hard ceiling on iterations, a wall-clock timeout, a spend budget in dollars or tokens, and a circuit breaker that halts execution if the agent repeats itself without making progress. Just as importantly, when a budget runs out, the runtime should gracefully summarize what was learned and what blocked completion rather than throwing an unhandled exception that discards every observation gathered so far.

## A Realistic Production Scenario: The Overnight Retry Storm

Imagine an internal engineering assistant wired to a repository, a shell runner, and a test suite. Its goal is straightforward: inspect a failing pull request, fix the broken code, and confirm that the tests pass. One evening, a developer merged a change that triggered a flaky integration test in CI—a test that failed because an external sandbox rate-limited requests after ten calls per minute.

Without a bounded budget or loop detector, the agent entered a classic oscillation cycle. On turn one, it ran `pytest` and saw a timeout error. On turn two, it guessed the issue was a typo in a helper function, edited a line, and re-ran `pytest`. Because the sandbox briefly recovered, the test passed once—Wait, then on a follow-up lint check, the agent reverted the line and re-ran `pytest` again. Over the next several hours, it bounced back and forth across identical tool calls, accumulating an enormous conversation history that grew more expensive on every single iteration because stateless LLM APIs re-bill prior messages and tool observations on every turn.

By morning, the team woke up to a massive token bill and a noisy pull request full of pointless whitespace commits. The root cause was not a "bad model." It was a runtime missing three basic engineering guardrails: a `max_steps` limit, a duplicate-call circuit breaker, and structured tool outputs that distinguish transient infrastructure errors from code bugs.

## Before and After: Hardening the Agent Loop and Tool Contract

Below is the difference between a naive demo loop and a production-ready bounded loop paired with an actionable tool contract.

```python
# Before: unbounded loop with opaque tool errors
def run_agent_naive(goal: str, tools: dict) -> str:
    messages = [{"role": "user", "content": goal}]
    while True:
        reply = llm.chat(messages, tools=tools)
        if not reply.tool_calls:
            return reply.content
        for tc in reply.tool_calls:
            # Crashes loop on exception, or returns bare "Error 400"
            obs = tools[tc.name](**tc.args)
            messages.append(tool_msg(tc.id, obs))

# After: multi-guard budget, duplicate circuit breaker, and graceful stop
class AgentBudget:
    def __init__(self, max_steps: int = 12, max_usd: float = 0.75):
        self.max_steps = max_steps
        self.max_usd = max_usd
        self.steps = 0
        self.spent_usd = 0.0
        self.seen_calls: dict[str, int] = {}

    def check(self, name: str, args_json: str) -> str | None:
        self.steps += 1
        if self.steps > self.max_steps:
            return "Budget exceeded: max_steps reached."
        if self.spent_usd > self.max_usd:
            return "Budget exceeded: USD spend cap reached."
        signature = f"{name}:{args_json}"
        self.seen_calls[signature] = self.seen_calls.get(signature, 0) + 1
        if self.seen_calls[signature] >= 3:
            return f"Loop detected: {name} called 3 times with identical arguments."
        return None
```

Look closely at what happens when `budget.check(...)` returns a stop reason. Instead of crashing the worker thread, the orchestrator sends one final tool-free prompt asking the model to summarize verified facts, completed steps, and the exact blocker. That single design choice preserves auditability for humans and prevents wasted work.

On the tool side, treat schemas and error messages as the agent's user interface. If a calendar tool expects an ISO-8601 date and receives `"next Tuesday"`, returning `Error 400` forces the model to guess. Returning `{"error": "invalid_date", "hint": "Pass YYYY-MM-DD, for example 2026-12-29."}` lets the model self-correct cleanly on the very next turn without burning extra iterations.

## Common Pitfalls and Debugging Strategies

**1. Dumping huge raw payloads into the observation stream.** A single 200KB build log or raw JSON dump placed in message #4 gets re-sent on turns #5 through #12. Not only does this inflate cost dramatically, it also triggers context rot where the model misses the single important error line buried in the noise. Offload oversized tool outputs to an artifact store and return only head/tail excerpts plus the artifact identifier.

**2. Allowing the LLM to supply trusted security parameters.** Never expose `tenant_id`, `user_role`, or `approved_by` as writable arguments inside a tool schema. Always inject identity and authorization scopes server-side from the authenticated session so indirect prompt injection cannot trick the agent into crossing tenant boundaries.

**3. Debugging without nested trajectory traces.** Print-statement debugging collapses the moment an agent calls multiple tools or delegates to sub-agents. Instrument each run as a trace tree (`agent_run -> turn -> llm_call -> tool_call`) recording model name, input/output tokens, latency, and exact tool errors. When a run hits `max_steps`, inspecting the span tree reveals within seconds whether the model misunderstood a schema, received ambiguous data, or hit a slow external dependency.

**4. Over-agentifying deterministic steps.** Not every problem deserves a ReAct loop. If you already know the exact sequence—extract structured JSON, validate against a schema, insert into Postgres—a deterministic workflow is cheaper, faster, and far more predictable.

## Comparison: Naive Demo Loop vs. Production Bounded Agent

| Dimension | Naive Demo Loop | Production Bounded Agent | Operational Impact |
| --- | --- | --- | --- |
| Loop termination | `while True` until model stops | `max_steps`, wall-clock timeout, and USD cap | Prevents runaway overnight API bills |
| Stuck-call handling | Retries indefinitely | Hash `(tool, args)` and break at `>= 3` repeats | Stops tool oscillations automatically |
| Tool error format | Uncaught exception or bare `"Error 400"` | Structured JSON with explicit `hint` field | Enables first-try LLM self-correction |
| Large tool outputs | Pasted verbatim into chat history | Truncated head/tail + `artifact_id` pointer | Cuts token cost and reduces context rot |
| Budget exhaustion | Throws crash, discards progress | Tool-free final summary of findings & blockers | Preserves work for human follow-up |

## Explore Interactive Agent & Swarm Labs

To step through a live ReAct loop simulator, test memory compaction trade-offs, and explore MCP, multi-agent topologies, and git-worktree swarms, visit the **[AI Agents & Swarms Studio](https://agents.edxpro.in)** on edxpro.in.

## Frequently Asked Questions

**What is a sensible starting value for `max_steps`?**
For focused support or lookup agents, start around `6–8` steps. For open-ended coding or research tasks, `12–20` steps is typically enough. Measure your actual step distribution on golden evaluation tasks and tighten the cap just above the healthy p95 so outliers fail fast.

**Should I check duplicate tool calls strictly by string equality?**
Serialize arguments with canonical sorted keys (e.g., `json.dumps(args, sort_keys=True)`) before hashing or building the signature. Otherwise, `{"a": 1, "b": 2}` and `{"b": 2, "a": 1}` look like different calls and slip past your circuit breaker.

**How do I handle high-risk tools like sending emails or issuing refunds?**
Separate tool safety from loop safety. Classify tools by blast radius: allow read-only lookups automatically, log reversible internal writes, and pause the run with a durable checkpoint requiring explicit Human-in-the-Loop approval before executing irreversible external actions.
