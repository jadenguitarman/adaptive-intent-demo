"use client";

import { useEffect, useMemo, useState } from "react";
import { products, queries } from "@/lib/fixtures";
import { getComparison } from "@/lib/ranking";
import type { RankedResult } from "@/lib/types";

type DemoClientProps = { initialQueryKey: string };

function movementLabel(result: RankedResult) {
  if (result.movement > 0) return `up ${result.movement}`;
  if (result.movement < 0) return `down ${Math.abs(result.movement)}`;
  return "unchanged";
}

function ResultRow({ result, list }: { result: RankedResult; list: "standard" | "adaptive" }) {
  const rank = list === "standard" ? result.standardRank : result.adaptiveRank;
  const movement = movementLabel(result);

  return (
    <li className="result-row">
      <span className="result-rank" aria-label={`Rank ${rank}`}>{String(rank).padStart(2, "0")}</span>
      <span className="result-info">
        <span className="result-category">{result.category}</span>
        <strong>{result.title}</strong>
      </span>
      <span className={`movement movement-${result.movement > 0 ? "up" : result.movement < 0 ? "down" : "same"}`} aria-label={`${result.title}: ${movement} in adaptive ranking`}>
        <span aria-hidden="true">{result.movement > 0 ? "↑" : result.movement < 0 ? "↓" : "→"}</span>
        <span aria-hidden="true">{result.movement === 0 ? "" : Math.abs(result.movement)}</span>
      </span>
    </li>
  );
}

function documentTitle(documentId: string) {
  return products.find((product) => product.id === documentId)?.title ?? documentId;
}

export function DemoClient({ initialQueryKey }: DemoClientProps) {
  const [queryKey, setQueryKey] = useState(initialQueryKey);
  const [evidenceOpen, setEvidenceOpen] = useState(true);
  const comparison = useMemo(() => getComparison(queryKey), [queryKey]);

  useEffect(() => {
    const nextUrl = new URL(window.location.href);
    nextUrl.searchParams.set("query", queryKey);
    window.history.replaceState({}, "", nextUrl);
  }, [queryKey]);

  const statusText = comparison.mode === "adaptive" ? "Adaptive path" : "Standard fallback";

  return (
    <div className="demo-surface">
      <header className="demo-header">
        <span className="wordmark">Adaptive Intent</span>
        <span className="synthetic-note">Synthetic fixtures</span>
      </header>

      <div className="control-bar">
        <label htmlFor="query-picker">Query</label>
        <select id="query-picker" value={queryKey} onChange={(event) => setQueryKey(event.target.value)}>
          {queries.map((query) => <option value={query.key} key={query.key}>{query.label}</option>)}
        </select>
        <span className={`status status-${comparison.mode}`} role="status" aria-live="polite">
          <span className="status-marker" aria-hidden="true" />
          {statusText}
        </span>
      </div>

      <div className="ranking-grid">
        <section className="ranking-panel standard-panel" aria-labelledby="standard-title">
          <div className="panel-heading">
            <div><span className="panel-label">01</span><h1 id="standard-title">Standard</h1></div>
            <span className="panel-mode">General meaning</span>
          </div>
          <ol className="result-list">
            {comparison.standard.slice(0, 4).map((result) => <ResultRow key={result.id} result={result} list="standard" />)}
          </ol>
        </section>

        <section className="ranking-panel adaptive-panel" aria-labelledby="adaptive-title">
          <div className="panel-heading">
            <div><span className="panel-label">02</span><h2 id="adaptive-title">Adaptive</h2></div>
            <span className="panel-mode">Local evidence</span>
          </div>
          <ol className="result-list">
            {comparison.adaptive.slice(0, 4).map((result) => <ResultRow key={result.id} result={result} list="adaptive" />)}
          </ol>
        </section>
      </div>

      <section className={`evidence-panel evidence-${comparison.mode}`} aria-labelledby="evidence-title">
        <button className="evidence-toggle" type="button" onClick={() => setEvidenceOpen((open) => !open)} aria-expanded={evidenceOpen} aria-controls="evidence-content">
          <span className="evidence-heading"><span className="panel-label">Evidence</span><strong id="evidence-title">{comparison.evidence.eventCount} events · {comparison.evidence.documentCount} documents</strong></span>
          <span className="toggle-icon" aria-hidden="true">{evidenceOpen ? "−" : "+"}</span>
        </button>
        {evidenceOpen && <div id="evidence-content" className="evidence-content">
          <div className="evidence-summary" aria-label="Evidence summary">
            <span><strong>{comparison.evidence.eventCount}</strong> events</span>
            <span><strong>{comparison.evidence.documentCount}</strong> documents</span>
            <span><strong>{comparison.evidence.hasConversion ? "Yes" : "No"}</strong> conversion</span>
          </div>
          <div className="evidence-table-wrap">
            <table>
              <caption className="sr-only">Synthetic evidence by document</caption>
              <thead><tr><th scope="col">Document</th><th scope="col">Events</th><th scope="col">Weight</th><th scope="col">Signals</th></tr></thead>
              <tbody>{comparison.evidence.byDocument.map((row) => <tr key={row.documentId}><th scope="row">{documentTitle(row.documentId)}</th><td>{row.eventCount}</td><td>{row.totalWeight}</td><td>{row.signals}</td></tr>)}</tbody>
            </table>
          </div>
          <p className="evidence-note">{comparison.mode === "adaptive" ? "Evidence qualifies for this demonstration." : "Evidence does not qualify. Standard ranking retained."} <span>Synthetic rule only.</span></p>
        </div>}
      </section>
    </div>
  );
}
