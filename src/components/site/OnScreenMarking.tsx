import { Check, ChevronRight } from "lucide-react";
import markingScreen from "@/assets/osm/marking-screen.jpg.asset.json";
import annotated from "@/assets/osm/annotated-script.jpg.asset.json";
import adminDashboard from "@/assets/osm/admin-dashboard.png.asset.json";
import bookletTracking from "@/assets/osm/booklet-tracking.png.asset.json";
import scanningQueue from "@/assets/osm/scanning-job-queue.png.asset.json";
import processFlow from "@/assets/osm/process-flow.png.asset.json";
import { BrochureDownloadButton } from "./BrochureRequest";
import { BookDemoButton } from "./DemoBooking";


const steps = [
  { title: "Scan", text: "Booklets are barcoded, scanned and quality-checked." },
  { title: "Configure", text: "Template, schema, classes and subjects are set once." },
  { title: "Evaluate", text: "Marks are awarded on screen, question by question." },
  { title: "Review & publish", text: "Verified marks become results and reports." },
];

const built = [
  ["Schema rule engine", "Marks, time limits, pages and compulsory questions per subject."],
  ["Question beside answer", "Model answers are one click away while marking."],
  ["Full annotation toolkit", "Tick, pen colours, comments, zoom, rotate and blank-page stamps."],
  ["Masked identity", "Student details are hidden and scripts are allocated at random."],
  ["Auto or manual allocation", "Balanced workloads with live task monitoring."],
  ["Centre, home or both", "Evaluators work wherever the university allows."],
  ["Draft auto-save", "No work is lost to a power cut or system failure."],
  ["Daily MIS", "Progress and marking analytics every day."],
] as const;

const levels = [
  { level: "Level 1", role: "Evaluator", text: "Marks each booklet by the schema and submits." },
  { level: "Level 2", role: "Reviewer", text: "Verifies marks and rolls back errors for re-evaluation." },
  { level: "Level 3", role: "Principal", text: "Takes the final decision on booklets escalated by reviewers." },
];

const security = [
  { title: "Access control", items: ["Five roles, each seeing only its own work", "Single login, single instance per evaluator", "OTP-based login", "Evaluators never reach the central server"] },
  { title: "Data protection", items: ["Scripts stay on the local server, never on evaluator PCs", "Sensitive fields and file names are encrypted", "HTTPS for all data in transit"] },
  { title: "Hardening", items: ["Protected against CSRF, XSS and DoS", "Secured web API and safe CSV exports", "CERT-In and STQC compliant"] },
];

const delivered = [
  ["Checked answer books", "as PDF, with every mark and annotation"],
  ["Excel / CSV reports", "for results, MIS and analytics"],
  ["Full database backup", "handed over after evaluation"],
] as const;

const screens = [
  { src: adminDashboard.url, w: 1026, h: 479, title: "Admin dashboard", alt: "Admin dashboard of the On-Screen Marking System showing counts of users, tasks, classes and subjects with analytics charts", text: "Users, tasks, classes and subjects in one view, with charts of evaluation progress." },
  { src: bookletTracking.url, w: 1915, h: 796, title: "Booklet tracking", alt: "Booklets screen listing each subject with scanned, allocated, evaluated and pending counts", text: "Every subject shows how many booklets are scanned, allocated, evaluated and still pending." },
  { src: scanningQueue.url, w: 1171, h: 789, title: "Scanning job queue", alt: "Optic View job queue showing a scanning job with live scanned, completed and error counts", text: "Scanning jobs run in Optic View with live scanned, completed and error counts." },
  { src: processFlow.url, w: 1580, h: 1297, title: "How answer books flow", alt: "Diagram of answer books moving from the university to barcoding, scanning and quality check, then to segregated storage, the central server and evaluation centres", text: "From the university to barcoding, scanning and quality check, then on to evaluation centres over the network." },
];

const specs = [
  { label: "Platform", value: "Python · React", note: "White-labelled, open source" },
  { label: "Hosting", value: "Cloud or campus", note: "Windows or Linux clients" },
  { label: "Minimum server", value: "2 cores · 4 GB RAM", note: "20 GB SSD, Ubuntu 20.04" },
  { label: "Support", value: "Set-up to results", note: "Training and on-call help" },
];

const terms = [
  ["On-Screen Marking (OSM)", "Evaluators mark scanned answer books on a computer instead of on paper. It is also called onscreen evaluation or digital marking, and every mark is recorded question by question."],
  ["Digital Evaluation System", "The complete workflow in one system: scanning, set-up of subjects and marking schemes, allocation to evaluators, marking, review and the final result reports."],
  ["Descriptive answer booklet scanning", "Handwritten answer booklets are barcoded, scanned and quality-checked, so long answers and diagrams stay sharp on screen and the paper never has to travel."],
  ["Onscreen marking software", "The software evaluators use: a schema rule engine, a full annotation toolkit, masked student identity and three-level review, hosted on the cloud or on campus."],
] as const;

