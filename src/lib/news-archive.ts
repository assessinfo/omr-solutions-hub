export const newsMonths = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

/** Publication days use India's time zone, never the visitor's local clock. */
export function publicationDay(value: string | null): string {
  if (!value) return "";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "";
  const parts = new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Kolkata", year: "numeric", month: "2-digit", day: "2-digit" }).formatToParts(date);
  const part = (type: string) => parts.find(p => p.type === type)?.value ?? "";
  return `${part("year")}-${part("month")}-${part("day")}`;
}

/** Historical milestones only have a month: do not assign an invented day. */
export function milestoneMonth(value: string): string {
  const [month, year] = value.split(" ");
  const index = newsMonths.findIndex(m => m.slice(0, 3) === month);
  return index >= 0 && year && /^\d{4}$/.test(year) ? `${year}-${String(index + 1).padStart(2, "0")}` : "";
}

export function newsDateLabel(key: string): string {
  if (!key) return "Date not recorded";
  const [year, month, day] = key.split("-");
  return `${day ? `${Number(day)} ` : ""}${newsMonths[Number(month) - 1]} ${year}`;
}

export function matchesNewsDate(key: string, filters: { year?: string; month?: string; date?: string }): boolean {
  return (!filters.year || key.slice(0, 4) === filters.year)
    && (!filters.month || key.slice(5, 7) === filters.month)
    && (!filters.date || key === filters.date);
}

export function groupNewsByDate<T extends { dateKey: string }>(entries: T[]) {
  const years = new Map<string, Map<string, T[]>>();
  for (const entry of [...entries].sort((a, b) => b.dateKey.localeCompare(a.dateKey))) {
    const year = entry.dateKey.slice(0, 4) || "Undated";
    const month = entry.dateKey.slice(0, 7);
    const months = years.get(year) ?? new Map<string, T[]>();
    months.set(month, [...(months.get(month) ?? []), entry]);
    years.set(year, months);
  }
  return [...years].map(([year, months]) => ({ year, months: [...months].map(([key, items]) => ({ key, label: newsDateLabel(key), items })) }));
}