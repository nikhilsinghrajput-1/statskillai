import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import {
  BadgeCheck,
  Briefcase,
  GraduationCap,
  Languages,
  Loader2,
  MapPin,
  Plus,
  RefreshCw,
  Sparkles,
  Trash2,
} from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { AiChip, SectionHeading } from "@/components/brand";
import { generateGapNarrative } from "@/lib/ai.functions";
import { domainsSummary, gapsSummary } from "@/lib/ai-context";
import { useAuth } from "@/lib/auth";
import { CompetencyRadar, SkillRow } from "@/components/competency";
import { ProgressBar } from "@/components/stat-card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { domains, type DomainKey, type Skill } from "@/data/competencies";
import { useCompetency, useSetSkillLevel } from "@/lib/competency";
import {
  initials,
  useAddPriorTraining,
  usePriorTrainings,
  useProfile,
  useRemovePriorTraining,
  useUpdateProfile,
} from "@/lib/learner";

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

const dash = (v?: string | null) => (v && v.trim() ? v.trim() : "Not added yet");

function CompetencyPage() {
  const { user } = useAuth();
  const { data: profile } = useProfile();
  const comp = useCompetency();
  const setLevel = useSetSkillLevel();

  const name = profile?.full_name?.trim() || user?.email?.split("@")[0] || "Official";
  const languages = profile?.languages?.length ? profile.languages.join(", ") : "Not added yet";

  return (
    <div className="mx-auto max-w-7xl space-y-8">
      <SectionHeading
        eyebrow="Competency intelligence"
        title="Your competency profile"
        subtitle="Built from the details on your account and the levels you record below, then scored against the Official Statistics competency framework."
        actions={<AiChip label="Live from your account" />}
      />

      <section className="grid gap-6 lg:grid-cols-[1fr_1.1fr]">
        <div className="reveal rounded-3xl border border-border bg-card p-6 shadow-card">
          <div className="flex items-center gap-4">
            <span className="grid size-14 place-items-center rounded-2xl bg-hero font-display text-lg font-bold text-navy-foreground">
              {initials(name)}
            </span>
            <div>
              <h3 className="text-lg font-bold">{name}</h3>
              <p className="text-sm text-muted-foreground">{dash(profile?.designation)}</p>
            </div>
          </div>

          <dl className="mt-5 grid gap-3 sm:grid-cols-2">
            <Field icon={<Briefcase className="size-3.5" />} label="Department" value={dash(profile?.department)} />
            <Field icon={<BadgeCheck className="size-3.5" />} label="Job role" value={dash(profile?.job_role)} />
            <Field icon={<Sparkles className="size-3.5" />} label="Current assignment" value={dash(profile?.assignment)} />
            <Field icon={<GraduationCap className="size-3.5" />} label="Qualification" value={dash(profile?.qualification)} />
            <Field
              icon={<Briefcase className="size-3.5" />}
              label="Service"
              value={`${dash(profile?.cadre)} · ${profile?.experience_years ?? 0} years`}
            />
            <Field icon={<MapPin className="size-3.5" />} label="Station" value={dash(profile?.station)} />
            <Field icon={<Languages className="size-3.5" />} label="Languages" value={languages} />
            <Field icon={<BadgeCheck className="size-3.5" />} label="iGOT profile" value={dash(profile?.igot_id)} />
          </dl>

          <ProfileEditor />
          <PriorTrainings />

        </div>

        <div className="space-y-6">
          <div className="rounded-3xl border border-border bg-card p-6 shadow-card">
            <SectionHeading eyebrow="Domain coverage" title="Current vs required" />
            {comp.hasAssessment ? (
              <CompetencyRadar data={comp.radar} />
            ) : (
              <p className="mt-4 rounded-2xl bg-surface-2 p-4 text-sm text-muted-foreground">
                Record your levels in the framework table below and this map will fill in from your own
                record.
              </p>
            )}
            <p className="mt-2 text-xs text-muted-foreground">
              {comp.assessed} of {comp.total} skills recorded · readiness {comp.index}%
            </p>
          </div>

          <GapNarrative skills={comp.skills} ready={comp.hasAssessment} />
        </div>
      </section>

      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {comp.scores.map((s) => (
          <div key={s.key} className="card-hover rounded-2xl border border-border bg-card p-5 shadow-card">
            <p className="text-sm font-bold">{domains[s.key].label}</p>
            <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{domains[s.key].blurb}</p>
            <div className="mt-4 flex items-baseline gap-2">
              <span className="font-display text-2xl font-bold">{s.current}</span>
              <span className="text-xs font-semibold text-muted-foreground">/ {s.required} required</span>
            </div>
            <ProgressBar value={s.current} className="mt-2" tone={s.current >= s.required ? "mint" : "ember"} />
          </div>
        ))}
      </section>

      <section className="rounded-3xl border border-border bg-card p-6 shadow-card">
        <SectionHeading
          eyebrow="Skill-level detail"
          title="Competency framework scoring"
          subtitle="Choose the level you have reached for each skill — it is saved to your record straight away. Filled bars show your level; outlined bars show the level required for your role."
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
              {comp.skills
                .filter((s: Skill) => s.domain === k)
                .map((s: Skill) => (
                  <SkillRow
                    key={s.id}
                    skill={s}
                    saving={setLevel.isPending}
                    onChange={(level) => setLevel.mutate({ skillId: s.id, level })}
                  />
                ))}
            </TabsContent>
          ))}
        </Tabs>
      </section>
    </div>
  );
}

