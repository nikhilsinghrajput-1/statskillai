import { cn } from "@/lib/utils";

export function Logo({
  className,
  tone = "light",
}: {
  className?: string;
  tone?: "light" | "dark";
}) {
  return (
    <span className={cn("flex items-center gap-2.5", className)}>
      <span className="relative grid size-9 place-items-center rounded-xl bg-ember-gradient shadow-glow">
        <svg viewBox="0 0 24 24" className="size-5" aria-hidden="true">
          <path
            d="M3 19c3.5 0 4.5-6 7-6s3.5 6 7 6"
            fill="none"
            stroke="var(--color-navy)"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          <circle cx="10" cy="13" r="2.2" fill="var(--color-navy)" />
          <path d="M17 4.5l1.2 2.6 2.8.3-2.1 1.9.6 2.8-2.5-1.4-2.5 1.4.6-2.8-2.1-1.9 2.8-.3z" fill="var(--color-navy)" opacity=".85" />
        </svg>
      </span>
      <span className="leading-tight">
        <span
          className={cn(
            "block font-display text-[15px] font-bold tracking-tight",
            tone === "light" ? "text-navy-foreground" : "text-foreground",
          )}
        >
          StatSkill AI
        </span>
        <span
          className={cn(
            "block text-[10px] font-semibold uppercase tracking-[0.16em]",
            tone === "light" ? "text-navy-foreground/60" : "text-muted-foreground",
          )}
        >
          MoSPI · Karmayogi
        </span>
      </span>
    </span>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  className,
  actions,
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  className?: string;
  actions?: React.ReactNode;
}) {
  return (
    <div className={cn("flex flex-wrap items-end justify-between gap-4", className)}>
      <div>
        {eyebrow ? (
          <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-primary">{eyebrow}</p>
        ) : null}
        <h2 className="mt-1 text-2xl font-bold text-foreground sm:text-[26px]">{title}</h2>
        {subtitle ? (
          <p className="mt-1.5 max-w-2xl text-sm text-muted-foreground">{subtitle}</p>
        ) : null}
      </div>
      {actions}
    </div>
  );
}

export function AiChip({ label = "AI generated" }: { label?: string }) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full bg-grape/10 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wide text-grape">
      <svg viewBox="0 0 24 24" className="size-3" aria-hidden="true">
        <path
          d="M12 3l1.9 4.6L18.5 9.5 13.9 11.4 12 16l-1.9-4.6L5.5 9.5l4.6-1.9z"
          fill="currentColor"
        />
      </svg>
      {label}
    </span>
  );
}
