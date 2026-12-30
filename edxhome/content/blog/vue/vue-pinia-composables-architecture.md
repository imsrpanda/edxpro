---
title: "Vue 3 Architecture: Composables, Pinia Stores & Preventing Memory Leaks"
category: "Vue"
date: "2026-12-30"
readTime: "8 min read"
excerpt: "Structure scalable Vue 3 apps cleanly by knowing when to use local state, reusable composables, or Pinia Setup Stores—while cleaning up listeners and timers safely."
subdomainUrl: "https://vue.edxpro.in"
tags: ["vue", "vue3", "pinia", "composables", "frontend"]
---

## The Core Mental Model: Scope State to the Narrowest Useful Boundary

When teams move from small Vue prototypes to large production applications, the biggest source of messy bugs is putting state in the wrong layer: either cramming *everything* into one giant global Pinia store, or copy-pasting the same `onMounted`/`window.addEventListener` logic across twelve unrelated components.

Clean Vue 3 architecture follows three clear tiers from narrowest to widest:
1. **Local component state (`ref` / `computed` inside `<script setup>`):** Form inputs, dropdown open toggles, and UI flags used only by one component.
2. **Composables (`useXxx()` functions):** Reusable stateful *logic*—like `useDebounce`, `useWindowWidth`, or `useFetchUsers`—where **every caller gets its own independent reactive state** and automatic teardown via `onScopeDispose` / `onUnmounted`.
3. **Pinia Setup Stores (`defineStore('id', () => ...)`):** True **singleton shared state** needed across unrelated routes or persistent across navigation—like the logged-in user session, shopping cart, theme preference, or live notification inbox.

## A Realistic Production Scenario: The Leaked Global Resize Listener

Consider an enterprise analytics app built with Vue 3 and Pinia. Multiple dashboard widgets imported a helper composable `useChartResize()` that registered `window.addEventListener('resize', recalculate)` inside `onMounted()`. Initially, the author forgot `onUnmounted(() => window.removeEventListener(...))`—and separately shoved temporary search-filter strings for every route into a single `useAppStore` Pinia store.

Two issues built up quietly over weeks: first, navigating between dashboard tabs left **dozens of orphaned resize listeners** stacked in memory, slowing every browser window resize to a crawl! Second, returning to the Orders page showed stale search terms left over from an earlier customer lookup because global Pinia state never reset on route exit.

Moving page-local filters back into scoped composables, encapsulating cleanup cleanly inside `useEventListener` (`onScopeDispose`), and reserving Pinia strictly for cross-route session/cart state eliminated both memory leaks and stale-filter bugs simultaneously.

## Before and After: Leaky Helper & Over-Global Store vs. Clean Composable

Notice how encapsulating both setup *and* teardown inside one composable guarantees zero leaked listeners wherever it is reused.

```ts
// Before: leaks a new window listener on every mount if caller forgets cleanup!
export function useViewportWidthBad() {
  const width = ref(window.innerWidth);
  window.addEventListener('resize', () => {
    width.value = window.innerWidth; // Never removed on unmount!
  });
  return width;
}

// After: self-cleaning composable + focused Pinia Setup Store for global auth
import { ref, computed, onScopeDispose } from 'vue';
import { defineStore } from 'pinia';

export function useViewportWidth() {
  const width = ref(window.innerWidth);
  const onResize = () => { width.value = window.innerWidth; };

  window.addEventListener('resize', onResize, { passive: true });
  onScopeDispose(() => window.removeEventListener('resize', onResize));

  return width;
}

export const useAuthStore = defineStore('auth', () => {
  const user = ref<{ id: string; role: string } | null>(null);
  const isAdmin = computed(() => user.value?.role === 'admin');

  function clearSession() {
    user.value = null;
  }

  return { user, isAdmin, clearSession };
});
```

Notice **`onScopeDispose()`** instead of `onUnmounted()`! Why? Because `onScopeDispose()` works everywhere—inside normal Vue components, *and* inside Pinia stores or standalone `effectScope()` blocks—making your composables truly portable with zero warnings!

