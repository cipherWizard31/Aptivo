# Aptivo — Complete Product, Gamification & Development Execution Checklist

> **Core Philosophy:** Aptivo is an educational-first SAT preparation platform for Ethiopian students that uses thoughtful, Duolingo-inspired gamification to build genuine daily study habits—never manipulative engagement.

---

## Overview

- **Target Audience:** Ethio/pian students preparing for the international SAT
- **Apps:** Mobile (`apps/mobile` — Expo / React Native), Student Web (`apps/web` — Next.js), Admin Dashboard (`apps/admin` — Next.js)
- **Backend:** Supabase (PostgreSQL, Auth, Storage, Edge Functions)
- **MVP Gamification:** Daily streaks, XP system, daily missions, basic levels, achievements, learning progress visualization
- **Post-MVP Gamification:** Weekly challenges, advanced personalized missions, optional social features / non-toxic leaderboards

---

## Phase 0 — Product Definition
**Dependencies:** None

- [ ] **Define Product Requirements & Core Philosophy** `[Critical]` `[MVP]`
  - **Description:** Document Aptivo's educational-first mission for Ethiopian SAT students and habit-forming principles.
  - **Dependencies:** None
  - **Acceptance Criteria:** PRD approved; educational value prioritized over vanity engagement metrics.
- [ ] **Lock MVP Scope vs. Post-Launch** `[Critical]` `[MVP]`
  - **Description:** Separate MVP features (streaks, XP, daily missions, basic levels, achievements, Math, Reading & Writing, Vocabulary) from post-launch.
  - **Dependencies:** PRD
  - **Acceptance Criteria:** Clear MVP boundary documented; leaderboards and offline sync deferred to post-MVP.
- [ ] **Create Student Personas & Journeys** `[High]` `[MVP]`
  - **Description:** Map Ethiopian high school student personas, connectivity constraints, and daily study journeys.
  - **Dependencies:** PRD
  - **Acceptance Criteria:** Personas and end-to-end onboarding-to-daily-habit flows documented.
- [ ] **Specify Gamification Rules & Anti-Manipulation Guardrails** `[Critical]` `[MVP]`
  - **Description:** Define what counts as a study day, XP rules, and ban guilt-inducing notifications or gambling-style mechanics.
  - **Dependencies:** PRD
  - **Acceptance Criteria:** Explicit streak, XP, and notification ethics rules signed off.
- [ ] **Document Functional & Non-Functional Requirements** `[High]` `[MVP]`
  - **Description:** Specify latency, low-bandwidth targets, timezone handling, and accessibility baselines.
  - **Dependencies:** MVP Scope
  - **Acceptance Criteria:** NFRs include response time, offline resilience targets, and security baselines.

---

## Phase 1 — Architecture
**Dependencies:** Phase 0

- [ ] **Design Monorepo Structure** `[Critical]` `[MVP]`
  - **Description:** Plan `apps/` (`mobile`, `web`, `admin`), `packages/` (`types`, `validation`, `api`, `config`), and `supabase/` (`migrations`, `functions`, `seed`).
  - **Dependencies:** Phase 0
  - **Acceptance Criteria:** Monorepo layout and workspace dependency graph documented.
- [ ] **Design Centralized PostgreSQL Schema** `[Critical]` `[MVP]`
  - **Description:** Design tables for users (`users`, `profiles`, `user_roles`), content (`subjects`, `domains`, `topics`, `questions`, `answer_options`, `question_explanations`), learning activity (`practice_sessions`, `answer_attempts`, `topic_progress`, `learning_goals`), vocabulary (`vocabulary_words`, `vocabulary_definitions`, `vocabulary_examples`, `vocabulary_progress`, `vocabulary_review_history`), and gamification (`user_xp_balances`, `xp_transactions`, `user_streaks`, `daily_activity`, `daily_missions`, `user_mission_progress`, `achievements`, `user_achievements`, `levels`, `weekly_challenges`, `user_challenge_progress`, `notification_preferences`).
  - **Dependencies:** Gamification Rules
  - **Acceptance Criteria:** ERD covers all entities with foreign keys, indexes, and idempotency constraints.
