import { useMemo, useState } from "react";
import { useEnrollments, useToggleEnrollment } from "@/lib/learner";
import { createFileRoute } from "@tanstack/react-router";
import { ArrowRight, Clock, RefreshCw, Sparkles, Star, Users } from "lucide-react";
import { AiChip, SectionHeading } from "@/components/brand";
import { GapChip } from "@/components/competency";
import { ProgressBar } from "@/components/stat-card";
import { Button } from "@/components/ui/button";
import { domains, gapReasoning } from "@/data/competencies";
import { courses } from "@/data/courses";
import { useCompetency } from "@/lib/competency";
import { matchCourses, type MatchedCourse } from "@/lib/matching";

export const Route = createFileRoute("/_app/recommendations")({
  head: () => ({
    meta: [
      { title: "Skill Gaps & Learning Paths · StatSkill AI" },
      {
        name: "description",
        content:
          "Ranked skill gaps with AI reasoning and personalised iGOT Karmayogi plus NSSTA TPAC learning pathways for statistical officials.",
      },
      { property: "og:title", content: "Skill Gaps & Learning Paths · StatSkill AI" },
      {
        property: "og:description",
        content: "Personalised course recommendations mapped to competency gaps and role requirements.",
      },
    ],
  }),
  component: Recommendations,
});

const providers = ["All providers", "iGOT Karmayogi", "NSSTA / TPAC"] as const;
const levels = ["All levels", "Foundation", "Intermediate", "Advanced"] as const;

