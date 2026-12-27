---
title: "Docker Compose Production Patterns: Healthchecks, Networks & Graceful Shutdown"
category: "Docker"
date: "2026-12-27"
readTime: "8 min read"
excerpt: "Stop containers crashing on boot races and hanging during deploys. Master Docker Compose healthchecks, isolated internal networks, non-root users, and SIGTERM handling."
subdomainUrl: "https://docker.edxpro.in"
tags: ["docker", "docker-compose", "devops", "containers", "production"]
---

## The Core Mental Model: `depends_on` Waits for Process Start, Not Readiness

Most teams learn Docker Compose with a quick `depends_on: [postgres]` block and assume their API container will start only after PostgreSQL is ready to accept SQL queries. In reality, bare `depends_on` guarantees only that **the container process was spawned**—not that the database finished initializing schemas, binding TCP port `5432`, or accepting authenticated connections.

Production-ready Compose stacks rely on three fundamental guarantees:
1. **Explicit readiness via `healthcheck` + `condition: service_healthy`** so dependent APIs and workers wait until databases and caches actually answer real probes.
2. **Least-privilege networking & security** by separating public-facing reverse proxies from internal database networks (`internal: true`) and running app containers as non-root users with read-only filesystems where feasible.
3. **Graceful shutdown (`SIGTERM` + `init: true`)** so container restarts drain active HTTP requests and database transactions cleanly within `stop_grace_period` instead of killing in-flight work abruptly with `SIGKILL` after 10 seconds.

## A Realistic Production Scenario: Boot Crash Loops & 10-Second Deploys

Consider a multi-service staging and small-production Compose deployment running an Express/Node API, PostgreSQL 16, and Redis. Every time the stack booted from cold volumes, the API container crashed twice with `ECONNREFUSED 172.18.0.2:5432` before PostgreSQL finished its initial `initdb` pass—leaving alerting channels noisy on every single deployment.

On top of that, every deploy paused for exactly **10 seconds** before returning `502 Bad Gateway` errors to active requests. Why? The Dockerfile used shell-form `CMD npm start`, causing `/bin/sh` to sit at **PID 1** and swallow `SIGTERM` signals instead of forwarding them to the Node.js process—forcing Docker to wait out its default 10-second timeout and forcibly `SIGKILL` the container mid-request.

Adding real `healthcheck` probes, switching `CMD` to exec form (`["node", "dist/server.js"]`) with `init: true`, and isolating PostgreSQL on an internal Docker network stopped boot crashes completely and dropped deploy restarts under one second with zero dropped requests.

## Before and After: Naive Compose YAML vs. Resilient Production Stack

Notice how `service_healthy`, isolated `internal: true` networks, `init: true`, and `stop_grace_period` eliminate race conditions and hard kills cleanly.

```yaml
# Before: boot race conditions, exposed DB port & no healthchecks
services:
  api:
    build: .
    depends_on:
      - db            # Starts API before Postgres accepts connections!
    ports: ["3000:3000"]
  db:
    image: postgres:16-alpine
    ports: ["5432:5432"] # Accidentally exposed to the whole host network!

# After: healthchecks, internal network isolation, PID 1 init & graceful stop
services:
  api:
    build: .
    init: true
    stop_grace_period: 20s
    restart: unless-stopped
    depends_on:
      db:
        condition: service_healthy
    ports: ["127.0.0.1:3000:3000"]
    networks: [frontend, backend]

  db:
    image: postgres:16-alpine
    restart: unless-stopped
    volumes: [pgdata:/var/lib/postgresql/data]
    healthcheck:
      test: ["CMD-SHELL", "pg_isready -U $${POSTGRES_USER} -d $${POSTGRES_DB}"]
      interval: 5s
      timeout: 3s
      retries: 10
      start_period: 10s
    networks: [backend]

networks:
  frontend:
  backend:
    internal: true    # Database has zero direct outbound/public exposure!

volumes:
  pgdata:
```

Notice also **`127.0.0.1:3000:3000`** instead of bare `"3000:3000"`. Binding Docker published ports explicitly to loopback prevents Docker's `iptables` rules from bypassing your host firewall (`ufw`) and exposing internal APIs directly to the public internet!