function PriorTrainings() {
  const { data: rows = [] } = usePriorTrainings();
  const add = useAddPriorTraining();
  const remove = useRemovePriorTraining();
  const [open, setOpen] = useState(false);
  const [title, setTitle] = useState("");
  const [provider, setProvider] = useState("");
  const [year, setYear] = useState(String(new Date().getFullYear()));

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    add.mutate(
      { title: title.trim(), provider: provider.trim(), year: Number(year) || 0 },
      {
        onSuccess: () => {
          setTitle("");
          setProvider("");
          setOpen(false);
        },
      },
    );
  };

  return (
    <div className="mt-6">
      <div className="flex items-center justify-between gap-3">
        <p className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
          Previous trainings on record
        </p>
        <Button variant="ghost" size="sm" className="rounded-lg" onClick={() => setOpen((v) => !v)}>
          <Plus className="size-3.5" /> Add
        </Button>
      </div>

      {open ? (
        <form onSubmit={submit} className="mt-3 space-y-2 rounded-xl border border-border p-3">
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Programme title"
            className="w-full rounded-lg border border-border bg-card px-3 py-2 text-sm"
          />
          <div className="flex gap-2">
            <input
              value={provider}
              onChange={(e) => setProvider(e.target.value)}
              placeholder="Provider (iGOT Karmayogi, NSSTA…)"
              className="min-w-0 flex-1 rounded-lg border border-border bg-card px-3 py-2 text-sm"
            />
            <input
              value={year}
              onChange={(e) => setYear(e.target.value.replace(/\D/g, "").slice(0, 4))}
              placeholder="Year"
              className="w-20 rounded-lg border border-border bg-card px-3 py-2 text-sm"
            />
          </div>
          <Button type="submit" size="sm" className="w-full rounded-lg" disabled={add.isPending}>
            {add.isPending ? "Saving…" : "Save training"}
          </Button>
        </form>
      ) : null}

      {rows.length ? (
        <ul className="mt-2.5 space-y-2">
          {rows.map((t) => (
            <li key={t.id} className="flex items-start gap-2.5 rounded-xl bg-surface-2 px-3 py-2.5">
              <BadgeCheck className="mt-0.5 size-4 shrink-0 text-mint-foreground" />
              <span className="min-w-0 flex-1">
                <span className="block text-sm font-semibold">{t.title}</span>
                <span className="text-xs text-muted-foreground">
                  {t.provider || "Provider not noted"}
                  {t.year ? ` · ${t.year}` : ""}
                </span>
              </span>
              <button
                onClick={() => remove.mutate(t.id)}
                aria-label={`Remove ${t.title}`}
                className="rounded-lg p-1.5 text-muted-foreground transition-colors hover:bg-destructive/10 hover:text-destructive"
              >
                <Trash2 className="size-3.5" />
              </button>
            </li>
          ))}
        </ul>
      ) : (
        <p className="mt-2.5 rounded-xl bg-surface-2 px-3 py-2.5 text-xs text-muted-foreground">
          No trainings recorded yet. Add the programmes you have completed so your learning path accounts
          for them.
        </p>
      )}
    </div>
  );
}

