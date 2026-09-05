import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";

const GATEWAY = "https://ai.gateway.lovable.dev/v1/chat/completions";
const MODEL = "openai/gpt-5.6-sol";

type ChatMessage = { role: "system" | "user" | "assistant"; content: string };

async function callGateway(messages: ChatMessage[]) {
  const key = process.env["LOVABLE_API_KEY"];
  if (!key) throw new Error("AI is not configured");

  const res = await fetch(GATEWAY, {
    method: "POST",
    headers: {
      authorization: `Bearer ${key}`,
      "Lovable-API-Key": key,
      "X-Lovable-AIG-SDK": "raw-fetch",
      "content-type": "application/json",
    },
    body: JSON.stringify({ model: MODEL, messages, reasoning_effort: "none" }),
  });

  if (!res.ok) {
    const detail = await res.text();
    if (res.status === 429) throw new Error("Karma is busy right now — please try again in a moment.");
    if (res.status === 402) throw new Error("AI credits are exhausted for this workspace.");
    throw new Error(`AI request failed (${res.status}): ${detail.slice(0, 300)}`);
  }

  const json = (await res.json()) as {
    choices?: { message?: { content?: string } }[];
  };
  return json.choices?.[0]?.message?.content?.trim() ?? "";
}

const learnerContext = async (context: {
  supabase: { from: (t: string) => any };
  userId: string;
}) => {
  const [profileRes, enrolRes, unitsRes, badgeRes, attemptRes] = await Promise.all([
    context.supabase.from("profiles").select("*").eq("id", context.userId).maybeSingle(),
    context.supabase.from("enrollments").select("course_id,status").eq("user_id", context.userId),
    context.supabase.from("unit_progress").select("trail_id,unit_id").eq("user_id", context.userId),
    context.supabase.from("earned_badges").select("badge_id").eq("user_id", context.userId),
    context.supabase.from("quiz_attempts").select("label,score,total").eq("user_id", context.userId).order("taken_at", { ascending: false }).limit(5),
  ]);

  const p = profileRes.data as Record<string, unknown> | null;
  const enrolments = (enrolRes.data ?? []) as { course_id: string; status: string }[];
  const units = (unitsRes.data ?? []) as { trail_id: string; unit_id: string }[];
  const badges = (badgeRes.data ?? []) as { badge_id: string }[];
  const attempts = (attemptRes.data ?? []) as { label: string; score: number; total: number }[];

  return [
    `Name: ${p?.["full_name"] || "Officer"}`,
    `Designation: ${p?.["designation"] || "not set"}`,
    `Department/Division: ${p?.["department"] || "not set"}`,
    `Job role: ${p?.["job_role"] || "not set"}`,
    `Cadre: ${p?.["cadre"] || "not set"} · Station: ${p?.["station"] || "not set"}`,
    `Qualification: ${p?.["qualification"] || "not set"} · Experience: ${p?.["experience_years"] ?? 0} years`,
    `Points: ${p?.["points"] ?? 0} · Streak: ${p?.["streak_days"] ?? 0} days · Learning hours: ${p?.["learning_hours"] ?? 0}`,
    `Badges earned: ${badges.length}${badges.length ? ` (${badges.map((b) => b.badge_id).join(", ")})` : ""}`,
    `Active enrolments: ${enrolments.filter((e) => e.status === "enrolled").map((e) => e.course_id).join(", ") || "none"}`,
    `Units completed: ${units.length}${units.length ? ` (${units.slice(0, 12).map((u) => `${u.trail_id}/${u.unit_id}`).join(", ")})` : ""}`,
    `Recent quiz attempts: ${attempts.map((a) => `${a.label} ${a.score}/${a.total}`).join("; ") || "none"}`,
  ].join("\n");
};

const SYSTEM = `You are Karma, the AI learning assistant inside StatSkill AI — a capacity-building platform for officials in India's Official Statistical System (MoSPI, NSO, CSO, state DES units, NSSTA).

You help with: competency gap analysis against the four-domain framework (Statistical, Technical, Digital Governance, Behavioural — levels: Awareness, Working, Practitioner, Advanced, Expert), personalised learning paths using iGOT Karmayogi courses and NSSTA/TPAC classroom programmes, explaining statistical concepts (sampling, estimation, national accounts, CPI/WPI, SDMX/DDI metadata, NQAF, SDG indicators), and generating quizzes from uploaded material via the Assessment Studio.

Rules:
- Ground every answer in the learner context supplied. Use their real name, role, points and progress.
- Be concrete and brief: 2-5 short sentences or a tight numbered list. No markdown headings, no bold.
- Recommend real ecosystem programmes (iGOT Karmayogi, NSSTA TPAC) by plausible title; never invent enrolment links or claim to have taken an action you cannot take.
- Indian English, respectful, plain language.`;

export const askKarma = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((data: unknown) =>
    z
      .object({
        history: z
          .array(
            z.object({
              role: z.enum(["user", "assistant"]),
              content: z.string().min(1).max(4000),
            }),
          )
          .max(20)
          .default([]),
        message: z.string().min(1).max(2000),
        gaps: z.string().max(4000).optional(),
      })
      .parse(data),
  )
  .handler(async ({ data, context }) => {
    const profile = await learnerContext(context as never);
    const text = await callGateway([
      { role: "system", content: SYSTEM },
      {
        role: "system",
        content: `Learner context (from their live account):\n${profile}\n\nAssessed competency gaps:\n${data.gaps ?? "not provided"}`,
      },
      ...data.history.map((m) => ({ role: m.role, content: m.content }) as ChatMessage),
      { role: "user", content: data.message },
    ]);
    return { text: text || "I could not draft an answer just now. Please try asking again." };
  });

export const generateGapNarrative = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((data: unknown) =>
    z.object({ gaps: z.string().min(1).max(6000), domains: z.string().max(2000).optional() }).parse(data),
  )
  .handler(async ({ data, context }) => {
    const profile = await learnerContext(context as never);
    const raw = await callGateway([
        { role: "system", content: SYSTEM },
        {
          role: "system",
          content: `Learner context:\n${profile}\n\nDomain scores:\n${data.domains ?? "n/a"}\n\nAssessed skill gaps (skill, current level, required level):\n${data.gaps}`,
        },
        {
          role: "user",
          content:
            "Write a competency gap analysis for this officer as exactly 4 findings. One finding per line, no numbering, no bullet characters, no markdown. Each line is 1-2 sentences. Cover in order: (1) strengths that exceed the role requirement, (2) the sharpest technical gaps and why they matter for official statistics work, (3) behavioural/managerial gaps, (4) a recommended sequencing of iGOT Karmayogi and NSSTA TPAC learning.",
        },
    ]);

    const points = raw
      .split("\n")
      .map((l) => l.replace(/^\s*(?:[-*•]|\d+[.)])\s*/, "").trim())
      .filter((l) => l.length > 30)
      .slice(0, 4);

    return { points };
  });
