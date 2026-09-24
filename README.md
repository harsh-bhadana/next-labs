# NextJS Labs

A high-performance laboratory for experimental Next.js 16 and React 19 specimens. This repository isolates advanced architectural patterns, performance optimization primitives, and new API demonstrations.

Press **`Cmd+K`** (or **`Ctrl+K`**) anywhere in the app to open the global **Command Palette** powered by [`features.json`](features.json).

---

## The Specimens

### Interactive & UI Lab
* **[Animated View Transitions](app/interactive-ui-lab/view-transitions/page.tsx)**: Programmatic transition orchestration with `useViewTransition`.
* **[Drag-and-Drop Kanban](app/interactive-ui-lab/kanban/page.tsx)**: Optimistic reordering with Framer Motion and Server Actions.
* **[Progressive Form Wizard](app/interactive-ui-lab/form-wizard/page.tsx)**: Multi-step wizard with `useActionState` and cookie session persistence.
* **[Offline & Network Resilience](app/interactive-ui-lab/offline-resilience/page.tsx)**: Mutation retry queue with `navigator.onLine` and `experimental.useOffline` config.

### Performance Lab
* **[Streaming Promises with `use()`](app/performance-lab/use-hook/page.tsx)**: Pass unawaited server promises directly to Client Components via React 19 `use()` and `<Suspense>`.
* **[DOM Virtualization (50k Rows)](app/performance-lab/virtual-list/page.tsx)**: Windowed viewport rendering keeping mounted DOM nodes flat across 50,000 rows.
* **[Offscreen State (`<Activity>`)](app/performance-lab/activity-tabs/page.tsx)**: Preserve draft state while pausing effects in hidden tabs using React 19.3 `<Activity>`.
* **[Concurrent Priority Scheduler](app/performance-lab/priority-scheduler/page.tsx)**: Visualize `useTransition` and `useDeferredValue` keeping animations smooth under heavy work.
* **[Streaming useFormStatus Form](app/performance-lab/form-status/page.tsx)**: Zero-`useState` multi-step forms using React 19 status primitives.
* **[Zero-State Server CRUD](app/performance-lab/server-crud/page.tsx)**: CRUD app powered entirely by Server Actions and `revalidatePath()`.
* **[Optimistic Mutations](app/performance-lab/optimistic-like/page.tsx)**: Instant UI feedback using React 19 `useOptimistic`.
* **[Search-as-you-go](app/performance-lab/search-as-you-go/page.tsx)**: Fluid search filtering using `useDeferredValue`.
* **[The Memo-Free Dashboard](app/performance-lab/memo-free/page.tsx)**: React Compiler auto-memoization without manual `useMemo`/`useCallback`.

### The Rendering Lab
* **[On-Demand Cache Invalidation](app/the-rendering/cache-invalidation/page.tsx)**: Surgical cache purging with `"use cache"`, `cacheTag()`, and `revalidateTag()`.
* **[Background Tasks with `after()`](app/the-rendering/after-tasks/page.tsx)**: Post-response audit logging using `next/server` `after()`.
* **[Server-Sent Events (SSE)](app/the-rendering/sse-stream/page.tsx)**: Live server-to-client push stream at `/api/sse` via `ReadableStream` and `EventSource`.
* **[Partial Prefetching Shells](app/the-rendering/partial-prefetching/page.tsx)**: Prefetched static shells paired with streamed dynamic `<Suspense>` slots.
* **[BFF Stock Ticker](app/the-rendering/bff-stocks/page.tsx)**: Backend-for-Frontend pattern using `useSyncExternalStore`.
* **[Zero-JS Data Table](app/the-rendering/zero-js-table/page.tsx)**: Server-filtered tables using asynchronous `searchParams`.
* **[PPR Dashboard](app/the-rendering/ppr-dashboard/page.tsx)**: Partial Prerendering with instant static shells and streamed dynamic content.
* **[The `use cache` Directive](app/the-rendering/use-cache-specimen/page.tsx)**: Component-level caching with `cacheLife` profiles.
* **[Infinite Scroll Native](app/the-rendering/infinite-scroll/page.tsx)**: Progressive enhancement for infinite feeds using `useActionState`.
* **[Proxy Interceptors](app/the-rendering/proxy-specimen/page.tsx)**: Next.js 16 `proxy.ts` layer for JWT rotation and geo-fencing.

### Routing Lab
* **[Modal Gallery](app/routing-lab/modal-gallery/page.tsx)**: Parallel & Intercepting Routes modal experience.
* **[Pure Next.js i18n](app/routing-lab/i18n/[locale]/page.tsx)**: Multi-language routing via `[locale]` segments and server dictionaries.
* **[Typed Root Params](app/routing-lab/root-params/page.tsx)**: Decoupled access to root layout params via `next/root-params`.

### i18n & Edge Lab
* **[Edge Runtime RSC](app/i18n-edge-lab/edge-runtime/page.tsx)**: Geo-header detection and runtime comparison with real server timing.

### DevX & Tooling Lab
* **[Next.js DevTools MCP](app/devx-lab/mcp-devtools/page.tsx)**: Connect coding agents to `/_next/mcp` via [`.mcp.json`](.mcp.json) and `next-devtools-mcp`.
* **[Dynamic OG Image Generator](app/devx-lab/og-generator/page.tsx)**: Route-scoped PNG social preview cards generated with `next/og` `ImageResponse`.
* **[Error Boundaries & Recovery](app/devx-lab/error-boundaries/page.tsx)**: Segment-level `error.tsx` and component-level `catchError()` recovery (plus root [`global-error.tsx`](app/global-error.tsx)).
* **[Instrumentation & Tracing](app/devx-lab/instrumentation/page.tsx)**: Server lifecycle hooking with `instrumentation.ts`.
* **[Custom 404 Routing](app/devx-lab/not-found-routing/page.tsx)**: Contextual 404 pages using nested `not-found.tsx` boundaries.

---

## Tech Stack

- **Next.js 16.5+** (App Router, Turbopack, `cacheComponents`, `partialPrefetching`, `catchError`, `next/root-params`, `after()`, `proxy.ts`, dynamic `sitemap.ts`/`robots.ts`)
- **React 19.3+** (React Compiler, `<Activity>`, `use()`, `useOptimistic`, `useActionState`, `useFormStatus`)
- **Testing**: Vitest (`npm test`) & Playwright E2E (`npm run test:e2e`)
- **Styling**: Tailwind CSS v4 (class-based dark mode toggle) & Framer Motion

---

## Getting Started

```bash
npm install
npm run dev
npm test
npm run test:e2e
```

Open [http://localhost:3000](http://localhost:3000) to explore the lab.
