import { domains, domainScore, levelName, prioritisedGaps, type DomainKey } from "@/data/competencies";

export const gapsSummary = () =>
  prioritisedGaps
    .slice(0, 12)
    .map(
      (g) =>
        `${g.skill.name} (${domains[g.skill.domain].short}): current ${levelName(g.skill.current)}, required ${levelName(g.skill.required)} — ${g.label}`,
    )
    .join("\n");

export const domainsSummary = () =>
  (Object.keys(domains) as DomainKey[])
    .map((k) => {
      const s = domainScore(k);
      return `${domains[k].label}: ${s.current}/100 current vs ${s.required}/100 required`;
    })
    .join("\n");
