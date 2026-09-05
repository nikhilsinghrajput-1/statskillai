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
import { badges, leaderboard, pointsHistory } from "@/data/trails";
import { useEarnedBadges, useProfile, useQuizAttempts } from "@/lib/learner";
import { officer } from "@/data/profile";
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
  const earnedIds = new Set(earnedRows.map((b) => b.badge_id));
  const earned = badges.filter((b) => earnedIds.has(b.name));
  const points = profile?.points ?? 0;
  const streak = profile?.streak_days ?? 0;
  const nextRankAt = 22000;
  const toNext = Math.max(nextRankAt - points, 0);
  return (
    <div className="mx-auto max-w-7xl space-y-8">
      <SectionHeading
        eyebrow="Recognition"
        title="Achievements"
        subtitle="Points, ranks and badges are awarded for verified competency gains — completed units, checkpoint quizzes and trail assessments."
      />

      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Total points" value={points.toLocaleString("en-IN")} delta={`${attempts.length} assessments`} hint="on your record" icon={<Trophy className="size-4" />} />
        <StatCard label="Current rank" value={officer.rank} delta={`#3 in division`} tone="ember" icon={<Crown className="size-4" />} />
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
                b.earned ? "border-border bg-surface-2" : "border-dashed border-border opacity-70",
              )}
            >
              <span
                className={cn(
                  "mx-auto grid size-16 place-items-center rounded-full",
                  b.earned ? tone[b.tone] : "bg-secondary text-muted-foreground",
                )}
                style={b.earned ? { animation: `badge-pop 520ms ${i * 60}ms both` } : undefined}
              >
                {b.earned ? <Award className="size-7" /> : <Lock className="size-6" />}
              </span>
              <p className="mt-3 text-sm font-bold leading-snug">{b.name}</p>
              <p className="mt-0.5 text-[11px] text-muted-foreground">{b.domain}</p>
              <p className="mt-1.5 text-[11px] font-semibold text-primary">{b.date}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="grid gap-6 lg:grid-cols-[1.1fr_1fr]">
        <div className="rounded-3xl border border-border bg-card p-6 shadow-card">
          <SectionHeading eyebrow="Momentum" title="Points earned per month" />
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
                    i < 5 ? "bg-secondary" : i % 9 === 4 ? "bg-ember/40" : "bg-ember",
                  )}
                />
              ))}
            </div>
          </div>
        </div>

        <div className="rounded-3xl border border-border bg-card p-6 shadow-card">
          <SectionHeading eyebrow="Friendly competition" title="Division leaderboard" />
          <div className="mt-5 space-y-2.5">
            {leaderboard.map((l) => (
              <div
                key={l.rank}
                className={cn(
                  "flex items-center gap-3 rounded-2xl border px-4 py-3",
                  l.you ? "border-primary/40 bg-primary/[0.06]" : "border-border",
                )}
              >
                <span
                  className={cn(
                    "grid size-8 shrink-0 place-items-center rounded-xl font-display text-sm font-bold",
                    l.rank === 1 ? "bg-ember-gradient text-navy" : "bg-secondary text-secondary-foreground",
                  )}
                >
                  {l.rank}
                </span>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-bold">
                    {l.name} {l.you ? <span className="text-primary">· you</span> : null}
                  </p>
                  <p className="truncate text-xs text-muted-foreground">{l.unit}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-bold">{l.points.toLocaleString("en-IN")}</p>
                  <p className="text-[11px] text-muted-foreground">{l.badges} badges</p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-5 rounded-2xl bg-hero p-5 text-navy-foreground">
            <p className="text-sm font-bold">Next rank: {officer.nextRank}</p>
            <p className="mt-1 text-xs text-navy-foreground/75">
              {toNext.toLocaleString("en-IN")} points to go — the ML Foundations
              module alone is worth 900.
            </p>
            <ProgressBar value={84} className="mt-3" tone="ember" />
          </div>
        </div>
      </section>
    </div>
  );
}