function Recommendations() {
  const [provider, setProvider] = useState<(typeof providers)[number]>("All providers");
  const [level, setLevel] = useState<(typeof levels)[number]>("All levels");
  const [domain, setDomain] = useState<string>("All domains");
  const [syncing, setSyncing] = useState(false);
  const comp = useCompetency();
  const { data: enrollments = [] } = useEnrollments();

  const enrolledIds = useMemo(
    () => new Set(enrollments.filter((e) => e.status === "enrolled").map((e) => e.course_id)),
    [enrollments],
  );
  const matched = useMemo(() => matchCourses(comp.skills, enrolledIds), [comp.skills, enrolledIds]);

  const filtered = useMemo(
    () =>
      matched
        .filter((c) => (provider === "All providers" ? true : c.provider === provider))
        .filter((c) => (level === "All levels" ? true : c.level === level))
        .filter((c) => (domain === "All domains" ? true : domains[c.domain].short === domain)),
    [matched, provider, level, domain],
  );
  const sequence = matched.filter((c) => c.matchScore > 0).slice(0, 4);

  const sync = () => {
    setSyncing(true);
    setTimeout(() => setSyncing(false), 1600);
  };

  return (
    <div className="mx-auto max-w-7xl space-y-8">
      <SectionHeading
        eyebrow="Personalised pathway"
        title="Skill gaps & recommended learning"
        subtitle="Gaps are ranked by severity against your role requirement, then matched semantically to the iGOT Karmayogi catalogue and NSSTA's TPAC-recommended programmes."
        actions={
          <Button variant="outline" className="rounded-xl" onClick={sync} disabled={syncing}>
            <RefreshCw className={syncing ? "size-4 animate-spin" : "size-4"} />
            {syncing ? "Syncing with iGOT…" : "Sync iGOT Karmayogi"}
          </Button>
        }
      />

      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
        {[
          { k: "Catalogue items mapped", v: courses.length },
          { k: "Skills you have recorded", v: `${comp.assessed} / ${comp.total}` },
          { k: "Open gaps", v: comp.gaps.length },
          { k: "Your active enrolments", v: enrolledIds.size },
          { k: "Completed courses", v: enrollments.filter((e) => e.status === "completed").length },
        ].map((s) => (
          <div key={s.k} className="rounded-2xl border border-border bg-card px-4 py-3.5 shadow-card">
            <p className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">{s.k}</p>
            <p className="mt-1 font-display text-lg font-bold">{s.v}</p>
          </div>
        ))}
      </section>

      <section className="grid gap-6 lg:grid-cols-[0.85fr_1.15fr]">
        <div className="rounded-3xl border border-border bg-card p-6 shadow-card">
          <SectionHeading eyebrow="Gap analysis" title="Ranked gaps" actions={<AiChip label="AI ranked" />} />
          <div className="mt-4 max-h-[620px] space-y-3 overflow-y-auto pr-1">
            {!comp.gaps.length ? (
              <p className="rounded-2xl border border-dashed border-border p-4 text-sm text-muted-foreground">
                Record your current levels on the competency profile page — your ranked gaps will appear here.
              </p>
            ) : null}
            {comp.gaps.map((g) => (
              <div key={g.skill.id} className="rounded-2xl border border-border p-4">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-sm font-bold">{g.skill.name}</p>
                    <p className="mt-0.5 text-xs text-muted-foreground">
                      {domains[g.skill.domain].short} · level {g.skill.current} of {g.skill.required}
                    </p>
                  </div>
                  <GapChip skill={g.skill} />
                </div>
                {gapReasoning[g.skill.id] ? (
                  <p className="mt-2.5 flex gap-2 text-xs leading-relaxed text-muted-foreground">
                    <Sparkles className="mt-0.5 size-3.5 shrink-0 text-grape" />
                    {gapReasoning[g.skill.id]}
                  </p>
                ) : null}
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-5">
          <div className="rounded-3xl border border-border bg-card p-5 shadow-card">
            <div className="flex flex-wrap gap-4">
              <FilterGroup label="Provider" options={providers} value={provider} onChange={(v) => setProvider(v as typeof provider)} />
              <FilterGroup label="Level" options={levels} value={level} onChange={(v) => setLevel(v as typeof level)} />
              <FilterGroup
                label="Domain"
                options={["All domains", ...Object.values(domains).map((d) => d.short)]}
                value={domain}
                onChange={setDomain}
              />
            </div>
          </div>

          <div className="space-y-4">
            {filtered.map((c) => (
              <CourseCard key={c.id} course={c} />
            ))}
          </div>
        </div>
      </section>

      <section className="rounded-3xl bg-hero p-6 text-navy-foreground sm:p-8">
        <h3 className="text-xl font-bold">Suggested 90-day sequence</h3>
        <p className="mt-1.5 text-sm text-navy-foreground/75">
          Ordered so prerequisites land first and classroom nominations align with TPAC batch dates.
        </p>
        <ol className="mt-6 grid gap-4 md:grid-cols-4">
          {sequence.map((c, i) => {
              const step = c.title;
              return (
              <li key={c.id} className="relative rounded-2xl bg-navy-foreground/10 p-4">
                <span className="grid size-8 place-items-center rounded-xl bg-ember-gradient font-display text-sm font-bold text-navy">
                  {i + 1}
                </span>
                <p className="mt-3 text-sm font-semibold leading-snug">{step}</p>
                {i < sequence.length - 1 ? (
                  <ArrowRight className="absolute -right-3 top-1/2 hidden size-5 -translate-y-1/2 text-ember md:block" />
                ) : null}
              </li>
              );
          })}
        </ol>
        {!sequence.length ? (
          <p className="mt-4 text-sm text-navy-foreground/75">
            Your sequence builds itself once you record a few skill levels.
          </p>
        ) : null}
      </section>
    </div>
  );
}

function FilterGroup({
  label,
  options,
  value,
  onChange,
}: {
  label: string;
  options: readonly string[];
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <div>
      <p className="mb-2 text-[10px] font-bold uppercase tracking-wider text-muted-foreground">{label}</p>
      <div className="flex flex-wrap gap-1.5">
        {options.map((o) => (
          <button
            key={o}
            onClick={() => onChange(o)}
            className={
              o === value
                ? "rounded-full bg-primary px-3 py-1.5 text-[11px] font-bold text-primary-foreground"
                : "rounded-full border border-border px-3 py-1.5 text-[11px] font-bold text-muted-foreground transition-colors hover:bg-secondary"
            }
          >
            {o}
          </button>
        ))}
      </div>
    </div>
  );
}

function CourseCard({ course: c }: { course: MatchedCourse }) {
  const { data: enrollments = [] } = useEnrollments();
  const toggle = useToggleEnrollment();
  const row = enrollments.find((e) => e.course_id === c.id);
  const enrolled = row ? row.status === "enrolled" : false;
  const progress = row?.progress ?? 0;
  const closes = c.closesGaps;

  return (
    <article className="card-hover rounded-2xl border border-border bg-card p-5 shadow-card">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-navy px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-navy-foreground">
              {c.provider}
            </span>
            <span className="rounded-full bg-secondary px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-secondary-foreground">
              {c.format}
            </span>
            <span
              className={`rounded-full px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide ${
                enrolled ? "bg-ember/20 text-ember-foreground" : "bg-primary/12 text-primary"
              }`}
            >
              {enrolled ? "Enrolled" : "Recommended"}
            </span>
          </div>
          <h3 className="mt-2.5 font-display text-lg font-bold leading-snug">{c.title}</h3>
          <p className="mt-1 text-xs text-muted-foreground">{c.publisher}</p>
        </div>
        <div className="text-right">
          <p className="font-display text-2xl font-bold text-primary">{c.matchScore}%</p>
          <p className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">match</p>
        </div>
      </div>

      <p className="mt-3 flex gap-2 text-xs leading-relaxed text-muted-foreground">
        <Sparkles className="mt-0.5 size-3.5 shrink-0 text-grape" />
        {closes.length
          ? `Matches your recorded gaps in ${closes.join(", ")}.`
          : "No open gap of yours maps to this course right now — useful as broader reading."}
      </p>

      <div className="mt-3.5 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-muted-foreground">
        <span className="inline-flex items-center gap-1.5">
          <Clock className="size-3.5" /> {c.hours} h
        </span>
        <span className="inline-flex items-center gap-1.5">
          <Star className="size-3.5 text-ember" /> {c.rating}
        </span>
        <span className="inline-flex items-center gap-1.5">
          <Users className="size-3.5" /> {c.learners.toLocaleString("en-IN")}
        </span>
        <span className="font-semibold text-foreground">{c.points} pts</span>
        <span>{c.languages.join(" · ")}</span>
      </div>

      {closes.length ? (
        <p className="mt-3 text-xs text-muted-foreground">
          <span className="font-bold text-foreground">Closes: </span>
          {closes.join(", ")}
        </p>
      ) : null}

      {progress > 0 && progress < 100 ? <ProgressBar value={progress} className="mt-3" showLabel /> : null}

      <div className="mt-4 flex gap-2">
        <Button
          className="rounded-xl"
          variant={enrolled ? "secondary" : "default"}
          disabled={toggle.isPending}
          onClick={() => toggle.mutate({ courseId: c.id, enrolled })}
        >
          {enrolled ? "Enrolled on iGOT" : "Enrol via iGOT"}
        </Button>
        <Button variant="ghost" className="rounded-xl">
          View syllabus
        </Button>
      </div>
    </article>
  );
}
