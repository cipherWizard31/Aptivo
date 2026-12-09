# Aptivo — Master Development Checklist

> **Product:** Aptivo  
> **Purpose:** SAT preparation platform that helps students develop consistent study habits and improve their SAT performance.  
> **Platforms:** Android, iOS, Web  
> **Applications:** Mobile App, Student Web App, Admin Dashboard  
> **Status:** Planning  
> **Priority:** MVP first, post-launch improvements second.

## Phase 1 — Architecture and Repository

### 1.1 Architecture
- [ ] Finalize the system architecture.
- [ ] Define communication between the three applications and backend.
- [ ] Define authentication architecture.
- [ ] Define authorization and role management.
- [ ] Define database architecture.
- [ ] Define API conventions.
- [ ] Define error-handling conventions.
- [ ] Define shared package responsibilities.
- [ ] Define content management architecture.
- [ ] Define gamification engine architecture.
- [ ] Define file and image storage strategy.
- [ ] Define deployment architecture.

### 1.2 Monorepo Setup

- [ ] Create the Aptivo GitHub repository.
- [ ] Initialize the monorepo.
- [ ] Configure the package manager and workspace.
- [ ] Configure TypeScript.
- [ ] Configure ESLint.
- [ ] Configure Prettier.
- [ ] Configure environment variable handling.
- [ ] Configure Git ignore rules.
- [ ] Establish branch and commit conventions.
- [ ] Add the root README.
- [ ] Add initial architecture documentation.

Expected structure:

```text
aptivo/
├── apps/
│   ├── mobile/
│   ├── web/
│   └── admin/
├── packages/
│   ├── types/
│   ├── validation/
│   ├── api/
│   └── config/
├── supabase/
│   ├── migrations/
│   ├── functions/
│   └── seed/
├── docs/
│   ├── architecture.md
│   ├── database.md
│   ├── api.md
│   └── product-requirements.md
├── package.json
└── README.md
```

### 1.3 Application Initialization
- [ ] Initialize Expo React Native mobile application.
- [ ] Configure Expo Router.
- [ ] Initialize Next.js student web application.
- [ ] Initialize Next.js admin dashboard.
- [ ] Configure Tailwind CSS for web applications.
- [ ] Configure shared TypeScript packages.
- [ ] Verify imports between workspace packages.
- [ ] Verify all applications run independently.
- [ ] Configure development scripts.
- [ ] Configure build scripts.

**Acceptance criteria:** All three applications run successfully from the monorepo and share the required packages.

---

## Phase 2 — Design and User Experience

### 2.1 Brand Identity
- [ ] Finalize Aptivo logo.
- [ ] Finalize brand colors.
- [ ] Finalize typography.
- [ ] Define iconography.
- [ ] Define illustration style.
- [ ] Define light theme.
- [ ] Define dark theme.
- [ ] Define spacing scale.
- [ ] Define border-radius scale.
- [ ] Define elevation and shadow rules.

### 2.2 Stitch Design
- [ ] Establish the visual direction in Google Stitch.
- [ ] Design the mobile Home dashboard.
- [ ] Design mobile navigation.
- [ ] Design authentication screens.
- [ ] Design onboarding.
- [ ] Design the learning hub.
- [ ] Design Mathematics screens.
- [ ] Design Reading and Writing screens.
- [ ] Design the question-solving experience.
- [ ] Design answer feedback and explanations.
- [ ] Design vocabulary trainer.
- [ ] Design daily missions.
- [ ] Design streak and XP components.
- [ ] Design achievements.
- [ ] Design student progress screens.
- [ ] Design profile and settings.
- [ ] Design loading, empty, error and success states.
- [ ] Review all screens for consistency.
- [ ] Review small-screen layouts.
- [ ] Review accessibility and contrast.
- [ ] Finalize the mobile design system.

### 2.3 Student Web Design
- [ ] Design the student web dashboard.
- [ ] Design web navigation.
- [ ] Design responsive learning pages.
- [ ] Design the web question interface.
- [ ] Design web vocabulary trainer.
- [ ] Design progress and gamification pages.
- [ ] Design responsive layouts for different screen sizes.

### 2.4 Admin Design
- [ ] Design admin navigation.
- [ ] Design admin overview dashboard.
- [ ] Design question management.
- [ ] Design vocabulary management.
- [ ] Design student management.
- [ ] Design gamification configuration.
- [ ] Design analytics and audit log screens.
- [ ] Design admin forms and tables.

