import type { Level } from "./profile";

export type DomainKey = "statistical" | "technical" | "governance" | "behavioural";

export const domains: Record<
  DomainKey,
  { key: DomainKey; label: string; short: string; blurb: string; chart: string }
> = {
  statistical: {
    key: "statistical",
    label: "Statistical Competencies",
    short: "Statistical",
    blurb: "Survey design, national accounts, price & labour statistics, SDG indicators, metadata.",
    chart: "var(--color-chart-1)",
  },
  technical: {
    key: "technical",
    label: "Technical Competencies",
    short: "Technical",
    blurb: "Python, R, SQL, GIS, visualization, AI/ML, cloud, APIs and open data.",
    chart: "var(--color-chart-2)",
  },
  governance: {
    key: "governance",
    label: "Digital Governance",
    short: "Governance",
    blurb: "Cybersecurity, data privacy, digital signatures, GovCloud and DPI.",
    chart: "var(--color-chart-3)",
  },
  behavioural: {
    key: "behavioural",
    label: "Behavioural & Managerial",
    short: "Behavioural",
    blurb: "Leadership, communication, project management, ethics, decision making.",
    chart: "var(--color-chart-4)",
  },
};

export type SkillDef = {
  id: string;
  name: string;
  domain: DomainKey;
  required: Level;
};

/** A framework skill combined with the level saved for the signed-in learner. */
export type Skill = SkillDef & { current: Level };

export const frameworkSkills: SkillDef[] = [

  // Statistical
  { id: "survey-design", name: "Survey Design & Questionnaire Development", domain: "statistical", required: 4 },
  { id: "sampling", name: "Sampling & Estimation", domain: "statistical", required: 4 },
  { id: "national-accounts", name: "National Accounts Statistics", domain: "statistical", required: 3 },
  { id: "price-stats", name: "Price Statistics (CPI/WPI)", domain: "statistical", required: 3 },
  { id: "labour-stats", name: "Labour Statistics", domain: "statistical", required: 4 },
  { id: "agri-stats", name: "Agricultural Statistics", domain: "statistical", required: 2 },
  { id: "industrial-stats", name: "Industrial Statistics (ASI/IIP)", domain: "statistical", required: 3 },
  { id: "sdg", name: "SDG Indicator Framework", domain: "statistical", required: 4 },
  { id: "metadata", name: "Metadata Standards (SDMX, DDI)", domain: "statistical", required: 4 },
  { id: "data-quality", name: "Data Quality Frameworks (NQAF)", domain: "statistical", required: 4 },

  // Technical
  { id: "python", name: "Python for Data Analysis", domain: "technical", required: 4 },
  { id: "r", name: "R & Statistical Computing", domain: "technical", required: 3 },
  { id: "sql", name: "SQL & Data Management", domain: "technical", required: 4 },
  { id: "stata", name: "Stata / SPSS / SAS", domain: "technical", required: 3 },
  { id: "gis", name: "GIS & Geospatial Analysis", domain: "technical", required: 3 },
  { id: "dataviz", name: "Data Visualization & Storytelling", domain: "technical", required: 4 },
  { id: "aiml", name: "AI / Machine Learning", domain: "technical", required: 4 },
  { id: "cloud", name: "Cloud Computing (MeghRaj / GovCloud)", domain: "technical", required: 3 },
  { id: "apis", name: "APIs & Interoperability", domain: "technical", required: 4 },
  { id: "open-data", name: "Open Data & Dissemination Platforms", domain: "technical", required: 4 },

  // Governance
  { id: "cyber", name: "Cybersecurity Awareness", domain: "governance", required: 4 },
  { id: "privacy", name: "Data Privacy & DPDP Act", domain: "governance", required: 4 },
  { id: "esign", name: "Digital Signatures & e-Office", domain: "governance", required: 3 },
  { id: "govcloud", name: "Government Cloud Policy", domain: "governance", required: 3 },
  { id: "dpi", name: "Digital Public Infrastructure", domain: "governance", required: 3 },

  // Behavioural
  { id: "leadership", name: "Leadership & Team Building", domain: "behavioural", required: 4 },
  { id: "communication", name: "Communication & Report Writing", domain: "behavioural", required: 4 },
  { id: "project-mgmt", name: "Project Management", domain: "behavioural", required: 4 },
  { id: "ethics", name: "Ethics & Confidentiality", domain: "behavioural", required: 4 },
  { id: "decision", name: "Evidence-based Decision Making", domain: "behavioural", required: 4 },
  { id: "change", name: "Change Management", domain: "behavioural", required: 4 },
];

export const gapSeverity = (s: Skill) => {
  const gap = s.required - s.current;
  if (gap >= 3) return { label: "Critical", tone: "critical" as const, gap };
  if (gap === 2) return { label: "High", tone: "high" as const, gap };
  if (gap === 1) return { label: "Moderate", tone: "moderate" as const, gap };
  return { label: "Met", tone: "met" as const, gap: 0 };
};

export const domainScoreOf = (skills: Skill[], domain: DomainKey) => {
  const list = skills.filter((s) => s.domain === domain);
  if (!list.length) return { current: 0, required: 0 };
  const cur = list.reduce((a, s) => a + s.current, 0) / list.length;
  const req = list.reduce((a, s) => a + s.required, 0) / list.length;
  return {
    current: Math.round((cur / 5) * 100),
    required: Math.round((req / 5) * 100),
  };
};

export const radarDataOf = (skills: Skill[]) =>
  (Object.keys(domains) as DomainKey[]).map((k) => ({
    domain: domains[k].short,
    Current: domainScoreOf(skills, k).current,
    Required: domainScoreOf(skills, k).required,
  }));

export const prioritisedGapsOf = (skills: Skill[]) =>
  skills
    .map((s) => ({ skill: s, ...gapSeverity(s) }))
    .filter((g) => g.gap > 0)
    .sort((a, b) => b.gap - a.gap);


export const gapReasoning: Record<string, string> = {
  aiml: "Your division is piloting ML-based edit-and-imputation for PLFS. The role profile revised in 2025 requires Practitioner+ in AI/ML for anyone signing off estimation methodology.",
  cloud: "PLFS processing is migrating to MeghRaj GovCloud in the next cycle. Without working-level cloud skills you cannot validate the migrated pipeline.",
  metadata: "SDMX-based exchange is now mandatory for NIF/SDG reporting. Metadata authoring is a direct deliverable of your current assignment.",
  apis: "Dissemination is moving to API-first on NDAP; designing endpoint contracts is now part of the Deputy Director scope.",
  privacy: "DPDP Act obligations for microdata release fall on the data custodian of your unit.",
  "project-mgmt": "You coordinate a multi-state field operation; a structured PM framework reduces schedule slippage flagged in the last review.",
  change: "You are the nominated digital transition lead for the division.",
  gis: "Geo-tagged sampling frames need spatial validation you currently outsource.",
};
