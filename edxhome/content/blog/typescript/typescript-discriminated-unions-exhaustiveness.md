---
title: "TypeScript Discriminated Unions & Exhaustiveness Checking"
category: "TypeScript"
date: "2026-12-24"
readTime: "7 min read"
excerpt: "Eliminate impossible UI and API states in TypeScript using discriminated unions, the never exhaustiveness check, and strict type narrowing."
subdomainUrl: "https://ts.edxpro.in"
tags: ["typescript", "type-safety", "unions", "frontend"]
---

## The Core Mental Model: Make Impossible States Unrepresentable

One of the highest-leverage improvements you can make in any TypeScript codebase has nothing to do with complex generics or type-level gymnastics. It comes from modeling application states so that **invalid combinations cannot even compile**.

Most JavaScript developers start modeling async state with a single "bag of optional booleans": `isLoading`, `isError`, `errorMessage`, and `data`. On day one, that object looks harmless. Six months later, your codebase has to defensively guess what happens when `isLoading: true` and `isError: true` are both set, or when `isError: false` yet `data` is `undefined`. With four independent flags, there are sixteen possible boolean combinations—even though your screen only has four valid states.

**Discriminated unions** (also called tagged unions) replace those loose bags of flags with a union of distinct object shapes that share one literal tag field—commonly `status`, `kind`, or `type`. Once you check that literal tag inside an `if` or `switch` statement, TypeScript automatically **narrows** the type inside each branch, exposing only the exact properties guaranteed to exist in that state. Pairing that `switch` with a **`never` exhaustiveness check** turns future feature additions into compiler-guided checklists.

## A Realistic Production Scenario: The Silent New Payment State

Consider a checkout application that displays payment status badges and action buttons. Initially, the team modeled payments with an interface containing `status: string`, `error?: string`, and `receiptUrl?: string`. Every component scattered defensive optional chaining like `payment.receiptUrl ?? '#'` and `if (payment.error)` across the frontend.

When the backend later added a new payment status called `'requires_action'` (for 3D Secure card verification), the frontend compiled with zero errors and shipped cleanly to production. Inside the checkout component, the `if/else` chain fell straight through to the default branch—rendering a confusing green "Processing complete" message for customers whose banks were actually waiting for an OTP confirmation.

Refactoring `PaymentState` into a strict discriminated union with a `switch` statement and an `assertNever` helper permanently prevented that class of outage. The next time the backend added `'partially_refunded'`, TypeScript immediately refused to compile across every component that forgot to handle the new status.

## Before and After: Loose Optional Flags vs. Exhaustive Discriminated Union

Notice how the compiler enforces exact field availability and forces every new union member to be handled explicitly.

```ts
// Before: impossible states compile silently and require defensive checks
interface PaymentStateLegacy {
  status: string;
  isLoading: boolean;
  isError: boolean;
  receiptUrl?: string;
  errorMessage?: string;
}

function renderStatusLegacy(p: PaymentStateLegacy): string {
  if (p.isLoading) return 'Processing payment...';
  if (p.isError) return p.errorMessage ?? 'Unknown error';
  return `Receipt: ${p.receiptUrl ?? 'pending'}`; // Silent bug on new statuses!
}

// After: discriminated union + compile-time never exhaustiveness guard
type PaymentState =
  | { status: 'idle' }
  | { status: 'loading' }
  | { status: 'succeeded'; receiptUrl: string }
  | { status: 'requires_action'; challengeUrl: string }
  | { status: 'failed'; reason: string };

function assertNever(value: never): never {
  throw new Error(`Unhandled discriminated union member: ${JSON.stringify(value)}`);
}

function renderStatus(state: PaymentState): string {
  switch (state.status) {
    case 'idle':
      return 'Ready to pay';
    case 'loading':
      return 'Processing payment...';
    case 'succeeded':
      return `Receipt: ${state.receiptUrl}`; // Guaranteed string!
    case 'requires_action':
      return `Verify card: ${state.challengeUrl}`; // Guaranteed string!
    case 'failed':
      return `Failed: ${state.reason}`; // Guaranteed string!
    default:
      return assertNever(state); // Compile error if a new status is added!
  }
}
```