**Acceptance criteria:** All major screens have approved designs and consistent reusable design rules.

---

## Phase 3 — Backend and Database

### 3.1 Supabase Foundation
- [ ] Create Supabase project.
- [ ] Configure PostgreSQL.
- [ ] Configure Supabase Auth.
- [ ] Configure database migrations.
- [ ] Configure development and production environments.
- [ ] Configure Supabase Storage if required.
- [ ] Configure Edge Functions where needed.
- [ ] Configure environment variables securely.
- [ ] Establish database backup strategy.

### 3.2 Database Schema

**User management**
- [ ] Create profiles table.
- [ ] Create user roles table.
- [ ] Configure student and admin roles.
- [ ] Configure account status fields.

**Learning content**
- [ ] Create subjects table.
- [ ] Create domains table.
- [ ] Create topics table.
- [ ] Create questions table.
- [ ] Create answer options table.
- [ ] Create question explanations table.
- [ ] Store question format and difficulty.
- [ ] Store question source and licensing information.
- [ ] Store publication status.
- [ ] Support passages associated with Reading and Writing questions.

**Learning activity**
- [ ] Create practice sessions table.
- [ ] Create answer attempts table.
- [ ] Create topic progress table.
- [ ] Create learning goals table.
- [ ] Store historical attempts independently of question content.
- [ ] Store session completion and timing information.

**Vocabulary**
- [ ] Create vocabulary words table.
- [ ] Create vocabulary definitions table.
- [ ] Create vocabulary examples table.
- [ ] Create vocabulary progress table.
- [ ] Create vocabulary review history table.
- [ ] Support spaced-repetition scheduling.
- [ ] Track difficult and mastered words.

**Gamification**
- [ ] Create user XP balances table.
- [ ] Create XP transactions table.
- [ ] Create user streaks table.
- [ ] Create daily activity table.
- [ ] Create daily missions table.
- [ ] Create user mission progress table.
- [ ] Create achievements table.
- [ ] Create user achievements table.
- [ ] Create levels table.
- [ ] Create notification preferences table.
- [ ] Add weekly challenge tables if included in the MVP.

**Administration**
- [ ] Create content audit logs table.
- [ ] Create application settings table.
- [ ] Create administrative activity records.

### 3.3 Database Security
- [ ] Enable Row Level Security on appropriate tables.
- [ ] Write user-specific access policies.
- [ ] Restrict administrative operations.
- [ ] Prevent students from modifying published questions.
- [ ] Prevent clients from directly awarding XP.
- [ ] Protect answer keys and privileged content where appropriate.
- [ ] Validate access to student progress records.
- [ ] Test unauthorized access attempts.
- [ ] Document database security policies.

### 3.4 Shared Backend Services
- [ ] Implement shared API client.
- [ ] Implement authentication helpers.
- [ ] Implement input validation.
- [ ] Implement standardized error responses.
- [ ] Implement pagination.
- [ ] Implement server-side question evaluation.
- [ ] Implement practice-session management.
- [ ] Implement progress calculations.
- [ ] Implement vocabulary review scheduling.
- [ ] Implement gamification reward processing.
- [ ] Implement administrative authorization.
- [ ] Implement audit logging.
- [ ] Add rate limiting to sensitive operations.

**Acceptance criteria:** The database is migrated, secured, documented and accessible through tested backend services.

---

## Phase 4 — Authentication and Accounts

### 4.1 Authentication
- [ ] Implement student registration.
- [ ] Implement login.
- [ ] Implement logout.
- [ ] Implement session persistence.
- [ ] Implement password reset.
- [ ] Implement email verification where required.
- [ ] Handle expired sessions.
- [ ] Handle authentication errors.
- [ ] Protect authenticated routes.
- [ ] Ensure consistent authentication across mobile and web.

### 4.2 Student Profiles
- [ ] Create student profile setup.
- [ ] Store display name.
- [ ] Store study goals.
- [ ] Store preferred study schedule.
- [ ] Store timezone.
- [ ] Allow profile updates.
- [ ] Allow account settings changes.
- [ ] Implement account deletion workflow.

### 4.3 Administration Access
- [ ] Create secure admin login.
- [ ] Implement role-based authorization.
- [ ] Protect admin routes.
- [ ] Restrict privileged backend operations.
- [ ] Implement admin session handling.
- [ ] Test student/admin permission separation.

