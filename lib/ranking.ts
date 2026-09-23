import { getQuery, products, queryEvents } from "./fixtures";
import type { Comparison, EvidenceSummary, ProductRecord, QueryEvent, QueryFixture, Vector } from "./types";

export function dotProduct(left: Vector, right: Vector): number {
  return left.reduce((total, value, index) => total + value * (right[index] ?? 0), 0);
}

export function aggregateEvidence(queryKey: string, events: QueryEvent[] = queryEvents): EvidenceSummary {
  const query = getQuery(queryKey);
  const matchingEvents = events.filter((event) => event.queryKey === query.key);
  const grouped = new Map<string, { eventCount: number; totalWeight: number; signals: string[] }>();

  for (const event of matchingEvents) {
    const current = grouped.get(event.documentId) ?? { eventCount: 0, totalWeight: 0, signals: [] };
    current.eventCount += 1;
    current.totalWeight += event.strength;
    current.signals.push(event.signal);
    grouped.set(event.documentId, current);
  }

  const byDocument = [...grouped.entries()]
    .map(([documentId, value]) => ({ documentId, ...value, signals: value.signals.join(" + ") }))
    .sort((left, right) => right.totalWeight - left.totalWeight || left.documentId.localeCompare(right.documentId));
  const hasConversion = matchingEvents.some((event) => event.signal === "conversion");
  const qualifies = matchingEvents.length >= query.evidenceRule.minimumEvents && grouped.size >= query.evidenceRule.minimumDocuments && (!query.evidenceRule.requiresConversion || hasConversion);

  return { events: matchingEvents, byDocument, eventCount: matchingEvents.length, documentCount: grouped.size, hasConversion, qualifies };
}

export function buildAdaptiveVector(evidence: EvidenceSummary, documents: ProductRecord[] = products): Vector | null {
  if (!evidence.qualifies || evidence.events.length === 0) return null;
  const byId = new Map(documents.map((document) => [document.id, document]));
  const dimensions = documents[0]?.vector.length ?? 0;
  const sums = Array.from({ length: dimensions }, () => 0);
  let totalWeight = 0;
  for (const event of evidence.events) {
    const document = byId.get(event.documentId);
    if (!document) continue;
    totalWeight += event.strength;
    document.vector.forEach((value, index) => { sums[index] += value * event.strength; });
  }
  return totalWeight === 0 ? null : sums.map((value) => value / totalWeight);
}

export function rankDocuments(vector: Vector, documents: ProductRecord[] = products) {
  return documents.map((document) => ({ document, score: dotProduct(vector, document.vector) })).sort((left, right) => right.score - left.score || left.document.id.localeCompare(right.document.id));
}

export function compareQuery(query: QueryFixture, documents: ProductRecord[] = products, events: QueryEvent[] = queryEvents): Comparison {
  const evidence = aggregateEvidence(query.key, events);
  const adaptiveVector = buildAdaptiveVector(evidence, documents);
  const standardRanking = rankDocuments(query.standardVector, documents);
  const adaptiveRanking = rankDocuments(adaptiveVector ?? query.standardVector, documents);
  const standardRanks = new Map(standardRanking.map(({ document }, index) => [document.id, index + 1]));
  const withMovement = adaptiveRanking.map(({ document, score }, index) => ({ ...document, score, standardRank: standardRanks.get(document.id) ?? index + 1, adaptiveRank: index + 1, movement: (standardRanks.get(document.id) ?? index + 1) - (index + 1) }));
  const standard = standardRanking.map(({ document, score }, index) => {
    const adaptive = withMovement.find((result) => result.id === document.id);
    return { ...document, score, standardRank: index + 1, adaptiveRank: adaptive?.adaptiveRank ?? index + 1, movement: adaptive?.movement ?? 0 };
  });
  return { query, evidence, standard, adaptive: withMovement, adaptiveVector, mode: evidence.qualifies ? "adaptive" : "fallback" };
}

export function getComparison(queryKey: string): Comparison {
  return compareQuery(getQuery(queryKey));
}
