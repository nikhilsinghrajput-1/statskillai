import { createFileRoute } from "@tanstack/react-router";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { AlertTriangle, Download, Sparkles, TrendingUp } from "lucide-react";
import { AiChip, SectionHeading } from "@/components/brand";
import { StatCard } from "@/components/stat-card";
import { Button } from "@/components/ui/button";
import {
  alerts,
  competencyDistribution,
  domainLabels,
  effectiveness,
  heatmap,
  igotUtilisation,
  officials,
  orgKpis,
  predictions,
  skillDemand,
} from "@/data/analytics";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/_app/admin")({
  head: () => ({
    meta: [
      { title: "Capacity Analytics · StatSkill AI" },
      {
        name: "description",
        content:
          "Organisation-wide competency heatmaps, training effectiveness, iGOT utilisation and skill-demand forecasts for the Official Statistical System.",
      },
      { property: "og:title", content: "Capacity Analytics · StatSkill AI" },
      {
        property: "og:description",
        content: "Workforce competency intelligence for statistical training administrators.",
      },
    ],
  }),
  component: Admin,
});

const tooltipStyle = {
  borderRadius: 14,
  border: "1px solid var(--color-border)",
  background: "var(--color-card)",
  fontSize: 12,
};

function heatTone(v: number) {
  if (v >= 80) return "bg-mint text-mint-foreground";
  if (v >= 65) return "bg-mint/55 text-mint-foreground";
  if (v >= 50) return "bg-ember/45 text-ember-foreground";
  if (v >= 40) return "bg-ember/70 text-ember-foreground";
  return "bg-destructive/75 text-destructive-foreground";
}

const statusTone: Record<string, string> = {
  Exemplary: "bg-mint/20 text-mint-foreground",
  "On track": "bg-primary/12 text-primary",
  "Needs attention": "bg-ember/25 text-ember-foreground",
  "At risk": "bg-destructive/15 text-destructive",
};

const alertTone = {
  critical: "border-destructive/35 bg-destructive/[0.06] text-destructive",
  high: "border-ember/40 bg-ember/[0.08] text-ember-foreground",
  moderate: "border-primary/30 bg-primary/[0.05] text-primary",
} as const;

