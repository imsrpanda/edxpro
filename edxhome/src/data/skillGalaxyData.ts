export type StackId = 'frontend' | 'backend' | 'devops' | 'ai' | 'qa';
export type SubdomainStatus = 'LIVE' | 'COMING_SOON';
export type DifficultyTier = 'Foundation' | 'Intermediate' | 'Advanced' | 'Masterclass';

export interface FeaturedModule {
  title: string;
  description: string;
  lessonCount: number;
}

export interface SubdomainNode {
  id: string;
  subdomain: string;
  domain: string;
  url: string;
  title: string;
  shortName: string;
  stackId: StackId;
  status: SubdomainStatus;
  lessonsCount: number;
  estimatedHours: string;
  difficulty: DifficultyTier;
  summary: string;
  description: string;
  tags: string[];
  prerequisites: string[]; // ids of prereq subdomains
  position: [number, number, number];
  featuredModules: FeaturedModule[];
  iconName: string;
}

export interface StackCluster {
  id: StackId;
  name: string;
  tagline: string;
  color: string;
  glowColor: string;
  status: SubdomainStatus;
  position: [number, number, number];
  subdomainIds: string[];
  description: string;
}

export interface PrerequisiteLink {
  id: string;
  source: string; // subdomain id
  target: string; // subdomain id
  label?: string;
  type: 'prerequisite' | 'recommended' | 'cluster';
}

export const STACK_CLUSTERS: Record<StackId, StackCluster> = {
  frontend: {
    id: 'frontend',
    name: 'Frontend Stack',
    tagline: 'Modern Web, V8 & Reactive UI Frameworks',
    color: '#06b6d4', // Cyan
    glowColor: 'rgba(6, 182, 212, 0.45)',
    status: 'LIVE',
    position: [-13, 2.5, 6],
    subdomainIds: ['html', 'css', 'js', 'ts', 'react', 'angular', 'vue'],
    description: 'Seven production-grade, highly deep masterclasses spanning semantic DOM architecture, modern CSS layout engines, V8 runtime internals, TypeScript type gymnastics, and reactive frameworks.'
  },
  backend: {
    id: 'backend',
    name: 'Backend Stack',
    tagline: 'High-Concurrency Engines, SQL & Distributed Systems',
    color: '#10b981', // Emerald
    glowColor: 'rgba(16, 185, 129, 0.45)',
    status: 'LIVE',
    position: [14, 3, 4],
    subdomainIds: ['node', 'java', 'python', 'dotnet', 'sql', 'api', 'dsa'],
    description: 'Microservices, asynchronous event loops, JVM HotSpot internals & Loom Virtual Threads, modern Python 3.12-3.13 free-threaded engines & TaskGroups, PostgreSQL indexing & query planner internals, .NET 10 LTS enterprise architectures, robust API contracts, and Master Data Structures & Algorithms.'
  },
  devops: {
    id: 'devops',
    name: 'DevOps & Cloud Stack',
    tagline: 'Containers, OCI, GitOps & Production Infrastructure',
    color: '#8b5cf6', // Violet
    glowColor: 'rgba(139, 92, 246, 0.45)',
    status: 'LIVE',
    position: [8, -6, -11],
    subdomainIds: ['docker', 'cicd', 'azure', 'linux'],
    description: 'Kernel namespaces, container runtimes, declarative infrastructure with Terraform, resilient CI/CD pipelines, and cloud-native architecture.'
  },
  ai: {
    id: 'ai',
    name: 'AI & Agents Stack',
    tagline: 'LLM Engineering, Vector Knowledge & Autonomous Swarms',
    color: '#f59e0b', // Amber
    glowColor: 'rgba(245, 158, 11, 0.45)',
    status: 'LIVE',
    position: [-9, 7, -10],
    subdomainIds: ['llm', 'rag', 'agents'],
    description: 'From attention mechanisms and structured outputs to retrieval-augmented generation pipelines, vector databases, and multi-agent coordination swarms.'
  },
  qa: {
    id: 'qa',
    name: 'QA & Automation Stack',
    tagline: 'Playwright E2E, Selenium WebDriver, Cucumber BDD & API Testing',
    color: '#f43f5e', // Rose
    glowColor: 'rgba(244, 63, 94, 0.45)',
    status: 'LIVE',
    position: [3, -9, 11],
    subdomainIds: ['playwright', 'selenium', 'cucumber', 'apitest'],
    description: 'End-to-end browser automation with Playwright and Selenium WebDriver, behavior-driven testing with Cucumber/Gherkin, and automated API & contract testing.'
  }
};

