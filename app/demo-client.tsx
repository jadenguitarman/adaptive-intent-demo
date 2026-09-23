"use client";

import { useEffect, useMemo, useState } from "react";
import { products, queries } from "@/lib/fixtures";
import { getComparison } from "@/lib/ranking";
import type { RankedResult } from "@/lib/types";

type DemoClientProps = { initialQueryKey: string };

function movementLabel(result: RankedResult) { if (result.movement > 0) return `up ${result.movement}`; if (result.movement < 0) return `down ${Math.abs(result.movement)}`; return "unchanged"; }

function ResultCard({ result, list }: { result: RankedResult; list: "standard" | "adaptive" }) {
  const rank = list === "standard" ? result.standardRank : result.adaptiveRank;
  return <li className="result-card"><div className="result-rank" aria-label={`Rank ${rank}`}>{String(rank).padStart(2, "0")}</div><div className="result-body"><div className="result-meta"><span>{result.category}</span><span>synthetic record</span></div><h4>{result.title}</h4><p>{result.description}</p></div><div className={`movement movement-${result.movement > 0 ? "up" : result.movement < 0 ? "down" : "same"}`}><span aria-hidden="true">{result.movement > 0 ? "↑" : result.movement < 0 ? "↓" : "→"}</span><span className="sr-only">{movementLabel(result)}</span><span aria-hidden="true">{result.movement > 0 ? result.movement : result.movement < 0 ? Math.abs(result.movement) : "—"}</span></div></li>;
}

export function DemoClient({ initialQueryKey }: DemoClientProps) {
  const [queryKey, setQueryKey] = useState(initialQueryKey);
  const [evidenceOpen, setEvidenceOpen] = useState(true);
  const comparison = useMemo(() => getComparison(queryKey), [queryKey]);
  useEffect(() => { const nextUrl = new URL(window.location.href); nextUrl.searchParams.set("query", queryKey); window.history.replaceState({}, "", nextUrl); }, [queryKey]);
  return <div className="demo-shell">
    <div className="query-bar"><div><label htmlFor="query-picker">Inspect a query</label><p id="query-help">The URL updates so this example can be linked directly.</p></div><select id="query-picker" value={queryKey} onChange={(event) => setQueryKey(event.target.value)} aria-describedby="query-help">{queries.map((query) => <option value={query.key} key={query.key}>{query.label}</option>)}</select></div>
    <div className="status-row" role="status" aria-live="polite"><span className={`status-badge status-${comparison.mode}`}><span className="status-dot" aria-hidden="true" />{comparison.mode === "adaptive" ? "Adaptive path" : "Standard fallback"}</span><span className="status-explainer">{comparison.mode === "adaptive" ? "The synthetic evidence rule is met for this example." : "The synthetic evidence rule is not met, so the standard order stays in place."}</span></div>
    <div className="ranking-grid">
      <section className="ranking-panel standard-panel" aria-labelledby="standard-title"><div className="panel-heading"><div><span className="panel-kicker">Baseline</span><h3 id="standard-title">Standard meaning</h3></div><span className="panel-index">A</span></div><p className="panel-description">The query is compared with the catalog using its general-purpose representation.</p><ol className="result-list">{comparison.standard.slice(0, 5).map((result) => <ResultCard key={result.id} result={result} list="standard" />)}</ol></section>
      <section className="ranking-panel adaptive-panel" aria-labelledby="adaptive-title"><div className="panel-heading"><div><span className="panel-kicker">With local evidence</span><h3 id="adaptive-title">Adaptive meaning</h3></div><span className="panel-index">B</span></div><p className="panel-description">{comparison.mode === "adaptive" ? "The representation is shaped by the qualified synthetic event pattern." : "No adaptive representation is created for this query."}</p><ol className="result-list">{comparison.adaptive.slice(0, 5).map((result) => <ResultCard key={result.id} result={result} list="adaptive" />)}</ol></section>
    </div>
    <section className="evidence-panel" aria-labelledby="evidence-title"><button className="evidence-toggle" type="button" onClick={() => setEvidenceOpen((open) => !open)} aria-expanded={evidenceOpen} aria-controls="evidence-content"><span><span className="panel-kicker">Show your work</span><span className="evidence-title" id="evidence-title">Evidence behind “{comparison.query.label}”</span></span><span className="toggle-icon" aria-hidden="true">{evidenceOpen ? "−" : "+"}</span></button>{evidenceOpen && <div id="evidence-content" className="evidence-content"><div className="evidence-summary"><div><strong>{comparison.evidence.eventCount}</strong><span>events</span></div><div><strong>{comparison.evidence.documentCount}</strong><span>documents</span></div><div><strong>{comparison.evidence.hasConversion ? "Yes" : "No"}</strong><span>conversion signal</span></div></div><div className="evidence-table-wrap"><table><caption className="sr-only">Aggregated synthetic evidence by document</caption><thead><tr><th scope="col">Document</th><th scope="col">Events</th><th scope="col">Illustrative weight</th><th scope="col">Signals</th></tr></thead><tbody>{comparison.evidence.byDocument.map((row) => <tr key={row.documentId}><th scope="row">{products.find((product) => product.id === row.documentId)?.title ?? row.documentId}</th><td>{row.eventCount}</td><td>{row.totalWeight}</td><td>{row.signals}</td></tr>)}</tbody></table></div><p className="evidence-footnote">The fixture rule requires {comparison.query.evidenceRule.minimumEvents}+ events, {comparison.query.evidenceRule.minimumDocuments}+ documents, and {comparison.query.evidenceRule.requiresConversion ? "a conversion" : "no conversion requirement"}. This is a teaching rule, not a production eligibility claim.</p></div>}</section>
    <p className="demo-caption">Illustrative ranking only · all records, vectors, events, and weights are synthetic</p>
  </div>;
}
