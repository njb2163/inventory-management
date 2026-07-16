---
name: saas-sidebar-redesign
description: Use when redesigning this app's top navigation bar into a left vertical sidebar SaaS-style layout, or when asked to modernize/polish the client's overall visual design and spacing.
---

# SaaS Sidebar Redesign

## Overview

Converts the client's top-nav layout into a modern SaaS-style shell: a left vertical sidebar for primary navigation, a normalized spacing scale, and a general visual polish pass. Layout and styling only — no application logic changes.

## Current Layout Reference

Don't re-derive this from memory — read it fresh each time, since the app evolves:

- `client/src/App.vue` — the `<header class="top-nav">` block (logo, `.nav-tabs` router-links, `LanguageSwitcher`, `ProfileMenu`), the `<FilterBar />`, and the global unscoped `<style>` block that defines all shared tokens (colors, cards, tables, badges).
- `client/src/main.js` — the route list; each route here needs a corresponding sidebar nav entry.
- `client/src/components/FilterBar.vue` — sits below the nav today; becomes a slim sub-header inside the main content column.

## Target Layout Spec

- New `client/src/components/Sidebar.vue`: fixed-width left column (~240px). Contents top-to-bottom: logo/brand, a vertical nav list (one entry per route in `main.js`, reusing the existing i18n keys via `useI18n`, same active-state logic as today's `nav-tabs a.active` but keyed on `$route.path`), then `LanguageSwitcher` and `ProfileMenu` pinned near the bottom.
- `App.vue` restructured into a two-column shell: `Sidebar` on the left, a right column containing `FilterBar` + `main.main-content` + the existing modals (`ProfileDetailsModal`, `TasksModal`). Remove the old `<header class="top-nav">` entirely.
- Preserve all existing behavior exactly — router-link active highlighting, language switching, profile menu, task CRUD calls in `App.vue`'s `setup()`. If it's not layout or styling, don't touch it.

## Spacing System

Normalize every touched file to one explicit scale: `4 / 8 / 12 / 16 / 24 / 32 / 48px`. Snap paddings, margins, and gaps in `App.vue`, `Sidebar.vue`, `FilterBar.vue`, and any view under `client/src/views/*.vue` whose spacing conflicts with the new shell or is visibly inconsistent. Don't rewrite views wholesale — normalize what the layout change touches plus any glaring outliers you notice along the way.

## Polish Checklist

- Reuse the existing `.card` / `.stat-card` radius, border, and hover-shadow treatment from `App.vue` rather than inventing new ones.
- Keep the existing transition convention (`0.2s ease`).
- No emojis anywhere in the UI (existing project rule).
- Keep the existing slate/gray palette from the root `CLAUDE.md` Design System section (`#0f172a`, `#64748b`, `#e2e8f0`) — this is a layout/spacing/polish pass, not a rebrand.

## Execution Steps

1. Read `App.vue`, `main.js`, and one representative view to confirm the current structure still matches the reference above (the app may have changed since this skill was written).
2. Delegate to the `vue-expert` subagent to build `Sidebar.vue`, restructure `App.vue`, and adjust spacing in any view whose padding conflicts with the new shell. This repo's root `CLAUDE.md` mandates delegating any creation or significant modification of a `.vue` file to `vue-expert` — do not bypass this.
3. If new shared CSS variables/tokens are introduced, have `vue-expert` add them to `App.vue`'s global style block, consistent with the existing pattern (no separate CSS file).
4. **Audit step (required — don't skip):**
   - Ensure frontend (`localhost:3000`) and backend (`localhost:8001`) are running.
   - Use Playwright MCP to screenshot each of the 6 routes (`/`, `/inventory`, `/orders`, `/demand`, `/spending`, `/reports`) after the redesign.
   - Verify: sidebar renders on all routes, the active nav item highlights correctly when navigating between routes, no layout overflow/clipping at common widths (1280px and 1440px), no console errors, and `LanguageSwitcher` / `ProfileMenu` / `TasksModal` still function.
   - If any check fails, send the specific issue back to `vue-expert` for a fix and re-audit before declaring the redesign done.

## Common Pitfalls

Mirrors the `vue-expert` agent's existing rules — don't contradict them:
- Unique `v-for` keys (e.g. route path), never array index.
- Don't apply a month filter to inventory (it has no time dimension).
- Validate dates before calling `.getMonth()` etc.
- Never mutate props directly — emit events instead.
