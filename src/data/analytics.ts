export const orgKpis = [
  { label: "Officials onboarded", value: "14,208", delta: "+6.2%", tone: "primary" as const },
  { label: "Avg. competency index", value: "68.4", delta: "+4.1 pts", tone: "mint" as const },
  { label: "iGOT course completions", value: "31,540", delta: "+18.7%", tone: "ember" as const },
  { label: "Critical gaps open", value: "2,916", delta: "-9.4%", tone: "grape" as const },
];

export const departments = [
  "NSO — Social Statistics",
  "NSO — Economic Statistics",
  "NSO — Price Statistics",
  "CSO / National Accounts",
  "DES — State Directorates",
  "NSSTA Faculty",
  "Field Operations Division",
];

export const domainLabels = ["Statistical", "Technical", "Governance", "Behavioural"];

// heat values 0-100 per department x domain
export const heatmap: { dept: string; values: number[] }[] = [
  { dept: "NSO — Social Statistics", values: [82, 48, 58, 63] },
  { dept: "NSO — Economic Statistics", values: [86, 54, 61, 66] },
  { dept: "NSO — Price Statistics", values: [79, 44, 55, 60] },
  { dept: "CSO / National Accounts", values: [88, 41, 52, 68] },
  { dept: "DES — State Directorates", values: [64, 33, 46, 51] },
  { dept: "NSSTA Faculty", values: [91, 62, 67, 78] },
  { dept: "Field Operations Division", values: [58, 29, 43, 55] },
];

export const competencyDistribution = [
  { level: "Awareness", officials: 2380 },
  { level: "Working", officials: 4120 },
  { level: "Practitioner", officials: 4460 },
  { level: "Advanced", officials: 2280 },
  { level: "Expert", officials: 968 },
];

export const effectiveness = [
  { month: "Mar", preScore: 52, postScore: 61, completion: 58 },
  { month: "Apr", preScore: 54, postScore: 66, completion: 63 },
  { month: "May", preScore: 55, postScore: 68, completion: 66 },
  { month: "Jun", preScore: 57, postScore: 72, completion: 71 },
  { month: "Jul", preScore: 58, postScore: 74, completion: 74 },
  { month: "Aug", preScore: 60, postScore: 78, completion: 79 },
  { month: "Sep", preScore: 61, postScore: 81, completion: 83 },
];

export const igotUtilisation = [
  { name: "Enrolled & completed", value: 46, color: "var(--color-chart-1)" },
  { name: "Enrolled, in progress", value: 31, color: "var(--color-chart-2)" },
  { name: "Recommended, not started", value: 17, color: "var(--color-chart-3)" },
  { name: "Lapsed", value: 6, color: "var(--color-chart-4)" },
];

export const skillDemand = [
  { skill: "AI / ML", now: 34, forecast: 82 },
  { skill: "Cloud", now: 41, forecast: 74 },
  { skill: "Metadata / SDMX", now: 38, forecast: 71 },
  { skill: "GIS", now: 29, forecast: 63 },
  { skill: "Data Privacy", now: 52, forecast: 88 },
  { skill: "API Design", now: 33, forecast: 69 },
];

export const alerts = [
  {
    tone: "critical" as const,
    title: "AI/ML coverage below 35% in 4 divisions",
    detail:
      "Field Operations and DES State Directorates have no Practitioner-level AI/ML capacity. 1,240 officials need the AI for Official Statistics trail before the next PLFS cycle.",
  },
  {
    tone: "high" as const,
    title: "DPDP Act training pending for 2,860 data custodians",
    detail: "Compliance deadline in 74 days. Recommended: 6-hour iGOT module, auto-nominate by role.",
  },
  {
    tone: "moderate" as const,
    title: "TPAC classroom seats under-utilised",
    detail: "SDMX & DDI programme has 38 vacant seats across two batches; 410 officials have this as a critical gap.",
  },
];

export const officials = [
  { name: "Ananya Deshmukh", role: "Deputy Director (Statistics)", dept: "NSO — Social Statistics", index: 71, gaps: 12, hours: 96, status: "On track" },
  { name: "R. Venkatesan", role: "Director", dept: "NSO — Economic Statistics", index: 84, gaps: 5, hours: 141, status: "Exemplary" },
  { name: "Priya Nair", role: "Assistant Director", dept: "NSO — Price Statistics", index: 76, gaps: 8, hours: 118, status: "On track" },
  { name: "Imran Qureshi", role: "Joint Director", dept: "DES Maharashtra", index: 69, gaps: 11, hours: 87, status: "On track" },
  { name: "Sunita Rathore", role: "Senior Faculty", dept: "NSSTA", index: 88, gaps: 3, hours: 162, status: "Exemplary" },
  { name: "K. Mahesh Babu", role: "Statistical Officer", dept: "DES Telangana", index: 54, gaps: 19, hours: 41, status: "Needs attention" },
  { name: "Neha Bansal", role: "Statistical Investigator Gr-I", dept: "Field Operations", index: 47, gaps: 22, hours: 26, status: "At risk" },
  { name: "S. Balakrishnan", role: "Deputy Director", dept: "CSO / National Accounts", index: 73, gaps: 9, hours: 104, status: "On track" },
  { name: "Farhan Ali", role: "Assistant Director", dept: "NSO — Social Statistics", index: 61, gaps: 14, hours: 63, status: "Needs attention" },
  { name: "Meera Krishnan", role: "Statistical Officer", dept: "Field Operations", index: 44, gaps: 24, hours: 19, status: "At risk" },
];

export const predictions = [
  "By Q2 2027, 82% of NSO role profiles will require Practitioner-level AI/ML — current supply covers 34%.",
  "Cloud and API competencies are the fastest-growing requirement across state DES units (+33 pts forecast).",
  "At the current completion velocity, the critical-gap backlog clears in 19 months; adding two TPAC batches per quarter shortens it to 11.",
  "Attrition-adjusted forecast suggests 640 additional metadata-capable officials are needed for full SDMX coverage of the National Indicator Framework.",
];
