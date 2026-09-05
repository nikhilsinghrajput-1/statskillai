import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  BookOpenCheck,
  Clock,
  Flame,
  Play,
  Sparkles,
  Star,
  Target,
  Trophy,
} from "lucide-react";
import { SectionHeading, AiChip } from "@/components/brand";
import { ProgressBar, ProgressRing, StatCard } from "@/components/stat-card";
import { CompetencyRadar, GapChip } from "@/components/competency";
import { domains } from "@/data/competencies";
import { useCompetency } from "@/lib/competency";
import { rankFor } from "@/lib/ranks";
import { trails } from "@/data/trails";
import { Button } from "@/components/ui/button";
import { badges } from "@/data/trails";
import { useEarnedBadges, useEnrollments, useProfile, useUnitProgress } from "@/lib/learner";
import { matchCourses } from "@/lib/matching";
import { useTrailProgress } from "@/lib/progress";
import { useAuth } from "@/lib/auth";

export const Route = createFileRoute("/_app/dashboard")({
  head: () => ({
    meta: [
      { title: "Learner Dashboard · StatSkill AI" },
      {
        name: "description",
        content:
          "Track competency levels, skill gaps, recommended iGOT Karmayogi trails, learning hours and points in one place.",
      },
      { property: "og:title", content: "Learner Dashboard · StatSkill AI" },
      {
        property: "og:description",
        content: "Personalised competency, gap and learning-path view for officials in Official Statistics.",
      },
    ],
  }),
  component: Dashboard,
});

