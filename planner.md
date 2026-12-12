# Fitness & Nutrition Tracker — Engineering Execution Plan

**Status:** Draft (v1)
**Owner:** Technical Lead
**Based on:** `requirement.md` (PRD v1) and `ui-ux.md` (UI/UX Spec v1)
**Target Platform:** Responsive web application (mobile-first)

---

## 1. Tech Stack Selection

### 1.1 Frontend

| Layer | Technology | Version | Purpose |
|-------|-----------|---------|---------|
| Framework | React | 18.x | SPA UI library |
| Build Tool | Vite | 5.x | Dev server, HMR, production build |
| Styling | Tailwind CSS | 3.x | Utility-first CSS, dark mode via `dark:` variant |
| Icons | Lucide React | 0.x | Icon component library |
| Charts | Recharts | 2.x | Responsive SVG charts (line, bar, tooltip) |
| Routing | React Router DOM | 6.x | Client-side routing |
| State | Zustand | 4.x | Lightweight global state (auth, theme, toasts) |
| Data Fetching | TanStack Query (React Query) | 5.x | Server state, caching, mutations |
| Form Handling | React Hook Form | 7.x | Form state + validation |
| Validation | Zod | 3.x | Schema validation (shared with backend via types) |
| HTTP Client | Axios | 1.x | API requests with interceptors |
| Date Handling | date-fns | 3.x | Date formatting/manipulation |
| Linting | ESLint + Prettier | latest | Code quality & formatting |

### 1.2 Backend

| Layer | Technology | Version | Purpose |
|-------|-----------|---------|---------|
| Runtime | Node.js | 20.x LTS | JavaScript runtime |
| Framework | Express.js | 4.x | REST API server |
| Language | TypeScript | 5.x | Type safety across stack |
| Database | Supabase (PostgreSQL) | 15.x | Managed Postgres, accessed via PostgREST |
| Client | @supabase/supabase-js | 2.x | Typed queries with service-role key (server-only) |
| Auth | JWT (jsonwebtoken) | 9.x | Stateless session tokens |
| Password Hashing | bcryptjs | 2.x | Password hashing |
| Cookie Parsing | cookie-parser | 1.x | HTTP-only cookie handling |
| CORS | cors | 2.x | Cross-origin requests |
| Env Config | dotenv | 16.x | Environment variables |
| Validation | express-validator | 7.x | Request validation middleware |
| Logging | Winston | 3.x | Structured logging |

### 1.3 Database & Infrastructure

| Component | Technology | Purpose |
|-----------|-----------|---------|
| Database | Supabase (PostgreSQL) | User profiles, activity logs, diet logs, recommendations |
| Client | @supabase/supabase-js | Typed table queries; schema defined in `server/supabase/schema.sql` |
| Fallback / Offline | IndexedBS (localStorage wrapper) | Client-side queue for offline action retry; optimistic UI |

### 1.4 DevOps & Tooling

| Tool | Purpose |
|------|---------|
| Git | Version control |
| ESLint/Prettier | Linting & formatting (shared config) |
| Husky | Pre-commit hooks |
| Postman / Insomnia | API testing |
| Supabase Dashboard | Database GUI / SQL editor |

---

## 2. Directory & File Structure

