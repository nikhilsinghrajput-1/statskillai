# StatSkill AI — Trailhead-style Learning Platform (UI Demo)

A front-end-only demo of an AI-enabled skill intelligence and learning platform for India's Official Statistical System, integrated (visually) with the iGOT Karmayogi ecosystem. All data and "AI" responses are mocked with realistic content and simulated thinking delays — no backend.

## Visual direction

Trailhead Playful, locked to the chosen palette: deep navy `#032D60`, blue `#0176D3`, orange accent `#FE9339`, white surfaces. Rounded cards, badge illustrations, trail-map progress rails, generous whitespace, playful micro-motion (hover lift, progress fill, badge pop, staggered card reveal). Distinctive type pairing rather than default Inter/Poppins.

## Screens

**Landing (`/`)** — hero with role-based value props, "trail" visual, stats counters, competency domains showcase, CTA into the demo. Serves as the entry point with a learner/admin role switcher.

**Learner dashboard (`/dashboard`)** — greeting + rank card (points, badges, streak, learning hours), competency profile summary, "continue where you left off", recommended trails, upcoming assessments.

**Competency profile (`/competency`)** — profile card (designation, department, job role, qualifications, experience, prior trainings), radar/bar visualization across the four domains (Statistical, Technical, Digital Governance, Behavioural), per-skill current vs required levels with gap severity chips, AI-generated gap narrative.

**Skill gaps & recommendations (`/recommendations`)** — ranked gap list with "why this matters" reasoning, personalized pathway cards sourced from mocked iGOT Karmayogi catalogue plus NSSTA TPAC programmes, filters (domain, level, duration, language), enrolment status pills and a simulated iGOT sync indicator.

**Trails (`/trails`, `/trails/$trailId`)** — Trailhead-style trail map: modules → units, points per unit, locked/unlocked states, badge earned on completion, module reader with hands-on/virtual-lab callouts and an inline unit quiz.

**Quiz & MCQ generator (`/assess`)** — upload panel (drag-drop for documents/slides/video, mocked file list), generation controls (question count, difficulty, Bloom level, MCQ/true-false/short, language), simulated AI generation with streaming-style progress, then an editable question bank with explanations; "Launch as quiz" opens the quiz player with instant evaluation, per-answer explanations, score summary and personalized feedback.

**Achievements (`/achievements`)** — badge wall, ranks, points history, leaderboard, streak calendar.

**Admin analytics (`/admin`)** — workforce competency heatmap by department, competency distribution charts, training effectiveness, iGOT utilization, emerging skill demand forecast, at-risk and low-coverage alerts, officer table with drill-down drawer.

**AI assistant** — floating assistant available on every screen with scripted, context-aware suggested prompts and typed responses.

## Technical notes

- TanStack Start file routes under `src/routes/`, one file per screen; shared app shell (sidebar + top bar + role switcher + assistant) in a pathless layout, landing kept outside it.
- Design tokens (palette, gradients, shadows, badge colors, fonts) defined in `src/styles.css` under `:root` + `@theme inline`; no hardcoded color utilities in components. Fonts loaded via `<link>` in `__root.tsx`.
- Mock data modules in `src/data/` (officer profile, competency frameworks, iGOT courses, TPAC programmes, trails, badges, org analytics, generated-question fixtures). Mock "AI" helpers in `src/lib/mock-ai.ts` with artificial latency.
- Charts with Recharts (radar, heatmap-style grid, bars, area) using chart tokens; Motion for reveal/progress animation.
- Reusable components in `src/components/`: `StatCard`, `CompetencyRadar`, `GapChip`, `TrailMap`, `ModuleCard`, `BadgeTile`, `QuizPlayer`, `QuestionEditorCard`, `UploadDropzone`, `AssistantDock`, `HeatmapGrid`.
- Per-route `head()` metadata with unique titles/descriptions; responsive down to mobile; accessible focus states and keyboard-usable quiz.

## Out of scope for this demo

Real file parsing, real LLM calls, iGOT API integration, auth/SSO/RBAC enforcement, persistence. Role switching is a UI toggle only.
