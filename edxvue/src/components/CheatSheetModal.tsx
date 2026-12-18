import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Copy, Check, Search, Sparkles, FileCode, Layers, Cpu, Compass, Shield } from 'lucide-react';
import { sounds } from '../utils/sound';

interface CheatSheetModalProps {
  isOpen: boolean;
  onClose: () => void;
}

interface CheatItem {
  category: 'Reactivity' | 'ScriptSetup' | 'Directives' | 'Components' | 'Pinia' | 'Router';
  title: string;
  syntax: string;
  desc: string;
}

const cheatItems: CheatItem[] = [
  // Reactivity
  {
    category: 'Reactivity',
    title: 'ref(primitiveOrObject)',
    syntax: `const count = ref(0);\ncount.value++; // in script\n// in template: {{ count }}`,
    desc: 'Core reactive atom. Wraps any value in a RefImpl pointer with .value getter/setter.'
  },
  {
    category: 'Reactivity',
    title: 'reactive(object)',
    syntax: `const state = reactive({ count: 0 });\nstate.count++; // no .value needed\n// ⚠️ Do not destructure without toRefs(state)!`,
    desc: 'Deep ES6 Proxy over objects, arrays, and collections. Does not support primitives.'
  },
  {
    category: 'Reactivity',
    title: 'computed(getter)',
    syntax: `const double = computed(() => count.value * 2);\n// Writable computed:\nconst name = computed({\n  get: () => firstName.value,\n  set: (val) => { firstName.value = val; }\n});`,
    desc: 'Memoized derived value with dirty-flag caching. Only re-evaluates when dependencies mutate.'
  },
  {
    category: 'Reactivity',
    title: 'watch(source, (newVal, oldVal, onCleanup) => {})',
    syntax: `watch(userId, (newId, oldId, onCleanup) => {\n  const controller = new AbortController();\n  onCleanup(() => controller.abort());\n  fetchUser(newId, controller.signal);\n});`,
    desc: 'Lazy explicit watcher with access to previous value and async onCleanup cancellation.'
  },
  {
    category: 'Reactivity',
    title: 'shallowRef(heavyData)',
    syntax: `const dataset = shallowRef([/* 50,000 items */]);\n// Mutate immutably:\ndataset.value = [...dataset.value, newItem];\n// Or force update:\ntriggerRef(dataset);`,
    desc: 'High-performance ref tracking only root .value pointer, bypassing deep Proxy allocations.'
  },

  // <script setup>
  {
    category: 'ScriptSetup',
    title: 'Reactive Props Destructure (Vue 3.5+)',
    syntax: `interface Props {\n  title: string;\n  count?: number;\n  role?: string;\n}\n// ✅ Stays reactive without toRefs() or withDefaults()!\nconst { title, count = 0, role = 'Member' } = defineProps<Props>();`,
    desc: 'Stabilized in Vue 3.5. Destructured prop variables retain 100% reactivity in computeds and templates.'
  },
  {
    category: 'ScriptSetup',
    title: 'defineEmits<{ (e: "update", val: number): void }>()',
    syntax: `const emit = defineEmits<{\n  (e: 'select', id: string): void;\n  (e: 'close'): void;\n}>();\nemit('select', 'item-101');`,
    desc: 'Declares type-safe custom events bubbling upward to parent listeners.'
  },
  {
    category: 'ScriptSetup',
    title: 'defineModel<T>() (Vue 3.4+)',
    syntax: `// Default v-model with modifier destructure:\nconst [text, modifiers] = defineModel<string>({ default: '' });\n// Named model for v-model:count:\nconst count = defineModel<number>('count', { default: 0 });`,
    desc: 'Eliminates legacy modelValue prop and update:modelValue emit boilerplate with clean bidirectional sync.'
  },
  {
    category: 'ScriptSetup',
    title: 'useTemplateRef<T>() (Vue 3.5+)',
    syntax: `const inputEl = useTemplateRef<HTMLInputElement>('myInput');\nonMounted(() => inputEl.value?.focus());\n// In template: <input ref="myInput" />`,
    desc: 'Strictly-typed template reference API introduced in Vue 3.5, decoupling variable from ref attribute.'
  },
  {
    category: 'ScriptSetup',
    title: 'defineExpose({ ... }) - Child Encapsulation',
    syntax: `// 🔐 <script setup> components are closed by default!\nfunction focus() { inputEl.value?.focus(); }\nfunction reset() { count.value = 0; }\ndefineExpose({ focus, reset }); // Exposes public methods to parent template ref`,
    desc: 'Explicitly opens public methods to parent template refs since <script setup> components are closed by default.'
  },

  // Directives & Performance
  {
    category: 'Directives',
    title: 'v-bind Shorthand (:)',
    syntax: `<img :src="user.avatar" :alt="user.name" :disabled="isLoading" />\n<!-- Vue 3.4+ Same-name shorthand -->\n<img :id /> <!-- binds :id="id" -->`,
    desc: 'Binds dynamic JavaScript expressions to HTML element attributes and properties.'
  },
  {
    category: 'Directives',
    title: 'v-on Shorthand (@) & Modifiers',
    syntax: `<button @click="handleClick">Click</button>\n<form @submit.prevent="save">Prevent Default</form>\n<input @keyup.enter="submit" />`,
    desc: 'Attaches event listeners with built-in declarative modifiers (.prevent, .stop, .enter).'
  },
  {
    category: 'Directives',
    title: 'v-memo="[deps]" & Vapor Mode (Vue 3.6+)',
    syntax: `<div v-for="item in 5000Items" :key="item.id"\n  v-memo="[item.id === selectedId, item.price]">\n  <span>{{ item.name }}</span>\n</div>\n// Vue 3.6+ Vapor Mode: compiles templates to fine-grained DOM operations with zero Virtual DOM!`,
    desc: 'Sub-tree memoization skipping Virtual DOM diffing completely if dependencies match; gateway to Vapor Mode.'
  },

  // Components & Built-ins
  {
    category: 'Components',
    title: '<Transition mode="out-in"> & <TransitionGroup>',
    syntax: `<!-- 1. Single Element / View Transition -->\n<Transition name="fade" mode="out-in">\n  <component :is="currentView" />\n</Transition>\n\n<!-- 2. FLIP List Reordering -->\n<TransitionGroup name="list" tag="ul">\n  <li v-for="item in items" :key="item.id">{{ item.name }}</li>\n</TransitionGroup>\n/* In CSS: .list-move { transition: transform 0.4s ease; } */`,
    desc: 'Built-in animation primitives for enter/leave stages and FLIP geometric list reordering without layout jumps.'
  },
  {
    category: 'Components',
    title: 'provide() & inject()',
    syntax: `// Ancestor.vue\nconst ThemeKey: InjectionKey<Ref<string>> = Symbol('Theme');\nprovide(ThemeKey, activeTheme);\n\n// Descendant.vue\nconst theme = inject(ThemeKey, ref('dark'));`,
    desc: 'Dependency injection conduit across deep component trees without prop drilling.'
  },
  {
    category: 'Components',
    title: '<KeepAlive :max="5">',
    syntax: `<KeepAlive :max="5">\n  <component :is="activeTabComponent" />\n</KeepAlive>\n// Hooks: onActivated() & onDeactivated()`,
    desc: 'Caches inactive dynamic component instances in memory, preserving form state and scroll.'
  },
  {
    category: 'Components',
    title: '<Teleport to="body">',
    syntax: `<Teleport to="body">\n  <div v-if="isOpen" class="modal-backdrop">\n    <div class="modal">Dialog</div>\n  </div>\n</Teleport>`,
    desc: 'Physically teleports DOM nodes into target containers (like body), escaping CSS overflow.'
  },

  // Pinia
  {
    category: 'Pinia',
    title: 'defineStore (Setup Store Style)',
    syntax: `export const useCart = defineStore('cart', () => {\n  const items = ref([]);\n  const total = computed(() => ...);\n  function add(item) { items.value.push(item); }\n  return { items, total, add };\n});`,
    desc: 'Modern Pinia setup store with ref state, computed getters, and direct action mutations.'
  },
  {
    category: 'Pinia',
    title: 'storeToRefs(store)',
    syntax: `const store = useCart();\n// ✅ Preserves reactivity when destructuring!\nconst { items, total } = storeToRefs(store);\nconst { add } = store; // actions destructured directly`,
    desc: 'Extracts refs from store state and getters without snapping reactive Proxy wires.'
  },

  // Router
  {
    category: 'Router',
    title: 'Vue Router 5+ Typed File-Based Routing',
    syntax: `// Pages in src/pages/ generate typed routes automatically:\n// src/pages/users/[id].vue -> /users/:id\nimport { useRouter } from 'vue-router';\nconst router = useRouter();\nrouter.push({ name: '/users/[id]', params: { id: '42' } }); // 100% Autocompleted!`,
    desc: 'Modern file-based routing standard (unplugin-vue-router) merged into Vue Router core with zero manual route tables.'
  },
  {
    category: 'Router',
    title: 'router.beforeEach() Auth Guard',
    syntax: `router.beforeEach((to, from) => {\n  const auth = useAuth();\n  if (to.meta.requiresAuth && !auth.isLoggedIn) {\n    return { path: '/login', query: { redirect: to.fullPath } };\n  }\n  return true;\n});`,
    desc: 'Global navigation guard intercepting route transitions and protecting private views.'
  }
];

