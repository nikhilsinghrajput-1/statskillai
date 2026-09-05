import {
  PolarAngleAxis,
  PolarGrid,
  PolarRadiusAxis,
  Radar,
  RadarChart,
  ResponsiveContainer,
  Legend,
} from "recharts";
import { cn } from "@/lib/utils";
import { levelLabels } from "@/data/profile";
import { gapSeverity, type Skill } from "@/data/competencies";

export const severityTone = {
  critical: "bg-destructive/12 text-destructive",
  high: "bg-ember/20 text-ember-foreground",
  moderate: "bg-primary/12 text-primary",
  met: "bg-mint/18 text-mint-foreground",
} as const;

export function GapChip({ skill }: { skill: Skill }) {
  const sev = gapSeverity(skill);
  return (
    <span
      className={cn(
        "inline-flex shrink-0 items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-bold",
        severityTone[sev.tone],
      )}
    >
      {sev.label}
      {sev.gap > 0 ? <span className="opacity-70">· {sev.gap} lvl</span> : null}
    </span>
  );
}

export function LevelMeter({ current, required }: { current: number; required: number }) {
  return (
    <div className="flex items-center gap-1" aria-label={`Level ${current} of required ${required}`}>
      {[1, 2, 3, 4, 5].map((n) => (
        <span
          key={n}
          className={cn(
            "h-2.5 w-6 rounded-full transition-colors",
            n <= current
              ? "bg-primary"
              : n <= required
                ? "bg-ember/40 ring-1 ring-inset ring-ember/60"
                : "bg-secondary",
          )}
        />
      ))}
    </div>
  );
}

export function SkillRow({
  skill,
  onChange,
  saving,
}: {
  skill: Skill;
  onChange?: (level: number) => void;
  saving?: boolean;
}) {
  return (
    <div className="flex flex-wrap items-center gap-x-4 gap-y-2 rounded-xl px-3 py-3 transition-colors hover:bg-secondary/70">
      <div className="min-w-[210px] flex-1">
        <p className="text-sm font-semibold text-foreground">{skill.name}</p>
        <p className="mt-0.5 text-xs text-muted-foreground">
          Required for your role: {levelLabels[skill.required]}
        </p>
      </div>
      <div className="flex items-center gap-3">
        <LevelMeter current={skill.current} required={skill.required} />
        {onChange ? (
          <select
            value={skill.current}
            disabled={saving}
            onChange={(e) => onChange(Number(e.target.value))}
            aria-label={`Set your level for ${skill.name}`}
            className="w-[128px] rounded-lg border border-border bg-card px-2 py-1.5 text-xs font-semibold disabled:opacity-60"
          >
            {levelLabels.map((l, i) => (
              <option key={l} value={i}>
                {i === 0 ? "Not assessed" : l}
              </option>
            ))}
          </select>
        ) : (
          <span className="w-[92px] text-xs font-medium text-muted-foreground">
            {levelLabels[skill.current]}
          </span>
        )}
      </div>
      <GapChip skill={skill} />
    </div>
  );
}


export function CompetencyRadar({
  data,
}: {
  data: { domain: string; Current: number; Required: number }[];
}) {
  return (
    <div className="h-[300px] w-full">
      <ResponsiveContainer width="100%" height="100%">
        <RadarChart data={data} outerRadius="72%">
          <PolarGrid stroke="var(--color-border)" />
          <PolarAngleAxis
            dataKey="domain"
            tick={{ fill: "var(--color-muted-foreground)", fontSize: 12, fontWeight: 600 }}
          />
          <PolarRadiusAxis domain={[0, 100]} tick={false} axisLine={false} />
          <Radar
            name="Required"
            dataKey="Required"
            stroke="var(--color-ember)"
            fill="var(--color-ember)"
            fillOpacity={0.18}
            strokeWidth={2}
          />
          <Radar
            name="Current"
            dataKey="Current"
            stroke="var(--color-primary)"
            fill="var(--color-primary)"
            fillOpacity={0.35}
            strokeWidth={2}
          />
          <Legend
            iconType="circle"
            wrapperStyle={{ fontSize: 12, fontWeight: 600, paddingTop: 8 }}
          />
        </RadarChart>
      </ResponsiveContainer>
    </div>
  );
}