**Acceptance criteria:** Students and administrators can securely authenticate and access only authorized functionality.

---

## Phase 5 — Learning Engine and Content

### 5.1 SAT Mathematics
- [ ] Implement Mathematics subject structure.
- [ ] Implement Algebra domain.
- [ ] Implement Advanced Math domain.
- [ ] Implement Problem-Solving and Data Analysis domain.
- [ ] Implement Geometry and Trigonometry domain.
- [ ] Implement topic filtering.
- [ ] Implement difficulty filtering.
- [ ] Support multiple-choice questions.
- [ ] Support student-produced response questions.
- [ ] Implement mathematical notation rendering.
- [ ] Implement answer evaluation.
- [ ] Implement detailed explanations.
- [ ] Implement topic-level progress tracking.

### 5.2 SAT Reading and Writing
- [ ] Implement Reading and Writing subject structure.
- [ ] Implement Information and Ideas domain.
- [ ] Implement Craft and Structure domain.
- [ ] Implement Expression of Ideas domain.
- [ ] Implement Standard English Conventions domain.
- [ ] Support passage-based questions.
- [ ] Implement passage rendering.
- [ ] Implement answer evaluation.
- [ ] Implement detailed explanations.
- [ ] Implement topic-level progress tracking.

### 5.3 Practice System
- [ ] Implement practice setup.
- [ ] Implement question delivery.
- [ ] Implement answer selection.
- [ ] Implement answer submission.
- [ ] Implement feedback.
- [ ] Implement explanations.
- [ ] Implement question navigation.
- [ ] Implement session progress.
- [ ] Implement session completion.
- [ ] Implement session summaries.
- [ ] Implement timed practice.
- [ ] Implement practice history.
- [ ] Implement question review.
- [ ] Prevent duplicate answer submissions.
- [ ] Handle interrupted sessions.

### 5.4 Vocabulary System
- [ ] Create curated SAT-relevant vocabulary collection.
- [ ] Add definitions.
- [ ] Add parts of speech.
- [ ] Add example sentences.
- [ ] Add synonyms and antonyms.
- [ ] Integrate Dictionary API for optional enrichment.
- [ ] Validate external API responses.
- [ ] Store enriched content in Aptivo's database.
- [ ] Implement flashcards.
- [ ] Implement vocabulary review.
- [ ] Implement spaced repetition.
- [ ] Implement difficult-word collection.
- [ ] Implement mastered-word tracking.
- [ ] Implement vocabulary progress.
- [ ] Implement daily vocabulary goals.

### 5.5 Content Quality
- [ ] Establish question-writing standards.
- [ ] Establish explanation-writing standards.
- [ ] Verify question correctness.
- [ ] Verify answer keys.
- [ ] Verify mathematical solutions.
- [ ] Verify Reading and Writing explanations.
- [ ] Check difficulty classification.
- [ ] Check topic classification.
- [ ] Check content formatting.
- [ ] Review source permissions and licensing.
- [ ] Prepare initial content for all MVP subjects.

**Acceptance criteria:** Students can complete meaningful Math, Reading and Writing, and vocabulary learning sessions with accurate feedback and stored progress.

---

## Phase 6 — Gamification Engine

> Gamification is a core product feature. Rewards must be calculated and validated by trusted backend logic.

### 6.1 XP System
- [ ] Define XP reward values.
- [ ] Award XP for qualifying practice.
- [ ] Award XP for vocabulary reviews.
- [ ] Award XP for daily missions.
- [ ] Award XP for meaningful milestones.
- [ ] Implement XP transaction history.
- [ ] Implement XP balance.
- [ ] Implement level progression.
- [ ] Implement level-up events.
- [ ] Prevent duplicate rewards.
- [ ] Prevent XP farming.
- [ ] Enforce reward limits.

### 6.2 Streak System
- [ ] Define qualifying daily activity.
- [ ] Implement current streak.
- [ ] Implement longest streak.
- [ ] Implement daily activity history.
- [ ] Implement streak calendar.
- [ ] Handle timezone changes.
- [ ] Handle midnight boundaries.
- [ ] Handle consecutive qualifying days.
- [ ] Implement streak milestones.
- [ ] Test streak calculations thoroughly.

