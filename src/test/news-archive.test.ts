import { describe, expect, it } from "vitest";
import { groupNewsByDate, matchesNewsDate, milestoneMonth, publicationDay } from "@/lib/news-archive";

describe("News date classification", () => {
  it("groups news by year and month, newest dates first", () => {
    const groups = groupNewsByDate([{ dateKey: "2025-12-02" }, { dateKey: "2026-01-01" }, { dateKey: "2026-12-22" }, { dateKey: "2026-12-26" }]);
    expect(groups.map(g => g.year)).toEqual(["2026", "2025"]);
    expect(groups[0]?.months.map(m => m.label)).toEqual(["December 2026", "January 2026"]);
    expect(groups[0]?.months[0]?.items.map(i => i.dateKey)).toEqual(["2026-12-26", "2026-12-22"]);
  });
  it("filters by year", () => {
    expect(matchesNewsDate("2026-12-22", { year: "2026" })).toBe(true);
    expect(matchesNewsDate("2025-12-22", { year: "2026" })).toBe(false);
  });
  it("filters by month within a selected year", () => {
    expect(matchesNewsDate("2026-12-22", { year: "2026", month: "12" })).toBe(true);
    expect(matchesNewsDate("2026-11-22", { year: "2026", month: "12" })).toBe(false);
  });
  it("filters by an exact day without including month-only milestones", () => {
    expect(matchesNewsDate("2026-12-22", { date: "2026-12-22" })).toBe(true);
    expect(matchesNewsDate("2026-12-23", { date: "2026-12-22" })).toBe(false);
    expect(matchesNewsDate("2026-12", { date: "2026-12-22" })).toBe(false);
  });
  it("preserves month-only historical dates", () => {
    expect(milestoneMonth("Mar 2009")).toBe("2009-03");
    expect(milestoneMonth("Unknown")).toBe("");
  });
  it("uses Indian publication days consistently across midnight", () => {
    expect(publicationDay("2026-12-21T20:00:00Z")).toBe("2026-12-22");
    expect(publicationDay(null)).toBe("");
    expect(publicationDay("invalid")).toBe("");
  });
  it("clearing filters restores all dates including undated items", () => {
    expect(matchesNewsDate("2009-03", {})).toBe(true);
    expect(matchesNewsDate("", {})).toBe(true);
  });
});