function GapNarrative({ skills, ready }: { skills: Skill[]; ready: boolean }) {
  const { user } = useAuth();
  const run = useServerFn(generateGapNarrative);
  const { data, isFetching, isError, error, refetch } = useQuery({
    queryKey: ["gap-narrative", user?.id, skills.map((s) => s.current).join("")],
    enabled: !!user && ready,
    staleTime: 30 * 60 * 1000,
    queryFn: () =>
      run({ data: { gaps: gapsSummary(skills), domains: domainsSummary(skills) } }),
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
            disabled={isFetching || !ready}
            className="rounded-lg p-1.5 text-muted-foreground transition-colors hover:bg-grape/10 hover:text-grape disabled:opacity-50"
            aria-label="Regenerate analysis"
          >
            <RefreshCw className={isFetching ? "size-4 animate-spin" : "size-4"} />
          </button>
        </div>
      </div>

      {!ready ? (
        <p className="mt-4 text-sm text-muted-foreground">
          Record your levels for a few skills below and Karma will analyse your gaps against your role
          requirement.
        </p>
      ) : isFetching && !points.length ? (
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

const editableFields = [
  { key: "designation", label: "Designation" },
  { key: "department", label: "Department / division" },
  { key: "job_role", label: "Job role" },
  { key: "assignment", label: "Current assignment" },
  { key: "cadre", label: "Cadre / service" },
  { key: "station", label: "Station" },
  { key: "qualification", label: "Qualification" },
  { key: "igot_id", label: "iGOT Karmayogi ID" },
] as const;

function ProfileEditor() {
  const { data: profile } = useProfile();
  const update = useUpdateProfile();
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState<Record<string, string>>({});
  const [years, setYears] = useState("");

  const start = () => {
    const next: Record<string, string> = {};
    for (const f of editableFields) next[f.key] = (profile?.[f.key] as string) ?? "";
    setForm(next);
    setYears(String(profile?.experience_years ?? 0));
    setOpen(true);
  };

  const save = () =>
    update.mutate(
      { ...form, experience_years: Number(years) || 0 } as never,
      { onSuccess: () => setOpen(false) },
    );

  if (!open)
    return (
      <Button variant="outline" className="mt-5 rounded-xl" onClick={start}>
        Edit my details
      </Button>
    );

  return (
    <div className="mt-5 rounded-2xl border border-border p-4">
      <div className="grid gap-3 sm:grid-cols-2">
        {editableFields.map((f) => (
          <label key={f.key} className="block">
            <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
              {f.label}
            </span>
            <input
              value={form[f.key] ?? ""}
              onChange={(e) => setForm((s) => ({ ...s, [f.key]: e.target.value }))}
              className="mt-1 h-9 w-full rounded-xl border border-border bg-card px-3 text-sm outline-none focus:ring-2 focus:ring-ring/40"
            />
          </label>
        ))}
        <label className="block">
          <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
            Years of experience
          </span>
          <input
            value={years}
            inputMode="numeric"
            onChange={(e) => setYears(e.target.value.replace(/[^0-9]/g, ""))}
            className="mt-1 h-9 w-full rounded-xl border border-border bg-card px-3 text-sm outline-none focus:ring-2 focus:ring-ring/40"
          />
        </label>
      </div>
      <div className="mt-4 flex gap-2">
        <Button className="rounded-xl" onClick={save} disabled={update.isPending}>
          {update.isPending ? "Saving…" : "Save details"}
        </Button>
        <Button variant="ghost" className="rounded-xl" onClick={() => setOpen(false)}>
          Cancel
        </Button>
      </div>
    </div>
  );
}
