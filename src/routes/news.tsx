import { createFileRoute, Link } from "@tanstack/react-router";
import { CtaBand, PageHero, seo } from "@/components/site/Blocks";
import { CompanyUpdates } from "@/components/site/CompanyUpdates";
import { news } from "@/lib/content";
import { blogQuery } from "@/lib/blog";
import { useSuspenseQuery } from "@tanstack/react-query";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { groupNewsByDate, matchesNewsDate, milestoneMonth, newsDateLabel, newsMonths, publicationDay } from "@/lib/news-archive";

export const Route = createFileRoute("/news")({
  staticData: { sitemap: true },
  validateSearch: (search: Record<string, unknown>): { year?: string; month?: string; date?: string } => ({
    ...(typeof search["year"] === "string" && /^\d{4}$/.test(search["year"]) ? { year: search["year"] } : {}),
    ...(typeof search["month"] === "string" && /^(0[1-9]|1[0-2])$/.test(search["month"]) ? { month: search["month"] } : {}),
    ...(typeof search["date"] === "string" && /^\d{4}-\d{2}-\d{2}$/.test(search["date"]) ? { date: search["date"] } : {}),
  }),
  loader: ({ context }) => context.queryClient.ensureQueryData(blogQuery),
  head: () => {
    const base = seo(
      "News & Milestones | OMR Solutions",
      "Product launches, exhibitions and partnerships from OMR Solutions — from Asia IT Expo to GESS Dubai and the Vision OMR launch.",
      "/news",
    );
    return {
      ...base,
      links: [
        ...base.links,
        { rel: "alternate", type: "application/rss+xml", title: "OMR Solutions — News & Articles", href: "/api/public/rss.xml" },
      ],
    };
  },
  component: News,
});

function News() {
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);
  const { data: posts } = useSuspenseQuery(blogQuery);
  const filters = Route.useSearch();
  const navigate = Route.useNavigate();
  const entries = [
    ...posts.map(post => ({ id: post.slug, dateKey: publicationDay(post.published_at), post, milestone: null })),
    ...news.map(milestone => ({ id: milestone.title, dateKey: milestoneMonth(milestone.date), post: null, milestone })),
  ];
  const years = [...new Set(entries.map(e => e.dateKey.slice(0, 4)).filter(Boolean))].sort().reverse();
  const filtered = entries.filter(e => matchesNewsDate(e.dateKey, filters));
  const groups = groupNewsByDate(filtered);
  const hasFilters = Boolean(filters.year || filters.month || filters.date);
  return (
    <>
      <PageHero eyebrow="Press & media" title="Milestones along the way" intro="Launches, exhibitions and partnerships from our archive.">
        <span className="flex flex-wrap gap-6">
          <Link to="/case-studies" className="font-semibold text-primary">Read our case studies →</Link>
          <a href="/api/public/rss.xml" className="font-semibold text-primary">Subscribe via RSS →</a>
        </span>
      </PageHero>
      <CompanyUpdates compact />
      <section className="container-x py-16" aria-label="News archive">
        <h2 className="text-3xl font-semibold">News archive</h2>
        <p className="mt-3 text-muted-foreground">Browse articles and milestones by year, month or a specific date. Article dates are publication dates in India; historical milestones retain their recorded month.</p>
        <div className="mt-8 grid items-end gap-4 rounded-2xl border bg-card p-5 sm:grid-cols-2 lg:grid-cols-4">
          <div className="min-w-0 space-y-2"><Label htmlFor="news-year">Year</Label>
            <select id="news-year" disabled={!ready} className="h-9 w-full rounded-md border border-input bg-background px-3 text-sm" value={filters.year ?? "all"} onChange={event => { const value = event.target.value; void navigate({ search: { ...(value !== "all" ? { year: value } : {}), ...(filters.month ? { month: filters.month } : {}) }, resetScroll: false }); }}>
              <option value="all">All years</option>{years.map(year => <option key={year} value={year}>{year}</option>)}
            </select>
          </div>
          <div className="min-w-0 space-y-2"><Label htmlFor="news-month">Month</Label>
            <select id="news-month" disabled={!ready} className="h-9 w-full rounded-md border border-input bg-background px-3 text-sm" value={filters.month ?? "all"} onChange={event => { const value = event.target.value; void navigate({ search: { ...(filters.year ? { year: filters.year } : {}), ...(value !== "all" ? { month: value } : {}) }, resetScroll: false }); }}>
              <option value="all">All months</option>{newsMonths.map((month, index) => <option key={month} value={String(index + 1).padStart(2, "0")}>{month}</option>)}
            </select>
          </div>
          <div className="min-w-0 space-y-2"><Label htmlFor="news-date">Specific date</Label><Input id="news-date" disabled={!ready} type="date" value={filters.date ?? ""} onChange={event => {
            const date = event.target.value;
            void navigate({ search: date ? { year: date.slice(0, 4), month: date.slice(5, 7), date } : { ...(filters.year ? { year: filters.year } : {}), ...(filters.month ? { month: filters.month } : {}) }, resetScroll: false });
          }} /></div>
          <Button variant="outline" disabled={!ready || !hasFilters} onClick={() => void navigate({ search: {}, resetScroll: false })}>Clear filters</Button>
        </div>
        <p role="status" className="mt-5 text-sm text-muted-foreground">{filtered.length} {filtered.length === 1 ? "entry" : "entries"}{hasFilters ? " matching your selection" : " in the archive"}</p>
        {groups.length === 0 && <div className="mt-8 rounded-2xl border border-dashed p-10 text-center"><h3 className="text-xl font-semibold">No news for this selection</h3><p className="mt-2 text-muted-foreground">Choose another date or clear the filters to see all news.</p></div>}
        {groups.map(group => <div key={group.year} className="mt-12">
          <h2 className="border-b pb-4 text-3xl font-semibold text-primary">{group.year}</h2>
          {group.months.map(month => <div key={month.key} className="mt-8">
            <h3 className="mb-5 text-xl font-semibold">{month.label} <span className="ml-2 text-sm font-normal text-muted-foreground">({month.items.length})</span></h3>
            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {month.items.map(entry => entry.post ? <Link key={entry.id} to="/blog/$slug" params={{ slug: entry.post.slug }} className="overflow-hidden rounded-lg border bg-card">
                {entry.post.featured_image && <img src={entry.post.featured_image} alt={entry.post.title} loading="lazy" className="aspect-video w-full object-cover" />}
                <div className="p-6"><time dateTime={entry.dateKey} className="text-sm font-semibold text-muted-foreground">{newsDateLabel(entry.dateKey)}</time><h4 className="mt-3 text-xl font-semibold">{entry.post.title}</h4><p className="mt-3 text-muted-foreground">{entry.post.excerpt}</p><span className="mt-5 inline-block font-semibold text-primary">Read article →</span></div>
              </Link> : entry.milestone && <div key={entry.id} className="rounded-lg border bg-card p-6 shadow-card">
                <div className="flex flex-wrap items-center gap-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground"><span className="rounded-full bg-accent px-2.5 py-1 text-accent-foreground">{entry.milestone.tag}</span><time dateTime={entry.dateKey}>{newsDateLabel(entry.dateKey)}</time><span>·</span><span>{entry.milestone.place}</span></div>
                <h4 className="mt-3 text-xl font-semibold">{entry.milestone.title}</h4><p className="mt-2 text-muted-foreground">{entry.milestone.text}</p>
              </div>)}
            </div>
          </div>)}
        </div>)}
      </section>
      <CtaBand />
    </>
  );
}