### 6.3 Daily Missions
- [ ] Create mission templates.
- [ ] Implement Mathematics missions.
- [ ] Implement Reading and Writing missions.
- [ ] Implement vocabulary missions.
- [ ] Implement weak-topic missions.
- [ ] Generate daily missions.
- [ ] Track mission progress.
- [ ] Implement completion states.
- [ ] Award mission rewards.
- [ ] Handle daily mission resets.
- [ ] Prevent duplicate mission rewards.

### 6.4 Achievements
- [ ] Define achievement categories.
- [ ] Create consistency achievements.
- [ ] Create academic achievements.
- [ ] Create vocabulary achievements.
- [ ] Create practice milestones.
- [ ] Implement unlock conditions.
- [ ] Implement achievement history.
- [ ] Implement achievement progress.
- [ ] Implement unlock notifications.

### 6.5 Progress Analytics
- [ ] Calculate total questions completed.
- [ ] Calculate subject accuracy.
- [ ] Calculate topic accuracy.
- [ ] Track weak topics.
- [ ] Track mastered topics.
- [ ] Track vocabulary mastery.
- [ ] Track weekly activity.
- [ ] Track personal bests.
- [ ] Implement learning progress summaries.

### 6.6 Gamification Reliability
- [ ] Make reward processing idempotent.
- [ ] Ensure server-authoritative XP.
- [ ] Ensure server-authoritative streak calculations.
- [ ] Ensure server-authoritative mission completion.
- [ ] Ensure server-authoritative achievements.
- [ ] Handle concurrent reward requests.
- [ ] Test duplicate events.
- [ ] Test interrupted transactions.
- [ ] Test timezone edge cases.

**Acceptance criteria:** Real learning activity updates XP, streaks, missions, achievements and progress accurately without duplicate or fraudulent rewards.

---

## Phase 7 — Mobile Application

### 7.1 Foundation
- [ ] Configure Expo.
- [ ] Configure Expo Router.
- [ ] Configure application themes.
- [ ] Implement design tokens.
- [ ] Implement reusable components.
- [ ] Implement API integration.
- [ ] Implement authentication state.
- [ ] Implement navigation structure.
- [ ] Implement error handling.
- [ ] Implement loading states.
- [ ] Implement offline and connectivity states.

### 7.2 Authentication and Onboarding
- [ ] Build splash screen.
- [ ] Build welcome screen.
- [ ] Build registration screen.
- [ ] Build login screen.
- [ ] Build onboarding flow.
- [ ] Build study goal setup.
- [ ] Build study schedule setup.
- [ ] Build profile setup.
- [ ] Implement onboarding completion.

### 7.3 Home
- [ ] Build Home dashboard.
- [ ] Display personalized greeting.
- [ ] Display streak.
- [ ] Display XP and level.
- [ ] Display daily goal.
- [ ] Display daily missions.
- [ ] Display recommended learning.
- [ ] Display weak-topic recommendations.
- [ ] Display weekly activity.
- [ ] Implement continue-learning action.

### 7.4 Learning
- [ ] Build learning hub.
- [ ] Build Mathematics section.
- [ ] Build Reading and Writing section.
- [ ] Build topic selection.
- [ ] Build difficulty selection.
- [ ] Build practice setup.
- [ ] Build question screen.
- [ ] Build answer feedback.
- [ ] Build explanation screen.
- [ ] Build session summary.
- [ ] Build timed practice.

### 7.5 Vocabulary
- [ ] Build vocabulary dashboard.
- [ ] Build flashcards.
- [ ] Build review interaction.
- [ ] Build daily vocabulary goal.
- [ ] Build difficult words.
- [ ] Build mastered words.
- [ ] Build vocabulary progress.

### 7.6 Gamification UI
- [ ] Build XP indicator.
- [ ] Build streak indicator.
- [ ] Build level progress.
- [ ] Build daily missions.
- [ ] Build mission completion feedback.
- [ ] Build achievements collection.
- [ ] Build achievement details.
- [ ] Build level-up celebration.
- [ ] Build progress analytics.
- [ ] Build activity calendar.

### 7.7 Profile and Settings
- [ ] Build profile screen.
- [ ] Build learning statistics.
- [ ] Build account settings.
- [ ] Build study goal settings.
- [ ] Build notification settings.
- [ ] Build theme settings.
- [ ] Build logout.
- [ ] Build account deletion flow.

