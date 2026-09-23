import type { ProductRecord, QueryEvent, QueryFixture } from "./types";

export const products: ProductRecord[] = [
  { id: "shiraz-reserve", title: "2019 Barossa Shiraz Reserve", description: "A structured Australian red with blackberry, spice, and a long finish.", category: "Wine", vector: [0.96, 0.90, 0.10, 0.20] },
  { id: "shiraz-flight", title: "Barossa Shiraz Tasting Flight", description: "Three small pours that let a curious drinker compare regional styles.", category: "Tasting experience", vector: [0.75, 0.72, 0.65, 0.10] },
  { id: "shiraz-case", title: "Everyday Shiraz Case", description: "A twelve-bottle case built for casual dinners and generous pours.", category: "Wine", vector: [0.88, 0.82, 0.12, 0.25] },
  { id: "stemless-glasses", title: "Hand-blown Stemless Glasses", description: "A pair of glasses shaped for fuller reds and weeknight tables.", category: "Glassware", vector: [0.10, 0.15, 0.78, 0.12] },
  { id: "wine-gift-box", title: "Red Wine Host Gift Box", description: "A bottle, tasting notes, and dark chocolate packed for a dinner invitation.", category: "Gifts", vector: [0.42, 0.35, 0.50, 0.80] },
  { id: "gift-card", title: "Open Table Gift Card", description: "A flexible digital gift for someone who would rather choose their own bottle.", category: "Gifts", vector: [0.08, 0.10, 0.35, 0.98] },
  { id: "picnic-kit", title: "Cellar Picnic Kit", description: "A corkscrew, blanket, and insulated tote for an afternoon outside.", category: "Gifts", vector: [0.18, 0.14, 0.78, 0.76] },
  { id: "running-shoes", title: "Daily Road Running Shoes", description: "A neutral trainer with a stable ride for everyday pavement miles.", category: "Running", vector: [0.05, 0.18, 0.92, 0.28] },
  { id: "trail-shoes", title: "Gravel Trail Running Shoes", description: "A grippy outsole and protective upper for mixed surfaces.", category: "Running", vector: [0.04, 0.25, 0.88, 0.34] },
  { id: "running-socks", title: "Merino Running Socks", description: "Lightweight socks with a close fit for long training days.", category: "Running", vector: [0.02, 0.12, 0.62, 0.18] },
  { id: "gift-basket", title: "Local Pantry Gift Basket", description: "Small-batch preserves, crackers, and jam assembled for sharing.", category: "Gifts", vector: [0.18, 0.20, 0.60, 0.92] },
];

export const queries: QueryFixture[] = [
  { key: "shiraz", label: "shiraz", standardVector: [0.90, 0.80, 0.10, 0.10], evidenceRule: { minimumEvents: 3, minimumDocuments: 2, requiresConversion: true } },
  { key: "gifts", label: "gifts", standardVector: [0.18, 0.20, 0.50, 0.88], evidenceRule: { minimumEvents: 3, minimumDocuments: 2, requiresConversion: true } },
  { key: "running-shoes", label: "running shoes", standardVector: [0.04, 0.20, 0.90, 0.30], evidenceRule: { minimumEvents: 3, minimumDocuments: 2, requiresConversion: true } },
];

export const queryEvents: QueryEvent[] = [
  { queryKey: "shiraz", documentId: "shiraz-flight", signal: "click", strength: 1, cohort: "week 1" },
  { queryKey: "shiraz", documentId: "shiraz-flight", signal: "click", strength: 1, cohort: "week 2" },
  { queryKey: "shiraz", documentId: "stemless-glasses", signal: "conversion", strength: 3, cohort: "week 2" },
  { queryKey: "shiraz", documentId: "stemless-glasses", signal: "click", strength: 1, cohort: "week 3" },
  { queryKey: "shiraz", documentId: "shiraz-flight", signal: "conversion", strength: 3, cohort: "week 3" },
  { queryKey: "gifts", documentId: "gift-basket", signal: "click", strength: 1, cohort: "week 1" },
  { queryKey: "gifts", documentId: "gift-basket", signal: "conversion", strength: 3, cohort: "week 2" },
  { queryKey: "gifts", documentId: "wine-gift-box", signal: "click", strength: 1, cohort: "week 2" },
  { queryKey: "gifts", documentId: "wine-gift-box", signal: "click", strength: 1, cohort: "week 3" },
  { queryKey: "running-shoes", documentId: "running-shoes", signal: "click", strength: 1, cohort: "week 3" },
  { queryKey: "running-shoes", documentId: "trail-shoes", signal: "click", strength: 1, cohort: "week 3" },
];

export function getQuery(key: string): QueryFixture {
  return queries.find((query) => query.key === key) ?? queries[0];
}
