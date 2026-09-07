export type Unit = {
  id: string;
  title: string;
  kind: "Reading" | "Virtual Lab" | "Video" | "Quiz";
  minutes: number;
  points: number;
  status: "completed" | "current" | "locked";
  body?: string[];
  lab?: string;
  /** Opens the interactive chart sandbox inside the unit. */
  sandbox?: "chart";
};

export type Module = {
  id: string;
  title: string;
  summary: string;
  points: number;
  units: Unit[];
};

export type Trail = {
  id: string;
  title: string;
  tagline: string;
  domainLabel: string;
  level: "Foundation" | "Intermediate" | "Advanced";
  hours: number;
  points: number;
  learners: number;
  badge: string;
  badgeColor: "primary" | "ember" | "mint" | "grape";
  progress: number;
  modules: Module[];
};

export const trails: Trail[] = [
  {
    id: "ai-for-official-statistics",
    title: "AI for Official Statistics",
    tagline:
      "From regression to responsible ML: apply machine learning to survey editing, imputation and nowcasting.",
    domainLabel: "Technical",
    level: "Intermediate",
    hours: 18,
    points: 3400,
    learners: 12480,
    badge: "ML Methodologist",
    badgeColor: "primary",
    progress: 34,
    modules: [
      {
        id: "m-foundations",
        title: "ML Foundations for Statisticians",
        summary: "Translate familiar estimation language into supervised learning vocabulary.",
        points: 900,
        units: [
          {
            id: "u-1",
            title: "Why ML in a statistical office",
            kind: "Reading",
            minutes: 12,
            points: 200,
            status: "completed",
            body: [
              "Official statistics has always been a prediction discipline: imputation, small-area estimation and seasonal adjustment all estimate values that were never observed.",
              "Machine learning adds flexible function approximation and a discipline of out-of-sample validation. It does not replace the sampling frame, the weighting scheme, or the accountability that comes with an official release.",
              "The practical rule adopted by most NSOs: ML may propose, the methodology note must dispose. Every model-derived value in a published table needs a documented, reproducible fallback.",
            ],
          },
          {
            id: "u-2",
            title: "Supervised learning on survey microdata",
            kind: "Video",
            minutes: 18,
            points: 250,
            status: "completed",
            body: [
              "Walkthrough of a PLFS-style microdata extract: feature construction from household rosters, handling of design weights, and why naive train/test splits leak information across household members.",
            ],
          },
          {
            id: "u-3",
            title: "Lab: train an edit-and-imputation model",
            kind: "Virtual Lab",
            minutes: 35,
            points: 300,
            status: "current",
            lab: "A sandboxed notebook is provisioned with a synthetic 40,000-record labour force extract. You will fit a gradient boosted model to flag implausible earnings entries, compare it with the current rule-based editor, and export a methodology annex.",
            body: [
              "Objective: reduce false-positive edit flags by at least 20% without increasing missed errors.",
              "The lab environment resets after 90 minutes; your notebook and exported annex are preserved to your learning record.",
            ],
          },
          {
            id: "u-4",
            title: "Checkpoint quiz: foundations",
            kind: "Quiz",
            minutes: 8,
            points: 150,
            status: "locked",
          },
        ],
      },
      {
        id: "m-responsible",
        title: "Responsible & Explainable ML",
        summary: "Bias, transparency and the documentation an official release demands.",
        points: 1100,
        units: [
          { id: "u-5", title: "Bias in administrative data", kind: "Reading", minutes: 14, points: 250, status: "locked" },
          { id: "u-6", title: "Explainability for methodology notes", kind: "Video", minutes: 16, points: 250, status: "locked" },
          { id: "u-7", title: "Lab: model card for a published indicator", kind: "Virtual Lab", minutes: 30, points: 350, status: "locked" },
          { id: "u-8", title: "Checkpoint quiz: responsible ML", kind: "Quiz", minutes: 8, points: 250, status: "locked" },
        ],
      },
      {
        id: "m-nowcasting",
        title: "Nowcasting & Alternative Data",
        summary: "Blend satellite, scanner and mobility data with survey estimates.",
        points: 1400,
        units: [
          { id: "u-9", title: "Nowcasting the IIP", kind: "Reading", minutes: 15, points: 300, status: "locked" },
          { id: "u-10", title: "Scanner data for price statistics", kind: "Video", minutes: 20, points: 350, status: "locked" },
          { id: "u-11", title: "Lab: build a nowcast dashboard", kind: "Virtual Lab", minutes: 40, points: 450, status: "locked" },
          { id: "u-12", title: "Trail assessment", kind: "Quiz", minutes: 15, points: 300, status: "locked" },
        ],
      },
    ],
  },
  {
    id: "data-visualisation",
    title: "Data Visualisation & Storytelling",
    tagline:
      "Turn official statistics into charts and dashboards people actually understand — with a live sandbox to build and critique them.",
    domainLabel: "Technical",
    level: "Foundation",
    hours: 14,
    points: 2600,
    learners: 15840,
    badge: "Dataviz Storyteller",
    badgeColor: "ember",
    progress: 0,
    modules: [
      {
        id: "m-viz-1",
        title: "Grammar of Statistical Graphics",
        summary: "Choose the right encoding for the question a release must answer.",
        points: 700,
        units: [
          {
            id: "v-1",
            title: "What a chart is actually doing",
            kind: "Reading",
            minutes: 12,
            points: 200,
            status: "current",
            body: [
              "Every chart maps data to position, length, angle, area or colour. Human perception ranks those channels: position is read most accurately, then length, then angle and area, with colour hue last.",
              "That ranking is the whole design rule. A level comparison across states belongs on an axis, not in a pie. A change over time belongs on a line, not in a stack of donuts.",
              "For official statistics add one more constraint: the chart must survive revision. If a series is revised next quarter, the design should not need to be reinvented.",
            ],
          },
          {
            id: "v-2",
            title: "Chart choice for CPI, IIP and PLFS releases",
            kind: "Video",
            minutes: 16,
            points: 250,
            status: "locked",
            body: [
              "Worked review of published bulletin graphics: an inflation line with a policy band, an IIP bar of sectoral contributions, and a PLFS unemployment comparison by state.",
            ],
          },
          {
            id: "v-3",
            title: "Sandbox: build your first release chart",
            kind: "Virtual Lab",
            minutes: 30,
            points: 250,
            status: "current",
            sandbox: "chart",
            lab: "An interactive charting sandbox loads three real-shaped official series. Pick a dataset, switch encodings, adjust the axis and palette, and read the live design critique before you publish.",
            body: [
              "Objective: produce a chart that scores at least 80 in the design critique panel using the CPI inflation series.",
              "Everything you change is live — there is nothing to install and nothing to submit.",
            ],
          },
        ],
      },
      {
        id: "m-viz-2",
        title: "Honest Axes & Accessible Colour",
        summary: "Avoid the distortions that get a government chart withdrawn.",
        points: 800,
        units: [
          {
            id: "v-4",
            title: "Truncated axes, dual axes and other traps",
            kind: "Reading",
            minutes: 14,
            points: 250,
            status: "locked",
            body: [
              "A bar chart encodes magnitude by length, so its value axis must start at zero. A line chart encodes change by slope, so a truncated axis is acceptable — and often necessary for inflation.",
              "Dual axes invent a correlation the data never claimed. Prefer two small charts sharing an x-axis, or index both series to a common base.",
            ],
          },
          {
            id: "v-5",
            title: "Colour that works for everyone",
            kind: "Reading",
            minutes: 12,
            points: 200,
            status: "locked",
            body: [
              "Roughly one in twelve men has some form of colour vision deficiency. Never encode meaning by red-versus-green alone; pair hue with position, label or texture.",
              "Use one sequential ramp for magnitude, a diverging ramp only when there is a meaningful midpoint, and a categorical palette of at most six hues.",
            ],
          },
          {
            id: "v-6",
            title: "Sandbox: fix a misleading chart",
            kind: "Virtual Lab",
            minutes: 25,
            points: 200,
            status: "current",
            sandbox: "chart",
            lab: "Open the sandbox with the IIP series, deliberately break the axis and palette, then repair the chart until the critique panel clears every warning.",
            body: [
              "Try it: switch to bars, turn off the zero baseline, and watch the critique flag the distortion.",
            ],
          },
          {
            id: "v-7",
            title: "Checkpoint quiz: honest charts",
            kind: "Quiz",
            minutes: 8,
            points: 150,
            status: "locked",
          },
        ],
      },
      {
        id: "m-viz-3",
        title: "Dashboards & Narrative",
        summary: "Assemble charts into a bulletin story that leads with the finding.",
        points: 1100,
        units: [
          {
            id: "v-8",
            title: "Writing the headline before the chart",
            kind: "Reading",
            minutes: 13,
            points: 250,
            status: "locked",
            body: [
              "A release graphic needs a sentence, not a label. \"Retail inflation eased for a third straight month\" tells the reader what to look for; \"CPI, monthly\" does not.",
              "Annotate the one point that matters — a policy change, a revision, a break in series — directly on the chart rather than in a footnote nobody reads.",
            ],
          },
          {
            id: "v-9",
            title: "Dashboard layout for state DES portals",
            kind: "Video",
            minutes: 18,
            points: 300,
            status: "locked",
            body: [
              "Layered layout: headline indicators first, trend second, disaggregation on demand. Mobile-first, since most portal traffic arrives on a phone.",
            ],
          },
          {
            id: "v-10",
            title: "Sandbox: publish a bulletin-ready panel",
            kind: "Virtual Lab",
            minutes: 35,
            points: 350,
            status: "current",
            sandbox: "chart",
            lab: "Use the sandbox to produce a titled, annotated, accessible chart with a source line, then copy the generated design brief into your bulletin draft.",
          },
          {
            id: "v-11",
            title: "Trail assessment: visualisation",
            kind: "Quiz",
            minutes: 12,
            points: 200,
            status: "locked",
          },
        ],
      },
    ],
  },
  {
    id: "govcloud-and-apis",
    title: "GovCloud & API-first Dissemination",
    tagline: "Ship statistical products on MeghRaj with versioned, documented APIs.",
    domainLabel: "Technical",
    level: "Foundation",
    hours: 12,
    points: 2200,
    learners: 21050,
    badge: "Cloud Publisher",
    badgeColor: "mint",
    progress: 0,
    modules: [
      {
        id: "m-cloud-1",
        title: "Cloud Building Blocks",
        summary: "Compute, storage, identity and cost on government cloud.",
        points: 700,
        units: [
          { id: "g-1", title: "MeghRaj empanelment and policy", kind: "Reading", minutes: 12, points: 200, status: "current" },
          { id: "g-2", title: "Object storage for microdata", kind: "Video", minutes: 14, points: 250, status: "locked" },
          { id: "g-3", title: "Checkpoint quiz", kind: "Quiz", minutes: 6, points: 250, status: "locked" },
        ],
      },
      {
        id: "m-cloud-2",
        title: "Designing Statistical APIs",
        summary: "Resource modelling, versioning and rate limits for public data.",
        points: 900,
        units: [
          { id: "g-4", title: "Resource design for indicators", kind: "Reading", minutes: 15, points: 300, status: "locked" },
          { id: "g-5", title: "Lab: publish an indicator API", kind: "Virtual Lab", minutes: 35, points: 400, status: "locked" },
          { id: "g-6", title: "Checkpoint quiz", kind: "Quiz", minutes: 8, points: 200, status: "locked" },
        ],
      },
    ],
  },
  {
    id: "metadata-sdmx",
    title: "Metadata Standards: SDMX & DDI",
    tagline: "Make every dataset machine-readable, exchangeable and audit-ready.",
    domainLabel: "Statistical",
    level: "Intermediate",
    hours: 24,
    points: 2900,
    learners: 3120,
    badge: "Metadata Architect",
    badgeColor: "grape",
    progress: 12,
    modules: [
      {
        id: "m-sdmx-1",
        title: "Concepts & Code Lists",
        summary: "Data structure definitions, concept schemes and code lists.",
        points: 800,
        units: [
          { id: "s-1", title: "Anatomy of a DSD", kind: "Reading", minutes: 16, points: 250, status: "completed" },
          { id: "s-2", title: "Building code lists that survive revisions", kind: "Video", minutes: 18, points: 300, status: "current" },
          { id: "s-3", title: "Checkpoint quiz", kind: "Quiz", minutes: 7, points: 250, status: "locked" },
        ],
      },
      {
        id: "m-sdmx-2",
        title: "Exchange & Reporting",
        summary: "SDMX-ML, registries and SDG/NIF reporting flows.",
        points: 1000,
        units: [
          { id: "s-4", title: "Registries and provisioning", kind: "Reading", minutes: 14, points: 300, status: "locked" },
          { id: "s-5", title: "Lab: submit an SDG dataflow", kind: "Virtual Lab", minutes: 40, points: 450, status: "locked" },
          { id: "s-6", title: "Checkpoint quiz", kind: "Quiz", minutes: 8, points: 250, status: "locked" },
        ],
      },
    ],
  },
  {
    id: "leading-change",
    title: "Leading Change in Digital Government",
    tagline: "Carry your division through a technology transition without losing the release calendar.",
    domainLabel: "Behavioural",
    level: "Advanced",
    hours: 9,
    points: 1800,
    learners: 18760,
    badge: "Change Champion",
    badgeColor: "ember",
    progress: 0,
    modules: [
      {
        id: "m-change-1",
        title: "Diagnosing Readiness",
        summary: "Stakeholder mapping and resistance patterns in statistical offices.",
        points: 900,
        units: [
          { id: "l-1", title: "Readiness diagnostics", kind: "Reading", minutes: 12, points: 300, status: "current" },
          { id: "l-2", title: "Case: a state DES goes paperless", kind: "Video", minutes: 20, points: 350, status: "locked" },
          { id: "l-3", title: "Checkpoint quiz", kind: "Quiz", minutes: 7, points: 250, status: "locked" },
        ],
      },
    ],
  },
];