```
fitness-tracker/
├── client/                          # React frontend (Vite)
│   ├── index.html
│   ├── package.json
│   ├── vite.config.ts
│   ├── tailwind.config.js
│   ├── postcss.config.js
│   ├── eslint.config.js
│   ├── tsconfig.json
│   ├── public/
│   │   └── vite.svg
│   ├── src/
│   │   ├── main.tsx                 # Entry point
│   │   ├── App.tsx                  # Root app + router
│   │   ├── index.css                # Tailwind directives + CSS variables
│   │   ├── api/
│   │   │   ├── index.ts             # Axios instance + interceptors
│   │   │   ├── auth.ts              # Auth API calls
│   │   │   ├── profile.ts           # Profile API calls
│   │   │   ├── activity.ts          # Activity API calls
│   │   │   ├── recommendation.ts    # Recommendation API calls
│   │   │   └── diet.ts              # Diet engine API calls
│   │   ├── components/
│   │   │   ├── common/
│   │   │   │   ├── Button.tsx
│   │   │   │   ├── Input.tsx
│   │   │   │   ├── Card.tsx
│   │   │   │   ├── Badge.tsx
│   │   │   │   ├── Toast.tsx
│   │   │   │   ├── Skeleton.tsx
│   │   │   │   ├── EmptyState.tsx
│   │   │   │   ├── KPICard.tsx
│   │   │   │   ├── MacroBar.tsx
│   │   │   │   ├── MealCard.tsx
│   │   │   │   └── ConfirmDialog.tsx
│   │   │   ├── layout/
│   │   │   │   ├── AppShell.tsx
│   │   │   │   ├── Sidebar.tsx
│   │   │   │   ├── TopBar.tsx
│   │   │   │   ├── BottomNav.tsx
│   │   │   │   └── ThemeToggle.tsx
│   │   │   ├── forms/
│   │   │   │   ├── ActivityForm.tsx
│   │   │   │   ├── ProfileForm.tsx
│   │   │   │   ├── LoginForm.tsx
│   │   │   │   └── RegisterForm.tsx
│   │   │   └── charts/
│   │   │       ├── WeeklyActivityChart.tsx
│   │   │       ├── CaloriesChart.tsx
│   │   │       └── StepStreakChart.tsx
│   │   ├── pages/
│   │   │   ├── Landing.tsx
│   │   │   ├── Login.tsx
│   │   │   ├── Register.tsx
│   │   │   ├── ProfileSetup.tsx
│   │   │   ├── Dashboard.tsx
│   │   │   ├── LogActivity.tsx
│   │   │   ├── Diet.tsx
│   │   │   ├── Analytics.tsx
│   │   │   └── Profile.tsx
│   │   ├── hooks/
│   │   │   ├── useAuth.ts
│   │   │   ├── useTheme.ts
│   │   │   ├── useToasts.ts
│   │   │   └── useActivity.ts
│   │   ├── lib/
│   │   │   ├── utils.ts             # cn() helper, date utils
│   │   │   ├── validation.ts        # Zod schemas (shared types)
│   │   │   ├── calculations.ts      # BMR/TDEE/macro math
│   │   │   ├── recommendations.ts   # Rules-based engine (client mirror)
│   │   │   └── offline.ts           # IndexedDB queue + sync
│   │   ├── store/
│   │   │   ├── authStore.ts         # Zustand auth state
│   │   │   ├── themeStore.ts        # Zustand theme state
│   │   │   └── toastStore.ts        # Zustand toast state
│   │   ├── types/
│   │   │   └── index.ts             # Shared TypeScript interfaces
│   │   ├── routes/
│   │   │   ├── index.ts             # Route definitions
│   │   │   ├── privateRoute.tsx     # Auth guard
│   │   │   └── publicRoute.tsx      # Guest guard
│   │   └── styles/
│   │       └── globals.css
│   └── vitest.config.ts             # Test config
│   └── tests/                       # Unit & component tests
│       └── setup.ts
├── server/                          # Node.js + Express backend
│   ├── package.json
│   ├── tsconfig.json
│   ├── .env.example
│   ├── src/
│   │   ├── index.ts                 # Entry point
│   │   ├── app.ts                   # Express app setup
│   │   ├── config/
│   │   │   ├── db.ts                # Supabase client (service-role key)
│   │   │   ├── env.ts               # Env validation
│   │   │   └── passport.ts          # (if used later)
│   │   ├── middleware/
│   │   │   ├── auth.ts              # JWT verify middleware
│   │   │   ├── errorHandler.ts      # Centralized error handling
│   │   │   ├── validation.ts        # express-validator middleware
│   │   │   └── cors.ts              # CORS config
│   │   ├── controllers/
│   │   │   ├── authController.ts
│   │   │   ├── profileController.ts
│   │   │   ├── activityController.ts
│   │   │   ├── recommendationController.ts
│   │   │   └── dietController.ts
│   │   ├── routes/
│   │   │   ├── auth.ts
│   │   │   ├── profile.ts
│   │   │   ├── activity.ts
│   │   │   ├── recommendation.ts
│   │   │   └── diet.ts
│   │   ├── models/
│   │   │   ├── User.ts
│   │   │   ├── ActivityLog.ts
│   │   │   ├── DailyRecommendation.ts
│   │   │   └── index.ts             # Model exports
│   │   ├── services/
│   │   │   ├── recommendationEngine.ts   # Rules-based logic
│   │   │   ├── dietEngine.ts             # BMR/TDEE/macro calc
│   │   │   ├── emailService.ts           # Verification/password reset
│   │   │   └── validationService.ts
│   │   ├── utils/
│   │   │   ├── jwt.ts                 # Sign/verify tokens
│   │   │   ├── asyncHandler.ts        # Route error wrapper
│   │   │   ├── apiResponse.ts         # Standard response wrapper
│   │   │   └── logger.ts              # Winston config
│   │   └── validators/
│   │       ├── authValidators.ts
│   │       ├── profileValidators.ts
│   │       └── activityValidators.ts
│   └── tests/
│       └── setup.ts
├── .gitignore
├── README.md
├── supabase/                        # Supabase SQL schema (schema.sql)
└── requirement.md                   # PRD (reference)
└── ui-ux.md                         # UI/UX spec (reference)
```

