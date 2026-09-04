export const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));

export type AssistantReply = { text: string; chips?: string[] | undefined };

const scripted: { match: RegExp; reply: AssistantReply }[] = [
  {
    match: /gap|weak|improve/i,
    reply: {
      text: "Your three highest-severity gaps are AI/ML (Awareness vs Advanced required), Cloud Computing and Metadata/SDMX. Closing AI/ML alone lifts your technical competency index from 44 to about 61. I'd start with the Python for Data Science module you're already 62% through, then the AI for Official Statistics trail.",
      chips: ["Show my learning path", "Enrol me in AI trail"],
    },
  },
  {
    match: /path|recommend|course|learn/i,
    reply: {
      text: "Recommended sequence for the next 90 days: 1) finish Python for Data Science (4.5 h left), 2) AI & ML for Official Statistics (18 h, iGOT), 3) Government Cloud Essentials virtual lab (8 h). In parallel, the NSSTA TPAC classroom programme on SDMX has seats in the November batch — it is the only route to Practitioner level for metadata.",
      chips: ["Why these courses?", "Add to my calendar"],
    },
  },
  {
    match: /quiz|mcq|question|assess/i,
    reply: {
      text: "Upload a PDF, slide deck or recorded session in the Assessment Studio and I'll draft MCQs, true/false and short-answer items mapped to competencies, each with an explanation. You can edit any item before launching it as a quiz for your unit.",
      chips: ["Open Assessment Studio", "Generate from PLFS note"],
    },
  },
  {
    match: /igot|karmayogi/i,
    reply: {
      text: "Your iGOT Karmayogi profile synced today at 06:40 IST. 8,412 catalogue items are mapped to 312 competencies in the Official Statistics framework. You have 6 active enrolments and 9 completions; completion of Data Quality Assurance raised your NQAF competency to Advanced automatically.",
      chips: ["Show enrolments", "Sync now"],
    },
  },
  {
    match: /badge|point|rank/i,
    reply: {
      text: "You're at 18,450 points, ranked Trail Ranger, 3,550 points from Statistical Strategist. Finishing the ML Foundations module (900 points) and its checkpoint quiz gets you most of the way there.",
      chips: ["Show badge wall", "View leaderboard"],
    },
  },
  {
    match: /sampl|survey|plfs/i,
    reply: {
      text: "Your sampling competency is Expert — above the requirement for your role. You are eligible to be nominated as an NSSTA resource person for the Advanced Sampling programme; that also earns the Mentor badge.",
      chips: ["Nominate me as faculty"],
    },
  },
];

const fallback: AssistantReply = {
  text: "I can help with competency gaps, personalised iGOT Karmayogi and NSSTA TPAC recommendations, generating quizzes from your own material, and explaining any concept inside a trail. What would you like to look at?",
  chips: ["What are my biggest gaps?", "Recommend a learning path", "Generate a quiz"],
};

export const assistantReply = (q: string): AssistantReply =>
  scripted.find((s) => s.match.test(q))?.reply ?? fallback;

export const suggestedPrompts = [
  "What are my biggest competency gaps?",
  "Recommend a 90-day learning path",
  "Explain PPS sampling in simple terms",
  "Generate a quiz from my uploaded note",
];
