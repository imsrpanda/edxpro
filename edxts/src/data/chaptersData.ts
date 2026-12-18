import { Chapter } from '../types';

export const chapters: Chapter[] = [
  // CHAPTER 1
  {
    id: 'ch-foundations',
    number: 1,
    title: 'TypeScript Foundations & Mental Model',
    subtitle: 'From JavaScript chaos to static type contracts without runtime overhead',
    description: 'Understand how the TypeScript compiler (tsc) erases types at build time, structural typing mechanics, primitive types, and the safety spectrum (any vs unknown vs never).',
    level: 'Beginner',
    iconName: 'ShieldCheck',
    color: 'from-blue-500 to-indigo-600',
    gradient: 'from-blue-500/20 via-indigo-500/10 to-transparent',
    topics: [
      {
        id: 'static-vs-dynamic-tsc',
        title: 'Static Typing vs. Dynamic JS: The TypeScript Compiler & Erased Syntax',
        subtitle: 'The Blueprint Architect: Why TypeScript operates exclusively at design time',
        chapterId: 'ch-foundations',
        level: 'Beginner',
        estimatedMinutes: 8,
        summary: 'TypeScript is a typed superset of JavaScript that compiles down to clean, idiomatic JavaScript. All types, interfaces, and annotations are completely erased during compilation, resulting in zero runtime performance penalty.',
        realWorldScenarioTitle: 'Preventing the Billion-Dollar Cannot read properties of undefined',
        realWorldScenarioDescription: 'In production e-commerce checkouts, a typo in user.adress instead of user.address causes millions in lost carts. TypeScript flags the missing property at the exact keystroke before code ever hits staging.',
        mentalModelAnalogy: 'Think of TypeScript like shipping labels pasted on cardboard boxes in an automated warehouse. Inside the warehouse (development & compile time), barcode scanners inspect every label to verify weight, destination, and fragile contents before anything ships. But right before the trucks leave the warehouse, the labels are cleanly peeled off (Erased Syntax). The delivery truck on the highway (the browser or Node.js) only transports plain JavaScript boxes—meaning zero runtime weight or performance penalty!',
        underTheHoodNotes: [
          'The Warehouse Rule (Erased Syntax): All types, interfaces, and type annotations are completely removed by tsc, leaving clean, native JavaScript.',
          'Types do not exist at runtime: typeof person at runtime returns "object", not your custom Person interface.',
          'TypeScript catches bugs at compile time (design-time feedback loop) without injecting runtime overhead.'
        ],
        keyTakeaways: [
          'All types are completely erased upon compilation (Zero Runtime Overhead).',
          'TypeScript catches bugs at compile time (design-time feedback loop).',
          'tsc can emit ES5 up to the newest ESNext depending on your target configuration.'
        ],
        codeSample: {
          title: 'Compile-Time Contract vs. Emitted JavaScript',
          description: 'Demonstrating type annotation erasure during compilation',
          language: 'typescript',
          code: `// --- 1. Authoring in TypeScript (.ts) ---
interface UserProfile {
  id: string;
  name: string;
  email: string;
  role: 'admin' | 'editor' | 'viewer';
}

function formatGreeting(user: UserProfile): string {
  return \`Welcome back, \${user.name} (\${user.role.toUpperCase()})\`;
}

// Caught at compile-time: Property 'role' is missing!
// formatGreeting({ id: '1', name: 'Dev', email: 'dev@test.com' });

// --- 2. What tsc actually emits to JavaScript (.js) ---
// Notice: UserProfile interface and all type annotations vanish!
function formatGreeting(user) {
  return \`Welcome back, \${user.name} (\${user.role.toUpperCase()})\`;
}`
        },
        quiz: [
          {
            id: 'q1',
            question: 'What happens to TypeScript type annotations and interfaces when compiled with tsc?',
            options: [
              'They are converted into runtime Object.freeze() validation checks',
              'They are completely erased, leaving clean plain JavaScript',
              'They are embedded into JSON metadata bundles inside window.__TS_TYPES__',
              'They are retained only if running in development mode'
            ],
            correctIndex: 1,
            explanation: 'TypeScript types are purely compile-time constructs. Through type erasure, all type annotations, interfaces, and type aliases are removed during the emit step.'
          },
          {
            id: 'q2',
            question: 'Does TypeScript add performance overhead to your application when executing in the browser or Node.js?',
            options: [
              'Yes, approximately 10-15% slower due to type-assertion wrappers',
              'No, because the browser or runtime only executes the emitted plain JavaScript',
              'Only when using async/await functions and Generics',
              'Yes, but only on mobile browsers'
            ],
            correctIndex: 1,
            explanation: 'Because types are erased before execution, the JavaScript engine runs bare native JS with 0% runtime type overhead.'
          }
        ],
        badgeReward: 'TS Architect Badge'
      },
      {
        id: 'primitives-literals-inference',
        title: 'Primitive Types, Literal Types & Type Inference',
        subtitle: 'Letting the compiler work for you without redundant annotations',
        chapterId: 'ch-foundations',
        level: 'Beginner',
        estimatedMinutes: 7,
        summary: 'TypeScript includes core primitives (string, number, boolean, bigint, symbol) and supports exact Literal Types. Through smart Type Inference, TypeScript automatically deduces types from initial values without manual clutter.',
        realWorldScenarioTitle: 'Precise State Machine Indicators',
        realWorldScenarioDescription: 'An HTTP client status must only be "idle", "loading", "success", or "error". Instead of typing status: string which allows typos like "lodding", Literal Types guarantee exact string safety.',
        mentalModelAnalogy: 'Think of type inference like automatic transmission in a modern sports car. You don’t need to manually announce gear shifts (let x: number = 42); the transmission senses the throttle and shifts for you (let x = 42).',
        underTheHoodNotes: [
          'Variable declaration with let infers a widened primitive (e.g., let x = "open" has type string).',
          'Variable declaration with const infers an exact literal type (e.g., const x = "open" has type "open").',
          'The "as const" assertion freezes objects and arrays into deep readonly literal types.'
        ],
        keyTakeaways: [
          'Prefer type inference when initializing variables with unambiguous values.',
          'Use Literal Types to represent finite states instead of wide primitive strings or numbers.',
          'Use "as const" to prevent literal widening on configuration constants.'
        ],
        codeSample: {
          title: 'Type Inference vs. Explicit Literal Types',
          description: 'Comparing primitive widening with const literals',
          language: 'typescript',
          code: `// Inferred as 'string' because 'let' can be reassigned
let environment = 'development';
environment = 'staging'; // Valid
environment = 'invalid_env'; // Still valid string!

// Exact Literal Type: can only ever be 'production'
const lockedEnv = 'production'; // Type is exact: 'production'

// Strict Status Union
type NetworkStatus = 'idle' | 'pending' | 'resolved' | 'rejected';

let currentStatus: NetworkStatus = 'idle';
currentStatus = 'pending'; // OK
// Error: Type '"loading"' is not assignable to type 'NetworkStatus'.
// currentStatus = 'loading'; 

// Deep const assertion
const APP_CONFIG = {
  port: 8080,
  host: '127.0.0.1',
  environment: 'production'
} as const; // port: 8080, host: '127.0.0.1', readonly properties`
        },
        quiz: [
          {
            id: 'q1',
            question: 'What is the inferred type of: const maxRetries = 3; ?',
            options: [
              'number',
              '3 (Literal Type)',
              'any',
              'readonly number'
            ],
            correctIndex: 1,
            explanation: 'Because maxRetries is declared with const and never reassigned, TypeScript infers its most specific literal type: 3.'
          }
        ],
        badgeReward: 'Literal Typing Badge'
      },
      {
        id: 'any-unknown-never-void',
        title: 'The Safety Spectrum: any vs. unknown vs. never vs. void',
        subtitle: 'The Black Hole, The Sealed Vault, and The Impossibility Zone',
        chapterId: 'ch-foundations',
        level: 'Beginner',
        estimatedMinutes: 9,
        summary: 'Mastering the top types (any and unknown) and bottom type (never). While any completely disables the compiler, unknown forces safe narrowing, and never guarantees code paths cannot be reached.',
        realWorldScenarioTitle: 'Handling Untrusted External API Responses',
        realWorldScenarioDescription: 'Parsing JSON from a third-party webhook. Typing it as any allows dangerous typos that crash production. Typing it as unknown forces developers to write zod/type-guard checks before accessing properties.',
        mentalModelAnalogy: 'any is a hazardous backdoor bypass with security disabled. unknown is a sealed customs container: you cannot open or touch anything inside until customs inspects and verifies its contents. never is a mathematical black hole: no value can ever enter.',
        underTheHoodNotes: [
          'any is both a top type and bottom type: it turns off all type checking on that value.',
          'unknown is the type-safe top type: you cannot read properties or invoke functions on it without narrowing.',
          'never represents values that never occur, such as functions that always throw or infinite loops.'
        ],
        keyTakeaways: [
          'Never use any when parsing untrusted external inputs; use unknown instead.',
          'unknown requires a typeof, instanceof, or custom type guard before property access.',
          'void indicates a function returns undefined; never indicates a function never finishes.'
        ],
        codeSample: {
          title: 'Safe Parsing: unknown vs. any',
          description: 'Safely inspecting unvalidated data structures',
          language: 'typescript',
          code: `// ❌ DANGEROUS: 'any' allows anything and fails at runtime
function unsafeParse(json: string): any {
  return JSON.parse(json);
}
const data = unsafeParse('{"name": "Alice"}');
// Compiles with 0 warnings, but crashes with TypeError at runtime!
// console.log(data.profile.avatar.url); 

// ✅ SAFE: 'unknown' forces you to check before you leap
function safeParse(json: string): unknown {
  return JSON.parse(json);
}
const payload = safeParse('{"username": "bob"}');

// Compile Error: Object is of type 'unknown'.
// console.log(payload.username);

// Type Narrowing before access:
if (payload !== null && typeof payload === 'object' && 'username' in payload) {
  console.log((payload as { username: string }).username); // Safe!
}

// The 'never' type: Functions that never return normally
function fail(message: string): never {
  throw new Error(\`Fatal Application Error: \${message}\`);
}`
        },
        quiz: [
          {
            id: 'q1',
            question: 'Why is unknown preferred over any for representing arbitrary data (like JSON.parse)?',
            options: [
              'unknown runs 2x faster in the V8 engine',
              'unknown forces the developer to narrow or type-check the value before using it',
              'unknown automatically converts strings to numbers',
              'any is deprecated in TypeScript 5'
            ],
            correctIndex: 1,
            explanation: 'unknown is type-safe: TypeScript prevents you from calling methods or accessing properties on an unknown value until you verify its shape.'
          }
        ],
        badgeReward: 'Type Safety Guardian'
      },
      {
        id: 'structural-typing-excess-checks',
        title: 'Structural Typing (Duck Typing) & Excess Property Checks',
        subtitle: 'If it walks and quacks like a duck, TypeScript considers it a duck',
        chapterId: 'ch-foundations',
        level: 'Beginner',
        estimatedMinutes: 8,
        summary: 'TypeScript utilizes a Structural Type System rather than a nominal one. Types are compatible if their members are compatible. Additionally, TypeScript performs Excess Property Checking on direct object literals to catch typos.',
        realWorldScenarioTitle: 'Swapping Database ORM Models with Lightweight DTOs',
        realWorldScenarioDescription: 'A function requires { id: string; name: string }. It accepts a heavy Prisma User record or a bare UI mock without needing explicit class inheritance or casting.',
        mentalModelAnalogy: 'Think of structural typing like an electrical socket. The socket doesn’t care if your appliance was manufactured in Japan, Germany, or the US—as long as the prongs have the exact expected shape and spacing, electricity flows.',
        underTheHoodNotes: [
          'Nominal typing (Java, C#) checks: "Does this object declare class User?".',
          'Structural typing (TypeScript) checks: "Does this object possess the required properties of User?".',
          'Excess property checks trigger ONLY on direct object literals assigned to a typed target to prevent accidental typos.'
        ],
        keyTakeaways: [
          'TypeScript compares shapes (properties and types), not class names or declarations.',
          'Objects with extra fields can still satisfy an interface if passed via a variable reference.',
          'Direct object literals undergo strict excess property checks to protect against mistyped field names.'
        ],
        codeSample: {
          title: 'Structural Compatibility & Excess Property Check Mechanics',
          description: 'Understanding why object literals behave differently than variable references',
          language: 'typescript',
          code: `interface Point2D {
  x: number;
  y: number;
}

function printCoordinates(p: Point2D) {
  console.log(\`Coordinate: (\${p.x}, \${p.y})\`);
}

// Exact match: works
printCoordinates({ x: 10, y: 20 });

// ❌ EXCESS PROPERTY ERROR on direct literal:
// Object literal may only specify known properties, and 'z' does not exist in type 'Point2D'.
// printCoordinates({ x: 10, y: 20, z: 30 });

// ✅ PASSES: Variable reference (Structural Subtyping)
// Point3D has all required fields of Point2D (x and y), plus extra fields.
const point3D = { x: 10, y: 20, z: 30, color: 'blue' };
printCoordinates(point3D); // Valid! Shape matches.`
        },
        quiz: [
          {
            id: 'q1',
            question: 'What is the primary difference between nominal and structural typing systems?',
            options: [
              'Nominal typing checks property names; structural typing checks memory offsets',
              'Nominal typing checks explicit declaration names/classes; structural typing checks the internal shape/members',
              'Structural typing only works with interfaces, not classes',
              'Nominal typing is only used in functional programming'
            ],
            correctIndex: 1,
            explanation: 'In structural typing (TypeScript), compatibility is determined entirely by whether the value possesses the required properties, regardless of nominal class identity.'
          }
        ],
        badgeReward: 'Duck Typing Master'
      },
      {
        id: 'functions-signatures-overloads',
        title: 'Function Types, Parameter Modifiers & Call Signatures',
        subtitle: 'Crafting robust signatures: optional, rest, and function overloading',
        chapterId: 'ch-foundations',
        level: 'Beginner',
        estimatedMinutes: 9,
        summary: 'Functions in TypeScript feature typed parameters, return types, optional parameters (?), default values, rest parameters, and Function Overloading to describe multi-signature APIs with precision.',
        realWorldScenarioTitle: 'Multi-Format Date or Query Fetcher',
        realWorldScenarioDescription: 'An API fetcher that returns a string when given a format="text" flag, but returns a typed JSON object when format="json". Function overloads provide exact return types without messy type unions.',
        mentalModelAnalogy: 'Think of function overloads like a vending machine with multiple slots: insert a dollar bill, get a snack; insert a credit card, get a digital receipt. Each input type has a guaranteed output type.',
        underTheHoodNotes: [
          'Function overloads in TypeScript consist of one or more overload signatures followed by a single implementation signature.',
          'The implementation signature is invisible to outside callers; only the overload signatures are visible in autocomplete.',
          'Optional parameters must always be positioned after required parameters.'
        ],
        keyTakeaways: [
          'Explicit return types prevent accidental returns of incorrect data structures.',
          'Function overloads let you declare multiple input/output contracts for a single function.',
          'Use rest parameters (...args: string[]) for variadic arguments.'
        ],
        codeSample: {
          title: 'Function Overloading Implementation',
          description: 'Clean return types based on input argument variations',
          language: 'typescript',
          code: `// --- Overload Signatures (Public Interface) ---
function getDocument(id: number): Promise<string>;
function getDocument(id: number, format: 'json'): Promise<Record<string, unknown>>;
function getDocument(id: number, format: 'raw'): Promise<Uint8Array>;

// --- Implementation Signature (Private) ---
function getDocument(id: number, format?: 'json' | 'raw'): Promise<unknown> {
  if (format === 'json') {
    return Promise.resolve({ id, content: 'data' });
  }
  if (format === 'raw') {
    return Promise.resolve(new Uint8Array([1, 2, 3]));
  }
  return Promise.resolve(\`Document ID: \${id}\`);
}

// TypeScript knows exact return types:
const doc1 = getDocument(101); // Promise<string>
const doc2 = getDocument(101, 'json'); // Promise<Record<string, unknown>>`
        },
        quiz: [
          {
            id: 'q1',
            question: 'Can callers directly invoke a function using its implementation signature if it does not match one of the overload signatures?',
            options: [
              'Yes, the implementation signature is always available as fallback',
              'No, only the overload signatures define the callable public interface',
              'Only if strictNullChecks is disabled',
              'Yes, but only inside the same file'
            ],
            correctIndex: 1,
            explanation: 'In TypeScript, the implementation signature is hidden from callers; only the overload signatures are exposed.'
          }
        ],
        badgeReward: 'Signature Craftsman'
      }
    ]
  },

  // CHAPTER 2
  {
    id: 'ch-objects-interfaces',
    number: 2,
    title: 'Object Modeling, Interfaces & Type Aliases',
    subtitle: 'Building bulletproof data contracts and domain entities',
    description: 'Deep dive into Interfaces vs Type Aliases, property modifiers (readonly, optional, as const), index signatures vs Record, multiple inheritance, and labeled tuple types.',
    level: 'Intermediate',
    iconName: 'Boxes',
    color: 'from-indigo-500 to-cyan-500',
    gradient: 'from-indigo-500/20 via-cyan-500/10 to-transparent',
    topics: [
      {
        id: 'interfaces-vs-type-aliases',
        title: 'Interfaces vs. Type Aliases: Architecture & Merging',
        subtitle: 'The Definitive Decision Framework: Declaration merging vs. Union primitives',
        chapterId: 'ch-objects-interfaces',
        level: 'Intermediate',
        estimatedMinutes: 9,
        summary: 'Interfaces and type aliases are largely interchangeable for object shapes, but have critical architectural differences. Interfaces support Declaration Merging and faster compiler caching; Type Aliases support unions, primitives, and mapped types.',
        realWorldScenarioTitle: 'Augmenting Global Express Request or Window objects',
        realWorldScenarioDescription: 'When adding req.user in Express middleware or window.ethereum in Web3 dApps, Interfaces allow declaration merging to effortlessly extend existing third-party typings.',
        mentalModelAnalogy: 'An Interface is like an open notebook: you or third-party plugins can flip to a page with the same title and add new bullet points (declaration merging). A Type Alias is a stamped blueprint: once defined, its formula is final and immutable.',
        underTheHoodNotes: [
          'The TypeScript type checker optimizes interface hierarchy lookups by caching relationship graphs.',
          'Declaration merging automatically stitches together interfaces sharing the exact same identifier in the same namespace.',
          'Type aliases cannot be reopened to add new properties; attempting to do so triggers a Duplicate Identifier error.'
        ],
        keyTakeaways: [
          'Use interface for OOP domain models, public library APIs, and extensible contracts.',
          'Use type for unions, intersections, tuples, primitives, and complex mapped/conditional types.',
          'Interfaces allow Declaration Merging; Type Aliases do not.'
        ],
        codeSample: {
          title: 'Declaration Merging vs. Immutable Type Alias',
          description: 'Extending contracts with interface merging',
          language: 'typescript',
          code: `// --- 1. Declaration Merging with Interface ---
interface UserSession {
  token: string;
  expiresAt: number;
}

// Later in plugin code: merged seamlessly!
interface UserSession {
  ipAddress?: string;
  fingerprint?: string;
}

const session: UserSession = {
  token: 'jwt_abc123',
  expiresAt: 1700000000,
  ipAddress: '192.168.1.1'
};

// --- 2. Type Aliases for Unions & Primitives ---
type ID = string | number; // Interfaces cannot do bare unions!
type Coordinates = [latitude: number, longitude: number]; // Tuples`
        },
        quiz: [
          {
            id: 'q1',
            question: 'What occurs if two interface declarations with the same name exist in the same scope?',
            options: [
              'A compilation error: Duplicate Identifier',
              'They merge into a single unified interface with combined properties',
              'The second interface completely overrides the first',
              'The second interface is renamed with a _2 suffix'
            ],
            correctIndex: 1,
            explanation: 'TypeScript automatically performs declaration merging for interfaces of the same name.'
          }
        ],
        badgeReward: 'Contract Architect'
      },
      {
        id: 'readonly-optional-modifiers',
        title: 'Property Modifiers: readonly, ?, and as const',
        subtitle: 'Enforcing immutability and optionality at the contract boundary',
        chapterId: 'ch-objects-interfaces',
        level: 'Intermediate',
        estimatedMinutes: 8,
        summary: 'Protect state from accidental mutation using the readonly modifier and Readonly<T> utility. Combine with optional fields (?) to precisely model domain boundaries and persistent configuration dictionaries.',
        realWorldScenarioTitle: 'Preventing State Mutation in Redux / Zustand Reducers',
        realWorldScenarioDescription: 'Accidental state mutations like state.user.name = "new" bypass change detection. Marking state properties readonly flags mutations right inside the IDE.',
        mentalModelAnalogy: 'Think of readonly like writing in permanent ink on tamper-proof security glass. You can inspect and read the value as many times as you want, but attempting to overwrite it triggers an immediate security alarm.',
        underTheHoodNotes: [
          'readonly is a compile-time check: it emits no Object.freeze() at runtime unless you manually invoke it.',
          'readonly on an array (ReadonlyArray<T> or readonly number[]) strips mutating methods like .push(), .pop(), and .splice().',
          'Readonly is shallow by default; nested object properties can still be modified without deep utilities.'
        ],
        keyTakeaways: [
          'Use readonly on IDs, timestamps, and state trees to prevent subtle reference bugs.',
          'Use readonly T[] to communicate that a function will not mutate caller arrays.',
          'Combine with Object.freeze() if you also require runtime immutability in production.'
        ],
        codeSample: {
          title: 'Immutable Data Contracts',
          description: 'Preventing mutations on objects and arrays',
          language: 'typescript',
          code: `interface AuditLog {
  readonly id: string;
  readonly timestamp: number;
  action: string; // Mutable
  readonly metadata?: {
    readonly actorId: string;
  };
}

const entry: AuditLog = {
  id: 'log_9921',
  timestamp: Date.now(),
  action: 'USER_LOGIN'
};

entry.action = 'USER_LOGOUT'; // Allowed
// Error: Cannot assign to 'id' because it is a read-only property.
// entry.id = 'log_hack'; 

// Readonly Arrays
function calculateTotal(items: readonly number[]): number {
  // items.push(10); // Error: Property 'push' does not exist on type 'readonly number[]'.
  return items.reduce((sum, n) => sum + n, 0);
}`
        },
        quiz: [
          {
            id: 'q1',
            question: 'Does the TypeScript readonly modifier prevent property mutation at JavaScript runtime?',
            options: [
              'Yes, tsc wraps the object in Object.freeze()',
              'No, readonly is purely a compile-time check erased upon build',
              'Yes, through Proxy trap wrappers',
              'Only in Node.js, not browsers'
            ],
            correctIndex: 1,
            explanation: 'readonly is erased at compile time. If an external untyped JavaScript caller modifies the object at runtime, it will succeed unless Object.freeze() was explicitly invoked.'
          }
        ],
        badgeReward: 'Immutability Sentinel'
      },
      {
        id: 'index-signatures-records',
        title: 'Dynamic Dictionaries: Index Signatures vs. Record<K, V>',
        subtitle: 'Modeling key-value stores without compromising type safety',
        chapterId: 'ch-objects-interfaces',
        level: 'Intermediate',
        estimatedMinutes: 8,
        summary: 'When object property names are not known ahead of time, Index Signatures ([key: string]: T) and the built-in Record<K, V> utility allow modeling arbitrary hash maps and dictionaries with strict value types.',
        realWorldScenarioTitle: 'Cache Repositories & Header Maps',
        realWorldScenarioDescription: 'An HTTP header map where custom X- headers arrive dynamically, but every header value must strictly be string | string[].',
        mentalModelAnalogy: 'Think of an index signature like a hotel mail cubby. The mail clerk doesn’t know every guest name in advance, but every slot has a strict rule: only paper envelopes (values) can be inserted.',
        underTheHoodNotes: [
          'JavaScript coerces object keys into strings or symbols; index signature keys must be string, number, symbol, or template literal types.',
          'When noUncheckedIndexedAccess is enabled in tsconfig, index access returns T | undefined for safety.',
          'Explicit properties must be subtypes of the index signature value type.'
        ],
        keyTakeaways: [
          'Prefer Record<K, V> for concise dictionary typing with literal union keys.',
          'Use index signatures when you need to combine known properties with dynamic extras.',
          'Enable noUncheckedIndexedAccess to prevent accessing undefined dynamic keys without checking.'
        ],
        codeSample: {
          title: 'Index Signature vs. Record Utility',
          description: 'Modeling dictionary maps and cache stores',
          language: 'typescript',
          code: `// --- 1. Index Signature ---
interface CacheStore {
  version: number; // Explicit known property
  [cacheKey: string]: unknown; // Dynamic extra entries
}

// --- 2. Record<K, V> for finite keys ---
type Role = 'admin' | 'moderator' | 'user';

interface Permissions {
  canDelete: boolean;
  canEdit: boolean;
}

// Every Role MUST be present as a key
const roleMap: Record<Role, Permissions> = {
  admin: { canDelete: true, canEdit: true },
  moderator: { canDelete: false, canEdit: true },
  user: { canDelete: false, canEdit: false }
};

// Safe lookup
console.log(roleMap.admin.canDelete); // true`
        },
        quiz: [
          {
            id: 'q1',
            question: 'What tsconfig flag forces array and index signature lookups to return T | undefined?',
            options: [
              'strictNullChecks',
              'noUncheckedIndexedAccess',
              'exactOptionalPropertyTypes',
              'noImplicitAny'
            ],
            correctIndex: 1,
            explanation: 'noUncheckedIndexedAccess automatically adds undefined to any index lookup (e.g. dict[key] becomes ValueType | undefined).'
          }
        ],
        badgeReward: 'Dictionary Strategist'
      },
      {
        id: 'interface-inheritance-intersections',
        title: 'Extending Shapes: Inheritance (extends) vs. Intersection (&)',
        subtitle: 'Composing compound structures and resolving property collisions',
        chapterId: 'ch-objects-interfaces',
        level: 'Intermediate',
        estimatedMinutes: 9,
        summary: 'Composing larger domain shapes from smaller primitives using interface extends and intersection types (&). Learn how the compiler resolves property conflicts between parent and child structures.',
        realWorldScenarioTitle: 'Entity Composition in Microservices',
        realWorldScenarioDescription: 'A Timestamps entity ({ createdAt, updatedAt }) and SoftDelete entity ({ deletedAt }) composed into a full DatabaseUser entity without duplicating property definitions.',
        mentalModelAnalogy: 'Interface inheritance is like a genetic lineage: a child inherits all family traits while adding personal abilities. Intersection (&) is like combining ingredients into a smoothie: blending blueberry and yogurt creates a unified hybrid containing both.',
        underTheHoodNotes: [
          'If an interface extends another and declares a property with a conflicting incompatible type, tsc throws a compile error.',
          'In contrast, intersection (&) combines conflicting types into never (e.g. string & number = never).',
          'Interfaces with extends generally provide better compiler caching performance than massive intersection trees.'
        ],
        keyTakeaways: [
          'Use interface extends for object-to-object hierarchical composition.',
          'Use intersection (&) when combining types, union results, or generic mixins.',
          'Watch out for conflicting primitive fields in intersections resulting in never.'
        ],
        codeSample: {
          title: 'Inheritance vs. Intersection Composition',
          description: 'Comparing clean extends with intersection combinations',
          language: 'typescript',
          code: `// Base Models
interface Identifiable {
  id: string;
}

interface Timestamped {
  createdAt: Date;
  updatedAt: Date;
}

// 1. Interface Inheritance (extends)
interface UserEntity extends Identifiable, Timestamped {
  username: string;
  email: string;
}

// 2. Type Intersection (&)
type AdminProps = {
  permissions: string[];
  superAdmin: boolean;
};

type FullAdminUser = UserEntity & AdminProps;

const admin: FullAdminUser = {
  id: 'usr_1',
  username: 'root',
  email: 'root@cloud.internal',
  createdAt: new Date(),
  updatedAt: new Date(),
  permissions: ['*'],
  superAdmin: true
};`
        },
        quiz: [
          {
            id: 'q1',
            question: 'What happens when two intersected types specify the same property with incompatible primitives, e.g. { age: string } & { age: number }?',
            options: [
              'The property type becomes string | number',
              'The property type becomes never',
              'The second property overrides the first',
              'A runtime error is thrown'
            ],
            correctIndex: 1,
            explanation: 'Intersecting incompatible primitives like string & number produces never, because no value can be simultaneously a string and a number.'
          }
        ],
        badgeReward: 'Composition Maestro'
      },
      {
        id: 'tuples-variadic-elements',
        title: 'Modern Tuples, Labeled Elements & Variadic Spreads',
        subtitle: 'Strict array layouts: length, element positioning, and React hooks modeling',
        chapterId: 'ch-objects-interfaces',
        level: 'Intermediate',
        estimatedMinutes: 8,
        summary: 'Tuples represent arrays with fixed lengths and specific types at designated index positions. TypeScript supports Labeled Tuple Elements for self-documenting APIs and Variadic Tuple Spreads for flexible pipelines.',
        realWorldScenarioTitle: 'Modeling React useState-style Return Arrays',
        realWorldScenarioDescription: 'When building custom hooks, returning [state, setState] requires a tuple signature to prevent TypeScript from inferring a loose (State | Dispatch)[] array.',
        mentalModelAnalogy: 'A standard array is a bag of groceries (any number of items in any order). A tuple is an egg carton: exactly 12 specific slots, where slot 1 has a designated role and slot 2 has another.',
        underTheHoodNotes: [
          'Without explicit typing, [count, setCount] infers (number | Function)[].',
          'Labeled tuple elements [value: T, updater: (v: T) => void] provide IDE parameter hints in tooltips.',
          'Variadic tuple types allow spreading tuples inside other tuples: [string, ...number[], boolean].'
        ],
        keyTakeaways: [
          'Use tuples when position conveys semantic meaning (e.g., coordinates [x, y], key-value pairs).',
          'Use labeled tuple elements for self-documenting function signatures.',
          'Use as const on small array literals to preserve tuple types without manual declarations.'
        ],
        codeSample: {
          title: 'Labeled Tuples & Custom Hook Pattern',
          description: 'Building custom stateful return tuples',
          language: 'typescript',
          code: `// Labeled Tuple Type
type GeoLocation = [latitude: number, longitude: number, altitude?: number];

const sydney: GeoLocation = [-33.8688, 151.2093];

// Emulating a custom hook return
function useCounter(initial: number): [count: number, increment: () => void] {
  let count = initial;
  const increment = () => { count++; };
  return [count, increment]; // Labeled tuple return
}

const [currentVal, inc] = useCounter(10); // currentVal is number, inc is () => void

// Variadic Tuple Spread
type StringNumberBooleans = [string, number, ...boolean[]];
const config: StringNumberBooleans = ['production', 8080, true, false, true];`
        },
        quiz: [
          {
            id: 'q1',
            question: 'Why are labeled tuple elements beneficial in TypeScript codebases?',
            options: [
              'They convert the tuple into a JavaScript object at runtime',
              'They provide descriptive names for tuple slots in IDE autocompletion and error diagnostics',
              'They allow accessing tuple elements using dot notation (e.g. tuple.latitude)',
              'They double the execution speed of tuple array iteration'
            ],
            correctIndex: 1,
            explanation: 'Labeled tuple elements (e.g. [latitude: number, longitude: number]) are documentation aids that enhance IDE IntelliSense and compile error messages.'
          }
        ],
        badgeReward: 'Tuple Specialist'
      }
    ]
  },

  // CHAPTER 3
  {
    id: 'ch-unions-narrowing',
    number: 3,
    title: 'Unions, Narrowing & Control Flow Analysis',
    subtitle: 'Teach the compiler to trace code paths and eliminate edge case crashes',
    description: 'Master Discriminated Unions (tagged unions), native control flow narrowing (typeof, instanceof, in), custom type predicates (value is T), assertion signatures, and exhaustiveness checks with never.',
    level: 'Intermediate',
    iconName: 'GitBranch',
    color: 'from-cyan-500 to-emerald-500',
    gradient: 'from-cyan-500/20 via-emerald-500/10 to-transparent',
    topics: [
      {
        id: 'union-types-discriminated-unions',
        title: 'Discriminated Unions & Pattern Matching',
        subtitle: 'The #1 architectural pattern for bulletproof state and action models',
        chapterId: 'ch-unions-narrowing',
        level: 'Intermediate',
        estimatedMinutes: 9,
        summary: 'Discriminated Unions (Tagged Unions or Algebraic Data Types) combine objects sharing a common literal property (the "discriminant"). By checking this single property, TypeScript immediately narrows the entire object to its exact variant.',
        realWorldScenarioTitle: 'Payment Gateway State & Redux Actions',
        realWorldScenarioDescription: 'Credit card transactions vs PayPal redirects vs Crypto transfers. Each payment method has radically different metadata, but sharing status: "card" | "paypal" guarantees zero invalid property access.',
        mentalModelAnalogy: 'Think of a discriminated union like emergency vehicles. A police cruiser, fire engine, and ambulance all have a visible badge label on top. Once a dispatcher sees "FIRE", they know with 100% certainty there is a ladder and water pump onboard.',
        underTheHoodNotes: [
          'The discriminant property must be a literal type (string, number, boolean) shared across all union members.',
          'Control Flow Analysis uses the discriminant in if/else or switch statements to narrow the scope automatically.',
          'Eliminates the need for optional field soup where 10 fields are all marked optional on a single giant interface.'
        ],
        keyTakeaways: [
          'Discriminated unions eliminate invalid state combinations by design.',
          'Use a single literal property (type, kind, status) as the discriminant tag.',
          'Combine with switch statements for clean, exhaustively verified domain dispatch.'
        ],
        codeSample: {
          title: 'Discriminated Union Implementation',
          description: 'Safe polymorphic payment processing',
          language: 'typescript',
          code: `interface CreditCardPayment {
  method: 'credit_card'; // Discriminant tag
  cardNumber: string;
  cvv: string;
  expiry: string;
}

interface PayPalPayment {
  method: 'paypal'; // Discriminant tag
  email: string;
  redirectToken: string;
}

interface CryptoPayment {
  method: 'crypto'; // Discriminant tag
  walletAddress: string;
  blockchain: 'ethereum' | 'solana' | 'bitcoin';
}

type PaymentMethod = CreditCardPayment | PayPalPayment | CryptoPayment;

function processPayment(payment: PaymentMethod) {
  switch (payment.method) {
    case 'credit_card':
      // TypeScript automatically narrows 'payment' to CreditCardPayment!
      console.log(\`Charging card ending in \${payment.cardNumber.slice(-4)}\`);
      break;
    case 'paypal':
      console.log(\`Sending payment to PayPal account: \${payment.email}\`);
      break;
    case 'crypto':
      console.log(\`Broadcasting on \${payment.blockchain} to \${payment.walletAddress}\`);
      break;
  }
}`
        },
        quiz: [
          {
            id: 'q1',
            question: 'What requirement must a property satisfy to serve as a valid discriminant in a discriminated union?',
            options: [
              'It must be a number index signature',
              'It must exist on all union members with distinct literal types (e.g. string or boolean literals)',
              'It must be declared as a private class member',
              'It must be optional on at least one member'
            ],
            correctIndex: 1,
            explanation: 'A discriminant must be present across all union variants and have a distinct literal type on each variant.'
          }
        ],
        badgeReward: 'Discriminated Union Master'
      },
      {
        id: 'control-flow-native-guards',
        title: 'Control Flow Analysis & Built-in Guards: typeof, instanceof, in',
        subtitle: 'How TypeScript reads your logic branches to calculate type safety',
        chapterId: 'ch-unions-narrowing',
        level: 'Intermediate',
        estimatedMinutes: 8,
        summary: 'Control Flow Analysis (CFA) inspects JavaScript runtime conditionals (typeof, instanceof, and in) to refine loose types into specific subtypes within conditional blocks.',
        realWorldScenarioTitle: 'Polyglot Event Payloads',
        realWorldScenarioDescription: 'An input parameter that accepts string | string[] | HTMLElement | Error. CFA ensures you never call .toLowerCase() on an Array or .map() on an Error.',
        mentalModelAnalogy: 'Control Flow Analysis acts like a security scanner at an airport checkpoint. As baggage passes through sensors, liquids are sent down belt A, metals down belt B, and electronics down belt C—each receives specialized handling.',
        underTheHoodNotes: [
          'typeof checks narrow JavaScript primitives (string, number, bigint, boolean, symbol, undefined, function). Note: typeof null === "object"!',
          'instanceof checks narrow class instances based on prototype chain matching.',
          'The in operator checks if a string or symbol key exists on an object reference.'
        ],
        keyTakeaways: [
          'CFA tracks assignments and branches to continuously narrow types.',
          'Always remember typeof null is "object" when narrowing nullish values.',
          'Use the in operator to differentiate between object types without shared discriminant tags.'
        ],
        codeSample: {
          title: 'Native Type Guard Narrowing',
          description: 'Leveraging CFA across multiple branches',
          language: 'typescript',
          code: `function handleInput(input: string | number[] | Date | { error: string }) {
  // 1. Primitive check with typeof
  if (typeof input === 'string') {
    return input.toUpperCase(); // Inferred as 'string'
  }

  // 2. Class check with instanceof
  if (input instanceof Date) {
    return input.toISOString(); // Inferred as 'Date'
  }

  // 3. Array check with Array.isArray
  if (Array.isArray(input)) {
    return input.map(n => n * 2); // Inferred as 'number[]'
  }

  // 4. Property existence check with 'in'
  if ('error' in input) {
    console.error(\`Failure: \${input.error}\`); // Inferred as { error: string }
  }
}`
        },
        quiz: [
          {
            id: 'q1',
            question: 'Why can typeof val === "object" be risky when narrowing nullable data?',
            options: [
              'Because functions also report as "object"',
              'Because in JavaScript, typeof null evaluates to "object"',
              'Because arrays return "array" instead of "object"',
              'Because Date objects report as "string"'
            ],
            correctIndex: 1,
            explanation: 'Due to a historical JavaScript bug, typeof null returns "object". You must verify val !== null in addition to typeof val === "object".'
          }
        ],
        badgeReward: 'Control Flow Investigator'
      },
      {
        id: 'custom-type-predicates',
        title: 'User-Defined Type Guards: Custom Predicates (val is T)',
        subtitle: 'Bridging runtime validation with compile-time type guarantees',
        chapterId: 'ch-unions-narrowing',
        level: 'Intermediate',
        estimatedMinutes: 9,
        summary: 'When built-in typeof and instanceof are insufficient for complex data structures, User-Defined Type Guards return a Type Predicate (value is T) to tell the compiler: "if this function returns true, treat this variable as T".',
        realWorldScenarioTitle: 'Safe API Response & WebSocket Message Parsers',
        realWorldScenarioDescription: 'Validating inbound JSON packets from a WebSocket stream before dispatching them to domain stores, ensuring no undefined fields crash the client.',
        mentalModelAnalogy: 'A Type Predicate is like a passport stamp from an authorized customs officer. Once the officer verifies your credentials and stamps your paper (returns true), every subsequent checkpoint trusts your identity implicitly.',
        underTheHoodNotes: [
          'A type predicate has the syntax parameterName is TargetType.',
          'The function must return a boolean.',
          'If the function returns true, TypeScript narrows the variable to TargetType in the truthy block and excludes it in the falsy block.'
        ],
        keyTakeaways: [
          'Type predicates bridge runtime checks to the TypeScript compiler.',
          'Essential for validating unknown API data before casting.',
          'Be thorough: if your predicate returns true on invalid data, TypeScript will trust it anyway!'
        ],
        codeSample: {
          title: 'Custom Type Predicate Implementation',
          description: 'Validating unknown API payloads safely',
          language: 'typescript',
          code: `interface AdminUser {
  id: string;
  role: 'superadmin';
  permissions: string[];
}

// Custom Type Predicate: 'candidate is AdminUser'
function isAdminUser(candidate: unknown): candidate is AdminUser {
  return (
    typeof candidate === 'object' &&
    candidate !== null &&
    'role' in candidate &&
    (candidate as AdminUser).role === 'superadmin' &&
    Array.isArray((candidate as AdminUser).permissions)
  );
}

// Usage in application logic:
function executeCriticalTask(user: unknown) {
  if (isAdminUser(user)) {
    // Inside this block, 'user' is fully typed as AdminUser!
    console.log(\`Executing task with \${user.permissions.length} permissions\`);
  } else {
    console.warn('Access denied: User is not an AdminUser');
  }
}`
        },
        quiz: [
          {
            id: 'q1',
            question: 'What is the return type annotation of a custom user-defined type guard function?',
            options: [
              'boolean',
              'candidate is SpecificType',
              'asserts candidate',
              'SpecificType | null'
            ],
            correctIndex: 1,
            explanation: 'The return signature must be in the form of a type predicate: paramName is SpecificType.'
          }
        ],
        badgeReward: 'Type Guard Inspector'
      },
      {
        id: 'assertion-functions-invariants',
        title: 'Assertion Functions (asserts condition, asserts val is T)',
        subtitle: 'Enforcing runtime invariants that immediately narrow the scope',
        chapterId: 'ch-unions-narrowing',
        level: 'Intermediate',
        estimatedMinutes: 8,
        summary: 'Assertion Functions verify runtime conditions and throw an Error if invalid. Instead of returning booleans for if-statements, they use the asserts keyword to narrow the variable type for all subsequent lines of code.',
        realWorldScenarioTitle: 'Invariant Validation in Production Services',
        realWorldScenarioDescription: 'At the start of an authenticated controller, assertIsAuthenticated(ctx). Rather than nesting the entire 200-line controller inside an if-statement, the rest of the function executes with a guaranteed ctx.user.',
        mentalModelAnalogy: 'Think of an assertion function like a bouncer at a private club door. If you don’t have VIP credentials, you are instantly thrown out of the building. If you make it past the bouncer, everyone inside knows you are a VIP without asking again.',
        underTheHoodNotes: [
          'Introduced in TypeScript 3.7 to mirror Node.js assert() behavior.',
          'Syntax: function assert(condition: unknown): asserts condition.',
          'Or combined with type predicates: function assertIsUser(val: unknown): asserts val is User.'
        ],
        keyTakeaways: [
          'Assertion functions flatten nested if/else statements by throwing on failure.',
          'All code following the assertion function executes with the narrowed type.',
          'Must explicitly throw an exception when the condition evaluates to falsy.'
        ],
        codeSample: {
          title: 'Assertion Function Architecture',
          description: 'Flattening validation checks in controllers',
          language: 'typescript',
          code: `interface AuthenticatedSession {
  userId: string;
  token: string;
}

// 1. Invariant Assertion Function
function assertSession(session: unknown): asserts session is AuthenticatedSession {
  if (
    typeof session !== 'object' ||
    session === null ||
    !('userId' in session) ||
    !('token' in session)
  ) {
    throw new Error('401 Unauthorized: Invalid session state');
  }
}

// 2. Usage in a service
function handleAccountDeletion(rawSession: unknown) {
  // Before assertion: rawSession is 'unknown'
  assertSession(rawSession);

  // After assertion: rawSession is GUARANTEED to be AuthenticatedSession!
  console.log(\`Deleting account for User: \${rawSession.userId}\`);
  console.log(\`Using token: \${rawSession.token}\`);
}`
        },
        quiz: [
          {
            id: 'q1',
            question: 'What behavior must an assertion function exhibit when a condition check fails?',
            options: [
              'Return false',
              'Throw an Error / exception',
              'Return undefined',
              'Emit a console.warn message'
            ],
            correctIndex: 1,
            explanation: 'Assertion functions must throw an exception on failure so execution halts and TypeScript can safely assume subsequent code only runs on valid data.'
          }
        ],
        badgeReward: 'Invariant Enforcer'
      },
      {
        id: 'exhaustiveness-checking-never',
        title: 'Exhaustiveness Checking with never in Switch Blocks',
        subtitle: 'Compile-time alarms whenever a new union variant is added',
        chapterId: 'ch-unions-narrowing',
        level: 'Intermediate',
        estimatedMinutes: 8,
        summary: 'Exhaustiveness checking assigns the remaining value of a narrowed union to the never type in a default switch case. If a developer adds a new variant to the union in the future, TypeScript throws an immediate compile error.',
        realWorldScenarioTitle: 'Adding a New Subscription Tier to SaaS Billing',
        realWorldScenarioDescription: 'When adding "enterprise" to "free" | "pro", forgetting to update one of 12 billing calculator switch blocks could charge enterprise customers $0. Exhaustiveness checking turns missing cases into instant compile errors.',
        mentalModelAnalogy: 'Exhaustiveness checking is like a smoke alarm hooked to a door. If every door is shut, silence. If someone builds an extra room and leaves its door unlatched, the alarm screams until you deliberately handle that new room.',
        underTheHoodNotes: [
          'Because never cannot be assigned anything other than never, assigning an unhandled union variant to a never variable triggers a compilation error.',
          'Error signature: Type "X" is not assignable to type "never".',
          'Standard utility function: function assertNever(x: never): never { throw new Error(...); }.'
        ],
        keyTakeaways: [
          'Guarantees at compile time that every possible union variant is handled.',
          'Eliminates silent bugs when expanding core domain unions.',
          'Always implement a default case with const _exhaustive: never = val.'
        ],
        codeSample: {
          title: 'Compile-Time Exhaustiveness Alarm',
          description: 'Enforcing complete handling across all union members',
          language: 'typescript',
          code: `type SubscriptionTier = 'free' | 'pro' | 'team' | 'enterprise';

function getMonthlyBillingRate(tier: SubscriptionTier): number {
  switch (tier) {
    case 'free':
      return 0;
    case 'pro':
      return 29;
    case 'team':
      return 99;
    case 'enterprise':
      return 499;
    default:
      // If someone adds a new tier (e.g. 'custom') and forgets to add a case,
      // TypeScript WILL FAIL TO COMPILE on this exact line!
      const _exhaustiveCheck: never = tier;
      throw new Error(\`Unhandled subscription tier: \${_exhaustiveCheck}\`);
  }
}`
        },
        quiz: [
          {
            id: 'q1',
            question: 'What error does TypeScript report if an unhandled union variant reaches a default case typed as never?',
            options: [
              'Cannot read properties of undefined',
              'Type "[UnhandledVariant]" is not assignable to type "never"',
              'Unreachable code detected',
              'Missing return statement'
            ],
            correctIndex: 1,
            explanation: 'TypeScript raises: Type "[Variant]" is not assignable to type "never", alerting you that a case was missed.'
          }
        ],
        badgeReward: 'Exhaustive Vigilante'
      }
    ]
  },

  // CHAPTER 4
  {
    id: 'ch-generics-constraints',
    number: 4,
    title: 'Generics Mastery & Constraint Engineering',
    subtitle: 'Write flexible, reusable components that preserve exact types',
    description: 'Master Generic Functions, Interfaces, Classes, Generic Constraints (extends), keyof property lookups, default parameters, and the internal mechanics of utility types (Partial, Pick, Omit, Record).',
    level: 'Advanced',
    iconName: 'Cpu',
    color: 'from-emerald-500 to-teal-500',
    gradient: 'from-emerald-500/20 via-teal-500/10 to-transparent',
    topics: [
      {
        id: 'generics-functions-interfaces',
        title: 'Reusable Type Parameters (<T>) & Automatic Inference',
        subtitle: 'The Universal Type Stencil: Writing code once that works for any type',
        chapterId: 'ch-generics-constraints',
        level: 'Advanced',
        estimatedMinutes: 9,
        summary: 'Generics introduce type variables (<T>) to functions, interfaces, and classes. Rather than locking an algorithm to a single specific type or degrading to any, Generics capture caller types dynamically, preserving strict type safety throughout.',
        realWorldScenarioTitle: 'API Gateway Response Envelopes & Repositories',
        realWorldScenarioDescription: 'An ApiResponse<T> wrapper containing { data: T; status: number; timestamp: string }. Whether fetching User, Product, or Order, the internal data property remains strictly typed.',
        mentalModelAnalogy: 'Think of a generic type like a silicone ice cube mold. The mold dictates the outer shape (cubes), but you can pour water, fruit juice, or chocolate into it. When frozen, you pop out ice, frozen juice, or chocolate—each keeping its exact chemical identity.',
        underTheHoodNotes: [
          'TypeScript automatically infers generic type parameters from function arguments at the call site.',
          'Multiple type parameters can be chained: <T, K, V>.',
          'Avoid premature generification: if a function doesn’t relate its input to its output or other parameters, generics may be unnecessary.'
        ],
        keyTakeaways: [
          'Generics allow components to accept and return typed data without losing specific shapes.',
          'TypeScript can almost always infer <T> automatically without manual call-site syntax.',
          'Model generic API responses as ApiResponse<T> instead of untyped payloads.'
        ],
        codeSample: {
          title: 'Generic Envelope & State Container',
          description: 'Writing reusable generic wrappers',
          language: 'typescript',
          code: `// Generic Response Envelope
interface ApiResponse<TData> {
  data: TData;
  statusCode: number;
  message: string;
}

interface User {
  id: string;
  displayName: string;
}

interface Order {
  orderId: string;
  totalCents: number;
}

// Reusable fetcher function with Generics
async function fetchFromApi<T>(endpoint: string): Promise<ApiResponse<T>> {
  const response = await fetch(endpoint);
  return response.json();
}

// Inferred return type: Promise<ApiResponse<User>>
const userRes = await fetchFromApi<User>('/api/users/123');
console.log(userRes.data.displayName); // Strictly typed!

// Inferred return type: Promise<ApiResponse<Order>>
const orderRes = await fetchFromApi<Order>('/api/orders/456');
console.log(orderRes.data.totalCents); // Strictly typed!`
        },
        quiz: [
          {
            id: 'q1',
            question: 'Why is function identity<T>(arg: T): T superior to function identity(arg: any): any?',
            options: [
              'Generics are faster at runtime',
              'Generics capture and preserve the exact type passed in, whereas any discards type information',
              'Generics prevent functions from returning null',
              'Generics prevent memory leaks'
            ],
            correctIndex: 1,
            explanation: 'Generics preserve the precise input type for the return value and caller autocomplete, while any destroys all type intelligence.'
          }
        ],
        badgeReward: 'Generic Alchemist'
      },
      {
        id: 'generic-constraints-extends',
        title: 'Generic Constraints (extends) & Variance Annotations (in / out)',
        subtitle: 'Restricting the universe of types & declaring covariance/contravariance',
        chapterId: 'ch-generics-constraints',
        level: 'Advanced',
        estimatedMinutes: 9,
        summary: 'Unconstrained generics can be literally anything. By applying constraints using extends (e.g. <T extends HasId>), we guarantee that T contains required properties. Furthermore, modern TypeScript supports explicit Variance Annotations (in T / out T) to declare covariance and contravariance, speeding up compiler checks.',
        realWorldScenarioTitle: 'Entity Normalization & Covariant Data Streams',
        realWorldScenarioDescription: 'Building a normalizeToMap() utility that accepts an array of any entity with an id, alongside an EventProducer<out T> where types only flow outward safely.',
        mentalModelAnalogy: 'Think of generic constraints like a height restriction on a roller coaster (<T extends MinHeight>). Anyone can line up, but only qualifying passengers board. Meanwhile, variance annotations are like one-way turnstiles: "out T" means data only exits the room (covariant), and "in T" means data only enters (contravariant).',
        underTheHoodNotes: [
          'In generic parameters, extends means "is assignable to" (subtyping constraint).',
          'Variance annotations (in / out): "out T" marks covariant type parameters (producers/getters); "in T" marks contravariant type parameters (consumers/setters).',
          'Explicit variance annotations allow the TypeScript compiler to skip expensive structural comparisons, speeding up large enterprise builds.'
        ],
        keyTakeaways: [
          'Constraints allow you to safely access properties (like .id or .length) on generic variables.',
          'Syntax: <T extends InterfaceRequirement>.',
          'Use "out T" for data producers and "in T" for data consumers to optimize compiler performance.'
        ],
        codeSample: {
          title: 'Generic Constraints & Variance Annotations',
          description: 'Constraining entities and declaring interface variance',
          language: 'typescript',
          code: `interface Identifiable {
  id: string | number;
}

// 1. Generic Constraint: guarantees 'item.id' exists
function indexById<T extends Identifiable>(items: T[]): Record<string, T> {
  const map: Record<string, T> = {};
  for (const item of items) {
    map[String(item.id)] = item; // Safe!
  }
  return map;
}

// 2. Variance Annotations (in / out) (TS 4.7+)
// 'out T': Covariant producer — T only appears in output positions
interface Producer<out T> {
  produce(): T;
}

// 'in T': Contravariant consumer — T only appears in input positions
interface Consumer<in T> {
  consume(item: T): void;
}

interface Animal { name: string; }
interface Dog extends Animal { bark(): void; }

declare let dogProducer: Producer<Dog>;
// Valid because Dog is an Animal, and Producer only outputs T (covariant)!
let animalProducer: Producer<Animal> = dogProducer;`
        },
        quiz: [
          {
            id: 'q1',
            question: 'What does the "out T" variance annotation signify on a generic interface <out T>?',
            options: [
              'T is excluded from compilation',
              'T is covariant: it only appears in output positions (return types), allowing derived subtypes to be assigned safely',
              'T is contravariant and can only be used as a function parameter',
              'T is exported outside the module'
            ],
            correctIndex: 1,
            explanation: '"out T" designates covariance, meaning T is only produced by the interface, so Producer<Dog> can safely be assigned to Producer<Animal>.'
          }
        ],
        badgeReward: 'Constraint Engineer'
      },
      {
        id: 'keyof-operator-property-access',
        title: 'The keyof Operator & Property Constraints (K extends keyof T)',
        subtitle: 'Eliminating string typos in getters, setters, and event emitters',
        chapterId: 'ch-generics-constraints',
        level: 'Advanced',
        estimatedMinutes: 9,
        summary: 'The keyof operator extracts a union of all known public property keys from a type. Pairing keyof with generic constraints (K extends keyof T) creates type-safe property accessors and observer systems.',
        realWorldScenarioTitle: 'Type-Safe Property Extractors & Lodash pick()',
        realWorldScenarioDescription: 'Extracting a property from a customer object: getProperty(customer, "emial") triggers an immediate compile error for the typo in "email".',
        mentalModelAnalogy: 'Think of keyof like an automatic inventory catalog. If a warehouse stocks boxes labeled "tools", "electronics", and "furniture", keyof Warehouse produces "tools" | "electronics" | "furniture". Attempting to request "groceries" is rejected at the counter.',
        underTheHoodNotes: [
          'keyof { a: number; b: string } produces the union literal type "a" | "b".',
          'Indexed access T[K] extracts the exact property value type corresponding to key K.',
          'keyof any produces string | number | symbol.'
        ],
        keyTakeaways: [
          'keyof T extracts all property names of T as a string/number literal union.',
          'Pairing <T, K extends keyof T> guarantees compile-time property key safety.',
          'T[K] dynamically returns the exact type of that property.'
        ],
        codeSample: {
          title: 'Type-Safe getProperty & pluck Implementation',
          description: 'Extracting object fields without string typos',
          language: 'typescript',
          code: `// Type-Safe Getter: 'K' must be a valid key of 'T', return is exactly 'T[K]'
function getProperty<T, K extends keyof T>(obj: T, key: K): T[K] {
  return obj[key];
}

interface ServerConfig {
  host: string;
  port: number;
  sslEnabled: boolean;
}

const config: ServerConfig = {
  host: 'api.edxpro.in',
  port: 443,
  sslEnabled: true
};

const host = getProperty(config, 'host'); // Inferred as: string
const port = getProperty(config, 'port'); // Inferred as: number

// Compile Error: Argument of type '"ssl"' is not assignable to parameter of type 'keyof ServerConfig'.
// getProperty(config, 'ssl'); // Caught immediately!`
        },
        quiz: [
          {
            id: 'q1',
            question: 'What is the evaluated type of: type UserKeys = keyof { id: number; name: string; active: boolean }; ?',
            options: [
              'string[]',
              '"id" | "name" | "active"',
              '{ id: number, name: string, active: boolean }',
              'Record<string, unknown>'
            ],
            correctIndex: 1,
            explanation: 'keyof produces a union of string literal types corresponding to the object property keys: "id" | "name" | "active".'
          }
        ],
        badgeReward: 'Keyof Navigator'
      },
      {
        id: 'generic-classes-defaults',
        title: 'Generic Classes, Containers & Default Parameters (<T = string>)',
        subtitle: 'Designing reusable queues, stacks, and state managers with fallback defaults',
        chapterId: 'ch-generics-constraints',
        level: 'Advanced',
        estimatedMinutes: 8,
        summary: 'Classes can declare generic type parameters across their methods, fields, and constructors. Learn how to provide default type arguments (<T = string>) for ergonomic consumption without sacrificing strictness.',
        realWorldScenarioTitle: 'In-Memory LRU Cache & Priority Queues',
        realWorldScenarioDescription: 'An LRUCache<K = string, V = unknown> that defaults to string keys while allowing specialized numeric or object keys when needed.',
        mentalModelAnalogy: 'Think of default generic parameters like default arguments in a coffee shop order: if you order a latte without specifying milk (<T = WholeMilk>), you get whole milk by default. If you specify oat milk (<OatMilk>), you get oat milk.',
        underTheHoodNotes: [
          'Generic type arguments on classes apply across all instance methods and properties.',
          'Static members cannot reference the class generic type parameter because static members belong to the constructor function, not the instance.',
          'Default parameters (<T = DefaultType>) provide sensible fallbacks when callers omit type arguments.'
        ],
        keyTakeaways: [
          'Generic classes enable reusable data structures (Queues, Stacks, State stores).',
          'Use <T = Fallback> to make generic parameters optional for callers.',
          'Static methods cannot access class generic type parameters; declare separate method generics instead.'
        ],
        codeSample: {
          title: 'Generic State Container with Defaults',
          description: 'Building a type-safe Queue and Store',
          language: 'typescript',
          code: `// Generic Queue with default type parameter
class PriorityQueue<TItem = string> {
  private items: TItem[] = [];

  public enqueue(item: TItem): void {
    this.items.push(item);
  }

  public dequeue(): TItem | undefined {
    return this.items.shift();
  }

  public size(): number {
    return this.items.length;
  }
}

// 1. Uses default (TItem = string)
const stringQueue = new PriorityQueue();
stringQueue.enqueue('Task 1');

// 2. Explicit type parameter
interface ServerJob {
  jobId: number;
  priority: 'high' | 'low';
}
const jobQueue = new PriorityQueue<ServerJob>();
jobQueue.enqueue({ jobId: 101, priority: 'high' });`
        },
        quiz: [
          {
            id: 'q1',
            question: 'Why are static class members prohibited from referencing class-level generic type parameters?',
            options: [
              'Because static methods run in a separate Web Worker thread',
              'Because static members exist on the constructor function itself, independent of any generic instance initialization',
              'Because static methods cannot return values',
              'TypeScript only allows static members on abstract classes'
            ],
            correctIndex: 1,
            explanation: 'Generic parameters are bound per-instance when instantiating new ClassName<T>(). Static members belong to the constructor itself, so T has no defined value at that scope.'
          }
        ],
        badgeReward: 'Container Specialist'
      },
      {
        id: 'core-utility-types-internals',
        title: 'Built-in Utility Types & Modern NoInfer<T>',
        subtitle: 'From Partial, Pick, Omit to preventing unwanted inference with NoInfer<T>',
        chapterId: 'ch-generics-constraints',
        level: 'Advanced',
        estimatedMinutes: 9,
        summary: 'Demystify TypeScript’s essential utility types (Partial, Required, Readonly, Pick, Omit, Record) and master NoInfer<T> (TS 5.4/5.9+). Learn how utilities are constructed using mapped types and how NoInfer<T> stops TypeScript from accidentally widening types from fallback or default parameters.',
        realWorldScenarioTitle: 'RESTful API PATCH Updates & Type-Safe Select Builders',
        realWorldScenarioDescription: 'Handling PATCH requests where fields are optional (Partial<UserProfile>), alongside a createSelector(options, defaultOption) where defaultOption must not accidentally expand the valid options union.',
        mentalModelAnalogy: 'Think of utility types like precision cookie cutters applied to an existing dough recipe. Partial makes every ingredient optional, Pick stamps out only the chocolate chips, and NoInfer<T> is like a blindfold on the compiler: it forbids TypeScript from peeking at secondary arguments to deduce what T is.',
        underTheHoodNotes: [
          'Partial<T> maps over every key in T and appends ?: { [P in keyof T]?: T[P] }.',
          'Omit<T, K> is composed of Pick and Exclude: Pick<T, Exclude<keyof T, K>>.',
          'NoInfer<T> blocks inference on an argument. If a function takes (items: T[], defaultItem: NoInfer<T>), T is inferred EXCLUSIVELY from items, not defaultItem!'
        ],
        keyTakeaways: [
          'Partial<T> makes all properties optional (ideal for PATCH payloads).',
          'Pick<T, Keys> selects a subset of properties; Omit<T, Keys> removes them.',
          'NoInfer<T> is the premier modern utility type for library and hook authors to stop inference bleeding from secondary arguments.'
        ],
        codeSample: {
          title: 'Utility Types & Modern NoInfer<T>',
          description: 'Constructing update DTOs and locking generic inference with NoInfer',
          language: 'typescript',
          code: `// 1. Classic Standard Utility Types
interface DatabaseUser {
  id: string;
  username: string;
  email: string;
  passwordHash: string;
}

type PublicUserDTO = Omit<DatabaseUser, 'passwordHash'>;
type UpdateUserPayload = Partial<Omit<DatabaseUser, 'id' | 'passwordHash'>>;

// 2. Modern NoInfer<T> (TS 5.4+ / TS 5.9+)
// Problem: Without NoInfer, 'defaultVal' will widen 'T' to include typos!
// Solution: Wrap secondary parameter in NoInfer<T>
function createSelect<T extends string>(
  options: T[],
  defaultOption: NoInfer<T> // Compiler will NOT infer T from this argument!
): { current: T } {
  return { current: defaultOption };
}

// ✅ Correct usage: T is inferred as "light" | "dark"
const themeSelect = createSelect(['light', 'dark'], 'light');

// ❌ Caught at compile-time: Argument '"neon"' is not assignable to '"light" | "dark"'!
// Without NoInfer<T>, TypeScript would have silently widened T to "light" | "dark" | "neon"!
// const broken = createSelect(['light', 'dark'], 'neon');`
        },
        quiz: [
          {
            id: 'q1',
            question: 'What is the primary purpose of the modern NoInfer<T> utility type introduced in TypeScript 5.4+?',
            options: [
              'It turns any generic type into a runtime error if undefined',
              'It prevents TypeScript from using that specific parameter candidate to infer the type argument T',
              'It converts all string types to numbers automatically',
              'It completely disables type checking for that function'
            ],
            correctIndex: 1,
            explanation: 'NoInfer<T> explicitly prevents TypeScript from inferring type parameter T from that argument position, ensuring T is inferred only from primary arguments.'
          }
        ],
        badgeReward: 'Utility Virtuoso'
      }
    ]
  },

  // CHAPTER 5
  {
    id: 'ch-advanced-types',
    number: 5,
    title: 'Advanced Types & Type-Level Metaprogramming',
    subtitle: 'Harness the Turing-complete type engine for compile-time computation',
    description: 'Master Conditional Types, Distributive Conditionals, pattern matching with the infer keyword, Mapped Types with Key Remapping (as), Template Literal Types, and recursive deep utilities.',
    level: 'Master',
    iconName: 'Sparkles',
    color: 'from-purple-500 to-indigo-600',
    gradient: 'from-purple-500/20 via-indigo-500/10 to-transparent',
    topics: [
      {
        id: 'conditional-types-distributed',
        title: 'Conditional Types: T extends U ? X : Y & Distributed Unions',
        subtitle: 'If-Else branch logic computed entirely inside the type system',
        chapterId: 'ch-advanced-types',
        level: 'Master',
        estimatedMinutes: 9,
        summary: 'Conditional types introduce ternary logic to the type level (T extends U ? X : Y). When applied to naked type parameters over unions, they distribute across each member, enabling filtering utilities like Exclude and Extract.',
        realWorldScenarioTitle: 'Dynamic Return Types based on Flag Arguments',
        realWorldScenarioDescription: 'An API fetcher that returns a single Item when given id: string, but returns Item[] when given id: string[]. Conditional types select the exact return type without messy runtime overloads.',
        mentalModelAnalogy: 'Think of conditional types like a sorting gate at a coin sorter. A mixture of coins rolls in; dimes drop into one slot, quarters drop into another. Distributed conditionals sort every union member individually.',
        underTheHoodNotes: [
          'A naked type parameter T in T extends U ? X : Y automatically distributes over unions: (A | B) extends U becomes (A extends U ? X : Y) | (B extends U ? X : Y).',
          'To prevent distribution, wrap both sides in square brackets: [T] extends [U] ? X : Y.',
          'Built-in Exclude<T, U> is implemented as: T extends U ? never : T.'
        ],
        keyTakeaways: [
          'Conditional types enable type-level branching logic: T extends U ? X : Y.',
          'Distributive conditionals automatically unpack and filter union members.',
          'Exclude<T, U> and Extract<T, U> are built on distributive conditional types.'
        ],
        codeSample: {
          title: 'Conditional Types & Union Distribution',
          description: 'Building Exclude and dynamic response types',
          language: 'typescript',
          code: `// --- 1. How Exclude is built ---
type CustomExclude<T, U> = T extends U ? never : T;

// 'string' extends 'boolean' ? never : 'string' -> 'string'
// 'number' extends 'boolean' ? never : 'number' -> 'number'
// 'boolean' extends 'boolean' ? never : 'boolean' -> never
type PrimitivesWithoutBool = CustomExclude<string | number | boolean, boolean>; 
// Result: string | number

// --- 2. Dynamic Return Type based on input format ---
type FetchResult<TId extends string | string[]> = 
  TId extends string[] ? string[] : string;

function fetchResource<T extends string | string[]>(id: T): FetchResult<T> {
  if (Array.isArray(id)) {
    return id.map(i => \`Item: \${i}\`) as FetchResult<T>;
  }
  return \`Item: \${id}\` as FetchResult<T>;
}

const single = fetchResource('123'); // Inferred as: string
const multiple = fetchResource(['a', 'b']); // Inferred as: string[]`
        },
        quiz: [
          {
            id: 'q1',
            question: 'How do you prevent a conditional type T extends U ? X : Y from distributing across a union T?',
            options: [
              'Use the no-distribute pragma comment',
              'Wrap both T and U in square brackets: [T] extends [U] ? X : Y',
              'Declare T as readonly',
              'Cast T to unknown'
            ],
            correctIndex: 1,
            explanation: 'Wrapping the type parameter in tuple brackets ([T] extends [U]) suppresses distributive behavior and treats the union as a single whole entity.'
          }
        ],
        badgeReward: 'Conditional Master'
      },
      {
        id: 'infer-keyword-pattern-matching',
        title: 'The infer Keyword: ReturnType, Parameters & Awaited',
        subtitle: 'Pattern matching and extracting hidden types from deep signatures',
        chapterId: 'ch-advanced-types',
        level: 'Master',
        estimatedMinutes: 10,
        summary: 'The infer keyword declares a type variable inside the condition of a conditional type to extract types from inside functions, promises, arrays, and classes without explicit type annotations.',
        realWorldScenarioTitle: 'Unnesting Deep Async Promises & Redux Action Creators',
        realWorldScenarioDescription: 'Extracting the resolved payload of deeply nested Promise<Promise<ApiResponse<User>>> into bare User using the modern Awaited<T> utility.',
        mentalModelAnalogy: 'Think of infer like regex capture groups in text matching. In /user-(\\d+)/, the parentheses capture the digits. In T extends Promise<infer R>, infer R captures whatever type is locked inside the Promise.',
        underTheHoodNotes: [
          'infer can only be used within the extends clause of a conditional type.',
          'ReturnType<T> is defined as: T extends (...args: any[]) => infer R ? R : any.',
          'Parameters<T> is defined as: T extends (...args: infer P) => any ? P : never.'
        ],
        keyTakeaways: [
          'infer extracts inner types from existing signatures and generic wrappers.',
          'Powers core utility types like ReturnType, Parameters, and Awaited.',
          'Enables pattern matching against function arguments and array element types.'
        ],
        codeSample: {
          title: 'Extracting Types with infer',
          description: 'Building custom ReturnType and ElementType extractors',
          language: 'typescript',
          code: `// --- 1. Custom ReturnType ---
type MyReturnType<T> = T extends (...args: any[]) => infer R ? R : never;

function authenticateUser() {
  return { id: 'u_101', role: 'admin', loggedInAt: new Date() };
}

// Automatically extracts the exact return shape:
type AuthState = MyReturnType<typeof authenticateUser>;
// AuthState = { id: string; role: string; loggedInAt: Date; }

// --- 2. Extracting Array Element Type ---
type Flatten<T> = T extends Array<infer Element> ? Element : T;

type NumberList = Flatten<number[]>; // Result: number
type SoloString = Flatten<string>;   // Result: string (not an array)`
        },
        quiz: [
          {
            id: 'q1',
            question: 'Where can the infer keyword be legally declared in TypeScript?',
            options: [
              'Inside any interface or type alias body',
              'Only inside the extends clause of a conditional type',
              'Inside function parameter lists',
              'Inside class constructor signatures'
            ],
            correctIndex: 1,
            explanation: 'infer is only permitted within the condition test of a conditional type (e.g., T extends (infer R)[] ? R : T).'
          }
        ],
        badgeReward: 'Type Extraction Wizard'
      },
      {
        id: 'mapped-types-key-remapping',
        title: 'Mapped Types & Key Remapping (as [NewKey])',
        subtitle: 'Transforming property names, prefixes, and modifiers systematically',
        chapterId: 'ch-advanced-types',
        level: 'Master',
        estimatedMinutes: 9,
        summary: 'Mapped Types iterate over keys to produce transformed object contracts. TypeScript supports Key Remapping using the as clause to dynamically rename properties, prefix getters (e.g. getName()), and filter keys.',
        realWorldScenarioTitle: 'Generating Event Emitter Listeners & Reactive Getters',
        realWorldScenarioDescription: 'Transforming an object { name: string; age: number } into { onNameChange: (val: string) => void; onAgeChange: (val: number) => void } automatically.',
        mentalModelAnalogy: 'Think of mapped types like array.map(), but operating at compile-time over property keys instead of runtime numbers. Key remapping acts like an assembly line stamp renaming each label before boxing.',
        underTheHoodNotes: [
          'Syntax: { [K in keyof T as NewKeyType]: T[K] }.',
          'Returning never in the as clause strips that property completely from the resulting type.',
          'Supports template literal string transformations like Capitalize<string & K>.'
        ],
        keyTakeaways: [
          'Mapped types iterate over property unions to build transformed objects.',
          'Use the as clause to rename keys or filter keys by returning never.',
          'Combine with template literals for ergonomic getter/setter generation.'
        ],
        codeSample: {
          title: 'Generating Getters with Key Remapping',
          description: 'Automating getter method signatures from state interfaces',
          language: 'typescript',
          code: `interface UserState {
  name: string;
  email: string;
  age: number;
}

// Transform every property 'foo' into a getter 'getFoo(): Type'
type Getters<T> = {
  [K in keyof T as \`get\${Capitalize<string & K>}\`]: () => T[K];
};

type UserStateGetters = Getters<UserState>;
/* Result:
{
  getName: () => string;
  getEmail: () => string;
  getAge: () => number;
}
*/

// Filter keys by type using 'as never':
type OnlyStringKeys<T> = {
  [K in keyof T as T[K] extends string ? K : never]: T[K];
};

type StringFieldsOnly = OnlyStringKeys<UserState>;
// Result: { name: string; email: string; } (age is stripped!)`
        },
        quiz: [
          {
            id: 'q1',
            question: 'How do you omit a specific key from a mapped type during key remapping?',
            options: [
              'By setting the value type to undefined',
              'By remapping the key to never in the as clause',
              'By using delete K',
              'By marking the key with -?'
            ],
            correctIndex: 1,
            explanation: 'In key remapping, if the as clause evaluates to never, TypeScript filters out that property from the resulting object type.'
          }
        ],
        badgeReward: 'Mapped Type Engineer'
      },
      {
        id: 'template-literal-types',
        title: 'Template Literal Types & String Interpolation',
        subtitle: 'Compile-time string grammar, routing paths, and CSS units',
        chapterId: 'ch-advanced-types',
        level: 'Master',
        estimatedMinutes: 8,
        summary: 'Template Literal Types bring string interpolation into the type universe (${Prefix}_${Suffix}). They combine unions into cartesian product combinations, powering strictly-typed routing paths, CSS measurement units, and event names.',
        realWorldScenarioTitle: 'Type-Safe REST API Paths & CSS Design Systems',
        realWorldScenarioDescription: 'Validating that routing paths strictly start with /api/v1/ and CSS spacing properties strictly end with px or rem, eliminating runtime string formatting bugs.',
        mentalModelAnalogy: 'Think of template literal types like a slot machine with multiple spinning wheels. Wheel 1 has ["get", "post"]; Wheel 2 has ["/users", "/posts"]. The machine produces every valid combination automatically.',
        underTheHoodNotes: [
          'Interpolating two unions (${A}_${B}) computes their Cartesian product union.',
          'Built-in intrinsic string utilities: Uppercase<S>, Lowercase<S>, Capitalize<S>, Uncapitalize<S>.',
          'TypeScript can deconstruct template literal strings using infer within conditional types.'
        ],
        keyTakeaways: [
          'Template literal types enforce strict string formatting at compile time.',
          'Cartesian products simplify modeling multi-axis configurations (e.g. padding-top, margin-left).',
          'Use with infer to parse string parameters from route templates like /user/:id.'
        ],
        codeSample: {
          title: 'Template Literal Types in Action',
          description: 'Type-safe event names and CSS measurements',
          language: 'typescript',
          code: `// Cartesian Product Event Matrix
type Entity = 'user' | 'order' | 'product';
type Action = 'created' | 'updated' | 'deleted';

// Computes 9 exact event strings: "user_created" | "user_updated" | ...
type DomainEvent = \`\${Entity}_\${Action}\`;

function subscribe(event: DomainEvent, callback: () => void) {
  console.log(\`Subscribed to \${event}\`);
}

subscribe('user_created', () => {}); // Valid
// Error: Argument of type '"user_archived"' is not assignable to parameter of type 'DomainEvent'.
// subscribe('user_archived', () => {});

// CSS Measurement Validator
type Unit = 'px' | 'rem' | 'em' | '%';
type CSSDimension = \`\${number}\${Unit}\`;

const margin: CSSDimension = '16px';  // Valid
const padding: CSSDimension = '2.5rem'; // Valid
// const invalid: CSSDimension = '16'; // Error: missing unit!`
        },
        quiz: [
          {
            id: 'q1',
            question: 'What is the evaluated result of type B = `${"top" | "bottom"}-${"left" | "right"}`; ?',
            options: [
              'string',
              '"top-left" | "top-right" | "bottom-left" | "bottom-right"',
              '["top", "bottom", "left", "right"]',
              '"top-bottom-left-right"'
            ],
            correctIndex: 1,
            explanation: 'Template literal types compute the Cartesian product of the constituent unions, resulting in 4 combinations.'
          }
        ],
        badgeReward: 'String Type Virtuoso'
      },
      {
        id: 'recursive-types-deep-utilities',
        title: 'Recursive Types & Deep Utilities: DeepReadonly<T>',
        subtitle: 'Traversing arbitrarily nested trees and JSON document graphs',
        chapterId: 'ch-advanced-types',
        level: 'Master',
        estimatedMinutes: 9,
        summary: 'Recursive types refer to themselves in their own definitions. They are essential for modeling recursive structures like JSON ASTs, filesystem directory trees, and building deep utility types like DeepReadonly<T> and DeepPartial<T>.',
        realWorldScenarioTitle: 'JSON Abstract Syntax Trees & Nested Config Immutability',
        realWorldScenarioDescription: 'Enterprise configuration trees with arbitrary nesting. DeepReadonly locks every level of nested objects and arrays against mutation.',
        mentalModelAnalogy: 'Think of recursive types like Russian Matryoshka nesting dolls. You open a doll, and inside is another doll with the exact same characteristics. The type engine recursively descends until reaching primitive values.',
        underTheHoodNotes: [
          'TypeScript 3.7+ officially supports direct and circular recursive type aliases.',
          'The compiler imposes a recursion depth limit (typically 50-100 levels) to prevent compiler stack overflows.',
          'Always provide a termination base case (e.g. primitives and functions) to halt recursion.'
        ],
        keyTakeaways: [
          'Recursive types model arbitrary trees (JSON, DOM ASTs, file systems).',
          'Deep utilities recurse on object properties while leaving primitives and functions intact.',
          'Always safeguard against infinite recursion on circular object references.'
        ],
        codeSample: {
          title: 'DeepReadonly & JSONValue Implementation',
          description: 'Building deep recursive modifiers',
          language: 'typescript',
          code: `// 1. Recursive JSON Value Model
type JSONPrimitive = string | number | boolean | null;
type JSONObject = { [key: string]: JSONValue };
type JSONArray = JSONValue[];
type JSONValue = JSONPrimitive | JSONObject | JSONArray;

// 2. Recursive DeepReadonly
type DeepReadonly<T> = T extends Function | JSONPrimitive
  ? T
  : T extends Array<infer Item>
  ? ReadonlyArray<DeepReadonly<Item>>
  : { readonly [K in keyof T]: DeepReadonly<T[K]> };

interface SystemConfig {
  database: {
    connection: {
      host: string;
      ports: number[];
    };
  };
}

const config: DeepReadonly<SystemConfig> = {
  database: {
    connection: {
      host: 'localhost',
      ports: [5432, 5433]
    }
  }
};

// Error: Cannot assign to 'host' because it is a read-only property.
// config.database.connection.host = 'remote';
// Error: Property 'push' does not exist on type 'readonly number[]'.
// config.database.connection.ports.push(9999);`
        },
        quiz: [
          {
            id: 'q1',
            question: 'What is necessary in a recursive type definition to prevent compiler recursion limit crashes?',
            options: [
              'A base case condition that returns without recursing for primitives and functions',
              'A tsconfig flag: "allowInfiniteRecursion": true',
              'Declaring all properties as optional',
              'Using classes instead of type aliases'
            ],
            correctIndex: 0,
            explanation: 'Recursive types must terminate at a base case (e.g., primitives, functions, or arrays) so the compiler does not loop indefinitely.'
          }
        ],
        badgeReward: 'Recursion Mastermind'
      }
    ]
  },

  // CHAPTER 6
  {
    id: 'ch-modern-ts5',
    number: 6,
    title: 'Modern TypeScript (5.x – 6.0+) & Strict Architecture',
    subtitle: 'TS 5.8 – 6.0 standards, Project Corsa / TS 7 native engine, and zero-runtime type stripping',
    description: 'Master erasableSyntaxOnly & Node native type stripping, modern tsconfig strict flags (noUncheckedIndexedAccess, exactOptionalPropertyTypes), TS 6.0 defaults, satisfies operator, and TC39 Stage 3 Decorators.',
    level: 'Master',
    iconName: 'Zap',
    color: 'from-blue-600 to-indigo-700',
    gradient: 'from-blue-600/20 via-indigo-700/10 to-transparent',
    topics: [
      {
        id: 'satisfies-operator-validation',
        title: 'The satisfies Operator: Safe Validation without Widening',
        subtitle: 'Validate conformity to an interface while preserving exact inferred types',
        chapterId: 'ch-modern-ts5',
        level: 'Master',
        estimatedMinutes: 9,
        summary: 'Introduced in TypeScript 4.9, the satisfies operator allows developers to validate that an expression matches a type contract without widening the variable to that contract, preserving exact literal types and autocompletion.',
        realWorldScenarioTitle: 'Theme Palettes & Router Configurations',
        realWorldScenarioDescription: 'Validating that a theme palette contains valid CSS hex codes or RGB tuples without losing the exact type of individual color values (avoiding string | number[] union confusion).',
        mentalModelAnalogy: 'A type annotation (const x: Type) is like putting a label on a box: once labeled, you only know what the label says. The satisfies operator is like an X-ray scanner: it confirms the box satisfies safety rules, but you still see the exact item inside.',
        underTheHoodNotes: [
          'const x: T widens x to type T, losing specific literal details.',
          'const x = { ... } satisfies T validates compatibility, but keeps the exact inferred subtype.',
          'Prevents runtime errors where union property methods (.toUpperCase() on string | number[]) are blocked.'
        ],
        keyTakeaways: [
          'Use satisfies when you want to validate a contract without widening types.',
          'Preserves exact string/number literals and property sets.',
          'Eliminates unnecessary type assertions (as const) and union narrowing hassles.'
        ],
        codeSample: {
          title: 'Type Annotation vs. satisfies Operator',
          description: 'Preserving specific property types with satisfies',
          language: 'typescript',
          code: `type RGB = [red: number, green: number, blue: number];
type Color = string | RGB;

// ❌ OLD APPROACH: Type annotation widens every value to 'string | RGB'
const themeBad: Record<string, Color> = {
  primary: '#3178C6',
  secondary: [255, 100, 0]
};
// Error! TypeScript doesn't know if 'primary' is string or RGB tuple!
// themeBad.primary.toUpperCase();

// ✅ MODERN TS 5.x APPROACH: 'satisfies' validates AND preserves exact types!
const themeGood = {
  primary: '#3178C6',
  secondary: [255, 100, 0]
} satisfies Record<string, Color>;

// Works flawlessly! TypeScript knows 'primary' is definitely a string:
console.log(themeGood.primary.toUpperCase()); // '#3178C6'
// And knows 'secondary' is definitely an array tuple:
console.log(themeGood.secondary[0]); // 255`
        },
        quiz: [
          {
            id: 'q1',
            question: 'What is the primary advantage of satisfies over a standard type annotation (const x: T)?',
            options: [
              'satisfies executes runtime validations using JSON schema',
              'satisfies validates conformity to T while retaining the variable’s exact inferred literal type',
              'satisfies allows undeclared extra properties without error',
              'satisfies automatically freezes the object at runtime'
            ],
            correctIndex: 1,
            explanation: 'satisfies checks that the expression satisfies the type, but does not widen the inferred type of the variable to that contract.'
          }
        ],
        badgeReward: 'Satisfies Pioneer'
      },
      {
        id: 'const-type-parameters',
        title: 'Const Type Parameters (<const T>) in TS 5.0+',
        subtitle: 'Automatic as const inference without requiring caller annotations',
        chapterId: 'ch-modern-ts5',
        level: 'Master',
        estimatedMinutes: 8,
        summary: 'TypeScript 5.0 introduced Const Type Parameters (<const T>). When callers pass object or array literals into a generic function, TypeScript automatically infers the most specific readonly literal types without callers having to write "as const".',
        realWorldScenarioTitle: 'Zero-Boilerplate Route & Schema Builders',
        realWorldScenarioDescription: 'Building a createRoutes() helper where callers provide route definitions. In TS 4, callers had to append as const everywhere; TS 5.0 does it automatically.',
        mentalModelAnalogy: 'Think of const type parameters like an automatic snapshot camera at a finish line. The caller doesn’t need to pose or ask for a freeze-frame; the camera automatically freezes every runner in exact millimeter positions.',
        underTheHoodNotes: [
          'Syntax: function defineRoutes<const T extends readonly string[]>(routes: T): T.',
          'Infers tuples as readonly [A, B] rather than widened string[].',
          'Eliminates friction when authoring developer-facing utility libraries and SDKs.'
        ],
        keyTakeaways: [
          'Prevents literal widening at generic function call sites.',
          'Eliminates the repetitive need for callers to suffix arguments with "as const".',
          'Essential for type-safe routing, schema validation, and state machine builders.'
        ],
        codeSample: {
          title: 'Const Type Parameter Implementation',
          description: 'Automatic literal inference without "as const"',
          language: 'typescript',
          code: `// TS 5.0+ Const Type Parameter
function createRoutes<const TRoutes extends readonly string[]>(routes: TRoutes): TRoutes {
  return routes;
}

// In TS 4.x: Inferred as string[] unless caller wrote "as const"
// In TS 5.x: Automatically inferred as readonly ["/home", "/dashboard", "/settings"]!
const routes = createRoutes(['/home', '/dashboard', '/settings']);

type AvailableRoute = typeof routes[number];
// AvailableRoute is exact: "/home" | "/dashboard" | "/settings"`
        },
        quiz: [
          {
            id: 'q1',
            question: 'What does adding const to a generic parameter <const T> accomplish?',
            options: [
              'It turns the function into a constant expression evaluated at compile time',
              'It instructs TypeScript to infer the argument with as const literal precision by default',
              'It forces the parameter to be a primitive number',
              'It forbids passing arrays as arguments'
            ],
            correctIndex: 1,
            explanation: '<const T> causes TypeScript to default to const-style literal inference for arguments passed to that type parameter.'
          }
        ],
        badgeReward: 'Const Inference Champion'
      },
      {
        id: 'tsconfig-strict-mode',
        title: 'tsconfig.json Architecture, erasableSyntaxOnly & TS 6.0+ Standards',
        subtitle: 'noUncheckedIndexedAccess, Node native type stripping, and Project Corsa',
        chapterId: 'ch-modern-ts5',
        level: 'Master',
        estimatedMinutes: 9,
        summary: 'A deep architectural dive into modern tsconfig.json configurations. Master essential non-default flags like noUncheckedIndexedAccess and exactOptionalPropertyTypes, leverage erasableSyntaxOnly (TS 5.8+) for Node.js native type stripping, and prepare for TypeScript 6.0 defaults and TypeScript 7.0 (Project Corsa 10x Go native compiler).',
        realWorldScenarioTitle: 'Native Node.js Execution & Zero-Crash Production Arrays',
        realWorldScenarioDescription: 'Preventing production indexing crashes where users[10] returns undefined without warning, and configuring erasableSyntaxOnly so modern Node.js 22/23+ executes .ts files natively without compilation steps.',
        mentalModelAnalogy: 'Think of tsconfig.json like the safety protocol of an autonomous vehicle. Basic mode lets you drive anywhere; "strict" + noUncheckedIndexedAccess installs 360-degree LiDAR sensors so your code never blindly reverses into an empty array index.',
        underTheHoodNotes: [
          'noUncheckedIndexedAccess: Automatically appends | undefined to all array index lookups (arr[0]) and Record index signatures, stopping thousands of Cannot read properties of undefined runtime errors.',
          'erasableSyntaxOnly (TS 5.8+): Enforces that all TS code can be executed natively by Node.js type strippers. It forbids non-erasable legacy syntax (enums, namespaces, parameter properties) in favor of plain JS objects with as const.',
          'exactOptionalPropertyTypes: Enforces that { prop?: string } means the property may be omitted, but cannot be assigned explicit undefined unless typed as string | undefined.',
          'TypeScript 6.0 & 7.0 (Project Corsa): TS 6.0 makes strict: true and module: "esnext" defaults, adds built-in Temporal API types, and deprecates baseUrl and moduleResolution: "node" in favor of "bundler". Project Corsa provides a 10x faster native Go compiler engine.'
        ],
        keyTakeaways: [
          'Enable noUncheckedIndexedAccess for true array and dictionary indexing safety.',
          'Enable erasableSyntaxOnly: true in TS 5.8+ for seamless Node native type stripping.',
          'Adopt moduleResolution: "bundler" and prepare for TypeScript 6.0 defaults.'
        ],
        codeSample: {
          title: '2026 Production-Grade tsconfig.json (TS 5.8 – 6.0 Baseline)',
          description: 'Enterprise compiler configuration with native type stripping and indexing safety',
          language: 'json',
          code: `{
  "compilerOptions": {
    /* 2026 Baseline Language & Environment */
    "target": "ES2023",
    "module": "ESNext",
    "moduleResolution": "bundler",
    "lib": ["ES2023", "DOM", "DOM.Iterable"],
    
    /* Strict Type-Checking & Indexing Safety */
    "strict": true,
    "noImplicitAny": true,
    "strictNullChecks": true,
    "noUncheckedIndexedAccess": true,       // arr[0] is T | undefined (Prevents Crashes!)
    "exactOptionalPropertyTypes": true,     // { x?: string } != { x?: string | undefined }
    
    /* Modern Node Native Type Stripping (TS 5.8+) */
    "erasableSyntaxOnly": true,             // Disallows legacy enums/namespaces for pure Node type stripping
    "verbatimModuleSyntax": true,          // Enforces explicit 'import type'
    "isolatedModules": true,
    "noEmit": true,
    
    /* Compiler Optimization */
    "skipLibCheck": true
  }
}`
        },
        quiz: [
          {
            id: 'q1',
            question: 'What is the purpose of the "erasableSyntaxOnly" flag introduced in TypeScript 5.8+?',
            options: [
              'It erases all source files after successful compilation',
              'It prohibits non-erasable TypeScript-only syntax (enums, namespaces, parameter properties) so files can run directly in Node.js native type stripping',
              'It forces all comments to be removed from emitted JavaScript',
              'It turns all types into any'
            ],
            correctIndex: 1,
            explanation: 'erasableSyntaxOnly ensures all TypeScript constructs in the file can be cleanly stripped away as annotations, allowing native Node.js runtimes to execute .ts files without a build step.'
          },
          {
            id: 'q2',
            question: 'Why is "noUncheckedIndexedAccess: true" critical in production applications?',
            options: [
              'It speeds up array .map() calls by 20%',
              'It automatically includes | undefined on array and record lookups (e.g. arr[i]), preventing unchecked property access on undefined elements',
              'It prevents objects from having more than 10 keys',
              'It converts all arrays into Sets'
            ],
            correctIndex: 1,
            explanation: 'In standard TS, arr[0] is typed as T even if the array is empty! noUncheckedIndexedAccess fixes this by forcing arr[0] to be T | undefined.'
          }
        ],
        badgeReward: 'Compiler Authority'
      },
      {
        id: 'module-resolution-bundler',
        title: 'Modern Module Resolution: "bundler" & verbatimModuleSyntax',
        subtitle: 'Ending ESM vs. CommonJS confusion in modern Vite and Next.js stacks',
        chapterId: 'ch-modern-ts5',
        level: 'Master',
        estimatedMinutes: 9,
        summary: 'TypeScript 5 introduced moduleResolution: "bundler" and verbatimModuleSyntax to resolve years of ESM/CJS packaging friction. Learn how to use type-only imports (import type) to eliminate ghost runtime imports in bundlers.',
        realWorldScenarioTitle: 'Preventing Circular Dependencies & Bloated Production Bundles',
        realWorldScenarioDescription: 'Importing an interface from a large backend file. Without import type, the bundler accidentally includes the entire 5MB heavy dependency in the frontend bundle.',
        mentalModelAnalogy: 'Think of type imports like an inspector with an X-ray badge versus a freight delivery truck. An import type only inspects the manifest and leaves at the gate; a standard import backs a heavy cargo truck into your bundle.',
        underTheHoodNotes: [
          '"moduleResolution": "bundler" models modern bundlers (Vite, esbuild, webpack 5) that allow extensionless imports and package.json "exports".',
          'verbatimModuleSyntax enforces that any import used only for types MUST be written as import type.',
          'Eliminates ambiguous elision rules where tsc guesses whether an import is runtime code or a type.'
        ],
        keyTakeaways: [
          'Use "moduleResolution": "bundler" for Vite, Next.js, and modern bundler stacks.',
          'Use "verbatimModuleSyntax": true to enforce explicit import type declarations.',
          'Prevents bundlers from accidentally pulling in heavyweight node-only modules.'
        ],
        codeSample: {
          title: 'Explicit Type Imports with verbatimModuleSyntax',
          description: 'Preventing side-effects and unused bundle bloat',
          language: 'typescript',
          code: `// ✅ CLEAN: Type-only import completely erased from bundle output
import type { UserProfile, UserRole } from './models/user';

// Runtime import: Only code that actually executes at runtime
import { calculateTax } from './utils/tax';

export function renderUserBadge(user: UserProfile) {
  return \`Role: \${user.role}\`;
}

// Inline type import
import { type DatabaseConnection, connectDB } from './db';`
        },
        quiz: [
          {
            id: 'q1',
            question: 'What is the purpose of verbatimModuleSyntax in TypeScript 5.0+?',
            options: [
              'It converts all CommonJS require() calls to ESM imports at runtime',
              'It enforces that imports without "type" are strictly emitted as runtime imports, eliminating compiler guessing',
              'It compiles TypeScript code without syntax validation',
              'It forces all module files to be formatted with Prettier'
            ],
            correctIndex: 1,
            explanation: 'verbatimModuleSyntax guarantees predictable emit: if you write import type, it is erased; if you write import, it is preserved, preventing mysterious bundle side-effects.'
          }
        ],
        badgeReward: 'Module Resolution Pro'
      },
      {
        id: 'stage-3-decorators',
        title: 'Stage 3 Decorators & Metadata Architecture',
        subtitle: 'The modern standardized TC39 decorator specification in TS 5.0+',
        chapterId: 'ch-modern-ts5',
        level: 'Master',
        estimatedMinutes: 9,
        summary: 'TypeScript 5.0 adopts the official TC39 Stage 3 Decorator standard, replacing experimental decorators. Learn how class, method, getter, and field decorators operate natively without requiring experimentalDecorators.',
        realWorldScenarioTitle: 'Logging, Metrics & Execution Timing Middleware',
        realWorldScenarioDescription: 'Applying an @logged or @rateLimit decorator to API service methods to record Prometheus execution metrics automatically across microservices.',
        mentalModelAnalogy: 'Think of a decorator like a gift-wrapping machine. The original method is the gift; the decorator wraps it in a protective outer layer (logging, validation, caching) without altering what is inside the box.',
        underTheHoodNotes: [
          'Stage 3 decorators do not require "experimentalDecorators": true in tsconfig.',
          'Method decorators receive the target method and a context object containing kind ("method"), name, and addInitializer.',
          'Decorators cannot mutate parameter types, preserving static type safety.'
        ],
        keyTakeaways: [
          'TS 5.0 implements standard TC39 Stage 3 decorators.',
          'Does not require legacy experimental flags.',
          'Ideal for cross-cutting concerns: logging, memoization, and authorization checks.'
        ],
        codeSample: {
          title: 'TC39 Stage 3 Method Decorator',
          description: 'Building an execution logger decorator',
          language: 'typescript',
          code: `// Modern Stage 3 Method Decorator
function loggedMethod<This, Args extends any[], Return>(
  target: (this: This, ...args: Args) => Return,
  context: ClassMethodDecoratorContext<This, (this: This, ...args: Args) => Return>
) {
  const methodName = String(context.name);

  return function (this: This, ...args: Args): Return {
    console.log(\`[START] \${methodName} called with args:\`, args);
    const start = performance.now();
    const result = target.call(this, ...args);
    const end = performance.now();
    console.log(\`[END] \${methodName} executed in \${(end - start).toFixed(2)}ms\`);
    return result;
  };
}

class InvoiceService {
  @loggedMethod
  public generateInvoice(customerId: string, amount: number): string {
    return \`INV-\${customerId}-\${amount}\`;
  }
}`
        },
        quiz: [
          {
            id: 'q1',
            question: 'Do modern TypeScript 5.0+ Stage 3 Decorators require "experimentalDecorators": true in tsconfig?',
            options: [
              'Yes, decorators are still experimental in ESNext',
              'No, they are built into the official language and conform to the standard TC39 specification',
              'Only when applied to class getters',
              'Yes, and they also require reflect-metadata'
            ],
            correctIndex: 1,
            explanation: 'TypeScript 5.0 implemented the official TC39 Stage 3 Decorator specification, which works out-of-the-box without experimentalDecorators.'
          }
        ],
        badgeReward: 'Decorator Specialist'
      }
    ]
  },

  // CHAPTER 7
  {
    id: 'ch-enterprise-patterns',
    number: 7,
    title: 'Enterprise Production Patterns & Performance',
    subtitle: 'Scalable architecture, ambient declarations, schema validation, and compiler diagnostics',
    description: 'Master Ambient Declarations (.d.ts), Branded/Nominal Types, Runtime Validation Bridges (Zod & Standard Schema vs. "as Type" traps), Result Monads for type-safe error handling, and compiler performance profiling with tsc --extendedDiagnostics.',
    level: 'Master',
    iconName: 'Shield',
    color: 'from-indigo-600 to-blue-700',
    gradient: 'from-indigo-600/20 via-blue-700/10 to-transparent',
    topics: [
      {
        id: 'ambient-declarations-dts',
        title: 'Ambient Declarations, .d.ts Files & Module Augmentation',
        subtitle: 'Typing untyped libraries, global browser APIs, and process.env',
        chapterId: 'ch-enterprise-patterns',
        level: 'Master',
        estimatedMinutes: 9,
        summary: 'Ambient declarations (declare global, declare module, and .d.ts files) describe existing JavaScript code or runtime environments to the compiler without emitting JavaScript output.',
        realWorldScenarioTitle: 'Strictly Typing process.env & Third-Party SDKs',
        realWorldScenarioDescription: 'Preventing process.env.DATABASE_URL from being inferred as string | undefined, ensuring every required environment variable is validated at compile-time.',
        mentalModelAnalogy: 'Think of a .d.ts file like a translator’s guide. If a legacy foreign library speaks raw JavaScript, the declaration file translates its dialect into precise TypeScript instructions for your IDE without altering the original book.',
        underTheHoodNotes: [
          'Ambient declarations use the declare keyword and contain no executable implementation.',
          'Module Augmentation allows adding new methods or properties to existing npm packages.',
          'Never put runtime code inside .d.ts files; they are strictly type definition containers.'
        ],
        keyTakeaways: [
          '.d.ts files provide type definitions without emitting JavaScript.',
          'Use declare global to augment window, process.env, or NodeJS globals.',
          'Use declare module "package-name" to augment third-party packages.'
        ],
        codeSample: {
          title: 'Environment & Global Augmentation',
          description: 'Type-safe environment variables and window globals',
          language: 'typescript',
          code: `// --- env.d.ts: Augmenting NodeJS ProcessEnv ---
declare namespace NodeJS {
  interface ProcessEnv {
    readonly NODE_ENV: 'development' | 'production' | 'test';
    readonly PORT: string;
    readonly DATABASE_URL: string;
    readonly JWT_SECRET: string;
  }
}

// Now process.env.NODE_ENV is strictly 'development' | 'production' | 'test'!
const isProd = process.env.NODE_ENV === 'production';

// --- globals.d.ts: Augmenting window ---
declare global {
  interface Window {
    analytics?: {
      track: (eventName: string, data?: Record<string, unknown>) => void;
    };
  }
}

window.analytics?.track('PURCHASE_COMPLETED', { total: 99 });`
        },
        quiz: [
          {
            id: 'q1',
            question: 'What is emitted to the output directory when compiling a pure .d.ts declaration file?',
            options: [
              'A minified .min.js file',
              'Nothing is emitted; .d.ts files are purely compile-time type definitions',
              'A source map file only',
              'A JSON schema representation'
            ],
            correctIndex: 1,
            explanation: '.d.ts files never emit JavaScript code; they exist solely to supply type definitions to the TypeScript compiler.'
          }
        ],
        badgeReward: 'Ambient Specialist'
      },
      {
        id: 'runtime-validation-zod',
        title: 'Runtime Validation Bridge: Zod, Standard Schema & The "as Type" Danger',
        subtitle: 'Why erased syntax creates boundary illusions & how schemas guarantee runtime safety',
        chapterId: 'ch-enterprise-patterns',
        level: 'Master',
        estimatedMinutes: 9,
        summary: 'The #1 dangerous mistake TypeScript developers make in production is blind casting: const user = (await res.json()) as User. Because TypeScript types are completely erased at runtime (Lesson 1.1), the cast provides ZERO runtime protection. If an API payload returns unexpected data, the app crashes. Learn how runtime schema validators (Zod, Valibot, ArkType) and the Standard Schema specification bridge runtime validation with compile-time type inference (z.infer<typeof Schema>).',
        realWorldScenarioTitle: 'The Silent API Contract Drift Disaster',
        realWorldScenarioDescription: 'A backend team alters an API payload from user.avatarUrl to user.profilePicture. The frontend casted res.json() as User, causing user.avatarUrl.trim() to throw Cannot read properties of undefined for thousands of customers. Zod intercepts invalid shapes at the boundary.',
        mentalModelAnalogy: 'Think of writing "as User" like stamping a fake passport yourself with a rubber stamp. You might fool your local mirror (the IDE), but when you hit the actual international border checkpoint (the runtime network boundary), border security does not care what rubber stamp you used. Zod is the official biometric customs scanner: it verifies real physical data before issuing a verified clearance certificate (z.infer<T>).',
        underTheHoodNotes: [
          'Type Assertion (as T) tells the compiler "trust me, shut up". It emits zero runtime checks and vanishes upon compilation.',
          'Zod defines a runtime schema object that actively inspects and parses unknown input data.',
          'z.infer<typeof Schema> automatically extracts the exact static TypeScript interface from the runtime schema, maintaining a single source of truth.',
          'Standard Schema standardizes runtime schema parsing across libraries with zero vendor lock-in.'
        ],
        keyTakeaways: [
          'Never use "as Type" on external network payloads (res.json()), localStorage, or user form inputs.',
          'Use Zod or Standard Schema validators at all network and input boundaries.',
          'Derive static TypeScript types directly from runtime schemas with z.infer<typeof Schema>.'
        ],
        codeSample: {
          title: 'The Runtime Validation Bridge with Zod',
          description: 'Validating external data and deriving static TypeScript contracts',
          language: 'typescript',
          code: `import { z } from 'zod';

// 1. Define Runtime Schema (Single Source of Truth)
export const UserProfileSchema = z.object({
  id: z.string().uuid(),
  email: z.string().email(),
  role: z.enum(['admin', 'editor', 'viewer']),
  metadata: z.object({
    loginCount: z.number().int().nonnegative()
  })
});

// 2. Automatically Derive Static TypeScript Type (Zero Redundancy!)
export type UserProfile = z.infer<typeof UserProfileSchema>;

// 3. The Runtime Validation Bridge at Network Boundary
async function fetchUserProfile(userId: string): Promise<UserProfile> {
  const response = await fetch(\`/api/users/\${userId}\`);
  const rawData: unknown = await response.json();

  // ❌ DANGEROUS: const user = rawData as UserProfile; // Erased at runtime!

  // ✅ PRODUCTION-GRADE: Validates runtime data AND narrows type:
  const parseResult = UserProfileSchema.safeParse(rawData);
  if (!parseResult.success) {
    console.error('Schema boundary validation failed:', parseResult.error.format());
    throw new Error(\`Invalid API contract: \${parseResult.error.message}\`);
  }

  return parseResult.data; // Guaranteed UserProfile at runtime & compile time!
}`
        },
        quiz: [
          {
            id: 'q1',
            question: 'What happens at runtime when executing "const data = (await res.json()) as UserAccount;"?',
            options: [
              'TypeScript validates each field in data against UserAccount and throws TypeError if invalid',
              'Absolutely nothing; "as UserAccount" is erased during compilation, so raw invalid data passes through silently',
              'The browser converts data into an immutable frozen object',
              'The runtime imports the UserAccount class automatically'
            ],
            correctIndex: 1,
            explanation: 'TypeScript types are completely erased at runtime. Type assertions (as Type) do not emit any runtime checks, meaning invalid API data will slip through and cause runtime crashes.'
          },
          {
            id: 'q2',
            question: 'How does z.infer<typeof UserSchema> improve code maintainability?',
            options: [
              'It forces all schema fields to be optional',
              'It automatically generates the static TypeScript type directly from the Zod schema, eliminating dual-maintenance of separate interfaces',
              'It compiles Zod schemas to WebAssembly for faster execution',
              'It converts Zod schemas into GraphQL types'
            ],
            correctIndex: 1,
            explanation: 'z.infer derives the static TypeScript type directly from the runtime schema, ensuring that any schema update automatically updates the TypeScript types with zero duplication.'
          }
        ],
        badgeReward: 'Schema Guardian'
      },
      {
        id: 'branded-nominal-types',
        title: 'Branded / Nominal Types: Preventing Primitive Obsession',
        subtitle: 'Compile-time barriers that prevent accidental mixing of strings and IDs',
        chapterId: 'ch-enterprise-patterns',
        level: 'Master',
        estimatedMinutes: 9,
        summary: 'Because TypeScript is structural, string is assignable to string everywhere. Branded Types (Nominal Typing) attach a unique compile-time tag to primitives, preventing accidental mixing of UserId, OrderId, sanitized HTML, and validated emails.',
        realWorldScenarioTitle: 'Preventing Catastrophic ID Swaps in Database Queries',
        realWorldScenarioDescription: 'A function deleteUser(userId, organizationId) accidentally called as deleteUser(orgId, userId). With plain strings, the compiler is silent. With Branded Types, it halts compilation immediately.',
        mentalModelAnalogy: 'Think of branded types like stamped government currency versus plain green paper. Both are paper (strings), but only paper bearing the unique holographic seal (brand) is accepted at the bank vault.',
        underTheHoodNotes: [
          'Implemented using intersection with a unique symbol: type Brand<K, T> = K & { readonly [__brand]: T }.',
          'Has zero runtime overhead: emitted code is a bare string or number.',
          'Guarantees validation occurred: only an authorized validator function can create a branded value.'
        ],
        keyTakeaways: [
          'Branded types prevent primitive obsession bugs (e.g. passing an OrderId where UserId was expected).',
          'Zero runtime footprint or performance penalty.',
          'Forces all inputs through validation gates before branding.'
        ],
        codeSample: {
          title: 'Branded Type Pattern Implementation',
          description: 'Type-safe unique IDs and validated emails',
          language: 'typescript',
          code: `declare const __brand: unique symbol;
type Brand<B, T> = T & { readonly [__brand]: B };

// Domain Branded Types
type UserId = Brand<'UserId', string>;
type OrderId = Brand<'OrderId', string>;
type ValidatedEmail = Brand<'ValidatedEmail', string>;

// Smart Constructor / Validator
function parseEmail(raw: string): ValidatedEmail {
  if (!raw.includes('@') || !raw.includes('.')) {
    throw new Error('Invalid email format');
  }
  return raw as ValidatedEmail;
}

function sendWelcomeEmail(to: ValidatedEmail) {
  console.log(\`Sending welcome email to: \${to}\`);
}

// Error: Argument of type 'string' is not assignable to 'ValidatedEmail'
// sendWelcomeEmail('user@test'); 

const safeEmail = parseEmail('alice@edxpro.in');
sendWelcomeEmail(safeEmail); // Valid!`
        },
        quiz: [
          {
            id: 'q1',
            question: 'What is the primary motivation for employing Branded Types in TypeScript?',
            options: [
              'To speed up string concatenation in the V8 engine',
              'To prevent accidental mixing of logically distinct primitive values (e.g. UserId vs OrderId)',
              'To enforce encryption of strings in memory',
              'To enable reflection at runtime'
            ],
            correctIndex: 1,
            explanation: 'Branded types simulate nominal typing to prevent "primitive obsession", ensuring developers cannot accidentally pass an OrderId into a parameter expecting a UserId.'
          }
        ],
        badgeReward: 'Brand Sentinel'
      },
      {
        id: 'type-safe-error-handling',
        title: 'Error Handling Architecture: Result Monads vs. Exceptions',
        subtitle: 'Modeling failures as data to eliminate uncaught runtime crashes',
        chapterId: 'ch-enterprise-patterns',
        level: 'Master',
        estimatedMinutes: 9,
        summary: 'In standard JavaScript, throw can throw anything, and TypeScript cannot type catch clauses beyond unknown. By adopting the Result / Either pattern ({ ok: true, data } | { ok: false, error }), functions explicitly document all possible errors in their return signatures.',
        realWorldScenarioTitle: 'Critical Payment & Auth Pipelines',
        realWorldScenarioDescription: 'A login service returning Result<User, InvalidPasswordError | UserNotFoundError>. The caller is forced by the compiler to handle both success and error branches.',
        mentalModelAnalogy: 'Throwing an exception is like tossing a live grenade over a wall and hoping someone catches it. A Result type is like handing over a sealed envelope marked "SUCCESS" or "FAILURE" directly to the recipient’s hands.',
        underTheHoodNotes: [
          'TypeScript cannot type thrown exceptions in function signatures (no throws keyword).',
          'Result types leverage Discriminated Unions to represent success and failure states as first-class data.',
          'Forces callers to handle errors before accessing success data.'
        ],
        keyTakeaways: [
          'TypeScript does not type-check thrown exceptions.',
          'Result types make errors explicit in the function return contract.',
          'Discriminated unions ensure error states must be checked before data access.'
        ],
        codeSample: {
          title: 'Result Type Architecture',
          description: 'Type-safe error handling without uncaught try/catch traps',
          language: 'typescript',
          code: `// The Result Type
type Result<T, E = Error> = 
  | { readonly ok: true; readonly data: T }
  | { readonly ok: false; readonly error: E };

// Constructors
function Ok<T>(data: T): Result<T, never> {
  return { ok: true, data };
}

function Err<E>(error: E): Result<never, E> {
  return { ok: false, error };
}

// Domain Service using Result
function parseJsonSafe<T>(jsonString: string): Result<T, string> {
  try {
    const parsed = JSON.parse(jsonString) as T;
    return Ok(parsed);
  } catch (err) {
    return Err((err as Error).message);
  }
}

// Caller usage:
const outcome = parseJsonSafe<{ token: string }>('{"token": "xyz"}');

if (outcome.ok) {
  // TypeScript knows 'outcome.data' exists!
  console.log('Success token:', outcome.data.token);
} else {
  // TypeScript knows 'outcome.error' exists!
  console.error('Parse failed:', outcome.error);
}`
        },
        quiz: [
          {
            id: 'q1',
            question: 'Why do many enterprise TypeScript architectures prefer Result types over throwing exceptions?',
            options: [
              'Because throwing exceptions in V8 crashes the Node.js process immediately',
              'Because TypeScript cannot express thrown exceptions in function return signatures, whereas Result types explicitly force error handling at compile-time',
              'Because try/catch blocks are deprecated in ECMAScript 2026',
              'Result types eliminate all memory allocations'
            ],
            correctIndex: 1,
            explanation: 'TypeScript has no typed throws mechanism. Result types turn failures into explicit discriminated union return values that the compiler forces callers to handle.'
          }
        ],
        badgeReward: 'Resilience Architect'
      },
      {
        id: 'compiler-performance-profiling',
        title: 'Compiler Performance & Type Optimization (tsc --extendedDiagnostics)',
        subtitle: 'Diagnosing slow builds, union explosion, and type-checker bottlenecks',
        chapterId: 'ch-enterprise-patterns',
        level: 'Master',
        estimatedMinutes: 9,
        summary: 'As codebases grow to hundreds of thousands of lines, poorly structured types can cause compilation times to soar. Learn to diagnose bottlenecks using tsc --extendedDiagnostics and avoid union explosions and excessive recursion.',
        realWorldScenarioTitle: 'Slashing CI Build Times from 8 Minutes to 45 Seconds',
        realWorldScenarioDescription: 'Diagnosing a bloated union type containing 10,000 combinations in an API schema. Replacing it with interfaces and keyof lookups reduced CI compilation time by 85%.',
        mentalModelAnalogy: 'Think of the TypeScript type checker like an engine calculating permutations. Adding a 10-item union to a 10-item union creates 100 paths; adding another creates 1,000 paths. Pruning unnecessary permutations keeps the engine running at turbo speed.',
        underTheHoodNotes: [
          'tsc --extendedDiagnostics displays Check time, Total types, and Instantiations.',
          'Interface hierarchies are cached by identity; massive intersections of anonymous types must be recomputed repeatedly.',
          'Use @ts-expect-error instead of @ts-ignore for testing type errors to prevent silent rot.'
        ],
        keyTakeaways: [
          'Run tsc --extendedDiagnostics to measure type instantiation count and check times.',
          'Prefer interfaces over deep anonymous intersections for better compiler caching.',
          'Avoid cartesian union explosions in template literal types and mapped types.'
        ],
        codeSample: {
          title: 'Compiler Diagnostics & Type Health',
          description: 'Optimizing interfaces for compiler speed',
          language: 'typescript',
          code: `// --- Profiling Command in Terminal ---
// $ tsc --noEmit --extendedDiagnostics
/*
Output:
Files:                         421
Lines of Library:           32,492
Lines of User code:         18,904
Identifiers:                45,821
Types:                       8,204
Instantiations:             42,109  <-- Monitor this number!
Check time:                  0.82s
Total time:                  1.24s
*/

// --- Optimization Rule: Prefer Interface Caching ---
// ❌ Slower: Re-computed every time across complex code
// type MegaState = BaseState & UserState & ThemeState & NavState;

// ✅ Faster: Interfaces are cached by identity in compiler lookup tables
interface BaseState { id: string; }
interface FullState extends BaseState {
  theme: string;
  userCount: number;
}`
        },
        quiz: [
          {
            id: 'q1',
            question: 'Which CLI flag provides detailed breakdown of type count, check time, and instantiations in the TypeScript compiler?',
            options: [
              'tsc --verbose',
              'tsc --extendedDiagnostics',
              'tsc --profile-all',
              'tsc --stats'
            ],
            correctIndex: 1,
            explanation: 'tsc --extendedDiagnostics outputs comprehensive timing, memory, and instantiation metrics to pinpoint slow type checks.'
          }
        ],
        badgeReward: 'Compiler Optimizer'
      }
    ]
  }
];
