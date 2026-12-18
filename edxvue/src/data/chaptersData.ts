import { Chapter } from '../types';

export const chapters: Chapter[] = [
  {
    id: 'ch-vue-foundations',
    number: 1,
    title: 'The Modern Vue 3 Mental Model & <script setup>',
    subtitle: 'From Options API Boilerplate to Modern Composition API & Declarative Templates',
    description: 'Master the core mental model of Vue 3: single-file components (.vue), the streamlined <script setup> syntax, compiler macros (defineProps, defineEmits), two-way v-model binding, and conditional/list directives.',
    level: 'Beginner',
    iconName: 'Sparkles',
    color: '#42B883',
    gradient: 'from-emerald-500/20 via-teal-500/10 to-transparent',
    topics: [
      {
        id: 'options-vs-script-setup',
        title: 'Options API vs Modern <script setup>',
        subtitle: 'The Architectural Evolution: Colocating Logic by Feature rather than Lifecycle Hooks',
        chapterId: 'ch-vue-foundations',
        level: 'Beginner',
        estimatedMinutes: 8,
        summary: 'Vue 3 introduced <script setup>, a compile-time syntactic sugar that eliminates export default, setup() returns, and this keyword confusion, enabling 100% type safety and surgical bundle tree-shaking.',
        realWorldScenarioTitle: 'Filing Cabinet by Date vs Workstation by Project',
        realWorldScenarioDescription: 'In the Options API, your code was split into strict drawers: data(), methods, computed, and mounted(). A single user-profile feature forced you to jump between 4 separate drawers. With <script setup>, all variables, functions, and computeds for that feature stay cleanly colocated in one spot.',
        mentalModelAnalogy: 'Think of <script setup> as an open artist desk. Every variable and function you declare is immediately visible to the canvas (the template) without needing to package it into an export object.',
        underTheHoodNotes: [
          '<script setup> code executes on every component instance creation, acting directly as the setup() execution body.',
          'Top-level bindings (constants, functions, imports) are automatically exposed to the template without manual return statements.',
          'The Vue SFC compiler compiles <script setup> directly into an optimized render function with direct scope references.',
          'No runtime this context: eliminates the most common source of JavaScript execution bugs.'
        ],
        keyTakeaways: [
          '<script setup> is the official industry standard for modern Vue 3 applications.',
          'All top-level variables and functions are directly available in the template.',
          'TypeScript integration is seamless with native type inference.',
          'Produces smaller, faster runtime bundles than the legacy Options API.'
        ],
        codeSample: {
          title: 'Modern Vue 3 Component with <script setup>',
          description: 'A clean, reactive counter component with auto-exposed bindings and TypeScript.',
          language: 'html',
          code: `<script setup lang="ts">
import { ref, computed } from 'vue';

// 1. Reactive State
const count = ref(0);

// 2. Computed Derived Value
const double = computed(() => count.value * 2);

// 3. Methods
function increment() {
  count.value++;
}
</script>

<template>
  <div class="counter-card">
    <h3>Count: {{ count }} | Double: {{ double }}</h3>
    <button @click="increment">+ Increment</button>
  </div>
</template>`
        },
        quiz: [
          {
            id: 'vue-setup-q1',
            question: 'What is the primary benefit of <script setup> over the traditional Options API?',
            options: [
              'It forces all CSS to be rendered inline',
              'It colocates related feature logic together and auto-exposes top-level bindings to the template',
              'It disables the Virtual DOM completely',
              'It only works with JavaScript classes'
            ],
            correctIndex: 1,
            explanation: '<script setup> eliminates boilerplate, allows related logic to be grouped by feature rather than lifecycle options, and automatically exposes variables and functions to the template.'
          },
          {
            id: 'vue-setup-q2',
            question: 'Inside <script setup>, do you need to write `return { count, increment }`?',
            options: [
              'Yes, Vue requires explicit returns for all variables',
              'No, all top-level bindings are automatically exposed to the template by the compiler',
              'Only if using TypeScript',
              'Only if count is a reactive object'
            ],
            correctIndex: 1,
            explanation: 'The Vue SFC compiler automatically exposes all top-level declarations inside <script setup> to the template render function.'
          }
        ],
        badgeReward: '⚡ Setup Vanguard'
      },
      {
        id: 'template-syntax-directives',
        title: 'Template Syntax: v-bind (:), v-on (@) & Modifiers',
        subtitle: 'The Declarative Grammar: Dynamic Attributes, Event Handlers, and Key Modifiers',
        chapterId: 'ch-vue-foundations',
        level: 'Beginner',
        estimatedMinutes: 9,
        summary: 'Vue templates are valid HTML with expressive directive syntax. Master dynamic attribute binding (v-bind / :), event listeners (v-on / @), and built-in event modifiers like .prevent and .stop.',
        realWorldScenarioTitle: 'Cockpit Flight Instrument Board',
        realWorldScenarioDescription: 'An airplane cockpit with illuminated dials and control switches. Interpolation displays altitude; :disabled locks the landing gear switch during flight; @click.prevent fires the thrusters without submitting a traditional web form.',
        mentalModelAnalogy: 'Directives are special HTML attributes prefixed with v- that tell Vue’s compiler to apply reactive behavior to that DOM element.',
        underTheHoodNotes: [
          'v-bind:href="url" has the universal shorthand :href="url". In Vue 3.4+, identical attribute name and variable can use shorthand :id.',
          'v-on:click="handler" has the universal shorthand @click="handler".',
          'Modifiers like @submit.prevent compile directly to event.preventDefault() before invoking your function.',
          'Key modifiers like @keyup.enter listen strictly for specific key codes, eliminating manual event.key checks.'
        ],
        keyTakeaways: [
          'Use : for binding dynamic JavaScript expressions to HTML attributes.',
          'Use @ for listening to native DOM and custom component events.',
          'Chain event modifiers (.prevent, .stop, .once, .passive) to keep handlers pure and declarative.',
          'Use template interpolation {{ }} only for text content, not inside HTML attributes.'
        ],
        codeSample: {
          title: 'Directives and Event Modifiers in Action',
          description: 'Binding attributes, handling form submit, and keydown modifiers cleanly.',
          language: 'html',
          code: `<script setup lang="ts">
import { ref } from 'vue';

const query = ref('');
const isLoading = ref(false);

function handleSearch() {
  if (!query.value.trim()) return;
  console.log('Searching for:', query.value);
}
</script>

<template>
  <form @submit.prevent="handleSearch" class="search-form">
    <input 
      :value="query" 
      @input="e => query = (e.target as HTMLInputElement).value"
      @keydown.enter.prevent="handleSearch"
      :disabled="isLoading"
      placeholder="Type and press Enter..."
    />
    <button :disabled="isLoading" type="submit">
      {{ isLoading ? 'Searching...' : 'Search' }}
    </button>
  </form>
</template>`
        },
        quiz: [
          {
            id: 'directives-q1',
            question: 'What is the shorthand for `v-on:click` in Vue templates?',
            options: ['#click', '*click', '@click', ':click'],
            correctIndex: 2,
            explanation: '@ is the standard shorthand for v-on, while : is the shorthand for v-bind.'
          }
        ],
        badgeReward: '🎯 Directive Master'
      },
      {
        id: 'two-way-v-model-modifiers',
        title: 'Component Two-Way Binding: defineModel() & Custom Modifiers',
        subtitle: 'Vue 3.4+ defineModel(), Named Models, Custom Modifiers & Bidirectional State',
        chapterId: 'ch-vue-foundations',
        level: 'Beginner',
        estimatedMinutes: 9,
        summary: 'v-model simplifies form synchronization. Learn how Vue 3.4+ defineModel() completely eliminates legacy modelValue props and update:modelValue emits boilerplate, supporting named models (defineModel("title")) and custom modifier transformers.',
        realWorldScenarioTitle: 'Motorized Audio Fader & Studio Synchronizer',
        realWorldScenarioDescription: 'An audio mixing console where moving a physical motorized slider updates the digital decibel meter, and tweaking the decibel value in software physically moves the motor. Bidirectional synchronization with zero drift. With defineModel(), both ends communicate through a single clean reactive ref.',
        mentalModelAnalogy: 'Writing manual modelValue props + update:modelValue emits is like filing two separate customs forms for every package. defineModel() is an open diplomatic courier bag: whatever you put in flows both ways effortlessly.',
        underTheHoodNotes: [
          'In Vue 3.4+, defineModel() compiles into a prop declaration (default: modelValue) and a corresponding event (update:modelValue).',
          'defineModel() returns a reactive Ref. Reading it accesses the prop; assigning to it (.value = newVal) automatically emits the update event up to the parent.',
          'Named models: defineModel<string>("title", { required: true }) allows binding multiple independent v-models to a single component (e.g., v-model:title and v-model:count).',
          'Custom modifiers: const [model, modifiers] = defineModel({ set(value) { if (modifiers.capitalize) return value.toUpperCase(); return value; } }) intercepts and transforms values cleanly.'
        ],
        keyTakeaways: [
          'Never write manual props: ["modelValue"] and emit("update:modelValue") in modern Vue 3.4+ apps; use defineModel().',
          'Mutating defineModel().value immediately dispatches an update event up to the parent component.',
          'Use named models: defineModel("title") for multiple bidirectional inputs on one component.',
          'Leverage modifier destructuring [model, modifiers] for built-in or custom value transformations.'
        ],
        codeSample: {
          title: 'Modern Vue 3.4+ defineModel() with Named Models & Custom Modifiers',
          description: 'A custom input with named models and custom modifier transformers.',
          language: 'html',
          code: `<!-- CustomInput.vue (Child Component with Vue 3.4+) -->
<script setup lang="ts">
// 1. Default v-model with a custom .capitalize modifier
const [text, textModifiers] = defineModel<string>({
  default: '',
  set(value: string) {
    if (textModifiers.capitalize) {
      return value.charAt(0).toUpperCase() + value.slice(1);
    }
    return value;
  }
});

// 2. Named v-model:count with validation and default
const count = defineModel<number>('count', { default: 0 });
</script>

<template>
  <div class="input-card">
    <label>Formatted Text (with .capitalize support):</label>
    <input v-model="text" placeholder="Type text..." />

    <div class="stepper">
      <span>Count: {{ count }}</span>
      <button @click="count++">+ Increment</button>
      <button @click="count--">- Decrement</button>
    </div>
  </div>
</template>

<!-- Parent.vue -->
<script setup lang="ts">
import { ref } from 'vue';
import CustomInput from './CustomInput.vue';

const message = ref('vueverse');
const totalItems = ref(10);
</script>

<template>
  <div>
    <!-- Automatic bidirectional sync with custom .capitalize modifier! -->
    <CustomInput 
      v-model.capitalize="message" 
      v-model:count="totalItems" 
    />
    <p>Parent synced message: {{ message }} | Total: {{ totalItems }}</p>
  </div>
</template>`
        },
        quiz: [
          {
            id: 'vmodel-q1',
            question: 'Why is `defineModel()` preferred over manual `defineProps(["modelValue"])` + `defineEmits(["update:modelValue"])` in Vue 3.4+?',
            options: [
              'It turns the component into WebAssembly',
              'It eliminates boilerplate by creating a reactive ref that automatically reads the prop and emits update events on mutation',
              'It bypasses the JavaScript event loop',
              'It only works with numbers'
            ],
            correctIndex: 1,
            explanation: 'defineModel() acts as a two-way reactive ref: reading it accesses the prop, and mutating it automatically emits update:modelValue up to the parent with zero boilerplate.'
          },
          {
            id: 'vmodel-q2',
            question: 'How do you declare a named model for `v-model:title` using `defineModel()`?',
            options: [
              'const title = defineModel("title")',
              'const title = defineNamed("title")',
              'const title = defineModel({ name: "title" })',
              'const title = useModel("title")'
            ],
            correctIndex: 0,
            explanation: 'defineModel("title") creates a named model corresponding to v-model:title on the parent component.'
          }
        ],
        badgeReward: '🔄 Two-Way Maestro'
      },
      {
        id: 'conditional-and-list-rendering',
        title: 'Conditional (v-if / v-show) & List Rendering (v-for)',
        subtitle: 'DOM Destruction vs CSS Toggles & The Critical Role of :key in List Reconciliation',
        chapterId: 'ch-vue-foundations',
        level: 'Beginner',
        estimatedMinutes: 9,
        summary: 'Understand the difference between v-if (real DOM teardown and recreation) vs v-show (CSS display toggle), and why forgetting :key in v-for causes serious state bleeding bugs.',
        realWorldScenarioTitle: 'VIP Security Gate vs Curtain Divider',
        realWorldScenarioDescription: 'A VIP lounge where v-if completely dismantles and rebuilds the room when closed (freeing memory), while v-show simply pulls a curtain across (display: none) for instant toggling.',
        mentalModelAnalogy: 'v-if is demolition and construction: high initial render efficiency, heavy toggle cost. v-show is flipping a light switch: higher initial cost, near-zero toggle cost.',
        underTheHoodNotes: [
          'v-if is true conditional rendering: child components inside it are unmounted, destroying their state and DOM nodes.',
          'v-show renders the element in the DOM regardless of truthiness, applying inline style="display: none" when falsy.',
          'v-for requires a unique, primitive :key so Vue’s virtual DOM diffing engine can identify which items moved or deleted.',
          'Never use v-if and v-for on the same element; v-if has higher priority and cannot access the iteration variable.'
        ],
        keyTakeaways: [
          'Use v-if for conditions that rarely change at runtime (e.g., user permission checks).',
          'Use v-show for elements toggled frequently (e.g., dropdowns, tabs, modals).',
          'Always supply a unique :key (like item.id) in v-for; never rely on array index for dynamic lists.',
          'Use <template v-for="..."> when you need to iterate without adding wrapper div elements to the DOM.'
        ],
        codeSample: {
          title: 'v-if vs v-show and Keyed v-for Lists',
          description: 'Proper conditional rendering and keyed list iteration with filters.',
          language: 'html',
          code: `<script setup lang="ts">
import { ref, computed } from 'vue';

interface Todo {
  id: string;
  text: string;
  done: boolean;
}

const isFilterOpen = ref(false);
const todos = ref<Todo[]>([
  { id: 't1', text: 'Master Vue Reactivity', done: true },
  { id: 't2', text: 'Build Pinia Store', done: false },
]);
</script>

<template>
  <div>
    <!-- v-show: Frequent toggle, keeps DOM intact -->
    <button @click="isFilterOpen = !isFilterOpen">Toggle Filters</button>
    <div v-show="isFilterOpen" class="filter-panel">
      <span>Filter Options Active</span>
    </div>

    <!-- v-for with unique primitive key -->
    <ul>
      <li v-for="item in todos" :key="item.id">
        <input type="checkbox" v-model="item.done" />
        <span :class="{ 'line-through text-slate-500': item.done }">
          {{ item.text }}
        </span>
      </li>
    </ul>
  </div>
</template>`
        },
        quiz: [
          {
            id: 'cond-q1',
            question: 'When should you choose `v-show` over `v-if`?',
            options: [
              'When you want child components to unmount completely',
              'When the condition toggles very frequently and you want near-zero toggle cost',
              'When iterating through an array',
              'When writing server-side rendered templates only'
            ],
            correctIndex: 1,
            explanation: 'v-show keeps the element in the DOM and toggles CSS display: none, making it ideal for elements toggled frequently like menus and modals.'
          }
        ],
        badgeReward: '📋 List & Branch Vanguard'
      },
      {
        id: 'component-props-emits-fallthrough',
        title: 'Component Composition: defineProps, Reactive Props Destructure & Emits',
        subtitle: 'Vue 3.5+ Reactive Props Destructuring, Default Values & Custom Events Contract',
        chapterId: 'ch-vue-foundations',
        level: 'Beginner',
        estimatedMinutes: 9,
        summary: 'Master component boundaries: passing immutable inputs via defineProps(), bubbling custom events upward with defineEmits(), and leveraging Vue 3.5+ Reactive Props Destructuring with native default values.',
        realWorldScenarioTitle: 'Remote Television & Handheld Remote',
        realWorldScenarioDescription: 'The TV screen displays video based on signals received from the cable box (props down). When the viewer presses "Volume Up" on the handheld remote, it emits an infrared pulse up to the TV (events up). The remote never directly rewires the TV speakers.',
        mentalModelAnalogy: 'Props down, events up. Props are immutable read-only contracts. In Vue 3.5+, destructuring props no longer breaks reactivity—the compiler automatically wires them into reactive getters.',
        underTheHoodNotes: [
          'defineProps and defineEmits are compiler macros available strictly inside <script setup>; they do not need to be imported.',
          'Vue 3.5+ Reactive Props Destructure: const { title, count = 0 } = defineProps<Props>() retains 100% reactivity! The compiler transforms destructured identifiers into props.title lookups behind the scenes.',
          'Props in Vue are reactive and tracked by the dependency engine, but are strictly read-only inside the child component.',
          'Emitting an event via defineEmits executes parent listener functions cleanly without coupling.',
          'Fallthrough attributes (class, style, id, v-on) automatically apply to the child’s single root element unless disabled with defineOptions({ inheritAttrs: false }).'
        ],
        keyTakeaways: [
          'In Vue 3.5+, you can safely destructure defineProps without losing reactivity or needing toRefs().',
          'Use default value assignments in destructuring: const { role = "Member" } = defineProps<Props>().',
          'Never mutate a prop directly inside a child component (unidirectional data flow anti-pattern).',
          'Use defineEmits<{ (e: "select", id: string): void }>() for strict TypeScript event validation.'
        ],
        codeSample: {
          title: 'Vue 3.5+ Reactive Props Destructuring and Emits',
          description: 'A modern component with reactive destructured props, default fallbacks, and typed emits.',
          language: 'html',
          code: `<!-- UserProfileBadge.vue (Vue 3.5+ Standard) -->
<script setup lang="ts">
import { computed } from 'vue';

interface Props {
  name: string;
  role?: string;
  score?: number;
  isOnline?: boolean;
}

// ✅ Vue 3.5+ Reactive Props Destructuring:
// Native default values replace legacy withDefaults(), and variables STAY REACTIVE!
const { 
  name, 
  role = 'Member', 
  score = 0, 
  isOnline = false 
} = defineProps<Props>();

// 2. Typed Emits
const emit = defineEmits<{
  (e: 'upgrade-role', newRole: string): void;
  (e: 'poke'): void;
}>();

// score is fully tracked by computed without props.score!
const badgeTitle = computed(() => \`\${name} (\${role}) - Score: \${score}\`);
</script>

<template>
  <div class="user-badge" :class="{ 'online': isOnline }">
    <h4>{{ badgeTitle }}</h4>
    <button @click="emit('upgrade-role', 'Senior Architect')">
      Promote to Architect
    </button>
  </div>
</template>`
        },
        quiz: [
          {
            id: 'props-q1',
            question: 'What major feature was stabilized in Vue 3.5 regarding `defineProps`?',
            options: [
              'Props can now be mutated directly in the child',
              'Reactive Props Destructuring: destructuring props now preserves full reactivity and supports native default values without withDefaults()',
              'Props are now converted to WebSockets',
              'Props must be defined in JSON files'
            ],
            correctIndex: 1,
            explanation: 'In Vue 3.5+, reactive props destructuring is stabilized by default. Destructured variables retain reactivity and the compiler replaces legacy withDefaults() with standard JavaScript default assignments.'
          },
          {
            id: 'props-q2',
            question: 'Why should a child component never directly mutate a prop received from its parent?',
            options: [
              'It causes a compilation error in Vite',
              'It violates unidirectional data flow and can lead to unpredictable state desynchronization',
              'Props can only contain strings',
              'Vue will crash the browser immediately'
            ],
            correctIndex: 1,
            explanation: 'Vue enforces unidirectional data flow. Props belong to the parent, so modifying props directly causes state mutations to bleed unpredictably across component boundaries.'
          }
        ],
        badgeReward: '🛡️ Contract Architect'
      }
    ]
  },
  {
    id: 'ch-vue-reactivity-engine',
    number: 2,
    title: 'The Vue 3 Reactivity Engine (Proxy-Based)',
    subtitle: 'ref vs reactive, ES6 Proxies, Computed Caching & track/trigger Mechanics',
    description: 'Dive deep into the beating heart of Vue 3: how ES6 Proxies intercept gets/sets, why ref wraps primitives in a .value ref object, memoized computed getters, and surgical track() / trigger() dependency tracking.',
    level: 'Intermediate',
    iconName: 'Cpu',
    color: '#00BA7C',
    gradient: 'from-teal-500/20 via-emerald-500/10 to-transparent',
    topics: [
      {
        id: 'ref-vs-reactive-proxy',
        title: 'ref() vs reactive() & The ES6 Proxy Trap',
        subtitle: 'Why Destructuring reactive() Breaks Reactivity & How ref() Provides Value Wrappers',
        chapterId: 'ch-vue-reactivity-engine',
        level: 'Intermediate',
        estimatedMinutes: 9,
        summary: 'Learn the architectural difference between ref() (which wraps values in a RefImpl object with a .value getter/setter) and reactive() (which creates a deep ES6 Proxy). Understand why destructuring reactive breaks reactivity and how toRefs() fixes it.',
        realWorldScenarioTitle: 'Glass Display Case vs Laser Tripwire Room',
        realWorldScenarioDescription: 'An art gallery where ref is a secure display pedestal (.value): swapping the sculpture inside triggers the pedestal sensor. reactive is a room crisscrossed with invisible laser tripwires (ES6 Proxy): touching any property trips the wire, but moving an item outside the room cuts the laser connection.',
        mentalModelAnalogy: 'ref() wraps anything (primitives and objects) into a stable pointer object. reactive() proxies an object directly, but if you destructure it, you grab raw primitive values, severing proxy access.',
        underTheHoodNotes: [
          'ref(val) creates an instance of RefImpl. Accessing .value calls get value() which executes trackRefValue(this).',
          'Mutating .value calls set value() which executes triggerRefValue(this) to notify active effect consumers.',
          'reactive(obj) creates an ES6 Proxy with get and set traps. It only works with objects, arrays, Maps, and Sets.',
          'Template unwrapping: Vue automatically unwraps top-level ref properties in templates, so you write {{ count }} without .value.'
        ],
        keyTakeaways: [
          'Use ref() as your default reactivity primitive for both primitives and objects in modern Vue 3.',
          'Always use .value in JavaScript/TypeScript; the template unwraps it automatically.',
          'Never destructure a reactive() object directly; use toRefs(state) to retain reactivity.',
          'reactive() cannot wrap primitive numbers, strings, or booleans.'
        ],
        codeSample: {
          title: 'Comparing ref() and reactive() with toRefs()',
          description: 'Safe object destructuring and ref state manipulation.',
          language: 'html',
          code: `<script setup lang="ts">
import { ref, reactive, toRefs } from 'vue';

// 1. ref: Works for everything, requires .value in script
const count = ref(0);
const user = ref({ name: 'Alice', age: 28 });

// 2. reactive: Deep Proxy, no .value needed
const settings = reactive({
  darkMode: true,
  notifications: true,
});

// ⚠️ Destructuring reactive directly loses reactivity!
// const { darkMode } = settings; // BROKEN!

// ✅ toRefs converts each property into a ref!
const { darkMode, notifications } = toRefs(settings);

function toggleTheme() {
  darkMode.value = !darkMode.value; // Fully reactive!
}
</script>

<template>
  <div>
    <p>User: {{ user.name }} | Count: {{ count }}</p>
    <button @click="count++">Increment Count</button>
    <button @click="toggleTheme">
      Theme: {{ darkMode ? 'Dark' : 'Light' }}
    </button>
  </div>
</template>`
        },
        quiz: [
          {
            id: 'ref-q1',
            question: 'What happens if you destructure a reactive() object like `const { score } = reactive({ score: 100 })`?',
            options: [
              'TypeScript throws a compiler error',
              'The extracted score variable is now a plain primitive number and loses all reactivity connection',
              'Vue automatically converts it to a ref',
              'The application crashes at runtime'
            ],
            correctIndex: 1,
            explanation: 'Destructuring a reactive object extracts the raw primitive value at that moment in time, bypassing the Proxy get trap and severing the reactivity connection.'
          }
        ],
        badgeReward: '🧬 Proxy Architect'
      },
      {
        id: 'computed-caching-mechanics',
        title: 'computed(): Memoized Getters & Writable Computeds',
        subtitle: 'Dirty Checking, Caching Guarantees & Avoidance of Duplicate Computations',
        chapterId: 'ch-vue-reactivity-engine',
        level: 'Intermediate',
        estimatedMinutes: 9,
        summary: 'computed() derives state with automatic caching. It only re-evaluates when its reactive dependencies change. Learn how dirty-flag caching works and how to create two-way writable computeds with get and set.',
        realWorldScenarioTitle: 'Tax Return Calculator vs Live Currency Converter',
        realWorldScenarioDescription: 'An accountant calculating an executive tax return involving 500 financial rows. Instead of redoing 500 additions every time someone glances at the page, the accountant caches the total on a whiteboard until a line item changes.',
        mentalModelAnalogy: 'A regular function call in a template executes on every single component re-render. A computed() property is a smart memoized memo: it sleeps until its ingredients change.',
        underTheHoodNotes: [
          'computed() creates a ComputedRefImpl object with a dirty flag (_dirty).',
          'When read, if _dirty is true, it evaluates the getter, caches the result in _value, and sets _dirty = false.',
          'When a dependency mutates, the computed scheduler sets _dirty = true without executing the getter immediately (lazy pull).',
          'Computeds must remain pure getters with zero side effects (no DOM mutations or API calls).'
        ],
        keyTakeaways: [
          'Always use computed() for derived values to avoid duplicate template calculations.',
          'Never produce side effects (like HTTP requests or state mutations) inside a computed getter.',
          'Use writable computeds { get(), set() } to create clean two-way adapters for v-model.',
          'Computeds update synchronously when read, but evaluate lazily on-demand.'
        ],
        codeSample: {
          title: 'Memoized and Writable Computed Properties',
          description: 'Filtering expensive lists and building a writable computed property.',
          language: 'html',
          code: `<script setup lang="ts">
import { ref, computed } from 'vue';

const firstName = ref('John');
const lastName = ref('Doe');

// 1. Read-Only Memoized Computed
const fullName = computed(() => {
  console.log('Evaluating fullName...');
  return \`\${firstName.value} \${lastName.value}\`;
});

// 2. Writable Computed with get and set
const writableFullName = computed({
  get: () => \`\${firstName.value} \${lastName.value}\`,
  set: (newValue: string) => {
    const parts = newValue.split(' ');
    firstName.value = parts[0] || '';
    lastName.value = parts[1] || '';
  }
});
</script>

<template>
  <div>
    <p>Full Name: {{ fullName }}</p>
    <input v-model="writableFullName" placeholder="Edit full name" />
  </div>
</template>`
        },
        quiz: [
          {
            id: 'comp-q1',
            question: 'How does computed() differ from a regular function called in a template?',
            options: [
              'computed() properties run in a separate Web Worker thread',
              'computed() caches its result based on reactive dependencies and only re-evaluates when they mutate',
              'Functions cannot return strings',
              'computed() only works with arrays'
            ],
            correctIndex: 1,
            explanation: 'computed() memoizes its return value and only re-evaluates when one of its tracked reactive dependencies mutates, whereas template methods execute on every single render cycle.'
          }
        ],
        badgeReward: '🧠 Memoization Master'
      },
      {
        id: 'watch-vs-watcheffect-async',
        title: 'watch() vs watchEffect(): Explicit Triggers vs Automatic Tracking',
        subtitle: 'Side Effects, Deep Watching, Flush Timing & Cleaning Up Stale Async Tasks',
        chapterId: 'ch-vue-reactivity-engine',
        level: 'Intermediate',
        estimatedMinutes: 9,
        summary: 'While computed calculates derived values, watchers perform side effects. Learn the difference between explicit watch() (lazy, exposes oldValue/newValue) vs automatic watchEffect() (runs immediately, auto-tracks dependencies), plus flush timing and onCleanup.',
        realWorldScenarioTitle: 'Bank Fraud Alert vs Continuous Security Camera',
        realWorldScenarioDescription: 'watch() is a targeted SMS alert: whenever the withdrawal balance exceeds $1,000, send an SMS with the previous and new balance. watchEffect() is a smart security camera: it monitors everything in its field of view and immediately records when anything moves.',
        mentalModelAnalogy: 'Use computed when you want to compute a value for display. Use watch / watchEffect when you need to do something in response to a change (log to analytics, fetch an API, save to localStorage).',
        underTheHoodNotes: [
          'watch(source, cb) is lazy by default: the callback only runs when source changes (unless { immediate: true }).',
          'watchEffect(cb) runs immediately on mount and tracks every reactive property accessed synchronously inside cb.',
          'Async cleanup: onCleanup(fn) cancels stale HTTP requests using AbortController before the next run.',
          'Flush timing: { flush: "post" } runs the watcher after the DOM has been updated, ensuring refs point to new DOM.'
        ],
        keyTakeaways: [
          'Use watch() when you need access to oldValue and newValue or want lazy execution.',
          'Use watchEffect() when your effect depends on multiple reactive properties and you want automatic tracking.',
          'Always use onCleanup to cancel pending network requests to prevent race conditions.',
          'Watchers on reactive objects require deep: true to monitor nested properties.'
        ],
        codeSample: {
          title: 'watch() with onCleanup and watchEffect()',
          description: 'Typeahead search with AbortController cleanup to prevent race conditions.',
          language: 'html',
          code: `<script setup lang="ts">
import { ref, watch, watchEffect } from 'vue';

const searchId = ref(1);
const result = ref<string>('');

// watch with onCleanup AbortController
watch(searchId, (newId, oldId, onCleanup) => {
  const controller = new AbortController();
  
  // If searchId changes before fetch finishes, abort previous request!
  onCleanup(() => {
    controller.abort();
    console.log('Aborted stale request for ID:', oldId);
  });

  fetch(\`/api/user/\${newId}\`, { signal: controller.signal })
    .then(res => res.json())
    .then(data => { result.value = data.name; })
    .catch(err => {
      if (err.name !== 'AbortError') console.error(err);
    });
});
</script>

<template>
  <div>
    <button @click="searchId++">Next User (ID: {{ searchId }})</button>
    <p>User Result: {{ result }}</p>
  </div>
</template>`
        },
        quiz: [
          {
            id: 'watch-q1',
            question: 'Why is `onCleanup` critical inside an asynchronous watcher like an API search?',
            options: [
              'It frees RAM memory on the server',
              'It allows you to abort or cancel stale in-flight requests, preventing race conditions',
              'It forces the browser to refresh',
              'It converts the watcher into a computed property'
            ],
            correctIndex: 1,
            explanation: 'onCleanup is called right before the watcher re-executes, allowing you to abort stale network requests so an older, slow request does not overwrite fresh data.'
          }
        ],
        badgeReward: '👁️ Watcher Sentinel'
      },
      {
        id: 'shallow-reactivity-performance',
        title: 'shallowRef(), shallowReactive() & triggerRef()',
        subtitle: 'Optimizing Heavy Data Structures, 3D Canvas Engines & Immutable Payloads',
        chapterId: 'ch-vue-reactivity-engine',
        level: 'Intermediate',
        estimatedMinutes: 9,
        summary: 'Deep reactivity has overhead on large arrays or complex class instances (Three.js, Chart.js). Learn how shallowRef() and shallowReactive() provide extreme performance by tracking only root-level mutations, and how triggerRef() forces an update.',
        realWorldScenarioTitle: 'Microscopic Inspection of 100,000 Shipping Containers',
        realWorldScenarioDescription: 'Imagine a cargo ship with 100,000 containers. Putting a sensor on every single bolt inside every container (deep reactivity) overwhelms your radar. Instead, you put one sensor on the container door (shallowRef): when the whole container is replaced, the radar alerts.',
        mentalModelAnalogy: 'shallowRef only watches the .value pointer itself. Mutating inner properties (e.g. data.value.foo = 1) will NOT trigger an update. Replacing data.value = newObj will.',
        underTheHoodNotes: [
          'shallowRef skips wrapping inner objects in reactive Proxies, saving thousands of Proxy allocations.',
          'triggerRef(myShallowRef) manually triggers all effects depending on that shallowRef after an in-place mutation.',
          'Ideal for integrating non-Vue state managers or third-party engines like Babylon.js, Leaflet, or Monaco Editor.'
        ],
        keyTakeaways: [
          'Use shallowRef() for massive datasets (tables with 50,000+ rows) and third-party library instances.',
          'Mutate shallowRefs immutably: data.value = { ...data.value, updated: true }.',
          'Use triggerRef(data) if you must mutate a shallowRef deeply in-place.',
          'Drastically cuts down memory footprint and garbage collection pauses.'
        ],
        codeSample: {
          title: 'High-Performance shallowRef with Immutable Updates',
          description: 'Managing a massive data list with zero deep Proxy overhead.',
          language: 'html',
          code: `<script setup lang="ts">
import { shallowRef, triggerRef } from 'vue';

// 50,000 data rows - deep proxying would cause heavy memory lag!
const largeDataset = shallowRef([
  { id: 1, status: 'Active' },
  { id: 2, status: 'Pending' },
]);

function updateImmutably() {
  // Replacing .value triggers the update cleanly
  largeDataset.value = [
    ...largeDataset.value,
    { id: Date.now(), status: 'New' }
  ];
}

function updateInPlaceWithTrigger() {
  largeDataset.value[0].status = 'Completed';
  // Manually tell Vue to alert consumers!
  triggerRef(largeDataset);
}
</script>

<template>
  <div>
    <button @click="updateImmutably">Add Row Immutably</button>
    <button @click="updateInPlaceWithTrigger">Mutate In-Place & Trigger</button>
    <p>Rows count: {{ largeDataset.length }}</p>
  </div>
</template>`
        },
        quiz: [
          {
            id: 'shallow-q1',
            question: 'When should a senior engineer choose shallowRef() over ref()?',
            options: [
              'For simple string variables',
              'For massive datasets, complex external class instances (like Three.js), or immutable data pipelines where deep Proxy overhead is wasteful',
              'When writing unit tests only',
              'When using the Options API'
            ],
            correctIndex: 1,
            explanation: 'shallowRef avoids the performance and memory overhead of creating deep Proxies for thousands of nested objects, making it ideal for large datasets and external libraries.'
          }
        ],
        badgeReward: '⚡ Shallow Optimizer'
      },
      {
        id: 'reactivity-under-the-hood-track-trigger',
        title: 'Reactivity Under the Hood: track() & trigger() Engine',
        subtitle: 'The WeakMap Dependency Registry, Effect Subscriptions & Microtask Batching',
        chapterId: 'ch-vue-reactivity-engine',
        level: 'Intermediate',
        estimatedMinutes: 10,
        summary: 'Understand exactly how Vue’s reactivity system works internally: targetMap (WeakMap), activeEffect, dep sets, track() collecting dependencies during getters, and trigger() notifying effects during setters.',
        realWorldScenarioTitle: 'The Central Post Office Delivery Route',
        realWorldScenarioDescription: 'When a reader subscribes to a magazine (activeEffect reading a ref), the postal worker writes down their address in a registry (track). When the new magazine issue prints (trigger), the postal worker delivers copies only to registered addresses.',
        mentalModelAnalogy: 'Vue doesn’t poll your variables. It listens to getters to build a dependency address book, and listens to setters to mail notifications to affected subscribers.',
        underTheHoodNotes: [
          'targetMap is a WeakMap<TargetObject, Map<Key, Set<ReactiveEffect>>>.',
          'track(target, key) checks if activeEffect is currently running; if so, it adds activeEffect to the dep Set.',
          'trigger(target, key) retrieves the dep Set for that target[key] and schedules each effect to run.',
          'Vue batches component re-renders into a microtask queue via queueJob() so multiple state mutations trigger only 1 render.'
        ],
        keyTakeaways: [
          'Reactivity relies on synchronous execution to capture activeEffect during property read.',
          'targetMap uses WeakMaps so deleted target objects are safely garbage-collected with zero memory leaks.',
          'Multiple synchronous state mutations in the same tick trigger only ONE component DOM re-render.',
          'Understanding track and trigger allows you to write custom reactivity primitives and debug tricky edge cases.'
        ],
        codeSample: {
          title: 'Simplified Mental Model of Vue Reactivity',
          description: 'A 20-line educational implementation of track and trigger.',
          language: 'typescript',
          code: `// A mini educational implementation of Vue 3 Reactivity!
let activeEffect: (() => void) | null = null;
const targetMap = new WeakMap<object, Map<string, Set<() => void>>>();

function track(target: object, key: string) {
  if (!activeEffect) return;
  let depsMap = targetMap.get(target);
  if (!depsMap) targetMap.set(target, (depsMap = new Map()));
  let dep = depsMap.get(key);
  if (!dep) depsMap.set(key, (dep = new Set()));
  dep.add(activeEffect);
}

function trigger(target: object, key: string) {
  const depsMap = targetMap.get(target);
  if (!depsMap) return;
  const dep = depsMap.get(key);
  if (dep) dep.forEach(effect => effect());
}`
        },
        quiz: [
          {
            id: 'track-q1',
            question: 'What JavaScript data structure stores Vue 3’s global dependency graph?',
            options: [
              'window.localStorage',
              'A WeakMap linking target objects to a Map of property keys and Effect Sets',
              'An array of strings',
              'A global Redux store'
            ],
            correctIndex: 1,
            explanation: 'Vue 3 uses a global WeakMap (targetMap) to associate reactive objects with their property dependency maps, enabling automatic garbage collection when objects are destroyed.'
          }
        ],
        badgeReward: '⚙️ Engine Core Mechanic'
      }
    ]
  },
  {
    id: 'ch-vue-component-architecture',
    number: 3,
    title: 'Component Architecture, Slots & Dynamic UI',
    subtitle: 'Scoped Slots, provide/inject at Scale, <KeepAlive>, <Teleport> & Template Refs',
    description: 'Master advanced component composition techniques: multi-slot layouts, scoped slot data passing, dependency injection trees with provide/inject, tab state preservation with <KeepAlive>, modal projection with <Teleport>, and useTemplateRef().',
    level: 'Intermediate',
    iconName: 'Layers',
    color: '#10B981',
    gradient: 'from-emerald-500/20 via-teal-500/10 to-transparent',
    topics: [
      {
        id: 'scoped-slots-composition',
        title: 'Scoped Slots & Slot Props (v-slot / #)',
        subtitle: 'Inversion of Control: Passing Component Data Up to Parent Template Layouts',
        chapterId: 'ch-vue-component-architecture',
        level: 'Intermediate',
        estimatedMinutes: 9,
        summary: 'Slots provide template projection. Scoped slots take this further by passing data from the child component up to the parent slot template, enabling headless UI libraries and reusable data tables.',
        realWorldScenarioTitle: 'Modular Picture Frame with Data Placards',
        realWorldScenarioDescription: 'A data table component manages sorting and pagination internally, but yields individual row items back to the parent so the parent can decide whether to render each row as a badge, avatar, or link.',
        mentalModelAnalogy: 'A regular slot is a picture frame: parent puts a picture in. A scoped slot is a picture frame with a dynamic lighting sensor: the frame tells the parent the ambient light level so the parent can pick the right picture tone.',
        underTheHoodNotes: [
          'Slots in Vue 3 are compiled to JavaScript functions that return Virtual DOM nodes.',
          'v-slot:header has the clean shorthand #header.',
          'Scoped slot arguments are passed as function parameters to the slot function, enabling optimal fine-grained re-renders.',
          'When child scoped data updates, only the slot function executes without re-rendering the parent component.'
        ],
        keyTakeaways: [
          'Use named slots (#header, #default, #footer) for multi-slot layouts.',
          'Use scoped slots (<slot :item="row" :index="idx">) to pass child data to parent templates.',
          'Headless UI components rely extensively on scoped slots for customization.',
          'Destructure slot props directly: #default="{ item, active }".'
        ],
        codeSample: {
          title: 'Reusable Generic List with Scoped Slots',
          description: 'A headless list component passing item data and selection state to parent.',
          language: 'html',
          code: `<!-- GenericList.vue (Child Component) -->
<script setup lang="ts" generic="T extends { id: string }">
defineProps<{ items: T[] }>();
</script>

<template>
  <ul class="list-box">
    <li v-for="(item, idx) in items" :key="item.id">
      <!-- Expose item and index to parent slot -->
      <slot name="row" :item="item" :index="idx">
        <!-- Fallback if parent supplies no template -->
        <span>{{ item.id }}</span>
      </slot>
    </li>
  </ul>
</template>

<!-- Parent.vue -->
<template>
  <GenericList :items="users">
    <template #row="{ item, index }">
      <div class="user-row">
        <span>#{{ index + 1 }} {{ item.name }}</span>
        <button>View Profile</button>
      </div>
    </template>
  </GenericList>
</template>`
        },
        quiz: [
          {
            id: 'slots-q1',
            question: 'What is the shorthand for `v-slot:header`?',
            options: ['@header', ':header', '#header', '$header'],
            correctIndex: 2,
            explanation: '# is the official Vue shorthand for v-slot.'
          }
        ],
        badgeReward: '🎨 Slot Stylist'
      },
      {
        id: 'provide-inject-dependency-tree',
        title: 'Dependency Injection at Scale: provide() and inject()',
        subtitle: 'Bypassing Prop Drilling Across Deep Trees with InjectionKey Contracts',
        chapterId: 'ch-vue-component-architecture',
        level: 'Intermediate',
        estimatedMinutes: 9,
        summary: 'When passing data through 5 intermediate components is tedious, provide() and inject() let ancestor components supply dependencies directly to any descendant in the sub-tree, reinforced with typed InjectionKey symbols.',
        realWorldScenarioTitle: 'Corporate Electrical Conduit vs Extension Cords',
        realWorldScenarioDescription: 'Instead of running a messy extension cord through every room and hallway from floor 1 to floor 5 (prop drilling), the building runs an electrical conduit in the wall (provide). Any room on any floor can plug into the wall socket (inject).',
        mentalModelAnalogy: 'provide is a radio broadcast station; inject is a tuned receiver radio. Components between them don’t need to know the radio signal exists.',
        underTheHoodNotes: [
          'provide() stores dependencies on the component instance’s provides object, which inherits prototypically from parent provides.',
          'inject() walks up the component instance tree looking for the matching key until it hits the root or fallback value.',
          'Always use InjectionKey<T> (Symbols) in TypeScript to ensure 100% type safety and prevent naming collisions.',
          'Keep mutation methods colocated: provide both the readonly state and the updater function together.'
        ],
        keyTakeaways: [
          'Use provide/inject for plugin creation, component libraries, and deep UI widget hierarchies.',
          'Use Symbol InjectionKeys to avoid naming collisions across packages.',
          'Wrap provided values in readonly() if descendants should not mutate state directly.',
          'Supply a fallback default value in inject("key", defaultValue) for safety.'
        ],
        codeSample: {
          title: 'Typed provide and inject with InjectionKey',
          description: 'Providing a theme manager across deep component trees safely.',
          language: 'typescript',
          code: `// keys.ts - InjectionKey Contract
import { InjectionKey, Ref } from 'vue';

export interface ThemeContext {
  isDark: Ref<boolean>;
  toggleTheme: () => void;
}

export const ThemeKey: InjectionKey<ThemeContext> = Symbol('ThemeKey');

// Ancestor.vue (Provider)
import { ref, provide } from 'vue';
import { ThemeKey } from './keys';

const isDark = ref(true);
function toggleTheme() { isDark.value = !isDark.value; }
provide(ThemeKey, { isDark, toggleTheme });

// DeepDescendant.vue (Consumer)
import { inject } from 'vue';
import { ThemeKey } from './keys';

const theme = inject(ThemeKey); // Strictly typed ThemeContext | undefined!
if (!theme) throw new Error('Must be rendered within ThemeProvider');`
        },
        quiz: [
          {
            id: 'di-q1',
            question: 'What is the purpose of an `InjectionKey<T>` in Vue TypeScript applications?',
            options: [
              'To encrypt data sent over WebSockets',
              'To provide a unique Symbol that guarantees type safety between provide() and inject() calls',
              'To store passwords in localStorage',
              'To replace the Vue router'
            ],
            correctIndex: 1,
            explanation: 'InjectionKey<T> is a typed Symbol that synchronizes the TypeScript type between provide and inject, ensuring compiler errors if types mismatch.'
          }
        ],
        badgeReward: '📡 Broadcast Engineer'
      },
      {
        id: 'keepalive-and-dynamic-components',
        title: 'Dynamic Components (<component :is>) & <KeepAlive>',
        subtitle: 'Preserving Form Inputs, Scroll Position & Component Caching Lifecycles',
        chapterId: 'ch-vue-component-architecture',
        level: 'Intermediate',
        estimatedMinutes: 9,
        summary: 'Learn to swap components dynamically using <component :is="view">, and wrap them in <KeepAlive> to cache inactive component instances instead of destroying them, triggering onActivated and onDeactivated hooks.',
        realWorldScenarioTitle: 'Tabbed Document Editor vs Browser Tabs',
        realWorldScenarioDescription: 'You are filling out a 3-page loan application on Tab 2. You click Tab 1 to double-check bank details. Without <KeepAlive>, switching tabs unmounts Tab 2, deleting your half-filled loan application! With <KeepAlive>, Tab 2 is paused in memory with all form state intact.',
        mentalModelAnalogy: '<KeepAlive> is like putting a running app into smartphone background standby rather than force-quitting it.',
        underTheHoodNotes: [
          '<KeepAlive> intercepts component unmount, moving the VDOM sub-tree to an in-memory cache bucket instead of tearing down real DOM.',
          'Components inside <KeepAlive> do not trigger onMounted/onUnmounted on subsequent tab visits; they trigger onActivated and onDeactivated.',
          'Use include and exclude props or max to prevent memory bloat with LRU (Least Recently Used) caching.',
          'Dynamic components bind reactive component objects or registered component names via :is.'
        ],
        keyTakeaways: [
          'Use <KeepAlive> to preserve user form inputs and scroll positions across tabs.',
          'Use onActivated() to refresh data whenever a cached component returns to view.',
          'Set a max limit (<KeepAlive :max="5">) to prevent browser memory leaks on large apps.',
          'Pair with dynamic <component :is="..."> for tabbed dashboards.'
        ],
        codeSample: {
          title: 'Caching Tabs with <KeepAlive> and Lifecycle Hooks',
          description: 'A tabbed interface keeping form state alive between tab switches.',
          language: 'html',
          code: `<script setup lang="ts">
import { shallowRef, onActivated, onDeactivated } from 'vue';
import ProfileTab from './ProfileTab.vue';
import SettingsTab from './SettingsTab.vue';

// Use shallowRef for component instances to avoid deep proxying
const currentTab = shallowRef(ProfileTab);
</script>

<template>
  <div class="tabs-container">
    <button @click="currentTab = ProfileTab">Profile</button>
    <button @click="currentTab = SettingsTab">Settings</button>

    <!-- Cache up to 3 tab instances in memory -->
    <KeepAlive :max="3">
      <component :is="currentTab" />
    </KeepAlive>
  </div>
</template>`
        },
        quiz: [
          {
            id: 'keepalive-q1',
            question: 'Which lifecycle hook fires when a component cached inside `<KeepAlive>` returns to the screen?',
            options: ['onMounted', 'onCreated', 'onActivated', 'onResume'],
            correctIndex: 2,
            explanation: 'Components cached by <KeepAlive> do not re-run onMounted; they trigger onActivated when re-inserted into the DOM.'
          }
        ],
        badgeReward: '💾 Cache Keeper'
      },
      {
        id: 'teleport-modal-tooltips',
        title: '<Teleport to="...">: Escaping CSS Stacking Contexts',
        subtitle: 'Rendering Modals, Popovers & Notification Toasts Directly into Document Body',
        chapterId: 'ch-vue-component-architecture',
        level: 'Intermediate',
        estimatedMinutes: 8,
        summary: 'CSS overflow: hidden and z-index stacking contexts often clip modals and tooltips nested deeply inside cards. <Teleport> moves the rendered DOM output to any CSS selector (like body) while retaining full Vue component reactivity and event bubbling.',
        realWorldScenarioTitle: 'Emergency Flare Launched from Bunker',
        realWorldScenarioDescription: 'A submarine deep underwater needs to display an emergency distress signal. Instead of shining a light inside the dark submarine hull (where no one sees it), it shoots a flare out through the hatch to burst high in the open sky (teleported to body).',
        mentalModelAnalogy: '<Teleport> is a portal gun. You shoot a portal in your child component, and the DOM physically renders at the destination target in the document, but the component still talks to your local props and state.',
        underTheHoodNotes: [
          'Teleport moves the DOM nodes to the target container while leaving the Vue component tree hierarchy intact.',
          'Events emitted inside a teleported element still bubble up through the Vue component hierarchy as expected.',
          'The :disabled prop allows conditionally disabling teleportation (e.g. keeping it inline on mobile screens).'
        ],
        keyTakeaways: [
          'Use <Teleport to="body"> for global modals, dialogs, tooltips, and toast notifications.',
          'Eliminates z-index fighting and parent overflow: hidden clipping bugs.',
          'Parent-child reactivity and custom event bubbling continue to function seamlessly.',
          'Use :disabled="isMobile" to render inline on small screens and teleport on desktops.'
        ],
        codeSample: {
          title: 'Modal Component with <Teleport to="body">',
          description: 'A popup modal cleanly teleported to document body with backdrop.',
          language: 'html',
          code: `<script setup lang="ts">
import { ref } from 'vue';

const isOpen = ref(false);
</script>

<template>
  <button @click="isOpen = true">Open Confirm Dialog</button>

  <!-- Teleports DOM to <body>, immune to parent CSS overflow or z-index! -->
  <Teleport to="body">
    <div v-if="isOpen" class="fixed inset-0 bg-black/60 flex items-center justify-center z-50">
      <div class="bg-slate-900 border border-slate-700 p-6 rounded-2xl max-w-md w-full shadow-2xl">
        <h3 class="text-lg font-bold text-white">Delete Account?</h3>
        <p class="text-xs text-slate-300 mt-2">This action is irreversible.</p>
        <div class="mt-4 flex justify-end gap-2">
          <button @click="isOpen = false">Cancel</button>
          <button class="bg-rose-600 text-white" @click="isOpen = false">Confirm</button>
        </div>
      </div>
    </div>
  </Teleport>
</template>`
        },
        quiz: [
          {
            id: 'teleport-q1',
            question: 'What is the primary architectural problem `<Teleport>` solves in modern web UI?',
            options: [
              'It speeds up JavaScript compilation',
              'It prevents parent CSS constraints (like overflow: hidden or z-index stacking contexts) from clipping modals or tooltips',
              'It moves code to a separate server',
              'It replaces the Vue router'
            ],
            correctIndex: 1,
            explanation: '<Teleport> renders DOM nodes into another part of the DOM tree (such as body) to prevent parent CSS overflow: hidden and z-index contexts from trapping modals and dropdowns.'
          }
        ],
        badgeReward: '🌀 Portal Master'
      },
      {
        id: 'transitions-and-animations',
        title: 'Transitions & Animations: <Transition>, <TransitionGroup> & FLIP Lists',
        subtitle: 'Choreographed Enter/Leave CSS Classes, Mode="out-in" & FLIP List Reordering',
        chapterId: 'ch-vue-component-architecture',
        level: 'Intermediate',
        estimatedMinutes: 9,
        summary: 'Vue provides built-in animation primitives for fluid UI states. Master <Transition> with the 6-class CSS pipeline (v-enter-from to v-leave-to), mode="out-in" to prevent layout jumps, and <TransitionGroup> with FLIP v-move for butter-smooth list reordering.',
        realWorldScenarioTitle: 'Off-Canvas Flight Board & Auto-Sorting Baggage Carousel',
        realWorldScenarioDescription: 'An airport flight status board where arriving flights slide in smoothly from the top, delayed flights highlight without jarring layout shifts, and the baggage carousel (<TransitionGroup>) smoothly glides luggage past passengers using FLIP animations rather than instantly snapping.',
        mentalModelAnalogy: '<Transition> is a choreographed theater curtain: it holds the departing actor while the arriving actor steps onto the stage (mode="out-in"). <TransitionGroup> is an air traffic radar recalculating aircraft paths with FLIP geometry.',
        underTheHoodNotes: [
          '<Transition> does not render an extra DOM node; it applies transition classes to its single wrapped child element during mount/unmount.',
          'The 6 transition classes: v-enter-from, v-enter-active, v-enter-to, and v-leave-from, v-leave-active, v-leave-to allow fine-grained cubic-bezier easing.',
          'mode="out-in" waits for the leaving element to finish transitioning out before inserting the entering element, avoiding dual-element layout collisions.',
          '<TransitionGroup> animates lists and applies the special .v-move class using the FLIP (First, Last, Invert, Play) technique to smoothly slide items to their new positions.',
          'JavaScript hooks (@before-enter, @enter, @leave) allow integrating external animation engines like GSAP or Motion One.'
        ],
        keyTakeaways: [
          'Wrap single conditional elements (v-if/v-show) or dynamic components in <Transition name="fade" mode="out-in">.',
          'Use <TransitionGroup name="list" tag="ul"> for dynamic keyed lists (v-for).',
          'Add .list-move { transition: transform 0.4s ease; } to enable FLIP list reordering animations.',
          'Always provide unique :key properties for all elements inside <TransitionGroup>.'
        ],
        codeSample: {
          title: 'Smooth List Animation with <TransitionGroup> and FLIP v-move',
          description: 'A dynamic task list with enter, leave, and smooth reordering slide transitions.',
          language: 'html',
          code: `<script setup lang="ts">
import { ref } from 'vue';

interface Task { id: number; title: string; }
const tasks = ref<Task[]>([
  { id: 1, title: 'Inspect Proxy targetMap' },
  { id: 2, title: 'Verify defineModel contracts' },
  { id: 3, title: 'Review SSR hydration markers' }
]);

function shuffle() {
  tasks.value = [...tasks.value].sort(() => Math.random() - 0.5);
}

function remove(id: number) {
  tasks.value = tasks.value.filter(t => t.id !== id);
}
</script>

<template>
  <div class="animation-demo">
    <button @click="shuffle">🔀 Shuffle Tasks (FLIP Animation)</button>

    <!-- TransitionGroup enables FLIP animations on list reorder via .list-move! -->
    <TransitionGroup name="list" tag="ul" class="task-list">
      <li v-for="task in tasks" :key="task.id" class="task-item">
        <span>{{ task.title }}</span>
        <button @click="remove(task.id)">✕</button>
      </li>
    </TransitionGroup>
  </div>
</template>

<style scoped>
/* 1. Enter and Leave transitions */
.list-enter-active,
.list-leave-active {
  transition: all 0.4s cubic-bezier(0.16, 1, 0.3, 1);
}
.list-enter-from,
.list-leave-to {
  opacity: 0;
  transform: translateY(-16px) scale(0.95);
}

/* 2. FLIP Move transition: ensures remaining items slide smoothly! */
.list-move {
  transition: transform 0.4s cubic-bezier(0.16, 1, 0.3, 1);
}

/* Ensure leaving items are taken out of flow for smooth FLIP calculation */
.list-leave-active {
  position: absolute;
}
</style>`
        },
        quiz: [
          {
            id: 'transition-q1',
            question: 'What does `mode="out-in"` do on a `<Transition>` wrapper around dynamic views?',
            options: [
              'It forces the animation to run in reverse',
              'It waits for the leaving element to finish transitioning out before inserting the entering element, preventing layout jumping',
              'It disables CSS animations on mobile devices',
              'It renders the element into document.body'
            ],
            correctIndex: 1,
            explanation: 'mode="out-in" coordinates transitions so the current element transitions out completely before the new element transitions in, avoiding visual stutter and layout collisions.'
          },
          {
            id: 'transition-q2',
            question: 'What special CSS class does `<TransitionGroup>` apply to animate moving items during a list reorder or shuffle?',
            options: [
              '.v-slide',
              '.v-move (or [name]-move)',
              '.v-reorder',
              '.v-shuffle'
            ],
            correctIndex: 1,
            explanation: '<TransitionGroup> applies the .v-move class (or [name]-move) using FLIP transforms to smoothly animate items moving to their new positions.'
          }
        ],
        badgeReward: '✨ Animation Choreographer'
      },
      {
        id: 'template-refs-dom-access',
        title: 'Template Refs: useTemplateRef() & Child Encapsulation with defineExpose()',
        subtitle: 'Direct DOM Access & Child Component Encapsulation: Why <script setup> is Closed by Default',
        chapterId: 'ch-vue-component-architecture',
        level: 'Intermediate',
        estimatedMinutes: 9,
        summary: 'While Vue is declarative, certain tasks require direct DOM handles (focusing inputs, measuring canvas sizes, third-party libraries). Master Vue 3.5 useTemplateRef() and learn why <script setup> is closed by default, requiring defineExpose() to grant parents access to child methods.',
        realWorldScenarioTitle: 'Microscope Focus Knob & Diplomatic Passport',
        realWorldScenarioDescription: 'Declarative Vue tells the camera where to point. But when the image is blurry, you need your physical hand on the focus knob (template ref) to dial in exact focus. Meanwhile, a closed embassy (child component) only lets diplomats through the door if they have an official clearance badge (defineExpose).',
        mentalModelAnalogy: 'Template refs are physical handles attached to DOM elements or child components. By default, <script setup> components are closed fortresses; defineExpose unlocks specific handles for the parent.',
        underTheHoodNotes: [
          'In Vue 3.5+, useTemplateRef("inputRef") replaces matching ref variable names, improving refactor safety and TypeScript type inference.',
          'Components using <script setup> are closed by default: parents cannot read internal variables or call child functions through template refs unless explicitly opened.',
          'defineExpose({ reset, validate, focus }) explicitly controls the component public interface contract.',
          'Template refs are null during setup() execution; they only resolve after the component mounts to the DOM.'
        ],
        keyTakeaways: [
          'Access DOM nodes only in onMounted() or watchers after the element has been inserted into the document.',
          'Use Vue 3.5 useTemplateRef("myRef") for strictly-typed template references without variable name coupling.',
          'Child components using <script setup> MUST explicitly declare defineExpose() for parents to access methods or state.',
          'Never mutate child state directly through template refs if declarative props or defineModel can achieve the goal.'
        ],
        codeSample: {
          title: 'Vue 3.5 useTemplateRef() and defineExpose() Encapsulation',
          description: 'Focusing an input on mount and exposing public child methods through defineExpose.',
          language: 'html',
          code: `<!-- CustomInput.vue (Child Component - Closed by Default!) -->
<script setup lang="ts">
import { ref, useTemplateRef } from 'vue';

const inputEl = useTemplateRef<HTMLInputElement>('inputElement');
const internalSecret = ref('Do not expose me');

function focus() {
  inputEl.value?.focus();
}

function clear() {
  if (inputEl.value) inputEl.value.value = '';
}

// 🔐 <script setup> is closed by default!
// Only focus and clear are exposed to the parent; internalSecret remains private!
defineExpose({
  focus,
  clear
});
</script>

<template>
  <input ref="inputElement" class="custom-input" placeholder="Type here..." />
</template>

<!-- Parent.vue -->
<script setup lang="ts">
import { useTemplateRef, onMounted } from 'vue';
import CustomInput from './CustomInput.vue';

// Strictly typed child component ref using Vue 3.5 useTemplateRef!
const childInput = useTemplateRef<InstanceType<typeof CustomInput>>('myChild');

onMounted(() => {
  // Focus child input safely via its exposed public API
  childInput.value?.focus();
  // childInput.value?.internalSecret -> TypeScript error: Property does not exist!
});
</script>

<template>
  <CustomInput ref="myChild" />
</template>`
        },
        quiz: [
          {
            id: 'refs-q1',
            question: 'Why can a parent component NOT call internal functions of a child `<script setup>` component by default?',
            options: [
              'Because <script setup> is compiled to WebAssembly',
              'Because components using <script setup> are closed by default and require defineExpose() to expose public APIs',
              'Because functions cannot cross component files in Vue',
              'Because TypeScript prevents parent-child communication'
            ],
            correctIndex: 1,
            explanation: '<script setup> components are closed by default to enforce clean encapsulation. To allow parents to access child methods or state, the child must explicitly call defineExpose().'
          },
          {
            id: 'refs-q2',
            question: 'What is the primary benefit of Vue 3.5 `useTemplateRef("inputRef")` over legacy `ref(null)` with matching variable names?',
            options: [
              'It decouples the variable name from the template string ref, preventing refactoring bugs and providing cleaner TypeScript types',
              'It turns the DOM node into a canvas',
              'It runs before setup() executes',
              'It eliminates the need for onMounted'
            ],
            correctIndex: 0,
            explanation: 'Vue 3.5 useTemplateRef() matches template string refs explicitly and decouples the local variable name from the template attribute, making refactoring safe and reliable.'
          }
        ],
        badgeReward: '🎯 Lens Operator'
      }
    ]
  },
  {
    id: 'ch-vue-composables-patterns',
    number: 4,
    title: 'Reusable Logic & Custom Composables Architecture',
    subtitle: 'Replacing Mixins with Type-Safe Composables, Async State & Lifecycle Cleanups',
    description: 'Learn the gold standard of Vue 3 code reuse: writing custom composables (useFetch, useEventListener, useLocalStorage). Understand why Vue 2 mixins failed, how to accept ref or getter arguments, and proper unmount teardown.',
    level: 'Advanced',
    iconName: 'Sparkles',
    color: '#059669',
    gradient: 'from-emerald-600/20 via-teal-600/10 to-transparent',
    topics: [
      {
        id: 'composable-design-pattern',
        title: 'The Composable Pattern: Farewell Mixins & Scoped Slots Hell',
        subtitle: 'Why Mixins Created Collisions & How Pure Functional Composables Win',
        chapterId: 'ch-vue-composables-patterns',
        level: 'Advanced',
        estimatedMinutes: 9,
        summary: 'In Vue 2, code reuse relied on Mixins (which caused implicit property name collisions and unclear origins) or Scoped Slot wrappers. In Vue 3, Composables (functions using Composition API) provide crystal-clear property origins and full TypeScript inference.',
        realWorldScenarioTitle: 'Mystery Potluck Stew vs Transparent Recipe Ingredients',
        realWorldScenarioDescription: 'A legacy mixin was like eating a mystery potluck stew where 5 people dumped ingredients into one pot: you had no idea which ingredient caused an allergic reaction. A composable is an explicit recipe card: you call useMouse() and extract exactly { x, y } with crystal-clear origins.',
        mentalModelAnalogy: 'A composable is a function that leverages Vue’s reactive primitives to encapsulate and reuse stateful logic across multiple components.',
        underTheHoodNotes: [
          'Composables follow the useXxx naming convention and must be called synchronously during setup().',
          'They return plain objects containing refs and functions, allowing consumers to destructure without losing reactivity.',
          'Composable state can be local to each caller instance or shared globally across the app (singleton composable).',
          'Use toValue() in Vue 3.3+ to accept either a raw value, a ref, or a getter function as composable arguments.'
        ],
        keyTakeaways: [
          'Composables solve the classic code reuse problem without mixin property collisions.',
          'Return an object of refs so the caller can destructure: const { data, error } = useFetch().',
          'Always clean up side-effects (event listeners, timers) in onUnmounted() inside the composable.',
          'Use toValue() to normalize argument inputs cleanly.'
        ],
        codeSample: {
          title: 'Custom Mouse Position Composable (useMouse)',
          description: 'A clean, reusable composable tracking mouse coordinates with auto cleanup.',
          language: 'typescript',
          code: `// useMouse.ts
import { ref, onMounted, onUnmounted } from 'vue';

export function useMouse() {
  const x = ref(0);
  const y = ref(0);

  function update(event: MouseEvent) {
    x.value = event.clientX;
    y.value = event.clientY;
  }

  onMounted(() => window.addEventListener('mousemove', update));
  onUnmounted(() => window.removeEventListener('mousemove', update));

  // Return plain object of refs for easy destructuring!
  return { x, y };
}

// In Component:
// const { x, y } = useMouse();`
        },
        quiz: [
          {
            id: 'comp-pattern-q1',
            question: 'What was the major flaw of Vue 2 mixins that Vue 3 composables successfully resolve?',
            options: [
              'Mixins could not be used with HTML',
              'Mixins caused implicit property name collisions, obscured where data originated, and had poor TypeScript support',
              'Mixins were too fast for browsers',
              'Mixins only worked on Linux'
            ],
            correctIndex: 1,
            explanation: 'Mixins injected properties into the component this context implicitly, leading to name collisions and making it impossible to tell which mixin provided a given variable.'
          }
        ],
        badgeReward: '🧩 Composable Craftsman'
      },
      {
        id: 'async-composables-usefetch',
        title: 'Async Composables: Building a Production useFetch()',
        subtitle: 'Auto-Refetching on URL Change, AbortController, Error Boundaries & Cache',
        chapterId: 'ch-vue-composables-patterns',
        level: 'Advanced',
        estimatedMinutes: 10,
        summary: 'Build a production-grade useFetch composable that handles loading states, error handling, auto-refetching when query parameters or URLs change, and AbortController request cancellation.',
        realWorldScenarioTitle: 'Automated Satellite Feed Downloader',
        realWorldScenarioDescription: 'A weather radar interface where selecting a new city immediately cancels the previous download, displays a loading spinner, caches successful radar imagery, and exposes retry mechanisms if network connection drops.',
        mentalModelAnalogy: 'An async composable turns asynchronous network promises into continuous, reactive synchronous state snapshots: { data, error, isLoading, execute }.',
        underTheHoodNotes: [
          'Watch the URL parameter with watchEffect: whenever the reactive URL changes, abort the previous controller and re-execute.',
          'Expose an execute() method so users can trigger manual refetches (e.g. for Pull-to-Refresh).',
          'Always ensure isLoading is toggled false in a finally block so UI spinners never hang indefinitely.',
          'Support shallowRef for response data to optimize large payload rendering.'
        ],
        keyTakeaways: [
          'Async composables convert Promise lifecycles into reactive state.',
          'Always incorporate AbortController cancellation for rapid parameter changes.',
          'Return refs for data, error, and isLoading.',
          'Allow caller to configure immediate: false for form submissions and mutations.'
        ],
        codeSample: {
          title: 'Production-Grade useFetch Composable',
          description: 'Reactive data fetcher with auto-watch, abort signal, and error handling.',
          language: 'typescript',
          code: `// useFetch.ts
import { ref, watchEffect, toValue, MaybeRefOrGetter } from 'vue';

export function useFetch<T>(url: MaybeRefOrGetter<string>) {
  const data = ref<T | null>(null);
  const error = ref<Error | null>(null);
  const isLoading = ref(true);

  let controller: AbortController | null = null;

  watchEffect(() => {
    // 1. Abort previous running request
    if (controller) controller.abort();
    controller = new AbortController();

    const currentUrl = toValue(url);
    isLoading.value = true;
    error.value = null;

    fetch(currentUrl, { signal: controller.signal })
      .then(res => {
        if (!res.ok) throw new Error(\`HTTP Error: \${res.status}\`);
        return res.json();
      })
      .then(json => { data.value = json; })
      .catch(err => {
        if (err.name !== 'AbortError') error.value = err;
      })
      .finally(() => { isLoading.value = false; });
  });

  return { data, error, isLoading };
}`
        },
        quiz: [
          {
            id: 'fetch-q1',
            question: 'What helper function introduced in Vue 3.3 normalizes a raw value, a ref, or a getter function into a plain value inside a composable?',
            options: ['unwrap()', 'toValue()', 'resolveRef()', 'unrefAll()'],
            correctIndex: 1,
            explanation: 'toValue() normalizes values, refs, and getters, allowing composables to seamlessly accept both static and reactive arguments.'
          }
        ],
        badgeReward: '🌐 Async Voyager'
      },
      {
        id: 'browser-api-composables',
        title: 'Browser API Composables: useEventListener & useLocalStorage',
        subtitle: 'Auto-Teardown, SSR Safety (window checks) & JSON Serialization',
        chapterId: 'ch-vue-composables-patterns',
        level: 'Advanced',
        estimatedMinutes: 9,
        summary: 'Learn how to wrap browser APIs into reactive composables with automatic cleanup on unmount, SSR safety checks, and bidirectional localStorage state sync (similar to VueUse primitives).',
        realWorldScenarioTitle: 'Smart Home Thermostat & Memory Chip',
        realWorldScenarioDescription: 'A thermostat that listens to the window temperature sensor (addEventListener) while you are in the room and unplugs the sensor when you leave (onUnmounted). When you pick a preferred temperature, it writes it to memory (localStorage) and reads it on reboot.',
        mentalModelAnalogy: 'Browser composables bridge the gap between imperative browser APIs and Vue’s declarative reactivity system, guaranteeing you never leave rogue event listeners running in the background.',
        underTheHoodNotes: [
          'SSR safety: checking typeof window !== "undefined" prevents server-side rendering crashes in Nuxt.',
          'useEventListener attaches the listener on mount and automatically removes it in onScopeDispose / onUnmounted.',
          'useLocalStorage watches the reactive value and writes JSON.stringify(val) to storage whenever it changes.',
          'Listens to native window storage events to sync state across multiple open browser tabs.'
        ],
        keyTakeaways: [
          'Never leave window.addEventListener without its matching removeEventListener.',
          'Always guard window and document access for SSR / Nuxt compatibility.',
          'Synchronize localStorage changes across browser tabs using the storage event.',
          'Leverage VueUse in production apps, but master building them from scratch first.'
        ],
        codeSample: {
          title: 'Custom useLocalStorage Composable',
          description: 'Syncing reactive state with localStorage and tab synchronization.',
          language: 'typescript',
          code: `import { ref, watch } from 'vue';

export function useLocalStorage<T>(key: string, defaultValue: T) {
  const storedValue = localStorage.getItem(key);
  const data = ref<T>(storedValue ? JSON.parse(storedValue) : defaultValue);

  // Sync state mutations to storage
  watch(data, (newVal) => {
    localStorage.setItem(key, JSON.stringify(newVal));
  }, { deep: true });

  // Sync across other browser tabs
  window.addEventListener('storage', (e) => {
    if (e.key === key && e.newValue) {
      data.value = JSON.parse(e.newValue);
    }
  });

  return data;
}`
        },
        quiz: [
          {
            id: 'browser-q1',
            question: 'Why must browser API composables clean up event listeners inside onUnmounted() or onScopeDispose()?',
            options: [
              'Because JavaScript will throw a syntax error otherwise',
              'To prevent severe memory leaks and unexpected duplicate executions when components re-mount',
              'Because browsers limit total event listeners to 10',
              'To force localStorage to clear'
            ],
            correctIndex: 1,
            explanation: 'Failing to clean up event listeners leaves dangling references in memory that continue to fire and cause memory leaks and ghost updates.'
          }
        ],
        badgeReward: '💾 Device Commander'
      },
      {
        id: 'lifecycle-hooks-and-error-boundaries',
        title: 'Component Lifecycles & Error Boundaries (onErrorCaptured)',
        subtitle: 'onMounted, onUpdated, onUnmounted & Trapping Child Component Crashes',
        chapterId: 'ch-vue-composables-patterns',
        level: 'Advanced',
        estimatedMinutes: 8,
        summary: 'Understand the complete Vue 3 component lifecycle timeline, when to interact with the DOM, and how to use onErrorCaptured() to create production error boundaries that prevent child crashes from breaking your entire application.',
        realWorldScenarioTitle: 'Nuclear Submarine Bulkhead Doors',
        realWorldScenarioDescription: 'If a small pipe ruptures in the engine room (child component throws an unhandled error), the submarine closes the bulkhead doors (onErrorCaptured). The engine room is isolated and shows a backup warning, while the rest of the ship navigates safely.',
        mentalModelAnalogy: 'Lifecycle hooks are waypoints along a component’s journey: Creation -> Mounting -> Updating -> Unmounting. onErrorCaptured is the safety net that catches errors falling from the acrobat above.',
        underTheHoodNotes: [
          'onMounted runs after the component’s initial DOM nodes are created and inserted into the parent container.',
          'onUpdated runs after the component has updated its DOM tree following a reactive state mutation.',
          'onErrorCaptured captures errors bubbling from descendants: return false to stop the error from propagating further.',
          'Hooks can be called inside composables; Vue associates the hook with the currently active component instance.'
        ],
        keyTakeaways: [
          'Never perform DOM operations before onMounted().',
          'Use onUnmounted() to terminate timers, WebSockets, and event listeners.',
          'Wrap complex third-party widgets in an error boundary using onErrorCaptured().',
          'Returning false in onErrorCaptured stops the error from hitting global app.config.errorHandler.'
        ],
        codeSample: {
          title: 'Error Boundary Component with onErrorCaptured',
          description: 'Catching runtime errors and displaying a graceful fallback UI.',
          language: 'html',
          code: `<!-- ErrorBoundary.vue -->
<script setup lang="ts">
import { ref, onErrorCaptured } from 'vue';

const hasError = ref(false);
const errorMessage = ref('');

onErrorCaptured((err, instance, info) => {
  hasError.value = true;
  errorMessage.value = err.message;
  console.error('Captured in ErrorBoundary:', err, info);
  
  // Return false to stop error from bubbling to global window handler!
  return false;
});
</script>

<template>
  <div v-if="hasError" class="p-4 bg-rose-950/60 border border-rose-500 rounded-xl text-rose-200">
    <h4>⚠️ Something went wrong in this module.</h4>
    <p class="text-xs font-mono mt-1">{{ errorMessage }}</p>
    <button @click="hasError = false" class="mt-2 text-xs underline">Retry</button>
  </div>
  <slot v-else />
</template>`
        },
        quiz: [
          {
            id: 'life-q1',
            question: 'How do you stop an error caught by `onErrorCaptured()` from bubbling up to parent handlers and crashing the root app?',
            options: [
              'Call event.stopPropagation()',
              'Return false from the onErrorCaptured callback function',
              'Throw a new Error()',
              'Call this.destroy()'
            ],
            correctIndex: 1,
            explanation: 'Returning false from onErrorCaptured indicates that the error has been handled and prevents it from propagating to parent error boundaries or the global error handler.'
          }
        ],
        badgeReward: '🛡️ Bulkhead Guardian'
      }
    ]
  },
  {
    id: 'ch-vue-pinia-state-management',
    number: 5,
    title: 'Enterprise State Management with Pinia',
    subtitle: 'Replacing Vuex, Setup Stores, Subscriptions & Persistence Plugins',
    description: 'Master official Vue state management with Pinia: why mutations are deprecated, Setup Stores vs Option Stores, reactive getters, async actions, $subscribe state logging, and auto-persisting to localStorage.',
    level: 'Advanced',
    iconName: 'Shield',
    color: '#047857',
    gradient: 'from-emerald-700/20 via-teal-700/10 to-transparent',
    topics: [
      {
        id: 'pinia-vs-vuex-architecture',
        title: 'Why Pinia Replaced Vuex: The Modern Store Architecture',
        subtitle: 'Eliminating Mutations, Full TypeScript Inference & Modular Multi-Store Design',
        chapterId: 'ch-vue-pinia-state-management',
        level: 'Advanced',
        estimatedMinutes: 9,
        summary: 'Vuex required cumbersome mutations, string-based commit("types"), and monolithic nested modules. Pinia eliminates mutations entirely, provides instant TypeScript autocomplete, supports multiple flat stores, and works seamlessly with DevTools.',
        realWorldScenarioTitle: 'Bank Wire Transfer via 3 Bureaucrats vs Direct Apple Pay',
        realWorldScenarioDescription: 'In Vuex, updating state required dispatching an action, which committed a mutation, which finally updated state (3 bureaucrats). Pinia is direct Apple Pay: you modify state directly in an action or component with full devtools tracking.',
        mentalModelAnalogy: 'A Pinia store is simply a shared composable that lives in the global app context with built-in DevTools timeline tracking, hot module replacement, and persistence.',
        underTheHoodNotes: [
          'Pinia stores are reactive objects managed by a root Pinia instance installed via app.use(createPinia()).',
          'Actions can be synchronous or asynchronous and directly mutate state: no mutations required.',
          'Stores are completely flat: you define useUserStore, useCartStore, and useAuthStore independently and import them directly.',
          'Stores are tree-shakable: unreferenced stores are excluded from production bundles.'
        ],
        keyTakeaways: [
          'Pinia is the official Vue state management recommendation; Vuex is in maintenance mode.',
          'Mutations are removed: actions mutate state directly.',
          'Multi-store architecture: create independent stores rather than one giant nested tree.',
          '100% type safe with zero string-based action/mutation dispatching.'
        ],
        codeSample: {
          title: 'Modern Pinia Setup Store (Composition API Style)',
          description: 'A type-safe shopping cart store with state, computed getters, and async actions.',
          language: 'typescript',
          code: `// stores/cart.ts
import { defineStore } from 'pinia';
import { ref, computed } from 'vue';

export interface CartItem {
  id: string;
  name: string;
  price: number;
}

export const useCartStore = defineStore('cart', () => {
  // 1. State (refs)
  const items = ref<CartItem[]>([]);

  // 2. Getters (computeds)
  const totalPrice = computed(() => 
    items.value.reduce((sum, item) => sum + item.price, 0)
  );
  const itemCount = computed(() => items.value.length);

  // 3. Actions (functions)
  function addItem(item: CartItem) {
    items.value.push(item);
  }

  function removeItem(id: string) {
    items.value = items.value.filter(item => item.id !== id);
  }

  function clearCart() {
    items.value = [];
  }

  return { items, totalPrice, itemCount, addItem, removeItem, clearCart };
});`
        },
        quiz: [
          {
            id: 'pinia-q1',
            question: 'What fundamental concept from Vuex was completely removed in Pinia to simplify state mutations?',
            options: ['Getters', 'Actions', 'Mutations', 'State'],
            correctIndex: 2,
            explanation: 'Pinia eliminated mutations entirely. In Pinia, actions mutate state directly and both synchronous and asynchronous logic are handled in actions.'
          }
        ],
        badgeReward: '🍍 Pinia Pioneer'
      },
      {
        id: 'pinia-subscriptions-and-storetorefs',
        title: 'storeToRefs() & Subscribing with $subscribe / $onAction',
        subtitle: 'Avoiding the Destructuring Reactivity Bug & Auditing Store Actions in Realtime',
        chapterId: 'ch-vue-pinia-state-management',
        level: 'Advanced',
        estimatedMinutes: 9,
        summary: 'Destructuring state or getters from a Pinia store breaks reactivity! Learn why storeToRefs() is mandatory for destructuring, and how to use $subscribe and $onAction for logging, analytics, and telemetry.',
        realWorldScenarioTitle: 'Live Wall Street Telemetry & Audit Logger',
        realWorldScenarioDescription: 'An investment trading platform where every stock purchase action ($onAction) is audited by compliance software before and after execution, and every portfolio value shift ($subscribe) is recorded to a secure ledger.',
        mentalModelAnalogy: 'storeToRefs is the safety adapter that extracts refs from your store object so you can destructure without snapping the reactivity wire.',
        underTheHoodNotes: [
          'storeToRefs(store) extracts only state and getters, wrapping each in a ref/computed while ignoring action methods.',
          'store.$subscribe((mutation, state) => { ... }) fires after state mutations, similar to Vuex plugins.',
          'store.$onAction(({ name, args, after, onError }) => { ... }) lets you intercept action lifecycles.',
          'store.$patch({ ... }) allows batching multiple state modifications into a single notification.'
        ],
        keyTakeaways: [
          'Always use storeToRefs(store) when destructuring state or getters in components.',
          'Destructure action functions directly from the store: const { login } = authStore.',
          'Use $subscribe to auto-sync store state to external systems or indexedDB.',
          'Use $onAction for tracking telemetry, performance metrics, and global error handling.'
        ],
        codeSample: {
          title: 'Safe Destructuring with storeToRefs and $subscribe',
          description: 'Extracting reactive getters and auditing state updates.',
          language: 'html',
          code: `<script setup lang="ts">
import { storeToRefs } from 'pinia';
import { useCartStore } from './stores/cart';

const cartStore = useCartStore();

// ❌ WRONG: Destructuring directly loses reactivity!
// const { totalPrice, itemCount } = cartStore;

// ✅ CORRECT: storeToRefs preserves reactivity!
const { totalPrice, itemCount } = storeToRefs(cartStore);

// Actions are functions and can be destructured directly
const { addItem, clearCart } = cartStore;

// Audit all mutations
cartStore.$subscribe((mutation, state) => {
  console.log('Cart mutated:', mutation.type, state.items.length);
});
</script>

<template>
  <div>
    <h3>Cart ({{ itemCount }} items) - Total: \${{ totalPrice }}</h3>
    <button @click="clearCart">Empty Cart</button>
  </div>
</template>`
        },
        quiz: [
          {
            id: 'pinia-refs-q1',
            question: 'Why must you use `storeToRefs(store)` when destructuring state properties from a Pinia store?',
            options: [
              'Because Pinia stores are frozen objects',
              'Because destructuring a reactive object directly extracts raw primitive values, breaking reactivity',
              'Because TypeScript requires it',
              'To prevent circular imports'
            ],
            correctIndex: 1,
            explanation: 'Just like reactive(), destructuring a Pinia store directly extracts raw primitive values and breaks reactivity. storeToRefs() converts every state and getter property into an individual ref.'
          }
        ],
        badgeReward: '📡 Store Auditor'
      },
      {
        id: 'pinia-persistence-and-plugins',
        title: 'Pinia Plugins & Auto-Persistence Architecture',
        subtitle: 'Writing Custom Pinia Plugins & Syncing State to LocalStorage / IndexedDB',
        chapterId: 'ch-vue-pinia-state-management',
        level: 'Advanced',
        estimatedMinutes: 9,
        summary: 'Pinia’s plugin architecture allows you to extend every store with custom properties, auto-persistence to localStorage, route synchronization, and analytics tracking.',
        realWorldScenarioTitle: 'Flight Data Black Box Recorder',
        realWorldScenarioDescription: 'An aviation telemetry system where every store installed in the aircraft automatically receives an armored black box plugin (Pinia plugin) that saves flight parameters to solid-state storage without individual component code.',
        mentalModelAnalogy: 'A Pinia plugin is a global enhancer: every time a store is created, the plugin runs, giving it superpowers (persisting data, injecting an API client, or adding tracking).',
        underTheHoodNotes: [
          'Pinia plugins are functions: pinia.use(({ store, app, pinia, options }) => { ... }).',
          'Properties returned by a plugin are added to the store instance and visible in Vue DevTools.',
          'Custom options in defineStore("id", { persist: true }, ...) are accessible to plugins via options.',
          'Avoid hydrating SSR state with browser localStorage until the client-side app has mounted.'
        ],
        keyTakeaways: [
          'Pinia plugins extend all stores with common functionality.',
          'Use pinia-plugin-persistedstate in production apps for instant state persistence.',
          'Build custom plugins to inject API clients or error trackers into all stores.',
          'Keep hydration asynchronous if reading from encrypted storage or IndexedDB.'
        ],
        codeSample: {
          title: 'Custom Pinia Persistence Plugin from Scratch',
          description: 'A 15-line custom plugin that automatically persists designated stores.',
          language: 'typescript',
          code: `import { PiniaPluginContext } from 'pinia';

// Custom plugin that persists stores with { persist: true }
export function autoPersistPlugin({ store, options }: PiniaPluginContext) {
  // Check if store declared persist: true
  if ((options as { persist?: boolean }).persist) {
    const storageKey = \`pinia_\${store.$id}\`;
    const saved = localStorage.getItem(storageKey);
    if (saved) {
      store.$patch(JSON.parse(saved));
    }

    // Subscribe to changes and write back
    store.$subscribe((_, state) => {
      localStorage.setItem(storageKey, JSON.stringify(state));
    });
  }
}`
        },
        quiz: [
          {
            id: 'plugin-q1',
            question: 'How do you register a global plugin to a Pinia instance?',
            options: ['pinia.use(myPlugin)', 'app.plugin(myPlugin)', 'defineStore({ plugin: myPlugin })', 'store.$plugin(myPlugin)'],
            correctIndex: 0,
            explanation: 'pinia.use(pluginFunction) installs the plugin across all stores managed by that Pinia instance.'
          }
        ],
        badgeReward: '🔌 Plugin Architect'
      },
      {
        id: 'pinia-testing-and-mocking',
        title: 'Testing Pinia Stores: Unit Tests with Vitest & createTestingPinia',
        subtitle: 'Isolated State Tests, Spying on Actions & Mocking Pinia in Component Specs',
        chapterId: 'ch-vue-pinia-state-management',
        level: 'Advanced',
        estimatedMinutes: 8,
        summary: 'Learn how to test Pinia stores in complete isolation without mounting Vue components, and how to use @pinia/testing createTestingPinia() to mock store state and spy on actions in component specs.',
        realWorldScenarioTitle: 'Aerospace Flight Simulator Test Bench',
        realWorldScenarioDescription: 'Testing the flight navigation computer on a static test bench without taking an actual jet into the air. We feed simulated GPS coordinates into the store and assert that the autopilot calculates the correct heading.',
        mentalModelAnalogy: 'Pinia stores are plain functions: you can test their state, getters, and actions in pure Node.js/Vitest tests without needing browser DOM rendering.',
        underTheHoodNotes: [
          'Each unit test must create a fresh setActivePinia(createPinia()) to prevent state pollution between test cases.',
          'createTestingPinia() from @pinia/testing automatically stubs all actions with vi.fn() spies.',
          'Initial state can be pre-seeded in tests: createTestingPinia({ initialState: { cart: { items: [...] } } }).',
          'Synchronous and asynchronous actions are tested with standard async/await assertions.'
        ],
        keyTakeaways: [
          'Call setActivePinia(createPinia()) in beforeEach to guarantee clean state per test.',
          'Test getters as pure mathematical formulas.',
          'Use createTestingPinia() when mounting components with @vue/test-utils.',
          'Verify that critical actions like checkout or logout reset store state.'
        ],
        codeSample: {
          title: 'Vitest Unit Test for a Pinia Store',
          description: 'Testing store state, getters, and action mutations cleanly.',
          language: 'typescript',
          code: `import { describe, it, expect, beforeEach } from 'vitest';
import { setActivePinia, createPinia } from 'pinia';
import { useCartStore } from './cart';

describe('Cart Store', () => {
  beforeEach(() => {
    // Crucial: Fresh Pinia instance before every test!
    setActivePinia(createPinia());
  });

  it('adds items and calculates total price correctly', () => {
    const cart = useCartStore();
    expect(cart.totalPrice).toBe(0);

    cart.addItem({ id: '1', name: 'Vue Book', price: 40 });
    cart.addItem({ id: '2', name: 'Pinia Sticker', price: 10 });

    expect(cart.itemCount).toBe(2);
    expect(cart.totalPrice).toBe(50);
  });
});`
        },
        quiz: [
          {
            id: 'test-q1',
            question: 'Why must `setActivePinia(createPinia())` be called inside `beforeEach()` in Vitest store tests?',
            options: [
              'To start the Vite dev server',
              'To ensure each test case runs with a fresh, isolated state and prevents tests from bleeding data into one another',
              'Because Pinia will not work without Vitest',
              'To encrypt the test output'
            ],
            correctIndex: 1,
            explanation: 'Calling setActivePinia(createPinia()) in beforeEach ensures a clean, isolated Pinia instance so mutations from one test do not affect subsequent tests.'
          }
        ],
        badgeReward: '🧪 State Specifier'
      }
    ]
  },
  {
    id: 'ch-vue-router-and-async',
    number: 6,
    title: 'Single-Page Routing with Vue Router & Async Views',
    subtitle: 'Declarative Routing, Typed File-Based Routes, Navigation Guards & <Suspense>',
    description: 'Build enterprise single-page applications: configuring modern Vue Router (v4 and v5+ with unplugin-vue-router file-based routing), nested layouts (<RouterView>), typed route params, authentication navigation guards (beforeEach), chunk lazy-loading, and <Suspense> async component orchestration.',
    level: 'Advanced',
    iconName: 'Compass',
    color: '#064E3B',
    gradient: 'from-emerald-800/20 via-teal-800/10 to-transparent',
    topics: [
      {
        id: 'vue-router-declarative-routing',
        title: 'Declarative Routing, Typed File-Based Routing & Dynamic Params',
        subtitle: 'Modern Vue Router (v4 & v5+), unplugin-vue-router Integration & Route Props',
        chapterId: 'ch-vue-router-and-async',
        level: 'Advanced',
        estimatedMinutes: 9,
        summary: 'Master modern Vue routing architectures: setting up programmatic routes via createRouter() alongside modern typed file-based routing (Vue Router 5+ / unplugin-vue-router) where files in src/pages automatically produce type-safe routes with zero manual tables.',
        realWorldScenarioTitle: 'Multi-Floor Skyscraper Elevator & Floor Plans',
        realWorldScenarioDescription: 'An office tower where the main URL takes you to Floor 14 (/floor/14). Inside Floor 14 is a nested layout with meeting rooms (/floor/14/conference-a). The elevator buttons (<RouterLink>) transition between rooms without demolishing the building. In modern file-based routing, creating a new office room file instantly connects the elevator cables automatically.',
        mentalModelAnalogy: 'Vue Router syncs the browser address bar with your component tree. In modern Vue Router, your filesystem structure directly mirrors your URL structure with full TypeScript autocompletion for route paths and parameters.',
        underTheHoodNotes: [
          'createWebHistory() uses native HTML5 History API (pushState, replaceState) for clean, bookmarkable URLs.',
          'Vue Router 5+ merges file-based routing (unplugin-vue-router) into the official ecosystem: pages/users/[id].vue automatically compiles to /users/:id with strict TypeScript route types.',
          'Props mode: configuring props: true passes route.params directly as component props, decoupling components from direct router dependencies.',
          '<RouterLink to="..."> renders an accessible semantic <a> tag with automatic active class markers.',
          'useRouter() supplies imperative navigation methods (.push, .replace); useRoute() provides reactive route parameters and query strings.'
        ],
        keyTakeaways: [
          'Modern Vue Router supports both programmatic routes and typed file-based routing out-of-the-box.',
          'Decouple components from the router by setting props: true in route definitions.',
          'Use nested routes (children: [...]) for complex dashboards with persistent navigation headers and sidebars.',
          'Use programmatic navigation: router.push({ name: "/users/[id]", params: { id: "123" } }).',
          'Catch-all 404 routes use path: "/:pathMatch(.*)*".'
        ],
        codeSample: {
          title: 'Modern Vue Router with Typed File-Based Routing & Programmatic Config',
          description: 'Configuring programmatic routes with props mode alongside file-based routing conventions.',
          language: 'typescript',
          code: `// 1. Programmatic Router Setup (Standard)
import { createRouter, createWebHistory } from 'vue-router';

export const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: '/users/:id',
      name: 'UserProfile',
      component: () => import('./views/UserProfileView.vue'),
      // Passes :id directly as a component prop!
      props: true,
      children: [
        {
          path: 'orders',
          component: () => import('./views/UserOrdersView.vue')
        }
      ]
    }
  ]
});

// 2. Modern Vue Router 5+ Typed File-Based Routing (Alternative):
// Files placed in src/pages/ naturally generate routes:
//   src/pages/index.vue        -> /
//   src/pages/about.vue        -> /about
//   src/pages/users/[id].vue   -> /users/:id
// Gives 100% compile-time autocomplete:
// router.push({ name: '/users/[id]', params: { id: '42' } });`
        },
        quiz: [
          {
            id: 'router-q1',
            question: 'What is the primary advantage of modern typed file-based routing (unplugin-vue-router / Vue Router 5+)?',
            options: [
              'It forces all CSS to be inline',
              'It automatically generates routes from the src/pages filesystem and provides complete compile-time type safety for route paths and params',
              'It removes the need for Vite',
              'It turns the app into an Electron desktop app'
            ],
            correctIndex: 1,
            explanation: 'File-based routing automatically syncs pages in the filesystem into route definitions and generates TypeScript definitions, preventing broken link typos and missing route param bugs at compile time.'
          },
          {
            id: 'router-q2',
            question: 'What is the benefit of setting `props: true` on a route with params like `/users/:id`?',
            options: [
              'It forces the component to use the Options API',
              'It passes route params directly as component props, making the component reusable and independent of Vue Router',
              'It encrypts the URL parameters',
              'It enables server-side rendering automatically'
            ],
            correctIndex: 1,
            explanation: 'Setting props: true decouples your component from $route, allowing the component to be tested and reused easily with standard props.'
          }
        ],
        badgeReward: '🧭 Navigation Navigator'
      },
      {
        id: 'navigation-guards-auth-pipeline',
        title: 'Navigation Guards: The Security & Auth Pipeline',
        subtitle: 'beforeEach, Per-Route Guards, Route Meta Fields & Handling Unauthenticated Redirects',
        chapterId: 'ch-vue-router-and-async',
        level: 'Advanced',
        estimatedMinutes: 10,
        summary: 'Protect sensitive pages with Navigation Guards. Master global beforeEach guards, checking authentication status against Pinia stores, inspecting route meta fields (requiresAuth: true), and redirecting unauthorized users.',
        realWorldScenarioTitle: 'Airport International Security Checkpoint',
        realWorldScenarioDescription: 'Before passengers step into the international departures lounge (protected route), airport security (beforeEach guard) inspects their passport and boarding pass (JWT auth token). Missing credentials redirect the passenger back to check-in (/login).',
        mentalModelAnalogy: 'Navigation guards are middleware checkpoints. The router asks: "Is this user allowed to visit destination X?" You return true to allow, false to cancel, or a redirect route location.',
        underTheHoodNotes: [
          'In Vue Router 4, guards return a route location to redirect, or false to abort: e.g. return { name: "Login", query: { redirect: to.fullPath } }.',
          'Never call next() multiple times; Vue Router 4 recommends returning values directly instead of using next().',
          'Route meta fields (meta: { requiresAuth: true, role: "admin" }) can be checked with to.matched.some(r => r.meta.requiresAuth).',
          'Guards can read asynchronous authentication states from Pinia stores.'
        ],
        keyTakeaways: [
          'Return a path or route object directly from guards: return "/login".',
          'Use to.meta to attach permission flags to routes.',
          'Preserve the intended destination in redirect query params: query: { redirect: to.fullPath }.',
          'Perform client-side guards for UX, but always enforce authorization on the backend API.'
        ],
        codeSample: {
          title: 'Global Auth Navigation Guard in Vue Router 4',
          description: 'A type-safe authentication guard redirecting unauthorized visitors.',
          language: 'typescript',
          code: `import { router } from './router';
import { useAuthStore } from './stores/auth';

router.beforeEach(async (to, from) => {
  const authStore = useAuthStore();

  // Check if target route or any parent route requires authentication
  if (to.meta.requiresAuth && !authStore.isAuthenticated) {
    // Redirect to login while preserving target route in query params!
    return {
      path: '/login',
      query: { redirect: to.fullPath }
    };
  }

  // Allow navigation to proceed
  return true;
});`
        },
        quiz: [
          {
            id: 'guard-q1',
            question: 'In Vue Router 4, what is the modern recommended way to redirect an unauthenticated user inside `router.beforeEach()`?',
            options: [
              'window.location.href = "/login"',
              'Return the target route location object: `return { path: "/login" }`',
              'Throw an UnauthenticatedException',
              'Call router.destroy()'
            ],
            correctIndex: 1,
            explanation: 'Vue Router 4 recommends returning a route location (like return "/login" or return { path: "/login" }) directly from the guard instead of calling next().'
          }
        ],
        badgeReward: '🛡️ Checkpoint Sentry'
      },
      {
        id: 'route-lazy-loading-chunk-splitting',
        title: 'Route Lazy-Loading & Vite Chunk Splitting',
        subtitle: 'Dynamic import(), Pre-Fetching Strategies & Reducing Initial Bundle Weight',
        chapterId: 'ch-vue-router-and-async',
        level: 'Advanced',
        estimatedMinutes: 8,
        summary: 'Shipping your entire application code in one massive main.js bundle tanks Core Web Vitals. Master route-level code splitting using dynamic import(() => import("./View.vue")), prefetching on hover, and Vite rollup chunk optimization.',
        realWorldScenarioTitle: 'Amazon On-Demand Streaming vs 1,000 DVD Box Set',
        realWorldScenarioDescription: 'Instead of forcing the customer to download a 50GB box set containing every movie in your catalog before they can watch the first minute, you stream Season 1 Episode 1 instantly (initial chunk), downloading other episodes only when clicked.',
        mentalModelAnalogy: 'Lazy-loading splits your monolithic application into bite-sized puzzle pieces that download only when the user’s browser walks onto that specific route.',
        underTheHoodNotes: [
          'component: () => import("./views/Dashboard.vue") creates a separate JavaScript chunk in Vite/Rollup.',
          'Chunks are automatically prefetched or loaded on demand via dynamic <script type="module"> tags.',
          'Webpack and Vite magic comments allow grouping related routes into the same chunk.',
          'Reduces First Contentful Paint (FCP) and Time to Interactive (TTI) significantly.'
        ],
        keyTakeaways: [
          'Always use component: () => import(...) for all non-root routes.',
          'Keep lightweight landing page views in the initial bundle for fast initial paint.',
          'Group related admin routes into a single shared admin chunk using Rollup manualChunks.',
          'Analyze chunk sizes with rollup-plugin-visualizer.'
        ],
        codeSample: {
          title: 'Configuring Route Lazy Loading with Chunk Names',
          description: 'Splitting routes into separate on-demand download chunks.',
          language: 'typescript',
          code: `import { createRouter, createWebHistory } from 'vue-router';

export const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: '/',
      name: 'Home',
      // Eagerly loaded for instant first paint
      component: () => import('./views/HomeView.vue')
    },
    {
      path: '/admin',
      name: 'AdminDashboard',
      // Lazy-loaded on demand when user navigates to /admin
      component: () => import('./views/AdminDashboardView.vue')
    }
  ]
});`
        },
        quiz: [
          {
            id: 'lazy-q1',
            question: 'How do you configure a route to be lazy-loaded in Vue Router?',
            options: [
              'lazy: true',
              'Using a dynamic import function for the component property: `component: () => import("./View.vue")`',
              'import View from "./View.vue"',
              'wrapLazy(View)'
            ],
            correctIndex: 1,
            explanation: 'Defining the component property as an arrow function returning a dynamic import() causes Vite/Webpack to split that view into a separate on-demand chunk.'
          }
        ],
        badgeReward: '⚡ Chunk Splitter'
      },
      {
        id: 'suspense-and-async-components',
        title: '<Suspense> & defineAsyncComponent()',
        subtitle: 'Orchestrating Asynchronous Component Trees, Loading Skeletons & Error Traps',
        chapterId: 'ch-vue-router-and-async',
        level: 'Advanced',
        estimatedMinutes: 9,
        summary: 'Handle asynchronous components gracefully: <Suspense> coordinates async setup() operations across deeply nested component trees, displaying loading skeletons until all promises resolve.',
        realWorldScenarioTitle: 'Restaurant Kitchen Course Plating',
        realWorldScenarioDescription: 'A multi-course dinner where the steak, potatoes, and wine must all arrive at the customer table at the exact same moment. <Suspense> holds the table while the kitchen finishes plating all dishes, displaying a placeholder bread basket (#fallback) in the meantime.',
        mentalModelAnalogy: '<Suspense> is an orchestrator with two slots: #default (the async component tree) and #fallback (the skeleton loader). It waits until all async setup() calls finish before showing the real UI.',
        underTheHoodNotes: [
          'Any component with top-level await inside <script setup> becomes an async component automatically.',
          'Async components must be rendered inside a <Suspense> boundary in an ancestor component.',
          'defineAsyncComponent({ loader, loadingComponent, delay, timeout }) provides fine-grained control over individual async widgets.',
          'Pair with onErrorCaptured to handle async loading timeouts and network failures.'
        ],
        keyTakeaways: [
          'Top-level await inside <script setup> works seamlessly when wrapped in <Suspense>.',
          'Use the #fallback slot to display sleek skeleton loading screens.',
          'Use defineAsyncComponent() for heavy below-the-fold components like rich text editors or charts.',
          'Always provide error handling for network offline scenarios.'
        ],
        codeSample: {
          title: 'Top-Level await with <Suspense>',
          description: 'An async component with top-level await orchestrated by Suspense.',
          language: 'html',
          code: `<!-- AsyncUserProfile.vue -->
<script setup lang="ts">
// Top-level await makes this an asynchronous component!
const res = await fetch('https://api.example.com/user');
const user = await res.json();
</script>

<template>
  <div class="user-card">
    <h3>{{ user.name }}</h3>
    <p>{{ user.email }}</p>
  </div>
</template>

<!-- Parent.vue -->
<template>
  <Suspense>
    <!-- Default Slot: The Async Component -->
    <template #default>
      <AsyncUserProfile />
    </template>

    <!-- Fallback Slot: Loading Skeleton -->
    <template #fallback>
      <div class="skeleton-card animate-pulse">
        <div class="h-4 bg-slate-800 rounded w-1/2 mb-2"></div>
        <div class="h-3 bg-slate-800 rounded w-3/4"></div>
      </div>
    </template>
  </Suspense>
</template>`
        },
        quiz: [
          {
            id: 'suspense-q1',
            question: 'What happens to a component when you write top-level `await` directly inside `<script setup>`?',
            options: [
              'Vite throws a compiler error',
              'The component becomes an asynchronous dependency that must be rendered inside a `<Suspense>` boundary in an ancestor',
              'The browser freezes until the promise resolves',
              'It turns into a Pinia store'
            ],
            correctIndex: 1,
            explanation: 'Top-level await inside <script setup> automatically converts the component into an async component, requiring an ancestor <Suspense> boundary to orchestrate its loading state.'
          }
        ],
        badgeReward: '⏳ Suspense Maestro'
      }
    ]
  },
  {
    id: 'ch-vue-production-performance-testing',
    number: 7,
    title: 'Performance Optimization, Security & Unit Testing',
    subtitle: 'v-memo, v-once, XSS Sanitization, Vitest Specs & Production Readiness',
    description: 'Ensure your Vue applications are production-grade: micro-optimizations with v-memo and v-once, XSS vulnerability protection, sanitizing v-html, testing components with Vitest & @vue/test-utils, and deployment checklists.',
    level: 'Master',
    iconName: 'Zap',
    color: '#065F46',
    gradient: 'from-emerald-900/20 via-teal-900/10 to-transparent',
    topics: [
      {
        id: 'v-memo-and-template-optimizations',
        title: 'High-Performance Templates: v-memo, v-once & Vue Vapor Mode (3.6+)',
        subtitle: 'Sub-Tree Memoization, Virtual DOM Diff Skipping & The No-VDOM Vapor Compilation Future',
        chapterId: 'ch-vue-production-performance-testing',
        level: 'Master',
        estimatedMinutes: 9,
        summary: 'v-memo (Vue 3.2+) memoizes an entire sub-tree of the virtual DOM, skipping VDOM creation and diffing completely unless specified dependencies change. Discover how v-memo speeds up large lists by up to 10x, and explore Vue Vapor Mode (Vue 3.6+)—the groundbreaking no-Virtual-DOM compilation strategy for sub-millisecond rendering.',
        realWorldScenarioTitle: 'High-Frequency Stock Trading Ledger & Direct-to-Metal Engine',
        realWorldScenarioDescription: 'A stock trading screen rendering 5,000 currency rows refreshing 60 times a second. Only 2 rows change price on each tick. With v-memo="[row.price, isSelected]", Vue skips 4,998 rows in 0.1ms. In Vue Vapor Mode, the compiler goes one step further: it eliminates the Virtual DOM entirely, wiring signals directly into targeted DOM textNodes with zero diffing overhead.',
        mentalModelAnalogy: 'v-once is a stamped passport: it renders once and is never checked again. v-memo is a fingerprint scanner: it only re-diffs if the fingerprint changes. Vue Vapor Mode is a supersonic pneumatic tube: it skips the passport control (Virtual DOM) entirely and writes directly to the destination.',
        underTheHoodNotes: [
          'v-memo="[valueA, valueB]" tells Vue’s compiler to bypass VDOM recreation if the array values match the previous render.',
          'v-once skips all future updates for that element and its children: ideal for static banners, icons, and legal disclaimers.',
          'v-memo with an empty array v-memo="[]" functions identically to v-once.',
          'Vue Vapor Mode (Vue 3.6+): An opt-in compilation strategy inspired by SolidJS. It compiles Vue SFC templates into fine-grained reactive DOM operations that update exact DOM nodes without allocating VNodes or running a diffing algorithm.',
          'Vapor mode components share the exact same Composition API (ref, computed, watch) but achieve near-zero memory overhead and extreme raw execution speed.'
        ],
        keyTakeaways: [
          'Use v-memo on large lists where only a few items change per render cycle.',
          'Use v-once for static copyright footers, logos, and unchanging headers.',
          'Ensure all properties that dictate the rendered output are included in the v-memo dependency array.',
          'Understand Vue Vapor Mode (3.6+): The upcoming no-Virtual-DOM compilation mode designed for performance-critical components and embedded systems.'
        ],
        codeSample: {
          title: 'Extreme List Optimization with v-memo & Vapor Mode Architecture',
          description: 'Skipping VDOM diffing on 2,000 list rows and preparing for no-VDOM Vapor compilation.',
          language: 'html',
          code: `<script setup lang="ts">
import { ref } from 'vue';

interface StockRow {
  id: string;
  symbol: string;
  price: number;
}

const selectedId = ref<string>('stock-001');
const stocks = ref<StockRow[]>([
  { id: 'stock-001', symbol: 'VUE', price: 142.5 },
  { id: 'stock-002', symbol: 'VAPOR', price: 310.8 }
]);

// In Vue 3.6+ Vapor Mode (opt-in <script setup vapor>):
// Templates compile to direct DOM mutation functions without VNodes!
</script>

<template>
  <div class="heavy-list">
    <!-- v-memo only re-renders this row if item.id === selectedId or price changes! -->
    <div 
      v-for="item in stocks" 
      :key="item.id"
      v-memo="[item.id === selectedId, item.price]"
      :class="{ 'bg-emerald-950 border-emerald-500': item.id === selectedId }"
      @click="selectedId = item.id"
    >
      <span>{{ item.symbol }} - \${{ item.price.toFixed(2) }}</span>
    </div>
  </div>
</template>`
        },
        quiz: [
          {
            id: 'memo-q1',
            question: 'What is the primary benefit of `v-memo="[condition]"` on a `v-for` list item?',
            options: [
              'It encrypts the list items',
              'It instructs Vue to skip Virtual DOM generation and diffing for that row if the memo array values have not changed',
              'It sorts the array alphabetically',
              'It stores the array in localStorage'
            ],
            correctIndex: 1,
            explanation: 'v-memo skips Virtual DOM creation and reconciliation entirely for sub-trees whose dependencies have not changed, delivering massive performance boosts in large lists.'
          },
          {
            id: 'memo-q2',
            question: 'What is the architectural premise of Vue Vapor Mode (Vue 3.6+)?',
            options: [
              'It forces all components to render on Web Workers',
              'It eliminates the Virtual DOM entirely, compiling templates directly into fine-grained reactive DOM operations for sub-millisecond updates and minimal memory usage',
              'It converts Vue into React',
              'It replaces CSS with WebGL'
            ],
            correctIndex: 1,
            explanation: 'Vue Vapor Mode is an opt-in compilation mode that skips Virtual DOM diffing completely, compiling templates into direct DOM operations powered by Vue reactivity.'
          }
        ],
        badgeReward: '⚡ Turbo Optimizer'
      },
      {
        id: 'vue-security-and-xss-sanitization',
        title: 'Security in Vue 3: XSS Protection & v-html Sanitization',
        subtitle: 'HTML Entity Escaping, DOMPurify Sanitization & Preventing Prototype Pollution',
        chapterId: 'ch-vue-production-performance-testing',
        level: 'Master',
        estimatedMinutes: 9,
        summary: 'Vue templates protect against Cross-Site Scripting (XSS) automatically by escaping text in {{ interpolation }}. However, v-html bypasses this protection! Learn how to safely sanitize user-generated rich HTML using DOMPurify.',
        realWorldScenarioTitle: 'Mail Delivery Quarantine Inspection',
        realWorldScenarioDescription: 'A postal sorting facility where standard letters are safely enclosed (escaped interpolation). When an uninspected package arrives marked "Open with Explosive Contents" (v-html with malicious <script> tags), the quarantine robot (DOMPurify) strips all toxins before it enters the building.',
        mentalModelAnalogy: '{{ }} is safe text: <script> becomes harmless &lt;script&gt;. v-html is raw execution: whatever you put in executes directly in the browser DOM.',
        underTheHoodNotes: [
          'Vue’s template compiler compiles {{ expr }} into el.textContent = String(expr), automatically preventing XSS.',
          'v-html sets el.innerHTML directly: rendering unvalidated user comments via v-html allows attackers to steal JWT tokens.',
          'Never execute user-supplied strings with v-html without passing through DOMPurify.sanitize().',
          'Be cautious of URL injection: always validate user-supplied href attributes against javascript: URLs.'
        ],
        keyTakeaways: [
          'Default template interpolation {{ }} is 100% safe against XSS.',
          'Always sanitize v-html payloads with DOMPurify: DOMPurify.sanitize(dirtyHtml).',
          'Block javascript: protocol in dynamic link bindings (:href="userUrl").',
          'Enforce strict Content Security Policy (CSP) headers on the server.'
        ],
        codeSample: {
          title: 'Sanitizing v-html Payloads with DOMPurify',
          description: 'Preventing XSS attacks when rendering user-submitted rich content.',
          language: 'html',
          code: `<script setup lang="ts">
import { computed } from 'vue';
import DOMPurify from 'dompurify';

const userSubmittedHtml = '<p>Hello!</p><img src="x" onerror="alert(\\'XSS\\')" />';

// Sanitize user HTML before passing to v-html!
const safeHtml = computed(() => {
  return DOMPurify.sanitize(userSubmittedHtml);
});
</script>

<template>
  <div class="article-body">
    <!-- Safe: Malicious onerror payload was stripped by DOMPurify! -->
    <div v-html="safeHtml"></div>
  </div>
</template>`
        },
        quiz: [
          {
            id: 'xss-q1',
            question: 'Why is using `v-html="untrustedContent"` dangerous without sanitization?',
            options: [
              'It breaks the CSS flexbox layout',
              'It allows attackers to inject malicious <script> tags or onerror attributes that execute in the user’s browser (XSS)',
              'It disables Vue reactivity completely',
              'It causes TypeScript compilation errors'
            ],
            correctIndex: 1,
            explanation: 'v-html inserts raw HTML directly into the DOM via innerHTML, which allows malicious attackers to execute arbitrary JavaScript (XSS) if user input is not sanitized.'
          }
        ],
        badgeReward: '🛡️ Security Sentinel'
      },
      {
        id: 'testing-vue-components-vitest',
        title: 'Testing Vue Components: Vitest & @vue/test-utils',
        subtitle: 'Mounting Components, Simulating User Clicks, Asserting Emits & Mocking HTTP',
        chapterId: 'ch-vue-production-performance-testing',
        level: 'Master',
        estimatedMinutes: 9,
        summary: 'Write rock-solid unit and integration tests using Vitest and @vue/test-utils. Master mounting components (mount vs shallowMount), simulating user typing and clicks with trigger(), asserting emitted events, and flushing microtasks.',
        realWorldScenarioTitle: 'Automated Crash Test Facility',
        realWorldScenarioDescription: 'An automotive laboratory where a robot finger tests car buttons 10,000 times (trigger click). Sensors check if the seatbelt alarm chime rings (emitted event) and whether the airbag readiness display updates.',
        mentalModelAnalogy: '@vue/test-utils gives you a robotic laboratory arm that can inspect your component, press its buttons, supply props, and verify that the screen and emitted events match expectations.',
        underTheHoodNotes: [
          'mount(Component, { props, global: { plugins } }) mounts the component and all its child components.',
          'shallowMount stub out child components to isolate tests to the unit under test.',
          'await wrapper.find("button").trigger("click") simulates user events and waits for Vue’s nextTick DOM update.',
          'wrapper.emitted("submit") returns an array of emitted event payloads for strict assertions.'
        ],
        keyTakeaways: [
          'Use mount() with Vitest for fast, headless component testing in jsdom.',
          'Always await trigger() calls so Vue finishes its reactive DOM update before assertions.',
          'Assert emitted events using expect(wrapper.emitted().submit).toBeTruthy().',
          'Mock API network requests with vi.spyOn(global, "fetch") or MSW (Mock Service Worker).'
        ],
        codeSample: {
          title: 'Component Unit Test with Vitest and @vue/test-utils',
          description: 'Testing user clicks, state updates, and emitted events.',
          language: 'typescript',
          code: `import { describe, it, expect } from 'vitest';
import { mount } from '@vue/test-utils';
import CounterButton from './CounterButton.vue';

describe('CounterButton Component', () => {
  it('increments count and emits change on click', async () => {
    // 1. Mount component with props
    const wrapper = mount(CounterButton, {
      props: { initialCount: 5 }
    });

    expect(wrapper.text()).toContain('Count: 5');

    // 2. Click button and wait for DOM update
    const btn = wrapper.find('button');
    await btn.trigger('click');

    // 3. Assert DOM updated
    expect(wrapper.text()).toContain('Count: 6');

    // 4. Assert custom event was emitted
    expect(wrapper.emitted('update')).toBeTruthy();
    expect(wrapper.emitted('update')![0]).toEqual([6]);
  });
});`
        },
        quiz: [
          {
            id: 'vitest-q1',
            question: 'Why must you `await` event trigger calls like `await wrapper.find("button").trigger("click")` in tests?',
            options: [
              'Because JavaScript clicks are asynchronous',
              'Because Vue batches DOM updates in a microtask queue, and awaiting the trigger ensures the DOM has updated before your assertions run',
              'Because Vitest requires all functions to be async',
              'To allow CSS animations to finish'
            ],
            correctIndex: 1,
            explanation: 'Vue batches reactive DOM re-renders into microtasks. Awaiting wrapper.trigger() waits for Vue’s nextTick update to flush, ensuring the DOM reflects the state change.'
          }
        ],
        badgeReward: '🧪 Test Pilot'
      },
      {
        id: 'production-build-and-ssr-readiness',
        title: 'Production Build, Bundle Analysis & SSR Foundations',
        subtitle: 'Vite build --mode production, Rollup Visualizer & Nuxt Architecture Patterns',
        chapterId: 'ch-vue-production-performance-testing',
        level: 'Master',
        estimatedMinutes: 9,
        summary: 'Prepare your Vue 3 application for high-traffic enterprise deployment. Master Vite production optimization, analyze bundle chunks with rollup-plugin-visualizer, understand hydration mismatches, and prepare components for Server-Side Rendering (SSR) with Nuxt.',
        realWorldScenarioTitle: 'Orbital Rocket Weight Audit & Launch Readiness',
        realWorldScenarioDescription: 'Before a spacecraft is mounted onto the rocket, engineers weigh every single bolt and wire. Heavy tools are stripped, dead weight is jettisoned (tree-shaking), and satellite shields are verified for orbital thermal extremes (SSR hydration).',
        mentalModelAnalogy: 'Development mode is a bustling workshop with tools everywhere. Production build is the vacuum-sealed, hyper-optimized product ready for delivery to millions of users in milliseconds.',
        underTheHoodNotes: [
          'Vite build compiles templates into optimized JavaScript render functions with hoised static vnodes.',
          'Tree-shaking eliminates unused Vue features (like transition or v-model if unused).',
          'SSR renders HTML on the Node.js server and hydratess it in the browser; avoiding client-only globals (window, document) on setup() is essential.',
          'Use <ClientOnly> wrappers for components that depend on browser-only canvas or WebRTC.'
        ],
        keyTakeaways: [
          'Run rollup-plugin-visualizer to inspect chunk weights and eliminate duplicate dependencies.',
          'Ensure all API environment variables use VITE_ prefix for client bundling.',
          'Keep <script setup> free of direct window access before onMounted() for SSR readiness.',
          'Configure server cache headers (Cache-Control: max-age=31536000, immutable) for hashed assets.'
        ],
        codeSample: {
          title: 'SSR-Safe Component with ClientOnly Guard',
          description: 'Safely reading browser window dimensions without breaking SSR.',
          language: 'html',
          code: `<script setup lang="ts">
import { ref, onMounted } from 'vue';

const windowWidth = ref(0);

// Safe: onMounted only executes in the browser client, never on Node.js SSR!
onMounted(() => {
  windowWidth.value = window.innerWidth;
  window.addEventListener('resize', () => {
    windowWidth.value = window.innerWidth;
  });
});
</script>

<template>
  <div>
    <!-- Renders fallback on server, hydrates smoothly in browser -->
    <p v-if="windowWidth > 0">Window Width: {{ windowWidth }}px</p>
    <p v-else>Detecting screen size...</p>
  </div>
</template>`
        },
        quiz: [
          {
            id: 'prod-q1',
            question: 'Why should you access `window` or `localStorage` inside `onMounted()` rather than directly in the top-level `<script setup>`?',
            options: [
              'Because <script setup> is too slow',
              'Because top-level <script setup> runs during Server-Side Rendering (SSR) where window does not exist, causing server crashes',
              'Because Vue prohibits global variables',
              'To make the code look cleaner'
            ],
            correctIndex: 1,
            explanation: 'In SSR environments (like Nuxt), top-level setup executes on the Node.js server where window and localStorage are undefined. onMounted() only runs in the client browser, making it safe.'
          }
        ],
        badgeReward: '🚀 Production Commander'
      },
      {
        id: 'enterprise-server-state-and-forms',
        title: 'Enterprise Server State & Forms: TanStack Query & VeeValidate + Zod',
        subtitle: '@tanstack/vue-query Stale-While-Revalidate Caching & Schema-Driven Form Validation',
        chapterId: 'ch-vue-production-performance-testing',
        level: 'Master',
        estimatedMinutes: 10,
        summary: 'Production enterprise Vue applications do not rely on raw useFetch() or manual input refs. Discover the industry-standard enterprise stack: TanStack Query (@tanstack/vue-query) for asynchronous server caching, deduplication, and background invalidation, alongside VeeValidate + Zod for bulletproof schema-validated forms.',
        realWorldScenarioTitle: 'Global Banking Cash Cache & Real-Time Loan Compliance',
        realWorldScenarioDescription: 'A multi-currency banking portal where account balances are cached and revalidated in the background without freezing the screen (TanStack Query stale-while-revalidate). When submitting an international wire transfer, a strict 25-rule compliance contract (VeeValidate + Zod) verifies IBAN, currency limits, and SWIFT codes with instantaneous inline error states.',
        mentalModelAnalogy: 'Client state (UI toggles, dark mode) belongs in Pinia. Server state (users, orders, dashboards) belongs in TanStack Query—an intelligent server cache that auto-refetches when tabs focus. Form inputs belong in VeeValidate + Zod—a strict airport customs scanner that blocks malformed inputs before they leave the browser.',
        underTheHoodNotes: [
          'TanStack Query (@tanstack/vue-query) separates server state from client state, providing automatic garbage collection, window-focus refetching, query deduplication, and optimistic updates.',
          'useQuery({ queryKey: ["users", id], queryFn: () => fetchUser(id) }) caches results across all components sharing that query key.',
          'VeeValidate provides useForm and useField composables that hook directly into Zod schemas via toTypedSchema(zodSchema).',
          'Eliminates manual isSubmitting, isTouched, errors, and isValid boolean flags in enterprise forms.'
        ],
        keyTakeaways: [
          'Use Pinia for client-only state (cart, active tab, user theme).',
          'Use TanStack Query (@tanstack/vue-query) for server-side asynchronous data caching, pagination, and optimistic mutations.',
          'Use VeeValidate with Zod for production enterprise forms with schema validation and accessible error bindings.',
          'Avoid reinventing custom caching and retry policies in handwritten composables for complex enterprise workflows.'
        ],
        codeSample: {
          title: 'Enterprise Server State with TanStack Query and VeeValidate + Zod',
          description: 'Fetching cached server state with useQuery and validating a form with VeeValidate + Zod.',
          language: 'html',
          code: `<script setup lang="ts">
import { useQuery, useMutation, useQueryClient } from '@tanstack/vue-query';
import { useForm, useField } from 'vee-validate';
import { toTypedSchema } from '@vee-validate/zod';
import { z } from 'zod';

// 1. TanStack Query: Asynchronous Server State with Auto-Caching & Background Sync
const queryClient = useQueryClient();
const { data: users, isPending } = useQuery({
  queryKey: ['users'],
  queryFn: async () => {
    const res = await fetch('/api/users');
    return res.json();
  },
  staleTime: 1000 * 60 * 5, // Cache valid for 5 minutes!
});

// 2. VeeValidate + Zod: Schema-Driven Type-Safe Form Validation
const validationSchema = toTypedSchema(
  z.object({
    email: z.string().email('Invalid email address'),
    amount: z.number().min(10, 'Minimum transfer is $10'),
  })
);

const { handleSubmit, errors, isSubmitting } = useForm({
  validationSchema,
});

const { value: email } = useField<string>('email');
const { value: amount } = useField<number>('amount');

const onSubmit = handleSubmit(async (values) => {
  console.log('Valid enterprise form payload:', values);
  // Invalidate query to trigger background refetch!
  queryClient.invalidateQueries({ queryKey: ['users'] });
});
</script>

<template>
  <div class="enterprise-cockpit">
    <h3>Enterprise Account Sync</h3>
    <div v-if="isPending" class="text-xs text-slate-400">Syncing with server cache...</div>
    <ul v-else class="user-list">
      <li v-for="u in users" :key="u.id">{{ u.name }} ({{ u.email }})</li>
    </ul>

    <form @submit="onSubmit" class="enterprise-form">
      <input v-model="email" placeholder="Recipient Email" />
      <span v-if="errors.email" class="text-xs text-rose-400">{{ errors.email }}</span>

      <input v-model.number="amount" type="number" placeholder="Amount" />
      <span v-if="errors.amount" class="text-xs text-rose-400">{{ errors.amount }}</span>

      <button :disabled="isSubmitting" type="submit">Submit Transfer</button>
    </form>
  </div>
</template>`
        },
        quiz: [
          {
            id: 'ent-q1',
            question: 'Why do production enterprise Vue teams prefer `@tanstack/vue-query` over simple handwritten `useFetch` composables?',
            options: [
              'Because Vue prohibited the fetch() API',
              'Because TanStack Query provides battle-tested server caching, background revalidation on window focus, request deduplication, pagination, and retry policies out-of-the-box',
              'Because TanStack Query converts the app into React',
              'Because it reduces JavaScript bundle size to zero'
            ],
            correctIndex: 1,
            explanation: 'Server state has fundamentally different requirements than client state. TanStack Query automatically manages caching, deduplication, retry policies, and background synchronization without manual state machines.'
          },
          {
            id: 'ent-q2',
            question: 'What is the primary benefit of combining VeeValidate with Zod (`@vee-validate/zod`)?',
            options: [
              'It turns HTML inputs into 3D objects',
              'It allows declaring validation rules as a single source of truth using TypeScript-inferred Zod schemas, handling touched/dirty states and error messages automatically',
              'It replaces the Vite bundler',
              'It eliminates CSS styles'
            ],
            correctIndex: 1,
            explanation: 'Zod provides type-safe schema definitions, and VeeValidate binds these schemas to reactive form fields, giving automatic validation, error message tracking, and form state management.'
          }
        ],
        badgeReward: '💼 Enterprise Architect'
      }
    ]
  }
];
