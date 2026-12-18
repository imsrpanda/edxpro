import { VisualStory } from '../types';

export const visualStories: Record<string, VisualStory> = {
  'options-vs-script-setup': {
    title: 'The 4-Drawer Bureaucratic Filing Cabinet vs The Open Artist Studio 🎨',
    emoji: '🎨',
    tagline: 'Why scattering related logic across 4 separate options was madness, and how <script setup> unifies code by feature.',
    storyScenario: 'Imagine building a clock. In the Options API, you must put the clock hands in Drawer 1 (data), the gears in Drawer 2 (methods), the alarm calculation in Drawer 3 (computed), and the battery in Drawer 4 (mounted). With <script setup>, the entire clock is built directly on your open workbench: all variables, functions, and computeds stay cleanly together.',
    theProblemWithoutIt: {
      codeSnippet: `// ❌ OPTIONS API: Logic scattered across 4 drawers!
export default {
  data() { return { count: 0 }; },
  computed: { double() { return this.count * 2; } },
  methods: {
    increment() { this.count++; } // "this" context bugs!
  },
  mounted() { console.log('Ready!'); }
}`,
      description: 'As your component grew to 500 lines, code for a single feature was fractured across 4 separate object options. Navigating between data and methods required endless scrolling, and the "this" keyword caused frequent runtime bugs.'
    },
    theSolution: {
      codeSnippet: `<!-- ✅ MODERN VUE 3 <script setup>: Clean colocation! -->
<script setup lang="ts">
import { ref, computed } from 'vue';

// All related logic stays colocated!
const count = ref(0);
const double = computed(() => count.value * 2);
function increment() { count.value++; }
</script>

<template>
  <button @click="increment">Count: {{ count }} | Double: {{ double }}</button>
</template>`,
      description: 'Variables and functions are declared naturally in standard JavaScript/TypeScript scope. The compiler automatically exposes them to the template without any boilerplate export default or return statements.'
    },
    visualSteps: [
      { label: 'Declare Reactive State', sublabel: 'const count = ref(0)', accent: 'emerald' },
      { label: 'Colocate Logic', sublabel: 'Functions & Computeds together', accent: 'teal' },
      { label: 'Compile-Time Magic', sublabel: 'Auto-exposed to template', accent: 'cyan' },
      { label: 'Zero Boilerplate', sublabel: 'No "this" & 100% type safety', accent: 'green' }
    ],
    realLifeExamples: [
      { icon: '🗄️', title: 'Workstation Setup', desc: 'Keeping screwdrivers and screws on the same workbench rather than in separate rooms.' },
      { icon: '🍳', title: 'Kitchen Prep Station', desc: 'Chef keeps onions, knife, and pan in one cooking station.' },
      { icon: '📱', title: 'Smartphone Widgets', desc: 'Clock widget self-contains its time calculation, design, and settings.' },
      { icon: '📦', title: 'Self-Contained Microservices', desc: 'Each feature packages its database models and endpoints independently.' }
    ],
    teachingTakeaway: '<script setup> is not just cleaner syntax—it is a fundamental paradigm shift. Group code by what it DOES (feature logic), not by what kind of code it is (data vs methods).'
  },

  'ref-vs-reactive-proxy': {
    title: 'The Glass Pedestal Display vs The Laser Security Tripwire Room ⚡',
    emoji: '🧬',
    tagline: 'Why destructuring a reactive() object cuts the laser wire, and how ref() provides stable value pointers.',
    storyScenario: 'In an art museum, ref() is a glass pedestal display (.value): swapping the sculpture inside trips the pedestal scale, triggering an alarm. reactive() is an open gallery room crisscrossed with invisible laser tripwires (ES6 Proxy): touching any property trips the wire, but if you take a painting out into the hallway (destructuring), you cut the laser connection!',
    theProblemWithoutIt: {
      codeSnippet: `// ❌ THE DESTRUCTURING REACTIVITY TRAP:
const state = reactive({ count: 0, user: 'Alice' });

// You destructure to save typing...
const { count } = state; 

// Mutating count later does NOT trigger Vue to re-render!
count++; // 💥 Plain primitive number! Reactivity is dead!`,
      description: 'reactive() wraps the object in an ES6 Proxy. Destructuring pulls the raw primitive value out of the proxy, severing the getter/setter traps completely.'
    },
    theSolution: {
      codeSnippet: `// ✅ ref() & toRefs() GUARANTEE REACTIVITY:
const count = ref(0); // Stable RefImpl pointer!
count.value++; // Vue detects mutation via .value setter!

// Or if using reactive, convert with toRefs():
const state = reactive({ score: 100 });
const { score } = toRefs(state); // score is now a Ref!`,
      description: 'ref() wraps values in a RefImpl object with an explicit .value getter/setter. The pointer object remains stable even when passed across functions and composables.'
    },
    visualSteps: [
      { label: 'Create Ref Pointer', sublabel: 'const count = ref(0)', accent: 'emerald' },
      { label: 'Read: track()', sublabel: 'Calls get value() & records effect', accent: 'teal' },
      { label: 'Mutate: trigger()', sublabel: 'Calls set value() & notifies DOM', accent: 'cyan' },
      { label: 'Template Unwrapping', sublabel: '{{ count }} unwraps .value automatically', accent: 'green' }
    ],
    realLifeExamples: [
      { icon: '📦', title: 'Shipping Envelope', desc: 'The envelope address (.value) stays constant even as the letter inside changes.' },
      { icon: '🏦', title: 'Bank Account IBAN', desc: 'The account number is a permanent pointer; money inside increases and decreases.' },
      { icon: '🔌', title: 'Power Outlet', desc: 'The wall socket remains fixed while you plug in different appliances.' },
      { icon: '🌡️', title: 'Digital Thermometer', desc: 'The display screen updates whenever the mercury core senses a temperature shift.' }
    ],
    teachingTakeaway: 'Use ref() as your default reactivity primitive in Vue 3. It works for both primitives and objects, survives destructuring, and is the standard across the Vue ecosystem.'
  },

  'computed-caching-mechanics': {
    title: 'The Whiteboard Executive Tax Memo vs The Redundant Auditor 🧮',
    emoji: '🧮',
    tagline: 'Why recalculating a 500-item formula 60 times a second is insane, and how computed() dirty-flag caching saves CPU.',
    storyScenario: 'Imagine an accountant calculating tax for 500 employee salaries. Every time the CEO looks at the screen, a redundant auditor recalculates all 500 numbers from scratch (template method). A smart accountant writes the final total on a whiteboard (computed): as long as no salary changes, the CEO reads the cached whiteboard number in 0ms.',
    theProblemWithoutIt: {
      codeSnippet: `<!-- ❌ TEMPLATE METHOD: Runs on EVERY re-render! -->
<p>Total: {{ calculateHeavyTotal() }}</p>

<!-- If another unrelated button clicks, calculateHeavyTotal() -->
<!-- re-executes all 500 loops every single time! -->`,
      description: 'Calling methods directly in template interpolations forces Vue to re-execute the function on every single render cycle, causing massive CPU lag and dropped frames.'
    },
    theSolution: {
      codeSnippet: `// ✅ MEMOIZED COMPUTED: Only evaluates when dependencies change!
const total = computed(() => {
  console.log('Calculating once...');
  return items.value.reduce((sum, item) => sum + item.price, 0);
});

<!-- Cached! Read 1,000 times with zero re-calculation! -->
<p>Total: {{ total }}</p>`,
      description: 'computed() tracks its dependencies. When read, if its dirty flag is false, it returns the cached value instantly without running the getter function.'
    },
    visualSteps: [
      { label: 'Evaluate & Cache', sublabel: 'Runs getter & sets _dirty = false', accent: 'emerald' },
      { label: 'Subsequent Reads', sublabel: 'Returns cached _value in 0ms', accent: 'teal' },
      { label: 'Dependency Mutates', sublabel: 'Marks _dirty = true lazily', accent: 'amber' },
      { label: 'Lazy Re-Calculation', sublabel: 'Only evaluates when read again', accent: 'green' }
    ],
    realLifeExamples: [
      { icon: '🧾', title: 'Grocery Receipt', desc: 'The cash register calculates subtotal once and prints it on the slip.' },
      { icon: '📊', title: 'Spreadsheet Formula', desc: 'Cell =SUM(A1:A50) updates only when one of those 50 cells changes.' },
      { icon: '🏎️', title: 'Odometer Display', desc: 'Calculates total mileage from wheel rotations and caches the digit.' },
      { icon: '🏷️', title: 'Price Tag with Tax', desc: 'Pre-calculated price tag avoids math at the checkout counter.' }
    ],
    teachingTakeaway: 'Always use computed() for derived state. Keep computed getters strictly pure with zero side-effects—never make HTTP calls or mutate state inside a computed.'
  },

  'watch-vs-watcheffect-async': {
    title: 'The Targeted SMS Fraud Alert vs The 24/7 Security Camera 🎥',
    emoji: '🎥',
    tagline: 'Why watch() is surgical and lazy, while watchEffect() automatically tracks every dependency in its gaze.',
    storyScenario: 'watch() is a targeted SMS bank alert: it stays asleep until a specific account balance changes, then alerts you with the previous balance and the new balance. watchEffect() is a 24/7 smart security camera: it monitors everything inside the room automatically, triggering immediate recording whenever any visible object moves.',
    theProblemWithoutIt: {
      codeSnippet: `// ❌ THE RACE CONDITION BUG:
// User types "V", then "Vue" rapidly.
// If the slow "V" request finishes AFTER "Vue",
// the screen displays outdated search results!
watch(query, (newVal) => {
  api.search(newVal).then(res => results.value = res);
});`,
      description: 'Without cleanup cancellation, overlapping asynchronous network requests return out-of-order, overwriting fresh user search results with stale data.'
    },
    theSolution: {
      codeSnippet: `// ✅ onCleanup ABORT CONTROLLER:
watch(query, (newVal, oldVal, onCleanup) => {
  const controller = new AbortController();
  
  // Abort previous in-flight request if user types again!
  onCleanup(() => controller.abort());

  fetch(\`/search?q=\${newVal}\`, { signal: controller.signal })
    .then(res => res.json())
    .then(data => { results.value = data; });
});`,
      description: 'The onCleanup callback cancels the previous in-flight request before the next watcher execution, completely eliminating asynchronous race conditions.'
    },
    visualSteps: [
      { label: 'Dependency Changes', sublabel: 'query.value mutates', accent: 'emerald' },
      { label: 'onCleanup Triggered', sublabel: 'Previous AbortController cancelled', accent: 'rose' },
      { label: 'New Effect Dispatched', sublabel: 'Fresh HTTP request with signal', accent: 'cyan' },
      { label: 'Race-Free UI', sublabel: 'Latest data painted deterministically', accent: 'green' }
    ],
    realLifeExamples: [
      { icon: '🔍', title: 'Google Autocomplete', desc: 'Typing "Vu" cancels the previous search for "V" immediately.' },
      { icon: '🚨', title: 'Bank Fraud Alert', desc: 'Sends alert comparing previous and current transaction balance.' },
      { icon: '💾', title: 'Auto-Save Draft', desc: 'Watches document text and saves draft to cloud after 500ms debounce.' },
      { icon: '🎧', title: 'Audio Volume Slider', desc: 'Adjusting slider writes volume percentage to system sound card.' }
    ],
    teachingTakeaway: 'Use watch() when you need oldValue vs newValue or want lazy execution. Use watchEffect() when your effect depends on multiple reactive properties. Always clean up async tasks!'
  },

  'provide-inject-dependency-tree': {
    title: 'The Building Electrical Conduit vs The 5-Floor Extension Cord 🏢',
    emoji: '🏢',
    tagline: 'How provide/inject bypasses 5 layers of prop drilling with type-safe InjectionKey contracts.',
    storyScenario: 'You are an engineer on the 5th floor of an office skyscraper. To get power, you could run a messy extension cord through every hallway and door on floors 1, 2, 3, 4, and 5 (prop drilling). Or the building architect can install an electrical conduit in the wall (provide), and your room can simply plug into the wall socket (inject).',
    theProblemWithoutIt: {
      codeSnippet: `<!-- ❌ PROP DRILLING NIGHTMARE: -->
<App :theme="theme">
  <Dashboard :theme="theme">
    <Sidebar :theme="theme">
      <UserProfile :theme="theme">
        <!-- 4 intermediate components forced to pass props they don't even use! -->
        <ThemeBadge :theme="theme" />`,
      description: 'Intermediate components are forced to declare and forward props they have no interest in, coupling the entire component hierarchy and making refactoring a nightmare.'
    },
    theSolution: {
      codeSnippet: `// ✅ provide() & inject() QUANTUM CONDUIT:
// In Root Provider:
provide(ThemeKey, { isDark, toggleTheme });

// In Deep Descendant:
const { isDark, toggleTheme } = inject(ThemeKey)!;
// Zero intermediate components touched!`,
      description: 'The ancestor provides the dependency; any descendant in the sub-tree injects it directly. Intermediate components remain clean, decoupled, and completely unaware.'
    },
    visualSteps: [
      { label: 'Ancestor Provides', sublabel: 'provide(InjectionKey, data)', accent: 'emerald' },
      { label: 'Skip Intermediate', sublabel: 'Zero prop-drilling through layers', accent: 'teal' },
      { label: 'Descendant Injects', sublabel: 'inject(InjectionKey)', accent: 'cyan' },
      { label: 'Type-Safe Contract', sublabel: '100% TypeScript Symbol safety', accent: 'green' }
    ],
    realLifeExamples: [
      { icon: '🏨', title: 'Hotel Master Wi-Fi', desc: 'The router provides signal to the whole hotel; room 402 connects directly without cables.' },
      { icon: '💼', title: 'Corporate Intranet', desc: 'HR policies are accessible to every employee portal across all departments.' },
      { icon: '🎨', title: 'Theme Switcher', desc: 'Dark mode flag broadcasts to buttons, inputs, and cards simultaneously.' },
      { icon: '🌐', title: 'Localization / i18n', desc: 'Active language translation dictionary injected into all text labels.' }
    ],
    teachingTakeaway: 'Use provide/inject for component library creation, widget trees, and plugin contexts. Always use Symbol InjectionKeys to guarantee 100% type safety and prevent collisions.'
  },

  'keepalive-and-dynamic-components': {
    title: 'Smartphone Standby Mode vs Force-Quitting Apps 📱',
    emoji: '💾',
    tagline: 'Why unmounting forms destroys user work, and how <KeepAlive> pauses component states in memory.',
    storyScenario: 'You are on Step 3 of a complicated 5-page visa application. You click Tab 1 to verify your passport number. Without <KeepAlive>, switching tabs unmounts Step 3, wiping out all the text you typed! With <KeepAlive>, Step 3 is paused in memory like a smartphone app in the background, waking up with all inputs preserved.',
    theProblemWithoutIt: {
      codeSnippet: `<!-- ❌ UNMOUNTING DESTROYS STATE: -->
<component :is="activeTab" />
<!-- Switching from Tab A to Tab B unmounts Tab A completely, -->
<!-- erasing unsaved inputs and resetting scroll position! -->`,
      description: 'Dynamic components unmount and destroy their DOM nodes and state when swapped. Users lose typed text, active selections, and scroll positions.'
    },
    theSolution: {
      codeSnippet: `<!-- ✅ <KeepAlive> CACHES INSTANCES IN MEMORY: -->
<KeepAlive :max="5">
  <component :is="activeTab" />
</KeepAlive>

<!-- Inside Cached Component: -->
onActivated(() => { console.log('Woke up from cache!'); });
onDeactivated(() => { console.log('Sleeping in cache...'); });`,
      description: '<KeepAlive> preserves component VDOM instances in an in-memory cache bucket. When switching back, the component wakes up instantly without re-creating DOM nodes.'
    },
    visualSteps: [
      { label: 'Tab Switched', sublabel: 'Component moves off screen', accent: 'emerald' },
      { label: 'onDeactivated Fired', sublabel: 'Paused in memory cache', accent: 'amber' },
      { label: 'Return to Tab', sublabel: 'onActivated fired', accent: 'cyan' },
      { label: 'State Preserved', sublabel: 'Form inputs & scroll intact', accent: 'green' }
    ],
    realLifeExamples: [
      { icon: '📱', title: 'Phone Background Standby', desc: 'Switching to Instagram doesn’t close your draft email in Gmail.' },
      { icon: '📑', title: 'Browser Tabs', desc: 'Switching between 5 open tabs keeps your scroll position on all of them.' },
      { icon: '🎮', title: 'Game Pause Menu', desc: 'Opening inventory pauses the 3D world without resetting the level.' },
      { icon: '🛒', title: 'Multi-Step Checkout', desc: 'Reviewing cart items doesn’t erase shipping address inputs.' }
    ],
    teachingTakeaway: 'Wrap tabbed dashboards and wizard forms in <KeepAlive>. Use onActivated() to refresh dynamic data, and set :max to prevent memory bloat.'
  },

  'teleport-modal-tooltips': {
    title: 'The Submarine Emergency Flare Launcher 🚀',
    emoji: '🌀',
    tagline: 'How <Teleport to="body"> escapes CSS overflow: hidden and z-index traps directly to document body.',
    storyScenario: 'A submarine is trapped deep underwater. To send a distress signal, shining a light inside the cabin does nothing because the thick steel hull traps the light (CSS overflow: hidden). The submarine launches an emergency flare out of the hatch to burst into the open sky (teleported to body) so rescue ships across the ocean see it.',
    theProblemWithoutIt: {
      codeSnippet: `<!-- ❌ CLIPPED BY PARENT CSS: -->
<div class="card overflow-hidden z-10">
  <div class="modal fixed inset-0 z-50">
    <!-- Bug! Parent overflow-hidden cuts off the modal, -->
    <!-- and z-index is trapped inside the parent stacking context! -->
  </div>
</div>`,
      description: 'Modals and dropdowns nested deeply inside cards get clipped by parent overflow: hidden or trapped in low z-index stacking contexts.'
    },
    theSolution: {
      codeSnippet: `<!-- ✅ TELEPORT DIRECTLY TO <body>: -->
<Teleport to="body">
  <div v-if="isOpen" class="modal-backdrop">
    <div class="modal-box">
      <h3>Global Dialog</h3>
    </div>
  </div>
</Teleport>`,
      description: 'The DOM nodes are physically injected directly into <body>, freeing them from all parent CSS styling restrictions, while custom events still bubble through the Vue component tree.'
    },
    visualSteps: [
      { label: 'Declare in Component', sublabel: 'Talks to local props & state', accent: 'emerald' },
      { label: 'Portal Gun Activated', sublabel: '<Teleport to="body">', accent: 'teal' },
      { label: 'Physical DOM Relocated', sublabel: 'Appended directly to document.body', accent: 'cyan' },
      { label: 'Event Bubbling Intact', sublabel: 'Clicks & emits bubble normally', accent: 'green' }
    ],
    realLifeExamples: [
      { icon: '🚀', title: 'Distress Flare', desc: 'Fired out of an enclosed cockpit to illuminate the open sky.' },
      { icon: '🪟', title: 'Confirmation Dialog', desc: 'Center-screen modal overlay dimming the entire browser viewport.' },
      { icon: '💬', title: 'Floating Tooltip', desc: 'Hover card positioned absolutely without clipping card borders.' },
      { icon: '🔔', title: 'System Notification Toast', desc: 'Appears at the top right of the monitor regardless of page scroll.' }
    ],
    teachingTakeaway: 'Use <Teleport to="body"> for all global modals, tooltips, and notification toasts. It eliminates 100% of z-index and overflow clipping bugs.'
  },

  'pinia-vs-vuex-architecture': {
    title: 'Apple Pay Direct Checkout vs The 3-Bureaucrat Bank Wire 🍍',
    emoji: '🍍',
    tagline: 'Why mutations are dead, how Pinia provides flat stores, and why TypeScript loves it.',
    storyScenario: 'In legacy Vuex, buying a coffee required filling out a form (dispatch Action), waiting for a clerk to stamp an invoice (commit Mutation), and finally updating the ledger (State). Pinia is Apple Pay: you tap your phone in an action, state updates immediately, DevTools records the transaction, and TypeScript autocompletes every field.',
    theProblemWithoutIt: {
      codeSnippet: `// ❌ LEGACY VUEX CEREMONY:
// 1. Dispatch action with magic strings:
this.$store.dispatch('cart/addItem', item);

// 2. Action commits mutation:
commit('ADD_ITEM', item);

// 3. Mutation modifies state:
state.items.push(item); // 3 files, zero type safety!`,
      description: 'Vuex was plagued by verbose boilerplate, magic string type errors, complex nested module namespaces, and awkward TypeScript support.'
    },
    theSolution: {
      codeSnippet: `// ✅ MODERN PINIA SETUP STORE:
export const useCartStore = defineStore('cart', () => {
  const items = ref<Item[]>([]);
  const totalPrice = computed(() => items.value.reduce(...));

  function addItem(item: Item) {
    items.value.push(item); // Direct & fully tracked!
  }

  return { items, totalPrice, addItem };
});`,
      description: 'Pinia stores are written just like standard Composition API functions. Actions mutate state directly with full DevTools timeline recording and 100% TypeScript inference.'
    },
    visualSteps: [
      { label: 'Define Setup Store', sublabel: 'const useUser = defineStore(...)', accent: 'emerald' },
      { label: 'State is ref()', sublabel: 'Getters are computed()', accent: 'teal' },
      { label: 'Actions Mutate Direct', sublabel: 'Zero mutations ceremony', accent: 'cyan' },
      { label: 'Flat Multi-Store', sublabel: 'Import only what you need', accent: 'green' }
    ],
    realLifeExamples: [
      { icon: '💳', title: 'Contactless Payment', desc: 'Tap and pay directly without filling out paperwork at a teller counter.' },
      { icon: '🛒', title: 'Amazon Shopping Cart', desc: 'Global cart state accessible from navbar, product page, and checkout.' },
      { icon: '👤', title: 'User Authentication Session', desc: 'Auth token and permissions available across all routes.' },
      { icon: '⚙️', title: 'User Preferences', desc: 'Language and theme settings shared across all open tabs.' }
    ],
    teachingTakeaway: 'Pinia is the official Vue state management solution. Use Setup Stores with Composition API style, destructure state with storeToRefs(), and keep stores flat and focused.'
  },

  'v-memo-and-template-optimizations': {
    title: 'The Biometric Fingerprint Gate vs Re-Scanning 5,000 Passports ⚡',
    emoji: '⚡',
    tagline: 'How v-memo skips Virtual DOM diffing completely on massive lists, boosting render speed up to 10x.',
    storyScenario: 'At an international stadium with 5,000 visitors, a security guard could stop and inspect every single person’s 50-page passport from page 1 to page 50 on every round (standard Virtual DOM diffing). Or visitors can place their thumb on a biometric scanner (v-memo): if the fingerprint matches the database, they walk right in with zero inspection delay.',
    theProblemWithoutIt: {
      codeSnippet: `<!-- ❌ HEAVY DIFFING ON 5,000 ROWS: -->
<div v-for="item in 5000Items" :key="item.id">
  <!-- Every time ANY state updates, Vue diffs 5,000 VDOM nodes, -->
  <!-- causing frame drops and input lag on lower-end devices! -->
  <span>{{ item.name }}</span>
</div>`,
      description: 'On huge lists, creating and diffing thousands of Virtual DOM nodes on every render cycle causes noticeable UI stutter and garbage collection spikes.'
    },
    theSolution: {
      codeSnippet: `<!-- ✅ v-memo SKIPS VDOM DIFFING COMPLETELY: -->
<div 
  v-for="item in 5000Items" 
  :key="item.id"
  v-memo="[item.id === selectedId, item.price]"
>
  <!-- If selectedId and price didn't change, -->
  <!-- Vue completely skips VDOM generation for this row! -->
  <span>{{ item.name }} - \${{ item.price }}</span>
</div>`,
      description: 'v-memo checks the dependency array. If the values are identical to the previous render, Vue reuses the previous VDOM sub-tree directly, delivering up to 10x faster updates.'
    },
    visualSteps: [
      { label: 'Component Re-Renders', sublabel: 'Parent state updates', accent: 'emerald' },
      { label: 'Check Memo Array', sublabel: 'Compares v-memo dependencies', accent: 'teal' },
      { label: 'Dependencies Match', sublabel: 'Bypasses VDOM creation & diffing', accent: 'cyan' },
      { label: 'Extreme 60fps', sublabel: '0.1ms render time on 5,000 rows', accent: 'green' }
    ],
    realLifeExamples: [
      { icon: '📈', title: 'Stock Ticker Terminal', desc: '5,000 stocks on screen; only the 2 stocks whose price ticked re-diff.' },
      { icon: '📋', title: 'Log Viewer', desc: '10,000 server log entries render smoothly without scroll lag.' },
      { icon: '🎫', title: 'Concert Seat Selector', desc: 'Clicking seat #402 only re-renders seat #402, skipping other 999 seats.' },
      { icon: '📊', title: 'Live Data Table', desc: 'Sorting table rows re-uses pre-rendered cell DOM structures.' }
    ],
    teachingTakeaway: 'Use v-memo on massive lists (1,000+ items) where only a few items change per render cycle. It is one of the most powerful performance optimizations in modern web development.'
  },

  'two-way-v-model-modifiers': {
    title: 'The Diplomatic Courier Bag vs Filing Dual Customs Forms 🔄',
    emoji: '🔄',
    tagline: 'Why manual modelValue props + update:modelValue emits are legacy boilerplate, and how defineModel() unifies two-way binding in one line.',
    storyScenario: 'Imagine sending packages across a border. In the old system, you had to file an import manifest (defineProps) and a separate export declaration (defineEmits) for every single item. With defineModel(), both nations hand you an open diplomatic courier bag: whatever you place inside is instantly synchronized in both capitals with zero paperwork.',
    theProblemWithoutIt: {
      codeSnippet: `<!-- ❌ LEGACY BOILERPLATE (Pre-Vue 3.4): -->
<script setup lang="ts">
// 5 lines of tedious prop + emit wiring just for 1 two-way binding!
const props = defineProps<{ modelValue: string }>();
const emit = defineEmits<{ (e: 'update:modelValue', val: string): void }>();

function onInput(e: Event) {
  emit('update:modelValue', (e.target as HTMLInputElement).value);
}
</script>`,
      description: 'Before Vue 3.4, creating reusable form components required verbose prop declarations, custom emit definitions, and event handlers. Supporting multiple v-models multiplied this boilerplate exponentially.'
    },
    theSolution: {
      codeSnippet: `<!-- ✅ MODERN VUE 3.4+ defineModel(): -->
<script setup lang="ts">
// 1 line creates a two-way reactive ref!
const text = defineModel<string>({ default: '' });
const count = defineModel<number>('count', { default: 0 }); // Named model!
</script>

<template>
  <input v-model="text" />
  <button @click="count++">Increment {{ count }}</button>
</template>`,
      description: 'defineModel() acts as a reactive ref: reading it accesses the prop, and mutating it (.value = val) automatically emits the update event up to the parent component with zero boilerplate.'
    },
    visualSteps: [
      { label: 'Parent v-model', sublabel: 'Passes reactive binding', accent: 'emerald' },
      { label: 'defineModel()', sublabel: 'Compiles prop + emit into a Ref', accent: 'teal' },
      { label: 'Child Mutates .value', sublabel: 'Automatic update event dispatched', accent: 'cyan' },
      { label: 'Bidirectional Sync', sublabel: 'Zero boilerplate state alignment', accent: 'green' }
    ],
    realLifeExamples: [
      { icon: '🎚️', title: 'Audio Equalizer', desc: 'Hardware slider movement syncs digital decibel state in real time.' },
      { icon: '⭐', title: 'Star Rating Input', desc: 'Clicking stars updates parent form rating score immediately.' },
      { icon: '🎛️', title: 'Color Picker', desc: 'Multiple named models: v-model:hue and v-model:saturation.' },
      { icon: '🔍', title: 'Search Filter Widget', desc: 'Custom modifiers: v-model.trim.capitalize auto-formats query text.' }
    ],
    teachingTakeaway: 'Always use defineModel() in Vue 3.4+ applications. It eliminates 80% of component input boilerplate and supports named models and custom modifier transforms cleanly.'
  },

  'component-props-emits-fallthrough': {
    title: 'The Unbreakable Broadcast Contract & Reactive Props Destructure 🛡️',
    emoji: '🛡️',
    tagline: 'Vue 3.5+ Reactive Props Destructure: why destructuring props no longer loses reactivity.',
    storyScenario: 'A central command tower broadcasts mission coordinates to battlefield reconnaissance vehicles. The vehicles can read the radar coordinates (props down), but their radio cannot alter the command tower radar screen directly (immutable props). In Vue 3.5+, soldiers can unpack their gear (destructure props) and every instrument remains linked to the satellite without losing signal.',
    theProblemWithoutIt: {
      codeSnippet: `<!-- ❌ PRE-VUE 3.5: Destructuring broke reactivity! -->
<script setup lang="ts">
const props = defineProps<{ title: string; count: number }>();

// ⚠️ Destructuring severed reactivity!
// title and count became static snapshot values:
const { title, count } = props; 
</script>`,
      description: 'Prior to Vue 3.5, destructuring defineProps severed reactive tracking. Developers were forced to use toRefs(props) or constantly type props.property throughout the script.'
    },
    theSolution: {
      codeSnippet: `<!-- ✅ VUE 3.5+ REACTIVE PROPS DESTRUCTURE: -->
<script setup lang="ts">
import { computed } from 'vue';

// Fully reactive destructure with native default values!
const { title, count = 0 } = defineProps<{
  title: string;
  count?: number;
}>();

// count is fully reactive inside computeds & watchers!
const double = computed(() => count * 2);
</script>`,
      description: 'Vue 3.5 compiler automatically transforms destructured identifiers into props.property lookups behind the scenes, preserving 100% reactivity while allowing clean JavaScript default values.'
    },
    visualSteps: [
      { label: 'Parent Passes Props', sublabel: 'Immutable unidirectional stream', accent: 'emerald' },
      { label: 'Reactive Destructure', sublabel: 'const { title, count = 0 }', accent: 'teal' },
      { label: 'Compiler Transform', sublabel: 'Rewrites variables to reactive getters', accent: 'cyan' },
      { label: 'Full Tracking', sublabel: 'Works in computeds, watchers & templates', accent: 'green' }
    ],
    realLifeExamples: [
      { icon: '📺', title: 'Television & Remote', desc: 'TV shows signals received; remote emits button presses upward.' },
      { icon: '🏷️', title: 'User Avatar Badge', desc: 'Destructuring user avatar URL with fallback placeholder image.' },
      { icon: '📊', title: 'Metric Card', desc: 'Default props role="Member" without legacy withDefaults() wrapper.' },
      { icon: '💳', title: 'Payment Button', desc: 'Emits "checkout-completed" with type-safe transaction payload.' }
    ],
    teachingTakeaway: 'Take full advantage of Vue 3.5 Reactive Props Destructuring. It cleans up your code, removes withDefaults() boilerplate, and preserves complete reactive safety.'
  },

  'transitions-and-animations': {
    title: 'The Choreographed Stage Curtain & FLIP List Carousel ✨',
    emoji: '✨',
    tagline: 'Fluid UI states with <Transition>, mode="out-in", and <TransitionGroup> FLIP list animations.',
    storyScenario: 'In a Broadway theater, two actors cannot occupy the exact same spotlight at the exact same second. When actor A leaves, the stage curtain choreographs their departure before actor B walks on (mode="out-in"). On an airport baggage carousel, when a suitcase is picked up, all other suitcases glide smoothly to close the gap using FLIP geometric transforms instead of teleporting instantly.',
    theProblemWithoutIt: {
      codeSnippet: `<!-- ❌ JARRING INSTANT SNAPPING: -->
<div v-if="currentTab === 'A'">Tab A Content</div>
<div v-else>Tab B Content</div>
<!-- Toggling tabs snaps abruptly without easing. -->
<!-- Reordering lists instantly jumps items, disorienting the user! -->`,
      description: 'Without transitions, elements pop in and out abruptly. Toggling between dynamic components causes jarring layout jumps where both components momentarily overlap.'
    },
    theSolution: {
      codeSnippet: `<!-- ✅ VUE <Transition> & <TransitionGroup>: -->
<Transition name="fade" mode="out-in">
  <component :is="activeView" />
</Transition>

<!-- FLIP list animation for reordering! -->
<TransitionGroup name="list" tag="ul">
  <li v-for="item in items" :key="item.id">{{ item.name }}</li>
</TransitionGroup>

<style>
.list-move { transition: transform 0.4s ease; } /* FLIP! */
</style>`,
      description: 'Vue injects CSS transition classes (v-enter-active, v-leave-active) and recalculates list item coordinates using the FLIP (First, Last, Invert, Play) technique for buttery 60fps animations.'
    },
    visualSteps: [
      { label: 'v-enter-from', sublabel: 'Initial starting CSS state', accent: 'emerald' },
      { label: 'v-enter-active', sublabel: 'Active transition & easing curve', accent: 'teal' },
      { label: 'mode="out-in"', sublabel: 'Waits for leaving element to exit', accent: 'cyan' },
      { label: 'FLIP .v-move', sublabel: 'Calculates delta-X/Y and slides items', accent: 'green' }
    ],
    realLifeExamples: [
      { icon: '📱', title: 'Off-Canvas Mobile Drawer', desc: 'Sidebar smoothly slides in from the left and fades backdrop.' },
      { icon: '📋', title: 'Kanban Task Board', desc: 'Dragging task cards shifts neighboring cards with FLIP animations.' },
      { icon: '🛒', title: 'Shopping Cart', desc: 'Deleting an item slides remaining items upward smoothly.' },
      { icon: '🔔', title: 'Toast Notification Stack', desc: 'New toasts slide in from the top while old toasts fade out.' }
    ],
    teachingTakeaway: 'Always use mode="out-in" on dynamic component transitions, and add .list-move { transition: transform 0.4s ease; } to <TransitionGroup> for instant, zero-math FLIP reorder animations.'
  },

  'template-refs-dom-access': {
    title: 'The Closed Embassy & The Diplomatic Clearance Badge 🎯',
    emoji: '🎯',
    tagline: 'Why <script setup> components are closed by default, and how defineExpose() creates public API contracts.',
    storyScenario: 'An embassy building is closed to the general public by default. If a visitor knocks on the front door, the security guards will not let them roam freely through the Ambassador’s private offices. To allow safe communication, the Ambassador issues an official clearance pass (defineExpose) that grants access strictly to designated briefing rooms (public methods like focus() and validate()).',
    theProblemWithoutIt: {
      codeSnippet: `<!-- ❌ TRYING TO CALL PRIVATE METHODS OF A CLOSED COMPONENT: -->
<!-- Parent.vue -->
<script setup lang="ts">
import { useTemplateRef } from 'vue';
import ChildModal from './ChildModal.vue';

const modalRef = useTemplateRef('modal');
function open() {
  // ⚠️ ERROR / UNDEFINED!
  // Child is closed by default: modalRef.value?.openModal is NOT exposed!
  modalRef.value?.openModal();
}
</script>`,
      description: 'In <script setup>, all top-level bindings are private to the component template. Parents accessing a child via template refs receive an empty instance unless the child explicitly exposes methods.'
    },
    theSolution: {
      codeSnippet: `<!-- ✅ ChildModal.vue: Explicit defineExpose() Contract -->
<script setup lang="ts">
import { ref } from 'vue';

const isOpen = ref(false);
function open() { isOpen.value = true; }
function close() { isOpen.value = false; }

// 🔐 Explicitly declare public methods for parent refs:
defineExpose({
  open,
  close
});
</script>`,
      description: 'defineExpose() creates a deliberate, encapsulated public API contract for child components, preventing parents from tightly coupling to private internal implementation details.'
    },
    visualSteps: [
      { label: 'Parent useTemplateRef', sublabel: 'Declares strictly-typed ref handle', accent: 'emerald' },
      { label: 'Child Closed by Default', sublabel: 'Internal variables remain private', accent: 'teal' },
      { label: 'defineExpose()', sublabel: 'Selectively exposes public methods', accent: 'cyan' },
      { label: 'Type-Safe Execution', sublabel: 'Parent calls child.value?.focus() safely', accent: 'green' }
    ],
    realLifeExamples: [
      { icon: '📝', title: 'Custom Form Input', desc: 'Parent calls childInput.value?.focus() on page load.' },
      { icon: '🖼️', title: 'Video Player', desc: 'Exposing play(), pause(), and seek() methods to dashboard.' },
      { icon: '📊', title: 'Canvas Chart', desc: 'Exposing exportAsPNG() and redraw() functions to parent.' },
      { icon: '🪟', title: 'Modal Dialog', desc: 'Exposing openModal() and validateAndClose() contracts.' }
    ],
    teachingTakeaway: 'Remember that <script setup> components are closed by default. Always use defineExpose() to explicitly declare what methods and state a parent is allowed to invoke.'
  },

  'enterprise-server-state-and-forms': {
    title: 'The Central Banking Cache & Schema Customs Inspection 💼',
    emoji: '💼',
    tagline: 'Why enterprise Vue apps pair TanStack Query for server state caching with VeeValidate + Zod for bulletproof forms.',
    storyScenario: 'At an international central bank, customer account balances are cached in an ultra-fast in-memory ledger and automatically verified in the background without locking the screen (TanStack Query stale-while-revalidate). When submitting an international wire transfer, a strict 25-rule compliance officer (VeeValidate + Zod) verifies IBAN, currency limits, and SWIFT codes with instantaneous inline feedback before the money moves.',
    theProblemWithoutIt: {
      codeSnippet: `<!-- ❌ HANDWRITTEN SERVER STATE & RAW INPUT REFS: -->
<script setup lang="ts">
// Handwritten fetch with manual loading, error, and caching flags:
const data = ref(null);
const isLoading = ref(false);
const error = ref(null);
// If user switches tabs, data gets stale!
// If 3 components load this, 3 identical requests fire!
// Forms require 50 lines of manual touched/error booleans!
</script>`,
      description: 'Handwritten composables lack request deduplication, cache invalidation, window-focus revalidation, and retry logic. Enterprise forms built with raw refs suffer from fragile validation state.'
    },
    theSolution: {
      codeSnippet: `<!-- ✅ TANSTACK QUERY + VEE-VALIDATE & ZOD: -->
<script setup lang="ts">
import { useQuery } from '@tanstack/vue-query';
import { useForm, useField } from 'vee-validate';
import { toTypedSchema } from '@vee-validate/zod';
import { z } from 'zod';

// 1. Automatic server cache, deduplication & stale-while-revalidate!
const { data, isPending } = useQuery({
  queryKey: ['account'],
  queryFn: fetchAccount,
  staleTime: 1000 * 60 * 5 // 5 min cache
});

// 2. Schema-validated form with instant TypeScript errors!
const schema = toTypedSchema(z.object({
  email: z.string().email(),
  amount: z.number().min(10)
}));
const { handleSubmit, errors } = useForm({ validationSchema: schema });
</script>`,
      description: 'TanStack Query manages asynchronous server state with industrial-grade caching, and VeeValidate + Zod provides declarative, type-safe form validation with zero manual state machines.'
    },
    visualSteps: [
      { label: 'Client / Server Separation', sublabel: 'Pinia = Client, TanStack = Server', accent: 'emerald' },
      { label: 'useQuery() Auto-Cache', sublabel: 'Deduplicates requests across views', accent: 'teal' },
      { label: 'Zod Validation Schema', sublabel: 'Single source of truth validation', accent: 'cyan' },
      { label: 'Zero-Boilerplate Ship', sublabel: 'Instant field errors & clean mutations', accent: 'green' }
    ],
    realLifeExamples: [
      { icon: '💳', title: 'Fintech Banking Portal', desc: 'Balances cache locally; window focus triggers silent background sync.' },
      { icon: '📝', title: 'Multi-Step Checkout', desc: 'VeeValidate handles touched states and payment address validation.' },
      { icon: '📦', title: 'E-Commerce Catalog', desc: 'Infinite scroll and paginated product lists with TanStack Query.' },
      { icon: '🏥', title: 'Healthcare Patient Record', desc: 'Strict Zod schema prevents invalid medical dosages from submitting.' }
    ],
    teachingTakeaway: 'Distinguish server state from client state. Use Pinia for local UI state, TanStack Query for server caching, and VeeValidate + Zod for enterprise forms.'
  }
};

