import { createFileRoute } from "@tanstack/react-router";
import { BadgeCheck, Briefcase, GraduationCap, Languages, Loader2, MapPin, RefreshCw, Sparkles } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { AiChip, SectionHeading } from "@/components/brand";
import { generateGapNarrative } from "@/lib/ai.functions";
import { domainsSummary, gapsSummary } from "@/lib/ai-context";
import { useAuth } from "@/lib/auth";
import { CompetencyRadar, SkillRow } from "@/components/competency";
import { ProgressBar } from "@/components/stat-card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { aiGapNarrative, officer } from "@/data/profile";
import { domains, domainScore, radarData, skills, type DomainKey } from "@/data/competencies";

export const Route = createFileRoute("/_app/competency")({
  head: () => ({
    meta: [
      { title: "Competency Profile · StatSkill AI" },
      {
        name: "description",
        content:
          "AI-generated competency profile across statistical, technical, digital governance and behavioural domains, with current versus required levels.",
      },
      { property: "og:title", content: "Competency Profile · StatSkill AI" },
      {
        property: "og:description",
        content: "Current versus required competency levels for an official in India's statistical system.",
      },
    ],
  }),
  component: CompetencyPage,
});

function CompetencyPage() {
  return (
    <div className="mx-auto max-w-7xl space-y-8">
      <SectionHeading
        eyebrow="Competency intelligence"
        title="Your competency profile"
        subtitle="Built automatically from your designation, job role, current assignment, qualifications, service history and completed iGOT Karmayogi learning, then scored against the Official Statistics competency framework."
        actions={<AiChip label="Auto-generated" />}
      />

      <section className="grid gap-6 lg:grid-cols-[1fr_1.1fr]">
        <div className="reveal rounded-3xl border border-border bg-card p-6 shadow-card">
          <div className="flex items-center gap-4">
            <span className="grid size-14 place-items-center rounded-2xl bg-hero font-display text-lg font-bold text-navy-foreground">
              {officer.initials}
            </span>
            <div>
              <h3 className="text-lg font-bold">{officer.name}</h3>
              <p className="text-sm text-muted-foreground">{officer.designation}</p>
            </div>
          </div>

          <dl className="mt-5 grid gap-3 sm:grid-cols-2">
            <Field icon={<Briefcase className="size-3.5" />} label="Department" value={officer.department} />
            <Field icon={<BadgeCheck className="size-3.5" />} label="Job role" value={officer.jobRole} />
            <Field icon={<Sparkles className="size-3.5" />} label="Current assignment" value={officer.assignment} />
            <Field icon={<GraduationCap className="size-3.5" />} label="Qualification" value={officer.qualification} />
            <Field icon={<Briefcase className="size-3.5" />} label="Service" value={`${officer.cadre} · ${officer.experienceYears} years`} />
            <Field icon={<MapPin className="size-3.5" />} label="Station" value={officer.station} />
            <Field icon={<Languages className="size-3.5" />} label="Languages" value={officer.languages.join(", ")} />
            <Field icon={<BadgeCheck className="size-3.5" />} label="iGOT profile" value={officer.igotId} />
          </dl>

          <div className="mt-6">
            <p className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
              Previous trainings on record
            </p>
            <ul className="mt-2.5 space-y-2">
              {officer.priorTrainings.map((t) => (
                <li key={t.title} className="flex items-start gap-2.5 rounded-xl bg-surface-2 px-3 py-2.5">
                  <BadgeCheck className="mt-0.5 size-4 shrink-0 text-mint-foreground" />
                  <span>
                    <span className="block text-sm font-semibold">{t.title}</span>
                    <span className="text-xs text-muted-foreground">
                      {t.provider} · {t.year}
                    </span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="space-y-6">
          <div className="rounded-3xl border border-border bg-card p-6 shadow-card">
            <SectionHeading eyebrow="Domain coverage" title="Current vs required" />
            <CompetencyRadar data={radarData} />
          </div>

          <GapNarrative />
        </div>
      </section>

      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {(Object.keys(domains) as DomainKey[]).map((k) => {
          const s = domainScore(k);
          return (
            <div key={k} className="card-hover rounded-2xl border border-border bg-card p-5 shadow-card">
              <p className="text-sm font-bold">{domains[k].label}</p>
              <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{domains[k].blurb}</p>
              <div className="mt-4 flex items-baseline gap-2">
                <span className="font-display text-2xl font-bold">{s.current}</span>
                <span className="text-xs font-semibold text-muted-foreground">/ {s.required} required</span>
              </div>
              <ProgressBar value={s.current} className="mt-2" tone={s.current >= s.required ? "mint" : "ember"} />
            </div>
          );
        })}
      </section>

      <section className="rounded-3xl border border-border bg-card p-6 shadow-card">
        <SectionHeading
          eyebrow="Skill-level detail"
          title="Competency framework scoring"
          subtitle="Filled bars show your assessed level; outlined bars show the level required for your role."
        />
        <Tabs defaultValue="statistical" className="mt-5">
          <TabsList className="flex h-auto w-full flex-wrap justify-start gap-1 rounded-xl bg-secondary p-1">
            {(Object.keys(domains) as DomainKey[]).map((k) => (
              <TabsTrigger key={k} value={k} className="rounded-lg text-xs font-bold">
                {domains[k].short}
              </TabsTrigger>
            ))}
          </TabsList>
          {(Object.keys(domains) as DomainKey[]).map((k) => (
            <TabsContent key={k} value={k} className="mt-4 divide-y divide-border">
              {skills
                .filter((s) => s.domain === k)
                .map((s) => (
                  <SkillRow key={s.id} skill={s} />
                ))}
            </TabsContent>
          ))}
        </Tabs>
      </section>
    </div>
  );
}

function GapNarrative() {
  const { user } = useAuth();
  const run = useServerFn(generateGapNarrative);
  const { data, isFetching, isError, error, refetch } = useQuery({
    queryKey: ["gap-narrative", user?.id],
    enabled: !!user,
    staleTime: 30 * 60 * 1000,
    queryFn: () => run({ data: { gaps: gapsSummary(), domains: domainsSummary() } }),
  });

  const points = data?.points ?? [];

  return (
    <div className="rounded-3xl border border-grape/25 bg-grape/[0.04] p-6">
      <div className="flex items-center justify-between gap-3">
        <h3 className="text-base font-bold">What the AI concluded</h3>
        <div className="flex items-center gap-2">
          <AiChip />
          <button
            onClick={() => refetch()}
            disabled={isFetching}
            className="rounded-lg p-1.5 text-muted-foreground transition-colors hover:bg-grape/10 hover:text-grape disabled:opacity-50"
            aria-label="Regenerate analysis"
          >
            <RefreshCw className={isFetching ? "size-4 animate-spin" : "size-4"} />
          </button>
        </div>
      </div>

      {isFetching && !points.length ? (
        <p className="mt-4 flex items-center gap-2 text-sm text-muted-foreground">
          <Loader2 className="size-4 animate-spin" />
          Karma is reading your profile and progress…
        </p>
      ) : isError ? (
        <p className="mt-4 text-sm text-muted-foreground">
          {error instanceof Error ? error.message : "Could not generate the analysis just now."}
        </p>
      ) : (
        <ul className="mt-3 space-y-2.5">
          {points.map((n) => (
            <li key={n} className="flex gap-2.5 text-sm leading-relaxed text-foreground/85">
              <Sparkles className="mt-0.5 size-4 shrink-0 text-grape" />
              {n}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

function Field({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
}) {
  return (
    <div className="rounded-xl bg-surface-2 px-3 py-2.5">
      <dt className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
        {icon}
        {label}
      </dt>
      <dd className="mt-1 text-sm font-semibold leading-snug">{value}</dd>
    </div>
  );
}