### 7.8 Mobile Quality
- [ ] Test Android layouts.
- [ ] Test iOS layouts.
- [ ] Test small screens.
- [ ] Test large screens.
- [ ] Test navigation.
- [ ] Test keyboard interactions.
- [ ] Test loading and error states.
- [ ] Test poor network conditions.
- [ ] Optimize application performance.
- [ ] Verify accessibility.
- [ ] Test production builds.

**Acceptance criteria:** Students can complete the entire core Aptivo learning journey through the mobile application.

---

## Phase 8 — Student Web Application

### 8.1 Foundation
- [ ] Configure Next.js.
- [ ] Configure TypeScript.
- [ ] Configure Tailwind CSS.
- [ ] Implement design tokens.
- [ ] Implement reusable web components.
- [ ] Integrate shared API package.
- [ ] Implement authentication.
- [ ] Implement protected routes.
- [ ] Implement error and loading states.

### 8.2 Student Experience
- [ ] Build web landing/dashboard experience.
- [ ] Build authentication pages.
- [ ] Build student dashboard.
- [ ] Build learning hub.
- [ ] Build Mathematics section.
- [ ] Build Reading and Writing section.
- [ ] Build practice setup.
- [ ] Build question-solving interface.
- [ ] Build explanations.
- [ ] Build timed practice.
- [ ] Build vocabulary trainer.
- [ ] Build progress dashboard.
- [ ] Build streak and XP displays.
- [ ] Build daily missions.
- [ ] Build achievements.
- [ ] Build profile and settings.

### 8.3 Web Quality
- [ ] Ensure responsive layouts.
- [ ] Test desktop.
- [ ] Test tablet.
- [ ] Test mobile browser.
- [ ] Test authentication.
- [ ] Test practice sessions.
- [ ] Test progress synchronization.
- [ ] Test accessibility.
- [ ] Optimize loading and performance.

**Acceptance criteria:** Students can access the essential Aptivo learning experience through a browser, with progress synchronized with mobile.

---

## Phase 9 — Admin Dashboard

### 9.1 Foundation and Security
- [ ] Configure admin Next.js application.
- [ ] Configure shared design system.
- [ ] Implement admin authentication.
- [ ] Implement role-based access.
- [ ] Protect admin routes.
- [ ] Protect backend administrative operations.
- [ ] Implement audit logging.

### 9.2 Overview
- [ ] Build admin overview.
- [ ] Display registered students.
- [ ] Display active students.
- [ ] Display question count.
- [ ] Display content statistics.
- [ ] Display platform activity.
- [ ] Display recent administrative activity.

### 9.3 Question Management
- [ ] Build question list.
- [ ] Build question creation form.
- [ ] Build question editor.
- [ ] Build question preview.
- [ ] Build answer-option management.
- [ ] Build explanation editor.
- [ ] Build subject management.
- [ ] Build domain management.
- [ ] Build topic management.
- [ ] Build difficulty management.
- [ ] Build passage management.
- [ ] Build question search and filters.
- [ ] Implement draft status.
- [ ] Implement publish status.
- [ ] Implement archive status.
- [ ] Validate question content before publishing.

### 9.4 Vocabulary Management
- [ ] Build vocabulary list.
- [ ] Build vocabulary creation form.
- [ ] Build vocabulary editor.
- [ ] Build definition management.
- [ ] Build example management.
- [ ] Build synonym and antonym management.
- [ ] Build difficulty management.
- [ ] Build vocabulary search and filters.
- [ ] Implement publishing workflow.

### 9.5 Student Management
- [ ] Build student list.
- [ ] Build student profile view.
- [ ] Display student activity.
- [ ] Display learning progress.
- [ ] Display account status.
- [ ] Implement account management permissions.
- [ ] Restrict access to sensitive student information.

### 9.6 Gamification Management
- [ ] Build XP configuration.
- [ ] Build level configuration.
- [ ] Build mission configuration.
- [ ] Build achievement configuration.
- [ ] Configure reward rules.
- [ ] Configure mission templates.
- [ ] Configure achievement unlock conditions.
- [ ] Preview gamification content.
- [ ] Validate configuration changes.

### 9.7 Platform Settings and Logs
- [ ] Build application settings.
- [ ] Build content settings.
- [ ] Build notification settings.
- [ ] Build audit log viewer.
- [ ] Build administrative activity history.
- [ ] Implement appropriate admin permission levels.

