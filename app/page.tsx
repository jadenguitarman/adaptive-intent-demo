import { DemoClient } from "./demo-client";
import { queries } from "@/lib/fixtures";

type PageProps = { searchParams: Promise<{ query?: string }> };

export default async function Page({ searchParams }: PageProps) {
  const params = await searchParams;
  const initialQuery = queries.some((query) => query.key === params.query) ? params.query! : queries[0].key;
  return (
    <main>
      <nav className="site-nav" aria-label="Primary navigation">
        <a className="wordmark" href="#top" aria-label="Adaptive Intent home"><span className="wordmark-mark" aria-hidden="true">◒</span>Adaptive Intent</a>
        <a className="nav-link" href="#method">Read the method <span aria-hidden="true">↘</span></a>
      </nav>
      <article id="top">
        <header className="hero page-shell">
          <div className="hero-copy"><p className="kicker">An inspectable companion demo</p><h1>When a familiar query means something different here.</h1><p className="hero-dek">See how site-specific engagement can complement general language meaning—without hiding the evidence or overstating what it proves.</p></div>
          <div className="hero-note" aria-label="Demo boundary"><span className="note-index">01</span><p>Every record, event, weight, and threshold in this page is synthetic and illustrative.</p></div>
        </header>
        <section className="intro-section page-shell" aria-labelledby="intro-title"><div className="section-number">/ 01</div><div><h2 id="intro-title">Language gives you a starting point. Behavior can add a local accent.</h2><p className="body-copy">“Shiraz” has a broadly understandable meaning. But on a particular catalog, readers may repeatedly use it to find a tasting flight, a host gift, or a bottle. This small model makes that distinction visible: one ranking follows a general query representation, while the other is nudged by a qualified set of synthetic events.</p></div></section>
        <section className="demo-section" id="demo" aria-labelledby="demo-title"><div className="page-shell"><div className="section-heading"><div className="section-number">/ 02</div><div><h2 id="demo-title">Same phrase. Different local signal.</h2><p className="section-lede">Choose an example to inspect the evidence, representation, and resulting order.</p></div></div><DemoClient initialQueryKey={initialQuery} /></div></section>
        <section className="method-section page-shell" id="method" aria-labelledby="method-title"><div className="section-number">/ 03</div><div className="method-content"><h2 id="method-title">The useful part is not the magic. It is the chain of evidence.</h2><div className="method-grid"><div className="method-step"><span>01</span><h3>Start with meaning</h3><p>A fixed synthetic vector represents what a general language understanding might consider related.</p></div><div className="method-step"><span>02</span><h3>Collect a pattern</h3><p>Clicks and conversions are grouped by query and document, then given explicit demonstration weights.</p></div><div className="method-step"><span>03</span><h3>Earn the adaptive path</h3><p>Only a fixture-defined evidence rule can produce the adaptive representation. Otherwise the standard path remains.</p></div></div></div></section>
        <section className="limits-section page-shell" aria-labelledby="limits-title"><div className="limits-mark" aria-hidden="true">∴</div><div><h2 id="limits-title">A model for explanation, not a claim about production.</h2><p className="body-copy">This demo does not reimplement or certify any Algolia product behavior. It does not establish eligibility rules, signal definitions, weighting, batch timing, storage, availability, relevance lift, or causality. Those details belong to current product documentation and a real measurement plan—not to a synthetic article companion.</p><p className="small-note">No credentials. No network calls. No analytics. Just checked-in fixtures and deterministic TypeScript.</p></div></section>
      </article>
      <footer className="site-footer page-shell"><span>Adaptive Intent / synthetic explainer</span><a href="#top">Back to top ↑</a></footer>
    </main>
  );
}
