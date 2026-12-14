import { createFileRoute, Link, notFound, redirect } from "@tanstack/react-router";
import { DetailView, PageHero, SectionHead, seo } from "@/components/site/Blocks";
import { products } from "@/lib/content";
import { SITE_URL } from "@/lib/site";
import { RemarkHero, RemarkResources } from "@/components/site/RemarkOffice";
import { SheetPrintingMedia } from "@/components/site/SheetPrinting";
import { OnScreenMarkingDetails } from "@/components/site/OnScreenMarking";

export const Route = createFileRoute("/products/$slug")({
  staticData: { sitemap: true },
  loader: ({ params }) => {
    const page = products.find((p) => p.slug === params.slug);
    if (!page) throw notFound();
    if (page.slug === "document-management") throw redirect({ to: "/document-management", statusCode: 301 });
    return page;
  },
  head: ({ loaderData, params }) => {
    if (!loaderData) return { meta: [{ title: "Product not found | OMR Solutions" }, { name: "robots", content: "noindex" }] };
    const base = seo(loaderData.seoTitle, loaderData.seoDescription, `/products/${params.slug}`, "product");
    return {
      ...base,
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Products", item: `${SITE_URL}/products` },
              { "@type": "ListItem", position: 2, name: loaderData.name, item: `${SITE_URL}/products/${params.slug}` },
            ],
          }),
        },
      ],
    };
  },
  component: ProductPage,
});

function ProductPage() {
  const page = Route.useLoaderData();
  if (page.slug === "omr-scanners") {
    const models = products.filter((p) => /^sr\d/.test(p.slug));
    return (
      <DetailView
        page={page}
        related={[]}
        afterHero={
          <section className="container-x pt-14">
            <h2 className="text-2xl font-bold">Sekonic OMR scanner models</h2>
            <p className="mt-2 max-w-2xl text-muted-foreground">Pick a model to see its full specifications, brochure and photos.</p>
            <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
              {models.map((m) => (
                <Link key={m.slug} to="/products/$slug" params={{ slug: m.slug }} className="group flex flex-col rounded-2xl border bg-card p-4 shadow-card transition-shadow hover:shadow-lift">
                  <img src={m.image} alt={m.imageAlt ?? m.name} loading="lazy" className="aspect-[4/3] w-full rounded-xl bg-secondary object-contain p-2 transition-transform duration-300 group-hover:scale-105" />
                  <h3 className="mt-3 font-semibold group-hover:text-primary">{m.name}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">{m.summary}</p>
                </Link>
              ))}
            </div>
          </section>
        }
      />
    );
  }
  const related = products
    .filter((p) => !p.href)
    .filter((p) => page.slug === "omr-sheets"
      ? ["omr-form-design", "omr-scanners", "omr-software"].includes(p.slug)
      : p.slug !== page.slug && p.group === page.group)
    .slice(0, 3)
    .map((p) => ({ label: p.name, to: `/products/${p.slug}`, summary: p.summary }));
  if (page.slug === "omr-sheets") {
    return <DetailView page={page} related={related} afterHero={<SheetPrintingMedia />} />;
  }
  if (page.slug === "mark-on-screen") {
    return <DetailView page={page} related={related} afterHero={<OnScreenMarkingDetails />} />;
  }
  if (page.slug === "inomr") {
    return (
      <DetailView
        page={page}
        related={related}
        hero={<PageHero eyebrow="OMR Software · INOMR" title={page.title} intro={page.intro} />}
        afterHero={
          <section className="container-x pt-14" aria-labelledby="inomr-packages">
            <div id="inomr-packages">
              <SectionHead eyebrow="Packages" title="INOMR packages" intro="Compare the available plans and their included features. Package details are supplied directly by INOMR." />
            </div>
            <div className="mt-8 rounded-2xl border bg-card p-2 shadow-card sm:p-4">
              <iframe
                src="https://inomr.com/embed/zA1A1vwcM3nLN1-uM4HZ8e0z7vmLktD7Uub96YmM5Hg"
                title="IN OMR packages"
                loading="lazy"
                style={{ width: "100%", maxWidth: 960, height: 620, border: 0 }}
                className="mx-auto block"
              />
            </div>
          </section>
        }
      />
    );
  }
  return <DetailView page={page} related={related} {...(page.slug === "remark-office-omr" ? { hero: <RemarkHero page={page} />, afterHero: <RemarkResources /> } : {})} />;
}
