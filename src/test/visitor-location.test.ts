import { describe, expect, it } from "vitest";
import { normaliseVisitorLocation, shouldShowLocationWelcome, welcomeLocation, welcomeMapUrl, welcomeFlagUrl } from "@/lib/visitor-location";

describe("Visitor location welcome", () => {
  it("shows the international country map and its flag", () => {
    const location = normaliseVisitorLocation("GB", "London");
    expect(welcomeMapUrl(location)).toBe("https://www.google.com/maps?q=United%20Kingdom&output=embed&z=5");
    expect(welcomeFlagUrl(location)).toBe("https://flagcdn.com/w160/gb.png");
  });
  it("centres Indian maps on the city, or India when the city is missing", () => {
    expect(welcomeMapUrl(normaliseVisitorLocation("IN", "Mumbai"))).toBe("https://www.google.com/maps?q=Mumbai%2C%20India&output=embed&z=10");
    expect(welcomeMapUrl(normaliseVisitorLocation("IN", null))).toBe("https://www.google.com/maps?q=India&output=embed&z=5");
  });
  it("does not invent a map or flag for unknown locations", () => {
    const location = normaliseVisitorLocation(null, null);
    expect(welcomeMapUrl(location)).toBeNull();
    expect(welcomeFlagUrl(location)).toBeNull();
  });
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