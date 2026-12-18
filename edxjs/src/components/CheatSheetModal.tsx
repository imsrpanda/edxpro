import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Copy, Check, Search, Terminal, Zap, Cpu, Layers, Shield, Repeat, Clock, Code } from 'lucide-react';
import { sounds } from '../utils/sound';

interface CheatSheetModalProps {
  isOpen: boolean;
  onClose: () => void;
}

interface CheatItem {
  category: 'CoreSyntax' | 'AsyncEventLoop' | 'ScopeClosures' | 'PrototypesClasses' | 'ModernES2026' | 'WebPlatform';
  title: string;
  syntax: string;
  desc: string;
}

const cheatItems: CheatItem[] = [
  // Core & Syntax
  {
    category: 'CoreSyntax',
    title: 'for...of (Values) vs for...in (Keys)',
    syntax: `// 1. for...of: Loops over iterable VALUES (Arrays, Strings, Sets, Maps):\nfor (const item of ['Apple', 'Banana']) {\n  console.log(item); // 'Apple', 'Banana'\n}\n\n// 2. for...in: Loops over object KEYS / property names:\nfor (const key in { role: 'Admin', tier: 1 }) {\n  console.log(key); // 'role', 'tier'\n}`,
    desc: 'Never use for...in on arrays (iterates string indices and prototype keys!). Use for...of for values.'
  },
  {
    category: 'CoreSyntax',
    title: 'Optional Chaining (?.) & Nullish Coalescing (??)',
    syntax: `const street = user?.address?.street ?? 'Unknown';\n// ?? only falls back on null or undefined (preserves 0, false, "")\nconst count = inputCount ?? 10;\n// Optional method invocation:\napi.onEvent?.();`,
    desc: 'Safe property navigation without throwing TypeErrors, paired with nullish fallback that respects falsy 0 or empty string.'
  },
  {
    category: 'CoreSyntax',
    title: 'Structured Clone (Deep Copy without JSON bugs)',
    syntax: `const original = {\n  date: new Date(),\n  map: new Map([['key', 42]]),\n  nested: { count: 1 }\n};\noriginal.self = original; // Circular reference!\nconst clone = structuredClone(original);\n// Handles Maps, Sets, Dates, ArrayBuffers & circular references!`,
    desc: 'Standardized deep cloning in ECMAScript & HTML. Prevents date stringification and prototype loss common in JSON.parse/stringify.'
  },

  // Async & Event Loop
  {
    category: 'AsyncEventLoop',
    title: 'fetch(), Streams & AbortSignal.timeout()',
    syntax: `// Auto-timeout after 5 seconds:\nconst res = await fetch('/api/data', {\n  signal: AbortSignal.timeout(5000)\n});\n\n// ⚠️ fetch does NOT reject on 404 or 500! Always check res.ok:\nif (!res.ok) throw new Error(\`HTTP \${res.status}\`);\n\n// Streaming response chunks progressively (e.g. AI tokens):\nconst reader = res.body.getReader();\nconst { done, value } = await reader.read();`,
    desc: 'Always check if (!res.ok), guard with AbortSignal.timeout(), and consume progressive streaming responses via ReadableStream.'
  },
  {
    category: 'AsyncEventLoop',
    title: 'Error.cause & Custom Error Architecture',
    syntax: `class PaymentError extends Error {\n  constructor(message, options) {\n    super(message, options);\n    this.name = 'PaymentError';\n  }\n}\n\ntry {\n  await chargeCard();\n} catch (err) {\n  // Preserve the raw underlying root cause stack trace!\n  throw new PaymentError('Checkout failed', { cause: err });\n}`,
    desc: 'Standardized error chaining in ECMAScript. Wraps low-level network failures in user-friendly domain errors without losing the root stack trace.'
  },
  {
    category: 'AsyncEventLoop',
    title: 'Promise Concurrency Combinators (ES2020-ES2024)',
    syntax: `// All succeed or fail fast:\nconst [users, posts] = await Promise.all([fetchUsers(), fetchPosts()]);\n\n// Never rejects; inspect each outcome:\nconst results = await Promise.allSettled(requests);\n// results: [{ status: 'fulfilled', value }, { status: 'rejected', reason }]\n\n// First settled (resolved or rejected):\nconst fastest = await Promise.race([ping(s1), ping(s2)]);\n\n// First fulfilled (ignores errors until all fail):\nconst firstData = await Promise.any([mirrorA(), mirrorB()]);`,
    desc: 'The four standard Promise concurrency algorithms for parallel, resilient, and race network workflows.'
  },

  // Scope & Closures
  {
    category: 'ScopeClosures',
    title: 'Lexical Scope & The Closure Backpack',
    syntax: `function createCounter(initial = 0) {\n  let count = initial; // Captured in [[Scopes]]\n  return {\n    increment: () => ++count,\n    getCount: () => count\n  };\n}\nconst c = createCounter(10);\nc.increment(); // 11\n// 'count' remains enclosed in the heap even after createCounter returned!`,
    desc: 'Inner functions retain reference to the lexical outer environment record ([[Scopes]]), preventing variables from garbage collection.'
  },
  {
    category: 'ScopeClosures',
    title: 'The 4 Rules of "this" Resolution',
    syntax: `// 1. New Binding: this = newly created instance\nconst car = new Car();\n\n// 2. Explicit: this = passed context\nfn.call(context, arg1);\nfn.apply(context, [args]);\nconst bound = fn.bind(context);\n\n// 3. Implicit: this = object before the dot\nuser.greet(); // this = user\n\n// 4. Default / Arrow: global (or undefined in strict mode)\n// Arrow functions inherit 'this' from enclosing lexical scope!`,
    desc: 'Call-site execution context rules for determining the value of "this".'
  },

  // Prototypes & Classes
  {
    category: 'PrototypesClasses',
    title: 'Modern Collections: WeakMap & WeakSet (Zero Leaks)',
    syntax: `// Metadata caching on DOM elements without memory leaks:\nconst metadata = new WeakMap();\n\nfunction attachInfo(domElement) {\n  metadata.set(domElement, { clicks: 0 });\n}\n// When 'domElement' is removed from DOM and dereferenced,\n// its WeakMap entry is AUTOMATICALLY garbage-collected!`,
    desc: 'WeakMap and WeakSet hold keys weakly, allowing the Garbage Collector to reclaim objects when no other strong references exist.'
  },
  {
    category: 'PrototypesClasses',
    title: 'ES2025 Native Set Methods (Standard Baseline)',
    syntax: `const setA = new Set(['admin', 'editor']);\nconst setB = new Set(['editor', 'viewer']);\n\n// Native Set operations without Lodash:\nconst common = setA.intersection(setB); // Set {'editor'}\nconst all = setA.union(setB);           // Set {'admin', 'editor', 'viewer'}\nconst diff = setA.difference(setB);     // Set {'admin'}`,
    desc: 'Native set mathematics in modern ECMAScript for fast permission and membership calculations.'
  },
  {
    category: 'PrototypesClasses',
    title: 'Modern Classes with Private Fields (#)',
    syntax: `class BankAccount {\n  #balance = 0; // Truly private in V8 heap!\n  static #bankCode = 'JAS-900';\n\n  constructor(initial) {\n    this.#balance = initial;\n  }\n\n  deposit(amt) {\n    if (amt <= 0) throw new Error('Invalid');\n    this.#balance += amt;\n  }\n\n  get balance() {\n    return this.#balance;\n  }\n}\nconst acc = new BankAccount(500);\n// acc.#balance throws SyntaxError!`,
    desc: 'Hard private variables and methods guarded by runtime engine bytecode, inaccessible via Object.keys or reflection.'
  },

  // Modern ES2026
  {
    category: 'ModernES2026',
    title: 'Object.groupBy & Map.groupBy (Eliminates Reduce)',
    syntax: `const items = [\n  { name: 'Apple', type: 'Fruit' },\n  { name: 'Carrot', type: 'Vegetable' },\n  { name: 'Banana', type: 'Fruit' }\n];\n\n// Replaces 15 lines of complex .reduce() boilerplate!\nconst grouped = Object.groupBy(items, item => item.type);\n// { Fruit: [Apple, Banana], Vegetable: [Carrot] }`,
    desc: 'Standardized grouping in ECMAScript. Replaces manual .reduce() grouping accumulators in single clean declarative calls.'
  },
  {
    category: 'ModernES2026',
    title: 'Explicit Resource Management ("using" & Symbol.dispose)',
    syntax: `class FileHandle {\n  constructor(path) { this.path = path; }\n  [Symbol.dispose]() {\n    console.log('⚡ File closed automatically upon scope exit!');\n  }\n}\n\n{\n  // using file = new FileHandle('/data.txt');\n  // When execution leaves this block, Symbol.dispose() is called automatically!\n}`,
    desc: 'Deterministic cleanup standardized in ECMAScript. Automatically disposes handles, sockets, and subscriptions when exiting scope.'
  },
  {
    category: 'ModernES2026',
    title: 'Temporal API (Replacing Date)',
    syntax: `// Immutable, timezone-aware, nano-second precision (Baseline 2026):\nconst now = Temporal.Now.instant();\nconst date = Temporal.PlainDate.from('2026-11-20');\nconst nextWeek = date.add({ days: 7 });\n\n// Timezone conversion:\nconst tokyo = now.toZonedDateTimeISO('Asia/Tokyo');\nconsole.log(tokyo.toString());`,
    desc: 'The modern ECMAScript replacement for the flawed Date object. Avoids DST bugs, month 0-indexing, and mutability issues.'
  },
  {
    category: 'ModernES2026',
    title: 'ES2023 Non-Mutating Array Methods',
    syntax: `const nums = [3, 1, 4, 1, 5];\n// Instead of mutating .sort(), .reverse(), .splice():\nconst sorted = nums.toSorted(); // [1, 1, 3, 4, 5]\nconst reversed = nums.toReversed(); // [5, 1, 4, 1, 3]\nconst spliced = nums.toSpliced(1, 2, 99); // [3, 99, 1, 5]\nconst replaced = nums.with(0, 42); // [42, 1, 4, 1, 5]\n// nums remains [3, 1, 4, 1, 5] untouched!`,
    desc: 'Immutable functional array transformations that return fresh copies, perfect for modern reactive state management.'
  },

  // Web Platform
  {
    category: 'WebPlatform',
    title: 'Proxy & Reflect (Metaprogramming & Reactivity)',
    syntax: `const state = new Proxy({ count: 0 }, {\n  get(target, prop, receiver) {\n    console.log(\`Accessed \${String(prop)}\`);\n    return Reflect.get(target, prop, receiver);\n  },\n  set(target, prop, val, receiver) {\n    console.log(\`Setting \${String(prop)} = \${val}\`);\n    return Reflect.set(target, prop, val, receiver);\n  }\n});\nstate.count = 42; // Logged & intercepted!`,
    desc: 'The foundation of modern frontend frameworks (Vue 3, MobX, Solid) for tracking property access and mutations.'
  }
];

