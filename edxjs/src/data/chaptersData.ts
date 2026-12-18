import { Chapter } from '../types';

export const chapters: Chapter[] = [
  {
    id: 'ch-foundations',
    number: 1,
    title: 'The JavaScript Spark & Core Foundations',
    subtitle: 'From Storage Boxes & Data Types to Loops, Scope & The V8 JIT Engine',
    description: 'A gentle, fun, and rock-solid start to modern JavaScript. Meet Javy the JS Wizard, master variables as labeled storage boxes vs locked safes, navigate quirky type coercion with strict bouncers, conquer loops, and discover how the V8 engine JIT-compiles your code.',
    level: 'Beginner',
    iconName: 'Zap',
    color: '#F7DF1E',
    gradient: 'from-amber-500/20 via-yellow-500/10 to-transparent',
    topics: [
      {
        id: 'variables-memory-tdz',
        title: 'Variables & Memory: let, const & The Labeled Storage Boxes',
        subtitle: 'Hoisting Secrets, Block Scoping & The Temporal Dead Zone (TDZ)',
        chapterId: 'ch-foundations',
        level: 'Beginner',
        estimatedMinutes: 7,
        summary: 'Start here! Master variables using the visual analogy of open moving boxes (let) vs locked titanium safes (const). Discover why accessing a variable in the Temporal Dead Zone (TDZ) triggers a ReferenceError, and why legacy var is completely retired in modern software.',
        realWorldScenarioTitle: 'The Labeled Moving Box (let) vs The Titanium Safe (const)',
        realWorldScenarioDescription: 'Imagine moving into a new apartment. A "let" variable is an open cardboard box labeled "books"—you can swap out books anytime. A "const" variable is a locked titanium safe: once placed, you can never swap out the safe identifier! If you reach for a box before bringing it into the room (the TDZ), the security alarm triggers a ReferenceError. Contrast this with messy old var that leaked out into the hallway and arrived empty (undefined).',
        mentalModelAnalogy: 'let is for values you plan to reassign; const is for stable contracts. The TDZ is the period of time between entering a scope and the line where a variable is declared.',
        underTheHoodNotes: [
          'let and const ARE hoisted! The engine reserves their identifier in the Lexical Environment during compilation, but marks them as uninitialized until execution reaches the declaration line.',
          'var is function-scoped and initializes to undefined upon hoisting, creating silent bugs and polluting the global window object.',
          'const guarantees identifier immutability (you cannot reassign the variable), but objects and arrays assigned to const can still have their internal properties mutated.'
        ],
        keyTakeaways: [
          'Default to const for 90% of your code; use let only when you explicitly need to reassign a counter or state.',
          'Never use legacy var in modern JavaScript—it ignores block scopes like if-statements and loops.',
          'Use Object.freeze(obj) if you require deep property immutability alongside const.'
        ],
        codeSample: {
          title: 'Modern Variables & The Temporal Dead Zone',
          description: 'Demonstrating let, const, and the TDZ boundary.',
          language: 'javascript',
          code: `// ✅ 1. CONST (Locked Safe - Default Choice):
const maxUsers = 1000;
// maxUsers = 2000; // 💥 TypeError: Assignment to constant variable!

// const with objects allows internal mutations, but NOT reassignment:
const userProfile = { name: 'Javy', level: 1 };
userProfile.level = 2; // ✅ Allowed! Mutates heap property
// userProfile = {}; // 💥 TypeError: Cannot reassign identifier

// ✅ 2. LET (Open Moving Box - For Reassignments):
let activeCount = 0;
activeCount += 1; // ✅ Reassignment allowed!

// ⚠️ 3. THE TEMPORAL DEAD ZONE (TDZ):
function loadGame() {
  // TDZ for 'gameTitle' starts at top of block!
  // console.log(gameTitle); // 💥 ReferenceError: Cannot access 'gameTitle' before initialization!

  const gameTitle = 'JSverse Odyssey ⚡'; // <-- TDZ ends here!
  console.log('Loaded:', gameTitle);
}`
        },
        quiz: [
          {
            id: 'tdz-q1',
            question: 'Why does accessing a `let` or `const` variable before its declaration line throw a ReferenceError?',
            options: [
              'Because let and const are completely ignored during compilation',
              'Because they are hoisted into memory but remain uninitialized in the Temporal Dead Zone (TDZ)',
              'Because JavaScript only supports global variables',
              'Because let variables are automatically converted to private symbols'
            ],
            correctIndex: 1,
            explanation: 'JavaScript engines hoist let and const bindings during the Lexical Environment creation phase, but deliberately keep them uninitialized in the TDZ until execution evaluates the declaration line.'
          }
        ],
        badgeReward: 'TDZ Survivor'
      },
      {
        id: 'quirky-coercion-types',
        title: 'Data Types, Coercion & Truthiness: Primitives vs Objects',
        subtitle: 'Strict Equality (===), Type Coercion Traps & Truthy/Falsy Rules',
        chapterId: 'ch-foundations',
        level: 'Beginner',
        estimatedMinutes: 8,
        summary: 'Navigate the 7 primitive types (string, number, bigint, boolean, symbol, undefined, null) and Object. Master the exact rules of implicit coercion, learn the 8 falsy values, and see why the strict bouncer (===) protects your apps from insane coercion traps.',
        realWorldScenarioTitle: 'The Strict Club Bouncer (===) vs The Sloppy Crasher (==)',
        realWorldScenarioDescription: 'Strict equality (===) checks both value and type. If you are a string and they want a number, entrance is instantly denied. Loose equality (==) is like a sloppy party crasher who converts types on the fly: "0" == false is true, null == undefined is true, and "" == 0 is true! Avoid loose equality to prevent catastrophic financial or authentication bugs.',
        mentalModelAnalogy: 'Type coercion is JavaScript trying to be polite when operations make no mathematical sense. Instead of crashing, it forces types to bend.',
        underTheHoodNotes: [
          'The 7 Primitives are immutable and stored by value; Objects are mutable and stored in the heap by reference.',
          'typeof null returning "object" is an infamous 1995 JavaScript bug preserved forever for backwards web compatibility.',
          'NaN is the only value in JavaScript that is NOT equal to itself: NaN === NaN evaluates to false! Always use Number.isNaN().'
        ],
        keyTakeaways: [
          'Always use triple equals (===) and !== to prevent accidental implicit type conversion.',
          'The ONLY 8 falsy values: false, 0, -0, 0n, "", null, undefined, and NaN. Everything else (including [] and {}) is TRUTHY!',
          'Use Number.isNaN(val) rather than the global isNaN(val) because global isNaN coerces strings.'
        ],
        codeSample: {
          title: 'Strict Equality & Coercion Rules',
          description: 'Understanding truthiness and defensive type checks.',
          language: 'javascript',
          code: `// 🎭 JAVASCRIPT'S WEIRD COERCION FUNHOUSE:
console.log([] + []);          // "" (Both arrays convert to empty strings)
console.log([] + {});          // "[object Object]"
console.log('5' - 3);          // 2 (Minus forces numeric conversion!)
console.log('5' + 3);          // "53" (Plus with string concatenates!)

// ❌ The dangerous loose equality (==) trap:
console.log(0 == '');          // true 😱
console.log(0 == false);       // true 😱
console.log(null == undefined);// true 😱

// ✅ THE PROFESSIONAL DEFENSIVE WAY (Always ===):
console.log(0 === '');         // false (Different types: number vs string)
console.log(Number.isNaN(NaN));// true
console.log(Boolean([]));      // true (Empty arrays are TRUTHY objects!)
console.log(Boolean(''));      // false (Empty string is FALSY)`
        },
        quiz: [
          {
            id: 'coercion-q1',
            question: 'Which of the following values evaluates to `false` when checked inside an `if` condition?',
            options: [
              '`[]` (empty array)',
              '`{}` (empty object)',
              '`""` (empty string)',
              '`"false"` (string containing "false")'
            ],
            correctIndex: 2,
            explanation: 'An empty string "" is one of the 8 falsy values in JavaScript. Arrays and objects (even empty ones) are truthy heap references.'
          }
        ],
        badgeReward: 'Coercion Tamer'
      },
      {
        id: 'loops-control-flow',
        title: 'Loops & Control Flow: for...of vs for...in, switch & Decision Engines',
        subtitle: 'Iterating Values vs Keys, Branching Logic & Loop Guards',
        chapterId: 'ch-foundations',
        level: 'Beginner',
        estimatedMinutes: 8,
        summary: 'Learn how to control code execution. Master for...of (looping through values of arrays, strings, sets) vs for...in (looping through object keys). Master switch statements, if/else decision trees, and loop control guards with break and continue.',
        realWorldScenarioTitle: 'The Factory Conveyor Belt & The Multi-Track Railway Switch',
        realWorldScenarioDescription: 'Imagine a factory conveyor belt of packages. A for...of loop picks up each physical package one by one so you can inspect its contents. A for...in loop reads the serial number labels stuck to the bins. If a package is defective, "continue" skips it to the next package; if an alarm sounds, "break" shuts down the conveyor immediately!',
        mentalModelAnalogy: 'for...of is for iterating VALUES of iterable collections; for...in is for iterating KEYS of objects.',
        underTheHoodNotes: [
          'for...of invokes the collection`s [Symbol.iterator]() method under the hood.',
          'for...in iterates over all enumerable properties, including inherited prototype properties! Never use for...in on arrays.',
          'switch statements use strict equality (===) comparison for matching case expressions.'
        ],
        keyTakeaways: [
          'Use for...of for arrays, strings, Sets, and Maps when you need the actual elements.',
          'Use for...in only when iterating through keys of a plain object (or prefer Object.keys() / Object.entries()).',
          'Always include break inside switch cases to prevent accidental fall-through bugs.'
        ],
        codeSample: {
          title: 'for...of vs for...in and Loop Control',
          description: 'Iterating values vs keys cleanly and safely.',
          language: 'javascript',
          code: `const cart = [
  { item: 'Spellbook', price: 50, inStock: true },
  { item: 'Magic Wand', price: 120, inStock: false },
  { item: 'Health Potion', price: 15, inStock: true }
];

// ✅ 1. for...of: Loops directly over VALUES of an array/iterable:
for (const product of cart) {
  if (!product.inStock) {
    console.log(\`Skipping \${product.item}: Out of stock\`);
    continue; // Skips to next iteration
  }
  console.log(\`Processing: \${product.item} ($ \${product.price})\`);
}

// ✅ 2. for...in: Loops over KEYS / property names of an object:
const wizardConfig = { name: 'Javy', mana: 100, element: 'Lightning' };
for (const key in wizardConfig) {
  console.log(\`\${key}: \${wizardConfig[key]}\`);
}

// ✅ 3. switch with strict equality:
const playerClass = 'Mage';
switch (playerClass) {
  case 'Mage':
    console.log('Primary weapon: Staff 🪄');
    break; // Prevents fall-through!
  case 'Warrior':
    console.log('Primary weapon: Greatsword ⚔️');
    break;
  default:
    console.log('Primary weapon: Dagger 🗡️');
}`
        },
        quiz: [
          {
            id: 'loop-q1',
            question: 'What is the key difference between `for...of` and `for...in` in modern JavaScript?',
            options: [
              'for...of loops over iterable values; for...in loops over object keys/property names',
              'for...of is asynchronous; for...in is synchronous',
              'for...in works only on arrays; for...of works only on numbers',
              'for...of was deprecated in ES2020'
            ],
            correctIndex: 0,
            explanation: 'for...of iterates over the values produced by an iterable (arrays, strings, maps, sets), while for...in iterates over enumerable property keys of an object.'
          }
        ],
        badgeReward: 'Loop Commander'
      },
      {
        id: 'functions-scope-objects',
        title: 'Functions, Scope Chains & Modern Objects/Arrays',
        subtitle: 'Arrow Functions, Lexical Scope, Destructuring & Optional Chaining (?.)',
        chapterId: 'ch-foundations',
        level: 'Beginner',
        estimatedMinutes: 9,
        summary: 'Master how functions work: declarations vs expressions vs arrow functions. Learn how the Scope Chain searches outward floor-by-floor. Unlock crash-proof data access with Object/Array destructuring, Optional Chaining (?.), and Nullish Coalescing (??).',
        realWorldScenarioTitle: 'The Swiss Army Knife & Unpacking Delivery Parcels',
        realWorldScenarioDescription: 'Writing software without destructuring is like opening a box and manually digging for every screw. Destructuring lets you unpack exactly what you need in one clean line. And before optional chaining, user.profile.address.zipCode would crash with "Cannot read properties of undefined". With ?., the lookup safely bails out with undefined, and ?? provides an intelligent fallback.',
        mentalModelAnalogy: 'Inner scopes can see outer variables, but outer scopes cannot see inside inner rooms. Optional chaining checks if the door is unlocked before turning the handle.',
        underTheHoodNotes: [
          'Arrow functions do not bind their own this or arguments; they inherit them lexically from the enclosing scope.',
          'Nullish Coalescing (??) checks only for null or undefined; logical OR (||) treats 0, false, and "" as triggers.',
          'Spread syntax (...obj) performs a shallow copy in heap memory: nested objects still share memory references.'
        ],
        keyTakeaways: [
          'Use arrow functions for callbacks to keep this bound lexically to the parent.',
          'Use Optional Chaining (?.) whenever accessing nested properties from external APIs.',
          'Use ?? instead of || when default numeric or boolean values (like 0 or false) are valid.'
        ],
        codeSample: {
          title: 'Functions, Destructuring & Safe Access',
          description: 'Modern ES syntax patterns for resilient everyday code.',
          language: 'javascript',
          code: `// ✅ 1. Arrow Functions with implicit return:
const calculateTax = (subtotal, rate = 0.08) => subtotal * (1 + rate);

// ✅ 2. Object & Array Destructuring with default fallbacks:
const order = {
  id: 'ORD_9901',
  customer: { name: 'Susmitha', tier: 'VIP' },
  items: ['Laptop', 'Mousepad']
};

const { customer: { name, tier = 'Standard' }, items: [primaryItem] } = order;
console.log(\`\${name} (\${tier}) ordered: \${primaryItem}\`);

// ✅ 3. Optional Chaining (?.) & Nullish Coalescing (??):
const apiData = {
  settings: {
    volume: 0, // Valid 0 value!
    theme: null
  }
};

// || would incorrectly replace 0 with 50 because 0 is falsy!
// ?? correctly keeps 0 because 0 is NOT null or undefined:
const userVolume = apiData.settings?.volume ?? 50;
console.log('Accurate Volume:', userVolume); // 0 (Preserved!)`
        },
        quiz: [
          {
            id: 'fn-q1',
            question: 'What does `apiData?.user?.profile?.avatar ?? "default.png"` evaluate to if `apiData.user` is `null`?',
            options: [
              'It throws a TypeError: Cannot read property of null',
              'It evaluates to "default.png"',
              'It evaluates to null',
              'It evaluates to undefined'
            ],
            correctIndex: 1,
            explanation: 'The optional chaining operator (?.) short-circuits at apiData.user, returning undefined. The nullish coalescing operator (??) catches the undefined and falls back to "default.png".'
          }
        ],
        badgeReward: 'Syntax Wizard'
      },
      {
        id: 'js-engine-v8-execution-pipeline',
        title: 'How V8 & Browsers Run Code: Call Stack, Memory Heap & JIT Compiler',
        subtitle: 'Ignition Bytecode Interpreter vs TurboFan Optimizing JIT',
        chapterId: 'ch-foundations',
        level: 'Beginner',
        estimatedMinutes: 9,
        summary: 'Now that you know variables, functions, and objects, see how the browser actually runs them! Trace code from text parsing into an Abstract Syntax Tree (AST), the Ignition interpreter generating bytecode, the single Call Stack executing frames, and TurboFan promoting hot loops into blazing machine code.',
        realWorldScenarioTitle: 'The Formula 1 Pit Crew & Turbocharger Engine',
        realWorldScenarioDescription: 'JavaScript does not wait minutes to compile like C++. Instead, Ignition puts the race car immediately on track with bytecode. While you drive, TurboFan observes hot loops. If a function is called 10,000 times with integers, TurboFan swaps the engine for a rocket turbo. But pass a string once, and it deoptimizes with an emergency brake! This bridges directly into Chapter 02`s Execution Contexts.',
        mentalModelAnalogy: 'Ignition is a swift simultaneous translator; TurboFan is an audio recorder that memorizes the pattern and replaces the translator with direct thoughts.',
        underTheHoodNotes: [
          'V8 allocates memory in two primary zones: the Call Stack (primitives & execution contexts) and the Memory Heap (unstructured objects & arrays).',
          'JavaScript is single-threaded: only ONE Call Stack exists per browser tab or Node process.',
          'Deoptimization (bailout) happens when type feedback is violated, forcing V8 back to interpreted bytecode.',
          'Monomorphic functions receive objects with consistent property order (hidden classes / shapes), keeping TurboFan optimized.'
        ],
        keyTakeaways: [
          'Write monomorphic code: pass objects with consistent shapes and types to keep TurboFan optimizations active.',
          'Never block the Call Stack with synchronous CPU-heavy loops.',
          'Understanding the Call Stack prepares you for Execution Contexts and Closures in Chapter 02.'
        ],
        codeSample: {
          title: 'Observing Monomorphic vs Polymorphic V8 Execution',
          description: 'How consistent object shapes keep V8 running in high-gear JIT.',
          language: 'javascript',
          code: `// ✅ MONOMORPHIC: Consistent hidden class (Shape) keeps TurboFan optimized!
function calculateTax(user) {
  return user.income * 0.2;
}

// Same property order -> identical Hidden Class (Map) in V8 memory:
const userA = { income: 100000, name: 'Alice' };
const userB = { income: 85000, name: 'Bob' };

for (let i = 0; i < 10000; i++) {
  calculateTax(userA); // V8 compiles to pure assembly instructions!
}

// ❌ ANTI-PATTERN: Dynamically deleting properties breaks hidden classes:
delete userA.name; // Deoptimizes back to dictionary mode!`
        },
        quiz: [
          {
            id: 'v8-q1',
            question: 'What happens in V8 when a hot JIT-optimized function receives a different argument type than expected?',
            options: [
              'V8 throws a fatal compile error',
              'V8 bails out (deoptimizes) and reverts execution to the Ignition bytecode interpreter',
              'V8 pauses the entire browser thread for 5 seconds',
              'V8 silently coerces all future arguments to null'
            ],
            correctIndex: 1,
            explanation: 'When TurboFan makes assumptions based on type feedback and that assumption fails, it performs a deoptimization bailout back to interpreted bytecode.'
          }
        ],
        badgeReward: 'V8 Turbo Engineer'
      }
    ]
  },
  {
    id: 'ch-closures-prototypes',
    number: 2,
    title: 'Deep Under the Hood: Closures, `this` & Prototypes',
    subtitle: 'Lexical Environments, Prototype Chains, ES Classes & Modern Collections (WeakMap)',
    description: 'Enter the heart of JavaScript mechanics. Master how closures store memory in invisible variable backpacks, unravel the true rules of the dynamic `this` keyword, navigate the prototype inheritance tree, and master modern collections (Map, Set, WeakMap, WeakSet) to eliminate memory leaks.',
    level: 'Intermediate',
    iconName: 'Cpu',
    color: '#EAB308',
    gradient: 'from-yellow-500/20 via-amber-500/10 to-transparent',
    topics: [
      {
        id: 'closures-variable-backpack',
        title: 'Closures & The Magical Variable Backpack',
        subtitle: 'Lexical Environment Retention, Factory Functions & Data Privacy',
        chapterId: 'ch-closures-prototypes',
        level: 'Intermediate',
        estimatedMinutes: 9,
        summary: 'A closure is created when an inner function remembers and accesses variables from its outer enclosing scope, even after the outer function has returned and popped off the Call Stack. Master private state, currying, and memoization patterns.',
        realWorldScenarioTitle: 'The Astronaut Backpack & The Populated Space Station',
        realWorldScenarioDescription: 'When a function finishes running, its Call Stack frame is destroyed and sucked out into space. But if an inner function references an outer variable, JavaScript packs that variable into an invisible astronaut backpack attached to the inner function. Wherever that function travels in your application, its backpack of variables goes with it!',
        mentalModelAnalogy: 'A closure is a function carrying a backpack of the variables that were in scope when it was born.',
        underTheHoodNotes: [
          'V8 stores variables closed over by inner functions on the Memory Heap in a [[Scopes]] record, not on the Call Stack frame.',
          'Closures do not store snapshots of values; they retain LIVE references to variables in memory.',
          'Overuse of closures holding large datasets can lead to unintended memory retention if references are never cleared.'
        ],
        keyTakeaways: [
          'Use closures to create private state, factory functions, and curried utilities without classes.',
          'Remember that closures capture live references, not static copies.',
          'Clear lingering closure references when unmounting components to allow Garbage Collection.'
        ],
        codeSample: {
          title: 'The Closure Backpack in Action',
          description: 'Creating encapsulated private state with closures.',
          language: 'javascript',
          code: `function createBankAccount(accountHolder, initialBalance) {
  // 'balance' is a private variable trapped inside the closure backpack:
  let balance = initialBalance;

  return {
    deposit(amount) {
      if (amount <= 0) throw new Error('Invalid deposit');
      balance += amount; // References live outer variable
      return \`Deposit OK. Balance: $\${balance}\`;
    },
    getBalance() {
      return balance;
    }
  };
}

const myAccount = createBankAccount('Javy', 500);
console.log(myAccount.deposit(250)); // $750
// console.log(myAccount.balance);   // undefined (Private!)`
        },
        quiz: [
          {
            id: 'closure-q1',
            question: 'Where does the V8 engine store variables that are captured by a closure?',
            options: [
              'On the CPU L1 cache',
              'In the Memory Heap inside the function\'s [[Scopes]] context',
              'In the Call Stack frame which is frozen permanently',
              'In the browser\'s IndexedDB'
            ],
            correctIndex: 1,
            explanation: 'Variables closed over by an inner function are promoted to the Memory Heap inside the [[Scopes]] internal property, allowing them to outlive the outer function\'s Call Stack frame.'
          }
        ],
        badgeReward: 'Closure Sorcerer'
      },
      {
        id: 'demystifying-this-keyword',
        title: 'The 4 Rules of "this" & Object Execution Contexts',
        subtitle: 'Default, Implicit, Explicit Call/Apply/Bind & Arrow Inheritance',
        chapterId: 'ch-closures-prototypes',
        level: 'Intermediate',
        estimatedMinutes: 9,
        summary: 'Demystify JavaScript`s most misunderstood keyword. The value of `this` is never determined by where a function is declared, but by HOW it is called at the call site. Master the 4 binding rules and arrow function lexical inheritance.',
        realWorldScenarioTitle: 'The Chameleon Actor & The Name Badge',
        realWorldScenarioDescription: 'Think of "this" as a blank name badge pinned to an actor. When the actor works for "Company A" (a.speak()), the badge says Company A. If you take that same actor and call fn.call(CompanyB), the badge instantly changes to Company B. Only Arrow Functions refuse to wear dynamic badges: they permanently inherit the badge of whoever hired them!',
        mentalModelAnalogy: 'Look at the call site: what is directly to the left of the dot? That is your `this`. If nothing is to the left, it is global/undefined.',
        underTheHoodNotes: [
          'Rule 1 (Default): Plain function call `fn()` -> `window` (or `undefined` in strict mode).',
          'Rule 2 (Implicit): Called with a dot `obj.fn()` -> `this` is `obj`.',
          'Rule 3 (Explicit): Called with `.call()`, `.apply()`, or `.bind()` -> `this` is the explicitly passed object.',
          'Rule 4 (New): Called with `new Fn()` -> `this` is the brand new empty object being constructed.'
        ],
        keyTakeaways: [
          'Arrow functions do not have their own `this`; they capture the enclosing lexical context.',
          'Use `.bind()` when passing object methods as callbacks to prevent losing the object context.',
          'Always enable strict mode ("use strict") to prevent accidental window mutation from default binding.'
        ],
        codeSample: {
          title: 'The 4 Rules of "this" Demonstrated',
          description: 'Determining the value of this across all execution contexts.',
          language: 'javascript',
          code: `const hero = {
  name: 'Javy the Byte Sorcerer',
  greet() {
    return \`I am \${this.name}\`;
  }
};

// 1. Implicit Binding:
console.log(hero.greet()); // "I am Javy the Byte Sorcerer"

// 2. Lost Context Trap:
const detachedGreet = hero.greet;
// console.log(detachedGreet()); // "I am undefined" (Default binding!)

// 3. Explicit Binding:
const customHero = { name: 'Lady Lightning' };
console.log(detachedGreet.call(customHero)); // "I am Lady Lightning"
const boundFn = detachedGreet.bind(hero);
console.log(boundFn()); // "I am Javy the Byte Sorcerer"`
        },
        quiz: [
          {
            id: 'this-q1',
            question: 'What is the value of `this` inside a standalone arrow function declared inside an object method?',
            options: [
              'The global window object',
              'undefined',
              'The lexical `this` of the enclosing method (the object itself)',
              'A new Symbol'
            ],
            correctIndex: 2,
            explanation: 'Arrow functions do not create their own `this` binding; they lexically inherit the `this` value of their enclosing scope.'
          }
        ],
        badgeReward: 'Context Master'
      },
      {
        id: 'prototype-chain-inheritance',
        title: 'The Prototype Chain & Prototypal Delegation',
        subtitle: '__proto__, Object.create(), Method Delegation & Memory Efficiency',
        chapterId: 'ch-closures-prototypes',
        level: 'Intermediate',
        estimatedMinutes: 9,
        summary: 'JavaScript does not have traditional classical inheritance: it has Prototypal Delegation. When you call a method on an object, the engine searches the object itself; if missing, it climbs the [[Prototype]] chain step-by-step all the way up to Object.prototype.',
        realWorldScenarioTitle: 'The Family Heirloom Ladder & The Missing Recipe',
        realWorldScenarioDescription: 'If you want to bake a magical pie, you first look in your own notebook. If you don\'t have the recipe, you ask your mother (__proto__). If she doesn\'t have it, she asks her grandmother (__proto__). If grandmother doesn\'t have it, she asks the ancient ancestor (Object.prototype). If nobody has it, the ladder ends at null and JavaScript returns undefined!',
        mentalModelAnalogy: 'Prototypes are not copied blueprints; they are live telephone hotlines to parent objects.',
        underTheHoodNotes: [
          'Every object has an internal [[Prototype]] link, accessible via Object.getPrototypeOf() or legacy __proto__.',
          'Functions have a .prototype property; objects have a [[Prototype]] internal slot.',
          'Object.create(proto) creates a fresh empty object whose [[Prototype]] points directly to proto with zero constructor overhead.'
        ],
        keyTakeaways: [
          'Never mutate Object.prototype: prototype pollution creates security vulnerabilities across your entire app.',
          'Use Object.create() for lightweight delegation without class ceremony.',
          'Prototypal delegation saves massive RAM: 1,000,000 instances share ONE method in memory.'
        ],
        codeSample: {
          title: 'Direct Prototypal Delegation with Object.create',
          description: 'Delegating behavior without class duplication.',
          language: 'javascript',
          code: `const spellPrototype = {
  cast() {
    return \`✨ \${this.name} casts \${this.spell}!\`;
  }
};

// Create wizard instances that DELEGATE to spellPrototype:
const wizard1 = Object.create(spellPrototype);
wizard1.name = 'Javy';
wizard1.spell = 'Thunderbolt';

const wizard2 = Object.create(spellPrototype);
wizard2.name = 'Merlin';
wizard2.spell = 'Freeze';

console.log(wizard1.cast()); // ✨ Javy casts Thunderbolt!
console.log(wizard2.cast()); // ✨ Merlin casts Freeze!

// Both wizards share the EXACT same function in memory:
console.log(wizard1.cast === wizard2.cast); // true!`
        },
        quiz: [
          {
            id: 'proto-q1',
            question: 'What is at the very top of JavaScript\'s prototype chain?',
            options: [
              '`Function.prototype`',
              '`Object.prototype` whose [[Prototype]] is `null`',
              '`window`',
              '`undefined`'
            ],
            correctIndex: 1,
            explanation: 'The prototype chain terminates at Object.prototype, whose own [[Prototype]] is null. If a property is not found there, undefined is returned.'
          }
        ],
        badgeReward: 'Prototype Pioneer'
      },
      {
        id: 'classes-private-fields',
        title: 'Modern ES Classes, Inheritance & Private Fields (#)',
        subtitle: 'Syntactic Sugar over Prototypes, True Encapsulation & Static Blocks',
        chapterId: 'ch-closures-prototypes',
        level: 'Intermediate',
        estimatedMinutes: 9,
        summary: 'Modern ES6+ classes are elegant syntactic sugar over prototypal delegation. Master true hard private fields (#), static initialization blocks, the super keyword, and see how modern JS provides production-grade object encapsulation without closures.',
        realWorldScenarioTitle: 'The Steel Safe Behind the Painting (Private Fields)',
        realWorldScenarioDescription: 'In old JavaScript, developers used conventions like _balance to mean "please don\'t touch this private variable", but anyone could still inspect or tamper with it. With modern private fields (#balance), the property is locked behind a steel safe at the engine level. If outside code tries to read obj.#balance, the V8 parser immediately halts execution with a SyntaxError!',
        mentalModelAnalogy: 'Classes are modern scaffolding built over prototypes; # fields are engine-enforced private secrets.',
        underTheHoodNotes: [
          'Under the hood, class methods are assigned to ClassName.prototype, preserving prototypal memory sharing.',
          'Private fields (#) cannot be accessed via dynamic bracket notation obj[#prop] or Object.keys(); they are invisible to reflection.',
          'Static initialization blocks `static { ... }` run once when the class is defined, ideal for driver and schema setup.'
        ],
        keyTakeaways: [
          'Use `#field` for sensitive credentials, database keys, and internal state that must never leak.',
          'Always call `super()` first in a derived constructor before touching `this`.',
          'Use `static` methods for utility functions that don`t require instance state.'
        ],
        codeSample: {
          title: 'Modern ES2022+ Class with Private Fields & Static Blocks',
          description: 'Secure, production-grade object-oriented JavaScript.',
          language: 'javascript',
          code: `class CloudDatabase {
  // True private field: completely inaccessible from outside!
  #masterApiKey;
  #connectionCount = 0;

  // Static initialization block (runs once when class is evaluated):
  static {
    console.log('⚡ CloudDatabase driver initialized.');
  }

  constructor(clusterName, apiKey) {
    this.clusterName = clusterName;
    this.#masterApiKey = apiKey;
  }

  connect() {
    this.#connectionCount++;
    return \`Connected to \${this.clusterName} with key: \${this.#maskKey()}\`;
  }

  // Private helper method:
  #maskKey() {
    return '***' + this.#masterApiKey.slice(-4);
  }
}

const db = new CloudDatabase('eu-west-1', 'SECRET_API_KEY_9988');
console.log(db.connect());
// console.log(db.#masterApiKey); // 💥 SyntaxError: Private field '#masterApiKey' must be declared in an enclosing class!`
        },
        quiz: [
          {
            id: 'class-q1',
            question: 'What happens if you attempt to access an ES class private field `#token` from outside the class instance?',
            options: [
              'It returns undefined',
              'It throws a compile-time SyntaxError',
              'It returns null',
              'It prints a deprecation warning to console'
            ],
            correctIndex: 1,
            explanation: 'Private fields (#) are validated at parse time. Accessing a private field outside of its class definition throws an immediate SyntaxError.'
          }
        ],
        badgeReward: 'Class Encapsulator'
      },
      {
        id: 'garbage-collection-memory',
        title: 'Garbage Collection, Memory Leaks & Collections: Map, Set, WeakMap & WeakSet',
        subtitle: 'Mark-and-Sweep, DOM Metadata Attachment & ES2025 Set Methods',
        chapterId: 'ch-closures-prototypes',
        level: 'Intermediate',
        estimatedMinutes: 10,
        summary: 'Learn how JavaScript manages heap memory automatically through the Mark-and-Sweep garbage collection algorithm. Master modern collections: Map vs Object, Set, WeakMap, WeakSet for leak-free DOM metadata caching, and ES2025 native Set methods (intersection, union, difference).',
        realWorldScenarioTitle: 'The City Janitor & The Weak Invisible Keycard',
        realWorldScenarioDescription: 'The V8 Garbage Collector starts from the root (active call stack frames, global object) and marks every object it can reach. Anything left unmarked is swept away. But if you attach metadata to a DOM element in a regular Map, that element is anchored in RAM forever! Enter WeakMap: it holds a "weak" keycard. When the DOM element is removed, its metadata vanishes automatically with zero memory leaks.',
        mentalModelAnalogy: 'WeakMap and WeakSet hold keys loosely: if no other part of the app references the object, the Garbage Collector reclaims it automatically.',
        underTheHoodNotes: [
          'WeakMap keys MUST be objects or non-registered symbols; primitives cannot be weak keys because they have no lifecycle.',
          'WeakMap is not iterable and has no .size property because the GC runs unpredictably in the background.',
          'ES2025 Set methods (intersection, union, difference, symmetricDifference, isSubsetOf) are now native Baseline without lodash.'
        ],
        keyTakeaways: [
          'Use WeakMap to attach metadata, private state, or listeners to DOM elements without preventing Garbage Collection.',
          'Use native ES2025 Set methods (`setA.intersection(setB)`) for blazing-fast set mathematics.',
          'Diagnose the 3 classic memory leaks: lingering event listeners, forgotten setIntervals, and detached DOM nodes.'
        ],
        codeSample: {
          title: 'Leak-Free DOM Metadata & ES2025 Set Methods',
          description: 'Using WeakMap for metadata caching and native Set methods.',
          language: 'javascript',
          code: `// ✅ 1. WEAKMAP FOR ZERO-LEAK DOM METADATA:
const elementClickTracker = new WeakMap();

function trackElement(domNode) {
  elementClickTracker.set(domNode, { clicks: 0, lastClicked: Date.now() });
}

// When 'domNode' is removed from document and dereferenced:
// The WeakMap entry is AUTOMATICALLY garbage-collected! No manual cleanup needed!

// ✅ 2. ES2025 NATIVE SET METHODS (Standardized Baseline):
const teamAdmins = new Set(['alice@company.com', 'javy@company.com', 'bob@company.com']);
const projectMembers = new Set(['javy@company.com', 'carol@company.com', 'bob@company.com']);

// Native Set Intersection (Users who are BOTH Admins & Project Members):
const adminProjectMembers = teamAdmins.intersection(projectMembers);
console.log('Admins in Project:', [...adminProjectMembers]); // ['javy...', 'bob...']

// Native Set Difference (Admins NOT in this project):
const externalAdmins = teamAdmins.difference(projectMembers);
console.log('Admins not in project:', [...externalAdmins]); // ['alice...']`
        },
        quiz: [
          {
            id: 'gc-q1',
            question: 'Why does using a `WeakMap` instead of a standard `Map` prevent memory leaks when associating metadata with DOM nodes?',
            options: [
              'WeakMap automatically compresses data using Gzip',
              'WeakMap keys are weakly held, allowing the garbage collector to reclaim the DOM node when no other references exist',
              'WeakMap stores all its entries on the GPU',
              'WeakMap deletes entries after 60 seconds'
            ],
            correctIndex: 1,
            explanation: 'WeakMap keys are held weakly. If a DOM node has no other strong references in the application, the Garbage Collector reclaims both the node and its WeakMap metadata entry.'
          }
        ],
        badgeReward: 'Memory Guardian'
      }
    ]
  },
  {
    id: 'ch-async-event-loop',
    number: 3,
    title: 'Asynchronous JavaScript & The Event Loop',
    subtitle: 'Call Stack, Microtasks, Promises, Modern Error Architecture & Streams',
    description: 'Demystify how single-threaded JavaScript performs non-blocking I/O. Master the Event Loop priorities, Promise state machines, async/await with Error.cause chaining, concurrency combinators, and stream handling with fetch() and AbortController.',
    level: 'Advanced',
    iconName: 'Activity',
    color: '#FACC15',
    gradient: 'from-yellow-400/20 via-amber-400/10 to-transparent',
    topics: [
      {
        id: 'event-loop-call-stack',
        title: 'The Event Loop: Call Stack, Microtasks & Macrotasks',
        subtitle: 'Single-Threaded Non-Blocking Runtime & VIP Microtask Prioritization',
        chapterId: 'ch-async-event-loop',
        level: 'Advanced',
        estimatedMinutes: 9,
        summary: 'How can a single-threaded language handle 10,000 network requests without freezing? Master the Event Loop tick lifecycle: Call Stack execution, the VIP Microtask Queue (Promises, queueMicrotask), the Macrotask Queue (setTimeout, I/O), and browser rendering frames.',
        realWorldScenarioTitle: 'The Busy Coffee Shop Barista & The VIP Line',
        realWorldScenarioDescription: 'The Barista (the single-threaded Call Stack) takes an order. If a customer orders a complex cold brew (setTimeout), the Barista hands it to the back kitchen (Web API background threads) and immediately takes the next customer. When the kitchen finishes, they stand in line. But VIP members (Microtasks / Promises) always skip ahead of the regular line and get served first!',
        mentalModelAnalogy: 'Microtasks (Promises) ALWAYS drain completely before the Event Loop picks up the next Macrotask (setTimeout).',
        underTheHoodNotes: [
          'The Call Stack runs synchronous frames to completion (Run-to-Completion invariant).',
          'The Microtask queue drains completely after every stack frame or callback before the browser can paint or run timers.',
          'Recursive queueMicrotask or Promise loops will starve the Event Loop and completely freeze the browser UI!'
        ],
        keyTakeaways: [
          'Never block the Call Stack with synchronous CPU-heavy algorithms.',
          'Understand execution order: Synchronous Code -> Microtask Queue (Promises) -> Animation/Render -> Macrotask Queue (Timers).',
          'Use queueMicrotask() for high-priority asynchronous scheduling without timer latency.'
        ],
        codeSample: {
          title: 'The Classic Event Loop Priority Puzzle',
          description: 'Predicting execution order between stack, microtasks, and macrotasks.',
          language: 'javascript',
          code: `console.log('1. Call Stack (Synchronous)');

setTimeout(() => {
  console.log('4. Macrotask Queue (setTimeout 0ms)');
}, 0);

Promise.resolve().then(() => {
  console.log('2. Microtask Queue (Promise.then #1)');
}).then(() => {
  console.log('3. Microtask Queue (Promise.then #2)');
});

queueMicrotask(() => {
  console.log('2.5. Microtask Queue (queueMicrotask)');
});

console.log('1.5. Call Stack Finished');
// EXACT OUTPUT ORDER:
// 1. Call Stack (Synchronous)
// 1.5. Call Stack Finished
// 2. Microtask Queue (Promise.then #1)
// 2.5. Microtask Queue (queueMicrotask)
// 3. Microtask Queue (Promise.then #2)
// 4. Macrotask Queue (setTimeout 0ms)`
        },
        quiz: [
          {
            id: 'el-q1',
            question: 'Between a pending `setTimeout(..., 0)` callback and a resolved `Promise.then(...)` callback, which runs first?',
            options: [
              '`setTimeout` runs first because it was registered with 0ms delay',
              '`Promise.then` runs first because Promises are scheduled in the higher-priority Microtask Queue',
              'They run simultaneously in parallel threads',
              'Whichever was written first in source code'
            ],
            correctIndex: 1,
            explanation: 'The Microtask Queue (Promises, queueMicrotask) has strict priority over the Macrotask Queue (setTimeout, setInterval). All microtasks are exhausted before the next macrotask executes.'
          }
        ],
        badgeReward: 'Event Loop Master'
      },
      {
        id: 'promises-deep-dive',
        title: 'Promises Deep Dive: The Digital Contract Vault',
        subtitle: 'Three States, Microtask Scheduling & Chaining Architecture',
        chapterId: 'ch-async-event-loop',
        level: 'Advanced',
        estimatedMinutes: 9,
        summary: 'A Promise is a trusted digital contract for a future value. Master the 3 states: Pending, Fulfilled, and Rejected. Learn how .then(), .catch(), and .finally() construct chained microtask pipelines and eliminate legacy Callback Hell.',
        realWorldScenarioTitle: 'The Restaurant Buzzer Pager Contract',
        realWorldScenarioDescription: 'When you order food at a busy diner, the cashier gives you a buzzing coaster (a Promise in the Pending state). You don\'t stand frozen at the register; you sit with friends. When the food is ready, the coaster lights up (Fulfilled). If the kitchen ran out of ingredients, it flashes red (Rejected). You attach actions: .then(eatFood).catch(askRefund).',
        mentalModelAnalogy: 'A Promise is an immutable container holding a value that will arrive in the future.',
        underTheHoodNotes: [
          'A Promise state transition is one-way: once settled (fulfilled or rejected), it can never change state again.',
          'Every call to `.then()` returns a BRAND NEW Promise, enabling chaining.',
          'Returning a value in `.catch()` recovers the chain, transitioning the subsequent promise back to Fulfilled!'
        ],
        keyTakeaways: [
          'Always return promises inside `.then()` chains to prevent unhandled background execution.',
          'Always attach a `.catch()` or handle rejection to prevent uncaught promise rejection warnings.',
          'Use `.finally()` for cleanup operations like stopping loading spinners.'
        ],
        codeSample: {
          title: 'Authoring a Custom Promise Pipeline',
          description: 'Constructing and chaining promises with error recovery.',
          language: 'javascript',
          code: `function verifyCredentials(apiKey) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (apiKey === 'SECRET_2026') {
        resolve({ user: 'Javy', role: 'Architect' });
      } else {
        reject(new Error('Invalid API Key provided'));
      }
    }, 500);
  });
}

verifyCredentials('SECRET_2026')
  .then(user => {
    console.log('Authenticated:', user.user);
    return user.role;
  })
  .then(role => {
    console.log('Role verified:', role);
  })
  .catch(err => {
    console.error('Auth error caught:', err.message);
  })
  .finally(() => {
    console.log('Auth lifecycle complete. (Spinner stopped)');
  });`
        },
        quiz: [
          {
            id: 'prom-q1',
            question: 'What happens if an error is thrown inside a `.then()` callback and there is a `.catch()` down the chain?',
            options: [
              'The program terminates immediately',
              'The promise transitions to Rejected and execution jumps straight to the nearest `.catch()`',
              'The error is logged to console and the next `.then()` receives null',
              'The promise re-executes 3 times automatically'
            ],
            correctIndex: 1,
            explanation: 'Throwing an error in a `.then()` callback automatically rejects that step of the chain and skips subsequent `.then()` handlers until it reaches a `.catch()`.'
          }
        ],
        badgeReward: 'Promise Pioneer'
      },
      {
        id: 'async-await-top-level',
        title: 'Async/Await, Modern Error Architecture & Error.cause',
        subtitle: 'Custom Errors, try/catch/finally, unhandledrejection & Root Cause Chaining',
        chapterId: 'ch-async-event-loop',
        level: 'Advanced',
        estimatedMinutes: 9,
        summary: 'async/await is built directly on top of Promises and Generators. Discover how the engine pauses execution without blocking the main thread, and master enterprise error handling: Custom Error subclasses, try/catch/finally, window.onunhandledrejection, and modern Error.cause chaining.',
        realWorldScenarioTitle: 'The Holographic Video Pause Button & The Detective Root Cause',
        realWorldScenarioDescription: 'When JavaScript hits await, it pauses THAT SPECIFIC async function in place, stores its state, and lets the rest of the web application continue running smoothly at 60 FPS. If an error occurs deep in an API call, you don`t want to lose the original stack trace. With Error.cause, you wrap it into a clean ApplicationError while keeping the root network cause intact for debugging!',
        mentalModelAnalogy: 'async/await lets you write asynchronous code that reads like clean synchronous logic; Error.cause preserves the ancestry of failures.',
        underTheHoodNotes: [
          'An async function ALWAYS returns a Promise, even if you return a raw primitive value like return 42.',
          'Error.cause allows error chaining: new Error("Order failed", { cause: originalError }). The engine preserves both stack traces.',
          'window.addEventListener("unhandledrejection", e => { ... }) catches any rejected Promise that missed a catch block.'
        ],
        keyTakeaways: [
          'Use `new Error("Message", { cause: error })` to preserve the original stack trace when re-throwing domain errors.',
          'Never await two independent promises sequentially; fire them concurrently with Promise.all().',
          'Always register a global `unhandledrejection` listener in production to report silent async crashes.'
        ],
        codeSample: {
          title: 'Enterprise Async/Await with Error.cause Chaining',
          description: 'Production-grade error handling with custom errors and root cause preservation.',
          language: 'javascript',
          code: `// Custom Domain Error:
class PaymentError extends Error {
  constructor(message, options) {
    super(message, options);
    this.name = 'PaymentError';
  }
}

async function processCheckout(userId, amount) {
  try {
    console.log(\`Charging user \${userId} $\${amount}...\`);
    // Simulated low-level network failure:
    throw new TypeError('ECONNRESET: Gateway Socket Closed');
  } catch (rawError) {
    // ✅ MODERN ERROR CHAINING (Preserves raw root cause!):
    throw new PaymentError('Checkout failed due to payment gateway timeout', {
      cause: rawError
    });
  }
}

// Global unhandled rejection safety net:
window.addEventListener('unhandledrejection', event => {
  console.warn('Global Promise Trap caught:', event.reason);
});

// Calling the async function:
processCheckout('USR_101', 99)
  .catch(err => {
    console.error('Customer-facing message:', err.message);
    console.error('Root under-the-hood cause:', err.cause?.message);
  });`
        },
        quiz: [
          {
            id: 'async-q1',
            question: 'What is the primary benefit of passing `{ cause: originalError }` when creating a `new Error(...)` in modern JavaScript?',
            options: [
              'It automatically converts the error into JSON',
              'It preserves the original underlying error and its complete stack trace for debugging',
              'It sends the error to Google Cloud automatically',
              'It restarts the async function'
            ],
            correctIndex: 1,
            explanation: 'The standardized Error.cause property enables error chaining: developers can wrap low-level system errors in user-friendly domain errors without losing the original debugging stack trace.'
          }
        ],
        badgeReward: 'Async Architect'
      },
      {
        id: 'promise-concurrency-methods',
        title: 'Promise Concurrency: all, allSettled, race & any',
        subtitle: 'Fail-Fast vs Resilient Batching, Speed Rallies & First Success',
        chapterId: 'ch-async-event-loop',
        level: 'Advanced',
        estimatedMinutes: 8,
        summary: 'Master the 4 Promise combinators: Promise.all (fail-fast parallel), Promise.allSettled (indestructible batching), Promise.race (first to finish wins or dies), and Promise.any (first success wins, ignores failures).',
        realWorldScenarioTitle: 'The 4 Squad Missions: All-or-Nothing to Olympic Sprint',
        realWorldScenarioDescription: 'Promise.all is a special ops squad: if one operative falls, the entire mission aborts instantly. Promise.allSettled is a comprehensive census report: it waits for every citizen to respond and tells you who succeeded and who failed. Promise.race is a 100m sprint: whoever crosses the line first (gold medal or crash) wins. Promise.any is finding the fastest working mirror server: ignores 404s until the first healthy 200 OK arrives!',
        mentalModelAnalogy: 'Choose the right combinator for the failure tolerance of your architecture.',
        underTheHoodNotes: [
          'Promise.all rejects immediately when the FIRST promise rejects (fail-fast), without waiting for the others to finish.',
          'Promise.allSettled never rejects: it always returns an array of { status: "fulfilled", value } or { status: "rejected", reason } objects.',
          'Promise.any throws an AggregateError only if ALL input promises reject.'
        ],
        keyTakeaways: [
          'Use Promise.all when all operations are interdependent.',
          'Use Promise.allSettled for multi-part dashboard widgets where one failing widget should not break the rest.',
          'Use Promise.any for redundant CDNs and fallback servers.'
        ],
        codeSample: {
          title: 'Comparing Promise Combinators in Production',
          description: 'Harnessing allSettled and any for high-resilience systems.',
          language: 'javascript',
          code: `const p1 = Promise.resolve('Primary Server Data');
const p2 = Promise.reject(new Error('Backup Server Timeout'));
const p3 = Promise.resolve('Analytics Telemetry');

// 1. Promise.allSettled (Resilient Dashboard Batching):
Promise.allSettled([p1, p2, p3]).then(results => {
  results.forEach((res, i) => {
    if (res.status === 'fulfilled') {
      console.log(\`Task \${i} OK:\`, res.value);
    } else {
      console.warn(\`Task \${i} Failed:\`, res.reason.message);
    }
  });
});

// 2. Promise.any (Redundant CDN Fetching):
const cdnA = Promise.reject('CDN A Down');
const cdnB = new Promise(r => setTimeout(() => r('CDN B Fast Asset'), 100));
const cdnC = new Promise(r => setTimeout(() => r('CDN C Slow Asset'), 500));

Promise.any([cdnA, cdnB, cdnC])
  .then(fastestWorking => console.log('Loaded from:', fastestWorking))
  .catch(aggErr => console.error('All CDNs failed:', aggErr.errors));`
        },
        quiz: [
          {
            id: 'comb-q1',
            question: 'Which Promise combinator guarantees that it will NEVER reject, returning detailed status objects for all inputs?',
            options: [
              'Promise.all()',
              'Promise.race()',
              'Promise.allSettled()',
              'Promise.any()'
            ],
            correctIndex: 2,
            explanation: 'Promise.allSettled() waits for every promise to either fulfill or reject and always resolves with an array of outcome objects.'
          }
        ],
        badgeReward: 'Concurrency Captain'
      },
      {
        id: 'fetch-streams-abort-controller',
        title: 'fetch(), HTTP Lifecycle, Streams & AbortController',
        subtitle: 'response.ok Traps, ReadableStream Chunk Parsing & Native Cancellation Signals',
        chapterId: 'ch-async-event-loop',
        level: 'Advanced',
        estimatedMinutes: 9,
        summary: 'Standardize modern HTTP networking. Avoid the classic fetch() trap (it does NOT reject on 404 or 500!). Parse progressive AI responses chunk-by-chunk using ReadableStream, and cancel requests or set auto-timeouts using AbortController and AbortSignal.timeout().',
        realWorldScenarioTitle: 'The AI Token Pipeline & The Emergency Cancellation Remote',
        realWorldScenarioDescription: 'When streaming AI chat responses or downloading massive files, waiting for the whole response creates massive lag. With ReadableStream, you drink from the firehose token by token as they arrive. And if the user clicks "Stop Generating" or navigates away, AbortController acts like an emergency kill switch, instantly freeing network sockets and memory.',
        mentalModelAnalogy: 'fetch() initiates the call; ReadableStream drinks bytes as they flow; AbortSignal is the emergency kill switch.',
        underTheHoodNotes: [
          'fetch() only rejects on NETWORK failure (DNS failure, offline); HTTP 404 and 500 resolve successfully! You MUST check `if (!response.ok)`.',
          'response.body is a native WHATWG ReadableStream: consume it via response.body.getReader() for progressive rendering.',
          'AbortSignal.timeout(ms) provides native declarative timeout cancellation without manual setTimeout cleanup.'
        ],
        keyTakeaways: [
          'Always check `if (!res.ok) throw new Error(...)` immediately after fetch().',
          'Use `signal: AbortSignal.timeout(5000)` to prevent mobile requests from hanging indefinitely.',
          'Use `ReadableStream` to stream LLM responses and large binary downloads.'
        ],
        codeSample: {
          title: 'Streaming fetch() with ReadableStream & AbortSignal.timeout',
          description: 'Production fetch with response.ok check, streaming reader, and auto-timeout.',
          language: 'javascript',
          code: `async function streamAiResponse(promptUrl) {
  // 1. Native 8-second auto-timeout signal:
  const timeoutSignal = AbortSignal.timeout(8000);

  try {
    const response = await fetch(promptUrl, {
      method: 'POST',
      signal: timeoutSignal,
      headers: { 'Content-Type': 'application/json' }
    });

    // ⚠️ THE CRITICAL FETCH TRAP:
    // fetch DOES NOT reject on 404 or 500! Always check res.ok:
    if (!response.ok) {
      throw new Error(\`HTTP \${response.status}: \${response.statusText}\`);
    }

    // 2. Consume streaming chunks via ReadableStream:
    const reader = response.body.getReader();
    const decoder = new TextDecoder('utf-8');
    let fullOutput = '';

    while (true) {
      const { done, value } = await reader.read();
      if (done) break;

      const chunkText = decoder.decode(value, { stream: true });
      fullOutput += chunkText;
      console.log('Streamed token:', chunkText); // Progressive UI update!
    }

    return fullOutput;
  } catch (err) {
    if (err.name === 'TimeoutError') {
      console.error('Request timed out after 8000ms! ⏱️');
    } else {
      console.error('Network or HTTP error:', err.message);
    }
  }
}`
        },
        quiz: [
          {
            id: 'fetch-q1',
            question: 'Why does `fetch("https://api.com/missing-404")` NOT enter the `.catch()` block?',
            options: [
              'Because fetch automatically converts 404 to an empty string',
              'Because fetch only rejects on catastrophic network failures (DNS/offline); HTTP status codes 404 and 500 resolve normally with response.ok = false',
              'Because modern browsers cache all 404 responses forever',
              'Because 404 is an internal browser code'
            ],
            correctIndex: 1,
            explanation: 'A fetch Promise only rejects when a network failure occurs or request is aborted. HTTP error codes (404, 500) resolve normally, requiring developers to explicitly check `if (!response.ok)`.'
          }
        ],
        badgeReward: 'Stream Commander'
      }
    ]
  },
  {
    id: 'ch-dom-web-apis',
    number: 4,
    title: 'The DOM, Events & Web Platform APIs',
    subtitle: 'DOM Layout Thrashing, Event Delegation, Modern Observers & Storage',
    description: 'Master the browser execution environment. Prevent layout thrashing, tame high-volume user interactions with event delegation, harness hardware-accelerated Observers (Intersection, Mutation, Resize), and manage client storage with IndexedDB.',
    level: 'Intermediate',
    iconName: 'Layers',
    color: '#EAB308',
    gradient: 'from-amber-500/20 via-yellow-500/10 to-transparent',
    topics: [
      {
        id: 'modern-dom-traversal',
        title: 'The DOM Tree, Layout Thrashing & Fast Mutations',
        subtitle: 'DOM vs CSSOM, Batching Writes & RequestAnimationFrame',
        chapterId: 'ch-dom-web-apis',
        level: 'Intermediate',
        estimatedMinutes: 8,
        summary: 'Understand the critical rendering path. Discover how alternating between reading DOM geometry (offsetHeight) and writing styles forces the browser into catastrophic Layout Thrashing (Reflow). Master batching reads and writes using requestAnimationFrame.',
        realWorldScenarioTitle: 'The Construction Site Blueprint vs The Repeated Demolition',
        realWorldScenarioDescription: 'Reading an element`s height is asking the architect for a measurement. Writing a style change is laying new bricks. If you ask for a measurement, lay one brick, ask for another measurement, and lay another brick, the architect is forced to recalculate and redraw the entire building 100 times in 1 second! Batch all reads together, then batch all writes together.',
        mentalModelAnalogy: 'Read all measurements first; batch all style mutations second.',
        underTheHoodNotes: [
          'Properties like offsetHeight, clientWidth, and getBoundingClientRect() force synchronous layout reflow.',
          'Modifying classes or transform properties avoids layout recalculation by triggering only the compositor thread.',
          'DocumentFragment lets you assemble DOM nodes in memory and insert them into the live tree in ONE single reflow.'
        ],
        keyTakeaways: [
          'Never interleave DOM reads and DOM writes inside loops.',
          'Use CSS transforms and opacity for animations because they run on the GPU compositor thread.',
          'Batch multiple DOM insertions using DocumentFragment or Document.createDocumentFragment().'
        ],
        codeSample: {
          title: 'Eliminating Layout Thrashing with DocumentFragment',
          description: 'Batching 1,000 DOM insertions into a single reflow.',
          language: 'javascript',
          code: `const container = document.getElementById('item-list');

// ❌ THE TERRIBLE WAY (Causes 1,000 separate reflows and repaints!):
// for (let i = 0; i < 1000; i++) {
//   const el = document.createElement('div');
//   el.textContent = \`Item \${i}\`;
//   container.appendChild(el); // 💥 Browser recalculates geometry 1,000 times!
// }

// ✅ THE HIGH-PERFORMANCE WAY (1 Single Reflow via DocumentFragment):
const fragment = document.createDocumentFragment();

for (let i = 0; i < 1000; i++) {
  const el = document.createElement('div');
  el.textContent = \`Item \${i}\`;
  el.className = 'item-card';
  fragment.appendChild(el); // Lightweight memory-only append!
}

// Single insertion triggers ONLY 1 reflow and repaint:
container.appendChild(fragment);`
        },
        quiz: [
          {
            id: 'dom-q1',
            question: 'What is Layout Thrashing in browser rendering?',
            options: [
              'When CSS files fail to download',
              'When JavaScript rapidly alternates between reading geometric properties and writing DOM mutations, forcing repeated reflows',
              'When JavaScript crashes due to an out-of-memory error',
              'When a user clicks a button more than 10 times in 1 second'
            ],
            correctIndex: 1,
            explanation: 'Layout Thrashing occurs when JavaScript repeatedly interleaves reading layout properties (forcing the browser to recalculate layout) with writing DOM changes, destroying 60fps smoothness.'
          }
        ],
        badgeReward: 'DOM Optimizer'
      },
      {
        id: 'event-bubbling-capturing',
        title: 'Event Bubbling, Capturing & Event Delegation',
        subtitle: 'The Event Lifecycle, stopPropagation vs preventDefault & High-Volume Listeners',
        chapterId: 'ch-dom-web-apis',
        level: 'Intermediate',
        estimatedMinutes: 8,
        summary: 'Master the 3 phases of the DOM event flow: Capturing (down from window), Target, and Bubbling (up to window). Learn why attaching 10,000 click listeners destroys performance, and solve it with Event Delegation using event.target.',
        realWorldScenarioTitle: 'The Submarine Sonar Ping & The Central Switchboard',
        realWorldScenarioDescription: 'Instead of hiring 10,000 security guards to stand next to every table in a restaurant, you place ONE observant guard at the main exit door. When anything happens at table #42, the sound bubbles up to the ceiling. The guard checks event.target to see which table produced the noise. That is Event Delegation: 1 listener managing thousands of dynamic child elements!',
        mentalModelAnalogy: 'Events trickle down in the capture phase, hit the target, and bubble up like air bubbles in water.',
        underTheHoodNotes: [
          'e.stopPropagation() stops the event from continuing to bubble up the tree, but does NOT prevent other listeners on the current element.',
          'e.preventDefault() cancels the default browser action (like navigating a link or submitting a form) without stopping bubbling.',
          'event.target is the element that actually triggered the event; event.currentTarget is the element the listener is attached to.'
        ],
        keyTakeaways: [
          'Use Event Delegation on parent containers for dynamic lists and tables.',
          'Never abuse stopPropagation() unless building modal isolation, as it breaks global analytics and light-dismiss.',
          'Pass { passive: true } to touch and wheel listeners for buttery smooth 120Hz scrolling.'
        ],
        codeSample: {
          title: 'High-Performance Event Delegation',
          description: 'Managing dynamic list items with a single parent listener.',
          language: 'javascript',
          code: `const table = document.querySelector('#data-grid');

// ✅ 1 SINGLE listener on the parent table handles infinite rows:
table.addEventListener('click', (event) => {
  // Find if click occurred inside a delete button:
  const deleteBtn = event.target.closest('button[data-action="delete"]');
  if (!deleteBtn) return; // Ignore clicks elsewhere

  const row = deleteBtn.closest('tr');
  const userId = row.dataset.userId;
  
  console.log(\`Deleted user \${userId} via Event Delegation!\`);
  row.remove();
});`
        },
        quiz: [
          {
            id: 'ev-q1',
            question: 'What is the main difference between `event.target` and `event.currentTarget`?',
            options: [
              '`event.target` is the element that originated the event; `event.currentTarget` is the element where the event listener is attached',
              '`event.target` is always the window object',
              '`event.currentTarget` only exists during the capture phase',
              'They are completely identical in all situations'
            ],
            correctIndex: 0,
            explanation: 'event.target points to the deepest element that triggered the event, while event.currentTarget refers to the element whose event handler is currently executing.'
          }
        ],
        badgeReward: 'Event Architect'
      },
      {
        id: 'modern-observers-intersection',
        title: 'Modern Web Observers: Intersection, Resize & Mutation',
        subtitle: 'Replacing Scroll Event Listeners with Hardware-Accelerated Browser Observers',
        chapterId: 'ch-dom-web-apis',
        level: 'Intermediate',
        estimatedMinutes: 9,
        summary: 'Forget lagging window.onscroll and window.onresize listeners! Modern browsers provide dedicated hardware-accelerated Observers: IntersectionObserver (infinite scroll & lazy loading), ResizeObserver (container queries & element resizing), and MutationObserver (DOM change tracking).',
        realWorldScenarioTitle: 'The Automatic Security Camera vs The Panicked Watchman',
        realWorldScenarioDescription: 'An old scroll listener is a panicked watchman who screams "Did they move?!" 120 times every second, checking the entire screen constantly. An IntersectionObserver is an automated security camera mounted above the door: it sleeps with 0% CPU usage until the target element actually steps across the threshold, waking up only to dispatch a clean callback.',
        mentalModelAnalogy: 'Observers let the browser engine do the geometric calculation off the main JavaScript thread.',
        underTheHoodNotes: [
          'IntersectionObserver runs asynchronously during the browser`s idle time prior to rendering, preventing frame drops.',
          'ResizeObserver observes border-box, content-box, and device-pixel-content-box with sub-pixel precision.',
          'MutationObserver batches DOM mutations into an array of MutationRecord objects.'
        ],
        keyTakeaways: [
          'Replace all scroll-based image lazy loading and infinite scroll with IntersectionObserver.',
          'Use ResizeObserver instead of window resize for responsive components.',
          'Always call observer.disconnect() when components unmount to avoid memory leaks.'
        ],
        codeSample: {
          title: 'Infinite Scroll with IntersectionObserver',
          description: 'Detecting when a sentinel element enters the viewport.',
          language: 'javascript',
          code: `const sentinel = document.getElementById('scroll-sentinel');

const observer = new IntersectionObserver((entries, obs) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      console.log('Sentinel visible! Fetching next page of items...');
      loadNextPage();
    }
  });
}, {
  root: null, // Viewport
  rootMargin: '200px', // Pre-fetch 200px before user arrives!
  threshold: 0.1
});

observer.observe(sentinel);

function loadNextPage() {
  console.log('Next 20 cards loaded smoothly without scroll jank.');
}`
        },
        quiz: [
          {
            id: 'obs-q1',
            question: 'Why is `IntersectionObserver` vastly superior to listening to `window.addEventListener("scroll", ...)`?',
            options: [
              'Because IntersectionObserver runs inside a Web Worker by default',
              'Because IntersectionObserver is calculated asynchronously by the browser rendering engine without blocking the main JavaScript thread',
              'Because scroll events are deprecated in HTML5',
              'Because IntersectionObserver automatically downloads images'
            ],
            correctIndex: 1,
            explanation: 'IntersectionObserver does not continuously execute code on the main thread during scrolling. The browser engine tracks intersections natively and notifies your callback only when thresholds are crossed.'
          }
        ],
        badgeReward: 'Observer Specialist'
      },
      {
        id: 'client-storage-indexeddb',
        title: 'Client Storage: localStorage vs IndexedDB & CookieStore',
        subtitle: 'Synchronous 5MB Limits vs Asynchronous Gigabyte NoSQL Databases',
        chapterId: 'ch-dom-web-apis',
        level: 'Intermediate',
        estimatedMinutes: 8,
        summary: 'Understand the spectrum of browser storage. Learn why localStorage is synchronous and blocks the main thread (capped at 5MB), while IndexedDB provides an asynchronous, transactional NoSQL database capable of storing gigabytes of structured data and blobs.',
        realWorldScenarioTitle: 'The Sticky Note on the Fridge (localStorage) vs The Underground Bank Vault (IndexedDB)',
        realWorldScenarioDescription: 'localStorage is a sticky note: fast and simple for small things like theme="dark", but synchronous—reading a massive JSON string pauses your user`s animations. IndexedDB is a massive multi-room warehouse with transactional security: it handles hundreds of thousands of offline records, images, and files without ever blocking the UI.',
        mentalModelAnalogy: 'Use localStorage only for tiny UI preferences; use IndexedDB for all serious offline-first enterprise applications.',
        underTheHoodNotes: [
          'localStorage and sessionStorage are synchronous: reading/writing large objects freezes JavaScript execution.',
          'The modern CookieStore API provides an asynchronous Promise-based API for cookies, replacing document.cookie string hacking.',
          'Storage quotas are dynamic and based on remaining disk space (often up to 60% of available disk).'
        ],
        keyTakeaways: [
          'Never store sensitive JWT tokens or passwords in localStorage (vulnerable to XSS extraction).',
          'Use wrapper libraries like `idb` to work with IndexedDB cleanly with async/await.',
          'Handle quota exceeded errors gracefully with navigator.storage.estimate().'
        ],
        codeSample: {
          title: 'Checking Storage Quota & Asynchronous Storage',
          description: 'Inspecting available browser disk storage capacity.',
          language: 'javascript',
          code: `async function checkStorageHealth() {
  if (navigator.storage && navigator.storage.estimate) {
    const { quota, usage } = await navigator.storage.estimate();
    
    const usedMB = (usage / (1024 * 1024)).toFixed(2);
    const quotaMB = (quota / (1024 * 1024)).toFixed(2);
    const percentUsed = ((usage / quota) * 100).toFixed(1);
    
    console.log(\`Storage: \${usedMB} MB used of \${quotaMB} MB (\${percentUsed}%)\`);
    
    if (usage / quota > 0.8) {
      console.warn('Approaching storage quota limit! Purging cache...');
    }
  }
}`
        },
        quiz: [
          {
            id: 'stor-q1',
            question: 'Why is storing large amounts of data in `localStorage` considered an architectural risk in high-performance web apps?',
            options: [
              'localStorage automatically deletes data after 24 hours',
              'localStorage read/write operations are completely synchronous and block the main thread',
              'localStorage can only store binary ArrayBuffers',
              'localStorage is unsupported on mobile browsers'
            ],
            correctIndex: 1,
            explanation: 'localStorage operations are synchronous on the main thread. Serializing and reading large datasets freezes UI interactions and frame rendering.'
          }
        ],
        badgeReward: 'Storage Master'
      }
    ]
  },
  {
    id: 'ch-functional-iterators',
    number: 5,
    title: 'Functional Array Mastery, Iterators & Generators',
    subtitle: 'ES2023+ Immutability, Object.groupBy, Custom Iteration Protocols & using',
    description: 'Elevate your code to advanced functional JavaScript. Master immutable array transformations (toSorted, with), eliminate reduce boilerplate with Object.groupBy & Map.groupBy, author custom iteration protocols with Symbol.iterator, pause functions with generator yields, and explore explicit resource management (using).',
    level: 'Advanced',
    iconName: 'Sparkles',
    color: '#EAB308',
    gradient: 'from-yellow-400/20 via-amber-500/10 to-transparent',
    topics: [
      {
        id: 'array-immutability-methods',
        title: 'ES2023 Immutability & Modern Grouping: toSorted, with, Object.groupBy & Map.groupBy',
        subtitle: 'The Mutation Trap, Immutable State Transitions & Eliminating 90% of Reduce Boilerplate',
        chapterId: 'ch-functional-iterators',
        level: 'Advanced',
        estimatedMinutes: 9,
        summary: 'For decades, array.sort(), reverse(), and splice() mutated the original array in place, causing bugs in reactive frameworks like React, Vue, and Angular. Master ES2023 immutable methods: toSorted(), toReversed(), toSpliced(), and with(). Plus, conquer Object.groupBy() and Map.groupBy(), eliminating 90% of messy .reduce() grouping boilerplate.',
        realWorldScenarioTitle: 'The Original Oil Painting vs The Sorting Hat & Object.groupBy',
        realWorldScenarioDescription: 'Old array.sort() is taking a paintbrush directly to an original Da Vinci painting to reorder the colors—the original masterpiece is permanently vandalized! ES2023 toSorted() takes a high-res digital scan, reorders the pixels, and hands you a brand-new pristine canvas. And when sorting students into houses, don`t write a 15-line .reduce() puzzle: Object.groupBy(students, s => s.house) groups them instantly in one clean line!',
        mentalModelAnalogy: 'Immutable methods produce a new copy without modifying the source array; Object.groupBy groups items by criteria without reduce boilerplate.',
        underTheHoodNotes: [
          'array.with(index, value) returns a new array with the element at index replaced, leaving the original array pristine.',
          'Object.groupBy() returns a null-prototype object with keys matching criteria; Map.groupBy() returns a native Map (ideal for object keys).',
          'Array.prototype.sort() in V8 uses the TimSort algorithm (a hybrid of merge sort and insertion sort).'
        ],
        keyTakeaways: [
          'Replace all `.sort()` calls with `.toSorted()` to prevent accidental state mutation.',
          'Use `Object.groupBy(items, fn)` to replace complex, error-prone `.reduce()` grouping code.',
          'Use `array.with(index, val)` for single-element immutable state updates in React and Vue stores.'
        ],
        codeSample: {
          title: 'Modern ES2023/ES2024 Immutable Arrays & Object.groupBy',
          description: 'Safe state transformations and clean collection grouping.',
          language: 'javascript',
          code: `const inventory = [
  { name: 'Spellbook', category: 'Magic', price: 100 },
  { name: 'Iron Shield', category: 'Armor', price: 75 },
  { name: 'Wand', category: 'Magic', price: 150 },
  { name: 'Helmet', category: 'Armor', price: 45 }
];

// ✅ 1. ES2023 IMMUTABLE SORTING & REPLACING:
const sortedByPrice = inventory.toSorted((a, b) => a.price - b.price);
console.log('Cheapest first:', sortedByPrice[0].name); // Helmet
console.log('Original inventory untouched:', inventory[0].name); // Spellbook!

// ✅ 2. MODERN OBJECT.GROUPBY (Replaces 15 lines of .reduce boilerplate!):
const groupedByCategory = Object.groupBy(inventory, item => item.category);

console.log('Magic Items:', groupedByCategory.Magic);
// [ { name: 'Spellbook', ... }, { name: 'Wand', ... } ]

console.log('Armor Items:', groupedByCategory.Armor);
// [ { name: 'Iron Shield', ... }, { name: 'Helmet', ... } ]`
        },
        quiz: [
          {
            id: 'arr-q1',
            question: 'What is the main advantage of `Object.groupBy(items, fn)` over writing a manual `items.reduce(...)` accumulator?',
            options: [
              'Object.groupBy is asynchronous',
              'Object.groupBy provides a standard, declarative, single-line API that eliminates complex accumulator mutation boilerplate',
              'Object.groupBy works only on strings',
              'Object.groupBy compresses the resulting object'
            ],
            correctIndex: 1,
            explanation: 'Object.groupBy() standardizes the most common pattern in data manipulation: grouping items by a discriminator key without needing 15 lines of bug-prone .reduce() logic.'
          }
        ],
        badgeReward: 'Immutable Wizard'
      },
      {
        id: 'iterators-symbols-protocol',
        title: 'Symbols & Iteration Protocols: Symbol.iterator, Symbol.dispose & Explicit Resource Management (using)',
        subtitle: 'Unique Object Keys, Making Any Object Iterable & Scope-Auto-Cleanup with "using"',
        chapterId: 'ch-functional-iterators',
        level: 'Advanced',
        estimatedMinutes: 9,
        summary: 'Understand the underlying protocol that powers for...of loops, spread syntax, and destructuring: The Iterable Protocol. Implement custom [Symbol.iterator]() methods, explore unique primitive Symbols, and learn the modern "using" keyword with Symbol.dispose for automatic deterministic resource cleanup.',
        realWorldScenarioTitle: 'The Secret Passphrase & The Self-Cleaning Janitor (using)',
        realWorldScenarioDescription: 'How does JavaScript know how to loop through an Array, a Set, or a custom tree? It looks for a secret hidden door keyed by Symbol.iterator. When found, it turns the key and pulls out items via .next(). And with modern Explicit Resource Management (using file = openFile()), when execution leaves the block, JavaScript calls Symbol.dispose automatically—no more forgotten database handles or memory leaks!',
        mentalModelAnalogy: 'Symbol.iterator makes any object iterable; Symbol.dispose is an automatic exit cleaning service.',
        underTheHoodNotes: [
          'Symbols are guaranteed to be unique: Symbol("id") !== Symbol("id"). They are invisible to standard for...in loops.',
          'An iterable object returns an iterator with a `next()` method that outputs `{ value, done }`.',
          'Explicit Resource Management (the `using` keyword and Symbol.dispose) is standardized in ECMAScript to eliminate try...finally cleanup boilerplate.'
        ],
        keyTakeaways: [
          'Use Symbol.iterator to make custom data structures (LinkedLists, Trees, Range objects) directly iterable by for...of and [...spread].',
          'Use Symbol("name") for private-like properties that won`t collide with third-party libraries.',
          'Understand the `using` keyword for deterministic auto-cleanup of file handles, sockets, and database transactions.'
        ],
        codeSample: {
          title: 'Custom Range Iterable & Modern Symbol.dispose',
          description: 'Implementing Symbol.iterator and explicit resource cleanup.',
          language: 'javascript',
          code: `// ✅ 1. CUSTOM ITERABLE RANGE OBJECT:
function createRange(start, end, step = 1) {
  return {
    [Symbol.iterator]() {
      let current = start;
      return {
        next() {
          if (current <= end) {
            const val = current;
            current += step;
            return { value: val, done: false };
          }
          return { value: undefined, done: true };
        }
      };
    }
  };
}

// Now works natively with for...of and spread (...):
console.log([...createRange(1, 5)]); // [1, 2, 3, 4, 5]

// ✅ 2. MODERN EXPLICIT RESOURCE MANAGEMENT (using & Symbol.dispose):
class DatabaseSession {
  constructor(id) {
    this.id = id;
    console.log(\`Opened session \${id}\`);
  }

  [Symbol.dispose]() {
    console.log(\`⚡ Auto-closed session \${this.id}! (Memory and connection freed)\`);
  }
}

// When used with 'using', exiting the block scope auto-calls Symbol.dispose:
{
  // using session = new DatabaseSession('TX_99');
  // ... work with database ...
  // Scope exits -> Symbol.dispose runs automatically! No finally block needed!
}`
        },
        quiz: [
          {
            id: 'iter-q1',
            question: 'What method must an object implement to be compatible with JavaScript\'s `for...of` loop and spread syntax `[...obj]`?',
            options: [
              '`obj.toIterable()`',
              '`obj[Symbol.iterator]()` returning an iterator object with a `next()` method',
              '`obj.loop()`',
              '`obj.forEach()`'
            ],
            correctIndex: 1,
            explanation: 'The Iterable Protocol requires an object to have a method under the well-known Symbol [Symbol.iterator] that returns an iterator object with a `next()` method.'
          }
        ],
        badgeReward: 'Protocol Master'
      },
      {
        id: 'generators-yield-coroutines',
        title: 'Generators, yield & Asynchronous Coroutines',
        subtitle: 'Pausable Functions, Two-Way Message Passing & Lazy Infinite Sequences',
        chapterId: 'ch-functional-iterators',
        level: 'Advanced',
        estimatedMinutes: 9,
        summary: 'Standard functions run to completion; Generator functions (function*) can pause execution with `yield` and resume on demand. Discover how generators enable infinite memory-efficient sequences, two-way message passing, and understand how async/await was built on generator coroutines.',
        realWorldScenarioTitle: 'The Bookmark in a 1,000-Page Novel',
        realWorldScenarioDescription: 'Reading a regular function is like being forced to read an entire 1,000-page book in one sitting without breathing. A generator function is reading a book with a bookmark (yield). You read one chapter, place the bookmark, and close the book. Hours later, you reopen the book right where you left off, with all your thoughts and variables preserved!',
        mentalModelAnalogy: 'Generators are pausable state machines that yield values lazily on demand.',
        underTheHoodNotes: [
          'Calling a generator function does NOT execute its body; it returns a Generator Object conforming to both Iterable and Iterator protocols.',
          'Calling `gen.next(value)` can pass values BACK INTO the generator, replacing the yield expression with the argument.',
          'Generators allow computing infinite series (e.g. Fibonacci, UUID streams) with O(1) memory footprint.'
        ],
        keyTakeaways: [
          'Use generators for processing massive streams of data lazily without buffering everything into memory.',
          'Understand that async/await is syntactic sugar over generator coroutines driven by a promise runner.',
          'Use `yield*` to delegate iteration to another generator or iterable.'
        ],
        codeSample: {
          title: 'Infinite ID Generator & Two-Way Message Passing',
          description: 'Pausable execution and memory-efficient streaming.',
          language: 'javascript',
          code: `// ✅ 1. Infinite ID Generator with O(1) Memory:
function* idGenerator(prefix = 'ID') {
  let count = 1;
  while (true) {
    // Pauses and yields value to caller:
    const reset = yield \`\${prefix}_\${count++}\`;
    if (reset) count = 1; // Two-way communication!
  }
}

const ids = idGenerator('USER');
console.log(ids.next().value); // "USER_1"
console.log(ids.next().value); // "USER_2"
console.log(ids.next().value); // "USER_3"

// Send value back into generator to reset count:
ids.next(true);
console.log(ids.next().value); // "USER_1" (Reset!)`
        },
        quiz: [
          {
            id: 'gen-q1',
            question: 'What happens in memory when a generator function hits a `yield` keyword?',
            options: [
              'The function terminates and all variables are deleted',
              'The execution context is paused and its local variable state is preserved in memory until `.next()` is called again',
              'The browser freezes until a user clicks',
              'A new Web Worker is created'
            ],
            correctIndex: 1,
            explanation: 'When yield is evaluated, the generator pauses execution, outputs the yielded value, and suspends its execution context on the heap, retaining all local variables intact.'
          }
        ],
        badgeReward: 'Coroutine Crafter'
      },
      {
        id: 'functional-currying-composition',
        title: 'Functional Composition, Currying & Pipe Pipelines',
        subtitle: 'Pure Functions, Higher-Order Functions & Ramda-Style Declarative Pipelines',
        chapterId: 'ch-functional-iterators',
        level: 'Advanced',
        estimatedMinutes: 8,
        summary: 'Master functional programming architecture. Discover the mathematical beauty of Pure Functions (no side effects, deterministic output), Currying (converting fn(a, b, c) into fn(a)(b)(c)), and compose/pipe pipelines that transform data smoothly.',
        realWorldScenarioTitle: 'The Industrial Water Purification Plant',
        realWorldScenarioDescription: 'In a water purification plant, water flows through an unbroken pipe of specialized filters: SandFilter -> CarbonFilter -> UVFilter -> FluorideFilter. Each filter is pure: it takes dirty water in and outputs purified water without affecting the outside world. Functional piping does the exact same thing with your data payloads!',
        mentalModelAnalogy: 'Pipe feeds data left-to-right through a sequence of pure single-purpose functions.',
        underTheHoodNotes: [
          'Pure functions enable automatic memoization (caching output based on arguments) and safe parallelization.',
          'Currying transforms a multi-argument function into a series of unary (single-argument) functions.',
          'Pipe evaluates functions left-to-right: pipe(f, g, h)(x) = h(g(f(x))).'
        ],
        keyTakeaways: [
          'Strive for pure functions in business logic: zero global mutations, 100% predictable unit tests.',
          'Use currying to create reusable specialized utility functions.',
          'Build clean pipe pipelines to transform complex enterprise state declarations.'
        ],
        codeSample: {
          title: 'Authoring a Generic Pipe Function',
          description: 'Composing pure functions into an elegant data transformation pipe.',
          language: 'javascript',
          code: `// Generic Pipe utility (Left-to-Right composition):
const pipe = (...fns) => (initialValue) =>
  fns.reduce((acc, fn) => fn(acc), initialValue);

// Pure transformation steps:
const trimString = str => str.trim();
const normalizeEmail = str => str.toLowerCase();
const maskEmail = email => {
  const [user, domain] = email.split('@');
  return \`\${user[0]}***@\${domain}\`;
};

// Assembling the pipeline:
const sanitizeAndMaskUser = pipe(
  trimString,
  normalizeEmail,
  maskEmail
);

const rawInput = '   JavyTheSorcerer@JSVERSE.IO   ';
console.log(sanitizeAndMaskUser(rawInput)); // "j***@jsverse.io"`
        },
        quiz: [
          {
            id: 'pipe-q1',
            question: 'What defines a "Pure Function" in functional JavaScript?',
            options: [
              'A function written in TypeScript',
              'A function that given the same inputs always returns the same output and produces zero side effects (no DOM mutation, no external network calls)',
              'A function that contains no loops',
              'A function that executes in under 1 millisecond'
            ],
            correctIndex: 1,
            explanation: 'A pure function is deterministic (identical inputs always yield identical outputs) and has no observable side effects like mutating external variables or modifying global state.'
          }
        ],
        badgeReward: 'Pipeline Master'
      }
    ]
  },
  {
    id: 'ch-modules-performance',
    number: 6,
    title: 'Modules, Performance & Metaprogramming',
    subtitle: 'ESM vs CJS, Debounce/Throttle/rAF, Web Workers & Proxies',
    description: 'Engineer high-throughput, buttery-smooth web apps. Compare modern ES Modules against CommonJS, tame rapid scroll and resize events with rAF and throttling, unlock genuine multi-core multithreading with Web Workers, and intercept language mechanics with Proxy & Reflect.',
    level: 'Master',
    iconName: 'Cpu',
    color: '#FACC15',
    gradient: 'from-amber-400/20 via-yellow-400/10 to-transparent',
    topics: [
      {
        id: 'es-modules-dynamic-imports',
        title: 'ES Modules (ESM) vs CommonJS (CJS) & Dynamic Imports',
        subtitle: 'Static Analysis, Circular Dependencies, Tree-Shaking & Code Splitting',
        chapterId: 'ch-modules-performance',
        level: 'Master',
        estimatedMinutes: 8,
        summary: 'Understand the fundamental difference between dynamic CommonJS require() (Node.js legacy) and modern ES Modules (import/export). Learn how ESM`s static module structure enables build tools to perform dead-code tree-shaking, and split routes dynamically with import().',
        realWorldScenarioTitle: 'The Transparent Glass Warehouse (ESM) vs The Locked Mystery Box (CJS)',
        realWorldScenarioDescription: 'CommonJS require() is a locked wooden box: you have to run the code to find out what is inside. ES Modules (ESM) are transparent glass display cases: bundlers can see every import and export BEFORE running any code. If you import 1 function from a 500-function library, the bundler shears away the other 499 functions with Tree-Shaking!',
        mentalModelAnalogy: 'ESM imports are static and hoisted; dynamic import() loads code lazily on demand.',
        underTheHoodNotes: [
          'ESM modules are evaluated in 3 phases: Construction (parsing), Instantiation (linking memory addresses), and Evaluation (running code).',
          'ESM exports are live read-only bindings to memory addresses, unlike CommonJS which exports value copies.',
          'Dynamic `import("module")` returns a Promise, enabling route-level code splitting.'
        ],
        keyTakeaways: [
          'Always use ES Modules (`import`/`export`) for modern frontend and backend development.',
          'Leverage dynamic `import()` for lazy-loading heavy chart libraries, modals, and routes.',
          'Avoid circular dependencies to ensure clean module resolution order.'
        ],
        codeSample: {
          title: 'Static ESM vs Dynamic import() Code Splitting',
          description: 'Splitting heavy code bundles dynamically on user interaction.',
          language: 'javascript',
          code: `// 1. Static ESM Import (Parsed and linked at compile time):
import { calculateTax } from './taxCalculator.js';

// 2. Dynamic Code Splitting (Loads only when user clicks):
async function loadHeavyAnalyticsDashboard() {
  console.log('User opened dashboard. Fetching chart bundle...');

  // Browser fetches the separate chunk lazily:
  const { ChartEngine } = await import('./heavyChartLibrary.js');
  
  const chart = new ChartEngine('#canvas-root');
  chart.render([10, 45, 90, 120]);
}`
        },
        quiz: [
          {
            id: 'esm-q1',
            question: 'Why does Tree-Shaking (dead code elimination) work with ES Modules (ESM) but fail with traditional CommonJS `require()`?',
            options: [
              'Because ESM is written in binary',
              'Because ESM imports and exports are statically analyzable at compile-time without executing code, whereas `require()` is dynamic and runtime-dependent',
              'Because CommonJS only works in Google Chrome',
              'Because ESM files are smaller'
            ],
            correctIndex: 1,
            explanation: 'ESM syntax is static: import and export statements must appear at top-level. This allows build tools to build a complete dependency graph and safely eliminate unused exports before runtime.'
          }
        ],
        badgeReward: 'Module Strategist'
      },
      {
        id: 'debounce-throttle-raf',
        title: 'Performance Engineering: Debounce, Throttle & requestAnimationFrame',
        subtitle: 'Taming Rapid User Events, Frame Budgets & 120Hz Animation Smoothness',
        chapterId: 'ch-modules-performance',
        level: 'Master',
        estimatedMinutes: 9,
        summary: 'When a user scrolls or types, the browser dispatches hundreds of events per second. Learn the crucial distinction: Debounce (wait until the user stops doing something), Throttle (guarantee a maximum execution rate), and requestAnimationFrame (align animations with the display refresh rate).',
        realWorldScenarioTitle: 'The Elevator Door (Debounce) vs The Train Schedule (Throttle)',
        realWorldScenarioDescription: 'Debounce is an elevator door: every time someone presses the door button, a 3-second timer resets. The door only closes when people STOP entering. Throttle is a commuter train: it departs every 15 minutes on the dot, no matter how many people are banging on the windows. rAF is the projectionist in a cinema: projecting frames in sync with the projector bulb.',
        mentalModelAnalogy: 'Debounce waits for a pause; Throttle caps frequency; rAF synchronizes with display refresh rate.',
        underTheHoodNotes: [
          'requestAnimationFrame (rAF) callbacks run just before the browser calculates styles and layout for the next display frame (typically 16.6ms for 60Hz, 8.3ms for 120Hz).',
          'Debounce is ideal for search inputs, window resize completion, and autosave forms.',
          'Throttle is ideal for infinite scroll telemetry, mousemove game tracking, and drag-and-drop.'
        ],
        keyTakeaways: [
          'Use Debounce for search autocomplete to avoid hammering backend APIs on every keystroke.',
          'Use Throttle for scroll and resize handlers when you need regular ongoing updates.',
          'Always use requestAnimationFrame for DOM animations instead of setInterval.'
        ],
        codeSample: {
          title: 'Authoring Production Debounce & Throttle Utilities',
          description: 'High-performance rate-limiting utilities with TypeScript-level precision.',
          language: 'javascript',
          code: `// 1. DEBOUNCE (Wait until typing stops for 300ms):
function debounce(fn, delayMs = 300) {
  let timerId;
  return function (...args) {
    clearTimeout(timerId);
    timerId = setTimeout(() => fn.apply(this, args), delayMs);
  };
}

// 2. THROTTLE (Execute at most once every 200ms):
function throttle(fn, intervalMs = 200) {
  let lastTime = 0;
  return function (...args) {
    const now = Date.now();
    if (now - lastTime >= intervalMs) {
      lastTime = now;
      fn.apply(this, args);
    }
  };
}

// Usage in web applications:
const handleSearchQuery = debounce(query => {
  console.log('Sending search request for:', query);
}, 300);`
        },
        quiz: [
          {
            id: 'perf-q1',
            question: 'When should an engineer choose Debounce over Throttle?',
            options: [
              'When you want a function to run at a continuous fixed frequency',
              'When you only want the function to execute AFTER the user has stopped triggering events for a specified quiet period (e.g. typing a search query)',
              'When animating 3D WebGL models',
              'When downloading video files'
            ],
            correctIndex: 1,
            explanation: 'Debounce delays execution until a certain amount of time has elapsed since the last time the event was triggered. It is ideal for autocomplete search bars where you only want to query the API once the user stops typing.'
          }
        ],
        badgeReward: 'Velocity Engineer'
      },
      {
        id: 'web-workers-multithreading',
        title: 'Multithreading with Web Workers & SharedArrayBuffer',
        subtitle: 'Offloading Heavy Computations, Structured Clone Messaging & Atomics',
        chapterId: 'ch-modules-performance',
        level: 'Master',
        estimatedMinutes: 9,
        summary: 'Escape single-threaded limitations! Web Workers run JavaScript on genuine operating system background threads with their own Call Stack and Event Loop. Discover message-passing via postMessage (structured clone), and zero-latency shared memory with SharedArrayBuffer and Atomics.',
        realWorldScenarioTitle: 'The Restaurant Manager & The Dedicated Math Warehouse',
        realWorldScenarioDescription: 'If the restaurant cashier (main thread) attempts to calculate a 10,000,000-cell financial spreadsheet, the line freezes and customers riot (UI freezes at 0 FPS). Instead, the cashier delegates the calculation to a remote accounting warehouse (Web Worker). The worker crunches numbers on a separate CPU core and posts the answer back when finished, leaving the cashier free to serve customers with silky 120 FPS responsiveness.',
        mentalModelAnalogy: 'Web Workers give your web application true multi-core parallel computing.',
        underTheHoodNotes: [
          'Web Workers have NO access to the DOM, window, or document (prevents race conditions and UI deadlocks).',
          'Data sent via postMessage() is cloned using the Structured Clone Algorithm unless explicitly transferred.',
          'Transferable objects (like ArrayBuffer) transfer ownership instantly with zero copying overhead.'
        ],
        keyTakeaways: [
          'Move heavy CPU tasks (image filtering, crypto hashing, CSV parsing, physics engines) to Web Workers.',
          'Use Transferable Objects for zero-copy memory handover between threads.',
          'Use SharedArrayBuffer + Atomics when building high-performance multithreaded WASM engines.'
        ],
        codeSample: {
          title: 'Spawning a Web Worker & Zero-Copy Transferable',
          description: 'Running CPU-heavy cryptography on an isolated background thread.',
          language: 'javascript',
          code: `// --- In Main Thread (App.js) ---
const worker = new Worker(new URL('./cryptoWorker.js', import.meta.url), {
  type: 'module'
});

// Prepare 16MB of binary data:
const largeBuffer = new ArrayBuffer(16 * 1024 * 1024);

// Send to worker using Transferable (0ms transfer, zero copying!):
worker.postMessage({ buffer: largeBuffer }, [largeBuffer]);
console.log('Buffer transferred. Main thread byteLength:', largeBuffer.byteLength); // 0!

worker.onmessage = (event) => {
  console.log('Result from background thread:', event.data.hash);
};

// --- In Worker Thread (cryptoWorker.js) ---
// self.onmessage = (e) => {
//   const computedHash = heavyHashAlgorithm(e.data.buffer);
//   self.postMessage({ hash: computedHash });
// };`
        },
        quiz: [
          {
            id: 'worker-q1',
            question: 'Can code running inside a standard Web Worker directly manipulate `document.getElementById(...)`?',
            options: [
              'Yes, with full access',
              'No, Web Workers run in an isolated thread context without access to the DOM or window object',
              'Yes, but only if declared as an async function',
              'Only in Google Chrome'
            ],
            correctIndex: 1,
            explanation: 'Web Workers run in a separate global scope (DedicatedWorkerGlobalScope) without access to the DOM or window object, preventing race conditions on the UI tree.'
          }
        ],
        badgeReward: 'Multithread Sorcerer'
      },
      {
        id: 'proxies-reflect-metaprogramming',
        title: 'Metaprogramming: Proxy & Reflect Architecture',
        subtitle: 'Trapping Object Getters/Setters, Reactive State Engines & Validation Guards',
        chapterId: 'ch-modules-performance',
        level: 'Master',
        estimatedMinutes: 9,
        summary: 'Step behind the curtain of the JavaScript language. Proxies allow you to intercept fundamental language operations (reading properties, writing values, function calls, deletion). Discover how Vue 3, MobX, and modern reactive libraries use Proxies and Reflect to track dependencies and trigger automatic UI re-renders.',
        realWorldScenarioTitle: 'The VIP Personal Assistant & The Transparent Mirror',
        realWorldScenarioDescription: 'A Proxy is like a hyper-vigilant personal assistant standing in front of a celebrity. Anyone who wants to speak to the celebrity (read a property) or give them a gift (set a value) must go through the assistant first. The assistant validates the input, logs the interaction, notifies the security team (triggers a re-render), and then hands it to the celebrity via Reflect.',
        mentalModelAnalogy: 'Proxy intercepts object operations; Reflect provides default implementations to forward them safely.',
        underTheHoodNotes: [
          'Proxy traps include get, set, has, deleteProperty, apply, construct, and getPrototypeOf.',
          'Always pair Proxy handlers with Reflect methods to maintain consistent receiver binding and return booleans.',
          'Proxies wrap objects: target !== proxy. Strict equality checks against the raw target will fail.'
        ],
        keyTakeaways: [
          'Use Proxies for reactive state management, schema validation, and logging wrappers.',
          'Always use `Reflect.set()` inside set traps and return its boolean result to comply with strict mode.',
          'Use Proxy.revocable() when you need to permanently revoke access to an object after an operation.'
        ],
        codeSample: {
          title: 'Building a Micro-Reactive State Engine with Proxy & Reflect',
          description: 'How modern UI frameworks detect state changes automatically.',
          language: 'javascript',
          code: `function createReactiveStore(initialState, onStateChange) {
  return new Proxy(initialState, {
    get(target, property, receiver) {
      console.log(\`[Track] Read access on: \${String(property)}\`);
      return Reflect.get(target, property, receiver);
    },
    set(target, property, value, receiver) {
      const oldValue = target[property];
      // Forward update via Reflect:
      const success = Reflect.set(target, property, value, receiver);
      
      if (success && oldValue !== value) {
        console.log(\`[Trigger] \${String(property)} changed from \${oldValue} -> \${value}\`);
        onStateChange(property, value); // Auto-re-render UI!
      }
      return success;
    }
  });
}

const store = createReactiveStore({ mana: 100 }, (prop, val) => {
  console.log(\`UI re-rendered: \${prop} is now \${val}!\`);
});

store.mana = 85; // Intercepted, logged, and triggered re-render!`
        },
        quiz: [
          {
            id: 'proxy-q1',
            question: 'Why should developers use `Reflect.set(target, prop, val, receiver)` inside a Proxy `set` trap rather than writing `target[prop] = val`?',
            options: [
              'Because Reflect is 100 times faster than bracket assignment',
              'Because Reflect correctly handles prototypes, maintains the proper `this` context with getters/setters, and returns a boolean success status',
              'Because bracket notation is deprecated in ES2026',
              'Because Reflect converts all values into Promises'
            ],
            correctIndex: 1,
            explanation: 'Reflect methods mirror internal engine operations accurately, passing the receiver to ensure that custom setters in the prototype chain bind the correct `this`, and returning a boolean as required by Proxy traps.'
          }
        ],
        badgeReward: 'Metaprogramming Wizard'
      }
    ]
  },
  {
    id: 'ch-security-modern-enterprise',
    number: 7,
    title: 'Security, Modern APIs & Production Engineering',
    subtitle: 'Prototype Pollution, StructuredClone, RegExp /v flag, Temporal API & Bundlers',
    description: 'The pinnacle of JavaScript engineering. Safeguard applications against XSS and Prototype Pollution, handle binary and circular data with structuredClone, master the RegExp /v flag, transition to the modern Temporal API, and master production bundling architecture.',
    level: 'Master',
    iconName: 'Shield',
    color: '#F59E0B',
    gradient: 'from-amber-500/20 via-yellow-500/10 to-transparent',
    topics: [
      {
        id: 'js-security-xss-pollution',
        title: 'JavaScript Security: XSS Defenses & Prototype Pollution',
        subtitle: 'Object.freeze(), Object.create(null), Deep Sanitization & CSP Defenses',
        chapterId: 'ch-security-modern-enterprise',
        level: 'Master',
        estimatedMinutes: 9,
        summary: 'JavaScript`s dynamic nature creates unique security threats. Master defenses against Cross-Site Scripting (XSS) and Prototype Pollution—where attackers inject malicious properties into Object.prototype to hijack admin privileges. Master Object.create(null), Object.freeze(), and the Sanitizer API.',
        realWorldScenarioTitle: 'The Poisoned Municipal Water Reservoir (Prototype Pollution)',
        realWorldScenarioDescription: 'If an attacker walks into your house and changes your refrigerator, only you are affected. But Prototype Pollution is pouring poison into the city`s central water reservoir (Object.prototype). Because nearly every object in JavaScript inherits from Object.prototype, every single object in your application suddenly inherits malicious properties like isAdmin: true!',
        mentalModelAnalogy: 'Never parse unvalidated JSON keys like __proto__ or constructor.prototype into object trees.',
        underTheHoodNotes: [
          'Prototype pollution occurs when merging objects recursively without validating keys like `__proto__` and `constructor`.',
          'Object.create(null) creates an object with NO prototype link at all, immune to prototype pollution.',
          'Modern browsers are standardizing the native HTML Sanitizer API to eliminate dangerous innerHTML injection.'
        ],
        keyTakeaways: [
          'Use `Object.create(null)` or modern `Map` for key-value dictionary caches.',
          'Block `__proto__`, `constructor`, and `prototype` keys during deep merge operations.',
          'Never inject raw user input into `innerHTML`; use `textContent` or the Sanitizer API.'
        ],
        codeSample: {
          title: 'Defending Against Prototype Pollution & Safe Dictionaries',
          description: 'Hardening recursive object merges against __proto__ attacks.',
          language: 'javascript',
          code: `// ❌ THE DANGEROUS RECURSIVE MERGE VULNERABILITY:
function vulnerableMerge(target, source) {
  for (const key in source) {
    // If source has key "__proto__", it pollutes the global Object prototype!
    if (typeof source[key] === 'object') {
      target[key] = vulnerableMerge(target[key] || {}, source[key]);
    } else {
      target[key] = source[key];
    }
  }
  return target;
}

// ✅ THE HARDENED SECURE WAY (Guard forbidden prototype keys):
function safeDeepMerge(target, source) {
  for (const key of Object.keys(source)) {
    // Block prototype pollution attack vectors:
    if (key === '__proto__' || key === 'constructor' || key === 'prototype') {
      continue; // Skip dangerous keys!
    }
    if (source[key] && typeof source[key] === 'object') {
      target[key] = safeDeepMerge(target[key] || {}, source[key]);
    } else {
      target[key] = source[key];
    }
  }
  return target;
}

// ✅ IMMUNE DICTIONARY (Zero prototype inheritance):
const safeDict = Object.create(null);
console.log(safeDict.__proto__); // undefined! Completely immune!`
        },
        quiz: [
          {
            id: 'sec-q1',
            question: 'Why does creating a dictionary with `Object.create(null)` protect it against Prototype Pollution attacks?',
            options: [
              'Because null objects are stored in encrypted RAM',
              'Because the object has no [[Prototype]] link whatsoever, meaning it cannot inherit or reflect polluted properties from Object.prototype',
              'Because it automatically deletes all string keys',
              'Because it requires an SSL certificate'
            ],
            correctIndex: 1,
            explanation: 'An object created with Object.create(null) has no prototype chain. It does not inherit from Object.prototype, making it immune to prototype pollution traversal.'
          }
        ],
        badgeReward: 'Security Sentinel'
      },
      {
        id: 'structured-clone-typedarrays',
        title: 'Structured Cloning, TypedArrays & Binary Data',
        subtitle: 'Handling ArrayBuffers, Blobs, Circular References & Zero-Copy Transferables',
        chapterId: 'ch-security-modern-enterprise',
        level: 'Master',
        estimatedMinutes: 8,
        summary: 'Leave JSON.parse(JSON.stringify(obj)) in the past! Master structuredClone(): the standardized native deep-cloning API that correctly clones Dates, Sets, Maps, RegExp, and circular references. Master raw memory manipulation with TypedArrays (Uint8Array, Float64Array) and ArrayBuffers.',
        realWorldScenarioTitle: 'The 3D Holographic Molecular Teleporter',
        realWorldScenarioDescription: 'Using JSON.stringify to clone an object is like trying to photocopy a living plant—the flowers get flattened, the dates turn to strings, and if a vine wraps back around itself (circular reference), the photocopier catches fire with a TypeError! structuredClone() is a molecular teleporter: it preserves every type and safely handles circular references.',
        mentalModelAnalogy: 'structuredClone() provides native standardized deep copying without JSON serialization bugs.',
        underTheHoodNotes: [
          'JSON.stringify loses Dates (converts to string), Maps/Sets (converts to empty objects), and throws on circular references.',
          'structuredClone() is built into both the Web Platform (HTML standard) and Node.js.',
          'TypedArrays provide high-performance, fixed-length views into raw binary ArrayBuffers.'
        ],
        keyTakeaways: [
          'Always use `structuredClone(obj)` for deep copies instead of JSON serialization hacks.',
          'Use TypedArrays (e.g. Uint8Array) for processing binary image data, cryptography, and WebAssembly interop.',
          'Remember that functions and DOM nodes CANNOT be cloned by structuredClone.'
        ],
        codeSample: {
          title: 'Deep Cloning Complex Objects with structuredClone',
          description: 'Cloning circular references, Maps, Sets, and Dates cleanly.',
          language: 'javascript',
          code: `const complexEnterpriseState = {
  sessionDate: new Date('2026-11-20'),
  roles: new Set(['Admin', 'Architect']),
  cache: new Map([['key1', { value: 42 }]]),
  nested: { count: 10 }
};

// Create a circular reference:
complexEnterpriseState.self = complexEnterpriseState;

// ❌ JSON serialization will explode:
// JSON.parse(JSON.stringify(complexEnterpriseState)); // 💥 TypeError: Converting circular structure to JSON!

// ✅ THE MODERN STANDARDIZED WAY:
const clonedState = structuredClone(complexEnterpriseState);

console.log('Date preserved:', clonedState.sessionDate instanceof Date); // true!
console.log('Set preserved:', clonedState.roles.has('Admin'));            // true!
console.log('Circular reference handled:', clonedState.self === clonedState); // true!
console.log('Deep copy confirmed:', clonedState.nested !== complexEnterpriseState.nested); // true!`
        },
        quiz: [
          {
            id: 'sc-q1',
            question: 'Which of the following is true regarding `structuredClone()` compared to `JSON.parse(JSON.stringify())`?',
            options: [
              'structuredClone() supports Maps, Sets, Dates, and circular references; JSON.stringify() fails or corrupts them',
              'structuredClone() only works in Internet Explorer',
              'structuredClone() mutates the original object',
              'JSON.stringify() is always 10 times faster'
            ],
            correctIndex: 0,
            explanation: 'structuredClone() correctly preserves complex types (Date, Map, Set, RegExp, ArrayBuffer) and cleanly handles circular references, all of which fail with JSON serialization.'
          }
        ],
        badgeReward: 'Cloning Master'
      },
      {
        id: 'modern-regexp-superpowers',
        title: 'Modern RegExp Superpowers: Lookbehinds, Named Groups & the /v Flag',
        subtitle: 'Complex Regex Parsing, Unicode Properties & Set Operations',
        chapterId: 'ch-security-modern-enterprise',
        level: 'Master',
        estimatedMinutes: 8,
        summary: 'Elevate your regular expressions to master status. Harness Positive and Negative Lookbehinds (?<= and ?<!), Named Capture Groups (?<name>), the /d flag for match indices, and the modern /v flag (RegExp v flag) for advanced Unicode string properties and set intersections.',
        realWorldScenarioTitle: 'The Airport X-Ray Luggage Scanner with Named Target Bins',
        realWorldScenarioDescription: 'Old regular expressions were like dumping an entire suitcase onto a table and counting item indexes (match[1], match[2]). Modern RegExp gives you named bins: groups.areaCode, groups.phoneNumber. And with lookbehinds, you can find prices that are preceded by a dollar sign without capturing the dollar sign itself!',
        mentalModelAnalogy: 'Lookbehinds check context without consuming characters; named groups make regex self-documenting.',
        underTheHoodNotes: [
          'Lookbehinds evaluate backwards in text: `(?<=\\$)\\d+` matches digits that have a dollar sign before them.',
          'Named capture groups populate the `match.groups` object with descriptive identifier keys.',
          'The `/v` flag (Unicode Sets) allows set operations like `[\\p{Script=Greek}--[α-γ]]`.'
        ],
        keyTakeaways: [
          'Use named capture groups `(?<name>...)` to make enterprise regular expressions readable and maintainable.',
          'Use lookbehinds to match patterns based on preceding characters without including them in the match.',
          'Use the `/v` flag when processing international characters and emojis.'
        ],
        codeSample: {
          title: 'Named Capture Groups & Lookbehinds in Action',
          description: 'Extracting structured data from currency strings and log formats.',
          language: 'javascript',
          code: `// 1. Positive Lookbehind: Match digits preceded by '$':
const priceRegex = /(?<=\\$)\\d+(\\.\\d{2})?/;
const text = 'The masterclass costs $199.99 today.';
const priceMatch = text.match(priceRegex);
console.log('Price extracted:', priceMatch[0]); // "199.99" (Dollar sign excluded!)

// 2. Named Capture Groups:
const logRegex = /\\[(?<level>INFO|WARN|ERROR)\\]\\s(?<message>.*)/;
const logEntry = '[ERROR] Database connection lost on port 5432';

const { groups: { level, message } = {} } = logEntry.match(logRegex) || {};
console.log(\`Log Level: \${level} | Message: \${message}\`);`
        },
        quiz: [
          {
            id: 'reg-q1',
            question: 'What does the Positive Lookbehind syntax `(?<=\\€)\\d+` accomplish?',
            options: [
              'It matches a Euro symbol followed by digits, capturing both',
              'It matches digits only if they are preceded by a Euro symbol, without including the Euro symbol in the matched string',
              'It matches the Euro symbol only at the end of a line',
              'It throws a syntax error'
            ],
            correctIndex: 1,
            explanation: 'Positive lookbehind (?<=...) asserts that what immediately precedes the current position matches the pattern, without consuming or capturing those preceding characters.'
          }
        ],
        badgeReward: 'RegExp Sorcerer'
      },
      {
        id: 'temporal-api-baseline',
        title: 'The ECMAScript Temporal API: The Modern Date Successor',
        subtitle: 'Timezone-Aware, Nano-Precision, Immutable Date Math without Moment.js',
        chapterId: 'ch-security-modern-enterprise',
        level: 'Master',
        estimatedMinutes: 9,
        summary: 'For 30 years, JavaScript`s `Date` object was a known nightmare: mutable, broken month 0-indexing, Daylight Savings Time bugs, and poor timezone math. Enter the modern ECMAScript Temporal API: an immutable, timezone-aware, nanosecond-precision platform standard.',
        realWorldScenarioTitle: 'The Atomic Clock Network & The Timezone Teleporter',
        realWorldScenarioDescription: 'Legacy Date was like a clock whose minute hand you accidentally moved whenever you looked at it (mutability). If you scheduled a meeting across timezones, daylight savings time silently shifted your appointment. The Temporal API is an atomic clock: completely immutable, explicitly distinguishing between wall-clock calendar dates (PlainDate) and exact universal moments (ZonedDateTime).',
        mentalModelAnalogy: 'Temporal replaces mutable Date with distinct immutable types for exact moments, plain dates, and durations.',
        underTheHoodNotes: [
          'Temporal.Now.instant() gives the current exact UTC moment with nanosecond precision.',
          'Temporal.PlainDate represents a calendar date (year, month, day) with NO timezone or time of day attached.',
          'Temporal objects are 100% immutable: calling .add({ days: 1 }) returns a new Temporal instance.'
        ],
        keyTakeaways: [
          'Migrate from legacy `new Date()` and bloated external libraries (Moment.js) to the native Temporal API.',
          'Use `Temporal.PlainDate` for birthdays and calendar appointments that don`t change with timezone.',
          'Use `Temporal.ZonedDateTime` for global events and flight departures.'
        ],
        codeSample: {
          title: 'Modern Date Math with the Temporal API',
          description: 'Immutable, timezone-safe date calculations.',
          language: 'javascript',
          code: `// ✅ 1. Current Instant (UTC):
// const now = Temporal.Now.instant();

// ✅ 2. Working with Plain Dates (No timezone shift bugs!):
// const launchDate = Temporal.PlainDate.from('2026-11-20');
// const nextWeek = launchDate.add({ days: 7 });
// console.log('Launch:', launchDate.toString()); // "2026-11-20" (Unchanged!)
// console.log('Next Week:', nextWeek.toString()); // "2026-11-27"

// ✅ 3. Timezone Conversions:
// const tokyoTime = now.toZonedDateTimeISO('Asia/Tokyo');
// console.log('Tokyo Time:', tokyoTime.toString());

// ✅ 4. Duration Calculations:
// const diff = nextWeek.since(launchDate);
// console.log('Days between:', diff.total({ unit: 'days' })); // 7`
        },
        quiz: [
          {
            id: 'temp-q1',
            question: 'Why is the Temporal API designed with immutable instances rather than mutating methods like `date.setMonth()`?',
            options: [
              'Because mutability causes silent side effects and race conditions when dates are passed between functions or shared in state',
              'Because immutable dates take less memory',
              'Because Temporal only works in read-only mode',
              'Because browsers cannot compile mutable objects'
            ],
            correctIndex: 0,
            explanation: 'Legacy Date methods like setMonth() mutate the object in place, causing difficult bugs when objects are passed between functions. Temporal objects are immutable: every operation returns a fresh instance.'
          }
        ],
        badgeReward: 'Temporal Architect'
      },
      {
        id: 'production-bundling-tooling',
        title: 'Production Bundlers & Modern Tooling Ecosystem',
        subtitle: 'Vite, Rollup, esbuild, SWC, Source Maps & Tree-Shaking Optimization',
        chapterId: 'ch-security-modern-enterprise',
        level: 'Master',
        estimatedMinutes: 9,
        summary: 'How does enterprise JavaScript make it from your IDE to millions of users? Master modern build architecture: Vite`s unbundled native ESM dev server, esbuild/SWC native Rust/Go compilation, Rollup production chunking, and source map debugging.',
        realWorldScenarioTitle: 'The High-Speed Conveyor Assembly & Shipping Port',
        realWorldScenarioDescription: 'During development, waiting 30 seconds for Webpack to re-bundle code on every save killed developer productivity. Modern tools like Vite leave your code unbundled in development, letting the browser fetch native ES modules in 10 milliseconds. For production, Rollup bundles, minifies, and splits code into optimized chunks ready for global CDN delivery.',
        mentalModelAnalogy: 'Vite provides instant 0ms dev server startup; production bundlers package optimized chunks for clients.',
        underTheHoodNotes: [
          'Vite pre-bundles dependencies with esbuild (written in Go, 10x-100x faster than JavaScript-based compilers).',
          'Code splitting generates separate chunk files that are fetched only when the corresponding route is requested.',
          'Source maps map minified, compiled production code back to your original TypeScript/ES source lines in DevTools.'
        ],
        keyTakeaways: [
          'Use Vite for instant Hot Module Replacement (HMR) and sub-second feedback loops.',
          'Analyze bundle size using tools like `rollup-plugin-visualizer` to prevent bundle bloat.',
          'Ensure production source maps are uploaded to private error trackers (Sentry) rather than exposed publicly.'
        ],
        codeSample: {
          title: 'Configuring an Enterprise Vite & Rollup Pipeline',
          description: 'Production code splitting and manual chunking configuration.',
          language: 'javascript',
          code: `// vite.config.js (Production Chunk Splitting Architecture):
import { defineConfig } from 'vite';

export default defineConfig({
  build: {
    target: 'es2022', // Modern baseline target
    sourcemap: true,
    rollupOptions: {
      output: {
        // Separate third-party vendor code into cached long-lived chunk:
        manualChunks(id) {
          if (id.includes('node_modules')) {
            return 'vendor';
          }
        }
      }
    }
  }
});`
        },
        quiz: [
          {
            id: 'tool-q1',
            question: 'Why is Vite\'s development server significantly faster than legacy Webpack dev servers?',
            options: [
              'Vite runs directly on the GPU',
              'Vite serves source code over native browser ES Modules (ESM) without bundling, and pre-bundles dependencies with high-speed Go-based esbuild',
              'Vite disables all JavaScript syntax validation',
              'Vite only works for HTML files'
            ],
            correctIndex: 1,
            explanation: 'Vite serves source code over native ESM, eliminating the need to bundle the entire project on server start. Dependencies are pre-bundled using esbuild (written in Go), providing 10x-100x faster startup times.'
          }
        ],
        badgeReward: 'Master Builder'
      }
    ]
  }
];
