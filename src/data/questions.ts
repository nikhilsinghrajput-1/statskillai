export type Question = {
  id: string;
  type: "MCQ" | "True/False" | "Short answer";
  bloom: "Remember" | "Understand" | "Apply" | "Analyse";
  difficulty: "Easy" | "Medium" | "Hard";
  competency: string;
  source: string;
  stem: string;
  options: string[];
  answer: number;
  explanation: string;
};

export const generatedQuestions: Question[] = [
  {
    id: "q1",
    type: "MCQ",
    bloom: "Understand",
    difficulty: "Medium",
    competency: "Sampling & Estimation",
    source: "PLFS_Methodology_Note.pdf — p. 14",
    stem: "In a stratified two-stage sample design where First Stage Units are villages selected with probability proportional to population, what is the primary purpose of using PPS selection rather than SRSWOR at the first stage?",
    options: [
      "It removes the need for design weights at the estimation stage",
      "It improves efficiency by aligning selection probability with unit size, reducing variance of totals",
      "It guarantees an equal-probability (self-weighting) sample of households",
      "It eliminates non-response bias in larger villages",
    ],
    answer: 1,
    explanation:
      "PPS selection concentrates the sample in larger units, so the estimator of a total has lower variance when the study variable correlates with the size measure. Design weights are still required (they are the inverse of the overall selection probability), and PPS alone neither self-weights the sample nor addresses non-response.",
  },
  {
    id: "q2",
    type: "MCQ",
    bloom: "Apply",
    difficulty: "Hard",
    competency: "Data Quality Frameworks",
    source: "NQAF_Handbook.pptx — slide 22",
    stem: "A quarterly indicator shows a sudden 12% jump traced to a change in the reporting unit definition. Under the NQAF, which dimension is primarily compromised and what is the required remedial action?",
    options: [
      "Timeliness — advance the release calendar and note the change",
      "Comparability/coherence — publish a revised back-series with a documented break in series",
      "Accessibility — republish the table in an open format",
      "Relevance — consult users on whether the indicator is still needed",
    ],
    answer: 1,
    explanation:
      "A definitional change breaks comparability over time. NQAF requires that the break be documented and, where feasible, a linked or revised back-series published so users can interpret the level shift. Timeliness, accessibility and relevance are unaffected by the definitional change itself.",
  },
  {
    id: "q3",
    type: "True/False",
    bloom: "Remember",
    difficulty: "Easy",
    competency: "Data Privacy & DPDP Act",
    source: "DPDP_Custodian_Brief.docx — §3",
    stem: "Under the DPDP Act, publishing unit-level microdata with direct identifiers removed is by itself sufficient to discharge the data custodian's obligations.",
    options: ["True", "False"],
    answer: 1,
    explanation:
      "False. Removing direct identifiers does not prevent re-identification through combinations of quasi-identifiers. Custodians must apply statistical disclosure control (aggregation, suppression, perturbation or controlled access) and document the residual disclosure risk.",
  },
  {
    id: "q4",
    type: "MCQ",
    bloom: "Analyse",
    difficulty: "Hard",
    competency: "AI / Machine Learning",
    source: "AI_in_Official_Statistics.pdf — p. 41",
    stem: "A gradient boosted model flags implausible earnings entries with 96% accuracy on a held-out split built by randomly assigning records. Why might this figure overstate field performance?",
    options: [
      "Accuracy is never a valid metric for classification tasks",
      "Records from the same household appear in both splits, leaking information and inflating the score",
      "Gradient boosting cannot handle categorical roster variables",
      "The model was not trained with design weights, which always lowers accuracy",
    ],
    answer: 1,
    explanation:
      "Household members share highly correlated attributes. A random record-level split places relatives on both sides, so the model effectively sees near-duplicates of test cases. Splitting by household (a grouped split) gives an honest estimate. Weighting matters for population inference but is not the leakage mechanism here.",
  },
  {
    id: "q5",
    type: "MCQ",
    bloom: "Understand",
    difficulty: "Medium",
    competency: "Metadata Standards (SDMX)",
    source: "SDMX_Primer.pdf — p. 8",
    stem: "Which SDMX artefact defines the dimensions, attributes and measures that a dataflow must conform to?",
    options: [
      "Concept Scheme",
      "Data Structure Definition (DSD)",
      "Code List",
      "Provision Agreement",
    ],
    answer: 1,
    explanation:
      "The DSD is the structural contract: it declares dimensions, attributes and the primary measure, referencing concept schemes and code lists for their semantics. A provision agreement links a data provider to a dataflow; it does not define structure.",
  },
  {
    id: "q6",
    type: "MCQ",
    bloom: "Apply",
    difficulty: "Medium",
    competency: "Cloud Computing (GovCloud)",
    source: "MeghRaj_Essentials.mp4 — 12:30",
    stem: "Survey microdata must be processed on GovCloud while remaining inaccessible from the public internet. Which configuration best meets this requirement?",
    options: [
      "Public bucket with a strong, rotated access key",
      "Private storage in a VPC with private endpoints, IAM role-based access and audit logging",
      "Public compute instance protected only by a firewall rule on port 22",
      "Encrypted archive emailed to authorised officers",
    ],
    answer: 1,
    explanation:
      "Network isolation plus identity-based authorisation plus auditability is the defensible combination. Keys on public endpoints, single-port firewalling and email distribution all create uncontrolled egress paths and no reliable audit trail.",
  },
  {
    id: "q7",
    type: "Short answer",
    bloom: "Understand",
    difficulty: "Medium",
    competency: "SDG Indicator Framework",
    source: "NIF_Progress_Report.pdf — p. 5",
    stem: "State one reason why an SDG global indicator may not be directly reportable in the National Indicator Framework.",
    options: [
      "The national data source uses a different reference period or definition, requiring an adapted proxy indicator",
      "SDG indicators are optional for member states",
      "The indicator has no custodian agency",
      "National frameworks may not report global indicators",
    ],
    answer: 0,
    explanation:
      "Global indicators often rest on definitions, reference periods or disaggregations that national sources do not match. The NIF therefore adopts adapted or proxy indicators, with the deviation documented in the metadata.",
  },
  {
    id: "q8",
    type: "MCQ",
    bloom: "Analyse",
    difficulty: "Hard",
    competency: "APIs & Interoperability",
    source: "API_First_Dissemination.pdf — p. 19",
    stem: "An indicator API must serve revised estimates without breaking existing consumers. Which design choice best supports this?",
    options: [
      "Overwrite values in place and document revisions in a changelog",
      "Expose an immutable vintage/version parameter so each release remains retrievable",
      "Return the latest value and require consumers to cache their own history",
      "Issue a new base URL for every revision cycle",
    ],
    announcement: undefined as never,
    answer: 1,
    explanation:
      "Vintaging makes revisions additive rather than destructive: consumers can pin a release for reproducibility while new consumers get the latest. In-place overwrites silently break reproducibility, and minting new base URLs per cycle forces client rewrites.",
  },
];

export const uploadedFiles = [
  { name: "PLFS_Methodology_Note.pdf", size: "3.4 MB", pages: 62, kind: "PDF" },
  { name: "NQAF_Handbook.pptx", size: "8.1 MB", pages: 48, kind: "Slides" },
  { name: "MeghRaj_Essentials.mp4", size: "112 MB", pages: 0, kind: "Video" },
  { name: "DPDP_Custodian_Brief.docx", size: "740 KB", pages: 14, kind: "Document" },
];

export const generationSteps = [
  "Extracting text and structure from uploaded material",
  "Transcribing video segments and slide notes",
  "Chunking content and detecting key concepts",
  "Mapping concepts to the Official Statistics competency framework",
  "Drafting objective questions across Bloom levels",
  "Generating distractors and validating single-best-answer",
  "Writing explanations and difficulty calibration",
];
