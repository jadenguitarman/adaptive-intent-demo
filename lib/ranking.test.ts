import { describe, expect, it } from "vitest";
import { getComparison } from "./ranking";

describe("adaptive intent demonstration ranking", () => {
  it("qualifies shiraz from enough cross-document evidence", () => {
    const comparison = getComparison("shiraz");
    expect(comparison.evidence.eventCount).toBe(5);
    expect(comparison.evidence.documentCount).toBe(2);
    expect(comparison.evidence.hasConversion).toBe(true);
    expect(comparison.mode).toBe("adaptive");
  });

  it("builds a weighted representation from event strengths", () => {
    const comparison = getComparison("shiraz");
    expect(comparison.adaptiveVector).not.toBeNull();
    expect(comparison.adaptiveVector?.[2]).toBeGreaterThan(comparison.query.standardVector[2]);
  });

  it("uses deterministic ordering and exposes a changed ranking", () => {
    const comparison = getComparison("shiraz");
    expect(comparison.standard[0].id).toBe("shiraz-reserve");
    expect(comparison.adaptive[0].id).toBe("shiraz-flight");
    expect(comparison.adaptive[0].movement).toBeGreaterThan(0);
  });

  it("keeps insufficient running-shoes evidence on the standard path", () => {
    const comparison = getComparison("running-shoes");
    expect(comparison.mode).toBe("fallback");
    expect(comparison.adaptiveVector).toBeNull();
    expect(comparison.adaptive.map((result) => result.id)).toEqual(comparison.standard.map((result) => result.id));
  });
});