## Common Pitfalls and Debugging Tips

**1. Using shell-form `CMD node server.js` instead of exec-form `CMD ["node", "server.js"]`.** Shell form wraps your app inside `/bin/sh -c`, which rarely forwards `SIGTERM` cleanly. Always use JSON exec form and enable `init: true` (tini) in Compose so zombie child processes are reaped and shutdown signals arrive immediately.

**2. Forgetting Docker bypasses `ufw` by default on `"PORT:PORT"`.** Publishing `"5432:5432"` on a cloud VM exposes PostgreSQL directly to public scanners even if `ufw` denies port 5432! Keep databases unmapped inside an `internal: true` network and bind reverse-proxied app ports to `127.0.0.1`.

**3. Skipping `start_period` on slow-booting healthchecks.** JVM services or fresh database containers may need 15–30 seconds to warm up. Without `start_period`, early healthcheck failures burn through your `retries` count and falsely mark the container `unhealthy` before it finishes booting.

**4. Writing unrotated unbounded container JSON logs.** Docker's default `json-file` logging driver keeps growing forever unless configured otherwise, silently filling your root disk. Always configure a log cap (`logging: { driver: json-file, options: { max-size: "10m", max-file: "3" } }`) on every long-running service.

**5. Hardcoding secrets inside `docker-compose.yml` checked into git.** Keep environment-specific credentials inside untracked `.env` files or Docker `secrets:` mounts—and commit only a sanitized `.env.example` template so teammates know which variables are required.

## Comparison: Basic Dev Compose vs. Production-Hardened Compose

| Area | Basic Dev Setup | Production-Hardened Setup | Operational Benefit |
| --- | --- | --- | --- |
| Startup order | Bare `depends_on` | `condition: service_healthy` | Zero cold-boot DB connection crashes |
| DB exposure | `ports: ["5432:5432"]` | No host port + `internal: true` | Blocks public port scans & bypasses |
| Shutdown signal | Shell `CMD` (10s `SIGKILL`) | Exec `CMD` + `init: true` | Drains live requests cleanly in <1s |
| Disk safety | Default unbounded logs | `max-size: 10m`, `max-file: 3` | Prevents surprise root-disk outages |
| Debugging | Guessing why app hung | `docker compose ps` + health log | Shows exact failing probe instantly |

## Debugging Unhealthy Containers in Seconds

Whenever a dependent service refuses to start because its upstream reports `unhealthy`, skip guessing and inspect the exact last five probe results directly from Docker with `docker inspect --format='{{json .State.Health}}' <container> | jq`. That single command prints the precise exit code, stdout, and stderr returned by your healthcheck probe—revealing typos like a wrong database name or missing `curl`/`wget` binary in minimal Alpine images immediately.

## Master Docker & Container Runtime Internals Hands-On

To explore interactive Linux namespaces, cgroups resource limits, overlayfs layer caching, bridge/internal networking diagrams, and multi-stage Dockerfile builds, visit the **[Docker Interactive Studio](https://docker.edxpro.in)** on edxpro.in.

## Frequently Asked Questions

**Should I use `curl` or `wget` inside Alpine healthchecks?**
Minimal Alpine or distroless images often omit `curl` to stay tiny. Use native CLI tools already bundled (like `pg_isready` for Postgres or `redis-cli ping` for Redis), or run a tiny built-in Node/Python HTTP check so you don't bloat production images just for health probes.

**What does `stop_grace_period` control during deploys?**
It tells Docker how many seconds to wait after sending `SIGTERM` before escalating to `SIGKILL`. Setting it slightly higher than your server's request-drain timeout (for example, `20s`) ensures active uploads and database writes finish cleanly on rollout.

**Does `restart: unless-stopped` protect against an unhealthy running container?**
No. Docker's restart policy triggers only when the container *exits*, not when its healthcheck fails while still alive. Orchestrators like Kubernetes or Docker Swarm act on health probes automatically; on standalone Compose, pair healthchecks with external uptime monitoring or lightweight watchdog tools.
