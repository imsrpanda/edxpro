---
title: "Eliminating Flaky E2E Tests With Playwright Web-First Assertions"
category: "Playwright"
date: "2026-12-23"
readTime: "5 min read"
excerpt: "Stop using hardcoded sleeps and instant isVisible() checks. Learn how Playwright's auto-retrying web-first assertions and role locators make CI suites rock solid."
subdomainUrl: "https://playwright.edxpro.in"
tags: ["playwright", "qa", "e2e", "testing"]
---

## The #1 Beginner Playwright Flake Bug

Calling `expect(await locator.isVisible()).toBe(true)` evaluates **once instantaneously**. If an async API call finishes 150ms later, the test fails randomly in CI.

```ts
// Flaky: checks once at t=0ms
expect(await page.getByRole('alert').isVisible()).toBe(true);

// Reliable: web-first assertion auto-retries until timeout
await expect(page.getByRole('alert')).toBeVisible();
```

## Pair Web-First Assertions With Role Locators

Prefer user-facing locators (`getByRole`, `getByLabel`, `getByTestId`) over brittle CSS class chains so styling refactors never break functional tests:

```ts
await page.getByRole('button', { name: 'Checkout' }).click();
await expect(page.getByRole('heading', { name: /order confirmed/i })).toBeVisible();
```

## Key Takeaway

Eliminate every `waitForTimeout()` in your suite by pairing user-facing locators with async web-first assertions (`await expect(loc)...`).
