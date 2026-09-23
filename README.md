# Adaptive Intent Demo

An editorial companion demo for the Adaptive Intent article. It lets a reader see how the same ambiguous query can produce different rankings when a site-specific behavioral signal is added to ordinary semantic understanding.

This is a self-contained Next.js and TypeScript application. It uses local synthetic fixtures and requires no Algolia credentials, live model, analytics account, or network request at runtime.

## Reader experience

The page should feel like a blog article with an interactive evidence panel, not like an internal analytics console:

1. The article introduction explains the problem: words such as “gifts,” “shiraz,” or “running shoes” can mean different things in different catalogs.
2. A reader selects an ambiguous query from a small set of examples.
3. The demo shows the ordinary semantic ranking beside the behavioral ranking.
4. A signal panel explains which documents contributed evidence, how the evidence was weighted, and whether the query qualified for the adaptive path.
5. A fallback example shows that a query with insufficient evidence stays on the standard path.
6. Every result is visibly labeled as synthetic and illustrative.

On narrow screens, the two rankings stack in a deliberate reading order: standard behavior, adaptive behavior, then the explanation. The selected query and view should be shareable through the URL so a blog author can link directly to a useful example.

## Product boundaries

The demo explains the mechanism; it does not reproduce or certify Algolia’s production eligibility rules, weighting method, batch cadence, storage path, or customer availability. Those details must be confirmed from current product documentation before being stated in the article.

Synthetic clicks and conversions illustrate evidence strength. They are not proof of relevance, causality, or production lift.

## Technical direction

- Next.js App Router with TypeScript and strict type checking.
- Local fixture data and deterministic ranking code.
- Server-rendered article content with a client-side interactive demo island.
- Accessible controls, keyboard navigation, responsive layout, and reduced-motion support.
- No secrets or provider credentials required for local development or Vercel deployment.

## Working locally

The implementation should expose the conventional scripts below once the app is scaffolded:

```bash
npm install
npm run dev
npm run lint
npm run typecheck
npm run build
```

The demo is complete only when it runs from a clean checkout and the production build succeeds without provider credentials.
