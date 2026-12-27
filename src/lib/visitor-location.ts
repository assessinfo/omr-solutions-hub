export type VisitorLocation = { countryCode: string | null; country: string | null; city: string | null };

export function normaliseVisitorLocation(country: unknown, city: unknown): VisitorLocation {
  const code = typeof country === "string" ? country.trim().toUpperCase() : "";
  let name: string | undefined;
  if (/^[A-Z]{2}$/.test(code) && !["XX", "T1", "ZZ"].includes(code)) {
    try { name = new Intl.DisplayNames(["en"], { type: "region", fallback: "none" }).of(code); } catch { /* Unknown location stays generic. */ }
  }
  if (!name) return { countryCode: null, country: null, city: null };
  const cleanCity = typeof city === "string" ? city.trim() : "";
  return { countryCode: code, country: name, city: code === "IN" && cleanCity.length <= 80 && /^[\p{L}\p{M} .'-]+$/u.test(cleanCity) ? cleanCity : null };
}

export function welcomeLocation(location: VisitorLocation): string | null {
  return location.countryCode === "IN" ? location.city ?? "India" : location.country;
}

export function welcomeMapUrl(location: VisitorLocation): string | null {
  if (!location.country) return null;
  const city = location.countryCode === "IN" ? location.city : null;
  const query = city ? `${city}, India` : location.country;
  return `https://www.google.com/maps?q=${encodeURIComponent(query)}&output=embed&z=${city ? 10 : 5}`;
}

export function welcomeFlagUrl(location: VisitorLocation): string | null {
  return location.countryCode ? `https://flagcdn.com/w160/${location.countryCode.toLowerCase()}.png` : null;
}

export function shouldShowLocationWelcome(search: string): boolean {
  const params = new URLSearchParams(search);
  return params.get("demo") !== "open" && params.get("chat") !== "open" && !params.has("gclid");
}