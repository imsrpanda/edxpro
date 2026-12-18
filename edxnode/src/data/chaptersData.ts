import { Chapter, Topic } from '../types';

export const chapters: Chapter[] = [
  // ==================== CHAPTER 1: ARCHITECTURE & EVENT LOOP ====================
  {
    id: 'ch-architecture',
    number: 1,
    title: 'Node.js Architecture & Libuv Event Loop',
    subtitle: 'From process & npm to native TypeScript execution and V8 / Libuv internals',
    description: 'Start with fundamental runtime mechanics, process environment, npm dependency governance, and native TypeScript execution before deconstructing V8 bindings and the 6-phase Libuv event loop.',
    level: 'Beginner',
    iconName: 'Server',
    color: 'from-emerald-500 to-green-600',
    gradient: 'from-emerald-500/20 via-green-500/10 to-transparent',
    topics: [
      {
        id: 'your-first-node-server-env',
        title: 'Your First Node Server, process & Built-in .env (--env-file)',
        subtitle: 'The Modern Runtime Ramp: process.argv, process.env, native .env loading and the node: prefix',
        chapterId: 'ch-architecture',
        level: 'Beginner',
        estimatedMinutes: 8,
        summary: 'Start with modern Node.js best practices: process.argv, environment configuration via the native --env-file flag (no dotenv package required), and canonical node: prefix imports (node:fs, node:path, node:http).',
        realWorldScenarioTitle: 'Zero-Dependency Microservice Bootstrap',
        realWorldScenarioDescription: 'Historically, every Node app installed dotenv and cross-env. In modern Node 20/22/24+, native --env-file=.env provides instant, secure environment hydration without third-party supply-chain bloat.',
        mentalModelAnalogy: 'Think of the process object like the dashboard and glove compartment of your car. process.env is your climate and GPS preset settings loaded from your keycard (--env-file), process.argv is the list of passenger bags thrown in the trunk, and node: imports are certified OEM parts directly from the manufacturer.',
        underTheHoodNotes: [
          'The node: scheme guarantees module resolution from Node.js built-ins, preventing dependency confusion / typosquatting attacks.',
          'node --env-file=.env parses key-value pairs before any application JavaScript executes, guaranteeing process.env is primed at boot.',
          'process.argv contains node binary path at index 0, script path at index 1, and user arguments starting at index 2.'
        ],
        keyTakeaways: [
          'Always import built-in modules using the node: prefix (e.g. import http from "node:http").',
          'Use node --env-file=.env instead of adding third-party dotenv dependencies.',
          'Use parseArgs from node:util to parse CLI flags safely without external libraries.'
        ],
        codeSample: {
          title: 'Modern Zero-Dependency Server with Native .env',
          description: 'Running with: node --env-file=.env server.mjs',
          language: 'javascript',
          code: `import { createServer } from 'node:http';
import { parseArgs } from 'node:util';

// 1. Read validated native environment variables
const PORT = Number(process.env.PORT) || 3000;
const NODE_ENV = process.env.NODE_ENV || 'development';

// 2. Parse command-line flags cleanly using built-in node:util
const { values } = parseArgs({
  args: process.argv.slice(2),
  options: {
    verbose: { type: 'boolean', short: 'v', default: false }
  }
});

// 3. Create zero-dependency HTTP server
const server = createServer((req, res) => {
  if (values.verbose) {
    console.log(\`[\${new Date().toISOString()}] \${req.method} \${req.url}\`);
  }
  res.writeHead(200, { 'content-type': 'application/json' });
  res.end(JSON.stringify({ status: 'ok', env: NODE_ENV, port: PORT }));
});

server.listen(PORT, () => {
  console.log(\`Server listening on http://localhost:\${PORT} (mode: \${NODE_ENV})\`);
});`
        },
        quiz: [
          {
            id: 'q1-1-1',
            question: 'Why is it a security and reliability best practice to use the "node:" prefix when importing built-in modules (e.g. import fs from "node:fs")?',
            options: [
              'It makes Node.js compile the code 20% faster',
              'It guarantees resolution to the built-in module, preventing typosquatted npm packages from hijacking core APIs',
              'It is strictly required in order to use TypeScript',
              'It enables multi-threading on that specific module'
            ],
            correctIndex: 1,
            explanation: 'The node: protocol ensures Node resolves the built-in core module directly without looking in node_modules, protecting against malicious package attacks.'
          },
          {
            id: 'q1-1-2',
            question: 'How do you natively load a .env file into process.env in Node.js 20+ without installing dotenv?',
            options: [
              'node --load-env app.js',
              'node --env-file=.env app.js',
              'node -r dotenv app.js',
              'process.loadEnv() at top of file'
            ],
            correctIndex: 1,
            explanation: 'Node.js has native support for environment files using the --env-file flag: node --env-file=.env app.js.'
          }
        ],
        badgeReward: 'Zero-Dependency Pioneer'
      },
      {
        id: 'npm-package-json-semver',
        title: 'npm, package.json, Semantic Versioning & Lockfiles',
        subtitle: 'Dependency Governance: npx, scripts, semver ranges, lockfile determinism and supply-chain safety',
        chapterId: 'ch-architecture',
        level: 'Beginner',
        estimatedMinutes: 8,
        summary: 'Understand package management fundamentals: dependencies vs devDependencies, semantic versioning (^caret vs ~tilde vs exact), package-lock.json reproducible builds, npx one-shot runners, and npm audit security audits.',
        realWorldScenarioTitle: 'Preventing Accidental Breaking Updates in CI/CD',
        realWorldScenarioDescription: 'A team ran npm install in CI instead of npm ci. A sub-dependency published a broken minor release (^1.2.0 allowed 1.3.0), breaking production builds at 2 AM. Using npm ci with locked package-lock.json prevented the outage.',
        mentalModelAnalogy: 'Think of package.json like a recipe book wishlist ("I want flour version 2 or newer"), while package-lock.json is the exact supermarket receipt with bar code and SHA-512 cryptographic hash of the exact grain bag purchased.',
        underTheHoodNotes: [
          'Caret (^) allows minor & patch updates (^1.2.3 allows < 2.0.0). Tilde (~) allows only patch updates (~1.2.3 allows < 1.3.0).',
          'package-lock.json stores integrity hashes (SHA-512) to verify package contents have not been tampered with in transit.',
          'npm ci deletes existing node_modules and does a strict, deterministic install based solely on package-lock.json.'
        ],
        keyTakeaways: [
          'Always use npm ci in CI/CD pipelines and Dockerfiles for deterministic reproducible builds.',
          'Commit package-lock.json to version control.',
          'Audit dependencies regularly using npm audit and npm outdated.'
        ],
        codeSample: {
          title: 'Semantic Versioning & Production package.json Anatomy',
          description: 'A clean, modern ES module package.json setup',
          language: 'json',
          code: `{
  "name": "enterprise-service",
  "version": "1.0.0",
  "type": "module",
  "scripts": {
    "start": "node --env-file=.env src/server.js",
    "dev": "node --watch --env-file=.env src/server.js",
    "test": "node --test",
    "audit:fix": "npm audit fix"
  },
  "dependencies": {
    "fastify": "^4.26.0",
    "zod": "~3.22.4"
  },
  "devDependencies": {
    "@types/node": "^22.10.0"
  },
  "engines": {
    "node": ">=22.0.0"
  }
}`
        },
        quiz: [
          {
            id: 'q1-2-1',
            question: 'What is the main difference between "npm install" and "npm ci" in automated build environments?',
            options: [
              'npm ci is for continuous integration; it strictly installs from package-lock.json and never modifies it',
              'npm ci runs all tests after installing',
              'npm install is 10x faster because it skips integrity checks',
              'There is no difference; they are aliases'
            ],
            correctIndex: 0,
            explanation: 'npm ci strictly adheres to package-lock.json and fails if package.json and lockfile are out of sync, guaranteeing reproducible builds.'
          }
        ],
        badgeReward: 'Lockfile Guardian'
      },
      {
        id: 'native-typescript-strip-types',
        title: 'Native TypeScript Execution (--strip-types)',
        subtitle: 'Zero-Build TypeScript in Node 24/26 LTS: Running .ts files out of the box with type stripping',
        chapterId: 'ch-architecture',
        level: 'Beginner',
        estimatedMinutes: 8,
        summary: 'Explore Node.js native TypeScript support. Modern Node can execute .ts files directly using --strip-types or native type stripping without installing ts-node, babel, or running a separate tsc build step.',
        realWorldScenarioTitle: 'Instant TypeScript Scripting Without Build Steps',
        realWorldScenarioDescription: 'Developers previously needed ts-node, tsx, or esbuild just to run a quick 20-line TypeScript migration script. With native type stripping, node script.ts runs immediately out of the box with zero npm packages installed.',
        mentalModelAnalogy: 'Imagine reading an architectural blueprint where all the pencil measurements (types) are printed in invisible ink under red light. The builder (Node.js) ignores the pencil measurements and executes the structural walls directly.',
        underTheHoodNotes: [
          'Node.js uses an embedded high-speed type stripper (via SWC/amaro) to erase type annotations from the AST before passing JS to V8.',
          'Type checking is NOT performed at runtime; use tsc --noEmit in your CI/pre-commit pipeline for static verification.',
          'Non-standard TS features that produce runtime JavaScript (like enums and legacy namespaces) are disallowed with pure type stripping.'
        ],
        keyTakeaways: [
          'Run TypeScript directly: node script.ts (or node --experimental-strip-types on older 22.x).',
          'Use erasable syntax: interfaces, type aliases, and type annotations work natively.',
          'Combine with node --watch for instant zero-config TypeScript development.'
        ],
        codeSample: {
          title: 'Native TypeScript File Executed Directly by Node',
          description: 'Run with: node --watch service.ts',
          language: 'typescript',
          code: `import { createServer, IncomingMessage, ServerResponse } from 'node:http';

interface UserPayload {
  id: string;
  name: string;
  role: 'admin' | 'member';
}

function formatGreeting(user: UserPayload): string {
  return \`Welcome, \${user.name} [\${user.role.toUpperCase()}]\`;
}

const server = createServer((req: IncomingMessage, res: ServerResponse) => {
  const user: UserPayload = { id: 'u101', name: 'Alice', role: 'admin' };
  res.writeHead(200, { 'content-type': 'text/plain' });
  res.end(formatGreeting(user));
});

server.listen(3000, () => {
  console.log('TypeScript server active on http://localhost:3000');
});`
        },
        quiz: [
          {
            id: 'q1-3-1',
            question: 'When Node.js runs a .ts file using type stripping, does it perform type checking at runtime?',
            options: [
              'Yes, it throws a TypeError if a variable violates its interface',
              'No, it simply strips out the type annotations and executes the remaining JavaScript code in V8',
              'Only when NODE_ENV=development',
              'Yes, but only for function arguments'
            ],
            correctIndex: 1,
            explanation: 'Type stripping merely removes type syntax from source code; static type checking should still be run via tsc --noEmit.'
          }
        ],
        badgeReward: 'Modern TS Maestro'
      },
      {
        id: 'node-architecture-libuv',
        title: 'Node.js Internal Architecture: V8, Libuv & C++ Bindings',
        subtitle: 'The Engine and the Conductor: How JavaScript controls asynchronous operating system threads',
        chapterId: 'ch-architecture',
        level: 'Intermediate',
        estimatedMinutes: 9,
        summary: 'Deconstruct how Node.js combines Google V8 (compilation and execution) with Libuv (event loop and thread pool), plus the C++ binding layer that makes operating system primitives accessible in JS.',
        realWorldScenarioTitle: 'Handling 100,000 Concurrent HTTP Connections',
        realWorldScenarioDescription: 'Legacy multi-threaded servers spawn 1 OS thread per request, exhausting memory at 10,000 threads. Node.js manages 100,000+ connections on a single OS thread using non-blocking epoll sockets.',
        mentalModelAnalogy: 'Think of Node.js like a fine-dining restaurant with a master waiter (Single JS Thread) and a bustling back kitchen (Libuv Thread Pool & OS Kernel). The waiter writes the ticket, hands it to the kitchen, and immediately takes orders from 50 other tables!',
        underTheHoodNotes: [
          'V8 executes JS; Libuv abstracts the OS event notification system (epoll on Linux, kqueue on macOS, IOCP on Windows).',
          'Libuv maintains a default background thread pool of 4 threads (configurable via UV_THREADPOOL_SIZE).',
          'Network I/O does NOT use the thread pool; it uses OS non-blocking network socket demultiplexers.'
        ],
        keyTakeaways: [
          'JavaScript runs single-threaded, but I/O runs asynchronously across the OS kernel.',
          'Libuv bridges JavaScript with native OS asynchronous primitives.',
          'UV_THREADPOOL_SIZE defaults to 4 and handles fs, crypto, and DNS lookup operations.'
        ],
        codeSample: {
          title: 'Checking Process Architecture & Node Version',
          description: 'Inspecting Node.js runtime process telemetry',
          language: 'javascript',
          code: `console.log('Node Version:', process.version);
console.log('Architecture:', process.arch);
console.log('Platform:', process.platform);

const mem = process.memoryUsage();
console.log('Heap Used:', (mem.heapUsed / 1024 / 1024).toFixed(2), 'MB');
console.log('RSS (Resident Set Size):', (mem.rss / 1024 / 1024).toFixed(2), 'MB');`
        },
        quiz: [
          {
            id: 'q1-4-1',
            question: 'Which component in Node.js handles the non-blocking event loop and cross-platform I/O operations?',
            options: ['V8 Engine', 'Libuv C Library', 'NPM CLI', 'OpenSSL'],
            correctIndex: 1,
            explanation: 'Libuv is the multi-platform C library specifically responsible for the event loop, thread pool, and non-blocking asynchronous I/O.'
          }
        ],
        badgeReward: 'Libuv Architect'
      },
      {
        id: 'event-loop-phases-microtasks',
        title: 'Event Loop Phases: Timers, Poll, Check & Microtasks',
        subtitle: 'The Clockwork Machine: How Node.js schedules process.nextTick, Promises, setTimeout & setImmediate',
        chapterId: 'ch-architecture',
        level: 'Intermediate',
        estimatedMinutes: 10,
        summary: 'The Libuv event loop progresses through distinct phases: Timers → Pending Callbacks → Idle/Prepare → Poll (I/O) → Check (setImmediate) → Close Callbacks. Microtasks (process.nextTick and Promise.then) drain immediately between every phase.',
        realWorldScenarioTitle: 'Preventing Event Loop Starvation Crashes',
        realWorldScenarioDescription: 'An infinite recursive process.nextTick loop starves the event loop, completely blocking incoming HTTP requests and timers. Knowing the difference between nextTick and setImmediate prevents production deadlocks.',
        mentalModelAnalogy: 'Imagine a subway train stopping at scheduled stations (Timers, Poll, Check). At each station, passengers get off. But before the train leaves for the next station, VIP emergency couriers (process.nextTick and Promises) jump the line and drain their entire queue!',
        underTheHoodNotes: [
          'process.nextTick queue executes BEFORE the Promise microtask queue.',
          'setImmediate executes during the Check phase, immediately after the Poll (I/O) phase.',
          'Inside an I/O callback (e.g. fs.readFile), setImmediate ALWAYS runs before setTimeout(fn, 0).'
        ],
        keyTakeaways: [
          'process.nextTick has higher priority than Promise.then().',
          'setImmediate is scheduled in the Check phase right after I/O polling.',
          'Avoid heavy synchronous CPU tasks that block the single event loop thread.'
        ],
        codeSample: {
          title: 'Event Loop Phase Execution Priority',
          description: 'Observing the exact order of timers, immmediates, and microtasks',
          language: 'javascript',
          code: `import { readFile } from 'node:fs';

console.log('1. Script start (Main Stack)');

setTimeout(() => console.log('5. setTimeout (Timers Phase)'), 0);
setImmediate(() => console.log('6. setImmediate (Check Phase)'));

Promise.resolve().then(() => console.log('3. Promise microtask (Microtask Phase)'));
process.nextTick(() => console.log('2. process.nextTick (Highest Priority Microtask)'));

readFile(new URL(import.meta.url), () => {
  console.log('--- Inside I/O Callback (Poll Phase) ---');
  setTimeout(() => console.log('Inside I/O: setTimeout (Timers)'), 0);
  setImmediate(() => console.log('Inside I/O: setImmediate (Check Phase - GUARANTEED FIRST!)'));
});

console.log('4. Script end (Main Stack)');`
        },
        quiz: [
          {
            id: 'q1-5-1',
            question: 'Inside an asynchronous I/O callback (such as fs.readFile), which will fire first: setTimeout(fn, 0) or setImmediate(fn)?',
            options: [
              'setTimeout(fn, 0) is always first',
              'setImmediate(fn) is guaranteed to fire first because the event loop moves from Poll directly to the Check phase',
              'It is random and depends on CPU clock speed',
              'They execute concurrently in parallel'
            ],
            correctIndex: 1,
            explanation: 'Inside an I/O callback in the Poll phase, the next phase in the loop is Check (setImmediate), so setImmediate is guaranteed to execute before the Timers phase wraps around.'
          }
        ],
        badgeReward: 'Phase Master'
      },
      {
        id: 'module-systems-cjs-esm',
        title: 'Module Systems: CommonJS (require) vs ESM (import/export)',
        subtitle: 'The Module Bridge: Navigating exports, dynamic imports, and dual-package compatibility',
        chapterId: 'ch-architecture',
        level: 'Intermediate',
        estimatedMinutes: 9,
        summary: 'Explore the two module paradigms in Node.js: CommonJS (synchronous, dynamic, module.exports) and ES Modules (asynchronous parsing, top-level await, static tree-shaking). Learn how to bridge them cleanly without dual-package hazards.',
        realWorldScenarioTitle: 'Dual-Package Hazard in Modern Libraries',
        realWorldScenarioDescription: 'When a library accidentally instantiates two separate singletons because both CJS and ESM versions were loaded into the same process, state gets split. Clean exports configurations solve this.',
        mentalModelAnalogy: 'CommonJS is like a walkie-talkie where you press-to-speak synchronously. ESM is like satellite fiber internet: cables are laid and connected statically before the first byte transmits.',
        underTheHoodNotes: [
          'CommonJS executes synchronously when require() is called and returns the mutated module.exports object.',
          'ESM resolves module graphs statically in three distinct phases: Construction, Instantiation, and Evaluation.',
          'Top-level await is natively supported in ESM modules but forbidden in CommonJS.'
        ],
        keyTakeaways: [
          'Set "type": "module" in package.json to adopt ESM across your repository.',
          'ESM requires explicit file extensions in relative imports (e.g. import { foo } from "./foo.js").',
          'CommonJS can be imported dynamically in ESM using import() or createRequire.'
        ],
        codeSample: {
          title: 'Modern ESM with Top-Level Await & createRequire Bridge',
          description: 'Interoperating CommonJS libraries inside pure ES modules',
          language: 'javascript',
          code: `import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

// Bridge to CommonJS require when needed
const require = createRequire(import.meta.url);

// Path equivalents to __filename and __dirname in ESM
const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// Top-level await is natively supported in ESM
const simulatedConfig = await Promise.resolve({ dbUrl: 'postgres://localhost:5432' });
console.log('Database initialized:', simulatedConfig.dbUrl);
console.log('Current directory:', __dirname);`
        },
        quiz: [
          {
            id: 'q1-6-1',
            question: 'Can you use top-level await at the root level of a CommonJS file (.cjs)?',
            options: [
              'Yes, in Node.js 18+',
              'No, top-level await is only supported in ES Modules (.mjs or type: "module")',
              'Yes, if wrapped in process.nextTick',
              'Only when UV_THREADPOOL_SIZE is set to 8'
            ],
            correctIndex: 1,
            explanation: 'Top-level await is an ES Module feature; CommonJS require() is synchronous and cannot await at the top level.'
          }
        ],
        badgeReward: 'Module Sovereign'
      }
    ]
  },

  // ==================== CHAPTER 2: FILE SYSTEM, BUFFERS & STREAMS ====================
  {
    id: 'ch-streams-buffers',
    number: 2,
    title: 'File System, Buffers, Streams & Binary I/O',
    subtitle: 'From modern node:fs/promises and raw byte slabs to highWaterMark backpressure pipelines',
    description: 'Master asynchronous file manipulation, cross-platform paths, raw C++ buffer allocations, and high-throughput streaming pipelines that process multi-gigabyte files with constant 20MB RAM.',
    level: 'Intermediate',
    iconName: 'Database',
    color: 'from-cyan-500 to-blue-600',
    gradient: 'from-cyan-500/20 via-blue-500/10 to-transparent',
    topics: [
      {
        id: 'modern-fs-promises-path',
        title: 'Modern node:fs/promises, path & Directory Watching',
        subtitle: 'Async File I/O: fs.glob(), recursive directory traversal, and cross-platform path resolution',
        chapterId: 'ch-streams-buffers',
        level: 'Beginner',
        estimatedMinutes: 8,
        summary: 'Work with the file system using modern promise-based APIs (node:fs/promises), cross-platform path manipulation (node:path), recursive directory creation/deletion, built-in fs.glob pattern matching, and file watching.',
        realWorldScenarioTitle: 'High-Speed Automated Log Directory Rotation',
        realWorldScenarioDescription: 'An audit microservice processes thousands of client logs daily. Using synchronous fs calls freezes the event loop. Using fs.promises.readdir with recursive file iteration processes 50,000 files asynchronously without blocking.',
        mentalModelAnalogy: 'Think of node:fs/promises like an automated robotic library crane. You send a request for 10 books. The crane works in the background while you continue greeting patrons. When the books are ready, the crane buzzes your desk.',
        underTheHoodNotes: [
          'node:fs/promises delegates asynchronous file operations to the Libuv thread pool (UV_THREADPOOL_SIZE).',
          'path.join uses OS-specific separators (\\ on Windows, / on POSIX) and normalizes dot segments automatically.',
          'fs.glob() (Node 22+) provides native globbing matching without requiring third-party libraries like glob or fast-glob.'
        ],
        keyTakeaways: [
          'Always use import fs from "node:fs/promises" for clean async/await file operations.',
          'Never use string concatenation for paths; always use path.join() or path.resolve().',
          'Use { recursive: true } when creating or reading nested directory trees.'
        ],
        codeSample: {
          title: 'Asynchronous Directory Traversal & Modern fs.glob()',
          description: 'Scanning files asynchronously using native node:fs/promises',
          language: 'javascript',
          code: `import { glob, mkdir, writeFile, readFile } from 'node:fs/promises';
import { join } from 'node:path';

// 1. Create directory structure safely
const targetDir = join(process.cwd(), 'temp-logs');
await mkdir(targetDir, { recursive: true });

// 2. Write a structured file
const filePath = join(targetDir, 'audit-01.json');
await writeFile(filePath, JSON.stringify({ event: 'BOOT', timestamp: Date.now() }));

// 3. Native glob pattern search (Node 22+)
for await (const entry of glob('temp-logs/**/*.json')) {
  const content = await readFile(entry, 'utf-8');
  console.log(\`Found file [\${entry}]:\`, JSON.parse(content));
}`
        },
        quiz: [
          {
            id: 'q2-1-1',
            question: 'Why should you avoid using path string concatenation like dir + "/" + file in Node.js?',
            options: [
              'String concatenation is slower in V8',
              'It breaks on Windows operating systems, which use backslashes (\\) as path separators',
              'It fails security audit linting rules',
              'Node.js throws a runtime error'
            ],
            correctIndex: 1,
            explanation: 'path.join() and path.resolve() abstract operating-system-specific path separators (\\ vs /) cleanly.'
          }
        ],
        badgeReward: 'FileSystem Navigator'
      },
      {
        id: 'buffers-typed-memory',
        title: 'Buffers & Typed Memory: Working with Raw Bytes',
        subtitle: 'The Binary Foundation: Allocating zero-filled vs raw memory outside the V8 heap',
        chapterId: 'ch-streams-buffers',
        level: 'Intermediate',
        estimatedMinutes: 9,
        summary: 'Explore Node.js Buffer architecture: C++ slab allocation (Buffer.poolSize = 8KB), zero-filled Buffer.alloc vs high-speed Buffer.allocUnsafe, byte encoding (UTF-8, Base64, Hex), and zero-copy subarrays.',
        realWorldScenarioTitle: 'Zero-Allocation Network Packet Parsing',
        realWorldScenarioDescription: 'Streaming financial ticker quotes emit binary frames. Parsing bytes with string splits creates massive GC churn. Using Buffer.subarray slices memory pointers with zero allocations.',
        mentalModelAnalogy: 'Think of a Buffer like a strip of magnetic tape with raw numbers (0 to 255). Buffer.alloc erases the tape with zeroes first. Buffer.allocUnsafe grabs the tape as-is, leaving whatever old movie fragments were already recorded on it!',
        underTheHoodNotes: [
          'Buffers live outside the V8 JavaScript heap in C++ ArrayBuffer memory allocated by Libuv.',
          'Buffer.allocUnsafe is faster because it does NOT zero-fill, but can leak residual sensitive RAM data if transmitted uninitialized.',
          'buf.subarray() does NOT copy memory; it shares the identical underlying C++ memory buffer.'
        ],
        keyTakeaways: [
          'Use Buffer.alloc() by default for security.',
          'Use Buffer.allocUnsafe() only when you immediately overwrite every single byte.',
          'Use buf.subarray() for high-performance zero-copy slicing.'
        ],
        codeSample: {
          title: 'Buffer Allocations & Zero-Copy Subarrays',
          description: 'Allocating and slicing raw binary buffers',
          language: 'javascript',
          code: `import { Buffer } from 'node:buffer';

// Safe zero-filled buffer
const safeBuf = Buffer.alloc(8);
console.log('Safe Buffer (all zeroes):', safeBuf);

// Create buffer from UTF-8 string
const textBuf = Buffer.from('Node.js 24');
console.log('Hex representation:', textBuf.toString('hex'));
console.log('Base64 representation:', textBuf.toString('base64'));

// Zero-copy subarray: points to the SAME memory!
const slice = textBuf.subarray(0, 4); // "Node"
console.log('Slice text:', slice.toString('utf-8'));

// Mutating slice mutates original buffer!
slice[0] = 0x6E; // 'n'
console.log('Original mutated:', textBuf.toString('utf-8')); // "node.js 24"`
        },
        quiz: [
          {
            id: 'q2-2-1',
            question: 'What happens when you modify a byte in a Buffer created via buf.subarray()?',
            options: [
              'Only the subarray changes; the original buffer remains unchanged',
              'The original buffer is also modified because subarray shares the exact same memory slice',
              'Node.js throws a ReadOnlyBuffer error',
              'A new copy of the Buffer is instantiated'
            ],
            correctIndex: 1,
            explanation: 'subarray creates a new Buffer view over the exact same underlying memory without allocating a new buffer.'
          }
        ],
        badgeReward: 'Byte Whisperer'
      },
      {
        id: 'streams-backpressure',
        title: 'Streams & Backpressure: Reading & Writing Gigabytes with 20MB RAM',
        subtitle: 'The Infinite Pipeline: Readable, Writable, Transform streams and pipeline() safety',
        chapterId: 'ch-streams-buffers',
        level: 'Intermediate',
        estimatedMinutes: 10,
        summary: 'Master Node.js streaming architecture. Understand Readable, Writable, and Transform streams, highWaterMark buffer capacity, backpressure flow control (when write() returns false), and pipeline() cleanup.',
        realWorldScenarioTitle: 'Gzipping a 10GB Database Backup File',
        realWorldScenarioDescription: 'Reading a 10GB database dump into memory with fs.readFile crashes Node with "JavaScript heap out of memory". Streaming chunk-by-chunk consumes only 25MB of RAM.',
        mentalModelAnalogy: 'Imagine an espresso machine pouring into a cup. If the cup fills up (highWaterMark reached), the barista pauses the tap (backpressure). When the customer drinks a sip, the barista resumes pouring (drain event).',
        underTheHoodNotes: [
          'Default highWaterMark is 64KB for byte streams and 16 items for objectMode streams.',
          'When write() returns false, the stream buffer is full; the producer MUST wait for the "drain" event.',
          'stream.pipeline() attaches error listeners to all streams in the pipe and destroys them cleanly if any error occurs.'
        ],
        keyTakeaways: [
          'Always use stream.pipeline() or pipelineAsync instead of raw .pipe() in production.',
          'Never load unbounded file or network inputs into memory with readFile().',
          'Respect backpressure to prevent unbounded RAM bloat.'
        ],
        codeSample: {
          title: 'Streaming Compression with Backpressure Management',
          description: 'Safe pipeline with gzip compression and error handling',
          language: 'javascript',
          code: `import { createReadStream, createWriteStream } from 'node:fs';
import { createGzip } from 'node:zlib';
import { pipeline } from 'node:stream/promises';

async function compressFile(source, destination) {
  try {
    // pipeline handles backpressure, pauses, and destroys streams on error
    await pipeline(
      createReadStream(source),
      createGzip(),
      createWriteStream(destination)
    );
    console.log('Compression complete with zero memory bloat!');
  } catch (err) {
    console.error('Pipeline failed cleanly:', err.message);
  }
}`
        },
        quiz: [
          {
            id: 'q2-3-1',
            question: 'Why is stream.pipeline() preferred over raw stream.pipe() in production Node.js applications?',
            options: [
              'pipeline() is 100% faster',
              'pipe() does not forward errors properly or clean up open file descriptors when a stream in the chain fails',
              'pipe() only works in CommonJS',
              'pipeline() automatically enables worker threads'
            ],
            correctIndex: 1,
            explanation: 'raw .pipe() fails to properly handle errors and stream destruction mid-chain, leading to file descriptor leaks.'
          }
        ],
        badgeReward: 'Stream Flowmaster'
      },
      {
        id: 'web-streams-vs-node-streams',
        title: 'Web Streams vs Node Streams (pipeline & Readable.fromWeb)',
        subtitle: 'Modern Interop: Bridging WHATWG Web Streams (Fetch / Response) with Node.js Streams',
        chapterId: 'ch-streams-buffers',
        level: 'Advanced',
        estimatedMinutes: 9,
        summary: 'Learn how to bridge WHATWG standard Web Streams (ReadableStream, WritableStream used by fetch and modern web standards) with native Node.js Streams using Readable.fromWeb, Readable.toWeb, and pipeline().',
        realWorldScenarioTitle: 'Streaming a Remote Cloud File Straight to Disk',
        realWorldScenarioDescription: 'You fetch a 2GB file from Amazon S3 using native fetch(). The response body is a WHATWG ReadableStream. Converting it seamlessly to a Node.js stream saves it to disk with constant memory.',
        mentalModelAnalogy: 'Think of Web Streams as European electric plugs and Node Streams as American plugs. Readable.fromWeb is the high-voltage adapter that lets foreign appliances run on your local power grid seamlessly.',
        underTheHoodNotes: [
          'WHATWG Web Streams use Promise-based pull models with readers (stream.getReader().read()).',
          'Node.js streams use event-driven push models (stream.on("data")) with internal buffers.',
          'Readable.fromWeb converts a WHATWG ReadableStream into an asynchronous Node.js Readable stream.'
        ],
        keyTakeaways: [
          'Use Readable.fromWeb(response.body) to pipe native fetch streams into Node.js file streams.',
          'Use pipeline() across web and node streams for automatic error propagation.',
          'Web Streams make your streaming code portable across Node.js, Cloudflare Workers, and Deno.'
        ],
        codeSample: {
          title: 'Streaming Native fetch() Response to File with Readable.fromWeb',
          description: 'Streaming WHATWG Web Streams to Node.js WritableStream',
          language: 'javascript',
          code: `import { createWriteStream } from 'node:fs';
import { Readable } from 'node:stream';
import { pipeline } from 'node:stream/promises';

async function downloadLargeFile(url, destPath) {
  // 1. Fetch remote resource via native fetch (returns WHATWG ReadableStream)
  const response = await fetch(url);
  if (!response.ok || !response.body) {
    throw new Error(\`HTTP error: \${response.status}\`);
  }

  // 2. Convert Web Stream to Node.js Readable Stream
  const nodeReadable = Readable.fromWeb(response.body);

  // 3. Pipe to disk using pipeline() with automatic backpressure
  await pipeline(nodeReadable, createWriteStream(destPath));
  console.log('File streamed and written successfully!');
}`
        },
        quiz: [
          {
            id: 'q2-4-1',
            question: 'What utility converts a native fetch() response.body (WHATWG ReadableStream) into a Node.js Readable stream?',
            options: [
              'Readable.fromWeb()',
              'Stream.convert()',
              'Buffer.fromWebStream()',
              'pipeline.toNode()'
            ],
            correctIndex: 0,
            explanation: 'Readable.fromWeb() converts a WHATWG Web Stream into a Node.js stream seamlessly.'
          }
        ],
        badgeReward: 'Web Stream Alchemist'
      }
    ]
  },

  // ==================== CHAPTER 3: EVENTS, ERROR HANDLING & ASYNC PATTERNS ====================
  {
    id: 'ch-async-events',
    number: 3,
    title: 'Events, Error Handling & Async Patterns',
    subtitle: 'From EventEmitter leaks and native fetch to centralized error handling and AsyncLocalStorage',
    description: 'Master enterprise asynchronous patterns: preventing memory leaks in EventEmitters, centralized error architecture, native Undici fetch with AbortSignal timeouts, and zero-param request tracing with AsyncLocalStorage.',
    level: 'Intermediate',
    iconName: 'Workflow',
    color: 'from-amber-500 to-orange-600',
    gradient: 'from-amber-500/20 via-orange-500/10 to-transparent',
    topics: [
      {
        id: 'eventemitter-memory-leaks',
        title: 'Event-Driven Architecture & EventEmitter Memory Leaks',
        subtitle: 'The Publish-Subscribe Engine: Custom events, maxListeners, and leak prevention',
        chapterId: 'ch-async-events',
        level: 'Intermediate',
        estimatedMinutes: 9,
        summary: 'Explore node:events EventEmitter mechanics: listener arrays, event-driven decoupling, the MaxListenersExceededWarning alert, and auto-cleanup using AbortSignal.',
        realWorldScenarioTitle: 'The Leaking WebSocket Chatroom Listener',
        realWorldScenarioDescription: 'A chat server attached an on("message") listener to a global room for every connected client without removing it on disconnect. After 10,000 disconnects, Node crashed with out-of-memory.',
        mentalModelAnalogy: 'Think of an EventEmitter like an office announcement intercom. If 1,000 employees subscribe to the megaphone, and none of them unsubscribe when they quit the company, the speaker explodes from listener feedback!',
        underTheHoodNotes: [
          'EventEmitter stores listeners in an internal dictionary of arrays: this._events[eventName].',
          'Default maxListeners limit is 10; exceeding it prints a warning to help developers catch memory leaks.',
          'Node 16+ supports the { signal } option in on() and once() to remove listeners automatically when aborted.'
        ],
        keyTakeaways: [
          'Always remove listeners on teardown or pass an AbortSignal to auto-clean.',
          'Never increase setMaxListeners(1000) just to silence warnings.',
          'Handle the "error" event; unhandled error events crash the Node.js process immediately!'
        ],
        codeSample: {
          title: 'Auto-Cleaning Event Listeners with AbortSignal',
          description: 'Modern listener cleanup using AbortController',
          language: 'javascript',
          code: `import { EventEmitter } from 'node:events';

const room = new EventEmitter();
const ac = new AbortController();

// Attach listener that auto-unsubscribes when aborted
room.on('message', (msg) => {
  console.log('Received message:', msg);
}, { signal: ac.signal });

room.emit('message', 'Hello World!');

// Clean up listener cleanly in 1 line
ac.abort();
room.emit('message', 'Will not be received!');
console.log('Listener count after abort:', room.listenerCount('message')); // 0`
        },
        quiz: [
          {
            id: 'q3-1-1',
            question: 'What happens in Node.js when an EventEmitter emits an "error" event and has zero error listeners registered?',
            options: [
              'Node logs a warning and ignores it',
              'The process throws an unhandled error and crashes immediately',
              'The error is pushed to the nextTick queue',
              'The event is forwarded to console.error'
            ],
            correctIndex: 1,
            explanation: 'In Node.js, if an EventEmitter emits "error" with no listeners registered, it throws an uncaught exception and crashes the process.'
          }
        ],
        badgeReward: 'Event Decoupler'
      },
      {
        id: 'centralized-error-handling',
        title: 'Centralized Error Handling & Uncaught Traps',
        subtitle: 'Operational vs. Programmer Errors: uncaughtException, unhandledRejection, and graceful restarts',
        chapterId: 'ch-async-events',
        level: 'Intermediate',
        estimatedMinutes: 10,
        summary: 'Learn production error classification: distinguishing operational errors (404, invalid input) from programmer bugs (null pointer, undefined reference), listening to uncaughtException, and why swallowing errors corrupts process state.',
        realWorldScenarioTitle: 'The Frozen Connection Pool After an Uncaught Exception',
        realWorldScenarioDescription: 'A developer wrapped an uncaughtException handler in an empty catch block. The process stayed alive, but database connection pools were left in half-closed deadlock, causing 100% of subsequent requests to time out.',
        mentalModelAnalogy: 'Think of an operational error like a blown car fuse: you replace the fuse and keep driving. An uncaught programmer exception is an axle snapping at 120 km/h: you MUST pull over and safely exit the vehicle (restart process).',
        underTheHoodNotes: [
          'Operational errors represent runtime problems (network timeout, invalid input) that well-written code must handle gracefully.',
          'Programmer errors are unexpected bugs that leave memory in an indeterminate, corrupted state.',
          'The official Node.js documentation mandates exiting the process (process.exit(1)) after logging an uncaughtException.'
        ],
        keyTakeaways: [
          'Create a custom AppError class with isOperational: boolean flags.',
          'Always exit the process after an uncaughtException and let orchestrators (Kubernetes/PM2) restart a fresh pod.',
          'Always listen to unhandledRejection to catch forgotten Promise rejections.'
        ],
        codeSample: {
          title: 'Production Centralized Error Handling Architecture',
          description: 'Categorizing operational errors and managing uncaught traps',
          language: 'javascript',
          code: `// Custom Operational Error Class
export class AppError extends Error {
  constructor(message, statusCode = 500, isOperational = true) {
    super(message);
    this.statusCode = statusCode;
    this.isOperational = isOperational;
    Error.captureStackTrace(this, this.constructor);
  }
}

// Global Process Trap Handlers
process.on('unhandledRejection', (reason, promise) => {
  console.error('Unhandled Promise Rejection at:', promise, 'reason:', reason);
  // Log to external APM
});

process.on('uncaughtException', (error) => {
  console.error('CRITICAL: Uncaught Exception! Process state corrupted:', error);
  // Flush logs and exit so orchestrator can spawn a clean instance
  process.exit(1);
});`
        },
        quiz: [
          {
            id: 'q3-2-1',
            question: 'Why should you restart a Node.js process after catching an uncaughtException rather than keeping it running?',
            options: [
              'Because Node.js will automatically delete the file system',
              'Because the JavaScript runtime state and C++ bindings may be in an unpredictable, corrupted state',
              'Because process.memoryUsage() will permanently lock',
              'Because V8 garbage collection stops working'
            ],
            correctIndex: 1,
            explanation: 'When an unexpected exception occurs, resources may be leaked and variables left in corrupted states. Restarting ensures clean state.'
          }
        ],
        badgeReward: 'Resilience Architect'
      },
      {
        id: 'native-fetch-abort-webcrypto',
        title: 'Native fetch() (Undici), AbortSignal.timeout() & Web Crypto',
        subtitle: 'Modern Built-ins: High-throughput HTTP client without Axios and secure cryptographic hashing',
        chapterId: 'ch-async-events',
        level: 'Intermediate',
        estimatedMinutes: 9,
        summary: 'Explore Node.js native web standard APIs: high-performance native fetch() powered by Undici, timeout handling with AbortSignal.timeout(), composite cancellation with AbortSignal.any(), and native crypto hashing with Web Crypto.',
        realWorldScenarioTitle: 'Eliminating Heavy Axios and Crypto Dependencies',
        realWorldScenarioDescription: 'An enterprise microservice shaved 40MB off its Docker image and cut startup time by 300ms by replacing axios and external crypto utilities with native fetch() and crypto.subtle.',
        mentalModelAnalogy: 'Think of native fetch and Web Crypto like having a high-speed microwave and electronic digital safe built directly into your kitchen counter, rather than renting portable appliances that clutter the room.',
        underTheHoodNotes: [
          'Node native fetch() is implemented via Undici, an ultra-fast HTTP/1.1 and HTTP/2 client built specifically for Node.',
          'AbortSignal.timeout(ms) automatically dispatches an abort event when the timer expires without manual setTimeout bookkeeping.',
          'crypto.subtle conforms to the W3C Web Cryptography API, making hashing and signing code isomorphic across browser and server.'
        ],
        keyTakeaways: [
          'Use native fetch() instead of installing third-party HTTP clients like axios or request.',
          'Always protect outgoing network requests with AbortSignal.timeout(5000).',
          'Use crypto.randomUUID() for high-entropy v4 UUID generation.'
        ],
        codeSample: {
          title: 'Native fetch() with Timeout and Web Crypto SHA-256',
          description: 'High-speed HTTP fetch with timeout and crypto digest',
          language: 'javascript',
          code: `import { webcrypto } from 'node:crypto';

// 1. Fetch with 3-second automatic timeout
try {
  const res = await fetch('https://api.github.com/zen', {
    signal: AbortSignal.timeout(3000)
  });
  const text = await res.text();
  console.log('Zen quote:', text);
} catch (err) {
  if (err.name === 'TimeoutError') {
    console.error('Request timed out after 3 seconds!');
  }
}

// 2. High-speed SHA-256 Hash with Web Crypto
const encoder = new TextEncoder();
const data = encoder.encode('my-secure-payload');
const hashBuffer = await webcrypto.subtle.digest('SHA-256', data);
const hashArray = Array.from(new Uint8Array(hashBuffer));
const hashHex = hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
console.log('SHA-256 Digest:', hashHex);`
        },
        quiz: [
          {
            id: 'q3-3-1',
            question: 'How do you configure an automatic 5-second timeout on a native fetch() call in Node.js?',
            options: [
              'fetch(url, { timeout: 5000 })',
              'fetch(url, { signal: AbortSignal.timeout(5000) })',
              'fetch(url).setTimeout(5000)',
              'node:fetch does not support timeouts'
            ],
            correctIndex: 1,
            explanation: 'Native fetch uses standard AbortSignal objects; AbortSignal.timeout(5000) creates a signal that cancels the request after 5 seconds.'
          }
        ],
        badgeReward: 'Web Standards Champion'
      },
      {
        id: 'async-local-storage-tracing',
        title: 'AsyncLocalStorage: Request Tracing Across Asynchronous Boundaries',
        subtitle: 'The Async Thread-Local Storage: Tracking correlation IDs across nested asynchronous calls without prop drilling',
        chapterId: 'ch-async-events',
        level: 'Advanced',
        estimatedMinutes: 9,
        summary: 'Master node:async_hooks AsyncLocalStorage. Propagate request IDs, authenticated user tokens, and transaction contexts across deep asynchronous call stacks without passing parameters.',
        realWorldScenarioTitle: 'Distributed Tracing in Enterprise Microservices',
        realWorldScenarioDescription: 'An e-commerce system processes 10,000 requests/sec across 20 internal services. Using AsyncLocalStorage attaches an X-Request-ID to every log message, database query, and third-party call without modifying function signatures.',
        mentalModelAnalogy: 'Think of AsyncLocalStorage like an invisible ink hand-stamp given at a theme park entrance. Every ride, restaurant, and gift shop you visit can read your wristband without you having to announce your ticket ID every time.',
        underTheHoodNotes: [
          'AsyncLocalStorage hooks into V8 async execution contexts (Promise creation, continuation, and resolution).',
          'It preserves context across await boundaries, setTimeout, setImmediate, and EventEmitter listeners.',
          'Keep stored objects small to minimize V8 garbage collection overhead.'
        ],
        keyTakeaways: [
          'Use AsyncLocalStorage for request correlation IDs and multi-tenant database routing.',
          'Wrap requests in storage.run(store, callback) at the HTTP middleware layer.',
          'Call storage.getStore() anywhere downstream without passing context parameters.'
        ],
        codeSample: {
          title: 'Distributed Request Correlation with AsyncLocalStorage',
          description: 'Zero-parameter request context tracking',
          language: 'javascript',
          code: `import { AsyncLocalStorage } from 'node:async_hooks';
import { randomUUID } from 'node:crypto';

const asyncLocalStorage = new AsyncLocalStorage();

function log(message) {
  const store = asyncLocalStorage.getStore();
  const traceId = store?.requestId || 'NO_CONTEXT';
  console.log(\`[\${traceId}] \${message}\`);
}

async function queryDatabase() {
  log('Querying users table...');
  await new Promise(r => setTimeout(r, 50));
  log('Database query resolved');
}

// Simulate two concurrent requests
function handleRequest(user) {
  const requestId = randomUUID().slice(0, 8);
  asyncLocalStorage.run({ requestId, user }, async () => {
    log(\`Starting request for \${user}\`);
    await queryDatabase();
    log(\`Completed request for \${user}\`);
  });
}

handleRequest('Alice');
handleRequest('Bob');`
        },
        quiz: [
          {
            id: 'q3-4-1',
            question: 'What is the primary benefit of AsyncLocalStorage in Node.js backend engineering?',
            options: [
              'It speeds up database queries',
              'It allows tracking contextual state (like trace IDs) across asynchronous operations without parameter drilling',
              'It creates multi-threaded background workers',
              'It replaces the need for Redis caching'
            ],
            correctIndex: 1,
            explanation: 'AsyncLocalStorage provides thread-local-like context propagation across async calls without passing parameters.'
          }
        ],
        badgeReward: 'Trace Conductor'
      }
    ]
  },

  // ==================== CHAPTER 4: NETWORKING, HTTP ENGINES & FRAMEWORKS ====================
  {
    id: 'ch-networking-http',
    number: 4,
    title: 'Networking, HTTP Engines & Frameworks',
    subtitle: 'From raw node:http and Express/Fastify/NestJS to WebSockets, SSE, and built-in node:test',
    description: 'Learn how modern servers work from the ground up: raw HTTP streams, middleware pipelines, schema validation with Zod, real-time WebSockets & SSE, and unit/integration testing with native node:test.',
    level: 'Intermediate',
    iconName: 'Network',
    color: 'from-blue-500 to-indigo-600',
    gradient: 'from-blue-500/20 via-indigo-500/10 to-transparent',
    topics: [
      {
        id: 'native-http-incoming-message',
        title: 'Native HTTP Architecture: IncomingMessage & ServerResponse',
        subtitle: 'Under the Hood of Express & Fastify: How Node parses HTTP/1.1 requests and streams responses',
        chapterId: 'ch-networking-http',
        level: 'Intermediate',
        estimatedMinutes: 9,
        summary: 'Explore raw node:http: socket connection lifecycle, parsing headers, streaming request bodies via IncomingMessage, and writing responses with ServerResponse.',
        realWorldScenarioTitle: 'Building a High-Speed Healthcheck Gateway',
        realWorldScenarioDescription: 'Third-party frameworks add routing overhead. Writing a native node:http handler for Kubernetes liveness/readiness probes handles 80,000 req/sec with sub-millisecond latency.',
        mentalModelAnalogy: 'Think of IncomingMessage as a conveyor belt delivering incoming mail, and ServerResponse as a conveyor belt shipping parcels back out. Both are streams that process data chunk-by-chunk.',
        underTheHoodNotes: [
          'IncomingMessage is a Readable stream; ServerResponse is a Writable stream.',
          'Node uses the llhttp C library (compiled into Node binary) for ultra-fast HTTP/1.1 request line and header parsing.',
          'res.end() signals the completion of the response and flushes the final chunk to the network socket.'
        ],
        keyTakeaways: [
          'HTTP request bodies are streams: listen to "data" and "end" events (or use for-await).',
          'Always set proper Content-Type and Content-Length headers.',
          'Understand native HTTP before abstracting with Express or Fastify.'
        ],
        codeSample: {
          title: 'Native HTTP JSON Microservice',
          description: 'Streaming request body parsing without third-party frameworks',
          language: 'javascript',
          code: `import { createServer } from 'node:http';

const server = createServer(async (req, res) => {
  if (req.method === 'POST' && req.url === '/api/data') {
    // Collect streaming chunks using for-await
    const chunks = [];
    for await (const chunk of req) {
      chunks.push(chunk);
    }
    const body = JSON.parse(Buffer.concat(chunks).toString());

    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ status: 'success', received: body }));
    return;
  }

  res.writeHead(404, { 'Content-Type': 'text/plain' });
  res.end('Not Found');
});

server.listen(3000);`
        },
        quiz: [
          {
            id: 'q4-1-1',
            question: 'What stream type is the req parameter (IncomingMessage) in a node:http request handler?',
            options: ['Readable stream', 'Writable stream', 'Duplex stream', 'Transform stream'],
            correctIndex: 0,
            explanation: 'IncomingMessage is a Readable stream emitting chunks of the incoming HTTP request payload.'
          }
        ],
        badgeReward: 'HTTP Protocolist'
      },
      {
        id: 'frameworks-routing-middleware-zod',
        title: 'Routing, Middleware & Express / Fastify / NestJS Architecture',
        subtitle: 'Production API Engineering: Onion-model middleware, Zod validation, and multipart file uploads',
        chapterId: 'ch-networking-http',
        level: 'Intermediate',
        estimatedMinutes: 10,
        summary: 'Compare production server frameworks: Express (legacy standard), Fastify (schema-compiled high-throughput), and NestJS (enterprise dependency injection). Implement onion-model middleware pipelines, request validation with Zod, and streaming multipart uploads.',
        realWorldScenarioTitle: 'Securing an Enterprise E-Commerce Checkout Route',
        realWorldScenarioDescription: 'An API route accepts JSON payments. Without schema validation, malicious clients send prototype pollution payloads or negative quantities. Validating via Zod middleware guarantees safe types before handlers execute.',
        mentalModelAnalogy: 'Think of middleware like security checkpoints at an airport. Every passenger passes through Ticket Verification (Auth), Metal Detectors (Body Parsing & Validation), and Luggage Inspection (Payload size limit) before boarding the plane (Route Handler).',
        underTheHoodNotes: [
          'Express uses linear callback arrays with next(). Fastify uses hook lifecycles (onRequest, preValidation, preHandler).',
          'Fastify pre-compiles validation schemas via Ajv into machine code, delivering 4x higher throughput than Express.',
          'Zod parses and validates data at runtime while inferring TypeScript types automatically.'
        ],
        keyTakeaways: [
          'Always validate incoming request body, query, and params with schemas (Zod or Ajv).',
          'Fastify is the recommended modern high-performance choice for Node.js microservices.',
          'Keep middleware focused, modular, and fail-fast.'
        ],
        codeSample: {
          title: 'Fastify Route with Zod Validation & Middleware Pipeline',
          description: 'Type-safe, high-performance API endpoint with Zod schema validation',
          language: 'javascript',
          code: `import Fastify from 'fastify';
import { z } from 'zod';

const fastify = Fastify({ logger: false });

// 1. Define strict Zod schema
const OrderSchema = z.object({
  productId: z.string().uuid(),
  quantity: z.number().int().positive().max(100),
  coupon: z.string().optional()
});

// 2. Pre-handler validation middleware
const validateOrder = async (request, reply) => {
  const result = OrderSchema.safeParse(request.body);
  if (!result.success) {
    return reply.status(400).send({ error: 'Validation failed', issues: result.error.issues });
  }
  request.validatedData = result.data;
};

// 3. Register route with middleware hook
fastify.post('/api/orders', { preHandler: validateOrder }, async (request, reply) => {
  const order = request.validatedData;
  return { status: 'created', orderId: 'ord-9081', details: order };
});

await fastify.listen({ port: 3000 });`
        },
        quiz: [
          {
            id: 'q4-2-1',
            question: 'Why does Fastify achieve significantly higher throughput than Express for JSON APIs?',
            options: [
              'Fastify is written in Rust',
              'Fastify pre-compiles JSON Schemas for validation and response serialization, avoiding runtime object reflection',
              'Fastify runs multiple threads by default',
              'Express does not support async/await'
            ],
            correctIndex: 1,
            explanation: 'Fastify compiles schemas via Ajv and fast-json-stringify, avoiding expensive runtime reflection.'
          }
        ],
        badgeReward: 'Framework Architect'
      },
      {
        id: 'websockets-sse-realtime',
        title: 'WebSockets & Server-Sent Events (SSE)',
        subtitle: 'Real-Time Communication: Bidirectional ws sockets vs unidirectional text/event-stream',
        chapterId: 'ch-networking-http',
        level: 'Advanced',
        estimatedMinutes: 9,
        summary: 'Build real-time servers: full-duplex WebSockets using ws (heartbeats, ping/pong, disconnect handling) vs lightweight unidirectional Server-Sent Events (SSE) for AI streaming and live notifications over HTTP.',
        realWorldScenarioTitle: 'Streaming LLM Tokens in Real-Time',
        realWorldScenarioDescription: 'An AI assistant outputs 50 tokens per second. Polling creates 10,000 HTTP requests. Streaming via Server-Sent Events (SSE) pushes text chunks over a single persistent HTTP connection with zero client libraries required.',
        mentalModelAnalogy: 'WebSockets are like a two-way telephone call where both parties talk and listen simultaneously. Server-Sent Events (SSE) are like a live radio broadcast: you tune in and the station transmits a continuous audio stream.',
        underTheHoodNotes: [
          'WebSockets start with an HTTP/1.1 Upgrade header and switch to full-duplex binary TCP frames.',
          'Server-Sent Events use standard HTTP with Content-Type: text/event-stream and keep-alive connections.',
          'Always implement a 30-second ping/pong heartbeat on WebSockets to detect silent dead connections (e.g. mobile sleep).'
        ],
        keyTakeaways: [
          'Use SSE for unidirectional server-to-client streaming (e.g. AI token streaming, dashboards).',
          'Use WebSockets for bidirectional low-latency interactions (e.g. chat, multiplayer games).',
          'Always implement heartbeat ping/pong to clean up dead socket memory.'
        ],
        codeSample: {
          title: 'Server-Sent Events (SSE) Token Streamer',
          description: 'Streaming real-time events over native HTTP with zero libraries',
          language: 'javascript',
          code: `import { createServer } from 'node:http';

createServer((req, res) => {
  if (req.url === '/api/ai-stream') {
    // Set SSE headers
    res.writeHead(200, {
      'Content-Type': 'text/event-stream',
      'Cache-Control': 'no-cache',
      'Connection': 'keep-alive'
    });

    let count = 0;
    const interval = setInterval(() => {
      count++;
      res.write(\`data: \${JSON.stringify({ token: \`chunk-\${count}\` })}\\n\\n\`);

      if (count === 5) {
        clearInterval(interval);
        res.write('data: [DONE]\\n\\n');
        res.end();
      }
    }, 200);

    req.on('close', () => clearInterval(interval));
    return;
  }
}).listen(3000);`
        },
        quiz: [
          {
            id: 'q4-3-1',
            question: 'When should you choose Server-Sent Events (SSE) over WebSockets?',
            options: [
              'When you need binary data transfer',
              'When data only flows in one direction from server to client (such as live stock tickers or AI text streaming)',
              'When you need support for Internet Explorer 6',
              'When running behind a UDP firewall'
            ],
            correctIndex: 1,
            explanation: 'SSE is simpler and runs over standard HTTP, making it ideal for one-way server-to-client event streaming.'
          }
        ],
        badgeReward: 'Real-Time Engineer'
      },
      {
        id: 'node-test-runner-assert',
        title: 'Node.js Built-in Test Runner (node:test & node:assert)',
        subtitle: 'Zero-Dependency Testing: describe, test, native mocking, and test coverage without Jest',
        chapterId: 'ch-networking-http',
        level: 'Intermediate',
        estimatedMinutes: 9,
        summary: 'Discover the built-in Node.js test runner: write unit and integration tests using node:test and node:assert/strict, mock functions and timers natively, and generate code coverage reports with node --test --experimental-test-coverage.',
        realWorldScenarioTitle: 'Eliminating Heavy Testing Toolchains in Docker',
        realWorldScenarioDescription: 'A legacy microservice took 45 seconds to download Jest, Babel, and ts-jest in CI. Migrating to native node:test cut test runtime to 1.2 seconds with zero test dependencies in package.json.',
        mentalModelAnalogy: 'Think of node:test like an official state vehicle inspection lane built right inside the car dealership: you drive through and test brakes, lights, and emissions with official instruments without paying a third-party garage.',
        underTheHoodNotes: [
          'node:test executes tests in parallel across worker threads, reporting TAP or spec outputs.',
          'Built-in mocking (mock.fn(), mock.method(), mock.timers) tracks calls, arguments, and return values.',
          'Native test coverage uses V8 coverage counters directly without instrumenting source code.'
        ],
        keyTakeaways: [
          'Run tests with: node --test (supports glob patterns like **/*.test.js).',
          'Use node:assert/strict for strict deep equality assertions.',
          'Use mock.timers to test timeouts and intervals instantaneously without real waiting.'
        ],
        codeSample: {
          title: 'Native Unit Testing with node:test & Native Mocking',
          description: 'Writing zero-dependency tests with mocks and assertions',
          language: 'javascript',
          code: `import { test, describe, mock } from 'node:test';
import assert from 'node:assert/strict';

function calculateTax(price, rate) {
  if (price < 0) throw new RangeError('Price must be positive');
  return Number((price * rate).toFixed(2));
}

describe('Tax Calculation Suite', () => {
  test('calculates correct tax for valid price', () => {
    const result = calculateTax(100, 0.08);
    assert.equal(result, 8.00);
  });

  test('throws RangeError for negative amounts', () => {
    assert.throws(() => calculateTax(-10, 0.08), {
      name: 'RangeError',
      message: 'Price must be positive'
    });
  });

  test('tracks function calls using native mock', () => {
    const fn = mock.fn((x) => x * 2);
    fn(5);
    fn(10);
    assert.equal(fn.mock.callCount(), 2);
    assert.equal(fn.mock.calls[0].arguments[0], 5);
  });
});`
        },
        quiz: [
          {
            id: 'q4-4-1',
            question: 'How do you run tests using the built-in Node.js test runner?',
            options: [
              'npm run jest',
              'node --test',
              'node run-tests.js',
              'node --runner'
            ],
            correctIndex: 1,
            explanation: 'Node.js has a built-in test runner executed via node --test.'
          }
        ],
        badgeReward: 'Test Veteran'
      }
    ]
  },

  // ==================== CHAPTER 5: MULTITHREADING, CLUSTERING & CHILD PROCESSES ====================
  {
    id: 'ch-multithreading',
    number: 5,
    title: 'Multithreading, Clustering & Child Processes',
    subtitle: 'From child_process IPC to true parallel CPU Worker Threads and multi-core clustering',
    description: 'Break past single-threaded limits: run external CLI tools via child_process, offload heavy calculations to Worker Threads with SharedArrayBuffer, and saturate multi-core cloud servers with zero-downtime clustering.',
    level: 'Advanced',
    iconName: 'Cpu',
    color: 'from-purple-500 to-violet-600',
    gradient: 'from-purple-500/20 via-violet-500/10 to-transparent',
    topics: [
      {
        id: 'child-process-spawn-fork',
        title: 'Child Processes: spawn, execFile, fork & IPC Messaging',
        subtitle: 'Subprocess Engineering: Comparing spawn (streaming CLI) vs fork (IPC channel) vs Worker Threads',
        chapterId: 'ch-multithreading',
        level: 'Intermediate',
        estimatedMinutes: 9,
        summary: 'Understand node:child_process: when to use spawn (streaming stdout/stderr for large binaries), execFile (buffered execution of safe executables), and fork (spawning independent Node processes with a built-in IPC messaging channel).',
        realWorldScenarioTitle: 'Running Video Encoding with FFmpeg from Node.js',
        realWorldScenarioDescription: 'An app transcribes podcasts. Buffering the entire FFmpeg video output in memory via exec() crashes with buffer overflow. Using spawn() streams progress logs chunk-by-chunk without RAM bloat.',
        mentalModelAnalogy: 'Think of Worker Threads like hiring assistants who sit in the same office sharing the same desk. A Child Process is an external contractor working in a separate building with their own independent power supply, communicating only by phone (IPC).',
        underTheHoodNotes: [
          'spawn() streams stdout and stderr; exec() buffers output up to maxBuffer (default 1MB) and can trigger shell injection vulnerabilities.',
          'fork() spawns a new Node.js instance with an established IPC channel (process.send() / process.on("message")).',
          'Child processes have independent OS process IDs (PIDs) and completely isolated memory heaps.'
        ],
        keyTakeaways: [
          'Prefer spawn() or execFile() over exec() to prevent shell injection vulnerabilities.',
          'Use fork() when delegating isolated background Node.js tasks with two-way message passing.',
          'Use Worker Threads when you need shared memory (SharedArrayBuffer) or low thread spawning overhead.'
        ],
        codeSample: {
          title: 'Streaming CLI Commands Safely with spawn',
          description: 'Executing external system processes with streaming stdout/stderr',
          language: 'javascript',
          code: `import { spawn } from 'node:child_process';

function runPing(host) {
  return new Promise((resolve, reject) => {
    // spawn bypasses the shell, preventing command injection!
    const child = spawn('ping', ['-c', '3', host]);

    child.stdout.on('data', (chunk) => {
      console.log('stdout:', chunk.toString());
    });

    child.stderr.on('data', (chunk) => {
      console.error('stderr:', chunk.toString());
    });

    child.on('close', (code) => {
      if (code === 0) resolve('Ping successful');
      else reject(new Error(\`Process exited with code \${code}\`));
    });
  });
}`
        },
        quiz: [
          {
            id: 'q5-1-1',
            question: 'Why is child_process.spawn() safer than child_process.exec() when executing commands with user-provided parameters?',
            options: [
              'spawn runs with administrator root privileges',
              'spawn executes the binary directly with an arguments array, avoiding shell interpolation and command injection',
              'spawn compiles the command to C++',
              'spawn encrypts the command'
            ],
            correctIndex: 1,
            explanation: 'exec passes the entire string to a system shell (/bin/sh), vulnerable to command injection. spawn invokes the binary directly.'
          }
        ],
        badgeReward: 'Subprocess Commander'
      },
      {
        id: 'worker-threads-parallelism',
        title: 'Worker Threads: True Parallel CPU Processing',
        subtitle: 'The Heavy Lifters: Offloading encryption, image manipulation, and machine learning to background threads',
        chapterId: 'ch-multithreading',
        level: 'Advanced',
        estimatedMinutes: 10,
        summary: 'Explore node:worker_threads: isolate instantiation, message passing, SharedArrayBuffer, Atomics synchronization, and thread pooling (Piscina) to execute heavy CPU tasks without blocking the main event loop.',
        realWorldScenarioTitle: 'Live Image Resizing on an E-Commerce Gateway',
        realWorldScenarioDescription: 'Resizing a 50MB JPEG image synchronously on the main thread freezes the server for 1,200ms, causing 5,000 HTTP clients to drop. Offloading the resize to a Worker Thread keeps P99 latency at 1.5ms.',
        mentalModelAnalogy: 'Imagine a busy post office with a front desk clerk (Main Thread). A customer walks in with 5,000 envelopes that need hand-stamping. Instead of halting the line, the clerk hands the box to a backroom specialist (Worker Thread) and continues serving the next person.',
        underTheHoodNotes: [
          'Worker Threads run independent V8 isolates with separate heaps and event loops in the same OS process.',
          'Data sent via postMessage is serialized using the HTML Structured Clone Algorithm.',
          'SharedArrayBuffer allows multiple threads to read and write to the same memory segment without copying, guarded by Atomics.'
        ],
        keyTakeaways: [
          'Use Worker Threads for CPU-bound tasks (crypto, image processing, AI embeddings).',
          'Do NOT use Worker Threads for I/O operations (file reading or HTTP), which are already non-blocking.',
          'Use a worker thread pool (like Piscina) instead of spawning a new Worker per request.'
        ],
        codeSample: {
          title: 'Offloading Heavy CPU Task to Worker Thread',
          description: 'Spawning a worker with structured message passing',
          language: 'javascript',
          code: `import { Worker, isMainThread, parentPort, workerData } from 'node:worker_threads';

if (isMainThread) {
  // Main Thread: dispatch work without blocking event loop
  export function computeFibonacciParallel(n) {
    return new Promise((resolve, reject) => {
      const worker = new Worker(new URL(import.meta.url), {
        workerData: { n }
      });
      worker.on('message', resolve);
      worker.on('error', reject);
    });
  }
} else {
  // Worker Thread: runs on separate OS thread
  function fib(n) {
    return n <= 1 ? n : fib(n - 1) + fib(n - 2);
  }
  const result = fib(workerData.n);
  parentPort.postMessage(result);
}`
        },
        quiz: [
          {
            id: 'q5-2-1',
            question: 'When should you choose Worker Threads over native async/await functions in Node.js?',
            options: [
              'For heavy database queries and network fetches',
              'For CPU-intensive computations (such as image resizing or crypto hashing) that would otherwise freeze the single event loop thread',
              'When you need to read 100 small files from disk',
              'When you want to reduce RAM usage'
            ],
            correctIndex: 1,
            explanation: 'Worker Threads are designed specifically to run CPU-bound algorithms in parallel so the main event loop thread is not blocked.'
          }
        ],
        badgeReward: 'Parallel Core Master'
      },
      {
        id: 'clustering-multicore-scaling',
        title: 'Clustering & Zero-Downtime Multi-Core Scaling',
        subtitle: '100% CPU Saturation: Spawning worker processes across all physical server cores',
        chapterId: 'ch-multithreading',
        level: 'Advanced',
        estimatedMinutes: 9,
        summary: 'Master node:cluster: fork worker processes to saturate multi-core servers, understand round-robin socket handoffs via IPC, and implement zero-downtime rolling reloads when deploying updates.',
        realWorldScenarioTitle: 'Saturating a 32-Core Cloud Server',
        realWorldScenarioDescription: 'A single Node.js process uses only 1 CPU core (leaving 31 cores idle). Using the cluster module forks 32 worker processes sharing the same TCP port, increasing throughput by 2,800%.',
        mentalModelAnalogy: 'Think of an airport with 32 security gates. A central dispatcher (Cluster Primary) listens at the entrance and hands incoming passengers round-robin to the 32 screening lanes (Workers).',
        underTheHoodNotes: [
          'The primary process creates the listening socket and passes connection handles via IPC to worker processes.',
          'On POSIX systems, round-robin (SCHED_RR) distributes incoming TCP connections evenly across workers.',
          'If a worker process crashes, the primary receives an "exit" event and can immediately fork a replacement.'
        ],
        keyTakeaways: [
          'Cluster workers share server ports without port collision errors.',
          'Spawn os.availableParallelism() workers to match available CPU cores.',
          'Implement rolling reloads by restarting workers one by one to achieve zero-downtime deployments.'
        ],
        codeSample: {
          title: 'Multi-Core HTTP Cluster Architecture',
          description: 'Spawning cluster workers matching physical CPU core count',
          language: 'javascript',
          code: `import cluster from 'node:cluster';
import { createServer } from 'node:http';
import { availableParallelism } from 'node:os';

const numCPUs = availableParallelism();

if (cluster.isPrimary) {
  console.log(\`Primary \${process.pid} is spawning \${numCPUs} workers...\`);

  // Fork workers
  for (let i = 0; i < numCPUs; i++) {
    cluster.fork();
  }

  // Auto-heal: restart crashed workers
  cluster.on('exit', (worker, code) => {
    console.warn(\`Worker \${worker.process.pid} exited (\${code}). Spawning replacement...\`);
    cluster.fork();
  });
} else {
  // Workers share the same TCP port 8000!
  createServer((req, res) => {
    res.writeHead(200);
    res.end(\`Handled by worker \${process.pid}\\n\`);
  }).listen(8000);
}`
        },
        quiz: [
          {
            id: 'q5-3-1',
            question: 'How do multiple cluster workers listen on the exact same HTTP port (e.g. port 8000) without throwing EADDRINUSE errors?',
            options: [
              'They use different random ports and use iptables to redirect',
              'The primary process opens the socket and distributes incoming connection file descriptors across workers via IPC',
              'Node.js simulates the port in software memory',
              'Only one worker runs at a time'
            ],
            correctIndex: 1,
            explanation: 'The primary process establishes the listening socket and delegates connection handles to worker processes over IPC.'
          }
        ],
        badgeReward: 'Cluster Sovereign'
      }
    ]
  },

  // ==================== CHAPTER 6: MICROSERVICES, RESILIENCE & SECURITY HARDENING ====================
  {
    id: 'ch-security-resilience',
    number: 6,
    title: 'Microservices, Resilience & Security Hardening',
    subtitle: 'From the native Permission Model and Helmet headers to BullMQ Redis queues and graceful shutdown',
    description: 'Harden production Node.js applications against real-world vulnerabilities: native runtime sandboxing with --permission, rate limiting, background job offloading with BullMQ, and zero-drop graceful shutdown.',
    level: 'Advanced',
    iconName: 'Shield',
    color: 'from-rose-500 to-red-600',
    gradient: 'from-rose-500/20 via-red-500/10 to-transparent',
    topics: [
      {
        id: 'nodejs-permission-model',
        title: 'The Node.js Permission Model (--permission)',
        subtitle: 'Runtime Sandboxing: Restricting --allow-fs-read, --allow-fs-write, and --allow-child-process',
        chapterId: 'ch-security-resilience',
        level: 'Advanced',
        estimatedMinutes: 9,
        summary: 'Explore the native Node.js Permission Model (--permission). Sandbox untrusted code or third-party dependencies by restricting filesystem read/write access, network egress, worker thread creation, and child process execution.',
        realWorldScenarioTitle: 'Preventing Malicious npm Package Supply-Chain Theft',
        realWorldScenarioDescription: 'A compromised npm dependency contained malicious post-install code attempting to read /etc/shadow and execute curl to exfiltrate secrets. Starting Node with --permission --allow-fs-read=/app blocked the attack cold with an ERR_ACCESS_DENIED security error.',
        mentalModelAnalogy: 'Think of the Permission Model like a high-security embassy badge. A visitor with a Blue Badge can read files in the reception lobby, but cannot enter the server vault (forbidden fs-write) or hire external contractors (forbidden child_process).',
        underTheHoodNotes: [
          'Enabled via node --permission. When enabled, all dangerous operations require explicit flags.',
          'Granular path permissions: --allow-fs-read=/tmp/* allows reading only inside /tmp.',
          'Inspect permissions programmatically in JS via process.permission.has("fs.read", "/path").'
        ],
        keyTakeaways: [
          'Enable --permission in production to mitigate supply-chain code execution vulnerabilities.',
          'Restrict filesystem write permissions strictly to designated upload or log directories.',
          'Check permissions programmatically using process.permission.has().'
        ],
        codeSample: {
          title: 'Running Node with Native Permission Model & Checking Permissions',
          description: 'Executing with: node --permission --allow-fs-read=/app app.js',
          language: 'javascript',
          code: `// Check permissions at runtime before attempting operations
const canReadApp = process.permission.has('fs.read', '/app');
const canSpawnProcess = process.permission.has('child');

console.log('Permission to read /app:', canReadApp); // true
console.log('Permission to spawn child processes:', canSpawnProcess); // false

try {
  // Attempting to read outside permitted scope throws ERR_ACCESS_DENIED!
  const secret = await import('node:fs/promises').then(fs => fs.readFile('/etc/passwd'));
} catch (err) {
  console.error('Security alert! Blocked by Node.js Permission Model:', err.code);
  // ERR_ACCESS_DENIED
}`
        },
        quiz: [
          {
            id: 'q6-1-1',
            question: 'What happens when a script running under node --permission attempts to write to a directory not granted by --allow-fs-write?',
            options: [
              'Node silently ignores the write',
              'Node throws an ERR_ACCESS_DENIED security exception and blocks the operation',
              'The process deletes the file',
              'A prompt appears asking the user for confirmation'
            ],
            correctIndex: 1,
            explanation: 'The Permission Model strictly enforces security gates and throws an ERR_ACCESS_DENIED exception when an ungranted operation is attempted.'
          }
        ],
        badgeReward: 'Sandbox Enforcer'
      },
      {
        id: 'api-hardening-helmet-ratelimit',
        title: 'API Hardening & Rate Limiting: Helmet, CORS & ReDoS Defense',
        subtitle: 'Enterprise Security: Defense-in-depth security headers, CORS policies, and sliding window rate limiting',
        chapterId: 'ch-security-resilience',
        level: 'Intermediate',
        estimatedMinutes: 9,
        summary: 'Harden HTTP endpoints against common attacks: inject essential security headers with Helmet (CSP, HSTS, X-Frame-Options), configure strict CORS pre-flights, prevent ReDoS (Regular Expression Denial of Service), and enforce rate limiting.',
        realWorldScenarioTitle: 'Surviving a Distributed Brute-Force Login Attack',
        realWorldScenarioDescription: 'An attacker scripted 50,000 login attempts per minute against an unthrottled API endpoint. Adding a token-bucket rate limiter throttled callers to 5 attempts per 15 minutes, preserving database stability.',
        mentalModelAnalogy: 'Think of security headers like reinforced steel doors and bulletproof glass on a bank building, and rate limiting like a security turnstile that only allows 5 people through per minute.',
        underTheHoodNotes: [
          'Helmet sets 15+ HTTP security headers that mitigate cross-site scripting (XSS), clickjacking, and MIME sniffing.',
          'ReDoS occurs when an evil regex with nested quantifiers (e.g. /(a+)+$/) triggers exponential backtracking in V8, pegging CPU at 100%.',
          'Rate limiters use in-memory sliding windows or Redis token buckets to track IP request counts.'
        ],
        keyTakeaways: [
          'Always mount Helmet middleware on public web APIs.',
          'Audit regular expressions with safe-regex to prevent catastrophic ReDoS freezing.',
          'Apply strict rate limits to sensitive authentication routes.'
        ],
        codeSample: {
          title: 'Hardened Fastify Server with Helmet & Rate Limiting',
          description: 'Production security headers, CORS, and rate limiting setup',
          language: 'javascript',
          code: `import Fastify from 'fastify';
import helmet from '@fastify/helmet';
import rateLimit from '@fastify/rate-limit';

const fastify = Fastify();

// 1. Essential security headers
await fastify.register(helmet, {
  contentSecurityPolicy: true,
  frameguard: { action: 'deny' }
});

// 2. Sliding window rate limiting
await fastify.register(rateLimit, {
  max: 100, // max 100 requests
  timeWindow: '1 minute',
  errorResponseBuilder: () => ({
    statusCode: 429,
    error: 'Too Many Requests',
    message: 'Rate limit exceeded. Please retry in 60 seconds.'
  })
});

fastify.get('/api/secure-data', async () => ({ status: 'authenticated' }));
await fastify.listen({ port: 3000 });`
        },
        quiz: [
          {
            id: 'q6-2-1',
            question: 'What is a ReDoS (Regular Expression Denial of Service) attack in Node.js?',
            options: [
              'A DDoS attack on Redis servers',
              'An input payload that causes a vulnerable regex to undergo exponential backtracking, freezing the single V8 thread at 100% CPU',
              'A memory leak caused by large JSON payloads',
              'An SQL injection attack'
            ],
            correctIndex: 1,
            explanation: 'Catastrophic regex backtracking monopolizes the single JavaScript execution thread, freezing all server requests.'
          }
        ],
        badgeReward: 'Hardened Sentinel'
      },
      {
        id: 'background-queues-bullmq-redis',
        title: 'Background Queues & Caching (BullMQ + Redis)',
        subtitle: 'Decoupled Asynchrony: Offloading heavy jobs out of the HTTP request-response cycle',
        chapterId: 'ch-security-resilience',
        level: 'Advanced',
        estimatedMinutes: 10,
        summary: 'Decouple high-latency tasks (sending emails, generating invoices, webhooks) from synchronous HTTP handlers using Redis and BullMQ: producer queues, consumer workers, exponential backoff retries, and job deduplication.',
        realWorldScenarioTitle: 'Processing 10,000 Welcome Emails on Signup',
        realWorldScenarioDescription: 'Sending SMTP emails directly inside an HTTP route takes 1.5 seconds per user. Offloading the job to a BullMQ Redis queue responds to the user in 15ms while background workers drain the queue safely.',
        mentalModelAnalogy: 'Think of a restaurant order carousel: the waiter places your meal ticket onto the rotating metal carousel (Redis Queue) in 2 seconds and moves to the next customer. Kitchen chefs (BullMQ Workers) pull tickets and cook meals at their own pace.',
        underTheHoodNotes: [
          'Redis stores queue state using sorted sets (ZSET) and streams with atomic Lua scripts.',
          'BullMQ workers run in separate processes, consuming jobs with configurable concurrency and rate limits.',
          'Failed jobs can automatically retry using exponential backoff (e.g. 1s, 2s, 4s, 8s).'
        ],
        keyTakeaways: [
          'Never execute slow third-party API calls or CPU tasks inside synchronous HTTP request lifecycles.',
          'Push jobs to a message queue and return an HTTP 202 Accepted response immediately.',
          'Configure exponential backoff and dead-letter queues (DLQ) for failed jobs.'
        ],
        codeSample: {
          title: 'BullMQ Queue Producer & Background Worker Pattern',
          description: 'Asynchronous job dispatching with automatic retries',
          language: 'javascript',
          code: `import { Queue, Worker } from 'bullmq';

const connection = { host: 'localhost', port: 6379 };

// 1. Producer: Fast HTTP handler pushes job to queue
const emailQueue = new Queue('email-queue', { connection });

export async function scheduleWelcomeEmail(userId, email) {
  await emailQueue.add('welcome-email', { userId, email }, {
    attempts: 3, // Retry up to 3 times on failure
    backoff: { type: 'exponential', delay: 1000 }
  });
  console.log(\`Job enqueued for user \${userId} in 2ms!\`);
}

// 2. Consumer: Dedicated background worker process
const worker = new Worker('email-queue', async (job) => {
  console.log(\`Processing job \${job.id}: Sending email to \${job.data.email}\`);
  // Simulate slow SMTP call
  await new Promise(r => setTimeout(r, 800));
  return { delivered: true };
}, { connection });`
        },
        quiz: [
          {
            id: 'q6-3-1',
            question: 'Why should tasks like sending emails or generating PDFs be moved to a background queue like BullMQ rather than executed inside the HTTP handler?',
            options: [
              'Because Node.js cannot send HTTP requests',
              'To avoid holding the user HTTP connection open for seconds, keeping P99 API response times under 50ms and ensuring failed jobs can retry safely',
              'Because Redis is required for HTML parsing',
              'To reduce CSS bundle size'
            ],
            correctIndex: 1,
            explanation: 'Offloading slow tasks provides instant API responses and ensures resilience with retries.'
          }
        ],
        badgeReward: 'Queue Orchestrator'
      },
      {
        id: 'graceful-shutdown-sigterm',
        title: 'Graceful Shutdown Orchestration (SIGTERM & SIGINT)',
        subtitle: 'Never Drop a Request: How enterprise Node.js services exit cleanly during Kubernetes deployments',
        chapterId: 'ch-security-resilience',
        level: 'Master',
        estimatedMinutes: 9,
        summary: 'Learn how production microservices shut down cleanly: intercepting SIGTERM/SIGINT signals from Docker/Kubernetes, refusing new connections, draining in-flight HTTP requests, closing database pools, and exiting with code 0.',
        realWorldScenarioTitle: 'Zero Dropped Transactions During Kubernetes Rolling Updates',
        realWorldScenarioDescription: 'When Kubernetes replaces a pod, it sends SIGTERM. If your app terminates instantly, 50 in-flight credit card checkout requests are dropped mid-flight. Graceful shutdown drains all active requests before terminating.',
        mentalModelAnalogy: 'Think of closing a restaurant at 10 PM. You lock the front door so no new customers can enter (server.close()), but you let the patrons currently seated finish their dessert and pay their bill before turning off the lights!',
        underTheHoodNotes: [
          'SIGTERM (signal 15) is the standard termination signal; SIGKILL (signal 9) forcibly kills the process without running handlers.',
          'server.close() stops accepting NEW connections but keeps existing keep-alive sockets open until closed.',
          'Always configure a termination timeout (e.g. 10s) to force exit if a stubborn connection hangs.'
        ],
        keyTakeaways: [
          'Listen to process.on("SIGTERM") and process.on("SIGINT").',
          'Stop accepting new traffic, wait for in-flight requests to complete, and close database connections.',
          'Always set a fallback timer (e.g. setTimeout(..., 10000).unref()) to guarantee exit.'
        ],
        codeSample: {
          title: 'Production Graceful Shutdown Handler',
          description: 'Clean teardown for HTTP servers and database connection pools',
          language: 'javascript',
          code: `import { createServer } from 'node:http';

const server = createServer((req, res) => {
  setTimeout(() => res.end('Order processed'), 1000);
});

server.listen(3000);

async function handleShutdown(signal) {
  console.log(\`Received \${signal}. Starting graceful shutdown...\`);

  // 1. Force exit fallback if draining hangs
  const forceTimer = setTimeout(() => {
    console.error('Forced shutdown: Draining timed out after 10s');
    process.exit(1);
  }, 10000);
  forceTimer.unref();

  // 2. Stop accepting new connections and drain existing ones
  server.close(async () => {
    console.log('HTTP server drained. Closing database connection pools...');
    // await db.end();
    console.log('All resources cleaned up. Exiting cleanly.');
    process.exit(0);
  });
}

process.on('SIGTERM', () => handleShutdown('SIGTERM'));
process.on('SIGINT', () => handleShutdown('SIGINT'));`
        },
        quiz: [
          {
            id: 'q6-4-1',
            question: 'What does calling server.close() on a Node.js HTTP server do?',
            options: [
              'It immediately drops all active connections',
              'It stops accepting new connections while allowing active in-flight requests to finish before closing',
              'It restarts the computer',
              'It deletes the process from memory'
            ],
            correctIndex: 1,
            explanation: 'server.close() gracefully stops accepting new connections and invokes its callback once all active connections have ended.'
          }
        ],
        badgeReward: 'Zero-Downtime Veteran'
      }
    ]
  },

  // ==================== CHAPTER 7: PRODUCTION OBSERVABILITY, PROFILING & MEMORY DUMPS ====================
  {
    id: 'ch-observability-profiling',
    number: 7,
    title: 'Production Observability, Profiling & Memory Dumps',
    subtitle: 'From structured JSON logs and event loop lag monitors to CPU flamegraphs and heap snapshots',
    description: 'Diagnose and accelerate live production systems: high-throughput JSON logging, event loop lag instrumentation with perf_hooks, V8 CPU flamegraphs, and hunting memory leaks in Chrome DevTools.',
    level: 'Master',
    iconName: 'Activity',
    color: 'from-emerald-500 to-teal-600',
    gradient: 'from-emerald-500/20 via-teal-500/10 to-transparent',
    topics: [
      {
        id: 'structured-logging-opentelemetry',
        title: 'Structured Logging & OpenTelemetry Tracing',
        subtitle: 'Production Observability: Replacing console.log with Pino JSON logs and distributed OpenTelemetry spans',
        chapterId: 'ch-observability-profiling',
        level: 'Advanced',
        estimatedMinutes: 9,
        summary: 'Move from amateur console.log debugging to enterprise observability: structured JSON logging using Pino, log level thresholds, automated redaction of sensitive credentials, and OpenTelemetry distributed trace correlation.',
        realWorldScenarioTitle: 'Searching Across 10 Million Logs in Datadog / Grafana Loki',
        realWorldScenarioDescription: 'Using console.log produces unparseable string blobs. Formatting logs as structured JSON with level, timestamp, and traceId allows DevOps teams to filter errors by customer ID in milliseconds.',
        mentalModelAnalogy: 'Think of console.log like scrawling handwritten notes on napkins. Structured JSON logging is printing standardized machine-readable barcoded shipping labels that scanners can instantly index and filter.',
        underTheHoodNotes: [
          'console.log is synchronous when writing to files/pipes on some platforms, causing hidden event loop latency spikes.',
          'Pino writes JSON asynchronously to stdout with minimal allocation overhead, processing 5x more logs than Winston.',
          'OpenTelemetry standardizes trace IDs across services: HTTP headers (traceparent) correlate requests across microservices.'
        ],
        keyTakeaways: [
          'Never use console.log in production servers.',
          'Use Pino for high-performance structured JSON logging.',
          'Always redact passwords, API keys, and authorization tokens in your logger config.'
        ],
        codeSample: {
          title: 'Structured JSON Logging with Pino & Sensitive Redaction',
          description: 'High-speed JSON logger with automated field redaction',
          language: 'javascript',
          code: `import pino from 'pino';

// High-speed JSON logger with sensitive data redaction
export const logger = pino({
  level: process.env.LOG_LEVEL || 'info',
  redact: ['req.headers.authorization', 'body.password', 'body.creditCard'],
  formatters: {
    level(label) {
      return { level: label };
    }
  }
});

logger.info({ userId: 'u101', action: 'LOGIN' }, 'User logged in successfully');
logger.warn({ ip: '192.168.1.1', attempts: 3 }, 'Multiple failed login attempts detected');`
        },
        quiz: [
          {
            id: 'q7-1-1',
            question: 'Why is using console.log for high-throughput production logging considered an anti-pattern in Node.js?',
            options: [
              'console.log can be synchronous when outputting to files or pipes, blocking the event loop under heavy load',
              'console.log only outputs in uppercase',
              'console.log triggers V8 heap memory leaks',
              'console.log is deprecated in Node 22+'
            ],
            correctIndex: 0,
            explanation: 'Writing to synchronous stdout/pipes with console.log can block the single-threaded event loop. Fast loggers like Pino buffer output asynchronously.'
          }
        ],
        badgeReward: 'Observability Specialist'
      },
      {
        id: 'cpu-flamegraphs-event-loop-lag',
        title: 'CPU Flamegraphs & Event Loop Lag Monitoring',
        subtitle: 'Performance Profiling: Using --inspect, clinic.js, and perf_hooks.monitorEventLoopDelay()',
        chapterId: 'ch-observability-profiling',
        level: 'Master',
        estimatedMinutes: 10,
        summary: 'Diagnose event loop bottlenecks: measure event loop lag using perf_hooks.monitorEventLoopDelay(), capture V8 CPU profiles using node --cpu-prof, and visualize flamegraphs in Chrome DevTools to locate slow functions.',
        realWorldScenarioTitle: 'Finding the Hidden Synchronous JSON Parser in Production',
        realWorldScenarioDescription: 'A backend server\'s latency spiked from 2ms to 600ms under load. Generating a CPU flamegraph highlighted that an unmemoized recursive JSON serializer was consuming 82% of all CPU ticks.',
        mentalModelAnalogy: 'Think of event loop delay like traffic congestion on a bridge. You don\'t guess which car caused the jam; you use aerial traffic telemetry (monitorEventLoopDelay) to measure delay, and a drone camera (flamegraph) to pinpoint the exact broken truck.',
        underTheHoodNotes: [
          'perf_hooks.monitorEventLoopDelay() uses a high-resolution timer to sample how many nanoseconds the event loop was delayed beyond expected timer execution.',
          'node --cpu-prof samples the call stack every 1ms and outputs a .cpuprofile JSON file.',
          'Wider blocks in a flamegraph indicate functions that spent the most cumulative time on CPU.'
        ],
        keyTakeaways: [
          'Alert when event loop delay exceeds 50ms (p99).',
          'Use node --cpu-prof to profile production performance bottlenecks without external tools.',
          'In flamegraphs, look for wide flat plateaus — these are the CPU-hogging bottlenecks.'
        ],
        codeSample: {
          title: 'Monitoring Event Loop Delay with Native perf_hooks',
          description: 'High-resolution event loop lag histogram measurement',
          language: 'javascript',
          code: `import { monitorEventLoopDelay } from 'node:perf_hooks';

// 1. Create native event loop delay histogram (sample every 10ms)
const histogram = monitorEventLoopDelay({ resolution: 10 });
histogram.enable();

// 2. Periodically check and report p99 event loop lag
setInterval(() => {
  const p50 = (histogram.percentile(50) / 1e6).toFixed(2);
  const p99 = (histogram.percentile(99) / 1e6).toFixed(2);
  const max = (histogram.max / 1e6).toFixed(2);

  console.log(\`Event Loop Lag -> p50: \${p50}ms | p99: \${p99}ms | max: \${max}ms\`);

  if (Number(p99) > 50) {
    console.warn('ALERT: Event loop lag exceeds 50ms threshold!');
  }
  histogram.reset();
}, 5000);`
        },
        quiz: [
          {
            id: 'q7-2-1',
            question: 'What does a wide horizontal bar represent on a V8 CPU flamegraph?',
            options: [
              'A function that was called only once',
              'A function or call stack that consumed a large percentage of total CPU execution time',
              'A function that had a memory leak',
              'A network socket that disconnected'
            ],
            correctIndex: 1,
            explanation: 'Width in a flamegraph represents time spent on the CPU. Wide bars pinpoint the bottleneck functions.'
          }
        ],
        badgeReward: 'Flamegraph Virtuoso'
      },
      {
        id: 'memory-leak-heap-snapshots',
        title: 'Memory Leak Hunting: Heap Snapshots & Chrome DevTools',
        subtitle: 'The Memory Detective: Capturing .heapsnapshot files and inspecting retained object graphs',
        chapterId: 'ch-observability-profiling',
        level: 'Master',
        estimatedMinutes: 10,
        summary: 'Hunt down memory leaks: capture .heapsnapshot files programmatically with node:v8, inspect retaining paths in Chrome DevTools Memory inspector, detect detached closures, and understand V8 GC generations (Scavenger vs Mark-Sweep).',
        realWorldScenarioTitle: 'Tracking Down the 2GB Memory Leak Crashing Kubernetes Pods',
        realWorldScenarioDescription: 'A payment service ran out of memory every 4 hours (Exit code 137). Taking two heap snapshots 30 minutes apart and filtering by "Objects allocated between Snapshot 1 and 2" revealed an uncleared cache array retaining 1.4GB of customer objects.',
        mentalModelAnalogy: 'Think of heap snapshots like taking a 3D medical MRI scan of your application\'s memory. You take scan 1, let the app run 15 minutes, take scan 2, and use computer comparison to illuminate the exact tumor of uncollected memory!',
        underTheHoodNotes: [
          'V8 divides memory into New Space (young generation, collected by fast Scavenger) and Old Space (tenured objects, collected by Mark-Sweep).',
          'Objects survive GC if they are reachable through a reference chain originating from a GC Root (e.g. global variables, active execution stacks).',
          'v8.getHeapSnapshot() serializes the entire heap graph directly to a stream without crashing the process.'
        ],
        keyTakeaways: [
          'Programmatically capture heap snapshots before restarting crashing containers.',
          'Look at the "Distance" and "Retainers" tabs in Chrome DevTools to see what variable is holding an object.',
          'Use WeakMap and WeakSet for caches where keys should be garbage-collected automatically.'
        ],
        codeSample: {
          title: 'Programmatic Heap Snapshot Generation',
          description: 'Taking a .heapsnapshot file dynamically via node:v8',
          language: 'javascript',
          code: `import { getHeapSnapshot } from 'node:v8';
import { createWriteStream } from 'node:fs';
import { pipeline } from 'node:stream/promises';

async function takeProductionSnapshot() {
  const timestamp = Date.now();
  const filename = \`heap-\${timestamp}.heapsnapshot\`;

  console.log(\`Capturing V8 heap snapshot to \${filename}...\`);

  // Stream snapshot to disk to prevent RAM spike while snapshotting!
  const snapshotStream = getHeapSnapshot();
  const fileStream = createWriteStream(filename);

  await pipeline(snapshotStream, fileStream);
  console.log(\`Snapshot saved! Load \${filename} into Chrome DevTools -> Memory tab.\`);
}`
        },
        quiz: [
          {
            id: 'q7-3-1',
            question: 'In Chrome DevTools Memory tab, what does the "Retainers" view show for a selected object?',
            options: [
              'The author of the code',
              'The chain of parent references keeping the object reachable from a GC Root, preventing it from being garbage collected',
              'The network bandwidth consumed by the object',
              'The CPU clock speed'
            ],
            correctIndex: 1,
            explanation: 'The Retainers view displays the exact reference graph holding the object in memory, allowing you to identify which global array or closure is causing the leak.'
          }
        ],
        badgeReward: 'Memory Surgeon'
      }
    ]
  }
];

// Helper functions for topic retrieval
export function getAllTopics(): Topic[] {
  return chapters.flatMap((chapter) => chapter.topics);
}

export function getTopicById(id: string): { topic: Topic; chapter: Chapter } | undefined {
  for (const chapter of chapters) {
    const topic = chapter.topics.find((t) => t.id === id);
    if (topic) {
      return { topic, chapter };
    }
  }
  return undefined;
}

export function getChapterByTopicId(topicId: string): Chapter | undefined {
  return chapters.find((chapter) => chapter.topics.some((t) => t.id === topicId));
}
