---
title: "Multi-Agent Systems: Fan-Out/Fan-In, Handoffs & Measuring pass@k vs. pass^k"
category: "Agents"
date: "2027-01-01"
readTime: "8 min read"
excerpt: "Design reliable multi-agent topologies using Sub-Agent RPC vs. Handoffs, parallel Fan-Out/Fan-In barriers, git worktree isolation, and pass^k production evaluations."
subdomainUrl: "https://agents.edxpro.in"
tags: ["agents", "multi-agent", "evals", "architecture", "ai-engineering"]
---

## The Core Mental Model: Escalate From Workflow -> Single Agent -> Swarm

The biggest trap in AI engineering is jumping straight to a five-agent "swarm" before proving a deterministic workflow—or a single well-prompted agent with clean tools—cannot solve the task. Every extra agent hop multiplies **token cost**, **wall-clock latency**, and **compounding failure probability** (if each agent succeeds 90% of the time across a 4-hop chain, end-to-end reliability drops to `0.9⁴ ≈ 65.6%`!).

Reach for multi-agent orchestration strictly when **context isolation**, **parallelism**, or **distinct tool permissions** genuinely require separate workers—and choose the right topology deliberately:
1. **Sub-Agent RPC (Manager -> Worker):** The coordinator delegates a scoped subtask to a specialist (for example, *Researcher* or *SQL Analyst*), waits for a structured JSON summary, and keeps owning the user conversation.
2. **Handoff (Peer -> Peer Transfer):** One agent permanently transfers control of the conversation to another specialist (for example, *Triage* hands off to *Billing Refund Agent* along with scoped context).
3. **Fan-Out / Barrier / Fan-In:** A coordinator spawns *N* independent specialists concurrently (reviewing security, performance, and tests simultaneously), waits at a synchronization **barrier**, and synthesizes their concise structured reports in one final turn.

## A Realistic Production Scenario: The Chatty Swarm That Burned $40 Per Run

Consider an automated PR-review assistant built as a conversational multi-agent debate loop where *Architect*, *Security*, *Tester*, and *Writer* passed full 15,000-token message histories back and forth in free-form prose. Not only did reviews take over **90 seconds** and burn thousands of redundant tokens—one agent occasionally argued in circles with another until hitting max turns!

Evaluating the system also revealed a deceptive metric mistake: the team celebrated **`pass@3 = 96%`** (it succeeded at least once in 3 tries!)—yet in production, customers only run a review **once** and expect consistency every time (**`pass^3`**).

Replacing the free-form debate with a clean **Fan-Out / Fan-In** architecture—spawning 3 parallel read-only reviewers with isolated context windows, returning compact typed JSON findings (<1 KB each) to one deterministic synthesizer, and gating releases on **`pass^k`** reliability—slashed latency by **3×**, cut token spend by **65%**, and made review consistency dramatically higher.

## Before and After: Serial Chatty Debate vs. Parallel Fan-Out / Fan-In With Timeout

Notice how `asyncio.gather` / `TaskGroup` runs specialists concurrently with bounded context isolation and strict failure tolerance.

```python
# Before: sequential shared-history ping-pong (slow, bloated, circular risk!)
research = await researcher_agent.run(full_history)
security = await security_agent.run(full_history + [research])
perf     = await perf_agent.run(full_history + [research, security])
final    = await writer_agent.run(full_history + [research, security, perf])

# After: isolated parallel Fan-Out -> Barrier -> Structured Fan-In Synthesis
import asyncio
from pydantic import BaseModel

class Finding(BaseModel):
    severity: str
    summary: str
    file_path: str

async def review_pr_parallel(diff_text: str) -> str:
    async with asyncio.timeout(30.0):
        results = await asyncio.gather(
            run_specialist("security", diff_text),
            run_specialist("performance", diff_text),
            run_specialist("tests", diff_text),
            return_exceptions=True,
        )

    # Filter out individual specialist timeouts gracefully without crashing the run
    findings = [r for r in results if isinstance(r, list)]
    return await synthesize_report(findings)
```

