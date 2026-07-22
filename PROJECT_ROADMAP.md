# MechLingo Product Roadmap

## Product boundary

The initial product serves **Mechanical Engineering students only**. Every milestone preserves a multi-discipline-ready model, but no other discipline is exposed until the Mechanical learning experience is proven.

## Milestone 1 — Identity, onboarding, and design system

**Goal:** establish a secure learner identity and a cohesive product shell.

- Supabase email/password and Google authentication.
- Onboarding captures Mechanical Engineering course, branch, academic year, and optional profile data.
- RLS-protected profile and enrollment records.
- Professional light technical design tokens and reusable UI primitives; mascot touchpoints for welcome and encouragement.

**Done when:** a new learner can authenticate, complete onboarding, and return to their persisted profile.

## Milestone 2 — Curated learning loop and progression

**Goal:** make a reviewed Mechanical Engineering path enjoyable to complete.

- Seeded paths, units, concepts, explanations, and question items.
- Question sessions, answer evaluation, concept mastery, XP ledger, and streak calculation.
- Path UI that clearly communicates current, completed, and locked work.
- Client service boundaries and Zustand stores for local interaction state.

**Done when:** a learner can complete a lesson and see durable progress, XP, and streak updates.

## Milestone 3 — Syllabus intelligence and AI personalization

**Goal:** personalize practice without compromising ownership or curriculum quality.

- Private syllabus PDF/text upload, parsing, segmentation, and deletion.
- Edge Function AI adapter for explanations and structured practice generation.
- Source-bound prompts, JSON Schema validation, quotas, generation provenance, AI labels, and reporting.
- Curated-path content remains primary; AI content is supplementary and traceable.

**Done when:** a learner can upload/delete a syllabus and receive valid, syllabus-bound practice.

## Milestone 4 — Snap & Learn and visual explanations

**Goal:** link real-world mechanisms to the learning path.

- Camera/photo upload with private Storage access.
- Server-side mechanism analysis and concept mapping.
- Follow-up explanation and practice generation.
- AI visual-asset job workflow with provider credentials isolated in Edge Functions.

**Done when:** a submitted image returns a safe, explainable Mechanical Engineering learning moment and can be removed by its owner.

## Milestone 5 — Motivation, leagues, and social learning

**Goal:** add retention mechanics and a lightweight student community.

- Weekly league cycles, membership placement, rankings, and leaderboard views.
- Posts, comments, and reactions for authenticated learners.
- Reporting/moderation paths and rate limits.
- Retention messages and milestone rewards that use the owl sparingly and purposefully.

**Done when:** learners can see a league rank and safely interact with course-relevant posts.

## Milestone 6 — Certification and production readiness

**Goal:** make completed learning portable, verifiable, accessible, and dependable.

- Course-completion rules and verifiable certificate records.
- Public verification by opaque token only; no private profile exposure.
- Analytics, error monitoring, accessibility review, performance budget, and security hardening.
- Integration, RLS, AI contract, and representative learning-quality test suites.

**Done when:** an eligible learner can receive a verifiable credential and the MVP meets release quality criteria.