export function getStoryForTopic(topicId: string, topicTitle: string, analogy: string): VisualStory {
  if (visualStories[topicId]) {
    return visualStories[topicId];
  }

  return {
    title: `${topicTitle} In Plain English 💡`,
    emoji: '🚀',
    tagline: `Mastering ${topicTitle} with visual intuition and real-world clarity.`,
    storyScenario: analogy || `Imagine building an enterprise Vue 3 application where ${topicTitle} guarantees clean architecture and peak runtime performance.`,
    theProblemWithoutIt: {
      codeSnippet: `// ❌ THE FRAGILE APPROACH WITHOUT IT:
// Writing manual, error-prone boilerplate that causes
// state desynchronization and difficult-to-maintain code.`,
      description: 'Without this architectural pattern, your application suffers from tight coupling, unexpected side-effects, and difficult-to-test logic.'
    },
    theSolution: {
      codeSnippet: `<!-- ✅ THE MODERN VUE 3 SOLUTION: -->
<script setup lang="ts">
// Clean, declarative, type-safe implementation
// following Vue 3 Composition API best practices.
</script>`,
      description: 'Modern Vue 3 provides dedicated reactive primitives that handle synchronization, cleanup, and performance optimizations under the hood.'
    },
    visualSteps: [
      { label: '1. Declare Intent', sublabel: 'Explicit contracts & types', accent: 'emerald' },
      { label: '2. Vue SFC Compiler', sublabel: 'Optimizes template & bytecode', accent: 'teal' },
      { label: '3. Reactivity Engine', sublabel: 'Proxy-based tracking & triggers', accent: 'cyan' },
      { label: '4. Production Ready', sublabel: 'Peak performance & zero memory leaks', accent: 'green' }
    ],
    realLifeExamples: [
      { icon: '🛡️', title: 'Enterprise Banking', desc: 'Ensures data integrity during high-volume financial transactions.' },
      { icon: '⚡', title: 'Real-Time Dashboards', desc: 'Updates telemetry at 60 frames per second without UI stutter.' },
      { icon: '📱', title: 'Mobile Responsiveness', desc: 'Optimizes CPU and battery usage on mobile devices.' },
      { icon: '🧪', title: 'Automated Testing', desc: 'Isolated architecture makes unit and integration tests effortless.' }
    ],
    teachingTakeaway: `Master the mental model of ${topicTitle} first. Syntax is easy to look up; architectural intuition is what makes an exceptional senior Vue engineer.`
  };
}
