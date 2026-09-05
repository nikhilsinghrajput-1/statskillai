import { createFileRoute } from "@tanstack/react-router";
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { Award, Crown, Flame, Lock, Trophy } from "lucide-react";
import { SectionHeading } from "@/components/brand";
import { ProgressBar, StatCard } from "@/components/stat-card";
import { badges } from "@/data/trails";
import { useEarnedBadges, useProfile, useQuizAttempts, useUnitProgress } from "@/lib/learner";
import { rankFor } from "@/lib/ranks";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/_app/achievements")({
  head: () => ({
    meta: [
      { title: "Achievements & Badges · StatSkill AI" },
      {
        name: "description",
        content:
          "Badge wall, ranks, points history, learning streak and departmental leaderboard for capacity-building progress.",
      },
      { property: "og:title", content: "Achievements & Badges · StatSkill AI" },
      {
        property: "og:description",
        content: "Gamified progress tracking for officials building statistical and digital skills.",
      },
    ],
  }),
  component: Achievements,
});

const tone = {
  primary: "bg-primary/12 text-primary",
  ember: "bg-ember/20 text-ember-foreground",
  mint: "bg-mint/18 text-mint-foreground",
  grape: "bg-grape/12 text-grape",
} as const;

function Achievements() {
  const { data: profile } = useProfile();
  const { data: earnedRows = [] } = useEarnedBadges();
  const { data: attempts = [] } = useQuizAttempts();
  const { data: units = [] } = useUnitProgress();
  const earnedAt = new Map(earnedRows.map((b) => [b.badge_id, b.earned_at]));
  const earned = badges.filter((b) => earnedAt.has(b.name));
  const points = profile?.points ?? 0;
  const streak = profile?.streak_days ?? 0;
  const rank = rankFor(points);
  const toNext = rank.toNext;

  const monthKey = (iso: string) =>
    new Date(iso).toLocaleDateString("en-IN", { month: "short", year: "2-digit" });
  const monthly = new Map<string, number>();
  for (const u of units) {
    const k = monthKey(u.completed_at as string);
    monthly.set(k, (monthly.get(k) ?? 0) + (u.points ?? 0));
  }
  const pointsHistory = [...monthly.entries()].map(([month, pts]) => ({ month, points: pts }));

  const activeDays = new Set(
    units.map((u) => new Date(u.completed_at as string).toDateString()),
  );
  const last28 = Array.from({ length: 28 }).map((_, i) => {
    const d = new Date();
    d.setDate(d.getDate() - (27 - i));
    return activeDays.has(d.toDateString());
  });

  const activity = [
    ...units.map((u) => ({
      at: u.completed_at as string,
      title: `Completed unit ${u.unit_id}`,
      detail: u.trail_id,
      points: u.points ?? 0,
    })),
    ...attempts.map((a) => ({
      at: a.taken_at as string,
      title: a.label || "Assessment",
      detail: `Scored ${a.score}/${a.total}`,
      points: 0,
    })),
  ]
    .sort((a, b) => +new Date(b.at) - +new Date(a.at))
    .slice(0, 8);
  return (
    <div className="mx-auto max-w-7xl space-y-8">
      <SectionHeading
        eyebrow="Recognition"
        title="Achievements"
        subtitle="Points, ranks and badges are awarded for verified competency gains — completed units, checkpoint quizzes and trail assessments."
      />

      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Total points" value={points.toLocaleString("en-IN")} delta={`${attempts.length} assessments`} hint="on your record" icon={<Trophy className="size-4" />} />
        <StatCard label="Current rank" value={rank.rank} delta={`${points.toLocaleString("en-IN")} pts`} tone="ember" icon={<Crown className="size-4" />} />
        <StatCard label="Badges earned" value={`${earned.length} / ${badges.length}`} tone="mint" icon={<Award className="size-4" />} />
        <StatCard label="Learning streak" value={`${streak} days`} tone="grape" icon={<Flame className="size-4" />} />
      </section>

      <section className="rounded-3xl border border-border bg-card p-6 shadow-card">
        <SectionHeading eyebrow="Badge wall" title="Your badges" />
        <div className="mt-5 grid gap-4 sm:grid-cols-3 lg:grid-cols-5">
          {badges.map((b, i) => (
            <div
              key={b.id}
              className={cn(
                "card-hover rounded-2xl border p-4 text-center",
                earnedAt.has(b.name) ? "border-border bg-surface-2" : "border-dashed border-border opacity-70",
              )}
            >
              <span
                className={cn(
                  "mx-auto grid size-16 place-items-center rounded-full",
                  earnedAt.has(b.name) ? tone[b.tone] : "bg-secondary text-muted-foreground",
                )}
                style={earnedAt.has(b.name) ? { animation: `badge-pop 520ms ${i * 60}ms both` } : undefined}
              >
                {earnedAt.has(b.name) ? <Award className="size-7" /> : <Lock className="size-6" />}
              </span>
              <p className="mt-3 text-sm font-bold leading-snug">{b.name}</p>
              <p className="mt-0.5 text-[11px] text-muted-foreground">{b.domain}</p>
              <p className="mt-1.5 text-[11px] font-semibold text-primary">
                {earnedAt.has(b.name)
                  ? new Date(earnedAt.get(b.name)!).toLocaleDateString("en-IN", {
                      day: "numeric",
                      month: "short",
                      year: "numeric",
                    })
                  : "Not earned yet"}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="grid gap-6 lg:grid-cols-[1.1fr_1fr]">
        <div className="rounded-3xl border border-border bg-card p-6 shadow-card">
          <SectionHeading eyebrow="Momentum" title="Points earned per month" />
          {pointsHistory.length ? (
          <div className="mt-5 h-[260px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={pointsHistory}>
                <defs>
                  <linearGradient id="pts" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="var(--color-chart-1)" stopOpacity={0.55} />
                    <stop offset="100%" stopColor="var(--color-chart-1)" stopOpacity={0.04} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" vertical={false} />
                <XAxis dataKey="month" tick={{ fontSize: 12, fill: "var(--color-muted-foreground)" }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 12, fill: "var(--color-muted-foreground)" }} axisLine={false} tickLine={false} />
                <Tooltip
                  contentStyle={{
                    borderRadius: 14,
                    border: "1px solid var(--color-border)",
                    background: "var(--color-card)",
                    fontSize: 12,
                  }}
                />
                <Area type="monotone" dataKey="points" stroke="var(--color-chart-1)" strokeWidth={2.5} fill="url(#pts)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
          ) : (
            <p className="mt-5 rounded-2xl border border-dashed border-border p-4 text-sm text-muted-foreground">
              No points recorded yet. Finish a unit in any trail and your momentum chart will build up here.
            </p>
          )}

          <div className="mt-4 rounded-2xl bg-surface-2 p-4">
            <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
              Streak · last 28 days
            </p>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {Array.from({ length: 28 }).map((_, i) => (
                <span
                  key={i}
                  className={cn(
                    "size-5 rounded-md",
                    last28[i] ? "bg-ember" : "bg-secondary",
                  )}
                />
              ))}
            </div>
          </div>
        </div>

        <div className="rounded-3xl border border-border bg-card p-6 shadow-card">
          <SectionHeading eyebrow="Your record" title="Recent activity" />
          <div className="mt-5 space-y-2.5">
            {activity.length ? (
              activity.map((a, i) => (
                <div key={i} className="flex items-center gap-3 rounded-2xl border border-border px-4 py-3">
                  <span className="grid size-8 shrink-0 place-items-center rounded-xl bg-secondary text-secondary-foreground">
                    <Award className="size-4" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-bold">{a.title}</p>
                    <p className="truncate text-xs text-muted-foreground">{a.detail}</p>
                  </div>
                  <div className="text-right">
                    {a.points ? <p className="text-sm font-bold">+{a.points}</p> : null}
                    <p className="text-[11px] text-muted-foreground">
                      {new Date(a.at).toLocaleDateString("en-IN", { day: "numeric", month: "short" })}
                    </p>
                  </div>
                </div>
              ))
            ) : (
              <p className="rounded-2xl border border-dashed border-border p-4 text-sm text-muted-foreground">
                Nothing recorded yet — complete a unit or a checkpoint quiz to start your record.
              </p>
            )}
          </div>

          <div className="mt-5 rounded-2xl bg-hero p-5 text-navy-foreground">
            <p className="text-sm font-bold">
              {rank.next ? `Next rank: ${rank.next}` : `Top rank: ${rank.rank}`}
            </p>
            <p className="mt-1 text-xs text-navy-foreground/75">
              {rank.next
                ? `${toNext.toLocaleString("en-IN")} points to go.`
                : "You have reached the highest rank on the platform."}
            </p>
            <ProgressBar value={rank.pct} className="mt-3" tone="ember" />
          </div>
        </div>
      </section>
    </div>
  );
}
