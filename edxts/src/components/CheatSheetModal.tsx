import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Copy, Check, Search, Terminal, Zap, Cpu, Layers, Shield, Repeat, Clock, Code } from 'lucide-react';
import { sounds } from '../utils/sound';

interface CheatSheetModalProps {
  isOpen: boolean;
  onClose: () => void;
}

interface CheatItem {
  category: 'CoreTypes' | 'NarrowingGuards' | 'GenericsConstraints' | 'TypeOperators' | 'ModernTS5' | 'CompilerTsconfig';
  title: string;
  syntax: string;
  desc: string;
}

const cheatItems: CheatItem[] = [
  // Core Types
  {
    category: 'CoreTypes',
    title: 'unknown vs any vs never (Type Hierarchy)',
    syntax: `// unknown: Top type, completely type-safe (must narrow before use)
let input: unknown = JSON.parse(raw);
if (typeof input === 'string') console.log(input.toUpperCase());

// never: Bottom type, represents values that can never occur
function fail(msg: string): never {
  throw new Error(msg);
}

// avoid 'any' (turns off the type-checker entirely!)`,
    desc: 'unknown requires runtime type-checking before property access; never represents dead-ends or empty sets; any disables the type system.'
  },
  {
    category: 'CoreTypes',
    title: 'as const (Deep Readonly & Literal Inferences)',
    syntax: `const config = {
  endpoint: 'https://api.edxpro.in',
  retries: 3,
  roles: ['admin', 'editor']
} as const;

// Types inferred:
// endpoint: "https://api.edxpro.in" (literal, not string)
// retries: 3 (literal, not number)
// roles: readonly ["admin", "editor"] (immutable tuple)`,
    desc: 'Locks object literals into deeply immutable tuples and exact literal types instead of widened strings or numbers.'
  },
  {
    category: 'CoreTypes',
    title: 'Tuple Types with Optional & Rest Elements',
    syntax: `// Named elements in tuples:
type HttpResponse = [statusCode: number, headers: Headers, body?: string];

// Leading and trailing rest tuples:
type LogFormat = [timestamp: Date, ...messages: string[], exitCode: number];

const log: LogFormat = [new Date(), 'Connecting...', 'Failed', 500];`,
    desc: 'Fixed-length ordered arrays with explicit element names and flexible rest (...T[]) positioning.'
  },

  // Narrowing & Guards
  {
    category: 'NarrowingGuards',
    title: 'Discriminated Unions & Exhaustiveness Check',
    syntax: `type State =
  | { status: 'idle' }
  | { status: 'loading' }
  | { status: 'success'; data: string[] }
  | { status: 'error'; error: Error };

function render(state: State) {
  switch (state.status) {
    case 'idle': return 'Click to load';
    case 'loading': return 'Spinning...';
    case 'success': return state.data.join(', ');
    case 'error': return state.error.message;
    default: {
      // Exhaustiveness check: compile error if a case is missed!
      const _exhaustive: never = state;
      return _exhaustive;
    }
  }
}`,
    desc: 'The single most effective design pattern in TypeScript. Combine a shared literal tag with a default never check for compile-time safety.'
  },
  {
    category: 'NarrowingGuards',
    title: 'Custom Type Predicate (val is T)',
    syntax: `interface Cat { meow(): void; }
interface Dog { bark(): void; }

// User-defined type guard:
function isCat(animal: Cat | Dog): animal is Cat {
  return (animal as Cat).meow !== undefined;
}

if (isCat(pet)) {
  pet.meow(); // TypeScript narrows 'pet' directly to Cat
}`,
    desc: 'Custom functions returning boolean that instruct the TypeScript compiler to narrow a variable type inside branches.'
  },
  {
    category: 'NarrowingGuards',
    title: 'Assertion Functions (asserts condition)',
    syntax: `function assertIsDefined<T>(val: T): asserts val is NonNullable<T> {
  if (val === undefined || val === null) {
    throw new Error('Expected defined value but received null/undefined');
  }
}

// Usage:
const user = fetchUser(); // User | null
assertIsDefined(user);
// Beyond this line, 'user' is guaranteed to be User!`,
    desc: 'Control-flow assertions that throw if conditions are not met, automatically narrowing subsequent code in the same scope.'
  },

  // Generics & Constraints
  {
    category: 'GenericsConstraints',
    title: 'Generic Constraints & keyof Operator',
    syntax: `function getProperty<T, K extends keyof T>(obj: T, key: K): T[K] {
  return obj[key];
}

const user = { id: 101, username: 'octocat', active: true };
const name = getProperty(user, 'username'); // string
// getProperty(user, 'email'); // ❌ Argument of type '"email"' is not assignable`,
    desc: 'Constrain generics using extends keyof T to create type-safe property accessors with autocompletion.'
  },
  {
    category: 'GenericsConstraints',
    title: 'NoInfer<T> & Variance Annotations (in / out)',
    syntax: `// 1. NoInfer<T> (TS 5.4+): Blocks unwanted generic widening:
function createSelect<T extends string>(options: T[], defaultVal: NoInfer<T>): T {
  return defaultVal;
}
createSelect(['light', 'dark'], 'light'); // ✅ Valid
// createSelect(['light', 'dark'], 'neon'); // ❌ 'neon' is not assignable!

// 2. Variance Annotations (in / out):
interface Producer<out T> { make(): T; }           // Covariant (producer)
interface Consumer<in T> { consume(x: T): void; }  // Contravariant (consumer)`,
    desc: 'NoInfer<T> stops TypeScript from inferring T from fallback arguments. in/out annotations declare covariance/contravariance for faster type checks.'
  },
  {
    category: 'GenericsConstraints',
    title: 'Generic Defaults & Class Instances',
    syntax: `interface ApiResponse<T = Record<string, unknown>> {
  status: 200 | 400 | 500;
  data: T;
  timestamp: number;
}

// Uses default:
const baseRes: ApiResponse = { status: 200, data: {}, timestamp: Date.now() };

// Provides explicit type:
const userRes: ApiResponse<{ name: string }> = {
  status: 200,
  data: { name: 'Alice' },
  timestamp: Date.now()
};`,
    desc: 'Provide ergonomic defaults for generic type arguments so callers only specify types when needed.'
  },

  // Type Operators
  {
    category: 'TypeOperators',
    title: 'Conditional Types & "infer" Pattern Matching',
    syntax: `// Unwraps Promise or returns type as-is:
type MyAwaited<T> = T extends Promise<infer U> ? MyAwaited<U> : T;

type Example = MyAwaited<Promise<Promise<string>>>; // string

// Extract element type from array:
type ElementOf<T> = T extends (infer E)[] ? E : never;
type Num = ElementOf<number[]>; // number`,
    desc: 'T extends U ? X : Y enables ternary branch logic at the type level. The infer keyword dynamically extracts sub-types.'
  },
  {
    category: 'TypeOperators',
    title: 'Mapped Types & Key Remapping (as)',
    syntax: `type User = { id: number; name: string; email: string };

// Generate Getters automatically via key remapping:
type Getters<T> = {
  [K in keyof T as \`get\${Capitalize<string & K>}\`]: () => T[K];
};

type UserGetters = Getters<User>;
// {
//   getId: () => number;
//   getName: () => string;
//   getEmail: () => string;
// }`,
    desc: 'Iterate over object keys and transform both property names (via as) and property value types.'
  },
  {
    category: 'TypeOperators',
    title: 'Template Literal Types',
    syntax: `type Event = 'click' | 'hover' | 'focus';
type HandlerName = \`on\${Capitalize<Event>}\`;
// "onClick" | "onHover" | "onFocus"

type Route = \`/\${string}\`;
type ApiUrl = \`https://\${string}.\${'com' | 'in' | 'org'}\`;

const valid: ApiUrl = 'https://ts.edxpro.in'; // ✅ Validates pattern`,
    desc: 'Type-level string interpolation and string manipulation helpers (Uppercase, Lowercase, Capitalize, Uncapitalize).'
  },

  // Modern TS 5.x
  {
    category: 'ModernTS5',
    title: 'The "satisfies" Operator (TS 4.9+ / 5.x)',
    syntax: `type Palette = Record<string, string | [number, number, number]>;

// satisfies validates type adherence WITHOUT widening!
const theme = {
  primary: '#3178C6',
  accent: [49, 120, 198]
} satisfies Palette;

// Methods specific to exact types remain available:
theme.primary.toUpperCase(); // ✅ TypeScript knows primary is string!
theme.accent.map(n => n * 2); // ✅ TypeScript knows accent is tuple!`,
    desc: 'Validates that an expression matches a type contract without discarding the exact narrower literal types.'
  },
  {
    category: 'ModernTS5',
    title: 'Const Type Parameters (<const T>) (TS 5.0+)',
    syntax: `// Without <const T>, args widen to string[]
function setRoutes<const T extends readonly string[]>(routes: T): T {
  return routes;
}

const routes = setRoutes(['/home', '/dashboard', '/settings']);
// Inferred as: readonly ["/home", "/dashboard", "/settings"]
// No need for the caller to write "as const"!`,
    desc: 'Forces type parameters to infer deep literal types without requiring call sites to append "as const".'
  },
  {
    category: 'ModernTS5',
    title: 'Branded Nominal Types (Unique Symbols)',
    syntax: `declare const BrandSymbol: unique symbol;
type Brand<T, B> = T & { readonly [BrandSymbol]: B };

type UserId = Brand<string, 'UserId'>;
type OrderId = Brand<string, 'OrderId'>;

function getUser(id: UserId) { /* ... */ }

const uid = 'usr_123' as UserId;
const oid = 'ord_999' as OrderId;

getUser(uid); // ✅ OK
// getUser(oid); // ❌ Type 'OrderId' is not assignable to 'UserId'!`,
    desc: 'Simulate nominal typing in TypeScript’s structural type system to prevent accidentally swapping primitive IDs or currencies.'
  },
  {
    category: 'ModernTS5',
    title: 'Runtime Validation Bridge (Zod & z.infer)',
    syntax: `import { z } from 'zod';

// 1. Single source of truth runtime schema:
const UserSchema = z.object({
  id: z.string().uuid(),
  email: z.string().email(),
  role: z.enum(['admin', 'editor'])
});

// 2. Automatically derive static TypeScript contract:
type User = z.infer<typeof UserSchema>;

// 3. Validate at boundary instead of blind casting (as User):
// ❌ res.json() as User (Erased at runtime, zero safety!)
// ✅ UserSchema.parse(await res.json()) (Runtime verified!)
const user = UserSchema.parse(await res.json());`,
    desc: 'Because "as Type" is erased at runtime, use runtime schema validators (Zod / Standard Schema) to safely parse external network data.'
  },

  // Compiler & Tsconfig
  {
    category: 'CompilerTsconfig',
    title: 'Modern tsconfig.json Baseline (TS 5.8 – 6.0+)',
    syntax: `{
  "compilerOptions": {
    "target": "ES2023",
    "lib": ["ES2023", "DOM", "DOM.Iterable"],
    "module": "ESNext",
    "moduleResolution": "bundler",
    "strict": true,
    "noUncheckedIndexedAccess": true,       // arr[0] is T | undefined
    "exactOptionalPropertyTypes": true,
    "erasableSyntaxOnly": true,             // Node 22+ native type stripping
    "verbatimModuleSyntax": true,          // Explicit import type
    "isolatedModules": true
  }
}`,
    desc: 'noUncheckedIndexedAccess prevents runtime indexing crashes; erasableSyntaxOnly (TS 5.8+) enforces code executable by Node native type stripping.'
  },
  {
    category: 'CompilerTsconfig',
    title: 'verbatimModuleSyntax & type-only Imports',
    syntax: `// With "verbatimModuleSyntax": true, TS strictly enforces type imports:
import type { UserProfile, AuthToken } from './types';
import { authenticateUser } from './api';

// Export type explicitly:
export type { UserProfile };
export { authenticateUser };`,
    desc: 'Guarantees that type imports are completely erased from transpiled JS, preventing unintended side-effect execution.'
  }
];

