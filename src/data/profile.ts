export type Level = 0 | 1 | 2 | 3 | 4 | 5;

export const levelLabels = [
  "None",
  "Awareness",
  "Working",
  "Practitioner",
  "Advanced",
  "Expert",
] as const;

export const officer = {
  name: "Ananya Deshmukh",
  initials: "AD",
  designation: "Deputy Director (Statistics)",
  department: "National Statistical Office — Social Statistics Division",
  jobRole: "Survey Design & Data Quality Lead",
  assignment: "Periodic Labour Force Survey (PLFS) — Sampling & Estimation",
  cadre: "Indian Statistical Service (ISS)",
  station: "New Delhi",
  qualification: "M.Sc. Statistics, Delhi University",
  experienceYears: 11,
  employeeId: "MoSPI/NSO/ISS/20415",
  languages: ["English", "हिन्दी", "मराठी"],
  igotId: "karmayogi:usr-8841-ad",
  igotSyncedAt: "Today, 06:40 IST",
  rank: "Trail Ranger",
  nextRank: "Statistical Strategist",
  points: 18450,
  pointsToNextRank: 3550,
  badges: 14,
  streakDays: 23,
  learningHours: 96,
  completionRate: 78,
  priorTrainings: [
    { title: "Sampling Methods for Large-Scale Surveys", provider: "NSSTA", year: 2024 },
    { title: "Data Quality Assurance Frameworks", provider: "iGOT Karmayogi", year: 2024 },
    { title: "Foundations of Python for Official Statistics", provider: "iGOT Karmayogi", year: 2023 },
    { title: "Ethics & Confidentiality in Official Statistics", provider: "NSSTA / TPAC", year: 2022 },
  ],
};

export const aiGapNarrative = [
  "Your survey design and sampling competencies are at Advanced level and exceed the requirement for a Deputy Director on PLFS estimation — you are a natural mentor for these units.",
  "The sharpest gaps are technical: AI/ML for official statistics, cloud computing on government infrastructure, and API-based dissemination. These three now appear in 68% of NSO role descriptions revised after 2025.",
  "Behaviourally, project management and change management lag the level expected for divisional leadership. A short TPAC leadership programme closes most of this.",
  "Recommended sequencing: Python for Data Science → AI/ML for Official Statistics → Government Cloud Essentials, interleaved with the Change Management trail.",
];
