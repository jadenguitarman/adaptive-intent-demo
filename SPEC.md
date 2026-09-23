# Adaptive Intent Demo Specification

## 1. Purpose

Create a reproducible technical companion for an article explaining when engagement-derived document representations can complement ordinary semantic query understanding.

The demo must answer one reader question: “How can a site learn that a familiar phrase means something specific in this catalog, and what happens when it does not have enough evidence?”

## 2. Goals

- Make the difference between general language meaning and site-specific behavioral meaning visible.
- Show standard ranking and adaptive ranking side by side for ambiguous queries.
- Show the evidence behind the adaptive representation.
- Show a clear fallback for insufficient evidence.
- Keep the demo deployable to Vercel without credentials or runtime services.
- Preserve enough technical detail for a developer to inspect the calculation.

## 3. Non-goals

- Reimplementing Algolia NeuralSearch or Adaptive Intent.
- Claiming that the synthetic ranking demonstrates product lift.
- Establishing production eligibility thresholds, weights, batch cadence, or storage behavior.
- Building an analytics ingestion pipeline or live customer-data adapter.

## 4. User experience

The root route `/` is an article-shaped page with:

- A concise editorial introduction and “what this demonstrates” note.
- A query picker containing several ambiguous queries and one insufficient-evidence query.
- A comparison view with standard and adaptive result lists.
- Result cards showing title, category, compact explanation, and rank movement.
- An evidence drawer or expandable panel showing eligible events and their illustrative weights.
- A status badge stating `Adaptive path` or `Standard fallback`.
- A limitations section explaining that all records and events are synthetic.

The selected query should be represented in the URL, for example `?query=shiraz`, so an article can link directly to an example. The page must remain useful if JavaScript is unavailable: the article and a default comparison should still render, while the interactive controls may be unavailable.

## 5. Fixture model

Keep fixtures in a checked-in, typed data file. The initial catalog should contain roughly 10–15 records across several coherent product groups. Each record needs:

- Stable ID
- Title
- Description
- Group/category
- A demonstration document vector

Each query event needs:

- Query text
- Document ID
- Signal type, such as click or conversion
- Signal strength used by the demonstration
- Optional cohort or timestamp label if useful for explaining batch aggregation

The fixture must state which queries qualify and why. Do not present that fixture rule as the real product rule.

## 6. Ranking behavior

Implement pure TypeScript functions for:

1. Standard ranking: compare a query representation with document vectors.
2. Evidence aggregation: group eligible query events by document and combine their illustrative signal weights.
3. Adaptive representation: produce a weighted document-vector representation for qualified queries.
4. Result ranking: score documents, sort deterministically, and expose rank movement.
5. Fallback: use standard ranking when the fixture-defined evidence requirement is not met.

Tie-breaking must be deterministic. The UI must expose enough intermediate data to explain the output without exposing implementation noise.

## 7. Technical architecture

- Next.js App Router.
- TypeScript with strict mode.
- Server-rendered article shell and fixture data.
- Small client component for query selection, URL state, comparison, and disclosure panels.
- Pure calculation modules with unit tests.
- No runtime embedding provider, API route, database, or authentication requirement.

## 8. Acceptance criteria

- A clean checkout installs and starts locally with documented commands.
- Production build succeeds without environment variables.
- At least one ambiguous query visibly changes ranking between the two paths.
- At least one query visibly uses the standard fallback.
- The evidence explanation matches the calculation used by the ranking code.
- The page identifies all results as synthetic or illustrative.
- The layout works at desktop and narrow viewport widths.
- The primary flow is keyboard accessible and does not rely on color alone.
- Tests cover evidence qualification, weighted representation, deterministic ordering, and fallback behavior.
- No copy implies that the demo proves production performance or causality.