**Acceptance criteria:** Authorized administrators can manage Aptivo content, students, settings and gamification without modifying application source code.

---

## Phase 10 — Notifications and Engagement

### 10.1 Notification System
- [ ] Define notification architecture.
- [ ] Implement notification preferences.
- [ ] Implement daily goal reminders.
- [ ] Implement mission completion notifications.
- [ ] Implement achievement notifications.
- [ ] Implement important account notifications.
- [ ] Implement notification delivery tracking.
- [ ] Handle notification permissions.
- [ ] Prevent excessive notifications.

### 10.2 Engagement
- [ ] Implement meaningful study reminders.
- [ ] Implement weekly learning summaries.
- [ ] Implement milestone celebrations.
- [ ] Ensure notifications respect student preferences.
- [ ] Ensure notification settings work across platforms.

**Acceptance criteria:** Notifications support learning habits without becoming intrusive.

---

## Phase 11 — Testing and Quality Assurance

### 11.1 Unit Testing
- [ ] Test authentication utilities.
- [ ] Test validation schemas.
- [ ] Test question evaluation.
- [ ] Test practice-session calculations.
- [ ] Test vocabulary scheduling.
- [ ] Test XP calculations.
- [ ] Test level calculations.
- [ ] Test streak calculations.
- [ ] Test mission progress.
- [ ] Test achievement conditions.

### 11.2 Integration Testing
- [ ] Test registration and login.
- [ ] Test database operations.
- [ ] Test RLS policies.
- [ ] Test question delivery.
- [ ] Test answer submission.
- [ ] Test session completion.
- [ ] Test progress synchronization.
- [ ] Test vocabulary review.
- [ ] Test gamification transactions.
- [ ] Test admin content publishing.

### 11.3 Security Testing
- [ ] Test unauthorized API requests.
- [ ] Test role escalation attempts.
- [ ] Test student data isolation.
- [ ] Test privileged operations.
- [ ] Test input validation.
- [ ] Test rate limits.
- [ ] Test exposed secrets.
- [ ] Test account deletion.
- [ ] Review dependency vulnerabilities.

### 11.4 Cross-Platform Testing
- [ ] Test Android.
- [ ] Test iOS.
- [ ] Test desktop web.
- [ ] Test mobile web.
- [ ] Test tablet layouts.
- [ ] Test session synchronization.
- [ ] Test theme consistency.
- [ ] Test navigation consistency.

### 11.5 Learning Quality Testing
- [ ] Verify all question answers.
- [ ] Verify all explanations.
- [ ] Verify mathematical notation.
- [ ] Verify passage rendering.
- [ ] Verify question difficulty.
- [ ] Verify vocabulary definitions.
- [ ] Verify spaced-repetition behavior.
- [ ] Verify student progress accuracy.

### 11.6 Gamification Testing
- [ ] Verify XP is awarded correctly.
- [ ] Verify duplicate XP is prevented.
- [ ] Verify streak calculations.
- [ ] Verify timezone handling.
- [ ] Verify mission completion.
- [ ] Verify mission reset behavior.
- [ ] Verify achievements unlock correctly.
- [ ] Verify level progression.
- [ ] Verify concurrent reward requests.
- [ ] Verify app reopening does not duplicate rewards.

### 11.7 Performance and Accessibility
- [ ] Measure initial application load.
- [ ] Test slow network conditions.
- [ ] Test large question collections.
- [ ] Test database query performance.
- [ ] Test image and asset optimization.
- [ ] Test keyboard accessibility.
- [ ] Test readable contrast.
- [ ] Test screen-reader labels.
- [ ] Test touch target sizes.

**Acceptance criteria:** Critical user journeys pass, no unresolved critical security issues remain, and the application performs reliably on supported devices.

---

## Phase 12 — Deployment and Launch

### 12.1 Backend Deployment
- [ ] Prepare production Supabase project.
- [ ] Apply production migrations.
- [ ] Configure production environment variables.
- [ ] Configure production RLS.
- [ ] Configure storage policies.
- [ ] Configure Edge Functions.
- [ ] Verify backup and recovery.
- [ ] Verify monitoring.

### 12.2 Web Deployment
- [ ] Deploy student web application.
- [ ] Deploy admin dashboard.
- [ ] Configure production domains.
- [ ] Configure environment variables.
- [ ] Configure authentication redirect URLs.
- [ ] Verify HTTPS.
- [ ] Verify production builds.
- [ ] Test production functionality.

