import { VisualStory } from '../types';

export const visualStories: Record<string, VisualStory> = {
  'variables-memory-tdz': {
    title: 'The Labeled Moving Box vs The Titanium Safe 📦',
    emoji: '📦',
    tagline: 'Why let is an open cardboard box, const is a locked safe, and reaching into the TDZ zaps your hand.',
    storyScenario: 'Imagine moving into a new apartment. A "let" variable is an open cardboard box labeled "books"—you can take books out and put new ones in anytime. A "const" variable is a locked titanium safe: once installed, you can never swap the safe itself! And if you reach for a box before bringing it into the room (accessing during the Temporal Dead Zone), a security laser zaps your hand with a ReferenceError. Contrast this with messy old var that leaked out into the hallway and arrived empty (undefined)!',
    theProblemWithoutIt: {
      codeSnippet: `// ❌ THE CHAOTIC var HOISTING SILENT BUG:
console.log(userRole); // undefined (No error! App silently proceeds with bugs)

if (isAdmin) {
  var userRole = 'SUPERADMIN';
}

console.log(userRole); // Polluted outside the block!`,
      description: 'Legacy var leaked out of if-statements and loops into the enclosing function, and silently initialized to undefined, masking dangerous typos and timing bugs.'
    },
    theSolution: {
      codeSnippet: `// ✅ MODERN BLOCK-SCOPED const & let:
function grantAccess(isAdmin) {
  // TDZ for 'userRole' starts here at the top of the block!
  // console.log(userRole); // 💥 ReferenceError: Cannot access before initialization

  const userRole = isAdmin ? 'SUPERADMIN' : 'GUEST'; // <-- TDZ ends here!
  return userRole;
}`,
      description: 'let and const enforce block scope and the Temporal Dead Zone, catching accidental early variable access at development time.'
    },
    visualSteps: [
      { label: '1. Scope Entered', sublabel: 'Identifiers registered in memory', accent: 'amber' },
      { label: '2. Temporal Dead Zone', sublabel: 'Read/write attempts strictly forbidden', accent: 'rose' },
      { label: '3. Declaration Line', sublabel: 'Variable initialized with value', accent: 'yellow' },
      { label: '4. Safe Execution', sublabel: 'Identifier unlocked for read/write', accent: 'gold' }
    ],
    realLifeExamples: [
      { icon: '📦', title: 'Cardboard Box (let)', desc: 'Reassigning inventory counts during a shopping session.' },
      { icon: '🔐', title: 'Titanium Safe (const)', desc: 'Guarding immutable configuration settings and API URLs.' },
      { icon: '⚡', title: 'Laser Security (TDZ)', desc: 'Forbidding read access before initialization completes.' },
      { icon: '🚫', title: 'No Hallway Leaks', desc: 'Variables stay securely locked inside their curly braces {}.' }
    ],
    teachingTakeaway: 'Default to const for 90% of variables; use let only when reassigning state; completely abandon legacy var.'
  },

  'quirky-coercion-types': {
    title: 'The Strict Airport Security (===) vs The Corrupt Bouncer (==) 🛂',
    emoji: '🛂',
    tagline: 'Why triple-equals guards your sanity while double-equals lets wild coercions slip past.',
    storyScenario: 'At the international airport, the Strict Security Officer (===) checks both your ticket and your passport photo (type AND value). If you are a string and they want a number, you are turned away immediately. The Corrupt Bouncer (==) lets anyone in: "A string with zero inside? Looks like boolean false to me! Come right in!" Master the 8 falsy values and never trust loose equality.',
    theProblemWithoutIt: {
      codeSnippet: `// ❌ THE DANGEROUS COERCION FUNHOUSE:
if (0 == '') {
  // This executes! Zero equals empty string in loose equality!
  grantFreeAccess();
}

if ([] == false) {
  // This executes too! An empty array coerces to 0, then to false!
}`,
      description: 'Loose equality (==) performs hidden, labyrinthine type coercions that introduce critical business logic vulnerabilities.'
    },
    theSolution: {
      codeSnippet: `// ✅ STRICT EQUALITY & TRUTHY CHECKING:
if (count === 0) {
  // Checks type (number) AND value (0) strictly!
}

// Check only for null or undefined:
if (userInput !== null && userInput !== undefined) {
  processInput(userInput);
}`,
      description: 'Strict equality (===) performs no type conversion, ensuring mathematical precision and predictable execution.'
    },
    visualSteps: [
      { label: '1. Compare Types', sublabel: 'Are both operands the exact same type?', accent: 'amber' },
      { label: '2. Check Values', sublabel: 'Compare values strictly without conversion', accent: 'yellow' },
      { label: '3. Inspect Falsy', sublabel: 'Only 8 values evaluate to false', accent: 'rose' },
      { label: '4. Safe Execution', sublabel: 'Zero hidden coercion surprises', accent: 'gold' }
    ],
    realLifeExamples: [
      { icon: '🛂', title: 'Passport Verification', desc: 'Verifying identity with biometric accuracy (===).' },
      { icon: '💳', title: 'Payment Validation', desc: 'Distinguishing 0 dollars from a missing account balance.' },
      { icon: '🔒', title: 'Authentication Tokens', desc: 'Strict comparison prevents timing and type-confusion attacks.' },
      { icon: '📊', title: 'Data Pipeline Cleansing', desc: 'Differentiating empty strings from null database fields.' }
    ],
    teachingTakeaway: 'Always use === and !==. Know the 8 falsy values by heart, and never let loose equality into your codebase.'
  },

  'loops-control-flow': {
    title: 'The Factory Conveyor Belt & The Railway Switch 🚂',
    emoji: '🚂',
    tagline: 'Mastering for...of for values, for...in for keys, and switch for multi-track railway routing.',
    storyScenario: 'Imagine standing in an automated package distribution center. A for...of loop picks up every real physical parcel on the conveyor belt (array elements) so you can scan its contents. A for...in loop reads the serial number barcodes stuck to the shelves. If a package is defective, "continue" skips it to the next package; if an emergency occurs, "break" halts the whole conveyor immediately!',
    theProblemWithoutIt: {
      codeSnippet: `// ❌ THE FOR...IN ARRAY TRAP:
const prices = [10, 20, 30];
// Using for...in on an array loops over STRING KEYS ('0', '1', '2'):
for (const i in prices) {
  console.log(i + 1); // "01", "11", "21" (String concatenation bug!)
}`,
      description: 'Using for...in on arrays iterates over string index keys and prototype properties, creating catastrophic math bugs.'
    },
    theSolution: {
      codeSnippet: `// ✅ FOR...OF DIRECT VALUE ITERATION:
const prices = [10, 20, 30];
for (const price of prices) {
  console.log(price + 1); // 11, 21, 31 (Direct numerical values!)
}

// ✅ CLEAN SWITCH CONTROL:
switch (status) {
  case 'PENDING': showSpinner(); break;
  case 'SUCCESS': showSuccess(); break;
  default: showError();
}`,
      description: 'for...of iterates values cleanly across arrays, strings, Sets, and Maps, while switch provides multi-track branching.'
    },
    visualSteps: [
      { label: '1. Select Loop', sublabel: 'for...of for values vs for...in for keys', accent: 'amber' },
      { label: '2. Evaluate Condition', sublabel: 'Check truthy/falsy guard clauses', accent: 'yellow' },
      { label: '3. Flow Control', sublabel: 'Use break and continue purposefully', accent: 'gold' },
      { label: '4. Pipeline Finished', sublabel: 'Clean termination without infinite loops', accent: 'amber' }
    ],
    realLifeExamples: [
      { icon: '🛒', title: 'E-Commerce Cart', desc: 'Looping through items with for...of to calculate cart total.' },
      { icon: '🚦', title: 'Traffic Signals', desc: 'Switching states based on red, yellow, and green lights.' },
      { icon: '📦', title: 'Warehouse Scanning', desc: 'Iterating parcel items and skipping damaged packages.' },
      { icon: '🎮', title: 'Game Loop', desc: 'Updating physics on every active game entity.' }
    ],
    teachingTakeaway: 'Use for...of for iterable values (arrays, strings, sets); use for...in only for object keys; guard loops with break and continue.'
  },

  'functions-scope-objects': {
    title: 'The Swiss Army Knife & Unpacking Delivery Parcels 🎁',
    emoji: '🎁',
    tagline: 'Arrow functions, lexical scope, destructuring, and crash-proof data access with ?. and ??.',
    storyScenario: 'Writing software without destructuring is like opening a box of 100 tools and manually carrying them one by one. Destructuring lets you unpack what you need in one clean breath. And before optional chaining, user.profile.avatar.url would crash with "Cannot read properties of undefined". With ?., the lookup safely pauses, and ?? gives you an intelligent fallback.',
    theProblemWithoutIt: {
      codeSnippet: `// ❌ THE CRASH-PRONE DEEP ACCESS:
function getAvatar(apiResponse) {
  // If user or profile is missing, this crashes production!
  return apiResponse.user.profile.avatar.url;
  // 💥 TypeError: Cannot read properties of undefined!
}`,
      description: 'Unchecked deep object property navigation causes the #1 most common runtime crash in frontend web applications.'
    },
    theSolution: {
      codeSnippet: `// ✅ MODERN SAFE DESTRUCTURING & ?.:
const userAvatar = apiResponse?.user?.profile?.avatar?.url ?? '/default.png';

// Clean Destructuring with Defaults:
const { name, role = 'Guest' } = apiResponse?.user ?? {};`,
      description: 'Optional chaining (?.) short-circuits safely, and nullish coalescing (??) provides guaranteed defaults without falsy 0 bugs.'
    },
    visualSteps: [
      { label: '1. Lexical Scope', sublabel: 'Arrow function binds outer this context', accent: 'amber' },
      { label: '2. Destructure', sublabel: 'Unpack keys and array slots cleanly', accent: 'yellow' },
      { label: '3. Optional Chain', sublabel: 'Safely traverse nested objects (?.)', accent: 'gold' },
      { label: '4. Nullish Fallback', sublabel: 'Preserve 0 and false with (??)', accent: 'amber' }
    ],
    realLifeExamples: [
      { icon: '🎁', title: 'API Payload Unpacking', desc: 'Extracting user credentials from nested JSON responses.' },
      { icon: '🛡️', title: 'Crash Prevention', desc: 'Handling optional user address and avatar fields safely.' },
      { icon: '🎛️', title: 'Audio Volume Presets', desc: 'Allowing volume: 0 without defaulting to 50% via ??.' },
      { icon: '⚡', title: 'Callback Handlers', desc: 'Passing arrow functions that retain parent state context.' }
    ],
    teachingTakeaway: 'Write crash-proof code with ?. and ??, unpack state with destructuring, and keep callbacks lean with arrow functions.'
  },

  'js-engine-v8-execution-pipeline': {
    title: 'The Formula 1 Pit Crew & Turbocharger Engine 🏎️',
    emoji: '🏎️',
    tagline: 'How V8 puts your code on the racetrack instantly with Ignition, then bolts on a TurboFan rocket at 300mph.',
    storyScenario: 'JavaScript doesn\'t sit in the garage for 5 minutes compiling like C++. Ignition (the interpreter) starts the engine in 0.1 seconds using bytecode. While you race around the track, TurboFan (the JIT compiler) analyzes your driving. If you pass integers through a function 10,000 times, TurboFan replaces that bytecode with raw machine-code assembly. But pass a string once, and it screeches to an emergency halt with a deoptimization bailout!',
    theProblemWithoutIt: {
      codeSnippet: `// ❌ THE POLYMORPHIC SHAPE-SHIFTING TRAP:
function getPrice(item) {
  return item.price * 1.18;
}

// Chaotic shapes destroy V8's inline cache:
getPrice({ price: 100 });              // Hidden class C0
getPrice({ cost: 100, price: 100 });   // Hidden class C1
getPrice({ price: "100" });            // Type mismatch!
// 💥 TurboFan screams in terror and throws away JIT optimizations!`,
      description: 'Constantly changing object shapes and types forces the V8 engine into polymorphic dictionary mode, causing sudden 10x-50x runtime slowdowns and garbage collection thrashing.'
    },
    theSolution: {
      codeSnippet: `// ✅ MONOMORPHIC HIGH-SPEED V8 CODE:
class Product {
  constructor(price, taxRate = 0.18) {
    this.price = price;
    this.taxRate = taxRate; // Consistent property order & types!
  }
}

function calculateTotal(product) {
  return product.price * (1 + product.taxRate);
}

// All instances share the EXACT same hidden class in V8 memory:
const items = [new Product(50), new Product(120), new Product(900)];
// TurboFan compiles this into lightning-fast native machine code!`,
      description: 'Monomorphic functions receive objects with consistent property order and types, allowing V8 to optimize property lookups to simple memory offset reads.'
    },
    visualSteps: [
      { label: '1. Text to AST', sublabel: 'Parser tokenizes JS into syntax tree', accent: 'amber' },
      { label: '2. Ignition Bytecode', sublabel: 'Runs immediately with 0 compile lag', accent: 'yellow' },
      { label: '3. Type Feedback', sublabel: 'Profiler monitors hot function calls', accent: 'amber' },
      { label: '4. TurboFan Machine Code', sublabel: 'Near-C++ native assembly execution', accent: 'gold' }
    ],
    realLifeExamples: [
      { icon: '🏎️', title: 'Formula 1 Dynamic Tuning', desc: 'Mechanics tuning the car mid-race based on live tire telemetry.' },
      { icon: '🌐', title: 'High-Throughput Node Servers', desc: 'Serving 50,000 requests/sec with JIT-compiled route handlers.' },
      { icon: '🎮', title: 'Browser Canvas Games', desc: 'Rendering 60 frames per second without GC stutter.' },
      { icon: '📱', title: 'Mobile Battery Life', desc: 'Optimized bytecode reduces CPU thermal throttling on smartphones.' }
    ],
    teachingTakeaway: 'Feed V8 predictable, monomorphic data shapes. Consistency is the secret to unlocking near-native JavaScript speed.'
  },

  'closures-variable-backpack': {
    title: 'The Astronaut Backpack & The Space Station 🎒',
    emoji: '🎒',
    tagline: 'How inner functions pack outer variables into an invisible backpack that outlives the Call Stack.',
    storyScenario: 'When a function finishes running, its Call Stack frame is destroyed and popped off into space. But if an inner function still needs an outer variable, JavaScript creates an invisible astronaut backpack attached to the inner function. Wherever that function travels in your application, its backpack of variables goes with it!',
    theProblemWithoutIt: {
      codeSnippet: `// ❌ GLOBAL VARIABLE POLLUTION & ACCIDENTAL OVERWRITES:
let count = 0; // Anyone can tamper with this from any script!

function increment() {
  return ++count;
}`,
      description: 'Relying on global variables leads to namespace collisions, accidental overwrites, and state corruption across components.'
    },
    theSolution: {
      codeSnippet: `// ✅ TRUE ENCAPSULATION VIA CLOSURES:
function createCounter() {
  let privateCount = 0; // Trapped safely inside the closure backpack!
  return () => ++privateCount;
}

const counter1 = createCounter();
console.log(counter1()); // 1
console.log(counter1()); // 2`,
      description: 'Closures provide true private state, protecting variables from external manipulation without complex classes.'
    },
    visualSteps: [
      { label: '1. Outer Runs', sublabel: 'Declares local variables', accent: 'amber' },
      { label: '2. Inner Created', sublabel: 'Packs variables into [[Scopes]] backpack', accent: 'yellow' },
      { label: '3. Outer Exits', sublabel: 'Call stack frame deleted; backpack survives in heap', accent: 'rose' },
      { label: '4. Inner Invoked', sublabel: 'Reads live variables from backpack anywhere', accent: 'gold' }
    ],
    realLifeExamples: [
      { icon: '🎒', title: 'Astronaut Life Support', desc: 'Carrying oxygen tank into deep space away from the station.' },
      { icon: '🔒', title: 'Private Bank Vault', desc: 'Guarding account balance from direct external mutation.' },
      { icon: '⚡', title: 'Event Handlers', desc: 'Remembering component ID when user clicks a button minutes later.' },
      { icon: '🎛️', title: 'Curried Configuration', desc: 'Locking in API endpoints before passing helpers to child modules.' }
    ],
    teachingTakeaway: 'Closures capture live references to variables in memory, giving you private encapsulation and functional elegance.'
  },

  'fetch-streams-abort-controller': {
    title: 'The AI Token Pipeline & The Emergency Cancellation Remote 📡',
    emoji: '📡',
    tagline: 'Drinking streaming data chunk-by-chunk with ReadableStream and pulling the emergency brake with AbortController.',
    storyScenario: 'When an AI model generates a 500-word response, waiting for the entire text takes 10 seconds of awkward blank screen. With ReadableStream, you drink from the firehose token by token as words flow in. And if the user clicks "Cancel" or closes the tab, AbortController acts like an emergency kill switch, instantly releasing sockets and RAM!',
    theProblemWithoutIt: {
      codeSnippet: `// ❌ THE SILENT 404 TRAP & HANGING REQUEST:
const res = await fetch('/missing-api');
// fetch DOES NOT reject on 404 or 500!
const data = await res.json(); // 💥 SyntaxError: Unexpected token '<'!`,
      description: 'fetch() does not reject on HTTP 404 or 500 errors, and without AbortSignal, network requests hang indefinitely on mobile connections.'
    },
    theSolution: {
      codeSnippet: `// ✅ STREAMING + CHECKING RES.OK + AUTO-TIMEOUT:
const res = await fetch('/api/stream', {
  signal: AbortSignal.timeout(5000) // 5s timeout!
});

if (!res.ok) throw new Error(\`HTTP \${res.status}\`);

const reader = res.body.getReader();
const decoder = new TextDecoder();
while (true) {
  const { done, value } = await reader.read();
  if (done) break;
  console.log('Streamed token:', decoder.decode(value));
}`,
      description: 'Always check if (!res.ok), stream chunks with ReadableStream for 0ms visual latency, and cancel with AbortSignal.'
    },
    visualSteps: [
      { label: '1. Initiate fetch', sublabel: 'Pass AbortSignal.timeout()', accent: 'amber' },
      { label: '2. Check res.ok', sublabel: 'Catch HTTP 404 and 500 immediately', accent: 'rose' },
      { label: '3. Read Stream', sublabel: 'Consume chunks progressively via ReadableStream', accent: 'yellow' },
      { label: '4. Safe Termination', sublabel: 'Auto-abort on timeout or user dismiss', accent: 'gold' }
    ],
    realLifeExamples: [
      { icon: '🤖', title: 'AI Chat Interfaces', desc: 'Streaming ChatGPT and Gemini tokens chunk-by-chunk.' },
      { icon: '🛑', title: 'Autocomplete Search', desc: 'Aborting stale search queries when the user types a new key.' },
      { icon: '📱', title: 'Mobile Connectivity', desc: 'Timing out hanging requests after 5 seconds of poor signal.' },
      { icon: '📥', title: 'Large File Downloads', desc: 'Reporting real-time progress percentages using stream chunks.' }
    ],
    teachingTakeaway: 'Never assume fetch() rejects on errors; always check res.ok, stream when possible, and guard with AbortSignal.'
  }
};