const universities = [
  "Anna University", "Panjab University", "Punjabi University, Patiala", "Kurukshetra University", "Madras University",
  "CCS University, Meerut", "Bundelkhand University, Jhansi", "SNDT University, Mumbai", "Amity University, Mumbai", "HBSU, Mumbai", "IITM",
];

export function OnScreenMarkingDetails() {
  return (
    <>
      <section className="container-x pt-16">
        <span className="eyebrow">The product</span>
        <h2 className="mt-4 max-w-3xl text-3xl font-bold leading-tight md:text-4xl">From answer book to result, without moving paper</h2>
        <p className="mt-4 max-w-3xl text-lg leading-relaxed text-muted-foreground">
          Answer books are scanned once. Evaluators then mark them on screen, at a centre or from home, guided by the
          rules your university sets for every subject.
        </p>
        <BrochureDownloadButton brochure="on-screen-marking" title="On-Screen Marking System brochure" variant="outline" className="mt-6" />
        <ol className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((s, i) => (
            <li key={s.title} className="rounded-2xl border bg-card p-6 shadow-card">
              <span className="flex size-8 items-center justify-center rounded-full bg-primary font-display text-sm font-bold text-primary-foreground">{i + 1}</span>
              <h3 className="mt-4 text-lg font-semibold">{s.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{s.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="container-x pt-16">
        <div className="grid gap-5 md:grid-cols-2">
          <figure className="overflow-hidden rounded-2xl border bg-card shadow-card">
            <img src={markingScreen.url} alt="Marking screen showing a handwritten answer with a diagram and the question-wise marks panel alongside" width={1330} height={650} loading="lazy" className="aspect-[2/1] w-full object-cover" />
            <figcaption className="border-t px-4 py-3 text-sm text-muted-foreground">Handwriting and diagrams stay sharp on screen, with question-wise marks alongside.</figcaption>
          </figure>
          <figure className="overflow-hidden rounded-2xl border bg-card shadow-card">
            <img src={annotated.url} alt="Scanned answer page with a red tick annotation and the annotation toolbar above it" width={942} height={550} loading="lazy" className="aspect-[2/1] w-full object-cover" />
            <figcaption className="border-t px-4 py-3 text-sm text-muted-foreground">Ticks, comments and other annotations are saved on the checked answer book.</figcaption>
          </figure>
        </div>
      </section>

      <section className="container-x pt-16">
        <h2 className="text-2xl font-bold md:text-3xl">Watch answer books being scanned for on-screen marking</h2>
        <p className="mt-2 max-w-2xl text-muted-foreground">A short video of answer books being scanned at speed, the first step before evaluators mark them on screen.</p>
        <div className="mt-6 aspect-video max-w-4xl overflow-hidden rounded-2xl border shadow-card">
          <iframe
            className="size-full"
            src="https://www.youtube-nocookie.com/embed/DCztKy98rXU"
            title="Answer book scanning for on-screen marking video"
            loading="lazy"
            allow="accelerometer; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        </div>
      </section>

      <section className="container-x pt-16">
        <h2 className="text-2xl font-bold md:text-3xl">Inside the system</h2>
        <p className="mt-2 max-w-2xl text-muted-foreground">Screens from the live product, as your administrators and scanning team see them.</p>
        <div className="mt-6 grid gap-5 md:grid-cols-2">
          {screens.map((sc) => (
            <figure key={sc.title} className="overflow-hidden rounded-2xl border bg-card shadow-card">
              <a href={sc.src} target="_blank" rel="noopener" className="block bg-white">
                <img src={sc.src} alt={sc.alt} width={sc.w} height={sc.h} loading="lazy" className={`w-full object-contain p-2 ${sc.w / sc.h > 1.8 ? "aspect-[2/1]" : "aspect-[3/2]"}`} />
              </a>
              <figcaption className="border-t px-4 py-3 text-sm text-muted-foreground">
                <span className="font-semibold text-foreground">{sc.title}.</span> {sc.text}
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section className="container-x pt-16">
        <h2 className="text-2xl font-bold md:text-3xl">Built around how universities evaluate</h2>
        <ul className="mt-8 grid gap-x-10 gap-y-5 md:grid-cols-2">
          {built.map(([title, text]) => (
            <li key={title} className="flex gap-3">
              <Check className="mt-1 size-5 shrink-0 text-primary" />
              <p className="leading-relaxed"><strong className="font-semibold">{title}.</strong> <span className="text-muted-foreground">{text}</span></p>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-16 border-y bg-secondary">
        <div className="container-x py-16">
          <span className="eyebrow">Quality & security</span>
          <h2 className="mt-4 max-w-3xl text-3xl font-bold leading-tight md:text-4xl">Every mark checked. Every booklet protected.</h2>
          <p className="mt-4 max-w-3xl text-lg leading-relaxed text-muted-foreground">
            Results come only from reviewer-verified marks, with a complete audit trail for Right to Information requests.
          </p>
          <div className="mt-8 grid items-stretch gap-3 md:grid-cols-[1fr_auto_1fr_auto_1fr]">
            {levels.map((l, i) => (
              <div key={l.role} className="contents">
                <div className={`rounded-2xl p-6 shadow-card ${i === 2 ? "bg-ink text-ink-foreground" : "bg-card"}`}>
                  <span className={`text-xs font-bold uppercase tracking-widest ${i === 2 ? "text-primary" : "text-muted-foreground"}`}>{l.level}</span>
                  <h3 className="mt-2 text-xl font-semibold">{l.role}</h3>
                  <p className={`mt-1.5 text-sm leading-relaxed ${i === 2 ? "text-ink-muted" : "text-muted-foreground"}`}>{l.text}</p>
                </div>
                {i < 2 && <ChevronRight className="hidden size-5 self-center text-primary md:block" aria-hidden />}
              </div>
            ))}
          </div>

          <h3 className="mt-12 text-2xl font-bold">Security by design</h3>
          <div className="mt-6 grid gap-5 md:grid-cols-3">
            {security.map((s) => (
              <div key={s.title} className="rounded-2xl bg-card p-7 shadow-card">
                <h4 className="font-semibold text-primary">{s.title}</h4>
                <ul className="mt-4 space-y-2.5 text-sm">
                  {s.items.map((it) => (
                    <li key={it} className="flex gap-2.5"><Check className="mt-0.5 size-4 shrink-0 text-primary" /> {it}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="container-x pt-16">
        <div className="grid gap-8 lg:grid-cols-2 lg:items-center">
          <div>
            <h2 className="text-2xl font-bold md:text-3xl">Delivered to the university</h2>
            <ul className="mt-6 space-y-4">
              {delivered.map(([title, text]) => (
                <li key={title} className="flex gap-3">
                  <Check className="mt-1 size-5 shrink-0 text-primary" />
                  <p><strong className="font-semibold">{title}</strong> <span className="text-muted-foreground">{text}</span></p>
                </li>
              ))}
            </ul>
          </div>
          <dl className="grid gap-px overflow-hidden rounded-2xl bg-ink-border sm:grid-cols-2">
            {specs.map((s) => (
              <div key={s.label} className="bg-ink p-6">
                <dt className="text-xs font-bold uppercase tracking-widest text-primary">{s.label}</dt>
                <dd className="mt-2 font-display text-lg font-semibold text-ink-foreground">{s.value}</dd>
                <dd className="mt-1 text-sm text-ink-muted">{s.note}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="container-x pt-16">
        <h2 className="text-2xl font-bold md:text-3xl">OSM and digital evaluation, explained</h2>
        <p className="mt-3 max-w-3xl leading-relaxed text-muted-foreground">
          Universities and examination boards use different names for the same move from paper to screen. Here is what each one means in our system.
        </p>
        <dl className="mt-8 grid gap-5 md:grid-cols-2">
          {terms.map(([term, text]) => (
            <div key={term} className="rounded-2xl border bg-card p-6 shadow-card">
              <dt className="text-lg font-semibold">{term}</dt>
              <dd className="mt-2 text-sm leading-relaxed text-muted-foreground">{text}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="container-x pt-16">
        <div className="rounded-3xl border bg-card p-8 shadow-card md:p-10">
          <h2 className="text-2xl font-bold">Universities that trust us</h2>
          <ul className="mt-5 flex flex-wrap gap-2">
            {universities.map((u) => (
              <li key={u} className="rounded-full bg-secondary px-4 py-1.5 text-sm font-medium">{u}</li>
            ))}
          </ul>
          <p className="mt-4 text-sm text-muted-foreground">
            Also UPSC, Indian Air Force, Indian Army, WAEC Ghana, NECTA Tanzania and KNEC Kenya. OMR India Outsources is
            CMMI Level 3, ISO 9001:2015 and ISO 27001 certified.
          </p>
        </div>
      </section>

      <section id="brochure" className="container-x scroll-mt-28 pt-16">
        <div className="relative overflow-hidden rounded-3xl bg-ink px-8 py-12 md:px-14">
          <div className="absolute -right-10 -top-10 h-64 w-64 bubble-dots opacity-60" aria-hidden />
          <div className="relative flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
            <div className="max-w-xl">
              <span className="text-xs font-bold uppercase tracking-widest text-primary">Let's plan a pilot</span>
              <h2 className="mt-3 text-3xl font-bold text-ink-foreground md:text-4xl">See your own answer books marked on screen</h2>
              <p className="mt-3 text-ink-muted">Download the 4-page product brochure, or book a demo with our team.</p>
            </div>
            <div className="flex flex-wrap gap-3">
              <BrochureDownloadButton brochure="on-screen-marking" title="On-Screen Marking System brochure" size="lg" />
              <BookDemoButton size="lg" variant="outline" className="border-ink-border bg-transparent text-ink-foreground hover:bg-ink-border hover:text-ink-foreground" />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
