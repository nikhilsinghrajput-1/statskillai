import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  BarChart3,
  Compass,
  FileQuestion,
  Gauge,
  Link2,
  ShieldCheck,
  Sparkles,
  Target,
  Trophy,
} from "lucide-react";
import { Logo } from "@/components/brand";
import { Button } from "@/components/ui/button";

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

function Landing() {
  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-40 border-b border-border/70 bg-background/85 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-3.5 sm:px-8">
          <Logo tone="dark" />
          <nav className="hidden items-center gap-7 text-sm font-semibold text-muted-foreground md:flex">
            <a href="#features" className="transition-colors hover:text-foreground">
              Capabilities
            </a>
            <a href="#how" className="transition-colors hover:text-foreground">
              How it works
            </a>
            <Link to="/trails" className="transition-colors hover:text-foreground">
              Trails
            </Link>
            <Link to="/admin" className="transition-colors hover:text-foreground">
              For administrators
            </Link>
          </nav>
          <Button asChild className="rounded-xl">
            <Link to="/dashboard">
              Open demo <ArrowRight className="size-4" />
            </Link>
          </Button>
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
                <dl className="mt-12 grid max-w-lg grid-cols-3 gap-6">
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
              </div>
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

        {/* How it works */}
        <section id="how" className="bg-surface-2 py-20">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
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

      <footer className="border-t border-border py-8">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-5 sm:px-8">
          <Logo tone="dark" />
          <p className="text-xs text-muted-foreground">
            UI demonstration · Ministry of Statistics & Programme Implementation capacity-building concept
          </p>
        </div>
      </footer>
    </div>
  );
}