function Dashboard() {
  const { user } = useAuth();
  const { data: profile } = useProfile();
  const { data: earned = [] } = useEarnedBadges();
  const { data: units = [] } = useUnitProgress();
  const { data: enrollments = [] } = useEnrollments();
  const trailProgress = useTrailProgress();
  const name = profile?.full_name?.trim() || user?.email?.split("@")[0] || "Official";
  const firstName = name.split(" ")[0];
  const comp = useCompetency();
  const designation = profile?.designation?.trim() || "Designation not added";
  const department = profile?.department?.trim() || "Department not added";
  const points = profile?.points ?? 0;
  const streak = profile?.streak_days ?? 0;
  const hours = Math.round(Number(profile?.learning_hours ?? 0) * 10) / 10;
  const badgeCount = earned.length;
  const rank = rankFor(points);
  const rankPct = rank.pct;
  const toNext = rank.toNext;
  const unitsDone = units.length;
  const enrolledIds = new Set(
    enrollments.filter((e) => e.status === "enrolled").map((e) => e.course_id),
  );
  const matched = matchCourses(comp.skills, enrolledIds);
  const inProgress = matched.find((c) => c.enrolled) ?? null;
  const topGaps = comp.gaps.slice(0, 4);
  const recommended = matched.filter((c) => !c.enrolled && c.matchScore > 0).slice(0, 3);
  const resumeTrail = trails.find((t) => trailProgress.percentOf(t.id) > 0) ?? trails[0]!;


  return (
    <div className="mx-auto max-w-7xl space-y-8">
      {/* Hero row */}
      <section className="reveal overflow-hidden rounded-3xl bg-hero p-6 text-navy-foreground sm:p-8">
        <div className="grid-dots -m-6 mb-0 p-6 sm:-m-8 sm:p-8">
          <div className="flex flex-wrap items-start justify-between gap-6">
            <div className="max-w-xl">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-navy-foreground/10 px-3 py-1 text-[11px] font-bold uppercase tracking-wider">
                <Flame className="size-3.5 text-ember" /> {streak}-day learning streak
              </span>
              <h1 className="mt-4 text-3xl font-bold sm:text-[34px]">
                Welcome back, {firstName}
              </h1>
              <p className="mt-2 text-sm leading-relaxed text-navy-foreground/75">
                {designation} · {department}. You have completed {unitsDone} unit
                {unitsDone === 1 ? "" : "s"} so far — your competency profile updates as you finish
                each checkpoint.
              </p>
              <div className="mt-5 flex flex-wrap gap-2.5">
                <Button asChild size="lg" className="rounded-xl">
                  <Link to="/trails/$trailId" params={{ trailId: trails[0]!.id }}>
                    <Play className="size-4" /> Resume trail
                  </Link>
                </Button>
                <Button
                  asChild
                  size="lg"
                  variant="secondary"
                  className="rounded-xl border-0 bg-navy-foreground/12 text-navy-foreground hover:bg-navy-foreground/20"
                >
                  <Link to="/recommendations">
                    View my learning path <ArrowRight className="size-4" />
                  </Link>
                </Button>
              </div>
            </div>

            <div className="flex items-center gap-6 rounded-2xl bg-navy-foreground/10 p-5">
              <ProgressRing value={rankPct} label="to next rank" />
              <div>
                <p className="text-[11px] font-bold uppercase tracking-wider text-navy-foreground/60">
                  Current rank
                </p>
                <p className="font-display text-xl font-bold">{rank.rank}</p>
                <p className="mt-1 text-sm text-navy-foreground/75">
                  {points.toLocaleString("en-IN")} points · {badgeCount} badge
                  {badgeCount === 1 ? "" : "s"}
                </p>
                <p className="mt-2 text-xs text-ember">
                  {rank.next ? `${toNext.toLocaleString("en-IN")} pts → ${rank.next}` : "Top rank reached"}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* KPIs */}
      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          label="Competency index"
          value={comp.hasAssessment ? comp.index : "—"}
          delta={`${comp.assessed}/${comp.total} skills recorded`}
          hint="vs role requirement"
          icon={<Target className="size-4" />}
        />
        <StatCard
          label="Learning hours"
          value={hours}
          delta={`${unitsDone} units done`}
          hint="this quarter"
          tone="mint"
          icon={<Clock className="size-4" />}
        />
        <StatCard
          label="Open skill gaps"
          value={comp.gaps.length}
          delta={`${comp.criticalCount} critical`}
          hint="across 4 domains"
          tone="ember"
          icon={<BookOpenCheck className="size-4" />}
        />
        <StatCard
          label="Badges earned"
          value={badgeCount}
          delta={`${badges.length - badgeCount} to unlock`}
          tone="grape"
          icon={<Trophy className="size-4" />}
        />
      </section>

      {/* Continue + radar */}
      <section className="grid gap-6 lg:grid-cols-[1.15fr_1fr]">
        <div className="rounded-3xl border border-border bg-card p-6 shadow-card">
          <SectionHeading eyebrow="Pick up where you left off" title="Continue learning" />
          <div className="mt-5 space-y-4">
            {inProgress ? (
              <div className="card-hover rounded-2xl border border-border bg-surface-2 p-5">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-wider text-primary">
                      {inProgress.provider}
                    </p>
                    <p className="mt-1 font-display text-lg font-bold">{inProgress.title}</p>
                    <p className="mt-1 text-xs text-muted-foreground">
                      {inProgress.publisher} · {inProgress.hours} h · {inProgress.points} pts
                    </p>
                  </div>
                  <Button asChild className="rounded-xl">
                    <Link to="/trails/$trailId" params={{ trailId: resumeTrail.id }}>
                      Continue
                    </Link>
                  </Button>
                </div>
                <ProgressBar value={trailProgress.percentOf(resumeTrail.id)} className="mt-4" showLabel />
              </div>
            ) : (
              <div className="rounded-2xl border border-dashed border-border p-5 text-sm text-muted-foreground">
                You have not enrolled in anything yet. Open your learning path to enrol in the programmes
                that close your biggest gaps.
              </div>
            )}


            {trails.slice(0, 2).map((t) => (
              <Link
                key={t.id}
                to="/trails/$trailId"
                params={{ trailId: t.id }}
                className="card-hover flex items-center gap-4 rounded-2xl border border-border p-4"
              >
                <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-primary/10 text-primary">
                  <Star className="size-5" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-sm font-bold">{t.title}</span>
                  <span className="mt-1 block text-xs text-muted-foreground">
                    {t.modules.length} modules · {t.hours} h · badge: {t.badge}
                  </span>
                  <ProgressBar value={trailProgress.percentOf(t.id)} className="mt-2" tone="mint" />
                </span>
                <ArrowRight className="size-4 shrink-0 text-muted-foreground" />
              </Link>
            ))}
          </div>
        </div>

        <div className="rounded-3xl border border-border bg-card p-6 shadow-card">
          <SectionHeading eyebrow="Competency map" title="Current vs required" />
          <CompetencyRadar data={comp.radar} />
          <div className="mt-2 grid grid-cols-2 gap-3">
            {comp.scores.map((s) => {
              const d = domains[s.key];
              return (
                <div key={s.key} className="rounded-xl bg-surface-2 px-3 py-2.5">
                  <p className="text-xs font-bold">{d.short}</p>
                  <p className="mt-0.5 text-[11px] text-muted-foreground">
                    {s.current} / {s.required} required
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Gaps + recommendations */}
      <section className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-3xl border border-border bg-card p-6 shadow-card">
          <SectionHeading
            eyebrow="Skill-gap analysis"
            title="Priority gaps"
            actions={<AiChip label="AI ranked" />}
          />
          <div className="mt-4 space-y-3">
            {!topGaps.length ? (
              <p className="rounded-2xl border border-dashed border-border p-4 text-sm text-muted-foreground">
                No gaps to show yet — record your current levels on the competency page.
              </p>
            ) : null}
            {topGaps.map((g) => (
              <div
                key={g.skill.id}
                className="flex items-start justify-between gap-3 rounded-2xl border border-border p-4"
              >
                <div>
                  <p className="text-sm font-bold">{g.skill.name}</p>
                  <p className="mt-1 text-xs text-muted-foreground">
                    {domains[g.skill.domain].short} · needs {g.gap} more level
                    {g.gap > 1 ? "s" : ""}
                  </p>
                </div>
                <GapChip skill={g.skill} />
              </div>
            ))}
          </div>
          <Button asChild variant="ghost" className="mt-4 w-full rounded-xl">
            <Link to="/competency">
              See full competency profile <ArrowRight className="size-4" />
            </Link>
          </Button>
        </div>

        <div className="rounded-3xl border border-border bg-card p-6 shadow-card">
          <SectionHeading
            eyebrow="From iGOT Karmayogi & NSSTA TPAC"
            title="Recommended for you"
            actions={<AiChip label="Personalised" />}
          />
          <div className="mt-4 space-y-3">
            {!recommended.length ? (
              <p className="rounded-2xl border border-dashed border-border p-4 text-sm text-muted-foreground">
                Record your skill levels on the competency page and recommendations will appear here.
              </p>
            ) : null}
            {recommended.map((c) => (
              <div key={c.id} className="card-hover rounded-2xl border border-border p-4">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-sm font-bold">{c.title}</p>
                    <p className="mt-1 text-xs text-muted-foreground">
                      {c.provider} · {c.hours} h · {c.level}
                    </p>
                  </div>
                  <span className="shrink-0 rounded-full bg-mint/18 px-2.5 py-1 text-[11px] font-bold text-mint-foreground">
                    {c.matchScore}% match
                  </span>
                </div>
                <p className="mt-2.5 flex items-start gap-1.5 text-xs leading-relaxed text-muted-foreground">
                  <Sparkles className="mt-0.5 size-3.5 shrink-0 text-grape" />
                  Closes your recorded gaps in {c.closesGaps.join(", ")}.
                </p>
              </div>
            ))}
          </div>
          <Button asChild variant="ghost" className="mt-4 w-full rounded-xl">
            <Link to="/recommendations">
              Open full learning path <ArrowRight className="size-4" />
            </Link>
          </Button>
        </div>
      </section>
    </div>
  );
}