Notice how each specialist receives **only the minimal task payload** (`diff_text`)—never the entire bloated parent conversation! That keeps every worker's attention sharp and costs low.

## Common Pitfalls and Debugging Tips

**1. Confusing `pass@k` with `pass^k` during evaluations.**
- **`pass@k`** measures *"did at least **1** out of `k` attempts succeed?"* (great for creative brainstorming or code search where a human picks the best answer).
- **`pass^k`** measures *"did **ALL** `k` out of `k` attempts succeed consistently?"* (mandatory for autonomous production workflows, billing actions, and customer support!).

**2. Letting parallel coding agents edit the exact same directory.** Two autonomous coding agents modifying files in the same working copy overwrite each other's changes immediately and break builds. Give each parallel coding agent its own isolated **`git worktree`** (or separate branch/container), run tests per worktree, and merge cleanly afterward.

**3. Spawning unbounded worker fan-outs on huge lists.** Launching 50 parallel LLM workers simultaneously triggers instant `429` rate limits and spikes cloud bills. Cap concurrency with **wave-based worker limits** (via `asyncio.Semaphore(5)`) so work flows smoothly within provider quotas.

**4. Passing raw multi-megabyte tool blobs back through the coordinator.** When a sub-agent fetches a giant log file or HTML dump, save the raw blob externally and return a compact **summary + `artifact_id`** pointer rather than stuffing 80 KB into the parent agent's context window.

**5. Missing distributed trace hierarchy across nested agents.** Without linked OpenTelemetry spans (`trace -> agent_turn -> sub_agent -> llm_call -> tool_call`), debugging why a swarm produced a weird conclusion is impossible. Tag every nested call with a shared `trace_id` and `parent_agent_id`.

## Comparison: Multi-Agent Topology Selection Guide

| Topology | Control Flow | Best Use Case | Primary Risk |
| --- | --- | --- | --- |
| Single Agent + Tools | 1 bounded loop | Most everyday tasks | Context bloat if too many tools |
| Sub-Agent RPC | Parent delegates & stays in charge | Specialized read-only lookup | Added latency per hop |
| Handoff | Full ownership transfer | Domain routing (Billing vs. Tech) | Lost context on sloppy handoff |
| Fan-Out / Fan-In | Parallel specialists -> barrier | Code review, research synthesis | Rate limits without semaphore cap |

## Measuring What Matters Before Scaling Up

Before adding a third or fourth agent to your graph, benchmark your single-agent baseline on 30–50 realistic golden tasks measuring three metrics: **`pass^3` consistency**, **median & p95 latency**, and **total cost per solved task**. Only keep an added specialist agent if it *measurably improves* reliability or speed enough to justify the extra complexity and orchestration overhead.

## Master Multi-Agent Swarms & Evals Hands-On

To explore interactive Fan-Out/Fan-In barrier diagrams, Sub-Agent RPC vs. Handoff flows, `git worktree` parallel isolation, `pass@k` vs. `pass^k` calculators, and OTel span trees, visit the **[AI Agents & Swarms Studio](https://agents.edxpro.in)** on edxpro.in.

## Frequently Asked Questions

**Why does `pass^k` matter so much more than `pass@k` for customer-facing agents?**
If an agent has a 90% single-run success rate, `pass@3` looks impressive (`99.9%` chance at least one try works!), yet **`pass^3` is only `72.9%`**—meaning over a quarter of users hitting it three times experience a failure! Production reliability demands high `pass^k`.

**When should I use a deterministic workflow (DAG) instead of an autonomous agent loop?**
Anytime the step sequence is already known and predictable—for example, *fetch invoice -> extract fields -> validate schema -> save row*. Deterministic DAGs are cheaper, faster, easier to test, and never wander off-script.

**How should sub-agents report errors back to the coordinator?**
Return structured JSON error objects (`{"ok": false, "error_type": "timeout", "retryable": true, "hint": "..."}`) rather than crashing the whole coordinator run—letting the parent agent retry once, fall back, or summarize clearly which branch was unavailable.
