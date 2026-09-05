import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Clock, Users } from "lucide-react";
import { SectionHeading } from "@/components/brand";
import { ProgressBar } from "@/components/stat-card";
import { trails } from "@/data/trails";
import { cn } from "@/lib/utils";
import { useTrailProgress } from "@/lib/progress";

export const Route = createFileRoute("/_app/trails/")({
  head: () => ({
    meta: [
      { title: "Learning Trails · StatSkill AI" },
      {
        name: "description",
        content:
          "Guided trails on AI for official statistics, GovCloud, SDMX metadata and change leadership — modules, hands-on labs, points and badges.",
      },
      { property: "og:title", content: "Learning Trails · StatSkill AI" },
      {
        property: "og:description",
        content: "Guided, gamified learning trails for India's Official Statistical System.",
      },
    ],
  }),
  component: TrailsIndex,
});

const badgeTone = {
  primary: "bg-primary/12 text-primary",
  ember: "bg-ember/20 text-ember-foreground",
  mint: "bg-mint/18 text-mint-foreground",
  grape: "bg-grape/12 text-grape",
} as const;

function TrailsIndex() {
  const { percentOf: pct } = useTrailProgress();
  return (
    <div className="mx-auto max-w-7xl space-y-8">
      <SectionHeading
        eyebrow="Guided learning"
        title="Trails built for statistical officials"
        subtitle="Each trail chains modules and units — readings, videos, virtual labs and checkpoint quizzes. Finish a trail to earn its badge and update your competency profile automatically."
      />

      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {trails.map((t) => (
          <Link
            key={t.id}
            to="/trails/$trailId"
            params={{ trailId: t.id }}
            className="card-hover group flex flex-col overflow-hidden rounded-3xl border border-border bg-card shadow-card"
          >
            <div className="relative bg-hero p-5">
              <div className="grid-dots absolute inset-0" />
              <div className="relative">
                <span className="rounded-full bg-navy-foreground/12 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-navy-foreground">
                  {t.domainLabel} · {t.level}
                </span>
                <h3 className="mt-3 font-display text-xl font-bold leading-snug text-navy-foreground">
                  {t.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-navy-foreground/75">{t.tagline}</p>
              </div>
            </div>

            <div className="flex flex-1 flex-col p-5">
              <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-muted-foreground">
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="size-3.5" /> {t.hours} h
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Users className="size-3.5" /> {t.learners.toLocaleString("en-IN")}
                </span>
                <span className="font-semibold text-foreground">
                  {t.points.toLocaleString("en-IN")} pts
                </span>
                <span>{t.modules.length} modules</span>
              </div>

              <div className={cn("mt-4 w-fit rounded-full px-3 py-1.5 text-[11px] font-bold", badgeTone[t.badgeColor])}>
                Badge: {t.badge}
              </div>

              <div className="mt-auto pt-5">
                <ProgressBar value={pct(t.id)} showLabel tone={t.badgeColor} />
                <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-primary">
                  {pct(t.id) > 0 ? "Continue trail" : "Start trail"}
                  <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
                </span>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