- [ ] **Design Auth & Role-Based Authorization** `[Critical]` `[MVP]`
  - **Description:** Define Supabase Auth flows and RLS policies for student vs. admin roles.
  - **Dependencies:** PostgreSQL Schema
  - **Acceptance Criteria:** Students can only access own records; admins gated by `user_roles`.
- [ ] **Define Shared API Contracts** `[High]` `[MVP]`
  - **Description:** Specify TypeScript types and validation schemas shared across mobile, web, and admin.
  - **Dependencies:** Monorepo Structure, PostgreSQL Schema
  - **Acceptance Criteria:** API request/response contracts defined in `packages/types` and `packages/validation`.
- [ ] **Architect Server-Authoritative Gamification Engine** `[Critical]` `[MVP]`
  - **Description:** Ensure XP, streaks, missions, and achievements are calculated and validated server-side only.
  - **Dependencies:** PostgreSQL Schema, Gamification Rules
  - **Acceptance Criteria:** Zero client-side XP/streak mutation endpoints; idempotent reward operations specified.
- [ ] **Verify Free-Tier Infrastructure & Security** `[High]` `[MVP]`
  - **Description:** Validate Supabase, Vercel, and Expo free-tier limits, commercial usage terms, and security posture.
  - **Dependencies:** Monorepo Structure
  - **Acceptance Criteria:** Hosting cost model and plan limits verified.

---

## Phase 2 — Design System
**Dependencies:** Phase 0

- [ ] **Create Reusable `premium-mobile-design` AI Skill** `[Critical]` `[MVP]`
  - **Description:** Author the Apple HIG-inspired design skill to guide AI agents when creating or modifying Aptivo's mobile UI.
  - **Dependencies:** Phase 0
  - **Acceptance Criteria:** Skill file created with spacing, typography, color, motion, and HIG guidelines.
- [ ] **Define Design Tokens & Light/Dark Themes** `[High]` `[MVP]`
  - **Description:** Establish color palettes, spacing scale, radii, subtle borders, and semantic tokens for light and dark modes.
  - **Dependencies:** `premium-mobile-design`
  - **Acceptance Criteria:** Tokens shared/documented for React Native and Tailwind CSS.
- [ ] **Design Core UI & Navigation Components** `[High]` `[MVP]`
  - **Description:** Design clean cards, buttons, inputs, tabs, empty states, and loading skeletons.
  - **Dependencies:** Design Tokens
  - **Acceptance Criteria:** Component specs cover Android and iOS native feel.
- [ ] **Design Gamification Components & Micro-Interactions** `[High]` `[MVP]`
  - **Description:** Design streak counters, XP bars, mission cards, level-up modals, and restrained celebration animations.
  - **Dependencies:** Design Tokens
  - **Acceptance Criteria:** Animations are purposeful, non-cluttered, and accessible (no excessive confetti).
- [ ] **Audit Accessibility & Contrast** `[Medium]` `[MVP]`
  - **Description:** Verify WCAG AA contrast ratios, dynamic type scaling, and screen-reader labels.
  - **Dependencies:** Design Tokens, Core UI Components
  - **Acceptance Criteria:** All interactive elements meet minimum touch target (`44pt`) and contrast standards.

---

## Phase 3 — Project Foundation
**Dependencies:** Phase 1

- [X] **Initialize Monorepo & Workspace Tooling** `[Critical]` `[MVP]`
  - **Description:** Configure root `package.json`, workspaces, TypeScript, ESLint, and Prettier.
  - **Dependencies:** Monorepo Structure
  - **Acceptance Criteria:** Workspaces resolve cleanly and lint/typecheck scripts run from root.
- [X] **Scaffold Expo Mobile App (`apps/mobile`)** `[Critical]` `[MVP]`
  - **Description:** Set up Expo, React Native, TypeScript, and Expo Router with Android-first configuration and iOS compatibility.
  - **Dependencies:** Monorepo Tooling
  - **Acceptance Criteria:** App boots on Android emulator/device and iOS simulator.
