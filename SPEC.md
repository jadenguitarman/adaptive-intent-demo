# Adaptive Intent Demo Specification

## 1. Purpose

Create a reproducible visual companion for a heavily documented article explaining when engagement-derived document representations can complement ordinary semantic query understanding.

The demo answers one question: “How can a site learn that a familiar phrase means something specific in this catalog, and what happens when it does not have enough evidence?”

## 2. Product direction

The article carries the explanation. The rendered demo is a clean, simple demonstration surface only. It must not repeat the article’s introduction, thesis, methodology, limitations prose, taglines, or marketing copy.

## 3. Required surface

The root route `/` contains only:

- A compact wordmark and non-dominant `Synthetic fixtures` caveat.
- A keyboard-accessible query selector.
- A concise `Adaptive path` or `Standard fallback` state.
- Standard and adaptive ranking panels with rank movement.
- An expandable evidence panel with event counts, document counts, signal weights, and fallback status.

The selected query remains shareable through `?query=shiraz`. The default comparison is server-rendered so the ranking remains useful without JavaScript, while the selector and disclosure are unavailable without JavaScript.

## 4. Viewport contract

- Desktop: the main demo surface is exactly `100vw` wide and `100dvh` tall. The document must not scroll.
- Mobile: the main demo surface is exactly `100vw` wide and `200dvh` tall. The content uses an intentional vertical composition that can be read by vertical page movement.
- Desktop places the two rankings side by side.
- Mobile places standard ranking, adaptive ranking, and evidence in vertical order across the two viewport heights.
- Support keyboard focus, visible focus states, live status updates, and `prefers-reduced-motion`.

## 5. Synthetic fixture model

Keep fixtures in a checked-in typed data file. The catalog contains roughly 10–15 records across coherent product groups. Each record has:

- Stable ID
- Title
- Category
- Demonstration document vector

Each query event has:

- Query key
- Document ID
- Signal type, such as click or conversion
- Demonstration signal strength
- Cohort label

The fixture states which queries qualify and why. Never present the fixture rule as a real product rule.

## 6. Ranking behavior

Pure TypeScript functions implement:

1. Standard ranking from a query representation and document vectors.
2. Evidence aggregation by query and document.
3. A weighted adaptive document-vector representation for qualified queries.
4. Deterministic result ranking with rank movement.
5. Standard fallback when the fixture-defined evidence requirement is not met.

The evidence panel must match the calculation used by the ranking code. Tie-breaking must be deterministic.

## 7. Non-goals and claims boundary

- Do not reimplement NeuralSearch or Adaptive Intent.
- Do not claim synthetic ranking lift, relevance, causality, or production eligibility.
- Do not establish production thresholds, weights, batch cadence, storage, or availability.
- Do not build custom analytics ingestion, an external API, an authentication flow, or a live customer-data adapter. The shared folder-level SignalDock integration is limited to anonymous page reads and is not part of the demo's ranking behavior.

## 8. Acceptance criteria

- A clean checkout installs and builds without credentials.
- The surface is `100vw × 100dvh` on desktop with no page scroll.
- The surface is `100vw × 200dvh` on mobile with an intentional vertical composition readable through vertical page movement.
- At least one query changes ranking between standard and adaptive paths.
- At least one query visibly uses standard fallback.
- Evidence values match the pure ranking calculation.
- Synthetic data is identified without dominating the surface.
- Query selection and evidence disclosure work by keyboard.
- Tests cover qualification, weighted representation, deterministic ordering, and fallback.
