import { describe, expect, it } from "vitest";
import { normaliseVisitorLocation, shouldShowLocationWelcome, welcomeLocation } from "@/lib/visitor-location";

describe("Visitor location welcome", () => {
  it("welcomes international visitors using country, not city", () => {
    const location = normaliseVisitorLocation("GB", "London");
    expect(welcomeLocation(location)).toBe("United Kingdom");
    expect(location.city).toBeNull();
  });
  it("welcomes visitors in India using their available city", () => {
    expect(welcomeLocation(normaliseVisitorLocation("IN", "Mumbai"))).toBe("Mumbai");
  });
  it("falls back to India without inventing a city", () => {
    expect(welcomeLocation(normaliseVisitorLocation("IN", null))).toBe("India");
    expect(welcomeLocation(normaliseVisitorLocation("IN", "<script>"))).toBe("India");
  });
  it("uses a generic welcome when the country cannot be determined", () => {
    for (const code of [null, "XX", "ZZ", "T1", "invalid"]) expect(welcomeLocation(normaliseVisitorLocation(code, "Mumbai"))).toBeNull();
  });
  it("does not interrupt campaign chat or email demo pop-ups", () => {
    expect(shouldShowLocationWelcome("?demo=open")).toBe(false);
    expect(shouldShowLocationWelcome("?chat=open")).toBe(false);
    expect(shouldShowLocationWelcome("?gclid=test")).toBe(false);
    expect(shouldShowLocationWelcome("?utm_source=email")).toBe(true);
  });
});