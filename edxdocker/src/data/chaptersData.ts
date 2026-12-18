import { Chapter, Topic } from '../types';

export const chapters: Chapter[] = [
  // ==================== CHAPTER 1: LINUX NAMESPACES & CGROUPS ====================
  {
    id: 'ch-internals',
    number: 1,
    title: 'Linux Namespaces, OverlayFS & Control Groups (cgroups)',
    subtitle: 'Containers vs VMs, kernel namespaces, cgroups v2, OverlayFS CoW & PID 1 signals',
    description: 'Demystify what a container actually is under the hood: regular Linux processes isolated by Namespaces, metered by cgroups v2, layered via OverlayFS, and orchestrated cleanly as PID 1.',
    level: 'Beginner',
    iconName: 'Box',
    color: 'from-sky-500 to-blue-600',
    gradient: 'from-sky-500/20 via-blue-500/10 to-transparent',
    topics: [
      {
        id: 'container-lifecycle-cli',
        title: 'The Container Lifecycle & Essential CLI (`run`, `exec`, `logs`, `ps`, `inspect`, `prune`)',
        subtitle: 'Image (Read-Only Blueprint / Class) vs Container (Live Instance), detached mode & cleanup',
        chapterId: 'ch-internals',
        level: 'Beginner',
        estimatedMinutes: 7,
        playgroundType: 'namespaces',
        summary: 'Start from Day 1 with the core mental model — Image = Read-Only Blueprint / Class, Container = Live Isolated Process / Instance — and master `run`, `ps`, `logs`, `exec`, `inspect`, `stop`, `rm`, and `prune`.',
        realWorldScenarioTitle: 'Stopping Duplicate Container Confusion & Disk Clutter',
        realWorldScenarioDescription: 'A beginner ran `docker run postgres psql` and wondered why their database looked empty — because `run` created a brand-new second container instead of `docker exec`-ing into the existing one!',
        mentalModelAnalogy: 'An Image is a metal waffle iron (read-only Class); `docker run` stamps out a hot Waffle (live Container Instance). `docker exec` pokes inside an existing waffle; `docker system prune` sweeps up cold leftovers.',
        underTheHoodNotes: [
          '`docker run` creates and starts a NEW container every single time; `docker exec -it <name> sh` enters an ALREADY running container.',
          '`docker ps` shows running containers; `docker ps -a` shows stopped/crashed ones along with their Exit Codes.',
          '`docker inspect <name>` dumps full JSON config, IP addresses, mounts, and `.State.OOMKilled`; `docker system prune` reclaims unused stopped containers, networks, and dangling images.'
        ],
        keyTakeaways: [
          'Image = immutable read-only blueprint; Container = live running instance.',
          'Use `docker run -d --name ...` to launch, and `docker exec -it ...` to enter an existing container.',
          'Use `docker logs -f`, `docker inspect`, and `docker system prune` for daily diagnostics and hygiene.'
        ],
        codeSample: {
          title: 'Day-1 Essential Docker CLI Lifecycle',
          description: 'Run, inspect, enter, stream logs & clean up containers',
          language: 'bash',
          code: `# 1. Stamp a live container instance from an image blueprint:
docker run -d --name api -p 3000:3000 nginx:alpine

# 2. Observe running/stopped containers & live logs:
docker ps -a
docker logs -f --tail 50 api

# 3. Run a command INSIDE the already-running container:
docker exec -it api sh

# 4. Inspect JSON state & clean up unused resources:
docker inspect api --format '{{.NetworkSettings.IPAddress}} Exit={{.State.ExitCode}}'
docker stop api && docker rm api
docker system prune -f`
        },
        quiz: [
          {
            id: 'q-dk-1-0a',
            question: 'You already have a running container named `db` (`postgres:17`). Which command opens `psql` INSIDE that same container instead of starting a second empty container?',
            options: [
              'docker run -it db psql -U postgres',
              'docker exec -it db psql -U postgres',
              'docker build -it db psql',
              'docker logs db'
            ],
            correctIndex: 1,
            explanation: '`docker run` always creates a brand-new container from an image; `docker exec` runs a command inside an already-running container.'
          },
          {
            id: 'q-dk-1-0b',
            question: 'Which analogy best describes the relationship between a Docker Image and a Docker Container?',
            options: [
              'Image = Running CPU process; Container = Hard drive',
              'Image = Read-only Blueprint / Class; Container = Live Isolated Process / Instance stamped from that blueprint',
              'Image = Kubernetes Pod; Container = Git commit',
              'They are identical terms'
            ],
            correctIndex: 1,
            explanation: 'One immutable Image blueprint can instantiate any number of isolated running Container instances.'
          }
        ],
        badgeReward: 'Container Pilot'
      },
      {
        id: 'containers-vs-vms',
        title: 'Containers vs VMs & The OCI Runtime Stack',
        subtitle: 'Docker CLI -> containerd -> runc -> Linux Kernel: why containers boot in 200ms',
        chapterId: 'ch-internals',
        level: 'Beginner',
        estimatedMinutes: 7,
        playgroundType: 'namespaces',
        summary: 'Understand why containers share the host Linux kernel instead of booting a guest OS, and trace the OCI execution chain from `docker run` through `containerd` and `runc`.',
        realWorldScenarioTitle: 'Scaling 50 API Replicas in Under 2 Seconds',
        realWorldScenarioDescription: 'Spinning up 50 VMs took 4 minutes and 40GB of guest OS overhead. Packaging the service as an OCI container let the cluster scale 50 replicas in 1.5 seconds on shared kernel pages.',
        mentalModelAnalogy: 'A VM is a detached house with its own plumbing and power plant; a container is an apartment sharing one building foundation while staying isolated behind locked doors.',
        underTheHoodNotes: [
          'The Docker CLI sends REST calls to `dockerd`, which delegates image management to `containerd`, which spawns `runc` (the OCI runtime) to configure kernel isolation and exec your process.',
          'Once the process starts, `runc` exits! `containerd-shim` stays as the tiny parent keeping stdio/exit codes alive even if `dockerd` restarts.',
          'On macOS and Windows, Docker Desktop runs a lightweight Linux VM transparently because containers rely on Linux kernel primitives.'
        ],
        keyTakeaways: [
          'Containers share the host Linux kernel — zero guest OS boot overhead.',
          'OCI standards ensure images built with Docker run identically on containerd, Podman, and Kubernetes.',
          'Containers are isolated Linux processes, not mini virtual machines.'
        ],
        codeSample: {
          title: 'Inspecting OCI Runtime & Container Process on Host',
          description: 'Verify a container is a real Linux process with an isolated rootfs',
          language: 'bash',
          code: `# Start a tiny container and inspect its real host PID:
docker run -d --name demo-nginx nginx:alpine
docker inspect --format '{{.State.Pid}}' demo-nginx

# On a Linux host, you can literally see the container process:
ps -fp $(docker inspect --format '{{.State.Pid}}' demo-nginx)`
        },
        quiz: [
          {
            id: 'q-dk-1-1',
            question: 'Why do Linux containers boot in milliseconds compared to traditional Virtual Machines?',
            options: [
              'Containers skip TCP/IP networking',
              'Containers share the host OS kernel directly instead of booting a separate hypervisor and guest OS',
              'Containers only run JavaScript',
              'Containers disable memory isolation'
            ],
            correctIndex: 1,
            explanation: 'Because containers share the host Linux kernel, starting one is just creating namespaces/cgroups and `execve()`-ing the app process.'
          },
          {
            id: 'q-dk-1-2',
            question: 'In the modern Docker stack, which OCI component actually configures Linux namespaces/cgroups and spawns the container process?',
            options: ['webpack', 'runc (invoked by containerd)', 'systemd-resolved', 'iptables'],
            correctIndex: 1,
            explanation: '`dockerd` delegates to `containerd`, which calls `runc` (the reference OCI runtime) to set up kernel isolation and start the container.'
          }
        ],
        badgeReward: 'OCI Explorer'
      },
      {
        id: 'linux-namespaces',
        title: 'Linux Namespaces: PID, NET, MNT, IPC, UTS & USER',
        subtitle: 'How the kernel gives every container private process trees, networks, mounts & rootless UIDs',
        chapterId: 'ch-internals',
        level: 'Beginner',
        estimatedMinutes: 8,
        playgroundType: 'namespaces',
        summary: 'Explore the 6+ Linux kernel namespaces (`PID`, `NET`, `MNT`, `IPC`, `UTS`, `USER`) that make a single process believe it owns a dedicated machine.',
        realWorldScenarioTitle: 'Running 5 Apps All Listening on Port 3000 on One Host',
        realWorldScenarioDescription: 'Five microservices all hardcoded `PORT=3000`. Separate `NET` namespaces gave each container its own `eth0` and port space while Docker mapped external ports cleanly.',
        mentalModelAnalogy: 'Namespaces are VR blinders placed on a Linux process: it sees its own PID 1, its own `localhost`, and its own `/` root directory.',
        underTheHoodNotes: [
          '`PID` namespace isolates process IDs; `NET` isolates NICs, routing tables, and ports; `MNT` isolates filesystem mount points.',
          '`UTS` isolates hostname/domainname; `IPC` isolates System V / POSIX shared memory.',
          '`USER` namespace maps UID 0 (root) inside the container to an unprivileged UID (like `100000`) on the host!'
        ],
        keyTakeaways: [
          'Namespaces control what a container can SEE.',
          'Each container gets its own `NET` namespace — hence its own `localhost`.',
          'Sharing `--pid=container:target` or `--network=container:target` lets debug sidecars inspect distroless apps.'
        ],
        codeSample: {
          title: 'Seeing Namespaces Without Docker (Pure Linux `unshare`)',
          description: 'Create an isolated PID + UTS + MNT namespace directly in bash',
          language: 'bash',
          code: `# Prove containers are just Linux namespaces! (Run on Linux):
sudo unshare --pid --fork --uts --mount-proc bash -c '
  hostname my-mini-container
  ps aux   # Only shows PID 1 (bash) and ps!
'
# List namespaces of any running Docker container:
sudo lsns -p $(docker inspect --format "{{.State.Pid}}" demo-nginx)`
        },
        quiz: [
          {
            id: 'q-dk-1-3',
            question: 'Which Linux namespace gives each container its own private `eth0` interface, routing table, and `localhost` loopback?',
            options: ['PID namespace', 'NET namespace', 'UTS namespace', 'IPC namespace'],
            correctIndex: 1,
            explanation: 'The `NET` (network) namespace isolates network devices, IP addresses, port tables, and loopback interfaces.'
          },
          {
            id: 'q-dk-1-4',
            question: 'What does the `USER` namespace allow a container runtime to do safely?',
            options: [
              'Share /etc/passwd across all hosts',
              'Map UID 0 (root) inside the container to an unprivileged high UID (e.g. 100000) on the host kernel',
              'Grant `--privileged` mode automatically',
              'Disable filesystem permissions'
            ],
            correctIndex: 1,
            explanation: 'User namespaces decouple in-container UIDs from host UIDs so even UID 0 inside has no host root privileges.'
          }
        ],
        badgeReward: 'Namespace Whisperer'
      },
      {
        id: 'cgroups-v2-limits',
        title: 'Control Groups (cgroups v2): Memory, CPU & Fork-Bomb Limits',
        subtitle: 'Preventing noisy-neighbor outages, diagnosing Exit Code 137 (OOMKilled) & `--pids-limit`',
        chapterId: 'ch-internals',
        level: 'Intermediate',
        estimatedMinutes: 8,
        playgroundType: 'namespaces',
        summary: 'Configure cgroups v2 limits (`--memory`, `--cpus`, `--pids-limit`) so one runaway container cannot starve host neighbors, and decode Exit Code 137.',
        realWorldScenarioTitle: 'Stopping a Memory Leak From Crashing Neighboring Databases',
        realWorldScenarioDescription: 'An unthrottled Python worker leaked 24GB RAM and triggered the Linux host OOM killer against Redis. Adding `--memory=512m` + `--pids-limit=256` contained future leaks to Exit 137 on that worker alone.',
        mentalModelAnalogy: 'If Namespaces are private bedrooms, cgroups are the electricity meter and circuit breaker per suite — tripping one room’s breaker saves the building.',
        underTheHoodNotes: [
          'Exit Code `137 = 128 + 9 (SIGKILL)` — in Docker/Kubernetes, check `docker inspect --format "{{.State.OOMKilled}}"` to confirm if cgroup memory exhaustion killed it!',
          'Setting `--memory=512m` WITHOUT `--memory-swap=512m` still lets Docker allocate another 512MB of swap (1GB total!). Equal values disable swap.',
          'Always set `--pids-limit` (e.g. `256`) so a buggy thread-spawning loop or fork bomb cannot exhaust the host’s kernel PID table.'
        ],
        keyTakeaways: [
          'Namespaces = what you SEE; cgroups = how much CPU/RAM/PIDs you can USE.',
          'Set `--memory` equal to `--memory-swap` to disable swap surprises.',
          'Investigate `Exit Code 137` by checking `.State.OOMKilled`.'
        ],
        codeSample: {
          title: 'Enforcing Strict cgroups v2 Limits & Inspecting OOMKilled',
          description: 'Caps RAM, CPU, and process count cleanly',
          language: 'bash',
          code: `docker run -d --name bounded-api \\
  --memory=512m --memory-swap=512m \\
  --cpus=1.5 \\
  --pids-limit=256 \\
  my-api:1.0

# Check if a crashed container was OOMKilled (Exit 137):
docker inspect bounded-api --format 'Exit={{.State.ExitCode}} OOMKilled={{.State.OOMKilled}}'`
        },
        quiz: [
          {
            id: 'q-dk-1-5',
            question: 'A container suddenly stops with `Exit Code 137`. What does `137` most commonly indicate in Docker?',
            options: [
              'Syntax error in Dockerfile',
              'Process received `SIGKILL` (128 + 9), typically from hitting its cgroup `--memory` limit (OOMKilled) or forced `docker kill`',
              'Port 137 was already in use',
              'DNS resolution timed out'
            ],
            correctIndex: 1,
            explanation: 'Unix exit codes `128 + signal` make `SIGKILL` (9) equal `137` — most often triggered by the cgroup OOM killer.'
          },
          {
            id: 'q-dk-1-6',
            question: 'What happens if you pass `--memory=512m` to `docker run` WITHOUT specifying `--memory-swap`?',
            options: [
              'Swap is automatically 0',
              'Docker defaults `--memory-swap` to double `--memory` (allowing 512MB RAM + 512MB swap = 1GB total)',
              'The container refuses to start',
              'CPU cores are locked to 1'
            ],
            correctIndex: 1,
            explanation: '`--memory-swap` represents RAM + swap combined; by default Docker sets it to `2 × --memory`, so set `--memory-swap` equal to `--memory` to disable swap.'
          }
        ],
        badgeReward: 'cgroup Enforcer'
      },
      {
        id: 'overlayfs-copy-on-write',
        title: 'OverlayFS & Copy-on-Write (CoW) Storage Internals',
        subtitle: 'lowerdir, upperdir, merged views, whiteout deletions & why databases need Volumes',
        chapterId: 'ch-internals',
        level: 'Intermediate',
        estimatedMinutes: 8,
        playgroundType: 'layers',
        summary: 'Understand how OverlayFS stacks immutable `lowerdir` image layers beneath a per-container `upperdir`, how Copy-on-Write handles edits/deletions, and why heavy writes belong in Volumes.',
        realWorldScenarioTitle: 'Fixing Slow Database I/O & Ephemeral Data Loss',
        realWorldScenarioDescription: 'A test database wrote directly to OverlayFS, hurting random-write latency and losing data on container recreate. Moving `/var/lib/postgresql/data` to a Named Volume bypassed CoW and persisted state.',
        mentalModelAnalogy: 'OverlayFS stacks clear overhead transparencies (`lowerdir`) with one disposable scratchpad sheet (`upperdir`) taped on top.',
        underTheHoodNotes: [
          'Reading an unmodified file hits `lowerdir` directly with near-zero overhead; modifying a file copies it up into `upperdir` once (Copy-on-Write).',
          'Deleting a file from a read-only lower layer creates a 0-byte character-device "whiteout" file in `upperdir` hiding it in `merged` — which is why `RUN rm bigfile` in a *later* Dockerfile `RUN` step does NOT shrink image size!',
          'Run `docker system df` and `docker image history <img >` to spot bloated layers.'
        ],
        keyTakeaways: [
          'Image layers are immutable and shared across all running containers.',
          'Deleting files in a *subsequent* `RUN` instruction leaves them intact in the earlier layer — delete temp files in the SAME `RUN`!',
          'Use Volumes (not container `upperdir`) for databases and heavy write workloads.'
        ],
        codeSample: {
          title: 'Inspecting OverlayFS Mounts & Keeping Layers Lean',
          description: 'Clean up apt cache in the same RUN layer to avoid CoW bloat',
          language: 'dockerfile',
          code: `# ❌ BAD: Layer 1 keeps 40MB apt cache forever even though Layer 2 deletes it!
# RUN apt-get update && apt-get install -y curl
# RUN rm -rf /var/lib/apt/lists/*

# ✅ GOOD: Clean up in the EXACT SAME RUN layer:
RUN apt-get update \\
 && apt-get install -y --no-install-recommends ca-certificates \\
 && rm -rf /var/lib/apt/lists/*`
        },
        quiz: [
          {
            id: 'q-dk-1-7',
            question: 'If Layer 1 downloads a 500MB archive (`RUN wget big.tar.gz`) and Layer 2 deletes it (`RUN rm big.tar.gz`), how much smaller is the final image?',
            options: [
              '500MB smaller',
              '0MB smaller — Layer 1 is immutable; Layer 2 only writes a whiteout marker hiding it',
              '250MB smaller',
              'Docker refuses to build it'
            ],
            correctIndex: 1,
            explanation: 'Every `RUN` commits a permanent immutable layer; clean up installers/caches in the exact same `RUN` command (or use a multi-stage build).'
          },
          {
            id: 'q-dk-1-8',
            question: 'Why should databases never store live data files inside the container’s default OverlayFS `upperdir`?',
            options: [
              'OverlayFS is read-only everywhere',
              'Container `upperdir` is deleted when the container is removed and Copy-on-Write adds overhead to heavy random writes',
              'Volumes compress SQL queries',
              'OverlayFS blocks TCP port 5432'
            ],
            correctIndex: 1,
            explanation: 'Named Volumes bypass OverlayFS CoW overhead and persist independently of container lifecycles.'
          }
        ],
        badgeReward: 'Layer Stacker'
      },
      {
        id: 'pid1-signals-graceful-stop',
        title: 'The PID 1 Zombie Trap & Graceful `SIGTERM` Shutdown',
        subtitle: 'Why `docker stop` waits 10s before `SIGKILL` — Exec Form, `tini`/`--init` & connection draining',
        chapterId: 'ch-internals',
        level: 'Intermediate',
        estimatedMinutes: 8,
        playgroundType: 'namespaces',
        summary: 'Prevent 10-second shutdown hangs and dropped HTTP requests by avoiding shell-form `CMD`s, using `tini`/`--init` for zombie reaping, and handling `SIGTERM` gracefully.',
        realWorldScenarioTitle: 'Cutting Zero-Downtime Rolling Deploy Delays From 10s to 150ms',
        realWorldScenarioDescription: 'Every container took exactly 10 seconds to stop during deploys and dropped active requests. Replacing `CMD npm start` with `ENTRYPOINT ["/sbin/tini", "--"]` + `CMD ["node", "server.js"]` fixed `SIGTERM` delivery immediately.',
        mentalModelAnalogy: 'PID 1 is the building fire marshal: `/bin/sh` or `npm` at PID 1 ignores the `SIGTERM` fire alarm until Docker loses patience after 10s and blasts `SIGKILL`.',
        underTheHoodNotes: [
          'The Linux kernel treats PID 1 specially: signals without an explicit handler are ignored by default on PID 1!',
          '`npm start` spawns `/bin/sh` -> `npm` -> `node`, and `npm` often swallows `SIGTERM` instead of forwarding it cleanly.',
          '`docker run --init` (or `tini` inside the image) injects a tiny init binary at PID 1 that forwards signals and reaps orphaned zombie child processes.'
        ],
        keyTakeaways: [
          'Always use JSON exec form (`["node", "server.js"]`) — avoid `CMD npm start`.',
          'Use `tini` or `docker run --init` when your container spawns child processes.',
          'Listen for `SIGTERM` in app code to stop accepting new requests and close DB pools cleanly.'
        ],
        codeSample: {
          title: 'Graceful PID 1 Dockerfile + Node SIGTERM Drain',
          description: 'Zero-hang shutdown with tini and server.close()',
          language: 'dockerfile',
          code: `FROM node:22-alpine
RUN apk add --no-cache tini
WORKDIR /app
COPY dist ./dist
ENTRYPOINT ["/sbin/tini", "--"]
CMD ["node", "dist/server.js"]`
        },
        quiz: [
          {
            id: 'q-dk-1-9',
            question: 'Why does `docker stop` often take 10 full seconds and then kill a container running `CMD npm start`?',
            options: [
              'Docker always sleeps 10 seconds before stopping',
              '`/bin/sh` / `npm` runs as PID 1 and fails to forward `SIGTERM` to Node, so Docker falls back to `SIGKILL` after the 10s grace period',
              'Node.js ignores SIGKILL',
              'Alpine Linux disables SIGTERM'
            ],
            correctIndex: 1,
            explanation: 'When a shell or `npm` wrapper holds PID 1, `SIGTERM` isn’t forwarded to your server, causing a 10s timeout followed by `SIGKILL` (Exit 137).'
          },
          {
            id: 'q-dk-1-10',
            question: 'What two jobs does `tini` (or `docker run --init`) perform as container PID 1?',
            options: [
              'Compresses logs and scans CVEs',
              'Forwards `SIGTERM`/`SIGINT` signals to your app AND reaps orphaned zombie child processes',
              'Allocates extra RAM past cgroups',
              'Publishes host ports'
            ],
            correctIndex: 1,
            explanation: 'A lightweight init process like `tini` handles Unix signal forwarding and zombie reaping properly.'
          }
        ],
        badgeReward: 'PID 1 Shepherd'
      }
    ]
  },

  // ==================== CHAPTER 2: LAYER CACHING & MULTI-STAGE ====================
  {
    id: 'ch-builds',
    number: 2,
    title: 'Layer Caching, Multi-Stage Builds & Distroless',
    subtitle: 'Cache-friendly Dockerfiles, .dockerignore, Distroless/Scratch, BuildKit secrets & buildx multi-arch',
    description: 'Cut CI build times from 12 minutes to 15 seconds, shrink 1.2GB images down to 20–50MB Distroless artifacts, keep secrets out of layers with BuildKit, and build multi-arch images.',
    level: 'Intermediate',
    iconName: 'Layers',
    color: 'from-cyan-500 to-teal-600',
    gradient: 'from-cyan-500/20 via-teal-500/10 to-transparent',
    topics: [
      {
        id: 'dockerfile-layer-cache',
        title: 'Dockerfile Layer Caching & `.dockerignore`',
        subtitle: 'Ordering instructions for 95% cache hits and keeping `.git` / `.env` / `node_modules` out of build context',
        chapterId: 'ch-builds',
        level: 'Intermediate',
        estimatedMinutes: 7,
        playgroundType: 'layers',
        summary: 'Order Dockerfile instructions from static to volatile (`package*.json` -> `npm ci` -> `COPY src`) and write a strict `.dockerignore` so builds stay fast and leak-free.',
        realWorldScenarioTitle: 'Slashing CI Build Time From 9 Minutes to 18 Seconds',
        realWorldScenarioDescription: 'A team copied `.` before `pip install` / `npm ci`, invalidating dependency caches on every commit. Reordering lockfile copies first and adding `.dockerignore` cut builds by 95%.',
        mentalModelAnalogy: 'Dockerfile layers are Jenga blocks: change one lower block (`COPY . .`) and every layer stacked above it must be rebuilt from scratch.',
        underTheHoodNotes: [
          'Before building, the CLI tars and ships the entire build context directory to BuildKit — without `.dockerignore`, local `node_modules`, `.git`, and `.env` get uploaded every time!',
          'Copy ONLY `package.json` + `package-lock.json` (or `requirements.txt` / `go.mod` + `go.sum`) before running dependency installation.',
          'Include `--no-cache` or `rm -rf /var/lib/apt/lists/*` in the same `RUN` step.'
        ],
        keyTakeaways: [
          'Always place `COPY package*.json ./` + `RUN npm ci` BEFORE `COPY . .`.',
          'Always create a `.dockerignore` excluding `.git`, `node_modules`, `dist`, `.env*`, and logs.',
          'Never copy `.env` secrets into an image.'
        ],
        codeSample: {
          title: 'Cache-Optimal Dockerfile + .dockerignore',
          description: 'Preserves dependency layer cache across source edits',
          language: 'dockerfile',
          code: `# .dockerignore:
# .git
# node_modules
# .env*
# dist

FROM node:22-bookworm-slim
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci --omit=dev
COPY src ./src
CMD ["node", "src/index.js"]`
        },
        quiz: [
          {
            id: 'q-dk-2-1',
            question: 'Why should `COPY package.json package-lock.json ./` + `RUN npm ci` appear BEFORE `COPY . .` in a Dockerfile?',
            options: [
              'Docker forbids copying `.` before `RUN`',
              'So edits to application source files don’t invalidate the cached `npm ci` dependency layer',
              'npm ci deletes `src/` otherwise',
              'It reduces RAM limits'
            ],
            correctIndex: 1,
            explanation: 'Docker caches each instruction until an input changes; isolating lockfiles keeps `npm ci` cached across normal code commits.'
          },
          {
            id: 'q-dk-2-2',
            question: 'What two problems does a missing `.dockerignore` cause?',
            options: [
              'Breaks `docker ps` and `docker logs`',
              'Bloats build context upload with `node_modules`/`.git` AND risks baking local `.env` secrets into the image via `COPY . .`',
              'Disables BuildKit',
              'Forces `host` networking'
            ],
            correctIndex: 1,
            explanation: '`.dockerignore` shrinks build context transfer and blocks sensitive `.env` or `.git` files from entering image layers.'
          }
        ],
        badgeReward: 'Cache Architect'
      },
      {
        id: 'multistage-distroless',
        title: 'Multi-Stage Builds, Alpine vs Distroless & Scratch',
        subtitle: 'Dropping image sizes by 90% and stripping shells/compilers from production runtimes',
        chapterId: 'ch-builds',
        level: 'Intermediate',
        estimatedMinutes: 8,
        playgroundType: 'layers',
        summary: 'Use multi-stage `AS builder` -> `COPY --from=builder` pipelines to ship minimal `distroless`, `scratch` (Go/Rust), or `slim` runtime images with dramatically fewer CVEs.',
        realWorldScenarioTitle: 'Shrinking a 1.15GB TypeScript Image to 95MB Distroless',
        realWorldScenarioDescription: 'Shipping `node:22` with `typescript` and `devDependencies` produced 1.15GB images with 140 OS CVEs. A two-stage build targeting `gcr.io/distroless/nodejs22-debian12` dropped size 92% and removed `/bin/sh`.',
        mentalModelAnalogy: 'Bake the cake inside the `builder` kitchen, then deliver ONLY the cake in a clean `distroless` box — leave the oven and flour sacks behind.',
        underTheHoodNotes: [
          'Distroless images contain ONLY your language runtime + CA certs + tzdata — no `bash`, `sh`, `apt`, or `curl`, stopping post-exploitation shell pivoting.',
          'Watch out for Alpine (`musl libc`): Python C-extensions (`numpy`, `grpcio`) or native Node addons compiled against `glibc` can fail or compile slowly on Alpine; `debian-slim` or `distroless` avoids `musl` surprises.',
          'Static Go/Rust binaries (`CGO_ENABLED=0`) can run on `FROM scratch` — a 0MB base layer containing literally only your binary + `/etc/ssl/certs`!'
        ],
        keyTakeaways: [
          'Always use multi-stage builds to exclude compilers, `devDependencies`, and test suites from production images.',
          'Prefer `distroless` or `-slim` (`glibc`) over Alpine (`musl`) for Node/Python native packages.',
          'Use `FROM scratch` for static Go/Rust binaries.'
        ],
        codeSample: {
          title: 'Two-Stage TypeScript -> Distroless Production Dockerfile',
          description: 'Leaves tsc, devDependencies, and bash behind in builder stage',
          language: 'dockerfile',
          code: `FROM node:22-bookworm-slim AS builder
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY tsconfig.json ./
COPY src ./src
RUN npm run build && npm prune --omit=dev

FROM gcr.io/distroless/nodejs22-debian12
WORKDIR /app
COPY --from=builder /app/dist ./dist
COPY --from=builder /app/node_modules ./node_modules
USER nonroot
CMD ["dist/server.js"]`
        },
        quiz: [
          {
            id: 'q-dk-2-3',
            question: 'What is the primary security advantage of Google `distroless` base images over `ubuntu` or `alpine`?',
            options: [
              'They include built-in Kubernetes',
              'They omit package managers and shells (`/bin/sh`, `bash`, `curl`), drastically reducing CVEs and post-exploit attacker tools',
              'They auto-encrypt all HTTP traffic',
              'They run containers as root safely'
            ],
            correctIndex: 1,
            explanation: 'Distroless ships only the minimal runtime and libraries needed to run your app, eliminating shells and OS utilities.'
          },
          {
            id: 'q-dk-2-4',
            question: 'Why do Python data-science or Node native-addon workloads sometimes prefer `debian-slim` over `alpine`?',
            options: [
              'Alpine doesn’t support multi-stage builds',
              'Alpine uses `musl libc` instead of `glibc`, which can break prebuilt binary wheels or cause subtle performance/DNS differences',
              'Alpine images are larger than Ubuntu',
              'Alpine disables OverlayFS'
            ],
            correctIndex: 1,
            explanation: 'Many prebuilt Python wheels and native binaries target `glibc`; `musl` on Alpine can force slow source compilation or runtime incompatibilities.'
          }
        ],
        badgeReward: 'Distroless Ninja'
      },
      {
        id: 'buildkit-cache-secrets',
        title: 'BuildKit `--mount=type=cache` & `--mount=type=secret`',
        subtitle: 'Persistent package-manager caches & zero-leak build credentials',
        chapterId: 'ch-builds',
        level: 'Intermediate',
        estimatedMinutes: 8,
        playgroundType: 'layers',
        summary: 'Use modern BuildKit mounts to keep private npm/pip/GitHub tokens completely out of `docker history` while persisting package caches across builds.',
        realWorldScenarioTitle: 'Eliminating a Leaked `NPM_TOKEN` Found in `docker history`',
        realWorldScenarioDescription: 'A security scan flagged private npm tokens baked into CI images via `ARG NPM_TOKEN`. Migrating to `RUN --mount=type=secret,id=npmrc` removed all credential traces from every layer.',
        mentalModelAnalogy: '`--mount=type=secret` is a temporary backstage pass valid for ONE `RUN` command that dissolves into thin air before the layer is saved.',
        underTheHoodNotes: [
          'Never use `ARG` or `ENV` for secrets during build — `ARG` values appear plainly in `docker history` metadata!',
          '`RUN --mount=type=cache,target=/root/.npm` keeps downloaded tarballs in a BuildKit cache volume even when `package-lock.json` changes, making incremental installs 3–5x faster.',
          'Enable `# syntax=docker/dockerfile:1` at line 1 of your Dockerfile for latest BuildKit syntax features.'
        ],
        keyTakeaways: [
          'Never pass tokens/passwords via `ARG` or `ENV` in Dockerfiles.',
          'Use `--mount=type=secret` for private registries or SSH keys during `RUN`.',
          'Use `--mount=type=cache` for `/root/.npm`, `/root/.cache/pip`, or `/go/pkg/mod`.'
        ],
        codeSample: {
          title: 'Zero-Leak BuildKit Secret + Cache Mount Dockerfile',
          description: 'Builds with private registry auth leaving 0 traces in layers',
          language: 'dockerfile',
          code: `# syntax=docker/dockerfile:1
FROM node:22-bookworm-slim
WORKDIR /app
COPY package*.json ./
RUN --mount=type=cache,target=/root/.npm \\
    --mount=type=secret,id=npmrc,target=/root/.npmrc \\
    npm ci --omit=dev

# Build command:
# docker build --secret id=npmrc,src=$HOME/.npmrc -t my-api:1.0 .`
        },
        quiz: [
          {
            id: 'q-dk-2-5',
            question: 'Why is passing a private token via `ARG GITHUB_TOKEN` in a Dockerfile unsafe?',
            options: [
              'BuildKit rejects uppercase ARG names',
              'ARG values are recorded in image build metadata (`docker history`) and persist in layers for anyone who pulls the image',
              'ARG disables layer caching',
              'ARG only works on Windows'
            ],
            correctIndex: 1,
            explanation: '`docker history` exposes build `ARG`s plainly; use `--mount=type=secret` so secrets never enter image metadata or layers.'
          },
          {
            id: 'q-dk-2-6',
            question: 'What does `RUN --mount=type=cache,target=/root/.npm npm ci` accomplish?',
            options: [
              'Stores npm packages inside the final image forever',
              'Persists the npm download cache across builds on the builder host without bloating the final image layer',
              'Disables package-lock.json verification',
              'Mounts your host root directory'
            ],
            correctIndex: 1,
            explanation: 'Cache mounts live outside the final image filesystem while letting subsequent builds reuse downloaded tarballs.'
          }
        ],
        badgeReward: 'BuildKit Wizard'
      },
      {
        id: 'cmd-entrypoint-shell-exec',
        title: '`CMD` vs `ENTRYPOINT` & Shell Form vs Exec Form',
        subtitle: 'Composable CLI containers, JSON bracket execve() & `exec "$@"` entrypoint scripts',
        chapterId: 'ch-builds',
        level: 'Intermediate',
        estimatedMinutes: 7,
        playgroundType: 'layers',
        summary: 'Combine `ENTRYPOINT` (fixed executable) with `CMD` (default arguments), understand why Shell Form breaks `CMD` overrides and signals, and write `exec "$@"` wrapper scripts.',
        realWorldScenarioTitle: 'Making One Container Image Work for Both API Server and CLI Migrations',
        realWorldScenarioDescription: 'Setting `ENTRYPOINT ["node", "dist/cli.js"]` with `CMD ["serve"]` let `docker run myimg` start the server while `docker run myimg migrate` ran migrations cleanly.',
        mentalModelAnalogy: '`ENTRYPOINT` is the power tool; `CMD` is the default drill bit that callers can easily swap on `docker run`.',
        underTheHoodNotes: [
          'If `ENTRYPOINT` is in Shell Form (`ENTRYPOINT node app.js`), Docker wraps it in `/bin/sh -c` and **completely ignores** any `CMD` arguments!',
          'In JSON Exec Form (`["node", "app.js"]`), `CMD` arguments are appended directly after `ENTRYPOINT` arguments.',
          'Always end custom `docker-entrypoint.sh` scripts with `exec "$@"` so your app replaces the shell script as PID 1.'
        ],
        keyTakeaways: [
          'Always prefer JSON Exec Form `["bin", "arg"]` for both `ENTRYPOINT` and `CMD`.',
          'Use `ENTRYPOINT` + `CMD` together when building configurable tool/service containers.',
          'End wrapper scripts with `exec "$@"` to hand PID 1 directly to your app.'
        ],
        codeSample: {
          title: 'Composable ENTRYPOINT + CMD & `exec "$@"` Wrapper',
          description: 'Supports default server start or subcommand overrides cleanly',
          language: 'dockerfile',
          code: `FROM node:22-alpine
WORKDIR /app
COPY dist ./dist
ENTRYPOINT ["node", "dist/cli.js"]
CMD ["serve", "--port", "3000"]

# Default:  docker run my-app           -> node dist/cli.js serve --port 3000
# Override: docker run my-app migrate   -> node dist/cli.js migrate`
        },
        quiz: [
          {
            id: 'q-dk-2-7',
            question: 'What happens if you combine `ENTRYPOINT ["python", "app.py"]` with `CMD ["--port", "8000"]` and run `docker run myimg --port 9000`?',
            options: [
              'Docker runs `--port 9000` without python',
              'Docker replaces `CMD` with `["--port", "9000"]` and executes `python app.py --port 9000`',
              'Docker throws a syntax error',
              'Both `--port 8000` and `--port 9000` run'
            ],
            correctIndex: 1,
            explanation: 'Arguments passed after the image name in `docker run` override `CMD` while keeping `ENTRYPOINT` intact.'
          },
          {
            id: 'q-dk-2-8',
            question: 'Why must a `docker-entrypoint.sh` bash script end with `exec "$@"`?',
            options: [
              'To run the app in the background',
              'So your application process replaces the bash script and becomes PID 1 (receiving `SIGTERM` properly)',
              'To delete temporary volumes',
              'To enable host networking'
            ],
            correctIndex: 1,
            explanation: '`exec "$@"` replaces the current shell process with the target command instead of spawning a child under `/bin/sh`.'
          }
        ],
        badgeReward: 'Entrypoint Pro'
      },
      {
        id: 'oci-multiarch-buildx',
        title: 'Multi-Arch `buildx`, Registry Auth & CI Remote Caching',
        subtitle: 'Shipping `amd64` + `arm64` to Docker Hub / GHCR, SemVer vs Git SHA tags & `--cache-from`',
        chapterId: 'ch-builds',
        level: 'Advanced',
        estimatedMinutes: 9,
        playgroundType: 'layers',
        summary: 'Build multi-architecture OCI manifests (`linux/amd64`, `linux/arm64`) with `docker buildx`, authenticate cleanly to Docker Hub / GHCR, tag immutably with SemVer + Git SHA (never `:latest` in prod), and use remote registry/GHA caching for fast CI/CD.',
        realWorldScenarioTitle: 'Multi-Arch CI Pipelines That Finish in 20 Seconds Instead of 8 Minutes',
        realWorldScenarioDescription: 'Mac M-series builds crashed on x86 prod (`exec format error`), `:latest` hid which commit was live, and fresh GitHub Actions runners rebuilt from scratch. Switching to `buildx` with `--platform`, `--cache-from=type=gha`, and `sha-` tags solved all three.',
        mentalModelAnalogy: 'An OCI Image Index is a bilingual menu under one tag, while `--cache-from type=gha` is a shared CI pantry so fresh runners don’t re-chop onions every build.',
        underTheHoodNotes: [
          'Authenticate to private registries cleanly in CI via `echo "$TOKEN" | docker login ghcr.io -u "$USER" --password-stdin` (avoid passing passwords directly as CLI flags).',
          'Tag production images with **SemVer (`1.4.2`) + Git SHA (`sha-8f3c1a2`)** — NEVER deploy mutable `:latest` tags in production, or rollbacks and Kubernetes drift become impossible!',
          'Use `--cache-from type=gha --cache-to type=gha,mode=max` (or `type=registry,ref=...:buildcache`) so ephemeral CI runners reuse BuildKit layers across runs, and use `$BUILDPLATFORM` cross-compilation in Go/Rust/TS to avoid slow QEMU.'
        ],
        keyTakeaways: [
          'Publish multi-arch images (`linux/amd64,linux/arm64`) with `docker buildx build --push`.',
          'Tag images with SemVer + immutable Git SHA (`sha-8f3c1a2`) and ban `:latest` in production.',
          'Enable `--cache-from` / `--cache-to` in CI and `--platform=$BUILDPLATFORM` for fast cross-compilation.'
        ],
        codeSample: {
          title: 'CI/CD Multi-Arch Buildx + GHCR Push + Remote Cache',
          description: 'Authenticates to GHCR, caches layers remotely & tags by Git SHA',
          language: 'bash',
          code: `# 1. Secure non-interactive registry login (Docker Hub or GHCR):
echo "$GITHUB_TOKEN" | docker login ghcr.io -u "$GITHUB_ACTOR" --password-stdin

# 2. Multi-arch build with remote GHA cache, SBOM, provenance & immutable SHA tag:
docker buildx build \\
  --platform linux/amd64,linux/arm64 \\
  --cache-from type=gha \\
  --cache-to type=gha,mode=max \\
  --sbom=true --provenance=true \\
  -t ghcr.io/edxpro/api:sha-8f3c1a2 \\
  -t ghcr.io/edxpro/api:1.4.2 \\
  --push .`
        },
        quiz: [
          {
            id: 'q-dk-2-9',
            question: 'Why is deploying `:latest` in production Kubernetes/Compose manifests dangerous compared to Git SHA or SemVer tags?',
            options: [
              '`:latest` disables HTTPS',
              '`:latest` is a mutable tag that silently changes meaning on every push, breaking reproducibility, auditability, and deterministic rollbacks',
              '`:latest` only runs on ARM64',
              'Docker Hub deletes `:latest` daily'
            ],
            correctIndex: 1,
            explanation: 'Mutable `:latest` tags hide which exact build/commit is deployed and prevent reliable rollbacks or image-pull consistency across nodes.'
          },
          {
            id: 'q-dk-2-10',
            question: 'How do `--cache-from` and `--cache-to` (e.g. `type=gha` or `type=registry`) speed up ephemeral GitHub Actions / GitLab CI Docker builds?',
            options: [
              'They skip running tests',
              'They store and restore BuildKit intermediate layer caches remotely across fresh stateless CI runners',
              'They disable multi-stage builds',
              'They compress `node_modules` into `scratch`'
            ],
            correctIndex: 1,
            explanation: 'Because CI runners start with an empty local Docker cache, remote cache backends let BuildKit reuse unchanged dependency layers across runs.'
          }
        ],
        badgeReward: 'Multi-Arch Voyager'
      }
    ]
  },

  // ==================== CHAPTER 3: CONTAINER NETWORKING & VOLUMES ====================
  {
    id: 'ch-network',
    number: 3,
    title: 'Container Networking, Virtual Interfaces & Volumes',
    subtitle: 'veth pairs & 127.0.0.11 DNS, localhost vs host.docker.internal, iptables traps & Volumes/Logging',
    description: 'Master how packets travel across veth pairs and Linux bridges, why user-defined networks unlock automatic DNS, how to avoid UFW firewall bypasses on `-p`, and how to persist data and rotate logs.',
    level: 'Intermediate',
    iconName: 'Network',
    color: 'from-indigo-500 to-violet-600',
    gradient: 'from-indigo-500/20 via-violet-500/10 to-transparent',
    topics: [
      {
        id: 'bridge-veth-dns',
        title: 'Bridge Networks, `veth` Pairs & Embedded DNS (`127.0.0.11`)',
        subtitle: 'Why container-name DNS fails on the default `bridge` and how custom networks fix it',
        chapterId: 'ch-network',
        level: 'Intermediate',
        estimatedMinutes: 8,
        playgroundType: 'network',
        summary: 'Trace packets through `eth0` -> `veth` pairs -> Linux bridge, and use user-defined bridge networks for automatic `127.0.0.11` DNS service discovery and network segmentation.',
        realWorldScenarioTitle: 'Segmenting Frontend, API & Database Networks Cleanly',
        realWorldScenarioDescription: 'Putting `nginx`, `api`, and `postgres` on one flat network exposed the DB to edge proxies. Splitting into `edge-net` (`nginx` + `api`) and `data-net` (`api` + `postgres`) isolated the database completely.',
        mentalModelAnalogy: 'A `veth` pair is a virtual Ethernet patch cable plugging each container into a smart bridge switch that includes its own `127.0.0.11` phonebook.',
        underTheHoodNotes: [
          'The legacy default `bridge` (`docker0`) intentionally omits embedded DNS; user-defined bridges attach Docker’s embedded DNS at `127.0.0.11` (`/etc/resolv.conf`).',
          'Containers on different user-defined bridges cannot reach each other unless a container (like an API) is explicitly attached to both networks.',
          'Docker Compose automatically creates a user-defined bridge per project, resolving services by service name (`postgres`, `redis`).'
        ],
        keyTakeaways: [
          'Always use user-defined bridge networks (never the default `bridge`) for multi-container apps.',
          'Containers resolve peers by container/service name via `127.0.0.11`.',
          'Isolate databases on an internal-only bridge (`--internal`) when they need zero outbound internet access.'
        ],
        codeSample: {
          title: 'Segmented User-Defined Networks With Embedded DNS',
          description: 'Isolates Postgres on an internal backend-only bridge',
          language: 'bash',
          code: `docker network create --internal data-net
docker network create edge-net

docker run -d --name db --network data-net postgres:17-alpine
docker run -d --name api --network data-net my-api:1.0
docker network connect edge-net api
# Now api reaches db:5432 via 127.0.0.11 DNS, while db has ZERO internet egress!`
        },
        quiz: [
          {
            id: 'q-dk-3-1',
            question: 'Why does `ping db` fail with "bad address" on the default `bridge` network (`docker0`), yet succeed on `docker network create app-net`?',
            options: [
              'ICMP is disabled on default bridge',
              'Automatic container-name DNS resolution (`127.0.0.11`) is only enabled on user-defined networks, not the legacy default bridge',
              'Default bridge blocks IPv4',
              'Postgres disables DNS'
            ],
            correctIndex: 1,
            explanation: 'Docker provides embedded DNS (`127.0.0.11`) only on user-defined bridge/overlay networks.'
          },
          {
            id: 'q-dk-3-2',
            question: 'What does `docker network create --internal data-net` enforce for containers attached only to `data-net`?',
            options: [
              'Disables TLS',
              'Blocks all outbound internet/external routing while allowing container-to-container traffic inside `data-net`',
              'Shares the host NIC',
              'Turns off volumes'
            ],
            correctIndex: 1,
            explanation: '`--internal` prevents default gateway egress, keeping sensitive databases isolated from external internet access.'
          }
        ],
        badgeReward: 'Bridge Builder'
      },
      {
        id: 'host-none-macvlan-overlay',
        title: 'Bridge vs Host vs None vs Overlay (& `host.docker.internal`)',
        subtitle: 'Choosing the right network driver and escaping container `localhost` confusion',
        chapterId: 'ch-network',
        level: 'Intermediate',
        estimatedMinutes: 7,
        playgroundType: 'network',
        summary: 'Compare `bridge`, `host`, `none`, `macvlan`, and `overlay` drivers, and connect containers to host-local services using `host.docker.internal`.',
        realWorldScenarioTitle: 'Sandboxing Untrusted PDF Parsers With `--network=none`',
        realWorldScenarioDescription: 'An image/PDF converter parsed untrusted user uploads. Launching worker containers with `--network=none` ensured even a zero-day parser exploit could never exfiltrate data or hit internal metadata IPs (`169.254.169.254`).',
        mentalModelAnalogy: 'Inside a container, `localhost` is your own hotel room phone; `host.docker.internal` is dialing the building’s front desk; `--network=none` unplugs the phone cord completely.',
        underTheHoodNotes: [
          'On Linux, pass `--add-host=host.docker.internal:host-gateway` (Docker 20.10+) so `host.docker.internal` works identically to Docker Desktop on Mac/Windows.',
          '`--network=host` skips the `NET` namespace completely — great for high-PPS monitoring agents, but loses port isolation.',
          '`--network=none` leaves only `lo` (`127.0.0.1`), ideal for batch processing untrusted files.'
        ],
        keyTakeaways: [
          '`localhost` inside a container ALWAYS refers to the container itself, never the host.',
          'Use `host.docker.internal` (+ `host-gateway` on Linux) to reach host services in dev.',
          'Use `--network=none` for untrusted batch/parser sandboxes.'
        ],
        codeSample: {
          title: 'Host Gateway Access & Air-Gapped Sandbox',
          description: 'Cross-platform host access and zero-network security sandbox',
          language: 'bash',
          code: `# 1. Connect containerized API to Postgres running on Linux/Mac/Win host:
docker run --rm \\
  --add-host=host.docker.internal:host-gateway \\
  -e DATABASE_URL=postgres://host.docker.internal:5432/app \\
  my-api:1.0

# 2. Run untrusted media converter with zero network interfaces:
docker run --rm --network=none -v ./in:/in:ro converter:1.0 /in/file.pdf`
        },
        quiz: [
          {
            id: 'q-dk-3-3',
            question: 'Your API container fails with `ECONNREFUSED 127.0.0.1:5432` when trying to reach PostgreSQL running directly on your laptop. Why?',
            options: [
              'Postgres blocks Docker',
              'Inside the container’s `NET` namespace, `127.0.0.1` is the container’s own loopback, not the host machine — use `host.docker.internal`',
              'Port 5432 is reserved for UDP',
              'OverlayFS blocks TCP'
            ],
            correctIndex: 1,
            explanation: 'Because each container has its own isolated network namespace, `localhost` / `127.0.0.1` stays inside the container.'
          },
          {
            id: 'q-dk-3-4',
            question: 'Which network mode gives a container ZERO external network access (only loopback `lo`), ideal for sandboxing untrusted file parsers?',
            options: ['--network=host', '--network=none', '--network=bridge', '--network=overlay'],
            correctIndex: 1,
            explanation: '`--network=none` disables external interfaces completely so compromised parser code cannot phone home or probe internal cloud metadata.'
          }
        ],
        badgeReward: 'Packet Router'
      },
      {
        id: 'port-publishing-iptables',
        title: 'Port Publishing (`-p`), `0.0.0.0` Binding & UFW Firewall Traps',
        subtitle: 'Why `EXPOSE` doesn’t publish ports, why apps must bind `0.0.0.0` & fixing `iptables` UFW bypasses',
        chapterId: 'ch-network',
        level: 'Intermediate',
        estimatedMinutes: 8,
        playgroundType: 'network',
        summary: 'Avoid the two classic port publishing bugs: binding `127.0.0.1` inside a container (blocking `-p`) and binding `0.0.0.0` on the host (exposing databases past UFW firewalls).',
        realWorldScenarioTitle: 'Closing an Accidentally Public Redis Port on a Linux VPS',
        realWorldScenarioDescription: 'A team enabled UFW blocking port 6379, yet `docker run -p 6379:6379 redis` inserted `DOCKER` `iptables` NAT rules that bypassed UFW completely! Switching to `-p 127.0.0.1:6379:6379` locked Redis to localhost immediately.',
        mentalModelAnalogy: 'Inside the container, bind `0.0.0.0` so visitors arriving at `eth0` can knock; on the host, bind `127.0.0.1:` so only your reverse proxy/SSH tunnel can reach the door.',
        underTheHoodNotes: [
          '`EXPOSE 3000` in a Dockerfile is purely documentation metadata (plus used by `-P` random publish); it opens ZERO ports on the host.',
          'Docker’s `PREROUTING` / `DOCKER` iptables chain routes published `-p 5432:5432` traffic BEFORE UFW’s `INPUT` chain sees it!',
          'Always omit `-p` completely for internal DBs accessed only over a Docker network, or bind `-p 127.0.0.1:5432:5432`.'
        ],
        keyTakeaways: [
          'Container apps MUST listen on `0.0.0.0` (not `127.0.0.1`) to accept `-p` traffic.',
          'Always prefix host port bindings with `127.0.0.1:` when sitting behind Nginx/Caddy, or omit `-p` for internal DBs.',
          '`EXPOSE` in a Dockerfile does not publish ports.'
        ],
        codeSample: {
          title: 'Firewall-Safe Port Publishing',
          description: 'Exposes web port only to host reverse proxy, never raw 0.0.0.0',
          language: 'bash',
          code: `# ✅ App inside listens on 0.0.0.0:3000; host exposes ONLY on loopback 127.0.0.1:
docker run -d -p 127.0.0.1:3000:3000 my-api:1.0

# ✅ Internal Postgres on app-net needs NO -p flag at all:
docker run -d --network app-net --name db postgres:17-alpine`
        },
        quiz: [
          {
            id: 'q-dk-3-5',
            question: 'Why does `docker run -p 5432:5432 postgres` on a Linux VPS often expose PostgreSQL to the public internet even when `ufw deny 5432` is active?',
            options: [
              'UFW only blocks UDP',
              'Docker writes `iptables` NAT/FORWARD rules that process `-p` traffic before UFW’s standard INPUT rules unless you bind `127.0.0.1:5432:5432`',
              'Postgres disables UFW automatically',
              '5432 is whitelisted by Linux'
            ],
            correctIndex: 1,
            explanation: 'Bare `-p 5432:5432` binds `0.0.0.0` on the host and routes through Docker’s `DOCKER` iptables chain, bypassing UFW input rules.'
          },
          {
            id: 'q-dk-3-6',
            question: 'Your Vite dev server inside a container prints `Local: http://127.0.0.1:5173`, and `curl localhost:5173` on your host fails with "Connection reset by peer". Why?',
            options: [
              'Vite is broken in Docker',
              'The server inside the container is bound only to container loopback `127.0.0.1`, ignoring `-p` traffic arriving on container `eth0` — pass `--host 0.0.0.0`',
              'You forgot EXPOSE 5173',
              'Docker blocks port 5173'
            ],
            correctIndex: 1,
            explanation: 'Port forwarding enters the container via `eth0`, so processes inside must listen on `0.0.0.0`.'
          }
        ],
        badgeReward: 'Firewall Guardian'
      },
      {
        id: 'volumes-bind-tmpfs',
        title: 'Named Volumes vs Bind Mounts vs `tmpfs`',
        subtitle: 'Data persistence, `:ro` config mounts, RAM-only `tmpfs` & macOS/Windows bind performance',
        chapterId: 'ch-network',
        level: 'Intermediate',
        estimatedMinutes: 7,
        playgroundType: 'network',
        summary: 'Choose cleanly between Docker Named Volumes (persistent DBs), Bind Mounts (dev source & `:ro` configs), and `tmpfs` (RAM-only scratch/secrets).',
        realWorldScenarioTitle: 'Fixing 10x Slow Next.js/Vite Hot Reloads on macOS Docker',
        realWorldScenarioDescription: 'Mounting the entire repo including 60,000 `node_modules` files over macOS VirtioFS slowed builds to a crawl. Moving `node_modules` into a Named Volume and mounting only `./src` restored instant hot-reloads.',
        mentalModelAnalogy: 'A Named Volume is an external SSD managed by Docker; a Bind Mount is a window into a host folder; `tmpfs` is an in-RAM scratchpad that evaporates on stop.',
        underTheHoodNotes: [
          'Prefer `--mount` syntax (`--mount type=volume,source=pgdata,target=/var/lib/postgresql/data`) in scripts for explicit clarity over `-v`.',
          'Mount configuration files read-only (`:ro`) so compromised apps cannot alter `/etc/nginx/nginx.conf`.',
          'Watch out for UID mismatches on Linux Bind Mounts: if container runs as UID `10001` and host folder is owned by `1000`, writes fail with `EACCES`!'
        ],
        keyTakeaways: [
          'Always store stateful databases in Named Volumes, never ephemeral container layers.',
          'Mount config files read-only (`:ro`).',
          'Use `tmpfs` for sensitive ephemeral files or fast temp caches.'
        ],
        codeSample: {
          title: 'Volume, Read-Only Bind & tmpfs Mounts',
          description: 'Explicit --mount syntax for persistence, config & RAM scratch',
          language: 'bash',
          code: `docker run -d --name api \\
  --mount type=volume,source=app_uploads,target=/app/uploads \\
  --mount type=bind,source="$(pwd)/config.json",target=/app/config.json,readonly \\
  --mount type=tmpfs,destination=/tmp,tmpfs-size=64m \\
  my-api:1.0`
        },
        quiz: [
          {
            id: 'q-dk-3-7',
            question: 'Which mount type stores files strictly in host RAM (never touching disk) and automatically clears them when the container stops?',
            options: ['Named Volume', 'Bind Mount', 'tmpfs mount', 'OverlayFS upperdir'],
            correctIndex: 2,
            explanation: '`tmpfs` lives purely in volatile memory, making it ideal for fast temporary scratch files and sensitive in-memory secrets.'
          },
          {
            id: 'q-dk-3-8',
            question: 'Why should Nginx/Caddy configuration files be mounted with `,readonly` (`:ro`)?',
            options: [
              'Nginx refuses writable configs',
              'Read-only mounts prevent a compromised container process from modifying host configuration files',
              'It compresses the config',
              'It enables HTTP/3'
            ],
            correctIndex: 1,
            explanation: 'Least-privilege `:ro` mounts ensure containers cannot tamper with host-managed configs.'
          }
        ],
        badgeReward: 'Storage Steward'
      },
      {
        id: 'logging-drivers-json-loki',
        title: 'Container Logging Drivers & Preventing Disk-Full Outages',
        subtitle: 'Why default `json-file` grows infinitely, `max-size` rotation, `local` driver & `stdout` 12-Factor logs',
        chapterId: 'ch-network',
        level: 'Intermediate',
        estimatedMinutes: 7,
        playgroundType: 'network',
        summary: 'Configure `max-size` / `max-file` log rotation or the compressed `local` logging driver so chatty containers never fill `/var/lib/docker` and crash production hosts.',
        realWorldScenarioTitle: 'Rescuing a Server Outage Caused by a 90GB `*-json.log` File',
        realWorldScenarioDescription: 'A noisy debug loop filled the host root SSD with a 90GB Docker JSON log file. Configuring `"log-driver": "local"` with `max-size: 20m` in `/etc/docker/daemon.json` prevented future disk-full crashes.',
        mentalModelAnalogy: 'Default `json-file` is a receipt printer with an infinite roll of paper that eventually buries the entire store unless you add `max-size` scissors.',
        underTheHoodNotes: [
          'Docker’s default `json-file` driver has `max-size = -1` (unlimited!). Always override it in `/etc/docker/daemon.json`.',
          'Docker’s `local` driver uses compact binary encoding + automatic gzip rotation (100MB total by default) with near-zero CPU overhead.',
          'Write structured JSON logs to `stdout`/`stderr` rather than `/var/log/app.log` inside the container.'
        ],
        keyTakeaways: [
          'Always cap Docker logs (`max-size`, `max-file`) in `/etc/docker/daemon.json` or `compose.yaml`.',
          'Log structured JSON to `stdout`/`stderr` instead of files inside OverlayFS.',
          'Use `local`, Fluentd, Vector, or Grafana Loki drivers in production.'
        ],
        codeSample: {
          title: 'Global Docker Log Rotation (/etc/docker/daemon.json)',
          description: 'Caps rotated log files to prevent host disk exhaustion',
          language: 'json',
          code: `{
  "log-driver": "local",
  "log-opts": {
    "max-size": "20m",
    "max-file": "5"
  }
}`
        },
        quiz: [
          {
            id: 'q-dk-3-9',
            question: 'What happens on a fresh Docker Engine install if you leave the default `json-file` logging driver unconfigured on a chatty production container?',
            options: [
              'Docker rotates logs at 10MB automatically',
              'Logs grow unboundedly in `/var/lib/docker/containers/` until the host disk fills to 100%',
              'Logs are discarded after 1 hour',
              'Logs are sent to syslog automatically'
            ],
            correctIndex: 1,
            explanation: 'Default `json-file` has no size cap unless `max-size` and `max-file` are explicitly configured.'
          },
          {
            id: 'q-dk-3-10',
            question: 'Where should containerized applications write their logs according to 12-Factor best practices?',
            options: [
              '/var/log/app/error.log inside OverlayFS',
              'Structured JSON to `stdout` and `stderr` so Docker’s logging driver handles rotation and forwarding',
              'Inside PostgreSQL tables',
              'Into `/tmp` tmpfs'
            ],
            correctIndex: 1,
            explanation: 'Writing to `stdout`/`stderr` lets container runtimes and log collectors capture, rotate, and ship logs uniformly without bloating container layers.'
          }
        ],
        badgeReward: 'Log Rotator'
      }
    ]
  },

  // ==================== CHAPTER 4: DOCKER COMPOSE & WORKFLOWS ====================
  {
    id: 'ch-compose',
    number: 4,
    title: 'Docker Compose & Multi-Container Workflows',
    subtitle: 'service_healthy ordering, profiles & watch, .env vs secrets, healthchecks & dev mounts',
    description: 'Orchestrate multi-service stacks cleanly with modern `compose.yaml`: readiness-aware `depends_on`, file-based secrets, curl-free healthchecks, profiles, and fast hot-reload workflows.',
    level: 'Intermediate',
    iconName: 'GitBranch',
    color: 'from-emerald-500 to-teal-600',
    gradient: 'from-emerald-500/20 via-teal-500/10 to-transparent',
    topics: [
      {
        id: 'compose-services-profiles',
        title: 'Compose Stacks, `service_healthy`, `profiles` & `watch`',
        subtitle: 'Fixing cold-start race conditions with readiness checks & keeping dev stacks modular',
        chapterId: 'ch-compose',
        level: 'Intermediate',
        estimatedMinutes: 7,
        playgroundType: 'compose',
        summary: 'Replace race-prone `depends_on: [db]` with `condition: service_healthy`, toggle optional debug UIs via `profiles`, and use `docker compose watch` for live dev.',
        realWorldScenarioTitle: 'Stopping `ECONNREFUSED` Cold-Start Crashes in CI Integration Tests',
        realWorldScenarioDescription: 'API integration tests failed 40% of the time in CI because the API booted faster than Postgres initialized. Adding `pg_isready` healthcheck + `condition: service_healthy` achieved 100% deterministic CI runs.',
        mentalModelAnalogy: 'Plain `depends_on` waits for the barista to walk into the shop; `condition: service_healthy` waits until the espresso machine is actually hot and pulling shots.',
        underTheHoodNotes: [
          'Modern Docker Compose (`docker compose` v2) uses `compose.yaml` and does NOT require the obsolete top-level `version:` field.',
          'Combine `depends_on: { db: { condition: service_healthy } }` with a real `healthcheck:` on `db`, and use `--profile tools` for optional admin UIs.',
          '2026 Local AI & Agent Bonus: Docker Compose now pairs with **Docker Model Runner (`docker model`)** and **Docker MCP Toolkit (`docker mcp`)** to orchestrate local LLMs (`models:` in Compose) and isolated MCP tool servers right alongside your app + Postgres containers!'
        ],
        keyTakeaways: [
          'Never rely on bare `depends_on: [db]` for databases — use `condition: service_healthy`.',
          'Use `profiles:` to keep optional GUI/admin containers out of default startup.',
          'Explore `docker model` & `docker mcp` when running local LLMs and sandboxed MCP tool servers in Compose.'
        ],
        codeSample: {
          title: 'Deterministic compose.yaml With Healthcheck & Profiles',
          description: 'Waits for Postgres readiness and gates optional admin tools',
          language: 'yaml',
          code: `services:
  db:
    image: postgres:17-alpine
    environment:
      POSTGRES_USER: app
      POSTGRES_PASSWORD: dev
    healthcheck:
      test: ["CMD-SHELL", "pg_isready -U app"]
      interval: 3s
      retries: 10

  api:
    build: .
    depends_on:
      db:
        condition: service_healthy

  pgadmin:
    image: dpage/pgadmin4
    profiles: ["tools"]`
        },
        quiz: [
          {
            id: 'q-dk-4-1',
            question: 'Why does `depends_on: [db]` alone NOT prevent an API container from getting `ECONNREFUSED` on startup?',
            options: [
              'Compose ignores `depends_on`',
              'Default `depends_on` only waits for the `db` container to start (`running`), not for Postgres inside to finish initializing and accept connections',
              'Compose starts services in reverse alphabetical order',
              'Bridge networks block startup traffic'
            ],
            correctIndex: 1,
            explanation: 'Use `condition: service_healthy` paired with a `healthcheck` like `pg_isready` so Compose waits for true application readiness.'
          },
          {
            id: 'q-dk-4-2',
            question: 'How do `profiles` help keep a `compose.yaml` stack lightweight for daily development?',
            options: [
              'They compress container images',
              'Services tagged with `profiles: ["tools"]` don’t start on `docker compose up` unless `--profile tools` is explicitly passed',
              'They auto-create Kubernetes pods',
              'They disable logging'
            ],
            correctIndex: 1,
            explanation: 'Profiles let you keep optional admin UIs, seeders, or debuggers in the same file without running them every time.'
          }
        ],
        badgeReward: 'Compose Conductor'
      },
      {
        id: 'compose-env-secrets',
        title: 'Compose `.env` Interpolation vs `env_file` vs `secrets`',
        subtitle: 'Variable precedence rules and keeping credentials out of `docker inspect` via `/run/secrets`',
        chapterId: 'ch-compose',
        level: 'Intermediate',
        estimatedMinutes: 7,
        playgroundType: 'compose',
        summary: 'Distinguish Compose `.env` template substitution from `env_file:` runtime injection, and mount sensitive passwords safely under `/run/secrets/` using Compose `secrets:`.',
        realWorldScenarioTitle: 'Removing Plaintext DB Passwords From `docker inspect` Output',
        realWorldScenarioDescription: 'Audit logs showed database passwords in `docker inspect` via `environment:`. Switching to `secrets:` + `POSTGRES_PASSWORD_FILE: /run/secrets/db_password` secured credentials cleanly.',
        mentalModelAnalogy: 'Environment variables are pinned to your shirt (`docker inspect`); `/run/secrets/` files stay tucked inside a locked pocket.',
        underTheHoodNotes: [
          '`.env` in the Compose directory populates `${VAR}` placeholders inside `compose.yaml` (it does NOT automatically inject into containers unless referenced!).',
          '`env_file: .env.app` injects key=value pairs directly into the container’s environment.',
          'Shell environment variables override `.env` interpolation values during `docker compose up`.'
        ],
        keyTakeaways: [
          'Know the difference between `.env` (Compose YAML interpolation) and `env_file:` (container env vars).',
          'Use `secrets:` + `*_FILE` env vars for passwords and private keys.',
          'Commit `.env.example`, never `.env` or `./secrets/` files.'
        ],
        codeSample: {
          title: 'File-Based Compose Secrets With *_FILE Convention',
          description: 'Mounts db_pass cleanly at /run/secrets/db_pass',
          language: 'yaml',
          code: `services:
  db:
    image: postgres:17-alpine
    environment:
      POSTGRES_PASSWORD_FILE: /run/secrets/db_pass
    secrets:
      - db_pass

secrets:
  db_pass:
    file: ./secrets/db_pass.txt`
        },
        quiz: [
          {
            id: 'q-dk-4-3',
            question: 'In Docker Compose, what is the difference between a `.env` file in the project root and `env_file:` inside a service?',
            options: [
              'They are identical',
              'Root `.env` substitutes `${VAR}` placeholders inside `compose.yaml`, while `env_file:` injects variables into the container’s runtime environment',
              'env_file encrypts variables',
              '.env only works on Windows'
            ],
            correctIndex: 1,
            explanation: 'Root `.env` controls Compose file interpolation; `env_file:` passes environment variables into the container process.'
          },
          {
            id: 'q-dk-4-4',
            question: 'Why do official Postgres, MySQL, and Redis images support `*_FILE` environment variables like `POSTGRES_PASSWORD_FILE`?',
            options: [
              'To read passwords from secure read-only mounted files (`/run/secrets/...`) instead of exposing plaintext secrets in `docker inspect`',
              'To store passwords in browser localStorage',
              'To disable authentication',
              'To speed up SQL joins'
            ],
            correctIndex: 0,
            explanation: 'Reading secrets from `/run/secrets/` avoids leaking credentials in `docker inspect` and child process environments.'
          }
        ],
        badgeReward: 'Secret Keeper'
      },
      {
        id: 'healthchecks-restart-policies',
        title: '`HEALTHCHECK` Probes & Restart Policies',
        subtitle: 'Curl-free probes for Distroless, `start_period` warmup & `unless-stopped` vs `always`',
        chapterId: 'ch-compose',
        level: 'Intermediate',
        estimatedMinutes: 7,
        playgroundType: 'compose',
        summary: 'Write lightweight `HEALTHCHECK` probes that work without `curl`, tune `start_period` for slow-booting apps, and pick the right restart policy.',
        realWorldScenarioTitle: 'Auto-Recovering Services After Unattended Security Reboots',
        realWorldScenarioDescription: 'Containers without a `restart:` policy stayed offline after a kernel reboot. Adding `restart: unless-stopped` and a Node `fetch()` healthcheck restored automatic recovery and liveness tracking.',
        mentalModelAnalogy: '`HEALTHCHECK` is a pulse oximeter checking if the app actually responds, not just whether its PID is still breathing.',
        underTheHoodNotes: [
          'In slim/Distroless images without `curl` or `wget`, use `node -e "fetch(...)"` or `python -c "urllib.request..."` or a tiny static `/health` binary.',
          'Set `start_period: 30s` so slow JVM/Spring Boot startups don’t burn `retries` and get marked `unhealthy` while booting.',
          '`restart: unless-stopped` restarts after crashes and host reboots, while respecting manual `docker stop`.'
        ],
        keyTakeaways: [
          'Don’t install `curl` in production images just for healthchecks — use native Node/Python or static probes.',
          'Set `start_period` generous enough for cold boots.',
          'Use `restart: unless-stopped` for long-lived services and `on-failure` for one-shot workers.'
        ],
        codeSample: {
          title: 'Curl-Free Healthcheck & Restart Policy',
          description: 'Uses built-in Node fetch without adding curl CVEs',
          language: 'yaml',
          code: `services:
  api:
    image: my-api:1.0
    restart: unless-stopped
    healthcheck:
      test: ["CMD", "node", "-e", "fetch('http://127.0.0.1:3000/healthz').then(r => process.exit(r.ok ? 0 : 1)).catch(() => process.exit(1))"]
      interval: 15s
      timeout: 3s
      start_period: 20s
      retries: 3`
        },
        quiz: [
          {
            id: 'q-dk-4-5',
            question: 'What is the difference between `restart: always` and `restart: unless-stopped`?',
            options: [
              'No difference',
              'If you manually `docker stop` a container and later reboot the host/daemon, `always` restarts it anyway, whereas `unless-stopped` keeps it stopped',
              '`unless-stopped` ignores crashes',
              '`always` deletes volumes'
            ],
            correctIndex: 1,
            explanation: '`unless-stopped` respects explicit manual `docker stop` commands across daemon restarts.'
          },
          {
            id: 'q-dk-4-6',
            question: 'What is the purpose of `start_period` in a `HEALTHCHECK` configuration?',
            options: [
              'Delays container network attachment',
              'Provides a startup grace period during which failed probes do not count toward the `retries` unhealthy threshold',
              'Restarts the container every N seconds',
              'Sets CPU quota'
            ],
            correctIndex: 1,
            explanation: '`start_period` prevents slow-starting apps (like JVM or heavy migrations) from being flagged `unhealthy` before they finish booting.'
          }
        ],
        badgeReward: 'Pulse Monitor'
      },
      {
        id: 'dev-containers-hot-reload',
        title: 'DevContainers, `node_modules` Shadowing & Prod Overrides',
        subtitle: 'Fixing bind-mount dependency wipes, `compose.watch` & clean `compose.prod.yaml` splits',
        chapterId: 'ch-compose',
        level: 'Intermediate',
        estimatedMinutes: 7,
        playgroundType: 'compose',
        summary: 'Prevent `.:/app` bind mounts from overwriting Linux `node_modules`/`.venv`, keep dev ergonomics separate from production, and adopt `devcontainer.json`.',
        realWorldScenarioTitle: 'Fixing "Cannot Find Module" When Mounting Local Code in Compose',
        realWorldScenarioDescription: 'Developers mounted `.:/app`, wiping out the container’s Linux-compiled native addons (`bcrypt`/`sharp`). Switching to `./src:/app/src` + a named `node_modules` volume fixed hot reload across Mac, Windows, and Linux.',
        mentalModelAnalogy: 'Mounting `.:/app` paints over the container’s pre-installed toolbox; adding a dedicated `/app/node_modules` volume punches a window so the Linux tools stay intact.',
        underTheHoodNotes: [
          'Better yet: mount ONLY `./src:/app/src` instead of `.:/app` — faster file watching on macOS/Windows AND zero dependency shadowing!',
          'Use `docker compose -f compose.yaml -f compose.prod.yaml up -d` to keep dev bind mounts and ports strictly out of production.',
          'VS Code DevContainers (`.devcontainer/devcontainer.json`) standardize team toolchains inside Docker.'
        ],
        keyTakeaways: [
          'Avoid mounting `.:/app` over container-installed `node_modules` or `.venv` — mount `./src` only or preserve deps in a volume.',
          'Keep dev volumes/ports separate from production using override files.',
          'Use `docker compose watch` for automatic sync/rebuild workflows.'
        ],
        codeSample: {
          title: 'Shadow-Free Dev Mounts & Compose Watch',
          description: 'Mounts only src/ and preserves Linux-compiled dependencies',
          language: 'yaml',
          code: `services:
  web:
    build:
      context: .
      target: dev
    volumes:
      - ./src:/app/src
      - web_deps:/app/node_modules
    develop:
      watch:
        - action: sync
          path: ./src
          target: /app/src
        - action: rebuild
          path: package-lock.json

volumes:
  web_deps:`
        },
        quiz: [
          {
            id: 'q-dk-4-7',
            question: 'Why does adding `volumes: [".:/app"]` in `compose.yaml` often cause `Cannot find module` or native binary crashes?',
            options: [
              'Docker deletes `package.json`',
              'The host directory bind mount overlays and hides the container’s `/app/node_modules` (or replaces Linux binaries with macOS/Windows ones)',
              'Bind mounts are read-only',
              'Compose disables `npm`'
            ],
            correctIndex: 1,
            explanation: 'Mounting `.` over `/app` masks the container’s installed `/app/node_modules` directory; mount `./src` only or add a volume at `/app/node_modules`.'
          },
          {
            id: 'q-dk-4-8',
            question: 'What does `develop.watch` (`docker compose watch`) do when `package-lock.json` changes?',
            options: [
              'Deletes the database volume',
              'Automatically triggers an image rebuild (`action: rebuild`) while syncing `./src` edits instantaneously',
              'Pushes to Docker Hub',
              'Restarts the host OS'
            ],
            correctIndex: 1,
            explanation: 'Compose Watch automates live file syncing for code edits and selective container rebuilds when lockfiles change.'
          }
        ],
        badgeReward: 'DevEnv Crafter'
      }
    ]
  },

  // ==================== CHAPTER 5: SECURITY HARDENING & SCANNING ====================
  {
    id: 'ch-security',
    number: 5,
    title: 'Security Hardening, Non-Root & Vulnerability Scanning',
    subtitle: 'Non-root USER & Rootless, cap-drop ALL, read-only rootfs, Trivy/Cosign & Distroless debugging',
    description: 'Harden containers to production zero-trust standards: drop UID 0 and all Linux capabilities, lock root filesystems read-only, scan & sign images in CI, and debug Distroless without shells.',
    level: 'Master',
    iconName: 'ShieldCheck',
    color: 'from-rose-500 to-orange-600',
    gradient: 'from-rose-500/20 via-orange-500/10 to-transparent',
    topics: [
      {
        id: 'non-root-rootless-docker',
        title: 'Non-Root `USER`, UID Mapping & Rootless Docker',
        subtitle: 'Why UID 0 inside a container is dangerous and how `USER nonroot` shrinks blast radius',
        chapterId: 'ch-security',
        level: 'Master',
        estimatedMinutes: 8,
        playgroundType: 'security',
        summary: 'Eliminate default root (UID 0) execution in containers using `USER` (`65532` / `node` / `appuser`), `--chown` permissions, and Rootless Docker/Podman.',
        realWorldScenarioTitle: 'Passing Kubernetes `runAsNonRoot: true` Admission Policies',
        realWorldScenarioDescription: 'A security policy rejected all pods running as UID 0. Adding `adduser -S appuser`, `COPY --chown=appuser`, and `USER appuser` (listening on port 3000) passed admission checks cleanly.',
        mentalModelAnalogy: 'Running a web app as UID 0 inside a container is handing the building’s master key to a coffee-shop cashier.',
        underTheHoodNotes: [
          'Without User Namespaces, UID 0 inside the container equals UID 0 on the host kernel — if an attacker escapes or writes to a mounted host directory, they own root!',
          'Non-root users cannot bind privileged ports `< 1024` (without `CAP_NET_BIND_SERVICE`) — simply listen on `3000`/`8080` inside the container and map `-p 80:3000` externally.',
          'Rootless Docker runs even `dockerd` without root privileges using `user_namespaces`.'
        ],
        keyTakeaways: [
          'Always set a non-root `USER` (or `USER nonroot` in Distroless) in every production Dockerfile.',
          'Listen on unprivileged ports (`>= 1024`) inside containers.',
          'Verify running containers with `docker exec <name> id` (never `uid=0`).'
        ],
        codeSample: {
          title: 'Non-Root Alpine / Distroless Dockerfile Pattern',
          description: 'Runs cleanly under Kubernetes runAsNonRoot: true',
          language: 'dockerfile',
          code: `FROM node:22-alpine
WORKDIR /app
RUN addgroup -g 10001 -S appgrp && adduser -u 10001 -S appuser -G appgrp
COPY --chown=10001:10001 dist ./dist
COPY --chown=10001:10001 node_modules ./node_modules
USER 10001:10001
EXPOSE 3000
CMD ["node", "dist/server.js"]`
        },
        quiz: [
          {
            id: 'q-dk-5-1',
            question: 'Why is running an application as default `root` (UID 0) inside a container risky even though namespaces are active?',
            options: [
              'Node.js runs slower as root',
              'UID 0 inside matches UID 0 on the host kernel (unless user namespaces remap it), magnifying the impact of any volume misconfig or container escape',
              'Root cannot access DNS',
              'Docker refuses to log stdout for root'
            ],
            correctIndex: 1,
            explanation: 'Least privilege dictates dropping UID 0 so compromised app processes hold minimal privileges even if isolation boundaries are tested.'
          },
          {
            id: 'q-dk-5-2',
            question: 'Your non-root container (`USER 10001`) crashes with `EACCES: permission denied` when binding port `80`. What is the cleanest fix?',
            options: [
              'Switch back to `USER root`',
              'Run with `--privileged`',
              'Configure the app inside the container to listen on port `3000` (or `8080`) and map `-p 80:3000` at the runtime/proxy',
              'Disable the NET namespace'
            ],
            correctIndex: 2,
            explanation: 'Non-root processes bind ports `>= 1024` effortlessly, and Docker/Kubernetes routes external port 80/443 to container port 3000/8080.'
          }
        ],
        badgeReward: 'Non-Root Defender'
      },
      {
        id: 'capabilities-seccomp-apparmor',
        title: 'Linux Capabilities (`--cap-drop=ALL`), Seccomp & AppArmor',
        subtitle: 'Stripping unused kernel powers, blocking dangerous syscalls & banning `--privileged`',
        chapterId: 'ch-security',
        level: 'Master',
        estimatedMinutes: 8,
        playgroundType: 'security',
        summary: 'Harden container runtime boundaries by dropping all 41 Linux capabilities (`--cap-drop=ALL`), keeping Seccomp syscall filtering active, and never deploying `--privileged`.',
        realWorldScenarioTitle: 'Blocking Raw-Packet Spoofing & Kernel Exploit Syscalls',
        realWorldScenarioDescription: 'Default Docker containers retain `CAP_NET_RAW`, permitting ARP/packet spoofing on shared bridges. Adding `cap_drop: [ALL]` in Compose and Kubernetes securityContext eliminated unnecessary kernel attack surfaces.',
        mentalModelAnalogy: 'Linux capabilities are individual superpowers; `--cap-drop=ALL` takes away launch codes and raw-socket superpowers that a web API never needed.',
        underTheHoodNotes: [
          'By default, Docker drops many dangerous capabilities (`CAP_SYS_ADMIN`) but still grants ~14 (including `CAP_NET_RAW`, `CAP_CHOWN`, `CAP_SETUID`).',
          'Docker’s default Seccomp profile blocks ~44 risky syscalls (`kexec_load`, `mount`, `reboot`, `ptrace` on older kernels) with virtually zero CPU cost.',
          '`--privileged` grants ALL capabilities, disables Seccomp/AppArmor, and exposes host `/dev` devices — equivalent to host root!'
        ],
        keyTakeaways: [
          'Always set `cap_drop: [ALL]` and only `cap_add` specific capabilities if strictly required.',
          'Never use `--privileged` in production.',
          'Keep Seccomp and AppArmor/SELinux profiles enabled.'
        ],
        codeSample: {
          title: 'Hardened Compose Runtime Security Block',
          description: 'Drops all capabilities and blocks privilege escalation',
          language: 'yaml',
          code: `services:
  api:
    image: my-api:1.0
    user: "10001:10001"
    cap_drop:
      - ALL
    security_opt:
      - no-new-privileges:true`
        },
        quiz: [
          {
            id: 'q-dk-5-3',
            question: 'What does `cap_drop: [ALL]` do when starting a typical web API container?',
            options: [
              'Stops the container from receiving HTTP requests',
              'Strips all Linux kernel capabilities (like `CAP_NET_RAW`, `CAP_CHOWN`, `CAP_SYS_ADMIN`) while normal unprivileged app execution works fine',
              'Disables cgroups memory limits',
              'Deletes `/bin/sh`'
            ],
            correctIndex: 1,
            explanation: 'Normal web servers listening on ports >= 1024 need zero Linux capabilities, so `cap_drop: [ALL]` safely removes unneeded kernel powers.'
          },
          {
            id: 'q-dk-5-4',
            question: 'Why should `--privileged` NEVER be used on production application containers?',
            options: [
              'It slows down DNS by 50%',
              'It disables Seccomp/AppArmor isolation, grants all Linux capabilities, and exposes host `/dev` devices — effectively giving host root',
              'It disables Docker Compose',
              'It forces Alpine Linux'
            ],
            correctIndex: 1,
            explanation: '`--privileged` removes almost every kernel security boundary separating the container from the host OS.'
          }
        ],
        badgeReward: 'Capability Stripper'
      },
      {
        id: 'readonly-rootfs-no-new-privs',
        title: '`--read-only` Rootfs, `no-new-privileges` & `docker.sock` Traps',
        subtitle: 'Making runtime filesystems immutable and avoiding the `/var/run/docker.sock` root-escape hole',
        chapterId: 'ch-security',
        level: 'Master',
        estimatedMinutes: 8,
        playgroundType: 'security',
        summary: 'Lock container filesystems with `read_only: true` + `noexec` `/tmp` `tmpfs`, enforce `no-new-privileges:true`, and protect `/var/run/docker.sock`.',
        realWorldScenarioTitle: 'Stopping Runtime Malware Drops With Immutable Rootfs',
        realWorldScenarioDescription: 'An RCE attempt tried to download a crypto-miner into `/tmp` and `/app`. Because the container ran with `read_only: true` and `/tmp` mounted `noexec`, the payload failed to write or execute.',
        mentalModelAnalogy: 'A `--read-only` container is an etched glass floor: attackers can’t write new tools onto disk, and `noexec` on `/tmp` refuses to run anything placed in temp RAM.',
        underTheHoodNotes: [
          'Pair `read_only: true` with `tmpfs: ["/tmp:rw,noexec,nosuid,size=64m"]` so frameworks needing `/tmp` still work without allowing binary execution.',
          '`no-new-privileges:true` prevents `setuid`/`setgid` binaries inside the image from escalating privileges.',
          'Never mount `/var/run/docker.sock` into web-facing containers — it allows creating privileged containers that bind-mount `/`!'
        ],
        keyTakeaways: [
          'Run stateless services with `read_only: true` and `noexec,nosuid` `/tmp` `tmpfs`.',
          'Always enable `no-new-privileges:true`.',
          'Treat `/var/run/docker.sock` as full host root access.'
        ],
        codeSample: {
          title: 'Immutable Read-Only Container With Safe `/tmp`',
          description: 'Blocks runtime file tampering and binary execution in /tmp',
          language: 'yaml',
          code: `services:
  api:
    image: my-api:1.0
    read_only: true
    tmpfs:
      - /tmp:rw,noexec,nosuid,nodev,size=64m
    cap_drop:
      - ALL
    security_opt:
      - no-new-privileges:true`
        },
        quiz: [
          {
            id: 'q-dk-5-5',
            question: 'Why is mounting `/var/run/docker.sock` into a web-facing dashboard container considered equivalent to giving it host root?',
            options: [
              'The socket exposes `/etc/shadow` directly',
              'Any process talking to `docker.sock` can tell the Docker daemon to spawn a `--privileged` container mounting host `/` and modify any file on the host',
              'It disables TLS',
              'It fills up OverlayFS'
            ],
            correctIndex: 1,
            explanation: 'Full access to the Docker daemon socket grants unrestricted control to create host-mounted privileged containers.'
          },
          {
            id: 'q-dk-5-6',
            question: 'When enabling `read_only: true` on an app that writes temporary files to `/tmp`, what flag prevents an attacker from executing a binary dropped into `/tmp`?',
            options: [
              'ro',
              'noexec (on the `/tmp` tmpfs mount)',
              'cached',
              'privileged'
            ],
            correctIndex: 1,
            explanation: 'Mounting `/tmp` as `tmpfs` with `noexec,nosuid` allows scratch writes while blocking execution of any binary inside `/tmp`.'
          }
        ],
        badgeReward: 'Immutable Sentinel'
      },
      {
        id: 'trivy-scout-supply-chain',
        title: 'CVE Scanning (Trivy / Scout), SHA-256 Digests & Cosign',
        subtitle: 'Eliminating `:latest` drift, gating CI on fixable CVEs & verifying signed images',
        chapterId: 'ch-security',
        level: 'Master',
        estimatedMinutes: 8,
        playgroundType: 'security',
        summary: 'Secure the container supply chain by pinning base images via `@sha256:` digests, scanning images with Trivy or Docker Scout in CI, and signing artifacts with Cosign.',
        realWorldScenarioTitle: 'Blocking a Critical OpenSSL CVE Before Production Deploy',
        realWorldScenarioDescription: 'GitHub Actions ran `trivy image --exit-code 1 --severity CRITICAL,HIGH --ignore-unfixed`, catching a newly disclosed vulnerability in an upstream base layer before deployment.',
        mentalModelAnalogy: 'A `:latest` tag is a movable sticky note; a `@sha256:` digest is a cryptographic fingerprint, and Cosign is the wax seal proving your CI built it.',
        underTheHoodNotes: [
          'Always pin base images with immutable digests (`FROM node:22-slim@sha256:...`) and let Renovate/Dependabot open PRs when patched digests ship.',
          'Use `--ignore-unfixed` in Trivy CI gates so teams focus on actionable CVEs that actually have upstream patches available.',
          'Use Sigstore **Cosign** (keyless OIDC signing in GitHub Actions) + Kyverno/OPA admission controllers to verify signatures in Kubernetes.'
        ],
        keyTakeaways: [
          'Never use `:latest` in production Dockerfiles or Kubernetes manifests — pin `@sha256:` digests.',
          'Run Trivy or Docker Scout in CI to fail builds on fixable `CRITICAL`/`HIGH` CVEs.',
          'Sign production images with Cosign and verify signatures at cluster admission.'
        ],
        codeSample: {
          title: 'Digest-Pinned Base + Trivy CI Gate',
          description: 'Fails CI on fixable Critical/High vulnerabilities',
          language: 'bash',
          code: `# Scan newly built image in CI and fail on fixable HIGH/CRITICAL CVEs:
trivy image --exit-code 1 --severity CRITICAL,HIGH --ignore-unfixed ghcr.io/edxpro/api:1.4.0

# Or with Docker Scout:
docker scout cves --only-severity critical,high --exit-code ghcr.io/edxpro/api:1.4.0`
        },
        quiz: [
          {
            id: 'q-dk-5-7',
            question: 'Why is `FROM node:22-slim@sha256:4a1b...` safer and more reproducible than `FROM node:latest`?',
            options: [
              'SHA-256 makes the image smaller',
              'Tags like `:latest` are mutable pointers that can change unexpectedly, whereas a `@sha256:` digest cryptographically pins exact immutable image layers',
              'Digests bypass Docker Hub rate limits',
              'Tags don’t work on Linux'
            ],
            correctIndex: 1,
            explanation: 'Digest pinning guarantees bit-for-bit identical base layers across builds and defends against tag hijacking.'
          },
          {
            id: 'q-dk-5-8',
            question: 'What does the `--ignore-unfixed` flag do in a `trivy image` CI security gate?',
            options: [
              'Ignores all Critical CVEs',
              'Reports/fails only on vulnerabilities where an upstream patch actually exists, preventing CI deadlocks on unpatchable noise',
              'Skips OS packages completely',
              'Auto-upgrades Node.js'
            ],
            correctIndex: 1,
            explanation: 'Filtering out unfixed noise keeps CI actionable so engineers patch real fixable CVEs immediately.'
          }
        ],
        badgeReward: 'Supply-Chain Guardian'
      },
      {
        id: 'production-debugging-nsenter',
        title: 'Debugging Distroless & Hardened Containers (`docker debug`, Ephemeral Sidecars & `buildx debug`)',
        subtitle: 'Inspecting shell-less Distroless / Docker Hardened Images (`docker dhi`) & stepping into failing builds',
        chapterId: 'ch-security',
        level: 'Master',
        estimatedMinutes: 8,
        playgroundType: 'security',
        summary: 'Debug hardened, shell-less Distroless and Docker Hardened Images (`docker dhi`) without bloating prod images: attach `docker debug` (`vim`, `curl`, `htop`), launch `--network container:` sidecars, or step interactively into failing Dockerfile builds with `docker buildx debug`.',
        realWorldScenarioTitle: 'Capturing Live `tcpdump` & Fixing Failing Builds Without Polluting Prod',
        realWorldScenarioDescription: 'A hardened Distroless container had intermittent upstream TLS drops and zero shell inside. Attaching `docker debug` / `nicolaka/netshoot` inspected live sockets in 30 seconds, while `docker buildx debug` stepped straight into a failing build layer.',
        mentalModelAnalogy: 'A patient doesn’t carry an MRI scanner inside their backpack 24/7 — the doctor attaches the diagnostic tool (`docker debug` / `netshoot`) temporarily when needed.',
        underTheHoodNotes: [
          '`docker debug <container>` attaches an isolated toolbox shell (`vim`, `curl`, `htop`) directly into shell-less Distroless or **Docker Hardened Images (`docker dhi`)** without altering the image!',
          'Running `docker run --rm -it --network container:my-api --pid container:my-api nicolaka/netshoot` drops `tcpdump`, `dig`, and `ss` into your target’s `NET` and `PID` namespaces (and `nsenter` works directly on Linux hosts).',
          '`BUILDX_EXPERIMENTAL=1 docker buildx debug --invoke /bin/sh build .` drops an interactive shell right inside a failing Dockerfile `RUN` step!'
        ],
        keyTakeaways: [
          'Keep production images minimal (Distroless or Docker Hardened Images `docker dhi`) — never install `curl`/`vim`/`tcpdump` in prod Dockerfiles.',
          'Attach `docker debug` or ephemeral `--network container:<id>` sidecars during live incidents.',
          'Use `docker buildx debug` to inspect failing build layers interactively, and `docker diff` / `docker cp` for shell-free forensics.'
        ],
        codeSample: {
          title: 'docker debug, Ephemeral Sidecar & buildx debug Toolkit',
          description: 'Debug running Distroless containers & failing Dockerfile builds cleanly',
          language: 'bash',
          code: `# 1. Built-in Docker Debug toolbox (vim, curl, htop) on Distroless / DHI:
docker debug my-hardened-api

# 2. Ephemeral network sidecar sharing target NET + PID namespaces:
docker run --rm -it \\
  --network container:my-hardened-api \\
  --pid container:my-hardened-api \\
  nicolaka/netshoot

# 3. Interactive breakpoint shell inside a failing Dockerfile RUN step:
BUILDX_EXPERIMENTAL=1 docker buildx debug --invoke /bin/sh build .`
        },
        quiz: [
          {
            id: 'q-dk-5-9',
            question: 'Your Distroless production container has no `/bin/sh` or `curl`, and you need to inspect its network traffic with `tcpdump`. What is the best practice?',
            options: [
              'Rebuild the production Dockerfile with `apt-get install tcpdump bash`',
              'Attach an ephemeral debug container (`docker debug` or `docker run --network container:target nicolaka/netshoot`) into its namespace',
              'Disable the NET namespace globally',
              'Switch to `FROM ubuntu:latest`'
            ],
            correctIndex: 1,
            explanation: 'Ephemeral debug containers share the target’s `NET`/`PID` namespaces on demand while keeping production images minimal and hardened.'
          },
          {
            id: 'q-dk-5-10',
            question: 'Which command lets you inspect which files a running container added or modified in its writable `upperdir` without entering a shell?',
            options: ['docker ps', 'docker diff <container>', 'docker history', 'docker pull'],
            correctIndex: 1,
            explanation: '`docker diff` lists added (`A`), changed (`C`), and deleted (`D`) paths inside the container’s OverlayFS writable layer.'
          }
        ],
        badgeReward: 'Container Surgeon'
      }
    ]
  }
];

export function getAllTopics(): Topic[] {
  return chapters.flatMap((c) => c.topics);
}

export function getTopicById(topicId: string): { topic: Topic; chapter: Chapter } | undefined {
  for (const chapter of chapters) {
    const topic = chapter.topics.find((t) => t.id === topicId);
    if (topic) {
      return { topic, chapter };
    }
  }
  return undefined;
}
