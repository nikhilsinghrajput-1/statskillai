import { cn } from "@/lib/utils";

const tones = {
  primary: "bg-primary/10 text-primary",
  ember: "bg-ember/15 text-ember-foreground",
  mint: "bg-mint/15 text-mint-foreground",
  grape: "bg-grape/10 text-grape",
} as const;

export type Tone = keyof typeof tones;

export function StatCard({
  label,
  value,
  hint,
  delta,
  tone = "primary",
  icon,
  className,
}: {
  label: string;
  value: string | number;
  hint?: string;
  delta?: string;
  tone?: Tone;
  icon?: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "card-hover rounded-2xl border border-border bg-card p-5 shadow-card",
        className,
      )}
    >
      <div className="flex items-start justify-between gap-3">
        <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          {label}
        </p>
        {icon ? (
          <span className={cn("grid size-9 place-items-center rounded-xl", tones[tone])}>
            {icon}
          </span>
        ) : null}
      </div>
      <p className="mt-3 font-display text-3xl font-bold tracking-tight text-foreground">{value}</p>
      <div className="mt-1.5 flex items-center gap-2">
        {delta ? (
          <span className={cn("rounded-full px-2 py-0.5 text-[11px] font-bold", tones[tone])}>
            {delta}
          </span>
        ) : null}
        {hint ? <span className="text-xs text-muted-foreground">{hint}</span> : null}
      </div>
    </div>
  );
}

export function ProgressBar({
  value,
  tone = "primary",
  className,
  showLabel,
}: {
  value: number;
  tone?: Tone;
  className?: string;
  showLabel?: boolean;
}) {
  const fill = {
    primary: "bg-primary",
    ember: "bg-ember",
    mint: "bg-mint",
    grape: "bg-grape",
  }[tone];
  return (
    <div className={cn("flex items-center gap-3", className)}>
      <div className="h-2 w-full overflow-hidden rounded-full bg-secondary">
        <div
          className={cn("h-full rounded-full transition-[width] duration-700 ease-out", fill)}
          style={{ width: `${Math.min(100, Math.max(0, value))}%` }}
        />
      </div>
      {showLabel ? (
        <span className="w-10 shrink-0 text-right text-xs font-bold text-muted-foreground">
          {value}%
        </span>
      ) : null}
    </div>
  );
}

export function ProgressRing({
  value,
  size = 92,
  label,
}: {
  value: number;
  size?: number;
  label?: string;
}) {
  const r = (size - 12) / 2;
  const c = 2 * Math.PI * r;
  return (
    <div className="relative grid place-items-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="var(--color-secondary)" strokeWidth="8" />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke="var(--color-ember)"
          strokeWidth="8"
          strokeLinecap="round"
          strokeDasharray={c}
          strokeDashoffset={c - (c * value) / 100}
          style={{ transition: "stroke-dashoffset 900ms cubic-bezier(0.16,1,0.3,1)" }}
        />
      </svg>
      <div className="absolute text-center">
        <span className="block font-display text-lg font-bold leading-none">{value}%</span>
        {label ? (
          <span className="mt-0.5 block text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">
            {label}
          </span>
        ) : null}
      </div>
    </div>
  );
}