## Common Pitfalls and Debugging Tips

**1. Destructuring Pinia state without `storeToRefs()`.** Writing `const { user, isAdmin } = useAuthStore();` silently breaks reactivity for state and getters (just like destructuring `reactive()`). Always wrap state/getters with **`storeToRefs(store)`**, while destructuring actions directly: `const { clearSession } = useAuthStore();`.

**2. Using Pinia for strictly route-local UI state.** Putting modal visibility or temporary table filters inside a global Pinia store forces manual reset logic on every route change. Keep ephemeral UI state inside local `<script setup>` or a fresh composable call so Vue discards it automatically when the route unmounts.

**3. Creating async composables that ignore race conditions.** If a `useSearch(query)` composable fires `fetch()` inside `watch(query)` without an `AbortController`, fast typing lets older slower responses overwrite newer results. Register `onCleanup(() => controller.abort())` right inside `watch()` so superseded requests cancel automatically!

**4. Calling `useAuthStore()` outside Setup or before Pinia initializes.** Calling a store at module top-level (`const auth = useAuthStore();` outside a function) throws *"getActivePinia() was called but there was no active Pinia."* Always invoke stores *inside* `setup()`, actions, navigation guards, or composable functions.

**5. Forgetting to clear intervals, WebSockets, or `AbortController`s on logout/unmount.** Any timer (`setInterval`) or streaming subscription created inside a composable should always register its teardown right next to its setup line so leaks are visually obvious during PR reviews.

## Comparison: Local State vs. Composable vs. Pinia Setup Store

| Tier | State Lifetime | Shared Across Routes? | Best Use Case |
| --- | --- | --- | --- |
| Local `ref()` / `computed()` | Single component mount | No | Form fields, modals, toggle flags |
| Composable (`useXxx()`) | Caller component / scope | No (fresh state per call) | Reusable logic: debounce, resize, fetch |
| Pinia Setup Store | App session lifetime | **Yes (singleton)** | Auth user, cart, theme, notifications |

## Organizing Large Vue 3 Projects by Feature

Rather than dumping 60 unrelated files into giant `composables/` and `stores/` folders, group code by **business domain** (`features/billing/`, `features/catalog/`, `features/auth/`), keeping each feature's components, composables, API client, and Pinia store together. Put only truly generic primitives (`useEventListener`, `useDebounce`, `useViewportWidth`) in `shared/composables/`. That layout keeps changes localized during code reviews and makes deleting or refactoring old features painless.

Finally, always build a small **session-reset routine** called on logout that resets every user-scoped Pinia store back to its clean initial state. On shared laptops or multi-account QA browsers, clearing cached notifications, workspace selections, and cart items on sign-out prevents the previous user's data from flashing briefly on screen during the next login—and makes end-to-end tests noticeably more deterministic.

## Master Vue 3 Architecture & Pinia Hands-On

To explore interactive Pinia store graphs, `effectScope()` cleanup flows, `ref` vs. `reactive` tracking demos, `<script setup>` patterns, and composable design labs, visit the **[Vue Interactive Studio](https://vue.edxpro.in)** on edxpro.in.

## Frequently Asked Questions

**Should I use Pinia's Setup Store syntax or Option Store syntax?**
Both are fully supported and have identical DevTools inspection. Most Vue 3 teams prefer **Setup Stores** (`defineStore('id', () => { ... })`) because they use the exact same `ref`, `computed`, and composable patterns already used inside `<script setup>` components.

**Why does `watch(source, (val, old, onCleanup) => ...)` beat manual `let controller` flags?**
Vue automatically invokes `onCleanup()` right *before* the watcher re-runs or the component unmounts—guaranteeing stale `fetch()` calls abort cleanly without scattering `try/finally` tracking variables across your component.

**Can one Pinia store call another Pinia store safely?**
Yes. Call the second store lazily *inside* an action or `computed()` getter rather than at the top level during circular imports, ensuring both stores stay cleanly decoupled and initialized.
