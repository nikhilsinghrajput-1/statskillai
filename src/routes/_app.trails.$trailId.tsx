import { useMemo, useState } from "react";
import {
  useAwardBadge,
  useCompleteUnit,
  useEarnedBadges,
  useRecordAttempt,
  useUnitProgress,
} from "@/lib/learner";
import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import {
  ArrowLeft,
  BookOpen,
  Check,
  FlaskConical,
  ListChecks,
  Lock,
  PlayCircle,
  Sparkles,
  Trophy,
} from "lucide-react";
import { AiChip, SectionHeading } from "@/components/brand";
import { ProgressBar } from "@/components/stat-card";
import { QuizPlayer } from "@/components/quiz-player";
import { VizSandbox } from "@/components/viz-sandbox";
import { Button } from "@/components/ui/button";
import { trails, type Unit } from "@/data/trails";
import { generatedQuestions } from "@/data/questions";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/_app/trails/$trailId")({
  loader: ({ params }) => {
    const trail = trails.find((t) => t.id === params.trailId);
    if (!trail) throw notFound();
    return { trail };
  },
  head: ({ loaderData }) => {
    if (!loaderData) {
      return { meta: [{ title: "Trail unavailable · StatSkill AI" }, { name: "robots", content: "noindex" }] };
    }
    const { trail } = loaderData;
    return {
      meta: [
        { title: `${trail.title} · StatSkill AI` },
        { name: "description", content: trail.tagline },
        { property: "og:title", content: `${trail.title} · StatSkill AI` },
        { property: "og:description", content: trail.tagline },
      ],
    };
  },
  component: TrailDetail,
});

const unitIcon = {
  Reading: BookOpen,
  Video: PlayCircle,
  "Virtual Lab": FlaskConical,
  Quiz: ListChecks,
} as const;