export const CheatSheetModal: React.FC<CheatSheetModalProps> = ({ isOpen, onClose }) => {
  const [filter, setFilter] = useState<string>('All');
  const [search, setSearch] = useState<string>('');
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);

  if (!isOpen) return null;

  const categories = ['All', 'Reactivity', 'ScriptSetup', 'Directives', 'Components', 'Pinia', 'Router'];

  const filteredItems = cheatItems.filter(item => {
    const matchesCat = filter === 'All' || item.category === filter;
    const matchesSearch = search === '' ||
      item.title.toLowerCase().includes(search.toLowerCase()) ||
      item.desc.toLowerCase().includes(search.toLowerCase()) ||
      item.syntax.toLowerCase().includes(search.toLowerCase());
    return matchesCat && matchesSearch;
  });

  const handleCopy = (syntax: string, idx: number) => {
    sounds.playClick();
    navigator.clipboard.writeText(syntax);
    setCopiedIndex(idx);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-black/75 backdrop-blur-md"
        />

        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 15 }}
          className="relative w-full max-w-4xl bg-slate-900 border border-slate-700 rounded-3xl shadow-2xl overflow-hidden z-10 flex flex-col max-h-[85vh]"
        >
          {/* Header */}
          <div className="p-5 border-b border-slate-800 flex items-center justify-between bg-slate-950/60">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-emerald-500 to-teal-500 flex items-center justify-center text-slate-950 font-black shadow-md shadow-emerald-500/20">
                <FileCode className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-base font-extrabold text-white">
                  Vue 3.4/3.5+ Senior Architecture Cheat Sheet
                </h3>
                <p className="text-xs text-slate-400">
                  Syntax reference, reactive primitives, compiler macros &amp; enterprise patterns
                </p>
              </div>
            </div>

            <button
              onClick={onClose}
              className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Filter & Search Bar */}
          <div className="p-4 border-b border-slate-800 bg-slate-950/40 flex flex-col sm:flex-row items-center justify-between gap-3">
            <div className="flex items-center gap-1.5 overflow-x-auto w-full sm:w-auto pb-1 sm:pb-0 no-scrollbar">
              {categories.map(cat => (
                <button
                  key={cat}
                  onClick={() => {
                    sounds.playClick();
                    setFilter(cat);
                  }}
                  className={`px-3 py-1 rounded-lg text-xs font-mono transition-all ${
                    filter === cat
                      ? 'bg-emerald-500 text-slate-950 font-bold shadow-md shadow-emerald-500/20'
                      : 'text-slate-400 hover:text-white hover:bg-slate-800'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="relative w-full sm:w-64">
              <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
              <input
                type="text"
                placeholder="Search syntax..."
                value={search}
                onChange={e => setSearch(e.target.value)}
                className="w-full pl-8 pr-3 py-1.5 rounded-xl bg-slate-900 border border-slate-800 text-xs text-white focus:outline-none focus:border-emerald-500 font-mono"
              />
            </div>
          </div>

          {/* Cheat Sheet Grid */}
          <div className="flex-1 overflow-y-auto p-5 grid grid-cols-1 md:grid-cols-2 gap-4 custom-scrollbar">
            {filteredItems.map((item, idx) => (
              <div
                key={idx}
                className="p-4 rounded-2xl bg-slate-950 border border-slate-800 hover:border-emerald-500/40 transition-all flex flex-col justify-between space-y-3"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <span className="text-xs font-bold text-white font-mono">{item.title}</span>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-900 text-emerald-400 border border-emerald-500/30">
                      {item.category}
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-400 leading-relaxed mb-3">
                    {item.desc}
                  </p>
                </div>

                <div className="relative group">
                  <div className="p-3 rounded-xl bg-slate-900 border border-slate-800 font-mono text-[11px] text-emerald-300 leading-relaxed overflow-x-auto">
                    <pre><code>{item.syntax}</code></pre>
                  </div>
                  <button
                    onClick={() => handleCopy(item.syntax, idx)}
                    className="absolute top-2 right-2 p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 opacity-0 group-hover:opacity-100 transition-opacity"
                    title="Copy snippet"
                  >
                    {copiedIndex === idx ? (
                      <Check className="w-3.5 h-3.5 text-emerald-400" />
                    ) : (
                      <Copy className="w-3.5 h-3.5" />
                    )}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
