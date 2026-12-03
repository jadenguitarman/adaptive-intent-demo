# Adaptive Intent Demo

A compact, full-viewport companion demo for a heavily documented Adaptive Intent article. It shows how the same query can produce a different synthetic ranking when a site-specific behavioral signal qualifies for the adaptive path.

The rendered surface intentionally contains only the query control, standard and adaptive rankings, evidence state, and a small synthetic-data caveat. The article supplies the surrounding explanation.

## Behavior

- Select `shiraz`, `gifts`, or `running shoes`.
- Compare the deterministic standard and adaptive rankings.
- Inspect synthetic event counts, document counts, signal weights, and fallback state.
- Share a selected query through `?query=shiraz`.
- Desktop uses a `100vw × 100dvh` surface with no page scroll.
- Mobile uses a `100vw × 200dvh` vertical composition that can be read by vertical page movement.

All records, vectors, events, weights, and evidence thresholds are synthetic teaching inputs. They do not reproduce or certify Algolia production behavior, eligibility rules, weighting, cadence, storage, or lift.

## Technical direction

- Next.js App Router and strict TypeScript.
- Server-rendered default comparison with a small client interaction island.
- Pure ranking and evidence functions in `lib/ranking.ts`.
- Local typed fixtures in `lib/fixtures.ts`.
- No Algolia runtime credentials, Algolia API calls, database, or runtime model download; anonymous page views are sent to Conduit when configured.

## Working locally

```bash
npm install
npm run dev
npm run lint
npm run typecheck
npm test
npm run build
```

## Analytics and privacy

The demo records anonymous page views in Conduit using `NEXT_PUBLIC_CONDUIT_APP_KEY`. This public key must be registered for the exact production origin, and the tracker respects browser Do Not Track. The ranking demo remains fully fixture-driven and sends no Algolia queries.