function TrailDetail() {
  const { trail } = Route.useLoaderData();
  const { data: progress = [] } = useUnitProgress();
  const { data: earned = [] } = useEarnedBadges();
  const completeUnit = useCompleteUnit();
  const awardBadge = useAwardBadge();
  const recordAttempt = useRecordAttempt();
  const doneIds = useMemo(() => new Set(progress.map((p) => p.unit_id)), [progress]);
  const allUnits = trail.modules.flatMap((m) => m.units);
  const statusOf = (u: (typeof allUnits)[number]) =>
    doneIds.has(u.id) ? "completed" : u.status === "locked" ? "locked" : u.status;
  const firstOpen =
    trail.modules.flatMap((m) => m.units).find((u) => u.status === "current") ??
    trail.modules[0]!.units[0]!;
  const [activeId, setActiveId] = useState(firstOpen.id);
  const [quizOpen, setQuizOpen] = useState(false);

  const active =
    trail.modules.flatMap((m) => m.units).find((u) => u.id === activeId) ?? firstOpen;
  const totalUnits = trail.modules.reduce((a, m) => a + m.units.length, 0);
  const doneUnits = allUnits.filter((u) => statusOf(u) === "completed").length;
  const trailPct = Math.round((doneUnits / Math.max(totalUnits, 1)) * 100);
  const badgeEarned = earned.some((b) => b.badge_id === trail.badge);
  const moduleIdOf = (unitId: string) =>
    trail.modules.find((m) => m.units.some((u) => u.id === unitId))?.id ?? trail.modules[0]!.id;

  const markComplete = async () => {
    await completeUnit.mutateAsync({
      trailId: trail.id,
      moduleId: moduleIdOf(active.id),
      unitId: active.id,
      points: active.points,
      minutes: active.minutes,
    });
    if (doneUnits + 1 >= totalUnits && !badgeEarned) awardBadge.mutate(trail.badge);
  };

  return (
    <div className="mx-auto max-w-7xl space-y-8">
      <Link
        to="/trails"
        className="inline-flex items-center gap-1.5 text-sm font-semibold text-muted-foreground transition-colors hover:text-foreground"
      >
        <ArrowLeft className="size-4" /> All trails
      </Link>

      <section className="relative overflow-hidden rounded-3xl bg-hero p-6 text-navy-foreground sm:p-8">
        <div className="grid-dots absolute inset-0" />
        <div className="relative flex flex-wrap items-start justify-between gap-6">
          <div className="max-w-2xl">
            <span className="rounded-full bg-navy-foreground/12 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide">
              {trail.domainLabel} · {trail.level}
            </span>
            <h1 className="mt-3 text-3xl font-bold sm:text-[32px]">{trail.title}</h1>
            <p className="mt-2 max-w-xl text-sm leading-relaxed text-navy-foreground/75">
              {trail.tagline}
            </p>
            <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-sm text-navy-foreground/80">
              <span>{trail.hours} hours</span>
              <span>{trail.modules.length} modules · {totalUnits} units</span>
              <span>{trail.points.toLocaleString("en-IN")} points</span>
              <span>{trail.learners.toLocaleString("en-IN")} learners</span>
            </div>
          </div>

          <div className="rounded-2xl bg-navy-foreground/10 p-5 text-center">
            <span className="badge-pop mx-auto grid size-20 place-items-center rounded-full bg-ember-gradient text-navy">
              <Trophy className="size-9" />
            </span>
            <p className="mt-3 text-[10px] font-bold uppercase tracking-wider text-navy-foreground/60">
              Badge on completion
            </p>
            <p className="font-display text-base font-bold">{trail.badge}</p>
            <p className="mt-2 text-xs text-navy-foreground/70">
              {doneUnits}/{totalUnits} units complete
              {badgeEarned ? " · badge earned" : ""}
            </p>
          </div>
        </div>
      </section>

      <div className="grid gap-6 lg:grid-cols-[360px_1fr]">
        {/* Trail map */}
        <aside className="rounded-3xl border border-border bg-card p-5 shadow-card">
          <SectionHeading eyebrow="Trail map" title="Modules" />
          <ProgressBar value={trailPct} className="mt-4" showLabel />

          <div className="mt-5 space-y-6">
            {trail.modules.map((m, mi) => (
              <div key={m.id} className="relative pl-8">
                <span className="absolute left-[9px] top-8 bottom-0 w-0.5 bg-trail-gradient opacity-40" />
                <span className="absolute left-0 top-0.5 grid size-5 place-items-center rounded-full bg-primary text-[10px] font-bold text-primary-foreground">
                  {mi + 1}
                </span>
                <p className="text-sm font-bold leading-snug">{m.title}</p>
                <p className="mt-1 text-xs text-muted-foreground">{m.summary}</p>
                <p className="mt-1 text-[11px] font-bold text-ember-foreground">{m.points} pts</p>

                <div className="mt-3 space-y-1.5">
                  {m.units.map((u) => {
                    const Icon = unitIcon[u.kind];
                    const uStatus = statusOf(u);
                    const isActive = u.id === active.id;
                    return (
                      <button
                        key={u.id}
                        onClick={() => {
                          if (uStatus === "locked") return;
                          setActiveId(u.id);
                          setQuizOpen(false);
                        }}
                        className={cn(
                          "flex w-full items-center gap-2.5 rounded-xl px-3 py-2.5 text-left transition-colors",
                          isActive
                            ? "bg-primary/10 ring-1 ring-inset ring-primary/30"
                            : uStatus === "locked"
                              ? "cursor-not-allowed opacity-55"
                              : "hover:bg-secondary",
                        )}
                      >
                        <span
                          className={cn(
                            "grid size-7 shrink-0 place-items-center rounded-lg",
                            uStatus === "completed"
                              ? "bg-mint/20 text-mint-foreground"
                              : uStatus === "locked"
                                ? "bg-secondary text-muted-foreground"
                                : "bg-primary/12 text-primary",
                          )}
                        >
                          {uStatus === "completed" ? (
                            <Check className="size-3.5" />
                          ) : uStatus === "locked" ? (
                            <Lock className="size-3.5" />
                          ) : (
                            <Icon className="size-3.5" />
                          )}
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="block truncate text-xs font-semibold">{u.title}</span>
                          <span className="text-[10px] text-muted-foreground">
                            {u.kind} · {u.minutes} min · {u.points} pts
                          </span>
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </aside>

        {/* Unit reader */}
        <div>
          {quizOpen ? (
            <QuizPlayer
              questions={generatedQuestions.slice(0, 4)}
              title={`Checkpoint · ${trail.title}`}
              onExit={() => setQuizOpen(false)}
              onComplete={({ correct, total }) =>
                recordAttempt.mutate({
                  source: "trail",
                  label: `Checkpoint · ${trail.title}`,
                  score: correct,
                  total,
                })
              }
            />
          ) : (
            <UnitReader
              key={active.id}
              unit={active}
              completed={doneIds.has(active.id)}
              saving={completeUnit.isPending}
              onComplete={markComplete}
              onStartQuiz={() => setQuizOpen(true)}
            />
          )}
        </div>
      </div>
    </div>
  );
}

function UnitReader({
  unit,
  completed,
  saving,
  onComplete,
  onStartQuiz,
}: {
  unit: Unit;
  completed: boolean;
  saving: boolean;
  onComplete: () => void;
  onStartQuiz: () => void;
}) {
  const Icon = unitIcon[unit.kind];
  const [labOpen, setLabOpen] = useState(unit.sandbox === "chart");
  return (
    <article className="rounded-3xl border border-border bg-card p-6 shadow-card sm:p-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <span className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1.5 text-[11px] font-bold uppercase tracking-wide text-primary">
          <Icon className="size-3.5" /> {unit.kind} · {unit.minutes} min · {unit.points} pts
        </span>
        <Button className="rounded-xl" onClick={onStartQuiz}>
          <ListChecks className="size-4" /> Take checkpoint quiz
        </Button>
      </div>

      <h2 className="mt-5 font-display text-2xl font-bold leading-snug">{unit.title}</h2>

      {unit.lab ? (
        <div className="mt-5 rounded-2xl border border-mint/30 bg-mint/[0.06] p-5">
          <p className="flex items-center gap-2 text-sm font-bold">
            <FlaskConical className="size-4 text-mint-foreground" /> Virtual lab environment
          </p>
          <p className="mt-2 text-sm leading-relaxed text-foreground/85">{unit.lab}</p>
          {unit.sandbox === "chart" ? (
            <Button
              variant="secondary"
              className="mt-4 rounded-xl"
              onClick={() => setLabOpen((v) => !v)}
            >
              {labOpen ? "Close lab sandbox" : "Launch lab sandbox"}
            </Button>
          ) : (
            <Button variant="secondary" className="mt-4 rounded-xl" disabled>
              Sandbox available on iGOT
            </Button>
          )}
        </div>
      ) : null}

      {unit.sandbox === "chart" && labOpen ? (
        <div className="mt-5">
          <VizSandbox initialDataset={unit.id === "v-6" ? "iip" : "cpi"} />
        </div>
      ) : null}

      <div className="mt-5 space-y-4">
        {(unit.body ?? [
          "This unit's content is delivered from the iGOT Karmayogi content repository and rendered inline. In the demo, a representative extract is shown.",
          "Complete the unit to earn its points; the checkpoint quiz confirms the competency and updates your profile.",
        ]).map((p) => (
          <p key={p} className="text-[15px] leading-relaxed text-foreground/85">
            {p}
          </p>
        ))}
      </div>

      <div className="mt-6 rounded-2xl border border-grape/25 bg-grape/[0.05] p-5">
        <div className="flex items-center justify-between gap-3">
          <p className="flex items-center gap-2 text-sm font-bold">
            <Sparkles className="size-4 text-grape" /> Karma's summary
          </p>
          <AiChip />
        </div>
        <ul className="mt-3 space-y-2 text-sm leading-relaxed text-foreground/85">
          <li>• ML supplements, never replaces, the documented estimation methodology.</li>
          <li>• Validate out-of-sample by household, not by record, to avoid leakage.</li>
          <li>• Every model-derived published value needs a reproducible fallback.</li>
        </ul>
      </div>

      <div className="mt-6 flex flex-wrap gap-2">
        <Button
          className="rounded-xl"
          variant={completed ? "secondary" : "default"}
          disabled={completed || saving}
          onClick={onComplete}
        >
          <Check className="size-4" /> {completed ? "Unit completed" : "Mark unit complete"}
        </Button>
        <Button variant="ghost" className="rounded-xl">
          Ask Karma about this unit
        </Button>
      </div>
    </article>
  );
}
