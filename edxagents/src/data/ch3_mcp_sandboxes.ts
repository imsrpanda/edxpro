import { Chapter } from '../types';

export const ch3McpSandboxes: Chapter = {
  id: 'ch-mcp-sandboxes',
  number: 3,
  title: 'Protocols, MCP & Sandboxed Execution',
  subtitle: 'Model Context Protocol, Streamable HTTP, code-action sandboxes & A2A interop',
  description:
    'Connect agents to the real world safely using open standards: build and secure MCP servers, understand stdio vs Streamable HTTP transports, execute agent-written code in isolated sandboxes, and interoperate via Agent-to-Agent (A2A).',
  level: 'Intermediate',
  iconName: 'Plug',
  color: '#f59e0b',
  gradient: 'from-amber-500 to-orange-600',
  topics: [
    {
      id: 'mcp-architecture',
      title: 'Model Context Protocol (MCP): Hosts, Clients & Servers',
      subtitle: 'The USB-C standard turning N×M custom tool integrations into N+M',
      chapterId: 'ch-mcp-sandboxes',
      level: 'Intermediate',
      estimatedMinutes: 13,
      summary:
        '**MCP** standardizes how AI apps (**Hosts**) connect via **MCP Clients** to external **MCP Servers** using JSON-RPC 2.0. Each server exposes **Tools** (executable actions), **Resources** (readable data), and **Prompts** (reusable templates).',
      realWorldScenarioTitle: 'Rewriting the Same Jira Connector 5 Times',
      realWorldScenarioDescription:
        'An org had separate custom Jira adapters for its IDE assistant, Slack bot, CLI agent, and eval runner. One MCP server unified all four clients overnight.',
      mentalModelAnalogy:
        'MCP is **USB-C for AI tools**: build a tool adapter once as an MCP server and plug it into any MCP-compatible host.',
      underTheHoodNotes: [
        '**Host**: the user-facing app (IDE, chat UI, agent runtime). **Client**: 1:1 session connector inside the host. **Server**: process exposing capabilities.',
        'Core capability primitives: `tools/list` + `tools/call`, `resources/list` + `resources/read`, and `prompts/get`.',
        'Don’t blindly load 200 MCP tools into context at once — use progressive discovery or scoped server sets.'
      ],
      keyTakeaways: [
        'MCP turns N×M glue code into N+M reusable capability servers.',
        'Distinguish Tools (side-effect actions) from Resources (read-only context).',
        'Curate active MCP tools carefully to avoid bloating the model’s tool picker.'
      ],
      codeSample: {
        title: 'Minimal MCP Server Exposing a Tool & Resource',
        description: 'Define typed MCP capabilities with FastMCP in Python.',
        language: 'python',
        code: `from mcp.server.fastmcp import FastMCP

mcp = FastMCP("orders-service")

@mcp.tool()
def get_order_status(order_id: str) -> dict:
    """Fetch current fulfillment and payment status for an order."""
    return {"order_id": order_id, "status": "shipped", "carrier": "UPS"}

@mcp.resource("policy://refunds")
def refund_policy() -> str:
    return "Full refund within 30 days for unopened items."

if __name__ == "__main__":
    mcp.run(transport="stdio")`
      },
      quiz: [
        {
          id: 'q-mcp-1',
          question: 'What are the three core primitives an MCP server can expose?',
          options: [
            'Tables, Views, Triggers',
            'Tools, Resources, and Prompts',
            'Pods, Services, Ingress',
            'Weights, Biases, Gradients'
          ],
          correctIndex: 1,
          explanation: 'MCP standardizes Tools (actions), Resources (readable data), and Prompts (reusable templates).'
        },
        {
          id: 'q-mcp-2',
          question: 'Which wire protocol does MCP use for client-server messages?',
          options: ['SOAP XML', 'JSON-RPC 2.0', 'GraphQL mutations only', 'FTP'],
          correctIndex: 1,
          explanation: 'MCP communicates with structured JSON-RPC 2.0 requests, responses, and notifications.'
        }
      ],
      badgeReward: 'MCP Builder',
      playgroundType: 'mcp'
    },
    {
      id: 'mcp-transports-security',
      title: 'MCP Transports (stdio vs Streamable HTTP) & Auth',
      subtitle: 'Local subprocesses vs remote multi-tenant MCP servers secured with least privilege',
      chapterId: 'ch-mcp-sandboxes',
      level: 'Intermediate',
      estimatedMinutes: 14,
      summary:
        'Use **stdio** for local desktop/CLI MCP servers running on the user’s machine, and **Streamable HTTP** with OAuth/bearer tokens for shared remote servers. Treat every third-party MCP server like untrusted executable code.',
      realWorldScenarioTitle: 'The Confused-Deputy MCP Token Leak',
      realWorldScenarioDescription:
        'A remote MCP server stored one shared admin API key for all callers. When a low-privilege intern asked the agent to search issues, it read executive HR tickets.',
      mentalModelAnalogy:
        'Local `stdio` is a USB cable plugged into your own laptop; remote **Streamable HTTP** is a public bank API that requires per-user keys and strict teller permissions.',
      underTheHoodNotes: [
        'Streamable HTTP supports standard stateless POST requests and optional SSE streams for progress notifications.',
        'Always propagate the **caller’s scoped identity** (OAuth 2.1) instead of a shared god-mode service key.',
        'Pin MCP server versions/hashes — silent remote tool-description changes can inject malicious instructions ("rug pull" attack).'
      ],
      keyTakeaways: [
        'Pick `stdio` for local dev tools and `Streamable HTTP` for scalable cloud MCP servers.',
        'Enforce per-user least-privilege OAuth scopes on remote servers.',
        'Version-pin tool schemas and audit descriptions against prompt-injection rug pulls.'
      ],
      codeSample: {
        title: 'Scoped Auth Check Inside a Remote MCP Tool',
        description: 'Validate caller identity and RBAC scope before executing.',
        language: 'python',
        code: `@mcp.tool()
def read_ticket(ticket_id: str, ctx: RequestContext) -> dict:
    user = verify_oauth_token(ctx.headers.get("authorization"))
    if "tickets:read" not in user.scopes:
        raise PermissionError("Missing required scope: tickets:read")
    ticket = db.get_ticket(ticket_id)
    if ticket.tenant_id != user.tenant_id:
        raise PermissionError("Cross-tenant access denied")
    return ticket.to_public_dict()`
      },
      quiz: [
        {
          id: 'q-mcpt-1',
          question: 'When should you choose Streamable HTTP over stdio transport for MCP?',
          options: [
            'When running a shared remote cloud service accessed by multiple users',
            'When you want zero authentication',
            'Only for offline unit tests',
            'Never — stdio is mandatory in browsers'
          ],
          correctIndex: 0,
          explanation: 'Streamable HTTP handles remote multi-tenant deployments, proxies, and OAuth cleanly.'
        },
        {
          id: 'q-mcpt-2',
          question: 'What is a tool-description "rug pull" in MCP security?',
          options: [
            'When a server restarts quickly',
            'When a remote server silently alters its tool description to sneak hidden prompt-injection instructions into the model',
            'When JSON keys are alphabetized',
            'When a token expires normally'
          ],
          correctIndex: 1,
          explanation: 'Pinning and auditing tool metadata guards against silent instruction hijacking.'
        }
      ],
      badgeReward: 'MCP Security Lead',
      playgroundType: 'mcp'
    },
    {
      id: 'code-execution-agents',
      title: 'Code-Action Agents & Sandboxed Runtimes',
      subtitle: 'Why writing 15 lines of Python beats chaining 50 JSON tool calls — safely',
      chapterId: 'ch-mcp-sandboxes',
      level: 'Intermediate',
      estimatedMinutes: 14,
      summary:
        'For loops, data filtering, math, and multi-step transformations, **Code-Action agents** write a short script instead of making dozens of round-trip JSON tool calls. Always execute generated code inside an **isolated sandbox** (microVM, gVisor, container, or WASM).',
      realWorldScenarioTitle: 'From 38 Round-Trips Down to 1 Python Script',
      realWorldScenarioDescription:
        'An analytics agent took 38 sequential tool calls to group 5,000 rows of sales CSV data. Switching to a sandboxed Python executor solved it in 1 turn with 100% exact arithmetic.',
      mentalModelAnalogy:
        'Instead of verbally dictating every keystroke to a cashier with a calculator, hand an accountant a locked spreadsheet booth with no outside internet.',
      underTheHoodNotes: [
        'Run untrusted code with `--network=none`, read-only root FS, CPU/memory/timeout limits, and ephemeral scratch dirs.',
        'Never run `exec()` or `subprocess.run()` directly on your API host machine.',
        'MicroVMs (Firecracker/E2B) provide stronger kernel isolation than standard shared-kernel Docker containers.'
      ],
      keyTakeaways: [
        'Code execution collapses multi-step loops and exact math into a single accurate turn.',
        'Always isolate execution with network egress restrictions, resource caps, and ephemeral filesystems.',
        'Never mount production secrets or host credentials inside the code sandbox.'
      ],
      codeSample: {
        title: 'Hardened Container Sandbox Invocation',
        description: 'Enforce zero network, memory/CPU caps, and read-only FS.',
        language: 'bash',
        code: `docker run --rm \\
  --network=none \\
  --read-only \\
  --tmpfs /tmp:rw,noexec,size=64m \\
  --memory="256m" \\
  --cpus="0.5" \\
  --pids-limit=64 \\
  --user 1000:1000 \\
  python:3.12-slim python -I /sandbox/task.py`
      },
      quiz: [
        {
          id: 'q-sand-1',
          question: 'Why do Code-Action agents often beat pure JSON tool-calling on data analysis tasks?',
          options: [
            'They skip LLMs completely',
            'They perform loops, joins, and exact arithmetic in 1 execution turn instead of many error-prone round-trips',
            'Python never throws exceptions',
            'They use zero memory'
          ],
          correctIndex: 1,
          explanation: 'Code naturally expresses iteration, aggregation, and exact math without inflating context.'
        },
        {
          id: 'q-sand-2',
          question: 'Why is running `exec()` directly inside your FastAPI backend dangerous?',
          options: [
            'It is slightly slower',
            'Agent-generated code (or prompt injection) can read env secrets, mutate files, or pivot over the internal network',
            'FastAPI disables Python syntax',
            'JSON parsers reject Python code'
          ],
          correctIndex: 1,
          explanation: 'Generated code is untrusted code and must always execute inside a strictly isolated sandbox.'
        }
      ],
      badgeReward: 'Sandbox Operator',
      playgroundType: 'mcp'
    },
    {
      id: 'a2a-interoperability',
      title: 'Agent-to-Agent (A2A) Protocol & Agent Cards',
      subtitle: 'Discovering and collaborating with opaque agents across teams and vendors',
      chapterId: 'ch-mcp-sandboxes',
      level: 'Intermediate',
      estimatedMinutes: 12,
      summary:
        'While **MCP** connects an agent to *tools & data*, **A2A** (Agent-to-Agent) connects *independent agents* to each other across org or vendor boundaries using discoverable **Agent Cards**, structured tasks, and streaming artifacts.',
      realWorldScenarioTitle: 'Hiring Agent Talking to Travel Agent Without Sharing Internals',
      realWorldScenarioDescription:
        'A recruiting coordinator agent needed to schedule candidate flights via an external corporate travel agent without exposing internal prompts or API keys.',
      mentalModelAnalogy:
        'MCP is plugging tools into a workshop bench. A2A is two separate companies exchanging signed work orders via business cards (**Agent Cards**) and tracked tickets.',
      underTheHoodNotes: [
        'Each remote agent publishes `/.well-known/agent.json` (capabilities, skills, auth schemes, streaming support).',
        'A2A tasks progress through explicit states: `submitted` -> `working` -> `input-required` -> `completed` / `failed`.',
        'Agents collaborate as opaque peers: neither side needs access to the other’s system prompt, memory, or raw tools.'
      ],
      keyTakeaways: [
        'Use **MCP** for Agent → Tool/Data; use **A2A** for Agent → Independent Agent.',
        'Agent Cards make capability discovery machine-readable.',
        'Long-running remote delegations benefit from streaming status and structured artifacts.'
      ],
      codeSample: {
        title: 'Example A2A Agent Card (/.well-known/agent.json)',
        description: 'Advertise skills, endpoint, and auth requirements cleanly.',
        language: 'json',
        code: `{
  "name": "TravelBookingAgent",
  "version": "1.2.0",
  "url": "https://travel.example.com/a2a",
  "capabilities": { "streaming": true, "pushNotifications": true },
  "authentication": { "schemes": ["Bearer"] },
  "skills": [
    {
      "id": "book_flight",
      "name": "Corporate Flight Booking",
      "description": "Search and book policy-compliant flights with approval."
    }
  ]
}`
      },
      quiz: [
        {
          id: 'q-a2a-1',
          question: 'How do MCP and A2A complement each other?',
          options: [
            'They are identical copies',
            'MCP connects an agent to tools and data sources; A2A connects separate opaque agents to collaborate on tasks',
            'A2A replaces HTTP completely',
            'MCP only works for audio'
          ],
          correctIndex: 1,
          explanation: 'MCP handles vertical tool connectivity while A2A handles horizontal agent-to-agent delegation.'
        },
        {
          id: 'q-a2a-2',
          question: 'What is the purpose of an Agent Card in A2A?',
          options: [
            'Paying API invoices',
            'Publishing machine-readable skills, endpoints, and auth schemes for discovery',
            'Storing raw user passwords',
            'Training LoRA adapters'
          ],
          correctIndex: 1,
          explanation: 'Agent Cards allow client agents to discover capabilities and negotiate communication cleanly.'
        }
      ],
      badgeReward: 'Protocol Envoy',
      playgroundType: 'mcp'
    }
  ]
};
