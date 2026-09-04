import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  BarChart3,
  Building2,
  CheckCircle2,
  Clock,
  Compass,
  Database,
  FileQuestion,
  Gauge,
  GraduationCap,
  Languages,
  Layers,
  Link2,
  Quote,
  ShieldCheck,
  Sparkles,
  Target,
  Trophy,
  Upload,
  Users,
  XCircle,
  Zap,
} from "lucide-react";
import { Logo } from "@/components/brand";
import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { cn } from "@/lib/utils";
import { domains } from "@/data/competencies";
import { trails, badges } from "@/data/trails";
import { courses } from "@/data/courses";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "StatSkill AI — Competency Intelligence for Official Statistics" },
      {
        name: "description",
        content:
          "AI-powered capacity building for India's Official Statistical System: competency gap analysis, personalised iGOT Karmayogi training paths, and quiz generation from your own learning material.",
      },
      { property: "og:title", content: "StatSkill AI — Competency Intelligence for Official Statistics" },
      {
        property: "og:description",
        content:
          "Identify competency gaps, get personalised iGOT Karmayogi training, and generate quizzes from uploaded material.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Landing,
});

const features = [
  {
    icon: Target,
    title: "Competency gap intelligence",
    body: "Karma reads your service record, role profile and training history, then scores you against the Official Statistics competency framework across four domains and 30+ skills.",
    tone: "primary",
  },
  {
    icon: Link2,
    title: "iGOT Karmayogi integration",
    body: "Every gap is matched to live iGOT Karmayogi and NSSTA/TPAC offerings with a ranked relevance score, so nomination happens in one click instead of one quarter.",
    tone: "mint",
  },
  {
    icon: FileQuestion,
    title: "Quiz & MCQ generation",
    body: "Upload a methodology note, training deck or recorded session. Get competency-tagged MCQs, true/false and short-answer items with distractors and written explanations.",
    tone: "grape",
  },
  {
    icon: Compass,
    title: "Guided trails, not course lists",
    body: "Modules, hands-on virtual labs and checkpoint quizzes chained into trails — with points, badges and ranks that make progress visible.",
    tone: "ember",
  },
  {
    icon: BarChart3,
    title: "Administrator analytics",
    body: "Division-level competency heatmaps, training effectiveness, iGOT utilisation and a 2027 skill-demand forecast for workforce planning.",
    tone: "primary",
  },
  {
    icon: ShieldCheck,
    title: "Built for government use",
    body: "Designed around NQAF, the DPDP Act and the National Indicator Framework, with role-based views for learners, faculty and administrators.",
    tone: "mint",
  },
] as const;

const toneMap = {
  primary: "bg-primary/12 text-primary",
  mint: "bg-mint/18 text-mint-foreground",
  grape: "bg-grape/12 text-grape",
  ember: "bg-ember/20 text-ember-foreground",
} as const;

const steps = [
  {
    n: "01",
    title: "Profile is read, not filled in",
    body: "Designation, cadre, division, qualifications and completed iGOT courses are pulled in to build a baseline competency profile automatically.",
  },
  {
    n: "02",
    title: "Gaps are ranked by consequence",
    body: "Each gap carries a severity, the reason it matters for your current posting, and the survey cycle it will affect if left open.",
  },
  {
    n: "03",
    title: "A 90-day path is proposed",
    body: "Sequenced trails and iGOT courses, sized to realistic weekly study hours, with checkpoint assessments that verify the gain.",
  },
  {
    n: "04",
    title: "Progress becomes evidence",
    body: "Verified assessments update the competency profile and roll up into division-level analytics for training administrators.",
  },
];

const partners = [
  "Ministry of Statistics & Programme Implementation",
  "National Statistical Office",
  "NSSTA",
  "iGOT Karmayogi",
  "Capacity Building Commission",
  "State Directorates of Economics & Statistics",
];