- [X] **Scaffold Student Web & Admin Next.js Apps (`apps/web`, `apps/admin`)** `[High]` `[MVP]`
  - **Description:** Set up `apps/web` and `apps/admin` with Next.js, TypeScript, and Tailwind CSS.
  - **Dependencies:** Monorepo Tooling
  - **Acceptance Criteria:** Both Next.js apps build and render placeholder routes.
- [X] **Create Shared Packages (`types`, `validation`, `api`, `config`)** `[High]` `[MVP]`
  - **Description:** Initialize `packages/types`, `packages/validation`, `packages/api`, and `packages/config`.
  - **Dependencies:** Monorepo Tooling, API Contracts
  - **Acceptance Criteria:** All three apps import from shared packages without build errors.
- [ ] **Configure Supabase Project, GitHub & CI** `[Critical]` `[MVP]`
  - **Description:** Set up Supabase project, `.env` templates, GitHub repo, and CI checks (lint, typecheck, test).
  - **Dependencies:** Monorepo Tooling
  - **Acceptance Criteria:** CI pipeline runs automatically on PRs and passes.

---

## Phase 4 — Database and Backend
**Dependencies:** Phase 1, Phase 3

- [ ] **Write Core User & Content Migrations** `[Critical]` `[MVP]`
  - **Description:** Create tables: `users`, `profiles`, `user_roles`, `subjects`, `domains`, `topics`, `questions`, `answer_options`, `question_explanations`.
  - **Dependencies:** PostgreSQL Schema, Supabase Project
  - **Acceptance Criteria:** Migrations apply cleanly to local and remote Supabase.
- [ ] **Write Learning Activity & Vocabulary Migrations** `[Critical]` `[MVP]`
  - **Description:** Create `practice_sessions`, `answer_attempts`, `topic_progress`, `learning_goals`, `vocabulary_words`, `vocabulary_definitions`, `vocabulary_examples`, `vocabulary_progress`, `vocabulary_review_history`.
  - **Dependencies:** Core Migrations
  - **Acceptance Criteria:** Foreign keys and indexes verified.
- [ ] **Write Gamification Tables & Idempotency Constraints** `[Critical]` `[MVP]`
  - **Description:** Create `user_xp_balances`, `xp_transactions`, `user_streaks`, `daily_activity`, `daily_missions`, `user_mission_progress`, `achievements`, `user_achievements`, `levels`, `notification_preferences`.
  - **Dependencies:** Core Migrations
  - **Acceptance Criteria:** Unique constraints prevent duplicate XP rewards and duplicate achievement unlocks.
- [ ] **Implement Row-Level Security (RLS) Policies** `[Critical]` `[MVP]`
  - **Description:** Lock down all student tables to `auth.uid()` and restrict content/gamification writes to server/admin.
  - **Dependencies:** All Migrations
  - **Acceptance Criteria:** Automated RLS tests confirm students cannot read/modify other users' data or self-assign XP.
- [ ] **Build Question & Practice Session Engine** `[Critical]` `[MVP]`
  - **Description:** Implement server endpoints/RPCs for fetching questions, submitting answers, recording attempts, and updating `topic_progress`.
  - **Dependencies:** Learning Activity Migrations, RLS
  - **Acceptance Criteria:** Supports MCQ and student-produced responses with immediate feedback.
- [ ] **Build Server-Side XP & Leveling Engine** `[Critical]` `[MVP]`
  - **Description:** Calculate XP on answer/session/mission completion, write immutable `xp_transactions`, and update `levels`.
  - **Dependencies:** Gamification Tables, Practice Engine
  - **Acceptance Criteria:** Anti-abuse validation prevents farming; duplicate submissions yield 0 extra XP.
- [ ] **Build Timezone-Aware Streak & Daily Activity Engine** `[Critical]` `[MVP]`
  - **Description:** Compute `daily_activity` and `user_streaks` using user's timezone; only meaningful learning counts.
  - **Dependencies:** Gamification Tables, Practice Engine
  - **Acceptance Criteria:** Opening app does not increment streak; missed days do not corrupt historical streak data.
