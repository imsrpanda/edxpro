---
title: "Vue 3 Reactivity Explained: ref() vs. reactive(), watch & Computed Traps"
category: "Vue"
date: "2026-12-26"
readTime: "7 min read"
excerpt: "Understand how Vue 3 Proxy reactivity tracks dependencies, why destructuring reactive() breaks updates, and when to prefer ref(), computed(), or watch()."
subdomainUrl: "https://vue.edxpro.in"
tags: ["vue", "vue3", "reactivity", "frontend", "javascript"]
---

## The Core Mental Model: Fine-Grained Proxy Tracking Under the Hood

Vue 3's Composition API feels effortless once you picture *how* Vue knows when to re-render a component. Unlike frameworks that re-execute an entire component function on every state change, Vue 3 wraps reactive objects inside native JavaScript **`Proxy`** interceptors and tracks exact property reads automatically during template rendering and `computed()` evaluation.

When a component renders and reads `count.value`, Vue's `get` trap records *"this template effect depends on `count`"*. Later, when code updates `count.value++`, the `set` trap triggers **only** the specific components and computed getters subscribed to `count`—nothing else.

That tracking mechanism explains the crucial difference between **`ref()`** and **`reactive()`**. A `ref(initial)` stores any value (primitive or object) inside a small wrapper object with a single `.value` property, so reassigning `user.value = newUser` always preserves reactivity. A `reactive(obj)` wraps the object directly in a `Proxy`—which feels cleaner without `.value`, **until** you destructure a property out of it or reassign the entire variable, silently detaching the Proxy!

## A Realistic Production Scenario: The Frozen Filter Bar After Destructuring

Consider an e-commerce catalog page built with Vue 3 `<script setup>`. A developer stored the search filters inside `const filters = reactive({ query: '', minPrice: 0, inStock: true })`. Inside a helper composable, they wrote `const { query, minPrice } = filters` and returned those variables directly to the template so they could avoid typing `filters.query`.

Everything rendered fine on the initial page load. However, the instant a user toggled checkboxes or clicked "Reset Filters", the API fired with updated values while the input box and badge counters remained stubbornly frozen on screen! Even worse, resetting via `filters = reactive(defaultFilters)` stopped updating *any* watcher watching the original Proxy reference.

Switching the composable to **`ref()`** (or returning `toRefs(filters)` when genuinely keeping a `reactive` object) restored live reactivity immediately and eliminated every silent destructuring disconnect.

## Before and After: Broken Destructuring vs. Explicit `ref()` + `computed()`

Notice how `ref()` makes reactive boundaries unmistakable across composables, props, and object replacements.

```vue
<!-- Before: destructuring reactive() loses Proxy tracking silently -->
<script setup lang="ts">
import { reactive } from 'vue';

const filters = reactive({ query: '', inStock: false });
const { query, inStock } = filters; // Plain disconnected values! No UI updates!

function resetFilters() {
  Object.assign(filters, { query: '', inStock: false });
}
</script>

<!-- After: ref() keeps reassignment safe & computed() derives totals lazily -->
<script setup lang="ts">
import { ref, computed } from 'vue';

const query = ref('');
const inStock = ref(false);

const activeFilterCount = computed(() => {
  let count = 0;
  if (query.value.trim()) count++;
  if (inStock.value) count++;
  return count;
});

function resetFilters() {
  query.value = '';
  inStock.value = false;
}
</script>
```

Because `ref()` wraps every value inside a consistent `.value` container (and Vue automatically unwraps refs inside `<template>`), passing `query` into composables, returning it from functions, or replacing an entire object via `user.value = apiResponse` **never** loses reactivity silently.

## Common Pitfalls and Debugging Tips

**1. Destructuring a `reactive()` object without `toRefs()`.** Plain destructuring copies primitive values at one instant in time, detaching them from Vue's Proxy traps. If you inherit a `reactive()` object from a store or composable, always wrap it with **`toRefs(obj)`** (or Pinia's `storeToRefs(store)`) before destructuring.