const showcase = [
  {
    id: "learner",
    label: "For officials",
    icon: GraduationCap,
    title: "One screen that answers “what should I learn next?”",
    body: "A ranked view of your competency gaps, the reason each one matters for your current posting, and the exact trail or iGOT course that closes it.",
    bullets: [
      "Competency index with quarter-on-quarter movement",
      "Continue-where-you-left-off across trails and courses",
      "Streaks, points, badges and division leaderboard",
    ],
    to: "/dashboard",
    cta: "Open the learner dashboard",
  },
  {
    id: "studio",
    label: "For faculty",
    icon: Upload,
    title: "Turn a methodology note into an assessment in minutes",
    body: "Drop in manuals, training decks or recorded sessions. Karma drafts competency-tagged questions with distractors, explanations and Bloom levels you can edit before publishing.",
    bullets: [
      "MCQ, true/false and short-answer generation",
      "Difficulty and Bloom-level controls per batch",
      "Launch straight into a live quiz player",
    ],
    to: "/studio",
    cta: "Open the assessment studio",
  },
  {
    id: "admin",
    label: "For administrators",
    icon: BarChart3,
    title: "Workforce capability, visible at division level",
    body: "Heatmaps by division and domain, training effectiveness, iGOT utilisation and a forward look at the skills the system will need by 2027.",
    bullets: [
      "Competency heatmap across divisions and domains",
      "At-risk and low-coverage capacity alerts",
      "Officials register with drill-down profiles",
    ],
    to: "/admin",
    cta: "Open workforce analytics",
  },
] as const;

const sampleQuestion = {
  prompt:
    "In a stratified random sample for the Periodic Labour Force Survey, why are urban blocks allocated a larger share of the sample than their population share?",
  options: [
    "Urban response rates are historically higher, reducing field cost",
    "Employment characteristics vary more within urban strata, so a larger allocation lowers variance",
    "Urban blocks are easier for field staff to reach within the survey window",
    "The National Indicator Framework mandates equal urban and rural samples",
  ],
  correct: 1,
  explanation:
    "Optimal allocation is driven by within-stratum variability, not by population share alone. Urban labour-force characteristics are more heterogeneous, so a disproportionate allocation reduces the variance of the estimate for a fixed budget.",
  meta: ["Sampling & Estimation", "Bloom: Analyse", "Source: PLFS Sampling Manual, p. 41"],
};

const impact = [
  { v: "62%", l: "faster nomination cycle", d: "From gap identified to iGOT enrolment" },
  { v: "3.4x", l: "assessment coverage", d: "Questions generated per training hour" },
  { v: "78%", l: "trail completion", d: "Against 41% for standalone course lists" },
  { v: "12", l: "languages planned", d: "Aligned to iGOT language coverage" },
];

const testimonials = [
  {
    quote:
      "The gap list finally reads like a posting note instead of a course catalogue. I knew within a minute which three skills were holding up my estimation work.",
    name: "Deputy Director (Statistics)",
    unit: "NSO — Social Statistics Division",
  },
  {
    quote:
      "We used to spend a fortnight writing question banks after every workshop. Generated drafts from our own manuals cut that to an afternoon of editing.",
    name: "Faculty Member",
    unit: "NSSTA, Greater Noida",
  },
  {
    quote:
      "The division heatmap is the first view that let me defend a training budget with evidence rather than attendance counts.",
    name: "Director (Training)",
    unit: "State Directorate of Economics & Statistics",
  },
];

const integrations = [
  { icon: Link2, name: "iGOT Karmayogi", note: "Course catalogue, enrolment and completion sync" },
  { icon: GraduationCap, name: "NSSTA / TPAC", note: "Residential and blended programme calendar" },
  { icon: Database, name: "SDMX & DDI", note: "Metadata standards for statistical artefacts" },
  { icon: Building2, name: "Service records", note: "Designation, cadre, division and posting history" },
  { icon: ShieldCheck, name: "DPDP compliance", note: "Consented, minimised learner data handling" },
  { icon: Languages, name: "Multilingual delivery", note: "Hindi and regional language content tags" },
];

const roadmap = [
  { phase: "Now", title: "UI demonstration", body: "Every screen navigable with representative data — learner, faculty and administrator journeys.", done: true },
  { phase: "Next", title: "Live competency engine", body: "Real scoring against the framework, with evidence from assessments and completed programmes.", done: false },
  { phase: "Then", title: "iGOT catalogue sync", body: "Live course pull, nomination push and completion write-back through Karmayogi APIs.", done: false },
  { phase: "Later", title: "Document-grounded generation", body: "Question generation from actual uploaded manuals with citation back to the source page.", done: false },
];