export const CheatSheetModal: React.FC<CheatSheetModalProps> = ({ isOpen, onClose }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  if (!isOpen) return null;

  const categories = ['All', 'CoreTypes', 'NarrowingGuards', 'GenericsConstraints', 'TypeOperators', 'ModernTS5', 'CompilerTsconfig'];

  const filteredItems = cheatItems.filter(item => {
    const matchesCategory = selectedCategory === 'All' || item.category === selectedCategory;
    const matchesSearch = searchQuery === '' ||
      item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.desc.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.syntax.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const handleCopy = (id: string, text: string) => {
    sounds.playClick();
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-black/80 backdrop-blur-md"
        />

        {/* Modal Window */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 10 }}
          className="relative w-full max-w-4xl bg-slate-900 border border-slate-700/80 rounded-3xl shadow-2xl overflow-hidden z-10 flex flex-col max-h-[85vh]"
        >
          {/* Header */}
          <div className="p-5 sm:p-6 border-b border-slate-800 flex items-center justify-between gap-4 bg-slate-950/60">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-blue-600 text-white font-black flex items-center justify-center text-sm shadow-md shadow-blue-500/20">
                TS
              </div>
              <div>
                <h2 className="text-base sm:text-lg font-black text-white flex items-center gap-2">
                  TypeScript 5.8+ Architectural Reference
                </h2>
                <p className="text-xs text-slate-400">
                  Type System, Discriminated Unions, Generics, infer, satisfies, &amp; Compiler Strict Flags
                </p>
              </div>
            </div>

            <button
              onClick={onClose}
              className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Search & Category Filter */}
          <div className="p-4 sm:px-6 bg-slate-900/90 border-b border-slate-800/80 space-y-3">
            <div className="relative">
              <Search className="w-4 h-4 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search cheatsheet (e.g. satisfies, infer, discriminated unions, keyof, const T, tsconfig)..."
                className="w-full pl-9 pr-4 py-2 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 transition-colors"
              />
            </div>

            <div className="flex items-center gap-1.5 overflow-x-auto pb-1 text-xs font-mono">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => {
                    sounds.playClick();
                    setSelectedCategory(cat);
                  }}
                  className={`px-3 py-1 rounded-lg transition-all whitespace-nowrap cursor-pointer ${
                    selectedCategory === cat
                      ? 'bg-blue-600 text-white font-bold shadow-md shadow-blue-500/20'
                      : 'bg-slate-950 text-slate-400 hover:text-white hover:bg-slate-800 border border-slate-800/80'
                  }`}
                >
                  {cat === 'All' ? 'All Rules' : cat}
                </button>
              ))}
            </div>
          </div>

          {/* Cards Grid */}
          <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4 custom-scrollbar">
            {filteredItems.length === 0 ? (
              <div className="text-center py-12 text-slate-500 text-xs font-mono">
                No matching TypeScript cheat cards found.
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {filteredItems.map((item, index) => {
                  const cardId = `cheat-${index}`;
                  const isCopied = copiedId === cardId;

                  return (
                    <div
                      key={index}
                      className="p-4 rounded-2xl bg-slate-950/80 border border-slate-800/80 hover:border-slate-700 space-y-2.5 transition-all flex flex-col justify-between"
                    >
                      <div className="space-y-1.5">
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-blue-500/10 text-blue-400 border border-blue-500/20 font-bold">
                            {item.category}
                          </span>
                          <button
                            onClick={() => handleCopy(cardId, item.syntax)}
                            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
                            title="Copy Syntax"
                          >
                            {isCopied ? (
                              <Check className="w-3.5 h-3.5 text-blue-400" />
                            ) : (
                              <Copy className="w-3.5 h-3.5" />
                            )}
                          </button>
                        </div>

                        <h3 className="text-xs font-bold text-white">
                          {item.title}
                        </h3>

                        <p className="text-[11px] text-slate-400 leading-relaxed">
                          {item.desc}
                        </p>
                      </div>

                      <div className="rounded-xl bg-slate-900 border border-slate-800 p-2.5 font-mono text-[11px] text-blue-300 overflow-x-auto">
                        <pre><code>{item.syntax}</code></pre>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