### 12.3 Mobile Release
- [ ] Configure application identifiers.
- [ ] Configure app icons.
- [ ] Configure splash screen.
- [ ] Configure Android build.
- [ ] Configure iOS build.
- [ ] Test release builds.
- [ ] Prepare app screenshots.
- [ ] Prepare store descriptions.
- [ ] Prepare privacy policy.
- [ ] Prepare terms of service.
- [ ] Prepare support contact.
- [ ] Complete release checks.

### 12.4 Beta Launch
- [ ] Prepare initial student content.
- [ ] Recruit initial beta testers.
- [ ] Distribute Android beta.
- [ ] Provide web access.
- [ ] Collect feedback.
- [ ] Track errors.
- [ ] Review learning experience.
- [ ] Fix critical bugs.
- [ ] Validate onboarding completion.
- [ ] Validate real student study journeys.
- [ ] Approve public launch.

**Acceptance criteria:** Production infrastructure is configured, the mobile app is release-ready, and the beta experience has been validated with real students.

---

## Phase 13 — Post-Launch Improvements

### Learning Improvements
- [ ] Expand SAT question bank.
- [ ] Add more detailed explanations.
- [ ] Improve weak-topic recommendations.
- [ ] Improve vocabulary spaced repetition.
- [ ] Add full-length SAT practice simulations.
- [ ] Add more advanced performance analytics.
- [ ] Improve personalized study plans.

### Gamification Improvements
- [ ] Add weekly challenges.
- [ ] Add personalized missions.
- [ ] Add more achievements.
- [ ] Add optional social motivation features.
- [ ] Evaluate healthy leaderboard designs.
- [ ] Improve progress insights.
- [ ] Add additional learning milestones.

### Platform Improvements
- [ ] Implement offline practice.
- [ ] Implement offline synchronization.
- [ ] Improve caching.
- [ ] Improve content delivery.
- [ ] Improve application performance.
- [ ] Improve analytics.
- [ ] Improve notification personalization.
- [ ] Evaluate additional language support.

### Long-Term
- [ ] Review student feedback regularly.
- [ ] Review learning outcomes.
- [ ] Improve content quality.
- [ ] Monitor infrastructure costs.
- [ ] Review platform security.
- [ ] Plan future releases.

---

## Final Release Checklist

### Product
- [ ] Core student journey works.
- [ ] Mathematics works.
- [ ] Reading and Writing works.
- [ ] Vocabulary works.
- [ ] Practice history works.
- [ ] Progress tracking works.
- [ ] Gamification works.

### Applications
- [ ] Android app tested.
- [ ] iOS app tested or release-ready.
- [ ] Student web app deployed.
- [ ] Admin dashboard deployed.

### Backend
- [ ] Production database ready.
- [ ] Authentication secured.
- [ ] RLS verified.
- [ ] Admin permissions verified.
- [ ] Backups configured.
- [ ] Monitoring configured.

### Quality
- [ ] Critical tests pass.
- [ ] No known critical security vulnerabilities.
- [ ] No unresolved critical bugs.
- [ ] Content reviewed.
- [ ] Accessibility reviewed.
- [ ] Privacy policy available.
- [ ] Terms of service available.

### Launch
- [ ] Beta feedback addressed.
- [ ] Production deployment verified.
- [ ] Release documentation prepared.
- [ ] Support process established.
- [ ] First public release approved.

---

## Project Progress Tracking

| Phase | Status |
|---|---|
| 0. Product Definition | Not started |
| 1. Architecture and Repository | Not started |
| 2. Design and UX | Not started |
| 3. Backend and Database | Not started |
| 4. Authentication | Not started |
| 5. Learning Engine and Content | Not started |
| 6. Gamification Engine | Not started |
| 7. Mobile Application | Not started |
| 8. Student Web Application | Not started |
| 9. Admin Dashboard | Not started |
| 10. Notifications | Not started |
| 11. Testing and QA | Not started |
| 12. Deployment and Launch | Not started |
| 13. Post-Launch Improvements | Not started |

**Status definitions**
- Not started
- In progress
- Blocked
- Completed

**Rule:** A phase is only completed when its acceptance criteria are met and its critical tasks are tested. Checking a box means the work has actually been implemented and verified, not merely planned.