- [ ] **Build Daily Mission Generator & Achievement Unlocker** `[High]` `[MVP]`
  - **Description:** Generate balanced Math/English/Vocab daily missions and evaluate achievement criteria server-side.
  - **Dependencies:** XP Engine, Streak Engine
  - **Acceptance Criteria:** Missions reset daily; achievements unlock once with permanent history.
- [ ] **Build Weekly Challenges Backend** `[Medium]` `[Post-Launch]`
  - **Description:** Implement `weekly_challenges` and `user_challenge_progress` for personal-improvement challenges.
  - **Dependencies:** Mission Generator
  - **Acceptance Criteria:** Challenges track weekly accuracy/volume goals without competitive leaderboards.

---

## Phase 5 — Learning Content Engine
**Dependencies:** Phase 4

- [ ] **Seed SAT Mathematics Domains & Questions** `[Critical]` `[MVP]`
  - **Description:** Populate Algebra, Advanced Math, Problem-Solving & Data Analysis, and Geometry & Trigonometry questions with step-by-step explanations.
  - **Dependencies:** Core Migrations
  - **Acceptance Criteria:** Initial verified question bank covering all 4 SAT Math domains and difficulty levels.
- [ ] **Seed SAT Reading & Writing Questions** `[Critical]` `[MVP]`
  - **Description:** Populate Information & Ideas, Craft & Structure, Expression of Ideas, and Standard English Conventions with explanations.
  - **Dependencies:** Core Migrations
  - **Acceptance Criteria:** Initial verified R&W bank with passages, transitions, and rhetorical synthesis.
- [ ] **Build Vocabulary Enrichment & Seeding Pipeline** `[High]` `[MVP]`
  - **Description:** Integrate Free Dictionary API (`https://dictionaryapi.dev/`) to enrich words with definitions, parts of speech, examples, synonyms, antonyms, and pronunciation.
  - **Dependencies:** Vocabulary Migrations
  - **Acceptance Criteria:** Vocabulary words seeded with fallback handling when API fields are missing.
- [ ] **Implement Content Review & Publishing Workflow** `[High]` `[MVP]`
  - **Description:** Support draft, review, and published states for questions and vocabulary.
  - **Dependencies:** Core Migrations
  - **Acceptance Criteria:** Only published content is served to students.

---

## Phase 6 — Mobile Application (Expo)
**Dependencies:** Phase 2, Phase 3, Phase 4, Phase 5

- [ ] **Build Onboarding & Authentication Flows** `[Critical]` `[MVP]`
  - **Description:** Create welcome, goal-setting, timezone capture, sign-up, login, and password reset screens.
  - **Dependencies:** Expo App, RLS
  - **Acceptance Criteria:** Users can register, set daily study goal, and persist session.
- [ ] **Build Student Dashboard** `[Critical]` `[MVP]`
  - **Description:** Display daily streak, XP/level progress bar, daily missions, weak-topic suggestions, and quick-start practice.
  - **Dependencies:** Onboarding, Gamification Components
  - **Acceptance Criteria:** Dashboard loads fast, shows accurate server-computed stats, and has clean empty states.
- [ ] **Build Mathematics Practice Experience** `[Critical]` `[MVP]`
  - **Description:** Topic selection, difficulty filter, MCQ & student-produced response inputs, immediate feedback, step-by-step explanations, and XP summary.
  - **Dependencies:** Practice Engine, Math Content
  - **Acceptance Criteria:** Completing a session awards XP, updates streak, and records topic mastery.
- [ ] **Build Reading & Writing Practice Experience** `[Critical]` `[MVP]`
  - **Description:** Passage + question layout, grammar/transitions/rhetorical synthesis support, explanations, and XP rewards.
  - **Dependencies:** Practice Engine, R&W Content
  - **Acceptance Criteria:** Readable passage typography on small Android screens; accurate progress tracking.
