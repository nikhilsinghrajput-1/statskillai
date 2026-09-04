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

export type Skill = {
  id: string;
  name: string;
  domain: DomainKey;
  current: Level;
  required: Level;
  trend: number;
  evidence: string;
};

export const skills: Skill[] = [
  // Statistical
  { id: "survey-design", name: "Survey Design & Questionnaire Development", domain: "statistical", current: 4, required: 4, trend: 2, evidence: "PLFS instrument revision, 2025" },
  { id: "sampling", name: "Sampling & Estimation", domain: "statistical", current: 5, required: 4, trend: 1, evidence: "NSSTA advanced sampling, 2024" },
  { id: "national-accounts", name: "National Accounts Statistics", domain: "statistical", current: 2, required: 3, trend: 0, evidence: "Awareness module only" },
  { id: "price-stats", name: "Price Statistics (CPI/WPI)", domain: "statistical", current: 3, required: 3, trend: 1, evidence: "CPI weight revision workshop" },
  { id: "labour-stats", name: "Labour Statistics", domain: "statistical", current: 4, required: 4, trend: 3, evidence: "Current PLFS assignment" },
  { id: "agri-stats", name: "Agricultural Statistics", domain: "statistical", current: 2, required: 2, trend: 0, evidence: "Crop estimation orientation" },
  { id: "industrial-stats", name: "Industrial Statistics (ASI/IIP)", domain: "statistical", current: 2, required: 3, trend: 0, evidence: "No recent exposure" },
  { id: "sdg", name: "SDG Indicator Framework", domain: "statistical", current: 3, required: 4, trend: 1, evidence: "NIF reporting support" },
  { id: "metadata", name: "Metadata Standards (SDMX, DDI)", domain: "statistical", current: 2, required: 4, trend: 0, evidence: "SDMX not yet applied" },
  { id: "data-quality", name: "Data Quality Frameworks (NQAF)", domain: "statistical", current: 4, required: 4, trend: 2, evidence: "DQAF audit lead" },

  // Technical
  { id: "python", name: "Python for Data Analysis", domain: "technical", current: 3, required: 4, trend: 2, evidence: "iGOT Python foundations, 2023" },
  { id: "r", name: "R & Statistical Computing", domain: "technical", current: 2, required: 3, trend: 0, evidence: "Basic scripting" },
  { id: "sql", name: "SQL & Data Management", domain: "technical", current: 3, required: 4, trend: 1, evidence: "Survey data marts" },
  { id: "stata", name: "Stata / SPSS / SAS", domain: "technical", current: 4, required: 3, trend: 0, evidence: "Legacy estimation pipelines" },
  { id: "gis", name: "GIS & Geospatial Analysis", domain: "technical", current: 1, required: 3, trend: 0, evidence: "No formal training" },
  { id: "dataviz", name: "Data Visualization & Storytelling", domain: "technical", current: 3, required: 4, trend: 2, evidence: "Dashboards for PLFS bulletin" },
  { id: "aiml", name: "AI / Machine Learning", domain: "technical", current: 1, required: 4, trend: 0, evidence: "Critical gap — no exposure" },
  { id: "cloud", name: "Cloud Computing (MeghRaj / GovCloud)", domain: "technical", current: 1, required: 3, trend: 0, evidence: "Critical gap" },
  { id: "apis", name: "APIs & Interoperability", domain: "technical", current: 2, required: 4, trend: 1, evidence: "Consumes APIs, does not design" },
  { id: "open-data", name: "Open Data & Dissemination Platforms", domain: "technical", current: 3, required: 4, trend: 1, evidence: "NDAP publishing" },

  // Governance
  { id: "cyber", name: "Cybersecurity Awareness", domain: "governance", current: 3, required: 4, trend: 1, evidence: "CERT-In annual refresher" },
  { id: "privacy", name: "Data Privacy & DPDP Act", domain: "governance", current: 2, required: 4, trend: 1, evidence: "Gap — DPDP compliance" },
  { id: "esign", name: "Digital Signatures & e-Office", domain: "governance", current: 4, required: 3, trend: 0, evidence: "Daily use" },
  { id: "govcloud", name: "Government Cloud Policy", domain: "governance", current: 2, required: 3, trend: 0, evidence: "Policy awareness only" },
  { id: "dpi", name: "Digital Public Infrastructure", domain: "governance", current: 2, required: 3, trend: 1, evidence: "Conceptual familiarity" },

  // Behavioural
  { id: "leadership", name: "Leadership & Team Building", domain: "behavioural", current: 3, required: 4, trend: 1, evidence: "Leads a 9-member unit" },
  { id: "communication", name: "Communication & Report Writing", domain: "behavioural", current: 4, required: 4, trend: 2, evidence: "Authors PLFS bulletin" },
  { id: "project-mgmt", name: "Project Management", domain: "behavioural", current: 2, required: 4, trend: 0, evidence: "Gap — no PM framework training" },
  { id: "ethics", name: "Ethics & Confidentiality", domain: "behavioural", current: 4, required: 4, trend: 1, evidence: "NSSTA ethics programme" },
  { id: "decision", name: "Evidence-based Decision Making", domain: "behavioural", current: 3, required: 4, trend: 1, evidence: "Policy briefs" },
  { id: "change", name: "Change Management", domain: "behavioural", current: 2, required: 4, trend: 0, evidence: "Gap — digital transition lead role" },
];

export const gapSeverity = (s: Skill) => {
  const gap = s.required - s.current;
  if (gap >= 3) return { label: "Critical", tone: "critical" as const, gap };
  if (gap === 2) return { label: "High", tone: "high" as const, gap };
  if (gap === 1) return { label: "Moderate", tone: "moderate" as const, gap };
  return { label: "Met", tone: "met" as const, gap: 0 };
};

export const domainScore = (domain: DomainKey) => {
  const list = skills.filter((s) => s.domain === domain);
  const cur = list.reduce((a, s) => a + s.current, 0) / list.length;
  const req = list.reduce((a, s) => a + s.required, 0) / list.length;
  return {
    current: Math.round((cur / 5) * 100),
    required: Math.round((req / 5) * 100),
  };
};

export const radarData = (Object.keys(domains) as DomainKey[]).map((k) => ({
  domain: domains[k].short,
  Current: domainScore(k).current,
  Required: domainScore(k).required,
}));

export const prioritisedGaps = skills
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