---

## 3. Database Schema Design

Database: **Supabase (PostgreSQL)**, accessed from Express via `@supabase/supabase-js` using the
service-role key (server-only). Tables are created by `server/supabase/schema.sql`.
Column names are snake_case; the repository layer in `server/src/models/` maps them to the
camelCase API contract. RLS is enabled with no public policies (deny-by-default for
anon/authenticated roles) — authorization is enforced by the JWT middleware plus `user_id`
filters on every query.

### 3.1 `users` table (`server/src/models/User.ts`)

| Column | Type | Required | Default | Description |
|--------|------|----------|---------|-------------|
| `id` | uuid | Yes | `gen_random_uuid()` | Primary key |
| `email` | text | Yes | — | Unique, lowercase, indexed |
| `password` | text | Yes | — | Hashed (bcrypt), never returned |
| `name` | text | No | null | Display name |
| `age` | int | No | — | Check 13–100 |
| `gender` | text | No | — | Check: male/female/other/prefer_not_to_say |
| `height` | numeric | No | — | cm, check 90–250 |
| `weight` | numeric | No | — | kg, check 30–300 |
| `activity_level` | text | No | — | Check: sedentary/lightly_active/moderately_active/very_active/extra_active |
| `primary_goal` | text | No | — | Check: fat_loss/muscle_gain/maintenance/endurance |
| `target_weight` | numeric | No | — | kg |
| `target_date` | date | No | — | Optional target date |
| `dietary_preference` | text | No | `'both'` | Check: vegetarian/non_vegetarian/both |
| `daily_step_goal` | int | No | 8000 | Default step goal |
| `is_email_verified` | boolean | No | false | Email verification status |
| `verification_token` | text | No | — | One-time email verification token |
| `reset_password_token` | text | No | — | Password reset token |
| `reset_password_expires` | timestamptz | No | — | Token expiry |
| `last_login_at` | timestamptz | No | — | Last successful login |
| `created_at` | timestamptz | Yes | `now()` | Insert timestamp |
| `updated_at` | timestamptz | Yes | `now()` | Maintained by `set_updated_at` trigger |

**Indexes:** `email` (unique), partial indexes on `verification_token` / `reset_password_token` (where not null)

### 3.2 `activity_logs` table (`server/src/models/ActivityLog.ts`)

| Column | Type | Required | Default | Description |
|--------|------|----------|---------|-------------|
| `id` | uuid | Yes | `gen_random_uuid()` | Primary key |
| `user_id` | uuid | Yes | — | FK → `users.id` ON DELETE CASCADE, indexed |
| `date` | date | Yes | — | Calendar date |
| `workout_type` | text | Yes | — | strength/cardio/hiit/yoga/walking/sports/rest/other |
| `workout_type_custom` | text | No | — | Free text if "other" |
| `duration` | int | Yes | — | Minutes, check 0–1440 |
| `intensity` | text | Yes | — | Check: low/medium/high |
| `steps` | int | Yes | 0 | Check 0–100,000 |
| `calories_burned` | numeric | Yes | 0 | Check 0–10,000 kcal |
| `resting_heart_rate` | int | No | — | Check 30–220 bpm |
| `spo2` | int | No | — | Check 70–100% |
| `created_at` | timestamptz | Yes | `now()` | Insert timestamp |
| `updated_at` | timestamptz | Yes | `now()` | Maintained by `set_updated_at` trigger |

**Indexes:** unique `(user_id, date)` (upsert semantics), `(user_id, date desc)`

### 3.3 `daily_recommendations` table (`server/src/models/DailyRecommendation.ts`)

| Column | Type | Required | Default | Description |
|--------|------|----------|---------|-------------|
| `id` | uuid | Yes | `gen_random_uuid()` | Primary key |
| `user_id` | uuid | Yes | — | FK → `users.id` ON DELETE CASCADE, indexed |
| `date` | date | Yes | — | Target date for recommendation |
| `category` | text | Yes | — | Check: progressive_overload/active_recovery/cardio_boost/maintenance |
| `suggested_workout_type` | text | Yes | — | Recommended workout type |
| `target_duration` | int | Yes | — | Minutes |
| `target_intensity` | text | Yes | — | Check: low/medium/high |
| `step_target` | int | No | — | Optional step target |
| `rationale` | text | Yes | — | User-readable explanation |
| `is_accepted` | boolean | No | false | User accepted |
| `is_dismissed` | boolean | No | false | User dismissed |
| `is_overridden` | boolean | No | false | User overrode with own plan |
| `created_at` | timestamptz | Yes | `now()` | Insert timestamp |

