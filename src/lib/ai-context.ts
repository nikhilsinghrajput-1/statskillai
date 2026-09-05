import { domains, domainScore, prioritisedGaps, type DomainKey } from "@/data/competencies";
import { levelLabels } from "@/data/profile";

const label = (l: number) => levelLabels[l] ?? String(l);

export const gapsSummary = () =>
  prioritisedGaps
    .slice(0, 12)
    .map(
      (g) =>
        `${g.skill.name} (${domains[g.skill.domain].short}): current ${label(g.skill.current)}, required ${label(g.skill.required)} — ${g.label}`,
    )
    .join("\n");

export const domainsSummary = () =>
  (Object.keys(domains) as DomainKey[])
    .map((k) => {
      const s = domainScore(k);
      return `${domains[k].label}: ${s.current}/100 current vs ${s.required}/100 required`;
    })
    .join("\n");