export const SUBDOMAIN_NODES: SubdomainNode[] = [
  // ==================== FRONTEND STACK (LIVE) ====================
  {
    id: 'html',
    subdomain: 'html',
    domain: 'html.edxpro.in',
    url: 'https://html.edxpro.in',
    title: 'HTML5 & Semantic Architecture',
    shortName: 'HTML5',
    stackId: 'frontend',
    status: 'LIVE',
    lessonsCount: 32,
    estimatedHours: '20 hrs',
    difficulty: 'Foundation',
    summary: 'Accessible, modern HTML5 semantics, Popover API, Web Components, and SEO infrastructure.',
    description: 'Master modern semantic HTML5, native popover and dialog elements, responsive media elements, accessible DOM tree construction, forms validation, and performance head tags.',
    tags: ['HTML5', 'Semantic Web', 'Popover API', 'Accessibility', 'Forms', 'Responsive Images'],
    prerequisites: [],
    position: [-21, 6.0, 7.5],
    iconName: 'FileCode2',
    featuredModules: [
      { title: 'Semantic DOM Hierarchy & Living Standard', description: 'Header, main, article, section, aside, footer, and ARIA roles.', lessonCount: 6 },
      { title: 'Interactive Native Elements & Popover API', description: 'Dialog, popover attribute, details/summary, and modal top layer.', lessonCount: 6 },
      { title: 'Advanced Modern Forms & Constraint Validation', description: 'Input types, form patterns, FormData, and native browser validations.', lessonCount: 7 },
      { title: 'Responsive Media, Picture & SVG Inlining', description: 'Picture, srcset, sizes, WebP/AVIF, lazy loading, and SVG sprites.', lessonCount: 6 },
      { title: 'SEO Architecture, Meta Tags & Web Security', description: 'OpenGraph, Twitter cards, JSON-LD schema, CSP, and rel attributes.', lessonCount: 7 }
    ]
  },
  {
    id: 'css',
    subdomain: 'css',
    domain: 'css.edxpro.in',
    url: 'https://css.edxpro.in',
    title: 'Modern CSS, Flexbox & Layout Architecture',
    shortName: 'CSS3',
    stackId: 'frontend',
    status: 'LIVE',
    lessonsCount: 32,
    estimatedHours: '24 hrs',
    difficulty: 'Foundation',
    summary: 'The Cascade, specificity mathematics, Box Model, Flexbox, Grid, Subgrid, Container Queries, and 60fps rendering.',
    description: 'Master modern CSS from the ground up: Cascade origin precedence, specificities, BFC mechanics, Flexbox axes, 2D Grid blueprints, Subgrid alignment, Container Queries, :has(), and compositor pipeline optimization.',
    tags: ['CSS', 'Cascade', 'Flexbox', 'CSS Grid', 'Subgrid', 'Container Queries', ':has()', 'OKLCH'],
    prerequisites: ['html'],
    position: [-19, 1.5, 0.5],
    iconName: 'Layout',
    featuredModules: [
      { title: 'CSS Foundations & The Cascade Engine', description: 'Rules, origins, specificity 4-tuple calculations, and inheritance.', lessonCount: 5 },
      { title: 'The Box Model, Flow & Formatting Contexts', description: 'border-box, margin collapsing, BFC, positioning, and stacking contexts.', lessonCount: 5 },
      { title: 'Modern Layouts: Flexbox & CSS Grid Mastery', description: 'Flex axes, alignment, 2D grid tracks, auto-fit repeat, and subgrid.', lessonCount: 5 },
      { title: 'Responsive Design & Container Queries', description: 'Range media queries, fluid typography with clamp(), and @container.', lessonCount: 3 },
      { title: 'Modern Selectors, Scoping & Cascade Layers', description: ':has() relational parent selectors, @layer priorities, and scoping.', lessonCount: 2 }
    ]
  },
  {
    id: 'js',
    subdomain: 'js',
    domain: 'js.edxpro.in',
    url: 'https://js.edxpro.in',
    title: 'Modern JavaScript & V8 Internals',
    shortName: 'JavaScript',
    stackId: 'frontend',
    status: 'LIVE',
    lessonsCount: 32,
    estimatedHours: '32 hrs',
    difficulty: 'Foundation',
    summary: 'Event loop, closures, prototypes, asynchronous patterns, and V8 optimization pipeline.',
    description: 'Deep dive into JavaScript execution context, microtasks vs macrotasks, memory leaks, Garbage Collection (Orinoco/Scavenger), closures, Proxies, and ES2024+ features.',
    tags: ['JavaScript', 'V8 Engine', 'Event Loop', 'Closures', 'Async/Await', 'Proxies', 'Prototypes'],
    prerequisites: ['html'],
    position: [-13, 6.5, -0.5],
    iconName: 'Code',
    featuredModules: [
      { title: 'V8 Execution Pipeline, Ignition & Turbofan', description: 'JIT compilation, bytecode, inline caching, and hidden classes.', lessonCount: 6 },
      { title: 'Memory Management, Scope Chain & Closures', description: 'Call stack, heap allocation, lexical environment, and circular references.', lessonCount: 6 },
      { title: 'Event Loop, Microtasks & Async Coordination', description: 'Promise microtask queue, macrotask queue, setImmediate, and AbortController.', lessonCount: 7 },
      { title: 'Prototypes, Classes & Metaprogramming', description: 'Prototypal inheritance, Proxy, Reflect, Symbol, and WeakMap.', lessonCount: 7 },
      { title: 'Modern ES2024+, Modules & Web Workers', description: 'ESM tree-shaking, top-level await, StructuredClone, and multithreading.', lessonCount: 6 }
    ]
  },
  {
    id: 'ts',
    subdomain: 'ts',
    domain: 'ts.edxpro.in',
    url: 'https://ts.edxpro.in',
    title: 'TypeScript & Type-Level Programming',
    shortName: 'TypeScript',
    stackId: 'frontend',
    status: 'LIVE',
    lessonsCount: 34,
    estimatedHours: '36 hrs',
    difficulty: 'Intermediate',
    summary: 'Conditional types, infer, template literals, branded types, and TS 5.8-6.0 native compiler alignment.',
    description: 'From structural subtyping to Turing-complete type calculations: Mapped types with key remapping, conditional infer, satisfies operator, erasableSyntaxOnly, and strict compiler configs.',
    tags: ['TypeScript', 'Type Gymnastics', 'Conditional Types', 'infer', 'satisfies', 'TS 5.8', 'Branded Types'],
    prerequisites: ['js'],
    position: [-7.5, 3.5, 3.5],
    iconName: 'Binary',
    featuredModules: [
      { title: 'Structural Typing & Core Type System', description: 'any vs unknown vs never, excess property checks, and narrowing.', lessonCount: 6 },
      { title: 'Generics, Generic Constraints & NoInfer<T>', description: 'Constrained generics, variance (in/out), and NoInfer inference barriers.', lessonCount: 7 },
      { title: 'Type-Level Gymnastics: infer & Mapped Types', description: 'Distributive conditional types, key remapping as [NewKey], and recursion.', lessonCount: 7 },
      { title: 'Modern Strict Flags & TS 5.8 - 6.0 Defaults', description: 'erasableSyntaxOnly, noUncheckedIndexedAccess, and bundler resolution.', lessonCount: 7 },
      { title: 'Branded Types & Production Result Monads', description: 'Nominal typing via tagging, zero-overhead validation, and railway error handling.', lessonCount: 7 }
    ]
  },
  {
    id: 'react',
    subdomain: 'react',
    domain: 'react.edxpro.in',
    url: 'https://react.edxpro.in',
    title: 'React 18+ & Fiber Architecture',
    shortName: 'React',
    stackId: 'frontend',
    status: 'LIVE',
    lessonsCount: 20,
    estimatedHours: '28 hrs',
    difficulty: 'Intermediate',
    summary: 'Fiber reconciliation, Concurrent Mode, custom hooks, Suspense, and state architecture.',
    description: 'Master the inner workings of React: Double-buffering Fiber trees, work loops, lane priorities, useEffect lifecycle traps, useTransition, useDeferredValue, and modern Zustand patterns.',
    tags: ['React', 'Fiber', 'Concurrent Mode', 'Hooks', 'Suspense', 'Zustand', 'React 19'],
    prerequisites: ['js', 'ts'],
    position: [-8.5, -2.5, 9.5],
    iconName: 'Atom',
    featuredModules: [
      { title: 'Fiber Architecture & Reconciliation Engine', description: 'Double-buffered trees, workLoopConcurrent, and fiber nodes.', lessonCount: 4 },
      { title: 'State Transitions, Lanes & Concurrent Features', description: 'useTransition, useDeferredValue, and urgent vs non-urgent updates.', lessonCount: 4 },
      { title: 'Production Hooks & Memoization Traps', description: 'useCallback/useMemo boundaries, custom hooks, and cleanup idioms.', lessonCount: 4 },
      { title: 'Streaming Suspense & Async Boundaries', description: 'Selective hydration, error boundaries, and modern data fetching.', lessonCount: 4 },
      { title: 'Predictable Global State with Zustand & Signals', description: 'Atomic selectors, transient updates, and context-free stores.', lessonCount: 4 }
    ]
  },
  {
    id: 'angular',
    subdomain: 'angular',
    domain: 'angular.edxpro.in',
    url: 'https://angular.edxpro.in',
    title: 'Angular Signals & Zoneless Era',
    shortName: 'Angular',
    stackId: 'frontend',
    status: 'LIVE',
    lessonsCount: 31,
    estimatedHours: '34 hrs',
    difficulty: 'Advanced',
    summary: 'Fine-grained Signals, Zoneless change detection, Standalone components, and RxJS interop.',
    description: 'Explore modern Angular without Zone.js: signal(), computed(), effect(), linkedSignal(), input(), output(), deferrable views (@defer), and enterprise Dependency Injection.',
    tags: ['Angular', 'Signals', 'Zoneless', 'Standalone', 'RxJS', '@defer', 'Dependency Injection'],
    prerequisites: ['ts'],
    position: [-14, -4.5, 13.5],
    iconName: 'Shield',
    featuredModules: [
      { title: 'Angular Signals Core Reactive Engine', description: 'Graph reactivity, glitched updates prevention, and computed signals.', lessonCount: 6 },
      { title: 'Zoneless Architecture & Change Detection', description: 'Disabling zone.js, push-based scheduling, and hydration.', lessonCount: 6 },
      { title: 'Standalone Components & Control Flow (@if, @for, @defer)', description: 'Modern template syntax, lazy loading with defer triggers, and signals input.', lessonCount: 7 },
      { title: 'Hierarchical Dependency Injection & Services', description: 'Environment injectors, element injectors, and multi-providers.', lessonCount: 6 },
      { title: 'RxJS Interop & Enterprise State Orchestration', description: 'toSignal(), toObservable(), takeUntilDestroyed(), and NgRx Signals.', lessonCount: 6 }
    ]
  },
  {
    id: 'vue',
    subdomain: 'vue',
    domain: 'vue.edxpro.in',
    url: 'https://vue.edxpro.in',
    title: 'Vue 3 <script setup> & Proxy Engine',
    shortName: 'Vue',
    stackId: 'frontend',
    status: 'LIVE',
    lessonsCount: 31,
    estimatedHours: '28 hrs',
    difficulty: 'Intermediate',
    summary: 'Composition API, reactive() vs ref(), compiler optimizations, and Pinia architecture.',
    description: 'Understand Vue 3 reactivity from scratch: TargetMap, Dep, effect tracking, trigger scheduling, shallowRef, custom composables, compile-time block trees, and Pinia stores.',
    tags: ['Vue 3', 'Composition API', 'Reactivity', 'Proxy', 'Pinia', 'Vite', '<script setup>'],
    prerequisites: ['js', 'ts'],
    position: [-20.5, -0.5, 13.0],
    iconName: 'Layers',
    featuredModules: [
      { title: 'Reactivity Engine & TargetMap Internals', description: 'Track & trigger mechanics, reactive proxies, and customRef.', lessonCount: 6 },
      { title: 'Composition API & <script setup> Ergonomics', description: 'defineProps, defineEmits, useSlots, and reactive destructuring.', lessonCount: 6 },
      { title: 'Compiler Optimizations & Block Trees', description: 'Dynamic patch flags, shape flags, hoisted vnodes, and SSR.', lessonCount: 6 },
      { title: 'State Architecture with Pinia', description: 'Setup stores, action subscriptions, plugins, and SSR hydration.', lessonCount: 6 },
      { title: 'Custom Directives, Plugins & Transitions', description: 'Teleport, Suspense, transition groups, and custom renderer API.', lessonCount: 7 }
    ]
  },

  // ==================== BACKEND STACK (LIVE TRACK ACTIVE) ====================
  {
    id: 'node',
    subdomain: 'node',
    domain: 'node.edxpro.in',
    url: 'https://node.edxpro.in',
    title: 'Node.js, Libuv & Microservices',
    shortName: 'Node.js',
    stackId: 'backend',
    status: 'LIVE',
    lessonsCount: 28,
    estimatedHours: '30 hrs',
    difficulty: 'Intermediate',
    summary: 'Event loop phases, Libuv thread pool, Streams & backpressure, Worker Threads, and high-throughput microservices.',
    description: 'Master Node.js runtime mechanics: V8 & Libuv architecture, event loop phases, buffer allocation, duplex backpressure streams, worker thread CPU pools, clustering, and memory leak profiling.',
    tags: ['Node.js', 'Libuv', 'Event Loop', 'Streams', 'Worker Threads', 'Fastify', 'Clustering', 'Memory Profiling'],
    prerequisites: ['js'],
    position: [8.5, 6.5, 0.5],
    iconName: 'Server',
    featuredModules: [
      { title: 'Node.js Architecture & The Libuv Event Loop', description: 'V8 boundary, event demultiplexer, timers, pending, poll, and check phases.', lessonCount: 4 },
      { title: 'Buffers, Binary Data & Encoding Internals', description: 'ArrayBuffer, Buffer.allocUnsafe, byte representations, and zero-copy slicing.', lessonCount: 4 },
      { title: 'Streams, Piping & Backpressure Mastery', description: 'Readable, Writable, Transform streams, highWaterMark, and stream.pipeline.', lessonCount: 4 },
      { title: 'Asynchronous Context & Native HTTP Modules', description: 'AsyncLocalStorage request tracing, native HTTP server, and AbortSignal.', lessonCount: 4 },
      { title: 'Multi-Threading, Worker Threads & Clustering', description: 'Worker threads, SharedArrayBuffer, Atomics, and cluster zero-downtime reloads.', lessonCount: 4 },
      { title: 'Production Diagnostics, Heap Dumps & Security', description: 'Heap snapshots, memory leaks, CPU flamegraphs, and graceful shutdown.', lessonCount: 4 },
      { title: 'Fastify Architecture, Clean APIs & Microservices', description: 'Fastify schema compilation, high-throughput routing, and plugin lifecycle.', lessonCount: 4 }
    ]
  },
  {
    id: 'java',
    subdomain: 'java',
    domain: 'java.edxpro.in',
    url: 'https://java.edxpro.in',
    title: 'Java 21+, Virtual Threads & Spring Boot 3',
    shortName: 'Java',
    stackId: 'backend',
    status: 'LIVE',
    lessonsCount: 33,
    estimatedHours: '36 hrs',
    difficulty: 'Masterclass',
    summary: 'Modern Java 21-25 LTS from zero-ceremony syntax and Collections internals to JIT C1/C2, Loom Virtual Threads, Spring Boot 3, and GraalVM.',
    description: 'Master enterprise modern Java: Syntax foundations, Stack vs Heap, HashMap internals, HotSpot JIT tiered compilation, Records & Sealed Types, Project Loom Virtual Threads, Generational ZGC internals, Spring Boot 3 REST validation, Testcontainers, and GraalVM Native AOT images.',
    tags: ['Java 21', 'Virtual Threads', 'Project Loom', 'Collections Internals', 'Spring Boot 3', 'Testcontainers', 'Generational ZGC', 'GraalVM'],
    prerequisites: ['node'],
    position: [12.0, 1.5, 6.0],
    iconName: 'Coffee',
    featuredModules: [
      { title: 'Java Fundamentals, Modern Syntax & Language Evolution', description: 'Primitives, Compact Source Files (void main()), JIT C1/C2, Records, and Text Blocks.', lessonCount: 5 },
      { title: 'Object-Oriented Mastery, Collections Internals & Functional Java', description: 'vtable dispatch, Exception architecture, HashMap treeification, PECS Generics, and Streams.', lessonCount: 6 },
      { title: 'JVM Deep Dive: Memory Anatomy, Garbage Collection & Hardware Interop', description: 'Heap/Metaspace layout, Generational ZGC sub-millisecond pauses, and Foreign Function Memory.', lessonCount: 4 },
      { title: 'Advanced Concurrency, Multithreading & Project Loom', description: 'JMM happens-before, StampedLock, ThreadPoolExecutor, and Virtual Threads on Carrier Threads.', lessonCount: 4 },
      { title: 'High-Performance I/O, Networking & Distributed Communication', description: 'Channels, ByteBuffers, zero-copy transfers, HTTP/2 client, and Netty event loops.', lessonCount: 4 },
      { title: 'Enterprise Frameworks: Spring Boot 3, REST APIs & Testing', description: 'Auto-configuration, Jakarta Validation, RFC 9457 ProblemDetail, N+1 query elimination, and Testcontainers.', lessonCount: 6 },
      { title: 'Production Engineering: GraalVM Native, Observability & Resilience', description: 'AOT ahead-of-time compilation, Micrometer OpenTelemetry, and container-aware cgroups.', lessonCount: 4 }
    ]
  },
  {
    id: 'python',
    subdomain: 'python',
    domain: 'python.edxpro.in',
    url: 'https://python.edxpro.in',
    title: 'Python 3.12+ & Async Engine Architecture',
    shortName: 'Python',
    stackId: 'backend',
    status: 'LIVE',
    lessonsCount: 32,
    estimatedHours: '36 hrs',
    difficulty: 'Masterclass',
    summary: 'Virtual environments (venv/uv), PyObject memory anatomy, match/case, @dataclass(slots=True), GIL & nogil, Asyncio TaskGroups, SQLAlchemy 2.0 Async, and Polars.',
    description: 'Master modern Python from CPython internals to production microservices and high-throughput vector analytics: Virtual environments (venv / uv), PyObject C-struct headers, reference counting, cyclic generational garbage collection, modern PEP 695 type parameters, C3 MRO linearization, descriptors, @dataclass(slots=True), Python 3.13 free-threaded nogil concurrency, Asyncio TaskGroups, zero-copy mmap, FastAPI ASGI pipelines with SQLAlchemy 2.0 Async & Alembic, Polars Apache Arrow columnar analytics, and PyO3 Rust extensions.',
    tags: ['Python', 'CPython', 'PyObject', 'GIL', 'nogil', 'Asyncio', 'TaskGroups', 'FastAPI', 'SQLAlchemy 2.0', 'Alembic', '@dataclass', 'Polars', 'Arrow', 'uv', 'Pytest'],
    prerequisites: [],
    position: [14.5, 7.5, 5.5],
    iconName: 'Terminal',
    featuredModules: [
      { title: 'Python Fundamentals & CPython Architecture', description: 'Virtual environments (venv/uv), match/case, PyObject headers, reference counting, and cyclic GC.', lessonCount: 5 },
      { title: 'Data Structures, Iterators & Dunder Data Model', description: 'Dict hash tables, generators, bidirectional send(), context managers, and exception chaining.', lessonCount: 5 },
      { title: 'OOP Mastery, Metaclasses & Typing', description: 'C3 MRO linearization, descriptors, __slots__, @dataclass(slots=True), and Pydantic v2.', lessonCount: 4 },
      { title: 'Concurrency, GIL & Modern Asyncio', description: 'Threading vs multiprocessing, Python 3.13 nogil free-threading, and TaskGroups.', lessonCount: 4 },
      { title: 'File I/O, Networking, Serialization & Fast APIs', description: 'Zero-copy mmap, sockets, FastAPI with Async SQLAlchemy 2.0 & Alembic, and Celery.', lessonCount: 5 },
      { title: 'Data Engineering, Vectorization & High-Perf Python', description: 'NumPy SIMD strides, Polars Arrow columnar queries, and PyO3 Rust FFI.', lessonCount: 4 },
      { title: 'Production Engineering, Testing & Deployment', description: 'Py-Spy profiling, Pytest fixtures, uv packaging, and Distroless Docker.', lessonCount: 5 }
    ]
  },
  {
    id: 'dotnet',
    subdomain: 'dotnet',
    domain: 'dotnet.edxpro.in',
    url: 'https://dotnet.edxpro.in',
    title: '.NET 10 (LTS) & C# 14 / 15 Enterprise Architecture',
    shortName: '.NET 10 LTS',
    stackId: 'backend',
    status: 'LIVE',
    lessonsCount: 33,
    estimatedHours: '36 hrs',
    difficulty: 'Masterclass',
    summary: 'Single-file apps (dotnet run app.cs), C# 14/15 field keyword & union types, CLR Tiered JIT/PGO, zero-alloc Span<T>, ASP.NET Core 10 Minimal APIs, EF Core 10, and .NET Aspire.',
    description: 'Master modern .NET 10 (LTS) and C# 14/15 from CoreCLR execution pipelines and zero-allocation memory architectures to production cloud microservices: Single-file C# scripting (dotnet run app.cs), top-level statements, OOP interfaces and generic constraints, modern C# 14/15 language features (field keyword, extension members, null-conditional assignment, Discriminated Unions), Roslyn IL emission, Tiered JIT and Dynamic PGO, Object Header/MethodTable memory layouts, Span<T>/Memory<T> stack-only slicing, ArrayPool<T> recycling, Native AOT ahead-of-time compilation, SIMD Vector256<T>, ValueTask<T> async state machines, Channels and SemaphoreSlim, Kestrel Minimal APIs with TypedResults and native AddValidation(), Policy-Based Authorization, EF Core 10 LeftJoin and ToJson(), .NET 10 HybridCache, Polly v8 resilience pipelines, rootless chiseled containers, and .NET Aspire orchestration.',
    tags: ['.NET 10 LTS', 'C# 14', 'C# 15', 'CoreCLR', 'Dynamic PGO', 'Span<T>', 'Native AOT', 'Minimal APIs', 'EF Core 10', 'HybridCache', 'Polly v8', '.NET Aspire', 'Chiseled Ubuntu', 'OpenTelemetry', 'xUnit'],
    prerequisites: [],
    position: [17.0, 2.5, 7.0],
    iconName: 'Cpu',
    featuredModules: [
      { title: 'C# 14 / .NET 10 LTS Fundamentals & Architecture (with C# 15 Highlights)', description: 'Single-file apps (dotnet run app.cs), interfaces, generics, field keyword, Tiered JIT PGO, and C# 15 Discriminated Unions.', lessonCount: 5 },
      { title: 'Collections Internals, Functional LINQ & Memory Safety', description: 'Dictionary bucket arrays, LINQ deferred execution, Span string parsing, and record immutability.', lessonCount: 5 },
      { title: 'Zero-Allocation High-Throughput Systems (Span<T>, Memory<T> & Native AOT)', description: 'IDisposable/IAsyncDisposable, Span/ReadOnlySpan stack slicing, ArrayPool recycling, Native AOT, and SIMD.', lessonCount: 4 },
      { title: 'Advanced Concurrency, Multithreading & Asynchronous Plumbing', description: 'async/await state machines, ValueTask, SemaphoreSlim, Channels, ThreadPool starvation, and Parallel.ForEachAsync.', lessonCount: 4 },
      { title: 'Web APIs with ASP.NET Core 10 LTS, Minimal APIs & Clean Architecture', description: 'Kestrel pipeline, Minimal APIs with TypedResults, Keyed Services DI, JWT & Policy Auth, Native AddValidation(), SignalR, and gRPC.', lessonCount: 6 },
      { title: 'Data Persistence with Entity Framework Core 10 & Distributed Caching', description: 'DbContext pooling, LeftJoin/RightJoin, ToJson(), bulk ExecuteUpdateAsync, EF migrations, and .NET 10 HybridCache.', lessonCount: 4 },
      { title: 'Production Engineering, Microservices Resilience & Observability', description: 'Polly v8 pipelines, BackgroundService, MassTransit, OpenTelemetry, Testcontainers, and .NET Aspire with Chiseled Docker.', lessonCount: 5 }
    ]
  },
  {
    id: 'sql',
    subdomain: 'sql',
    domain: 'psql.edxpro.in',
    url: 'https://psql.edxpro.in',
    title: 'PostgreSQL, Query Planner & Indexing',
    shortName: 'PostgreSQL',
    stackId: 'backend',
    status: 'LIVE',
    lessonsCount: 26,
    estimatedHours: '28 hrs',
    difficulty: 'Advanced',
    summary: 'B-Trees, GIN/GiST/BRIN indexes, EXPLAIN (ANALYZE, BUFFERS), MVCC, pgvector & partitioning.',
    description: 'Master PostgreSQL from relational modeling to internals: 8KB heap pages, MVCC snapshots, VACUUM, B-Tree/GIN/GiST/BRIN indexing, EXPLAIN ANALYZE, Window Functions, pgvector AI hybrid search, Partitioning, SKIP LOCKED, and PgBouncer.',
    tags: ['PostgreSQL', 'EXPLAIN ANALYZE', 'B-Tree', 'MVCC', 'ACID', 'pgvector', 'Partitioning', 'PgBouncer'],
    prerequisites: [],
    position: [19.5, 6.0, 3.0],
    iconName: 'Database',
    featuredModules: [
      { title: 'SQL Modeling, Storage Internals & MVCC Mechanics', description: 'Constraints, 8KB pages & TOAST, tuple headers, MVCC snapshots, VACUUM & WAL.', lessonCount: 5 },
      { title: 'Indexing Strategies: B-Tree, GIN, GiST, BRIN & Partial', description: 'Composite order, covering INCLUDE indexes, partial/expression, JSONB GIN & CONCURRENTLY.', lessonCount: 6 },
      { title: 'Query Planner, Statistics & EXPLAIN ANALYZE', description: 'Cost model, Seq vs Index vs Bitmap scans, join algorithms, BUFFERS & Sargable SQL.', lessonCount: 5 },
      { title: 'Complex Queries, CTEs, Window Functions & pgvector', description: 'Materialized & Recursive CTEs, window frames, LATERAL/MERGE & pgvector AI hybrid search.', lessonCount: 5 },
      { title: 'Scale-Out: Partitioning, Locking, Replication & PgBouncer', description: 'Declarative partitioning, SKIP LOCKED queues, PgBouncer, replication & zero-downtime DDL.', lessonCount: 5 }
    ]
  },
  {
    id: 'api',
    subdomain: 'api',
    domain: 'api.edxpro.in',
    url: 'https://api.edxpro.in',
    title: 'API Architecture: REST, GraphQL, gRPC',
    shortName: 'API Design',
    stackId: 'backend',
    status: 'LIVE',
    lessonsCount: 27,
    estimatedHours: '26 hrs',
    difficulty: 'Intermediate',
    summary: 'REST, GraphQL DataLoader, gRPC Protobuf, AI streaming, OAuth 2.1/JWT, Rate Limiting & OpenAPI 3.2.',
    description: 'Design resilient, scalable APIs: HTTP anatomy & idempotency, 202 async jobs, RFC 9457 Problem JSON, GraphQL DataLoader & Federation, gRPC HTTP/2 streaming, SSE/JSONL for AI Agents, OAuth 2.1 + PKCE, BOLA/mTLS, API Gateways, and OpenAPI 3.2 + AsyncAPI + Pact.',
    tags: ['REST', 'GraphQL', 'gRPC', 'Protobuf', 'OpenAPI 3.2', 'OAuth 2.1', 'Webhooks', 'AsyncAPI'],
    prerequisites: ['node', 'python', 'dotnet'],
    position: [10.5, -2.0, 8.5],
    iconName: 'Network',
    featuredModules: [
      { title: 'RESTful API Engineering & Richardson Maturity', description: 'HTTP anatomy, idempotency, cursor pagination, ETags, 202 async jobs & RFC 9457.', lessonCount: 7 },
      { title: 'GraphQL Schemas, Resolvers & DataLoader', description: 'Schema-first SDL, mitigating N+1 with DataLoader, Union errors, Federation & security.', lessonCount: 5 },
      { title: 'gRPC, Protocol Buffers & Real-Time Streaming', description: 'Binary Protobuf, HTTP/2 multiplexing, 4 streaming modes, HMAC webhooks & AI SSE/JSONL.', lessonCount: 5 },
      { title: 'Authentication, OAuth 2.1, OIDC & JWT Security', description: 'PKCE, RS256/JWKS, refresh rotation, BOLA/IDOR defense & mTLS zero-trust.', lessonCount: 5 },
      { title: 'API Gateways, Rate Limiting, Resiliency & OpenAPI 3.2', description: 'Gateway vs Mesh, CORS, Token Bucket, Circuit Breakers, Sunset & OpenAPI 3.2/AsyncAPI/Pact.', lessonCount: 5 }
    ]
  },
  {
    id: 'dsa',
    subdomain: 'dsa',
    domain: 'dsa.edxpro.in',
    url: 'https://dsa.edxpro.in',
    title: 'Data Structures & Algorithms Masterclass',
    shortName: 'DSA',
    stackId: 'backend',
    status: 'LIVE',
    lessonsCount: 28,
    estimatedHours: '34 hrs',
    difficulty: 'Advanced',
    summary: 'Big-O, Arrays & Hashing, Sorting, KMP, Binary Search, Trees, Heaps, Graphs, LRU/LFU Caches, DP & Segment Trees.',
    description: 'Master problem-solving patterns from Beginner to Master: Big-O complexity, prefix sums, hash maps, two pointers, sliding windows, sorting algorithms, binary search on answer space, KMP/Rabin-Karp, trees, heaps, tries, graphs, Dijkstra, Union-Find, LRU/LFU caches, backtracking, dynamic programming, greedy intervals, bit tricks, and Segment/Fenwick trees.',
    tags: ['DSA', 'Big-O', 'Arrays', 'Binary Search', 'Trees', 'Graphs', 'Dynamic Programming', 'Segment Tree'],
    prerequisites: ['js', 'python'],
    position: [15.5, -1.5, 3.0],
    iconName: 'Cpu',
    featuredModules: [
      { title: 'Complexity, Arrays & Hashing', description: 'Big-O, prefix sums, hash maps, two pointers & sliding windows.', lessonCount: 5 },
      { title: 'Linked Lists, Stacks, Binary Search & Sorting', description: 'Floyd cycle detection, monotonic stack, answer-space binary search & Merge/Quick/Radix sort.', lessonCount: 6 },
      { title: 'Trees, Heaps, Tries & String Matching', description: 'Recursion, DFS/BFS, BST validation, min-heaps, tries & KMP/Rabin-Karp.', lessonCount: 6 },
      { title: 'Graphs, Union-Find, Backtracking & LRU/LFU', description: 'Topo sort, Dijkstra, DSU path compression, pruning & O(1) cache design.', lessonCount: 6 },
      { title: 'Dynamic Programming, Greedy, Bits & Range Trees', description: 'Memoization, tabulation, Coin Change/LCS, intervals, XOR & Segment/Fenwick trees.', lessonCount: 5 }
    ]
  },

  // ==================== DEVOPS & CLOUD STACK (COMING SOON) ====================
  {
    id: 'docker',
    subdomain: 'docker',
    domain: 'docker.edxpro.in',
    url: 'https://docker.edxpro.in',
    title: 'Docker, OCI & Container Internals',
    shortName: 'Docker',
    stackId: 'devops',
    status: 'LIVE',
    lessonsCount: 24,
    estimatedHours: '24 hrs',
    difficulty: 'Intermediate',
    summary: 'Linux cgroups, namespaces, multi-stage builds, rootless containers, and compose.',
    description: 'Demystify containers: How Linux kernel namespaces and cgroups isolate processes, UnionFS / OverlayFS storage drivers, multi-stage build cache optimization, distroless images, and networking.',
    tags: ['Docker', 'Containers', 'Namespaces', 'cgroups', 'Multi-Stage', 'Compose', 'OCI'],
    prerequisites: ['linux'],
    position: [3.5, -4.5, -14.5],
    iconName: 'Box',
    featuredModules: [
      { title: 'Linux Namespaces & Control Groups (cgroups)', description: 'PID, NET, MNT, IPC, USER namespaces, and memory/CPU limits.', lessonCount: 5 },
      { title: 'Layer Caching, Multi-Stage Builds & Distroless', description: 'Minimizing attack surface, BuildKit cache mounts, and squashing.', lessonCount: 5 },
      { title: 'Container Networking & Virtual Interfaces', description: 'Bridge networks, overlay networks, DNS resolution, and iptables.', lessonCount: 5 },
      { title: 'Docker Compose & Multi-Container Workflows', description: 'Environment variables, healthchecks, volumes, and depends_on.', lessonCount: 4 },
      { title: 'Security Hardening, Non-Root & Vulnerability Scanning', description: 'Trivy, Docker Scout, read-only root filesystems, and capabilities.', lessonCount: 5 }
    ]
  },
  {
    id: 'cicd',
    subdomain: 'cicd',
    domain: 'cicd.edxpro.in',
    url: 'https://cicd.edxpro.in',
    title: 'GitHub Actions, GitLab CI & GitOps',
    shortName: 'CI/CD',
    stackId: 'devops',
    status: 'LIVE',
    lessonsCount: 22,
    estimatedHours: '22 hrs',
    difficulty: 'Intermediate',
    summary: 'Automated test matrices, custom actions, environment gates, and ArgoCD GitOps.',
    description: 'Build enterprise-grade CI/CD pipelines: Matrix testing across OS and Node versions, OIDC cloud auth without long-lived secrets, reusable workflows, blue/green deployments, and GitOps sync.',
    tags: ['CI/CD', 'GitHub Actions', 'GitLab CI', 'GitOps', 'ArgoCD', 'OIDC', 'Automation'],
    prerequisites: ['docker'],
    position: [12.5, -3.5, -8.0],
    iconName: 'Workflow',
    featuredModules: [
      { title: 'GitHub Actions Workflow Fundamentals', description: 'Events, triggers, runner environments, jobs, and step coordination.', lessonCount: 4 },
      { title: 'Composite Actions & Reusable Workflow Pipelines', description: 'Shared organizational workflows, inputs, and outputs.', lessonCount: 4 },
      { title: 'OIDC Federation & Zero-Secret Cloud Deployments', description: 'Federated credentials with AWS, Azure, and GCP via GitHub OIDC.', lessonCount: 5 },
      { title: 'Release Management, Semantic Versioning & Changelogs', description: 'Automated release notes, tag triggers, and npm publishing.', lessonCount: 4 },
      { title: 'GitOps Continuous Delivery with ArgoCD', description: 'Declarative cluster sync, automated rollbacks, and canary gates.', lessonCount: 5 }
    ]
  },
  {
    id: 'azure',
    subdomain: 'azure',
    domain: 'azure.edxpro.in',
    url: 'https://azure.edxpro.in',
    title: 'Azure Cloud Solutions & Terraform',
    shortName: 'Azure & IaC',
    stackId: 'devops',
    status: 'LIVE',
    lessonsCount: 31,
    estimatedHours: '30 hrs',
    difficulty: 'Advanced',
    summary: 'Terraform state management, Azure App Services, AKS, Key Vault, and cost optimization.',
    description: 'Infrastructure as Code and enterprise cloud management: Terraform modules, remote state locking, Azure Container Apps, virtual network peering, managed identities, and disaster recovery.',
    tags: ['Azure', 'Terraform', 'IaC', 'Cloud Architecture', 'AKS', 'Key Vault', 'Networking'],
    prerequisites: ['docker'],
    position: [13.0, -8.5, -14.0],
    iconName: 'Cloud',
    featuredModules: [
      { title: 'Terraform Declarative IaC Fundamentals', description: 'HCL syntax, providers, resources, variables, and outputs.', lessonCount: 5 },
      { title: 'Remote State, Locking & Modular Architecture', description: 'Azure Blob state storage, state locking, and reusable modules.', lessonCount: 6 },
      { title: 'Azure Virtual Networks & Security Groups', description: 'Subnets, NSGs, private endpoints, and hub-and-spoke topologies.', lessonCount: 5 },
      { title: 'Container Hosting: Container Apps & AKS', description: 'KEDA autoscaling, Dapr integration, and Kubernetes fundamentals.', lessonCount: 6 },
      { title: 'Identity & Governance: Entra ID & RBAC', description: 'Managed identities, role definitions, policies, and cost alerts.', lessonCount: 6 },
      { title: 'Stateful Azure Data, Messaging & Observability', description: 'Managed Postgres/SQL, Service Bus vs Event Hubs, and Log Analytics.', lessonCount: 3 }
    ]
  },
  {
    id: 'linux',
    subdomain: 'linux',
    domain: 'linux.edxpro.in',
    url: 'https://linux.edxpro.in',
    title: 'Linux Systems & Kernel Tuning',
    shortName: 'Linux',
    stackId: 'devops',
    status: 'LIVE',
    lessonsCount: 25,
    estimatedHours: '26 hrs',
    difficulty: 'Intermediate',
    summary: 'Process signals, systemd service units, TCP buffer tuning, bash scripting, and SSH hardening.',
    description: 'Master the server operating system: File system hierarchy, process lifecycle, systemd unit files, TCP stack tuning (sysctl), journalctl analysis, cron scheduling, and secure shell configuration.',
    tags: ['Linux', 'Kernel', 'systemd', 'Bash', 'Networking', 'SSH', 'sysctl'],
    prerequisites: [],
    position: [3.0, -8.0, -8.0],
    iconName: 'Terminal',
    featuredModules: [
      { title: 'Linux Filesystem, Inodes & Permission Architecture', description: 'FHS, hard vs symlinks, permissions, umask, and ACLs.', lessonCount: 5 },
      { title: 'Processes, Signals & systemd Service Units', description: 'Fork/exec, zombie processes, signals (SIGTERM/SIGKILL), and units.', lessonCount: 5 },
      { title: 'Networking Fundamentals, Sockets & Firewalls', description: 'ip, ss, netstat, iptables, ufw, and TCP connection states.', lessonCount: 5 },
      { title: 'Kernel Parameter Tuning (sysctl) & Performance', description: 'File descriptors, tcp_tw_reuse, swapiness, and dirty memory.', lessonCount: 5 },
      { title: 'SSH Hardening, PKI & Automated Bash Tooling', description: 'Key rotation, ssh_config, fail2ban, and robust shell scripts.', lessonCount: 5 }
    ]
  },

  // ==================== AI & AGENTS STACK (COMING SOON) ====================
  {
    id: 'llm',
    subdomain: 'llm',
    domain: 'llm.edxpro.in',
    url: 'https://llm.edxpro.in',
    title: 'LLM Engineering, Prompts & Fine-Tuning',
    shortName: 'LLM Eng',
    stackId: 'ai',
    status: 'LIVE',
    lessonsCount: 26,
    estimatedHours: '28 hrs',
    difficulty: 'Intermediate',
    summary: 'Prompt engineering, tokenization, JSON mode / structured outputs, function calling, and evals.',
    description: 'Bridge theory and production LLM engineering: Tokenizer mechanics (BPE), temperature/top-p sampling, Structured Outputs (Pydantic / Zod schema enforcement), function calling loops, and automated evals.',
    tags: ['LLM', 'Prompt Engineering', 'Structured Outputs', 'Function Calling', 'Evals', 'Fine-Tuning', 'Tokens'],
    prerequisites: ['python', 'js'],
    position: [-14.5, 10.0, -8.0],
    iconName: 'Sparkles',
    featuredModules: [
      { title: 'Transformer Foundations & Tokenization Internals', description: 'Self-attention, context windows, BPE tokenizers, and cost dynamics.', lessonCount: 5 },
      { title: 'Structured Outputs, JSON Schema & Function Calling', description: 'Guaranteed JSON schema output, tool calls, and payload validation.', lessonCount: 6 },
      { title: 'Prompt Design Patterns & Context Engineering', description: 'Few-shot prompting, chain-of-thought, and system prompt architecture.', lessonCount: 5 },
      { title: 'Automated Evals, Benchmarks & LLM-as-a-Judge', description: 'Dataset creation, scoring rubrics, and regression testing.', lessonCount: 5 },
      { title: 'LoRA Fine-Tuning & Parameter Efficient Adaptation', description: 'Dataset formatting, loss curves, and quantized fine-tuning.', lessonCount: 5 }
    ]
  },
  {
    id: 'rag',
    subdomain: 'rag',
    domain: 'rag.edxpro.in',
    url: 'https://rag.edxpro.in',
    title: 'RAG Architectures, Vector DBs & Embeddings',
    shortName: 'RAG & Vectors',
    stackId: 'ai',
    status: 'LIVE',
    lessonsCount: 22,
    estimatedHours: '25 hrs',
    difficulty: 'Advanced',
    summary: 'Vector databases (pgvector/Pinecone), chunking strategies, hybrid search, and reranking.',
    description: 'Architect industrial RAG pipelines: Semantic chunking, embedding models, cosine vs dot product similarity, HNSW index internals, BM25 + dense hybrid search, cross-encoder rerankers, and hallucination guardrails.',
    tags: ['RAG', 'Vector DB', 'Embeddings', 'pgvector', 'Hybrid Search', 'Rerankers', 'Cosine'],
    prerequisites: ['llm'],
    position: [-4.5, 8.5, -13.5],
    iconName: 'Search',
    featuredModules: [
      { title: 'Embedding Models & Dimensionality Mechanics', description: 'Vector spaces, distance metrics, and embedding trade-offs.', lessonCount: 4 },
      { title: 'Document Chunking Strategies & Metadata Tagging', description: 'Fixed-size, sentence-aware, semantic chunking, and metadata filtering.', lessonCount: 5 },
      { title: 'Vector Indexing: HNSW vs IVF-Flat', description: 'Approximate nearest neighbors, graph traversal, and memory tuning.', lessonCount: 4 },
      { title: 'Hybrid Search (Dense + Sparse) & Reciprocal Rank Fusion', description: 'Combining BM25 keyword matching with dense vectors and RRF.', lessonCount: 5 },
      { title: 'Cross-Encoder Reranking & Retrieval Evaluation (RAGAS)', description: 'Context relevance, answer faithfulness, and reranker models.', lessonCount: 4 }
    ]
  },
  {
    id: 'agents',
    subdomain: 'agents',
    domain: 'agents.edxpro.in',
    url: 'https://agents.edxpro.in',
    title: 'AI Agents & Multi-Agent Swarms',
    shortName: 'Agents & Swarms',
    stackId: 'ai',
    status: 'LIVE',
    lessonsCount: 28,
    estimatedHours: '32 hrs',
    difficulty: 'Masterclass',
    summary: 'ReAct loops, memory & compaction, MCP & A2A protocols, multi-agent orchestration, swarms, trajectory evals & security.',
    description: 'Master AI agents from beginner to production: ReAct Thought-Action-Observation loops, ACI tool contracts, tiered memory & context compaction, MCP & A2A protocols, sandboxed code execution, multi-agent orchestration graphs, git-worktree swarms, pass^k trajectory evals, OpenTelemetry tracing, and Lethal Trifecta security.',
    tags: ['Agents', 'Swarms', 'ReAct', 'MCP', 'A2A', 'Multi-Agent', 'LangGraph', 'Evals', 'Security'],
    prerequisites: ['llm', 'rag'],
    position: [-8.0, 4.0, -6.5],
    iconName: 'Bot',
    featuredModules: [
      { title: 'Agent Foundations & Core Loops', description: 'Workflows vs agents, ReAct loops, ACI tool contracts, loop budgets & typed state.', lessonCount: 5 },
      { title: 'Memory, Planning & Reflection', description: 'Working/episodic/semantic memory, compaction, Plan-and-Solve, reflection & HITL gates.', lessonCount: 5 },
      { title: 'Protocols, MCP & Sandboxed Execution', description: 'MCP Hosts/Clients/Servers, Streamable HTTP auth, isolated sandboxes & A2A Agent Cards.', lessonCount: 4 },
      { title: 'Multi-Agent Orchestration Patterns', description: 'Supervisor routing, handoffs vs sub-agents, fan-out/fan-in & durable stateful graphs.', lessonCount: 5 },
      { title: 'Agent Swarms & Emergent Coordination', description: 'Shared boards, git worktree isolation, debate/verifiers, failure modes & wave scheduling.', lessonCount: 5 },
      { title: 'Production Evals, Observability & Security', description: 'Trajectory evals (pass^k), OTel span trees, Lethal Trifecta defense & idempotent queues.', lessonCount: 4 }
    ]
  },

  // ==================== QA & AUTOMATION STACK ====================
  {
    id: 'playwright',
    subdomain: 'playwright',
    domain: 'playwright.edxpro.in',
    url: 'https://playwright.edxpro.in',
    title: 'Playwright End-to-End Automation',
    shortName: 'Playwright',
    stackId: 'qa',
    status: 'LIVE',
    lessonsCount: 24,
    estimatedHours: '25 hrs',
    difficulty: 'Intermediate',
    summary: 'Auto-waiting locators, Page Object Model, network mocking, and CI parallelization.',
    description: 'Modern reliable browser automation: Auto-waiting locators (no sleep!), Page Object Model, auth state reuse, network interception & mocking, trace viewer diagnostics, and sharding in CI.',
    tags: ['Playwright', 'E2E Testing', 'Page Object Model', 'Network Mocking', 'Trace Viewer', 'Sharding'],
    prerequisites: ['js'],
    position: [-2.0, -7.5, 14.0],
    iconName: 'CheckCircle2',
    featuredModules: [
      { title: 'Playwright Core Mechanics & Auto-Waiting Locators', description: 'Resilient locators, role selectors, and actionability checks.', lessonCount: 5 },
      { title: 'Page Object Model (POM) & Clean Fixtures', description: 'Modular architecture, reusable pages, and custom test fixtures.', lessonCount: 5 },
      { title: 'Storage State, Auth Bypass & Multi-Role Testing', description: 'Saving authentication cookies/tokens and skipping login forms.', lessonCount: 4 },
      { title: 'Network Mocking, Route Interception & HAR Replay', description: 'Simulating slow networks, error responses, and mock APIs.', lessonCount: 5 },
      { title: 'Trace Viewer, Video Recording & CI Sharding', description: 'Debugging flaky tests, step-by-step DOM snapshots, and parallel shards.', lessonCount: 5 }
    ]
  },
  {
    id: 'selenium',
    subdomain: 'selenium',
    domain: 'selenium.edxpro.in',
    url: 'https://selenium.edxpro.in',
    title: 'Selenium 4, WebDriver BiDi & Grid Automation',
    shortName: 'Selenium',
    stackId: 'qa',
    status: 'LIVE',
    lessonsCount: 24,
    estimatedHours: '26 hrs',
    difficulty: 'Intermediate',
    summary: 'W3C WebDriver, Selenium Manager, explicit/fluent waits, ThreadLocal POM, BiDi & Grid 4.',
    description: 'Enterprise cross-browser UI automation with Selenium 4: W3C WebDriver architecture, locator hierarchy & Relative Locators, waits & flake elimination, ThreadLocal<WebDriver> POM, WebDriver BiDi/CDP, hybrid API seeding, axe-core audits, and Dockerized Selenium Grid 4.',
    tags: ['Selenium', 'WebDriver', 'BiDi', 'Selenium Grid', 'ThreadLocal', 'POM', 'TestNG', 'Allure'],
    prerequisites: ['java'],
    position: [6.5, -7.5, 10.0],
    iconName: 'TestTube2',
    featuredModules: [
      { title: 'Selenium 4 Architecture, WebDriver W3C & Locator Strategy', description: 'Selenium Manager, locator hierarchy, Relative Locators, iframes, Shadow DOM & Actions API.', lessonCount: 5 },
      { title: 'Synchronization, Waits & Flake Elimination', description: 'WebDriverWait, FluentWait, StaleElementReference, ClickIntercepted & PageLoadStrategy.', lessonCount: 5 },
      { title: 'Framework Design, Page Object Model & Data-Driven Testing', description: 'Clean POM vs PageFactory, ThreadLocal<WebDriver>, runners, data providers & config hygiene.', lessonCount: 5 },
      { title: 'Chrome DevTools Protocol (BiDi), Network & Hybrid API Testing', description: 'BiDi console/network events, sub-second auth bypass, failure listeners, API seeding & axe-core.', lessonCount: 5 },
      { title: 'Selenium Grid 4, Parallel Execution & CI/CD Pipelines', description: 'Grid 4 architecture, Docker Compose + noVNC, cloud grids, GitHub Actions & Allure reports.', lessonCount: 4 }
    ]
  },
  {
    id: 'cucumber',
    subdomain: 'cucumber',
    domain: 'cucumber.edxpro.in',
    url: 'https://cucumber.edxpro.in',
    title: 'Cucumber BDD & Gherkin Automation',
    shortName: 'Cucumber BDD',
    stackId: 'qa',
    status: 'LIVE',
    lessonsCount: 24,
    estimatedHours: '24 hrs',
    difficulty: 'Intermediate',
    summary: 'Declarative Gherkin, Example Mapping, DI state sharing, hybrid Playwright/Selenium & living docs.',
    description: 'Master production Behavior-Driven Development (BDD): Three Amigos discovery, declarative Rule/Scenario Gherkin, Cucumber Expressions & @DataTableType, PicoContainer/Playwright World DI, hybrid API Given + UI Then steps, parallel runs, rerun plugin, and living documentation.',
    tags: ['Cucumber', 'BDD', 'Gherkin', 'Example Mapping', 'PicoContainer', 'Playwright', 'Selenium', 'Living Docs'],
    prerequisites: ['playwright', 'selenium'],
    position: [1.5, -12.0, 15.0],
    iconName: 'FileCode2',
    featuredModules: [
      { title: 'BDD Philosophy, Gherkin Syntax & Declarative Feature Files', description: 'Three Amigos, Rule/Scenario anatomy, declarative behavior, Background & Example Mapping.', lessonCount: 5 },
      { title: 'Step Definitions, Cucumber Expressions & Data Tables', description: 'Cucumber Expressions, Scenario Outlines, @DataTableType, Doc Strings & collision safety.', lessonCount: 5 },
      { title: 'Hooks, Tags, Dependency Injection & State Sharing', description: 'Ordered hooks, tag expressions, PicoContainer/Spring/World DI & scenario.attach().', lessonCount: 5 },
      { title: 'Integrating Cucumber with Playwright, Selenium 4 & REST APIs', description: '3-layer architecture, ThreadLocal Selenium, Playwright World, hybrid BDD & anti-patterns.', lessonCount: 5 },
      { title: 'Parallel Execution, CI/CD Reporting & Living Documentation', description: 'Parallel workers, rerun plugin, Allure/HTML reports, GitHub Actions & Slack summaries.', lessonCount: 4 }
    ]
  },
  {
    id: 'apitest',
    subdomain: 'apitest',
    domain: 'apitest.edxpro.in',
    url: 'https://apitest.edxpro.in',
    title: 'API Testing, Contracts, Security & k6',
    shortName: 'API Testing',
    stackId: 'qa',
    status: 'LIVE',
    lessonsCount: 24,
    estimatedHours: '26 hrs',
    difficulty: 'Intermediate',
    summary: 'Postman/Bruno, JSON Schema, BOLA/HMAC security, code-first suites, Pact contracts & k6 load testing.',
    description: 'Automate backend quality end-to-end: HTTP anatomy & Bruno/Postman CLI, JSON Schema drift detection, negative/boundary checks, OAuth 2.1/BOLA/HMAC security probes, Playwright request/REST Assured/GraphQL/gRPC, WireMock/MSW & Pact contracts, k6 SLOs, Testcontainers CI & OTel synthetic monitoring.',
    tags: ['API Testing', 'Bruno', 'Postman', 'JSON Schema', 'BOLA', 'Pact', 'WireMock', 'k6', 'REST Assured'],
    prerequisites: ['api'],
    position: [8.5, -11.5, 13.5],
    iconName: 'Network',
    featuredModules: [
      { title: 'HTTP Foundations, Postman/Bruno & Core Assertions', description: 'HTTP anatomy, Postman vs Bruno, assertions, request chaining & Newman/Bruno CLI.', lessonCount: 5 },
      { title: 'Contract Validation, Data-Driven Testing & Negative Paths', description: 'JSON Schema drift, negative status codes, CSV/Faker data, pagination & multipart uploads.', lessonCount: 5 },
      { title: 'Auth Flows, RBAC & API Security Testing', description: 'OAuth 2.1 + PKCE, token rotation, BOLA/IDOR, fuzzing/CORS/429 & HMAC webhooks.', lessonCount: 5 },
      { title: 'Code-First API Automation, Mocking & Contract Testing', description: 'Playwright request/REST Assured, GraphQL, gRPC/WebSockets, WireMock & Pact.', lessonCount: 5 },
      { title: 'Performance Testing, CI/CD Gates & Production Monitoring', description: 'k6 load/spike/soak tests, Testcontainers CI gates, synthetics & OTel traceparent.', lessonCount: 4 }
    ]
  }
];