const faqs = [
  {
    q: "Is this connected to iGOT Karmayogi right now?",
    a: "No. This is a user-interface demonstration. The catalogue, sync indicator and enrolment actions use representative sample content so the full journey can be reviewed before any integration work begins.",
  },
  {
    q: "Where does the competency framework come from?",
    a: "The four domains shown — statistical, technical, digital governance and behavioural — follow the competency structure used for capacity building in the Official Statistical System, with 30+ skills mapped to role requirements.",
  },
  {
    q: "Are the generated questions real AI output?",
    a: "In this demo the generation flow is scripted, including the thinking delay, so reviewers can see the interaction and the editing controls. The same interface is designed to sit on a real generation service later.",
  },
  {
    q: "Who can see an official's competency profile?",
    a: "The design assumes role-based visibility: an official sees their own profile, faculty see cohort performance, and administrators see aggregated division-level views rather than individual detail by default.",
  },
  {
    q: "Does it work on a phone?",
    a: "Yes. Every screen in the demo is responsive, since a large share of field and state-level staff access learning platforms on mobile.",
  },
];

function Landing() {
  const [tab, setTab] = useState<(typeof showcase)[number]["id"]>("learner");
  const [picked, setPicked] = useState<number | null>(null);
  const active = showcase.find((s) => s.id === tab)!;
  const featuredTrails = trails.slice(0, 3);
  const topCourses = courses.slice(0, 3);
  const earned = badges.filter((b) => b.earned).slice(0, 6);

  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-40 border-b border-border/70 bg-background/85 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-3.5 sm:px-8">
          <Logo tone="dark" />
          <nav className="hidden items-center gap-7 text-sm font-semibold text-muted-foreground md:flex">
            <a href="#features" className="transition-colors hover:text-foreground">
              Capabilities
            </a>
            <a href="#domains" className="transition-colors hover:text-foreground">
              Framework
            </a>
            <a href="#showcase" className="transition-colors hover:text-foreground">
              Product
            </a>
            <a href="#faq" className="transition-colors hover:text-foreground">
              FAQ
            </a>
          </nav>
          <div className="flex items-center gap-2">
            <Button asChild variant="ghost" className="hidden rounded-xl sm:inline-flex">
              <Link to="/admin">Administrator</Link>
            </Button>
            <Button asChild className="rounded-xl">
              <Link to="/dashboard">
                Open demo <ArrowRight className="size-4" />
              </Link>
            </Button>
          </div>
        </div>
      </header>

      <main>
        {/* Hero */}
        <section className="relative overflow-hidden bg-hero text-navy-foreground">
          <div className="grid-dots absolute inset-0" />
          <div className="relative mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-28">
            <div className="grid items-center gap-14 lg:grid-cols-[1.1fr_0.9fr]">
              <div className="reveal">
                <span className="inline-flex items-center gap-2 rounded-full bg-navy-foreground/12 px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider">
                  <Sparkles className="size-3.5" /> MoSPI · NSSTA · iGOT Karmayogi
                </span>
                <h1 className="mt-6 text-4xl font-bold leading-[1.08] sm:text-5xl lg:text-6xl">
                  Close the competency gaps behind every official statistic.
                </h1>
                <p className="mt-6 max-w-xl text-lg leading-relaxed text-navy-foreground/80">
                  StatSkill AI profiles each official against the Official Statistics competency
                  framework, recommends the right iGOT Karmayogi training, and turns your own
                  manuals and sessions into ready-to-use quizzes.
                </p>
                <div className="mt-8 flex flex-wrap gap-3">
                  <Button asChild size="lg" className="rounded-xl bg-ember-gradient text-navy hover:opacity-90">
                    <Link to="/dashboard">
                      Explore as a learner <ArrowRight className="size-4" />
                    </Link>
                  </Button>
                  <Button
                    asChild
                    size="lg"
                    variant="secondary"
                    className="rounded-xl bg-navy-foreground/12 text-navy-foreground hover:bg-navy-foreground/20"
                  >
                    <Link to="/studio">Generate a quiz</Link>
                  </Button>
                </div>
                <ul className="mt-7 flex flex-wrap gap-x-6 gap-y-2 text-xs font-semibold text-navy-foreground/70">
                  {["No setup for the official", "Works on mobile", "Hindi & regional ready"].map((i) => (
                    <li key={i} className="inline-flex items-center gap-1.5">
                      <CheckCircle2 className="size-3.5 text-mint" /> {i}
                    </li>
                  ))}
                </ul>
                <dl className="mt-10 grid max-w-lg grid-cols-3 gap-6">
                  {[
                    ["14,208", "officials profiled"],
                    ["30+", "competencies tracked"],
                    ["31,540", "iGOT completions"],
                  ].map(([v, l]) => (
                    <div key={l}>
                      <dt className="font-display text-2xl font-bold sm:text-3xl">{v}</dt>
                      <dd className="mt-1 text-xs uppercase tracking-wider text-navy-foreground/60">{l}</dd>
                    </div>
                  ))}
                </dl>
              </div>

              {/* Floating preview cards */}
              <div className="relative">
                <div className="rounded-3xl bg-navy-foreground/[0.08] p-5 ring-1 ring-inset ring-navy-foreground/12">
                  <div className="flex items-center justify-between">
                    <p className="text-xs font-bold uppercase tracking-wider text-navy-foreground/60">
                      Competency index
                    </p>
                    <span className="rounded-full bg-mint/25 px-2.5 py-1 text-[10px] font-bold text-mint-foreground">
                      +12 this quarter
                    </span>
                  </div>
                  <p className="mt-3 font-display text-5xl font-bold">71<span className="text-2xl">/100</span></p>
                  <div className="mt-5 space-y-3">
                    {[
                      ["Statistical methods", 82],
                      ["Technical & data science", 48],
                      ["Digital governance", 58],
                      ["Behavioural & leadership", 63],
                    ].map(([label, val]) => (
                      <div key={label as string}>
                        <div className="flex justify-between text-xs text-navy-foreground/75">
                          <span>{label}</span>
                          <span className="font-bold">{val}%</span>
                        </div>
                        <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-navy-foreground/12">
                          <div
                            className="h-full rounded-full bg-ember-gradient"
                            style={{ width: `${val}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-4 grid gap-4 sm:grid-cols-2">
                  <div className="rounded-2xl bg-navy-foreground/[0.08] p-4 ring-1 ring-inset ring-navy-foreground/12">
                    <Gauge className="size-5 text-ember" />
                    <p className="mt-2 text-sm font-bold">Critical gap: AI / ML</p>
                    <p className="mt-1 text-xs text-navy-foreground/70">
                      Required Practitioner · currently Awareness
                    </p>
                  </div>
                  <div className="rounded-2xl bg-navy-foreground/[0.08] p-4 ring-1 ring-inset ring-navy-foreground/12">
                    <Trophy className="size-5 text-ember" />
                    <p className="mt-2 text-sm font-bold">14 badges earned</p>
                    <p className="mt-1 text-xs text-navy-foreground/70">
                      Rank: Statistical Practitioner
                    </p>
                  </div>
                </div>

                <div className="mt-4 rounded-2xl bg-navy-foreground/[0.08] p-4 ring-1 ring-inset ring-navy-foreground/12">
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-navy-foreground/60">
                    <Sparkles className="size-3.5 text-ember" /> Karma suggests
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-navy-foreground/85">
                    Start “AI &amp; Machine Learning for Official Statistics” — 18 hours, matched 98% to
                    your PLFS estimation assignment.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Trust strip */}
        <section className="border-b border-border bg-surface-2 py-6">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <p className="text-center text-[11px] font-bold uppercase tracking-[0.18em] text-muted-foreground">
              Designed for the Official Statistical System ecosystem
            </p>
            <div className="mt-4 flex flex-wrap items-center justify-center gap-x-8 gap-y-3">
              {partners.map((p) => (
                <span key={p} className="text-sm font-semibold text-foreground/55">
                  {p}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* Features */}
        <section id="features" className="mx-auto max-w-7xl px-5 py-20 sm:px-8">
          <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-primary">Capabilities</p>
          <h2 className="mt-2 max-w-2xl font-display text-3xl font-bold leading-tight sm:text-4xl">
            Everything a statistical training system actually needs
          </h2>
          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {features.map((f) => (
              <div key={f.title} className="card-hover rounded-3xl border border-border bg-card p-6 shadow-card">
                <span className={`grid size-12 place-items-center rounded-2xl ${toneMap[f.tone]}`}>
                  <f.icon className="size-5" />
                </span>
                <h3 className="mt-4 font-display text-lg font-bold leading-snug">{f.title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">{f.body}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Competency framework */}
        <section id="domains" className="bg-surface-2 py-20">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-primary">The framework</p>
            <h2 className="mt-2 max-w-2xl font-display text-3xl font-bold leading-tight sm:text-4xl">
              Four domains, thirty-plus skills, six proficiency levels
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground">
              Every recommendation, badge and analytics view in the platform traces back to the same
              structure, so a gap on a dashboard means the same thing in a division report.
            </p>
            <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
              {Object.values(domains).map((d, i) => (
                <div
                  key={d.key}
                  className="card-hover rounded-3xl border border-border bg-card p-6 shadow-card"
                >
                  <span
                    className="grid size-11 place-items-center rounded-2xl text-sm font-bold text-navy-foreground"
                    style={{ backgroundColor: d.chart }}
                  >
                    {i + 1}
                  </span>
                  <h3 className="mt-4 font-display text-base font-bold leading-snug">{d.label}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{d.blurb}</p>
                </div>
              ))}
            </div>
            <div className="mt-8 flex flex-wrap items-center gap-2">
              {["None", "Awareness", "Working", "Practitioner", "Advanced", "Expert"].map((l, i) => (
                <span
                  key={l}
                  className="rounded-full border border-border bg-card px-3 py-1.5 text-xs font-bold text-muted-foreground"
                >
                  L{i} · {l}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* Product showcase tabs */}
        <section id="showcase" className="mx-auto max-w-7xl px-5 py-20 sm:px-8">
          <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-primary">Inside the platform</p>
          <h2 className="mt-2 max-w-2xl font-display text-3xl font-bold leading-tight sm:text-4xl">
            One system, three very different working days
          </h2>

          <div className="mt-8 inline-flex flex-wrap gap-1 rounded-2xl border border-border bg-card p-1">
            {showcase.map((s) => (
              <button
                key={s.id}
                onClick={() => setTab(s.id)}
                className={cn(
                  "inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-bold transition-colors",
                  tab === s.id
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground hover:text-foreground",
                )}
              >
                <s.icon className="size-4" /> {s.label}
              </button>
            ))}
          </div>

          <div className="mt-8 grid gap-8 rounded-[2rem] border border-border bg-card p-6 shadow-card lg:grid-cols-[0.95fr_1.05fr] sm:p-10">
            <div>
              <h3 className="font-display text-2xl font-bold leading-snug">{active.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{active.body}</p>
              <ul className="mt-6 space-y-3">
                {active.bullets.map((b) => (
                  <li key={b} className="flex gap-3 text-sm font-semibold">
                    <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-mint-foreground" />
                    {b}
                  </li>
                ))}
              </ul>
              <Button asChild className="mt-7 rounded-xl">
                <Link to={active.to}>
                  {active.cta} <ArrowRight className="size-4" />
                </Link>
              </Button>
            </div>

            <div className="rounded-3xl bg-surface-2 p-5">
              {tab === "learner" ? (
                <div className="space-y-3">
                  {topCourses.map((c) => (
                    <div key={c.id} className="rounded-2xl border border-border bg-card p-4">
                      <div className="flex items-start justify-between gap-3">
                        <p className="text-sm font-bold leading-snug">{c.title}</p>
                        <span className="shrink-0 rounded-full bg-mint/18 px-2.5 py-1 text-[10px] font-bold text-mint-foreground">
                          {c.match}% match
                        </span>
                      </div>
                      <p className="mt-1.5 text-xs text-muted-foreground">
                        {c.provider} · {c.hours} h · {c.points} points
                      </p>
                      <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-muted">
                        <div
                          className="h-full rounded-full bg-trail-gradient"
                          style={{ width: `${Math.max(c.progress, 6)}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              ) : null}

              {tab === "studio" ? (
                <div className="rounded-2xl border border-border bg-card p-5">
                  <div className="flex flex-wrap gap-2">
                    {sampleQuestion.meta.map((m) => (
                      <span
                        key={m}
                        className="rounded-full bg-grape/10 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-grape"
                      >
                        {m}
                      </span>
                    ))}
                  </div>
                  <p className="mt-4 text-sm font-bold leading-relaxed">{sampleQuestion.prompt}</p>
                  <div className="mt-4 space-y-2">
                    {sampleQuestion.options.map((o, i) => {
                      const isCorrect = i === sampleQuestion.correct;
                      const chosen = picked === i;
                      return (
                        <button
                          key={o}
                          onClick={() => setPicked(i)}
                          className={cn(
                            "flex w-full items-start gap-2.5 rounded-xl border p-3 text-left text-xs font-semibold transition-colors",
                            picked === null
                              ? "border-border hover:border-primary/50 hover:bg-primary/5"
                              : isCorrect
                                ? "border-mint bg-mint/12"
                                : chosen
                                  ? "border-destructive bg-destructive/8"
                                  : "border-border opacity-60",
                          )}
                        >
                          {picked !== null && isCorrect ? (
                            <CheckCircle2 className="mt-px size-4 shrink-0 text-mint-foreground" />
                          ) : picked !== null && chosen ? (
                            <XCircle className="mt-px size-4 shrink-0 text-destructive" />
                          ) : (
                            <span className="grid size-4 shrink-0 place-items-center rounded-full border border-border text-[9px]">
                              {String.fromCharCode(65 + i)}
                            </span>
                          )}
                          {o}
                        </button>
                      );
                    })}
                  </div>
                  {picked !== null ? (
                    <div className="mt-4 rounded-xl bg-surface-2 p-3.5">
                      <p className="text-[10px] font-bold uppercase tracking-wider text-primary">
                        Explanation
                      </p>
                      <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
                        {sampleQuestion.explanation}
                      </p>
                    </div>
                  ) : (
                    <p className="mt-4 text-xs text-muted-foreground">
                      Pick an option to see the written explanation the generator produces.
                    </p>
                  )}
                </div>
              ) : null}

              {tab === "admin" ? (
                <div className="space-y-3">
                  {[
                    ["Economic Statistics", [78, 52, 61, 70]],
                    ["Social Statistics", [82, 48, 58, 66]],
                    ["Price Statistics", [74, 44, 55, 63]],
                    ["State DES — Maharashtra", [66, 38, 49, 60]],
                  ].map(([dept, vals]) => (
                    <div key={dept as string} className="rounded-2xl border border-border bg-card p-4">
                      <p className="text-xs font-bold">{dept}</p>
                      <div className="mt-2.5 grid grid-cols-4 gap-2">
                        {(vals as number[]).map((v, i) => (
                          <div
                            key={i}
                            className="grid h-12 place-items-center rounded-xl text-xs font-bold text-navy-foreground"
                            style={{
                              backgroundColor: `color-mix(in oklab, ${
                                Object.values(domains)[i]!.chart
                              } ${Math.round(v * 0.9)}%, transparent)`,
                            }}
                          >
                            {v}
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                  <p className="text-xs text-muted-foreground">
                    Columns: statistical · technical · governance · behavioural
                  </p>
                </div>
              ) : null}
            </div>
          </div>
        </section>

        {/* Trails preview */}
        <section className="bg-surface-2 py-20">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-primary">Guided trails</p>
                <h2 className="mt-2 max-w-2xl font-display text-3xl font-bold leading-tight sm:text-4xl">
                  Learning that reads like a route, not a reading list
                </h2>
              </div>
              <Button asChild variant="secondary" className="rounded-xl">
                <Link to="/trails">
                  Browse all trails <ArrowRight className="size-4" />
                </Link>
              </Button>
            </div>
            <div className="mt-12 grid gap-6 md:grid-cols-3">
              {featuredTrails.map((t) => (
                <Link
                  key={t.id}
                  to="/trails/$trailId"
                  params={{ trailId: t.id }}
                  className="card-hover block rounded-3xl border border-border bg-card p-6 shadow-card"
                >
                  <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
                    <Layers className="size-3.5 text-primary" /> {t.modules.length} modules
                    <Clock className="ml-2 size-3.5 text-primary" /> {t.hours} h
                  </div>
                  <h3 className="mt-3 font-display text-lg font-bold leading-snug">{t.title}</h3>
                  <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-muted-foreground">
                    {t.tagline}
                  </p>
                  <div className="mt-4 flex items-center justify-between text-xs font-bold">
                    <span className="inline-flex items-center gap-1.5 text-ember-foreground">
                      <Trophy className="size-3.5" /> {t.points.toLocaleString("en-IN")} points
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-muted-foreground">
                      <Users className="size-3.5" /> {t.learners.toLocaleString("en-IN")}
                    </span>
                  </div>
                  <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-muted">
                    <div
                      className="h-full rounded-full bg-trail-gradient"
                      style={{ width: `${Math.max(t.progress, 4)}%` }}
                    />
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* How it works */}
        <section id="how" className="mx-auto max-w-7xl px-5 py-20 sm:px-8">
          <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-primary">How it works</p>
          <h2 className="mt-2 max-w-2xl font-display text-3xl font-bold leading-tight sm:text-4xl">
            From service record to verified competency
          </h2>
          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {steps.map((s) => (
              <div key={s.n} className="relative rounded-3xl border border-border bg-card p-6 shadow-card">
                <span className="font-display text-4xl font-bold text-primary/20">{s.n}</span>
                <h3 className="mt-2 font-display text-base font-bold leading-snug">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.body}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Gamification */}
        <section className="mx-auto max-w-7xl px-5 pb-20 sm:px-8">
          <div className="grid gap-8 rounded-[2rem] border border-border bg-card p-6 shadow-card lg:grid-cols-[1fr_1fr] sm:p-10">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-primary">Motivation</p>
              <h2 className="mt-2 font-display text-3xl font-bold leading-tight">
                Points, badges, ranks and streaks — earned against real competency
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                Recognition is tied to verified assessment, not attendance. Badges map to framework
                skills, so a badge wall doubles as a credential summary in an annual review.
              </p>
              <div className="mt-6 grid grid-cols-3 gap-4">
                {[
                  ["18,450", "points"],
                  ["14", "badges"],
                  ["23", "day streak"],
                ].map(([v, l]) => (
                  <div key={l} className="rounded-2xl bg-surface-2 p-4">
                    <p className="font-display text-2xl font-bold">{v}</p>
                    <p className="mt-1 text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
                      {l}
                    </p>
                  </div>
                ))}
              </div>
              <Button asChild variant="secondary" className="mt-6 rounded-xl">
                <Link to="/achievements">
                  See the badge wall <ArrowRight className="size-4" />
                </Link>
              </Button>
            </div>
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
              {earned.map((b) => (
                <div
                  key={b.id}
                  className="badge-pop rounded-2xl border border-border bg-surface-2 p-4 text-center"
                >
                  <span
                    className={cn(
                      "mx-auto grid size-12 place-items-center rounded-full",
                      toneMap[b.tone],
                    )}
                  >
                    <Trophy className="size-5" />
                  </span>
                  <p className="mt-3 text-xs font-bold leading-snug">{b.name}</p>
                  <p className="mt-1 text-[10px] uppercase tracking-wider text-muted-foreground">
                    {b.date}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Impact numbers */}
        <section className="bg-hero py-16 text-navy-foreground">
          <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {impact.map((m) => (
                <div key={m.l}>
                  <p className="font-display text-4xl font-bold">{m.v}</p>
                  <p className="mt-1.5 text-sm font-bold">{m.l}</p>
                  <p className="mt-1 text-xs text-navy-foreground/65">{m.d}</p>
                </div>
              ))}
            </div>
            <p className="mt-8 text-xs text-navy-foreground/55">
              Indicative targets used for this demonstration, not measured results.
            </p>
          </div>
        </section>

        {/* Testimonials */}
        <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8">
          <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-primary">Voices</p>
          <h2 className="mt-2 max-w-2xl font-display text-3xl font-bold leading-tight sm:text-4xl">
            What we heard while designing it
          </h2>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {testimonials.map((t) => (
              <figure key={t.name} className="rounded-3xl border border-border bg-card p-6 shadow-card">
                <Quote className="size-6 text-primary/30" />
                <blockquote className="mt-4 text-sm leading-relaxed text-foreground/85">
                  {t.quote}
                </blockquote>
                <figcaption className="mt-5 border-t border-border pt-4">
                  <p className="text-sm font-bold">{t.name}</p>
                  <p className="text-xs text-muted-foreground">{t.unit}</p>
                </figcaption>
              </figure>
            ))}
          </div>
          <p className="mt-6 text-xs text-muted-foreground">
            Composite quotes written for this demonstration.
          </p>
        </section>

        {/* Integrations */}
        <section className="bg-surface-2 py-20">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-primary">Ecosystem</p>
            <h2 className="mt-2 max-w-2xl font-display text-3xl font-bold leading-tight sm:text-4xl">
              Sits inside the systems the department already runs
            </h2>
            <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {integrations.map((i) => (
                <div
                  key={i.name}
                  className="flex items-start gap-4 rounded-2xl border border-border bg-card p-5 shadow-card"
                >
                  <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-primary/12 text-primary">
                    <i.icon className="size-5" />
                  </span>
                  <div>
                    <p className="text-sm font-bold">{i.name}</p>
                    <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{i.note}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Roadmap */}
        <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8">
          <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-primary">Roadmap</p>
          <h2 className="mt-2 max-w-2xl font-display text-3xl font-bold leading-tight sm:text-4xl">
            What this demo covers, and what comes after
          </h2>
          <ol className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {roadmap.map((r) => (
              <li key={r.phase} className="rounded-3xl border border-border bg-card p-6 shadow-card">
                <div className="flex items-center gap-2">
                  <span
                    className={cn(
                      "grid size-8 place-items-center rounded-full",
                      r.done ? "bg-mint/20 text-mint-foreground" : "bg-muted text-muted-foreground",
                    )}
                  >
                    {r.done ? <CheckCircle2 className="size-4" /> : <Zap className="size-4" />}
                  </span>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
                    {r.phase}
                  </span>
                </div>
                <h3 className="mt-3 font-display text-base font-bold leading-snug">{r.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{r.body}</p>
              </li>
            ))}
          </ol>
        </section>

        {/* FAQ */}
        <section id="faq" className="bg-surface-2 py-20">
          <div className="mx-auto max-w-3xl px-5 sm:px-8">
            <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-primary">FAQ</p>
            <h2 className="mt-2 font-display text-3xl font-bold leading-tight sm:text-4xl">
              Questions reviewers usually ask first
            </h2>
            <Accordion type="single" collapsible className="mt-8">
              {faqs.map((f) => (
                <AccordionItem key={f.q} value={f.q} className="border-border">
                  <AccordionTrigger className="text-left text-sm font-bold hover:no-underline">
                    {f.q}
                  </AccordionTrigger>
                  <AccordionContent className="text-sm leading-relaxed text-muted-foreground">
                    {f.a}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </section>

        {/* CTA */}
        <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8">
          <div className="relative overflow-hidden rounded-[2rem] bg-hero px-6 py-14 text-center text-navy-foreground sm:px-12">
            <div className="grid-dots absolute inset-0" />
            <div className="relative mx-auto max-w-2xl">
              <h2 className="text-3xl font-bold leading-tight sm:text-4xl">
                Walk through the full demo
              </h2>
              <p className="mt-4 text-base leading-relaxed text-navy-foreground/80">
                Learner dashboard, competency profile, gap-matched iGOT recommendations, guided trails,
                the assessment studio and the administrator analytics view — all with representative data.
              </p>
              <div className="mt-8 flex flex-wrap justify-center gap-3">
                <Button asChild size="lg" className="rounded-xl bg-ember-gradient text-navy hover:opacity-90">
                  <Link to="/dashboard">
                    Start the demo <ArrowRight className="size-4" />
                  </Link>
                </Button>
                <Button
                  asChild
                  size="lg"
                  variant="secondary"
                  className="rounded-xl bg-navy-foreground/12 text-navy-foreground hover:bg-navy-foreground/20"
                >
                  <Link to="/admin">Administrator view</Link>
                </Button>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-border bg-card py-14">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid gap-10 md:grid-cols-[1.3fr_1fr_1fr_1fr]">
            <div>
              <Logo tone="dark" />
              <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted-foreground">
                Competency intelligence and capacity building for India's Official Statistical System.
              </p>
            </div>
            <FooterCol
              title="Learner"
              links={[
                ["Dashboard", "/dashboard"],
                ["Competency profile", "/competency"],
                ["Skill gaps & paths", "/recommendations"],
                ["Trails", "/trails"],
              ]}
            />
            <FooterCol
              title="Faculty & admin"
              links={[
                ["Assessment studio", "/studio"],
                ["Workforce analytics", "/admin"],
                ["Achievements", "/achievements"],
              ]}
            />
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-muted-foreground">
                On this page
              </p>
              <ul className="mt-4 space-y-2.5 text-sm font-semibold">
                <li>
                  <a href="#features" className="text-muted-foreground hover:text-foreground">
                    Capabilities
                  </a>
                </li>
                <li>
                  <a href="#domains" className="text-muted-foreground hover:text-foreground">
                    Framework
                  </a>
                </li>
                <li>
                  <a href="#faq" className="text-muted-foreground hover:text-foreground">
                    FAQ
                  </a>
                </li>
              </ul>
            </div>
          </div>
          <div className="mt-10 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-6">
            <p className="text-xs text-muted-foreground">
              UI demonstration · Ministry of Statistics &amp; Programme Implementation capacity-building
              concept
            </p>
            <p className="text-xs text-muted-foreground">
              Sample content only · no live iGOT Karmayogi connection
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

function FooterCol({ title, links }: { title: string; links: [string, string][] }) {
  return (
    <div>
      <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-muted-foreground">{title}</p>
      <ul className="mt-4 space-y-2.5 text-sm font-semibold">
        {links.map(([label, to]) => (
          <li key={to}>
            <Link to={to} className="text-muted-foreground transition-colors hover:text-foreground">
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