- [ ] **Build Vocabulary Trainer** `[High]` `[MVP]`
  - **Description:** Flashcards, definitions, examples, pronunciation playback, spaced repetition, and difficult-word tracking.
  - **Dependencies:** Vocabulary Pipeline, XP Engine
  - **Acceptance Criteria:** Daily vocabulary missions complete properly and award XP.
- [ ] **Build Achievements, Streaks Calendar & Learning Stats** `[High]` `[MVP]`
  - **Description:** Badge collection (locked/unlocked progress), streak history calendar, accuracy charts, and personal bests.
  - **Dependencies:** Streak Engine, Achievement Unlocker
  - **Acceptance Criteria:** Students can see what they accomplished and what to improve next.
- [ ] **Build Smart Motivation & Notification Settings** `[Medium]` `[MVP]`
  - **Description:** Configurable daily goal reminders, welcome-back messages, and opt-out controls.
  - **Dependencies:** Onboarding
  - **Acceptance Criteria:** Students can enable/disable reminders; zero guilt-inducing copy.
- [ ] **Build Weekly Challenges UI** `[Low]` `[Post-Launch]`
  - **Description:** Optional weekly personal-improvement challenges screen.
  - **Dependencies:** Weekly Challenges Backend
  - **Acceptance Criteria:** Displays active weekly challenges and progress.

---

## Phase 7 — Student Web Application (Next.js)
**Dependencies:** Phase 3, Phase 4, Phase 5

- [ ] **Build Web Authentication & Student Dashboard** `[High]` `[MVP]`
  - **Description:** Responsive dashboard showing streaks, XP, levels, daily missions, and study recommendations.
  - **Dependencies:** Next.js App, RLS
  - **Acceptance Criteria:** Synced with mobile app via shared Supabase backend.
- [ ] **Build Web Math, English & Vocabulary Practice** `[High]` `[MVP]`
  - **Description:** Full practice flows for Mathematics, Reading & Writing, and Vocabulary Trainer on desktop and mobile browsers.
  - **Dependencies:** Web Dashboard, Practice Engine
  - **Acceptance Criteria:** All practice sessions award XP and update streaks identically to mobile.
- [ ] **Build Web Progress & Gamification Statistics** `[Medium]` `[MVP]`
  - **Description:** Topic mastery, weekly learning summary, achievements, and responsive layout.
  - **Dependencies:** Web Dashboard
  - **Acceptance Criteria:** Verified on mobile and desktop viewports.

---

## Phase 8 — Admin Dashboard (Next.js)
**Dependencies:** Phase 3, Phase 4

- [ ] **Build Admin Auth & Overview Analytics** `[High]` `[MVP]`
  - **Description:** Role-gated admin login and overview of active students, questions answered, and content health.
  - **Dependencies:** Next.js App, RLS
  - **Acceptance Criteria:** Non-admin users are blocked from accessing admin routes.
- [ ] **Build Question, Category & Publishing Manager** `[Critical]` `[MVP]`
  - **Description:** CRUD for subjects, domains, topics, questions, answer options, explanations, and publish status.
  - **Dependencies:** Admin Auth, Publishing Workflow
  - **Acceptance Criteria:** Admins can create, edit, review, and publish questions without touching code.
- [ ] **Build Vocabulary & Student Management** `[High]` `[MVP]`
  - **Description:** Manage vocabulary words/definitions and view student accounts and progress.
  - **Dependencies:** Admin Auth
  - **Acceptance Criteria:** Admins can enrich/edit vocabulary and inspect student records.
- [ ] **Build Configurable Gamification, Missions & Achievements** `[High]` `[MVP]`
  - **Description:** Admin UI to configure XP rules, daily mission templates, and achievement definitions.
  - **Dependencies:** Admin Auth, Mission Generator
  - **Acceptance Criteria:** Gamification rules update dynamically without redeploying apps.

---

## Phase 9 — Testing
**Dependencies:** Phase 4, Phase 6, Phase 7, Phase 8