function Admin() {
  return (
    <div className="mx-auto max-w-7xl space-y-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <SectionHeading
          eyebrow="Administrator view"
          title="Capacity building analytics"
          subtitle="Competency intelligence across MoSPI, NSO divisions, state directorates and NSSTA faculty — refreshed nightly from iGOT Karmayogi and internal assessments."
        />
        <Button variant="secondary" className="rounded-xl">
          <Download className="size-4" /> Export board report
        </Button>
      </div>

      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {orgKpis.map((k) => (
          <StatCard key={k.label} label={k.label} value={k.value} delta={k.delta} tone={k.tone} />
        ))}
      </section>

      <section className="grid gap-6 xl:grid-cols-[1.35fr_1fr]">
        <div className="rounded-3xl border border-border bg-card p-6 shadow-card">
          <SectionHeading
            eyebrow="Where the gaps are"
            title="Competency heatmap by division"
            subtitle="Average competency coverage (%) against role requirements."
          />
          <div className="mt-5 overflow-x-auto">
            <table className="w-full min-w-[560px] border-separate border-spacing-1.5">
              <thead>
                <tr>
                  <th className="w-56" />
                  {domainLabels.map((d) => (
                    <th
                      key={d}
                      className="px-2 pb-1 text-[11px] font-bold uppercase tracking-wider text-muted-foreground"
                    >
                      {d}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {heatmap.map((row) => (
                  <tr key={row.dept}>
                    <td className="pr-3 text-xs font-semibold leading-snug">{row.dept}</td>
                    {row.values.map((v, i) => (
                      <td key={i}>
                        <div
                          className={cn(
                            "grid h-11 place-items-center rounded-xl text-xs font-bold transition-transform hover:scale-[1.06]",
                            heatTone(v),
                          )}
                        >
                          {v}
                        </div>
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="mt-4 flex flex-wrap items-center gap-4 text-[11px] text-muted-foreground">
            <span className="inline-flex items-center gap-1.5">
              <span className="size-3 rounded bg-destructive/75" /> Critical (&lt;40)
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="size-3 rounded bg-ember/70" /> Weak
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="size-3 rounded bg-mint/55" /> Adequate
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="size-3 rounded bg-mint" /> Strong (80+)
            </span>
          </div>
        </div>

        <div className="space-y-6">
          <div className="rounded-3xl border border-border bg-card p-6 shadow-card">
            <SectionHeading eyebrow="Workforce" title="Officials by competency level" />
            <div className="mt-4 h-[210px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={competencyDistribution}>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" vertical={false} />
                  <XAxis dataKey="level" tick={{ fontSize: 11, fill: "var(--color-muted-foreground)" }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fontSize: 11, fill: "var(--color-muted-foreground)" }} axisLine={false} tickLine={false} />
                  <Tooltip contentStyle={tooltipStyle} />
                  <Bar dataKey="officials" radius={[8, 8, 0, 0]} fill="var(--color-chart-1)" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="rounded-3xl border border-border bg-card p-6 shadow-card">
            <SectionHeading eyebrow="iGOT Karmayogi" title="Recommendation utilisation" />
            <div className="mt-2 h-[230px]">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={igotUtilisation}
                    dataKey="value"
                    nameKey="name"
                    innerRadius={52}
                    outerRadius={80}
                    paddingAngle={3}
                  >
                    {igotUtilisation.map((s) => (
                      <Cell key={s.name} fill={s.color} />
                    ))}
                  </Pie>
                  <Legend wrapperStyle={{ fontSize: 11 }} />
                  <Tooltip contentStyle={tooltipStyle} />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </section>

      <section className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-3xl border border-border bg-card p-6 shadow-card">
          <SectionHeading
            eyebrow="Impact"
            title="Training effectiveness"
            subtitle="Pre- and post-assessment scores against completion rate."
          />
          <div className="mt-5 h-[260px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={effectiveness}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" vertical={false} />
                <XAxis dataKey="month" tick={{ fontSize: 11, fill: "var(--color-muted-foreground)" }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: "var(--color-muted-foreground)" }} axisLine={false} tickLine={false} />
                <Tooltip contentStyle={tooltipStyle} />
                <Legend wrapperStyle={{ fontSize: 11 }} />
                <Line type="monotone" dataKey="preScore" name="Pre" stroke="var(--color-chart-3)" strokeWidth={2.5} dot={false} />
                <Line type="monotone" dataKey="postScore" name="Post" stroke="var(--color-chart-2)" strokeWidth={2.5} dot={false} />
                <Line type="monotone" dataKey="completion" name="Completion %" stroke="var(--color-chart-1)" strokeWidth={2.5} strokeDasharray="5 4" dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="rounded-3xl border border-border bg-card p-6 shadow-card">
          <SectionHeading
            eyebrow="Forecast"
            title="Skill demand: today vs 2027"
            subtitle="Share of role profiles requiring Practitioner level or above."
          />
          <div className="mt-5 h-[260px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={skillDemand} layout="vertical" barGap={4}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" horizontal={false} />
                <XAxis type="number" tick={{ fontSize: 11, fill: "var(--color-muted-foreground)" }} axisLine={false} tickLine={false} />
                <YAxis type="category" dataKey="skill" width={110} tick={{ fontSize: 11, fill: "var(--color-muted-foreground)" }} axisLine={false} tickLine={false} />
                <Tooltip contentStyle={tooltipStyle} />
                <Legend wrapperStyle={{ fontSize: 11 }} />
                <Bar dataKey="now" name="Current supply" radius={[0, 6, 6, 0]} fill="var(--color-chart-3)" />
                <Bar dataKey="forecast" name="2027 demand" radius={[0, 6, 6, 0]} fill="var(--color-chart-1)" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </section>

      <section className="grid gap-6 lg:grid-cols-[1fr_1fr]">
        <div className="space-y-3">
          <SectionHeading eyebrow="Needs action" title="Capacity alerts" />
          {alerts.map((a) => (
            <div key={a.title} className={cn("rounded-2xl border p-4", alertTone[a.tone])}>
              <p className="flex items-start gap-2 text-sm font-bold">
                <AlertTriangle className="mt-0.5 size-4 shrink-0" />
                {a.title}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-foreground/80">{a.detail}</p>
            </div>
          ))}
        </div>

        <div className="rounded-3xl border border-grape/25 bg-grape/[0.05] p-6">
          <div className="flex items-center justify-between gap-3">
            <p className="flex items-center gap-2 font-display text-lg font-bold">
              <Sparkles className="size-5 text-grape" /> Karma's workforce forecast
            </p>
            <AiChip />
          </div>
          <ul className="mt-4 space-y-3">
            {predictions.map((p) => (
              <li key={p} className="flex gap-2.5 text-sm leading-relaxed text-foreground/85">
                <TrendingUp className="mt-0.5 size-4 shrink-0 text-grape" />
                {p}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="rounded-3xl border border-border bg-card p-6 shadow-card">
        <SectionHeading
          eyebrow="Roster"
          title="Officials competency register"
          subtitle="Individual competency index, open gaps and learning hours this year."
        />
        <div className="mt-5 overflow-x-auto">
          <table className="w-full min-w-[760px] text-sm">
            <thead>
              <tr className="border-b border-border text-left text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
                <th className="pb-3 pr-4">Official</th>
                <th className="pb-3 pr-4">Division</th>
                <th className="pb-3 pr-4">Index</th>
                <th className="pb-3 pr-4">Open gaps</th>
                <th className="pb-3 pr-4">Hours</th>
                <th className="pb-3">Status</th>
              </tr>
            </thead>
            <tbody>
              {officials.map((o) => (
                <tr key={o.name} className="border-b border-border/60 last:border-0">
                  <td className="py-3 pr-4">
                    <p className="font-semibold">{o.name}</p>
                    <p className="text-xs text-muted-foreground">{o.role}</p>
                  </td>
                  <td className="py-3 pr-4 text-xs text-muted-foreground">{o.dept}</td>
                  <td className="py-3 pr-4">
                    <div className="flex items-center gap-2">
                      <span className="font-bold">{o.index}</span>
                      <span className="h-1.5 w-16 overflow-hidden rounded-full bg-secondary">
                        <span
                          className="block h-full rounded-full bg-primary"
                          style={{ width: `${o.index}%` }}
                        />
                      </span>
                    </div>
                  </td>
                  <td className="py-3 pr-4">{o.gaps}</td>
                  <td className="py-3 pr-4">{o.hours}</td>
                  <td className="py-3">
                    <span
                      className={cn(
                        "rounded-full px-2.5 py-1 text-[11px] font-bold",
                        statusTone[o.status],
                      )}
                    >
                      {o.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