export const PREREQUISITE_LINKS: PrerequisiteLink[] = [
  // Frontend Learning Path
  { id: 'link-html-css', source: 'html', target: 'css', label: 'Semantic Markup to Style', type: 'prerequisite' },
  { id: 'link-html-js', source: 'html', target: 'js', label: 'DOM to Scripting', type: 'prerequisite' },
  { id: 'link-css-js', source: 'css', target: 'js', label: 'Styles to Logic', type: 'prerequisite' },
  { id: 'link-css-react', source: 'css', target: 'react', label: 'CSS Architecture to Components', type: 'recommended' },
  { id: 'link-js-ts', source: 'js', target: 'ts', label: 'Types Foundation', type: 'prerequisite' },
  { id: 'link-js-react', source: 'js', target: 'react', label: 'Component Architecture', type: 'prerequisite' },
  { id: 'link-ts-react', source: 'ts', target: 'react', label: 'Type-Safe Components', type: 'prerequisite' },
  { id: 'link-ts-angular', source: 'ts', target: 'angular', label: 'Strict Enterprise Typing', type: 'prerequisite' },
  { id: 'link-js-vue', source: 'js', target: 'vue', label: 'Reactivity Model', type: 'prerequisite' },
  { id: 'link-ts-vue', source: 'ts', target: 'vue', label: 'Typed Composition API', type: 'recommended' },

  // Backend Path
  { id: 'link-js-node', source: 'js', target: 'node', label: 'Runtime Mechanics', type: 'prerequisite' },
  { id: 'link-node-java', source: 'node', target: 'java', label: 'Backend Runtime', type: 'recommended' },
  { id: 'link-node-python', source: 'node', target: 'python', label: 'Polyglot Engines', type: 'recommended' },
  { id: 'link-node-dotnet', source: 'node', target: 'dotnet', label: 'Enterprise Runtime', type: 'recommended' },
  { id: 'link-python-sql', source: 'python', target: 'sql', label: 'ORM & Query Engines', type: 'recommended' },
  { id: 'link-python-api', source: 'python', target: 'api', label: 'FastAPI & ASGI', type: 'prerequisite' },
  { id: 'link-java-sql', source: 'java', target: 'sql', label: 'Enterprise Persistence', type: 'recommended' },
  { id: 'link-node-sql', source: 'node', target: 'sql', label: 'Data Persistence', type: 'prerequisite' },
  { id: 'link-node-api', source: 'node', target: 'api', label: 'API Protocols', type: 'prerequisite' },
  { id: 'link-dotnet-sql', source: 'dotnet', target: 'sql', label: 'Relational Store', type: 'prerequisite' },
  { id: 'link-dotnet-api', source: 'dotnet', target: 'api', label: 'Clean Endpoints', type: 'prerequisite' },
  { id: 'link-js-dsa', source: 'js', target: 'dsa', label: 'Core Algorithms', type: 'recommended' },
  { id: 'link-python-dsa', source: 'python', target: 'dsa', label: 'Problem Solving', type: 'recommended' },
  { id: 'link-dsa-api', source: 'dsa', target: 'api', label: 'Scale & Caching', type: 'recommended' },

  // DevOps Path
  { id: 'link-linux-docker', source: 'linux', target: 'docker', label: 'Kernel Namespaces', type: 'prerequisite' },
  { id: 'link-docker-cicd', source: 'docker', target: 'cicd', label: 'Automated Images', type: 'prerequisite' },
  { id: 'link-docker-azure', source: 'docker', target: 'azure', label: 'Cloud Containers', type: 'prerequisite' },
  { id: 'link-cicd-azure', source: 'cicd', target: 'azure', label: 'GitOps Pipeline', type: 'prerequisite' },

  // AI Path
  { id: 'link-python-llm', source: 'python', target: 'llm', label: 'PyTorch & Transformers', type: 'prerequisite' },
  { id: 'link-python-rag', source: 'python', target: 'rag', label: 'Vector Stores & Embeddings', type: 'recommended' },
  { id: 'link-python-agents', source: 'python', target: 'agents', label: 'Autonomous Swarms', type: 'recommended' },
  { id: 'link-js-llm', source: 'js', target: 'llm', label: 'Language Scripting', type: 'recommended' },
  { id: 'link-llm-rag', source: 'llm', target: 'rag', label: 'Grounding & Vectors', type: 'prerequisite' },
  { id: 'link-rag-agents', source: 'rag', target: 'agents', label: 'Episodic Memory', type: 'prerequisite' },
  { id: 'link-llm-agents', source: 'llm', target: 'agents', label: 'Autonomous Tool Use', type: 'prerequisite' },

  // QA Path
  { id: 'link-js-playwright', source: 'js', target: 'playwright', label: 'Browser Automation', type: 'prerequisite' },
  { id: 'link-java-selenium', source: 'java', target: 'selenium', label: 'WebDriver Automation', type: 'prerequisite' },
  { id: 'link-playwright-cucumber', source: 'playwright', target: 'cucumber', label: 'BDD Specs & Steps', type: 'recommended' },
  { id: 'link-selenium-cucumber', source: 'selenium', target: 'cucumber', label: 'BDD Enterprise Suites', type: 'recommended' },
  { id: 'link-api-apitest', source: 'api', target: 'apitest', label: 'Contract & API QA', type: 'prerequisite' }
];

// Helper query functions
export function getSubdomainById(id: string): SubdomainNode | undefined {
  return SUBDOMAIN_NODES.find((node) => node.id === id);
}

export function getSubdomainsByStack(stackId: StackId): SubdomainNode[] {
  return SUBDOMAIN_NODES.filter((node) => node.stackId === stackId);
}

export function getLiveSubdomains(): SubdomainNode[] {
  return SUBDOMAIN_NODES.filter((node) => node.status === 'LIVE');
}

export function getPrerequisitesForNode(nodeId: string): SubdomainNode[] {
  const node = getSubdomainById(nodeId);
  if (!node) return [];
  return node.prerequisites
    .map((prereqId) => getSubdomainById(prereqId))
    .filter((n): n is SubdomainNode => Boolean(n));
}

export function getDependentsForNode(nodeId: string): SubdomainNode[] {
  return SUBDOMAIN_NODES.filter((node) => node.prerequisites.includes(nodeId));
}