export const badges = [
  { id: "b1", name: "Sampling Specialist", domain: "Statistical", earned: true, tone: "primary" as const, date: "Mar 2024" },
  { id: "b2", name: "Data Quality Auditor", domain: "Statistical", earned: true, tone: "primary" as const, date: "Jul 2024" },
  { id: "b3", name: "Python Starter", domain: "Technical", earned: true, tone: "mint" as const, date: "Nov 2023" },
  { id: "b4", name: "Cyber Sentinel", domain: "Governance", earned: true, tone: "grape" as const, date: "Jan 2025" },
  { id: "b5", name: "Ethics Guardian", domain: "Behavioural", earned: true, tone: "ember" as const, date: "Sep 2022" },
  { id: "b6", name: "Bulletin Storyteller", domain: "Behavioural", earned: true, tone: "ember" as const, date: "Feb 2025" },
  { id: "b7", name: "ML Methodologist", domain: "Technical", earned: false, tone: "primary" as const, date: "34% complete" },
  { id: "b8", name: "Cloud Publisher", domain: "Technical", earned: false, tone: "mint" as const, date: "Not started" },
  { id: "b9", name: "Metadata Architect", domain: "Statistical", earned: false, tone: "grape" as const, date: "12% complete" },
  { id: "b10", name: "Change Champion", domain: "Behavioural", earned: false, tone: "ember" as const, date: "Not started" },
  { id: "b11", name: "Dataviz Storyteller", domain: "Technical", earned: false, tone: "ember" as const, date: "Not started" },
];

export const leaderboard = [
  { rank: 1, name: "R. Venkatesan", unit: "NSO — Economic Statistics", points: 24800, badges: 19, you: false },
  { rank: 2, name: "Priya Nair", unit: "NSO — Price Statistics", points: 21150, badges: 17, you: false },
  { rank: 3, name: "Ananya Deshmukh", unit: "NSO — Social Statistics", points: 18450, badges: 14, you: true },
  { rank: 4, name: "Imran Qureshi", unit: "DES Maharashtra", points: 17960, badges: 15, you: false },
  { rank: 5, name: "Sunita Rathore", unit: "NSSTA Faculty", points: 16400, badges: 13, you: false },
  { rank: 6, name: "K. Mahesh Babu", unit: "DES Telangana", points: 15220, badges: 12, you: false },
];

export const pointsHistory = [
  { month: "Mar", points: 1200 },
  { month: "Apr", points: 1650 },
  { month: "May", points: 900 },
  { month: "Jun", points: 2100 },
  { month: "Jul", points: 2450 },
  { month: "Aug", points: 3100 },
  { month: "Sep", points: 1850 },
];
