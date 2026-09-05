# StatSkill AI — Build Phases

## Where we are today (UI demo, no backend)

**We have**
- Landing page with hero, framework, role preview, trails, badges, impact, quotes, integrations, roadmap, FAQ, footer.
- Learner dashboard, competency profile (radar + skill levels + AI narrative text), recommendations with filters and enrol toggles.
- Trails list + trail detail with modules/units, locked states, virtual lab, checkpoint quiz player.
- Achievements: badge wall, points history, streak calendar, leaderboard.
- Assessment Studio: upload interaction, generation controls, question cards, edit, launch as quiz.
- Admin analytics: heatmap, distributions, effectiveness, demand forecast, alerts, officials register.
- "Ask Karma" assistant on every screen, design system tokens, responsive layouts.

**We don't have**
- No accounts / login — one hardcoded sample officer for everyone.
- No database — nothing saves; refresh resets progress, enrolments, quiz scores.
- No real AI — assistant replies, gap narrative and question generation are scripted with fake delays.
- No file handling — uploads are fixtures; no PDFs/decks/video are read.
- No iGOT Karmayogi connection — catalogue and sync indicator are sample content.
- No real analytics — admin numbers are invented, not aggregated from learners.
- No roles/permissions — learner/faculty/admin switch is a UI toggle.
- No notifications, no export (CSV/PDF buttons are placeholders), no multilingual content.

## Phases

### Phase 1 — Accounts and a real database
Sign up / sign in, an officer profile per user, and persistence for enrolments, unit completions, points, badges and quiz attempts. Screens read live data instead of fixtures. Roles stored securely (learner / faculty / admin) with admin views gated.

### Phase 2 — Real AI
Karma assistant, competency gap narrative and recommendation reasoning powered by a live model with the user's real profile and progress as context.

### Phase 3 — Real question generation from uploaded material
File upload to storage, text extraction from PDFs/decks/notes, model-generated MCQs / true-false / short answer with competency tags, Bloom level, explanations and source references. Save question banks, publish quizzes, collect attempts.

### Phase 4 — Live analytics and reporting
Admin heatmaps, effectiveness and coverage computed from actual learner records. CSV/PDF export. Cohort views for faculty.

### Phase 5 — iGOT Karmayogi & NSSTA integration
Catalogue sync, nomination push, completion write-back behind a service layer that today returns sample data and later calls real APIs.

### Phase 6 — Polish
Notifications and reminders, streak logic on real activity, Hindi/regional language toggle, accessibility pass, published launch.

## Progress
- [x] Phase 1 — accounts, profiles, and saved progress (done)
- [x] Phase 2 — real AI answers and gap narrative (done)
- [ ] Phase 3
- [ ] Phase 4
- [ ] Phase 5
- [ ] Phase 6