Inside the `'succeeded'` branch, `state.receiptUrl` is a non-optional `string`, while `state.reason` does not even exist—preventing accidental reads of stale error messages. And if any developer later adds `| { status: 'refunded'; amount: number }` to `PaymentState`, the `default` branch fails type checking immediately because `state` is no longer assignable to `never`.

## Common Pitfalls and Debugging Tips

**1. Using `as` type assertions to silence narrowing errors.** Writing `(state as any).receiptUrl` defeats the entire purpose of discriminated unions. If TypeScript refuses to narrow a property, verify that your discriminant field uses exact literal types (`'succeeded'`, not `string`) and that `strictNullChecks` is enabled in `tsconfig.json`.

**2. Forgetting to check `default` without an explicit return type.** If you rely on `assertNever` inside a function without adding a `default:` branch, forgetting a `case` only triggers a compiler error when the function has an explicit return type (because the implicit return becomes `string | undefined`). Always include `default: return assertNever(state);` so the safety net works even for `void` functions.

**3. Spreading unrelated optional props into one giant branch.** Resist the urge to add `meta?: Record<string, unknown>` everywhere. Keep each union variant laser-focused on the exact fields valid for that lifecycle step.

**4. Assuming TypeScript validates runtime JSON from APIs.** TypeScript types vanish completely at runtime. When receiving external API responses, pair your discriminated union with a runtime schema validator like **Zod** (`z.discriminatedUnion('status', [...])`) at your network boundary so malformed backend payloads fail loudly before entering UI state.

## Comparison: Bag of Optional Flags vs. Discriminated Unions

| Aspect | Bag of Optional Booleans | Discriminated Union + `never` | Engineering Benefit |
| --- | --- | --- | --- |
| Impossible states | `isLoading: true` + `isError: true` compiles | Unrepresentable at compile time | Eliminates contradictory UI bugs |
| Field safety | Heavy optional chaining (`data?.id`) | Exact non-null fields inside each branch | Cleaner, safer rendering code |
| Adding a new state | Silent fall-through in `if/else` | Compile error via `assertNever` | Guided refactoring across the whole repo |
| Code readability | Guess which flags take precedence | Self-documenting finite state machine | Instant clarity during PR reviews |
| Runtime validation | Ad-hoc manual checks | Pairs cleanly with `z.discriminatedUnion` | End-to-end API + UI type safety |

## Pairing Discriminated Unions With API Boundaries

One subtle gap trips up even experienced TypeScript teams: discriminated unions protect you *inside* your application, yet external JSON arriving from `fetch()` or a message queue still crosses the boundary as untyped `unknown` data. If a backend endpoint accidentally omits `receiptUrl` on a `'succeeded'` payload, TypeScript cannot catch that mismatch at runtime because type annotations are erased during compilation.

The practical fix is to define the discriminated union once using a runtime validator such as Zod (`z.discriminatedUnion('status', [...])`) or Valibot, parse incoming responses at the network edge, and infer the TypeScript type directly from that schema with `z.infer<typeof PaymentStateSchema>`. That single source of truth eliminates drift between validation code and compile-time types—and guarantees that your UI components only ever receive structurally valid union members.

## Master TypeScript Type Narrowing Hands-On

To practice interactive control-flow narrowing, conditional types, mapped types, generics, and `satisfies` patterns, visit the **[TypeScript Interactive Studio](https://ts.edxpro.in)** on edxpro.in.

## Frequently Asked Questions

**Does the discriminant property have to be named `type` or `kind`?**
No. Any shared property holding distinct literal types works—`status`, `role`, `event`, `tag`, or `ok: true | false` are all common conventions. Pick one consistent name per domain model across your team.

**Is `satisfies never` better than calling an `assertNever()` helper?**
Using `const _exhaustive: never = state;` works well for pure compile-time checks, while `assertNever(state)` adds a runtime safety throw if unexpected untyped JavaScript data ever sneaks into that branch in production.

**Can discriminated unions work cleanly with React `useReducer`?**
Yes—they are a natural fit. Typing reducer actions as a discriminated union gives full autocomplete on `action.payload` inside every `case` block and guarantees every dispatched action matches its exact required arguments.
