import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { CalendarCheck, ChevronDown, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { company, isOmrSoftwareTool, isPrintingPage, isScannerModel, omrSoftwareMenu, printingMenu, products, solutions } from "@/lib/content";
import { Logo } from "./Logo";
import { BookDemoButton } from "./DemoBooking";
import { WhatsAppIcon } from "./WhatsAppIcon";
import { SiteSearch } from "./SiteSearch";

type NavItem = { label: string; to: string; viewAll?: false; children?: { label: string; to: string; desc?: string; sub?: { label: string; to: string }[] | undefined }[] };


const nav: NavItem[] = [
  {
    label: "Solutions",
    to: "/solutions",
    children: solutions.map((s) => ({ label: s.name, to: `/solutions/${s.slug}`, desc: s.summary })),
  },
  {
    label: "Products",
    to: "/products",
    children: products
      .filter((p) => !isScannerModel(p.slug) && !isOmrSoftwareTool(p.slug) && !isPrintingPage(p.slug))
      .map((p) => ({
        label: p.name,
        to: p.href ?? `/products/${p.slug}`,
        sub: p.slug === "omr-scanners"
          ? products.filter((m) => isScannerModel(m.slug)).map((m) => ({ label: m.name.replace(" Scanner", ""), to: `/products/${m.slug}` }))
          : p.slug === "omr-software"
            ? omrSoftwareMenu.map((t) => ({ label: t.label, to: `/products/${t.slug}` }))
            : undefined,
      }))
      .flatMap((c) => c.to === "/products/omr-software"
        ? [c, { label: "Printing", to: "/products/omr-sheets", sub: printingMenu.map((t) => ({ label: t.label, to: `/products/${t.slug}` })) }]
        : [c]),
  },
  {
    label: "Online Exams",
    to: "/online-exam",
    children: [
      { label: "IS10 overview", to: "/online-exam", desc: "End-to-end digital examinations" },
      { label: "Platform tour", to: "/online-exam/features", desc: "Question bank, exams and results" },
      { label: "Security & proctoring", to: "/online-exam/security", desc: "Browser lockdown and AI invigilation" },
      { label: "Exam centres (CBT)", to: "/online-exam/exam-centres", desc: "Registration, admit cards, local servers" },
      { label: "Plans & pricing", to: "/online-exam/pricing", desc: "Memberships and AI add-ons" },
    ],
  },
  {
    label: "Documents",
    to: "/document-management",
    children: [
      { label: "ISDOX overview", to: "/document-management", desc: "AI-powered document management" },
      { label: "Product tour", to: "/document-management/features", desc: "Dashboard, documents, folders, metadata" },
      { label: "Users & permissions", to: "/document-management/users-roles", desc: "Roles and granular access control" },
      { label: "Security & reliability", to: "/document-management/security", desc: "Encryption, audit trail, backups" },
    ],
  },
  { label: "Clients", to: "/clients" },
  { label: "About", to: "/about", children: [
    { label: "About OMR Solutions", to: "/about", desc: "Our company and experience" },
    { label: "Resellers & Partners", to: "/partners", desc: "Apply to work with OMR Solutions" },
  ] },
  { label: "News", to: "/news" },
  { label: "Careers", to: "/careers" },
];

/** Slim contact strip above the sticky header (desktop), keeping the WhatsApp number visible without crowding the menu. */
export function TopBar() {
  return (
    <div className="hidden border-b bg-secondary lg:block">
      <div className="container-x flex h-9 items-center justify-end gap-6 text-xs font-semibold text-muted-foreground">
        <a href={company.whatsappHref} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 hover:text-foreground">
          <WhatsAppIcon className="size-3.5 text-primary" /> {company.phone}
        </a>
        <a href={`mailto:${company.email}`} className="hover:text-foreground">{company.email}</a>
      </div>
    </div>
  );
}

export function Header() {
  const [open, setOpen] = useState<string | null>(null);
  const [mobile, setMobile] = useState(false);
  const [mobileSub, setMobileSub] = useState<string | null>(null);

  return (
    <header className="sticky top-0 z-50 border-b bg-background/90 backdrop-blur-md">
      <div className="container-x flex h-16 items-center justify-between gap-6 md:h-20 lg:gap-1 xl:gap-3">
        <Link to="/" aria-label="OMR Solutions home" onClick={() => setMobile(false)}>
          <Logo />
        </Link>

        <nav className="hidden items-center lg:flex xl:gap-0.5" aria-label="Main">
          {nav.map((item) =>
            item.children ? (
              <div
                key={item.label}
                className="relative"
                onMouseEnter={() => setOpen(item.label)}
                onMouseLeave={() => setOpen(null)}
              >
                <button
                  type="button"
                  aria-expanded={open === item.label}
                  onClick={() => setOpen(open === item.label ? null : item.label)}
                  onKeyDown={(e) => e.key === "Escape" && setOpen(null)}
                  className="flex items-center gap-0.5 whitespace-nowrap rounded-md px-1 py-2 text-[13px] font-semibold text-foreground/80 transition-colors hover:text-primary xl:gap-1 xl:px-1.5 xl:text-sm"
                >
                  {item.label}
                  <ChevronDown className={`size-3.5 transition-transform xl:size-4 ${open === item.label ? "rotate-180" : ""}`} />
                </button>
                {open === item.label && (
                  <div className="absolute left-1/2 top-full w-[34rem] -translate-x-1/2 pt-3">
                    <div className="grid grid-cols-2 gap-1 rounded-2xl border bg-popover p-3 shadow-lift">
                      {item.children.map((c) =>
                        c.sub ? (
                          <div key={c.to} className="col-span-2 rounded-lg bg-secondary px-3 py-2.5">
                            <Link to={c.to} onClick={() => setOpen(null)} className="block text-sm font-semibold hover:text-primary">
                              {c.label} →
                            </Link>
                            <div className="mt-1.5 flex flex-wrap gap-x-3 gap-y-1">
                              {c.sub.map((m) => (
                                <Link key={m.to} to={m.to} onClick={() => setOpen(null)} className="text-xs text-muted-foreground hover:text-primary">
                                  {m.label}
                                </Link>
                              ))}
                            </div>
                          </div>
                        ) : (
                          <Link
                            key={c.to}
                            to={c.to}
                            onClick={() => setOpen(null)}
                            className="rounded-lg px-3 py-2.5 transition-colors hover:bg-accent"
                          >
                            <span className="block text-sm font-semibold">{c.label}</span>
                            {c.desc && <span className="mt-0.5 block text-xs text-muted-foreground">{c.desc}</span>}
                          </Link>
                        ),
                      )}
                      {item.viewAll !== false && (
                        <Link
                          to={item.to}
                          onClick={() => setOpen(null)}
                          className="col-span-2 mt-1 rounded-lg border-t px-3 pt-3 pb-1 text-sm font-semibold text-primary"
                        >
                          View all {item.label.toLowerCase()} →
                        </Link>
                      )}
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <Link
                key={item.label}
                to={item.to}
                className="whitespace-nowrap rounded-md px-1 py-2 text-[13px] font-semibold text-foreground/80 transition-colors hover:text-primary xl:px-1.5 xl:text-sm"
                activeProps={{ className: "text-primary" }}
              >
                {item.label}
              </Link>
            ),
          )}
        </nav>

        <div className="hidden shrink-0 items-center gap-1.5 lg:flex xl:gap-3">
          <SiteSearch />
          <BookDemoButton variant="outline" aria-label="Book a demo" className="px-3"><CalendarCheck /><span className="hidden xl:inline">Book a demo</span></BookDemoButton>
          <Button asChild>
            <Link to="/get-a-quote">Get a quote</Link>
          </Button>
        </div>

        <div className="flex items-center gap-1 lg:hidden">
        <SiteSearch compact onOpen={() => setMobile(false)} />
        <button
          type="button"
          className="rounded-md p-2"
          aria-label={mobile ? "Close menu" : "Open menu"}
          aria-expanded={mobile}
          onClick={() => setMobile(!mobile)}
        >
          {mobile ? <X className="size-6" /> : <Menu className="size-6" />}
        </button>
        </div>
      </div>

      {mobile && (
        <div className="max-h-[calc(100vh-4rem)] overflow-y-auto border-t bg-background lg:hidden">
          <nav className="container-x flex flex-col py-4" aria-label="Mobile">
            {nav.map((item) => (
              <div key={item.label} className="border-b last:border-0">
                {item.children ? (
                  <>
                    <button
                      type="button"
                      aria-expanded={mobileSub === item.label}
                      onClick={() => setMobileSub(mobileSub === item.label ? null : item.label)}
                      className="flex w-full items-center justify-between py-3.5 text-base font-semibold"
                    >
                      {item.label}
                      <ChevronDown className={`size-5 transition-transform ${mobileSub === item.label ? "rotate-180" : ""}`} />
                    </button>
                    {mobileSub === item.label && (
                      <div className="flex flex-col pb-3 pl-3">
                        {item.children.map((c) => (
                          <div key={c.to}>
                            <Link to={c.to} onClick={() => setMobile(false)} className="block py-2 text-sm text-muted-foreground">
                              {c.label}
                            </Link>
                            {c.sub && (
                              <div className="flex flex-col border-l pl-3">
                                {c.sub.map((m) => (
                                  <Link key={m.to} to={m.to} onClick={() => setMobile(false)} className="py-1.5 text-xs text-muted-foreground">
                                    {m.label}
                                  </Link>
                                ))}
                              </div>
                            )}
                          </div>
                        ))}
                        {item.viewAll !== false && (
                          <Link to={item.to} onClick={() => setMobile(false)} className="py-2 text-sm font-semibold text-primary">
                            View all
                          </Link>
                        )}
                      </div>
                    )}
                  </>
                ) : (
                  <Link to={item.to} onClick={() => setMobile(false)} className="block py-3.5 text-base font-semibold">
                    {item.label}
                  </Link>
                )}
              </div>
            ))}
            <BookDemoButton size="lg" variant="outline" className="mt-4" onClick={() => setMobile(false)} />
            <Button asChild size="lg" className="mt-3">
              <Link to="/get-a-quote" onClick={() => setMobile(false)}>Get a quote</Link>
            </Button>
          </nav>
        </div>
      )}
    </header>
  );
}