- [ ] **Unit & Integration Tests for Gamification Engine** `[Critical]` `[MVP]`
  - **Description:** Test XP accuracy, duplicate reward prevention, streak calculation, timezone boundaries, mission completion, and achievement unlocking.
  - **Dependencies:** XP Engine, Streak Engine, Mission Generator
  - **Acceptance Criteria:** 100% pass on edge cases (midnight, DST/timezone shifts, replay attacks).
- [ ] **API, Auth & Database RLS Security Tests** `[Critical]` `[MVP]`
  - **Description:** Verify unauthorized users cannot read/write protected records or spoof XP.
  - **Dependencies:** RLS
  - **Acceptance Criteria:** All security test cases pass.
- [ ] **Cross-Platform, Performance & Low-Bandwidth Testing** `[High]` `[MVP]`
  - **Description:** Test Android, iOS, and Web under throttled 3G/slow network conditions.
  - **Dependencies:** Mobile App, Web App
  - **Acceptance Criteria:** Graceful loading/error states; no crashes on poor connectivity.
- [ ] **Accessibility & UI Polish Audit** `[Medium]` `[MVP]`
  - **Description:** Verify screen readers, keyboard navigation on web, and light/dark theme consistency.
  - **Dependencies:** Mobile App, Web App
  - **Acceptance Criteria:** No critical accessibility violations.

---

## Phase 10 — Deployment
**Dependencies:** Phase 9

- [ ] **Configure Production Supabase, Backups & Monitoring** `[Critical]` `[MVP]`
  - **Description:** Apply migrations to production, configure automated backups, and set up error/performance monitoring.
  - **Dependencies:** Security Tests
  - **Acceptance Criteria:** Production DB live with automated backups and alerting.
- [ ] **Deploy Student Web & Admin Dashboard to Vercel** `[Critical]` `[MVP]`
  - **Description:** Configure production environment variables, domains, and deploy both Next.js apps.
  - **Dependencies:** Production Supabase
  - **Acceptance Criteria:** Both web apps live over HTTPS with working auth.
- [ ] **Build Android Release & iOS Preparation** `[Critical]` `[MVP]`
  - **Description:** Create signed Android APK/AAB via EAS Build; prepare iOS build configuration.
  - **Dependencies:** Production Supabase, Cross-Platform Testing
  - **Acceptance Criteria:** Android release artifact installs and runs against production backend.
- [ ] **Publish Privacy Policy, Terms & Run Beta Launch** `[High]` `[MVP]`
  - **Description:** Publish legal pages, onboard initial Ethiopian student beta cohort, and collect feedback.
  - **Dependencies:** Web Deployment, Android Release
  - **Acceptance Criteria:** Beta cohort completes onboarding and first week of study.

---

## Phase 11 — Post-Launch
**Dependencies:** Phase 10

- [ ] **Offline Practice & Background Synchronization** `[High]` `[Post-Launch]`
  - **Description:** Allow downloading practice sets for offline study and syncing attempts/XP when back online.
  - **Dependencies:** Beta Launch
  - **Acceptance Criteria:** Offline attempts sync idempotently without losing streak credit.
- [ ] **Timed Full-Length SAT Simulations** `[High]` `[Post-Launch]`
  - **Description:** Simulate official digital SAT module timing and adaptive scoring.
  - **Dependencies:** Beta Launch
  - **Acceptance Criteria:** Full simulation mode with score report.
- [ ] **Improved Spaced Repetition & Personalized Recommendations** `[Medium]` `[Post-Launch]`
  - **Description:** Refine vocabulary SRS algorithm and heuristic/ML weak-topic study plans.
  - **Dependencies:** Beta Launch
  - **Acceptance Criteria:** Recommendations adapt to student accuracy trends.
- [ ] **Advanced Analytics & Healthy Social Features** `[Low]` `[Post-Launch]`
  - **Description:** Add cohort insights and optional non-toxic study groups/leaderboards if validated.
  - **Dependencies:** Beta Launch
  - **Acceptance Criteria:** Features opt-in and aligned with educational-first philosophy.