export function getStoryForTopic(topicId: string, topicTitle: string, analogy: string): VisualStory {
  if (visualStories[topicId]) {
    return visualStories[topicId];
  }

  return {
    title: `${topicTitle} In Plain English 💡`,
    emoji: '⚡',
    tagline: `Mastering ${topicTitle} with visual intuition and real-world clarity.`,
    storyScenario: analogy || `Imagine building an enterprise JavaScript application where ${topicTitle} guarantees clean architecture and peak runtime performance.`,
    theProblemWithoutIt: {
      codeSnippet: `// ❌ THE FRAGILE APPROACH WITHOUT IT:
// Writing manual, error-prone boilerplate that causes
// memory leaks, race conditions, and difficult-to-debug code.`,
      description: 'Without this architectural pattern, your application suffers from tight coupling, unexpected side-effects, and difficult-to-maintain code.'
    },
    theSolution: {
      codeSnippet: `// ✅ THE MODERN ECMASCRIPT SOLUTION:
// Clean, declarative, type-safe implementation
// following modern JavaScript best practices.`,
      description: 'Modern JavaScript provides dedicated language primitives that handle synchronization, cleanup, and performance optimizations under the hood.'
    },
    visualSteps: [
      { label: '1. Declare Intent', sublabel: 'Explicit contracts & types', accent: 'amber' },
      { label: '2. V8 Bytecode', sublabel: 'Optimized by Ignition & TurboFan', accent: 'yellow' },
      { label: '3. Event Loop', sublabel: 'Non-blocking asynchronous scheduling', accent: 'gold' },
      { label: '4. Production Ready', sublabel: 'Peak performance & zero memory leaks', accent: 'amber' }
    ],
    realLifeExamples: [
      { icon: '🛡️', title: 'Enterprise Banking', desc: 'Ensures data integrity during high-volume financial transactions.' },
      { icon: '⚡', title: 'Real-Time Dashboards', desc: 'Updates telemetry at 60 frames per second without UI stutter.' },
      { icon: '📱', title: 'Mobile Responsiveness', desc: 'Optimizes CPU and battery usage on mobile devices.' },
      { icon: '🧪', title: 'Automated Testing', desc: 'Isolated architecture makes unit and integration tests effortless.' }
    ],
    teachingTakeaway: `Master the mental model of ${topicTitle} first. Syntax is easy to look up; architectural intuition is what makes an exceptional senior engineer.`
  };
}