**2. Replacing a `reactive()` variable directly.** Writing `let state = reactive({ a: 1 }); state = reactive({ a: 2 });` leaves every existing `watch()` and template bound to the *old* discarded Proxy. Either mutate properties via `Object.assign(state, next)` or prefer `const state = ref({ a: 1 })` so reassignment via `state.value` works cleanly.

**3. Using `watch()` to compute derived state.** Writing a watcher just to keep `fullName.value = first.value + ' ' + last.value` synchronized runs extra ticks and risks temporary out-of-sync frames. Always express derived values with **`computed()`**—Vue caches the result and recomputes lazily only when a tracked dependency actually changes.

**4. Heavy deep reactivity on huge read-only datasets.** Wrapping a 50,000-row chart dataset or large GeoJSON blob inside deep `ref()` forces Vue to recursively Proxy every nested coordinate object. For large immutable arrays replaced wholesale from an API, use **`shallowRef()`** to cut memory usage and update overhead dramatically.

**5. Confusing `watch` with `watchEffect`.** Use **`watch(source, cb)`** when you need explicit dependency control, access to `oldValue`, or lazy execution (doesn't run on mount by default). Use **`watchEffect()`** when you want an immediate side effect that automatically tracks every reactive dependency read inside its body—just watch out for dependencies read conditionally *after* an `await` statement, because Vue only tracks synchronous reads before the first `await`.

## Comparison: `ref()` vs. `reactive()` vs. `shallowRef()` vs. `computed()`

| API | Holds Primitives? | Safe Reassignment? | Best Production Use Case |
| --- | --- | --- | --- |
| `ref()` | Yes | Yes (`.value = next`) | Default choice for component & composable state |
| `reactive()` | No (objects only) | No (loses Proxy link) | Tightly grouped local form state with no destructuring |
| `shallowRef()` | Yes | Yes (triggers on `.value`) | Huge datasets, third-party instances (charts/maps) |
| `computed()` | Derived (read-only) | Automatic memoized cache | Filtering, totals, formatted labels, validation flags |

## Practical Team Convention for Vue 3 Codebases

Most experienced Vue 3 teams standardize on **"`ref()` everywhere by default"**—a convention echoed by the official Vue documentation itself. Using `ref()` eliminates the mental overhead of deciding between two overlapping APIs during PR reviews, makes `.value` act as a helpful visual flag highlighting reactive reads inside `<script setup>`, and guarantees composables always return safely destructurable reactive references without needing `toRefs()` workarounds. When sharing state across components from a composable, consider returning `readonly(state)` alongside explicit mutator functions so callers cannot accidentally mutate shared state out of band. Reserve `shallowRef()` for performance-critical read-heavy payloads and `computed()` for every derived value.

## Master Vue 3 Reactivity & Composition API Hands-On

To explore interactive Proxy dependency graphs, `ref` vs. `reactive` tracking demos, `computed` caching, `<script setup>` patterns, and Pinia stores, visit the **[Vue Interactive Studio](https://vue.edxpro.in)** on edxpro.in.

## Frequently Asked Questions

**Why don't I need to write `.value` inside Vue `<template>` blocks?**
Vue's compiler automatically unwraps top-level `ref` bindings inside `<template>` expressions, keeping HTML markup clean while preserving explicit `.value` tracking inside JavaScript and TypeScript code.

**Should I use `storeToRefs()` when reading state from a Pinia store?**
Yes. Destructuring state properties or getters directly from a Pinia store breaks reactivity for the exact same reason as destructuring `reactive()`. Use `storeToRefs(store)` for state/getters, while destructuring plain action functions directly.

**When should I reach for `watchEffect()` instead of `watch()`?**
Use `watchEffect()` for concise side effects—like persisting settings to `localStorage` or re-fetching whenever any filter ref changes—when you do not need the previous value and want the callback to run immediately on mount.