**Indexes:** unique `(user_id, date)`, `(user_id, date desc)`

### 3.4 Relationships

- `users` 1:N `activity_logs` via `user_id` FK ON DELETE CASCADE (unique `(user_id, date)` — one log per user per day, upsert semantics)
- `users` 1:N `daily_recommendations` via `user_id` FK ON DELETE CASCADE (unique `(user_id, date)`)
- `users` 1:N `DietLog` (planned for v2; manual food intake logging per day)

---

## 4. REST API Endpoints

Base URL: `http://localhost:5000/api/v1`
Auth: Bearer JWT in `Authorization` header OR HTTP-only cookie `token`

### 4.1 Auth

| Method | Route | Request Body | Response (200) | Description |
|--------|-------|-------------|----------------|-------------|
| `POST` | `/auth/register` | `{ email, password, name? }` | `{ user, token }` | Register new user |
| `POST` | `/auth/login` | `{ email, password }` | `{ user, token }` | Login, issue JWT |
| `POST` | `/auth/logout` | — | `{ success }` | Clear session cookie |
| `POST` | `/auth/verify-email` | `{ token }` | `{ success }` | Verify email |
| `POST` | `/auth/forgot-password` | `{ email }` | `{ success }` | Send reset email |
| `POST` | `/auth/reset-password` | `{ token, password }` | `{ success }` | Reset password |
| `GET` | `/auth/me` | — | `{ user }` | Get current user |

### 4.2 Profile

| Method | Route | Request Body | Response (200) | Description |
|--------|-------|-------------|----------------|-------------|
| `GET` | `/profile` | — | `{ user }` | Get profile |
| `PUT` | `/profile` | `{ age, gender, height, weight, activityLevel, primaryGoal, targetWeight, targetDate, dietaryPreference, dailyStepGoal }` | `{ user }` | Update profile; recalculates BMR/TDEE |
| `GET` | `/profile/diet-targets` | — | `{ bmr, tdee, calorieTarget, protein, carbs, fats }` | Calculated nutrition targets |

### 4.3 Activities

| Method | Route | Request Body | Response (200) | Description |
|--------|-------|-------------|----------------|-------------|
| `GET` | `/activities` | Query: `startDate, endDate` | `{ activities: [ActivityLog] }` | List activity logs by range |
| `GET` | `/activities/:date` | — | `{ activity: ActivityLog \| null }` | Get single day log |
| `POST` | `/activities` | ActivityLog fields | `{ activity }` | Create/upsert daily log |
| `PUT` | `/activities/:date` | ActivityLog fields | `{ activity }` | Update daily log |
| `DELETE` | `/activities/:date` | — | `{ success }` | Delete daily log |

### 4.4 Recommendations

| Method | Route | Request Body | Response (200) | Description |
|--------|-------|-------------|----------------|-------------|
| `GET` | `/recommendations` | Query: `date` | `{ recommendation }` | Get next-day recommendation |
| `POST` | `/recommendations/generate` | `{ date? }` | `{ recommendation }` | Force-generate recommendation |
| `PATCH` | `/recommendations/:id/respond` | `{ action: accept\|dismiss\|override }` | `{ recommendation }` | User responds to recommendation |

### 4.5 Diet

| Method | Route | Request Body | Response (200) | Description |
|--------|-------|-------------|----------------|-------------|
| `GET` | `/diet/suggestions` | Query: `date, mealType?, dietaryPreference?` | `{ suggestions: [MealSuggestion] }` | Meal ideas |
| `POST` | `/diet/log` | `{ date, mealType, name, calories, protein, carbs, fats }` | `{ dietLog }` | Log food intake |
| `GET` | `/diet/log/:date` | — | `{ logs: [DietLog] }` | Get daily food logs |

### 4.6 Standard Response Format

```ts
// Success
{ success: true, data: any, message?: string }

// Error
{ success: false, error: { code: string, message: string, details?: any } }
```

---

## 5. Phased Implementation Milestones

