import { domains, domainScoreOf, prioritisedGapsOf, type DomainKey, type Skill } from "@/data/competencies";
import { levelLabels } from "@/data/profile";

const label = (l: number) => levelLabels[l] ?? String(l);

export const gapsSummary = (skills: Skill[]) => {
  const gaps = prioritisedGapsOf(skills);
  if (!gaps.length) return "No self-assessment recorded yet, or all requirements are met.";
  return gaps
    .slice(0, 12)
    .map(
      (g) =>
        `${g.skill.name} (${domains[g.skill.domain].short}): current ${label(g.skill.current)}, required ${label(g.skill.required)} — ${g.label}`,
    )
    .join("\n");
};

export const domainsSummary = (skills: Skill[]) =>
  (Object.keys(domains) as DomainKey[])
    .map((k) => {
      const s = domainScoreOf(skills, k);
      return `${domains[k].label}: ${s.current}/100 current vs ${s.required}/100 required`;
    })
    .join("\n");

export const strengthsSummary = (skills: Skill[]) => {
  const met = skills.filter((s) => s.current > 0 && s.current >= s.required);
  if (!met.length) return "None recorded yet.";
  return met.map((s) => `${s.name}: ${label(s.current)} (required ${label(s.required)})`).join("\n");
};
