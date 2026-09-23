export type Vector = readonly number[];

export type SignalType = "click" | "conversion";

export type ProductRecord = {
  id: string;
  title: string;
  description: string;
  category: string;
  vector: Vector;
};

export type QueryEvent = {
  queryKey: string;
  documentId: string;
  signal: SignalType;
  strength: number;
  cohort: string;
};

export type QueryFixture = {
  key: string;
  label: string;
  standardVector: Vector;
  evidenceRule: {
    minimumEvents: number;
    minimumDocuments: number;
    requiresConversion: boolean;
  };
};

export type EvidenceSummary = {
  events: QueryEvent[];
  byDocument: Array<{
    documentId: string;
    eventCount: number;
    totalWeight: number;
    signals: string;
  }>;
  eventCount: number;
  documentCount: number;
  hasConversion: boolean;
  qualifies: boolean;
};

export type RankedResult = ProductRecord & {
  score: number;
  standardRank: number;
  adaptiveRank: number;
  movement: number;
};

export type Comparison = {
  query: QueryFixture;
  evidence: EvidenceSummary;
  standard: RankedResult[];
  adaptive: RankedResult[];
  adaptiveVector: Vector | null;
  mode: "adaptive" | "fallback";
};
