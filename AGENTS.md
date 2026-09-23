# AGENTS.md

## Mission

Build and maintain a fully working, blog-ready Adaptive Intent explainer in Next.js and TypeScript. The application must make the ranking mechanism understandable without pretending that synthetic data is Algolia production evidence.

## Non-negotiable behavior

- Keep the default experience local, deterministic, and runnable without credentials or network access.
- Treat fixture data, thresholds, weights, and vector representations as demonstration inputs. Label them as synthetic in the UI and documentation.
- Do not invent or imply Algolia product internals. Exact eligibility rules, signal definitions, weighting, batch cadence, storage, and availability require current primary-source confirmation.
- Preserve the fallback path for queries with insufficient evidence.
- Do not replace the explanatory comparison with a generic search box or an opaque animation.
- Keep the article readable without interacting with the demo; the demo must deepen the explanation rather than hide it.
- Do not add analytics, external APIs, authentication, or provider SDKs unless the SPEC is updated and the dependency is necessary.

## Technical rules

- Use TypeScript throughout. Do not add JavaScript source files for application logic.
- Use the Next.js App Router and server components by default; isolate browser interaction in small client components.
- Keep ranking and evidence calculations in pure, unit-testable TypeScript modules outside React components.
- Prefer precomputed, checked-in fixture vectors or a documented deterministic representation over a runtime model download.
- Keep the app compatible with a standard Vercel build. Do not depend on a persistent process, local filesystem writes, native services, or environment secrets.
- Keep all user-visible claims and labels consistent with the synthetic nature of the data.

## UX and accessibility

- Preserve the editorial hierarchy: thesis, interactive comparison, explanation, limitations.
- Use semantic headings, labels, buttons, lists, tables, and live regions where appropriate.
- Ensure all query selection and comparison controls work by keyboard.
- Make the ranking difference understandable without relying on color alone.
- Support narrow screens and `prefers-reduced-motion`.
- Keep loading, error, empty, and fallback states explicit and recoverable.

## Working method

1. Read `SPEC.md` and inspect the existing app before changing it.
2. Preserve unrelated user work and do not overwrite existing configuration without checking it.
3. Implement the smallest complete vertical slice: fixture data, ranking logic, article surface, comparison UI, and fallback state.
4. Add or update tests for ranking behavior and evidence eligibility before polishing visuals.
5. Run local checks and record them separately from Vercel or live-browser verification.

## Required validation

At minimum, run the repository’s available equivalents of:

```bash
npm run lint
npm run typecheck
npm test
npm run build
```

Also manually verify the main page at desktop and narrow widths, keyboard operation, the adaptive example, and the insufficient-evidence fallback. Do not report Vercel deployment or live behavior unless it was actually checked.

## Scope discipline

Do not build a production personalization system, live Algolia integration, or claims dashboard in this repository. If a future request requires one, update `SPEC.md` first and identify the new credentials, privacy, and validation boundaries.