export const CheatSheetModal: React.FC<CheatSheetModalProps> = ({ isOpen, onClose }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  if (!isOpen) return null;

  const categories = ['All', 'CoreSyntax', 'AsyncEventLoop', 'ScopeClosures', 'PrototypesClasses', 'ModernES2026', 'WebPlatform'];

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
              <div className="w-10 h-10 rounded-2xl bg-yellow-400 text-slate-950 font-black flex items-center justify-center text-sm shadow-md shadow-yellow-400/20">
                JS
              </div>
              <div>
                <h2 className="text-base sm:text-lg font-black text-white flex items-center gap-2">
                  ECMAScript 2026 Baseline Reference
                </h2>
                <p className="text-xs text-slate-400">
                  V8 Engine, Event Loop, Closures, Temporal API, Streams &amp; Modern Standard Patterns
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
                placeholder="Search cheatsheet by concept (e.g. Temporal, Streams, Object.groupBy, WeakMap, Closures)..."
                className="w-full pl-9 pr-4 py-2 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-yellow-400 transition-colors"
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
                      ? 'bg-yellow-400 text-slate-950 font-bold shadow-md shadow-yellow-400/20'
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
                No matching JavaScript cheat cards found.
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
                          <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-yellow-400/10 text-yellow-400 border border-yellow-400/20 font-bold">
                            {item.category}
                          </span>
                          <button
                            onClick={() => handleCopy(cardId, item.syntax)}
                            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
                            title="Copy Syntax"
                          >
                            {isCopied ? (
                              <Check className="w-3.5 h-3.5 text-yellow-400" />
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

                      <div className="rounded-xl bg-slate-900 border border-slate-800 p-2.5 font-mono text-[11px] text-yellow-300 overflow-x-auto">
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