### Phase 1: Project Setup & Database
- [x] Initialize monorepo root with `client/` and `server/`
- [x] Set up Vite + React + TypeScript + Tailwind CSS in `client/`
- [x] Configure Tailwind with dark mode and custom color tokens from `ui-ux.md`
- [x] Set up Express.js + TypeScript + `@supabase/supabase-js` in `server/`
- [ ] Provision Supabase project and apply `server/supabase/schema.sql` (`users`, `activity_logs`, `daily_recommendations`)
- [x] Implement `User`, `ActivityLog`, `DailyRecommendation` Supabase repositories (typed queries in `server/src/models/`)
- [x] Create shared Zod validation schemas (client `lib/validation.ts` + server `validators/`)
- [x] Configure ESLint, Prettier, Husky pre-commit hooks
- [x] Set up environment variables (`.env.example` for both client and server)
- [ ] Verify: `npm run dev` runs both client and server concurrently

### Phase 2: Auth & User Profile
- [x] Implement JWT sign/verify utilities (`server/src/utils/jwt.ts`)
- [x] Implement auth middleware (`server/src/middleware/auth.ts`)
- [x] Build auth controllers: register, login, logout, verify-email, forgot-password, reset-password, me
- [x] Build auth routes (`server/src/routes/auth.ts`)
- [x] Build profile controller: get, update, diet-targets calculation
- [x] Build profile routes (`server/src/routes/profile.ts`)
- [x] Client: Axios instance with auth interceptor and token storage
- [x] Client: Auth pages (Login, Register, Landing) with form validation
- [x] Client: Profile setup page (`/setup`) blocked until complete
- [x] Client: Zustand auth store + `useAuth` hook
- [x] Client: Private route guard (`PrivateRoute`)
- [ ] Verify: Register → login → profile setup flow works end-to-end

### Phase 3: Activity & Vitals CRUD
- [ ] Build activity controller: list, get-by-date, create/upsert, update, delete
- [ ] Build activity routes (`server/src/routes/activity.ts`)
- [ ] Client: Activity API service layer
- [ ] Client: Activity form component with inline validation (Zod)
- [ ] Client: Instant calorie-burn preview (debounced 300ms)
- [ ] Client: Log Activity page + desktop modal + mobile full-page
- [ ] Client: Activity list/history view
- [ ] Verify: Upsert semantics (one entry per user per date)
- [ ] Verify: Field range validation (duration 0–1440, HR 30–220, SpO2 70–100, etc.)

### Phase 4: Recommendation & Diet Engine
- [ ] Implement recommendation engine service (`server/src/services/recommendationEngine.ts`) — rules-based (progressive overload, active recovery, cardio boost, maintenance)
- [ ] Implement diet engine service (`server/src/services/dietEngine.ts`) — Mifflin-St Jeor BMR, TDEE, macro split, meal suggestions
- [ ] Build recommendation controllers + routes
- [ ] Build diet controllers + routes (suggestions, log, daily view)
- [ ] Client: Recommendation API service
- [ ] Client: Diet & Macros page with macro progress bars + categorized meal cards
- [ ] Client: Dashboard recommendation banners (next-day workout + today's diet target)
- [ ] Client: Client-side mirror of calculations for optimistic UI
- [ ] Verify: BMR/TDEE within ±5% of formula; macro grams sum within ±5% of calorie target

### Phase 5: Dashboard UI & Charts
- [ ] Client: Dashboard page layout (KPI cards, recommendation banners, weekly activity chart)
- [ ] Client: Recharts integration (WeeklyActivityChart, CaloriesChart, StepStreakChart)
- [ ] Client: Empty states (zero logs, no data period)
- [ ] Client: Loading skeletons for all async content
- [ ] Client: Toast notification system (success/warning/error/info)
- [ ] Client: Analytics page (daily/weekly/monthly toggle, goal completion %)
- [ ] Client: Profile settings page (edit profile, theme toggle)
- [ ] Client: Bottom nav (mobile) + Sidebar (desktop) navigation
- [ ] Client: Dark/light mode persistence (localStorage + system sync)
- [ ] Offline: IndexedDB queue for offline action retry (fallback structure)
- [ ] Verify: All 8 UI/UX acceptance criteria from `ui-ux.md` Section 8
- [ ] Verify: Lighthouse performance ≥ 90, above-the-fold < 3s on 4G

---

## 6. Definition of Done (per phase)

- [ ] All endpoints tested (Postman/Insomnia or automated tests)
- [ ] TypeScript compiles without errors (`tsc --noEmit`)
- [ ] ESLint passes with no warnings
- [ ] Responsive breakpoints verified (320px–1920px)
- [ ] Dark/light mode verified on all screens
- [ ] WCAG 2.1 AA contrast checks on new components
- [ ] PR reviewed and merged to `main`

---