# Fitness & Nutrition Tracker — QA & Code Review Checklist

**Status:** Draft (v1)
**Owner:** QA Lead & Security Auditor
**Based on:** `requirement.md` (PRD v1), `planner.md` (Execution Plan v1), `develop.md` (Implementation Guide v1)

---

## 1. Functional Test Cases

### 1.1 User Signup & Authentication

| # | Test Case | Steps | Expected Result |
|---|-----------|-------|-----------------|
| 1.1 | Valid registration | Navigate to `/register` → enter unique email + valid password (≥8 chars, 1 upper, 1 lower, 1 digit, 1 special) → submit | Account created; verification email sent; redirected to `/setup` |
| 1.2 | Duplicate email | Register with already-used email | Error: "Email already registered" (generic, no enumeration) |
| 1.3 | Invalid email format | Enter `not-an-email` → submit | Client-side + server-side rejection: "Invalid email format" |
| 1.4 | Weak password | Enter password under 8 chars or missing complexity | Error listing all unmet requirements |
| 1.5 | Valid login | Registered credentials → submit | JWT issued (HTTP-only cookie); redirected to dashboard |
| 1.6 | Invalid credentials | Wrong password → submit | Generic error: "Invalid email or password" |
| 1.7 | Rate limiting | 6 failed login attempts within 15 min | 429 Too Many Requests |
| 1.8 | Password reset | Forgot password → enter email → receive reset token → set new password | Password updated; login works with new password |
| 1.9 | Logout | Click Sign Out → confirm | Cookie cleared; redirected to `/login` |

### 1.2 Profile Setup & Updates

| # | Test Case | Steps | Expected Result |
|---|-----------|-------|-----------------|
| 1.10 | Complete profile setup | `/setup` → age 25, gender Male, height 175, weight 70, activity Moderately Active, goal Muscle Gain | Profile saved; BMR/TDEE calculated; dashboard accessible |
| 1.11 | Age out of range | Age 12 or 101 | Validation error: "Age must be between 13 and 100" |
| 1.12 | Height out of range | Height 89 cm or 251 cm | Validation error |
| 1.13 | Weight out of range | Weight 29 kg or 301 kg | Validation error |
| 1.14 | Profile edit updates targets | Change weight from 70 → 75 → save | BMR/TDEE/macros recalculated automatically |
| 1.15 | Incomplete profile blocks dashboard | Skip setup → access `/dashboard` | Redirected to `/setup` |

### 1.3 Activity & Vitals Logging

| # | Test Case | Steps | Expected Result |
|---|-----------|-------|-----------------|
| 1.16 | Log valid activity | `/log` → Strength, 60 min, Medium, 8000 steps, 420 kcal, HR 72, SpO2 98 → save | Entry saved; one entry per date (upsert) |
| 1.17 | Duplicate date upsert | Log same date twice | Second entry overwrites first (no duplicate rows) |
| 1.18 | Duration out of range | 1441 minutes | Error: "Duration must be 0–1440" |
| 1.19 | Heart rate out of range | 25 bpm or 225 bpm | Error: "Heart rate must be 30–220 bpm" |
| 1.20 | SpO2 out of range | 69% or 101% | Error: "SpO2 must be 70–100%" |
| 1.21 | Negative steps | -100 steps | Error: "Steps must be non-negative" |
| 1.22 | Workout type "Other" | Select Other → enter free text | Free text saved as custom workout type |
| 1.23 | Inline validation | Leave required field empty → attempt submit | Submit blocked; error text under field |
| 1.24 | Calorie-burn preview | Change duration/intensity → preview updates | Preview recalculates within 300ms debounce |

### 1.4 MET Calorie Burn Math Verification

Verify `estimateCaloriesBurned()` against manual calculation:

| # | Input | Expected MET Calculation | Tolerance |
|---|-------|-------------------------|-----------|
| 1.25 | Walking, Medium, 60 min, 70 kg | 3.5 × 70 × 1.0 = 245 kcal | ±5% |
| 1.26 | Running, High, 30 min, 80 kg | 12.0 × 80 × 0.5 × 1.1 = 528 kcal | ±5% |
| 1.27 | Cycling, Low, 45 min, 70 kg | 4.0 × 70 × 0.75 × 0.9 = 189 kcal | ±5% |
| 1.28 | Weightlifting, Medium, 60 min, 70 kg | 5.0 × 70 × 1.0 = 350 kcal | ±5% |
| 1.29 | Yoga, Low, 60 min, 65 kg | 2.5 × 65 × 1.0 × 0.9 = 146 kcal | ±5% |
| 1.30 | HIIT, High, 20 min, 75 kg | 12.0 × 75 × 0.333 × 1.1 ≈ 330 kcal | ±5% |
| 1.31 | Unknown type, Medium, 30 min, 70 kg | Falls back to `other` MET 4.0 | ±5% |

### 1.5 Dynamic Workout Recommendations

| # | Scenario | Conditions | Expected Category |
|---|----------|-----------|-------------------|
| 1.32 | New user (<2 days logged) | 0–1 activity logs | Generic onboarding: "Log 2+ days..." |
| 1.33 | Active Recovery | Resting HR elevated >5 bpm vs baseline OR 3+ consecutive high-intensity days | `active_recovery` |
| 1.34 | Cardio Boost | Fat Loss/Endurance goal AND cardio days < 2 in 7 days | `cardio_boost` |
| 1.35 | Progressive Overload | Avg intensity ≥ Medium AND consecutive high < 3 AND total duration ≥ 150 min | `progressive_overload` |
| 1.36 | Maintenance | Mixed signals / Maintenance goal | `maintenance` |
| 1.37 | Recommendation accepted | Click Accept on banner | `isAccepted = true` stored |
| 1.38 | Recommendation dismissed | Click Dismiss | `isDismissed = true` stored |

### 1.6 BMR & Macro Diet Validation

Verify `dietEngine.ts` calculations:

| # | Profile Input | Expected Output | Tolerance |
|---|---------------|-----------------|-----------|
| 1.39 | Male, 70 kg, 175 cm, 30 y, Sedentary | BMR ≈ 1656 kcal (Mifflin-St Jeor) | ±5% |
| 1.40 | Female, 60 kg, 165 cm, 28 y, Moderately Active | BMR ≈ 1367 kcal; TDEE = BMR × 1.55 | ±5% |
| 1.41 | Other/Prefer not to say | Average of male/female BMR | ±5% |
| 1.42 | Fat Loss, TDEE 2000 | Target = 1500 kcal (floor BMR+200) | ±5% |
| 1.43 | Muscle Gain, TDEE 2000 | Target = 2300 kcal (ceiling TDEE+500) | ±5% |
| 1.44 | Maintenance, TDEE 2000 | Target = 2000 kcal | ±5% |
| 1.45 | Macro sum check | Protein×4 + Carbs×4 + Fats×9 ≈ target kcal | ±5% |
| 1.46 | Protein range | 1.6–2.2 g/kg (2.2 for Muscle Gain) | exact |
| 1.47 | Meal suggestions | ≥4 vegetarian + ≥4 non-vegetarian (Indian + global) | exact |

---

## 2. Edge Case & Error Handling Audit

| # | Edge Case | Expected Behavior |
|---|-----------|-------------------|
| 2.1 | Empty required fields | Submit blocked; inline error shown under each empty field |
| 2.2 | Negative numeric input | Rejected with range error (steps, duration, calories, HR, SpO2) |
| 2.3 | Zero logged activities (new user) | Dashboard empty state: "No activity logged yet" + CTA to log first activity |
| 2.4 | Extreme biometrics | HR 30–220, SpO2 70–100 enforced; values outside rejected |
| 2.5 | Future dates | Dates beyond +1 day from now rejected |
| 2.6 | Expired auth token | 401 Unauthorized; redirect to `/login`; refresh token attempted if available |
| 2.7 | Missing auth token on protected route | 401; no user data returned |
| 2.8 | Network failure during save | Offline queue (IndexedDB) stores action; retry on reconnect; toast shows "Offline — will sync" |
| 2.9 | Malformed JSON body | 400 Bad Request with structured error shape |
| 2.10 | Non-existent activity date | GET returns `null` activity; no 500 error |
| 2.11 | Concurrent same-date upserts | Last write wins; no duplicate rows due to unique compound index (user + date) |
| 2.12 | Server database down | 503 Service Unavailable; graceful error message, no stack trace leaked |
| 2.13 | Invalid JWT signature | 401; token cleared; redirect to login |
| 2.14 | Large payload (>1MB) | 413 Payload Too Large (if configured) or 400 |
| 2.15 | Missing Content-Type header | 415 Unsupported Media Type or 400 |

---

## 3. UI/UX & Responsiveness Checklist

### 3.1 Breakpoint Verification

| Breakpoint | Width | Check |
|------------|-------|-------|
| `--xs` | 320px | Mobile: bottom nav visible, no horizontal scroll, touch targets ≥44px |
| `--sm` | 640px | Mobile landscape: two-column KPI grid |
| `--md` | 768px | Tablet: sidebar collapsible, meal grid 2-col |
| `--lg` | 1024px | Desktop: fixed sidebar 260px, meal grid 3–4 col |
| `--xl` | 1280px | Wide: max-width container 1200px centered |

### 3.2 Layout & Color Adherence (`ui-ux.md` Section 2)

- [ ] Primary color `#06B6D4` (light) / `#22D3EE` (dark) used for CTAs and active nav
- [ ] Background `#FFFFFF` (light) / `#0F172A` (dark)
- [ ] Card surface `#F8FAFC` (light) / `#1E293B` (dark)
- [ ] Success `#10B981`, Warning `#F59E0B`, Error `#EF4444` used consistently
- [ ] Font: Inter for headings/body, JetBrains Mono for metrics
- [ ] Border radius: 6px (sm), 12px (md), 16px (lg)
- [ ] Focus rings visible on all keyboard-focusable elements
- [ ] Dark/light mode toggle persists preference (localStorage + system sync)

### 3.3 Chart Rendering

- [ ] Weekly Activity Chart renders on initial load
- [ ] Chart re-renders correctly on window resize (ResponsiveContainer or Recharts width="100%")
- [ ] Tooltips appear on hover (desktop) and tap (mobile)
- [ ] Empty chart state shows "No data for this period" when zero logs
- [ ] Chart respects `prefers-reduced-motion` (no animation)

### 3.4 Component States

- [ ] Loading skeletons display during data fetch; replaced by content on load
- [ ] Empty states show on Dashboard with zero logs; CTA navigates to Log Activity
- [ ] Toasts appear for save/delete actions; auto-dismiss per variant timing (Success 4s, Warning 6s, Error 8s, Info 4s)
- [ ] Disabled buttons: opacity 50%, cursor not-allowed
- [ ] Loading buttons show spinner + text, disabled during submit
- [ ] Inline validation errors show red border + error text; success shows green border + checkmark

### 3.5 Accessibility (WCAG 2.1 AA)

- [ ] Color contrast ≥ 4.5:1 normal text, ≥ 3:1 large text
- [ ] All interactive elements ≥ 44×44px touch targets
- [ ] ARIA labels on icon-only buttons and chart data points
- [ ] Form fields have associated `<label>` elements
- [ ] Errors announced via `aria-live="polite"`
- [ ] Semantic HTML: `<nav>`, `<main>`, `<section>`, heading hierarchy h1→h6
- [ ] Keyboard navigation reaches all interactive elements in logical tab order

---

## 4. Code & Security Review

### 4.1 Environment & Secrets

- [ ] `.env` listed in `.gitignore` (both `client/` and `server/`)
- [ ] `.env.example` committed with placeholder values (no real secrets)
- [ ] No `process.env.JWT_ACCESS_SECRET`, `MONGODB_URI`, `SMTP_PASS`, etc. hardcoded in source
- [ ] Frontend only exposes `VITE_*` prefixed variables; no backend secrets in client bundle
- [ ] `NODE_ENV=production` builds do not leak debug info

### 4.2 API Validation

- [ ] All `POST`/`PUT`/`PATCH` routes validate request body with `express-validator` + Zod
- [ ] All enum fields strictly checked against allowed values
- [ ] All numeric fields range-checked (per `develop.md` Section 3.1)
- [ ] All date fields parsed to UTC start-of-day; future dates rejected
- [ ] Standard error response wrapper used on all routes (`{ success, error: { code, message, details } }`)
- [ ] No stack traces returned to client in production

### 4.3 Authentication & Authorization

- [ ] JWT middleware protects all user-data routes (`/profile`, `/activities`, `/recommendations`, `/diet`)
- [ ] JWT stored in HTTP-only cookie (not localStorage)
- [ ] Access token 15 min expiry; refresh token 7 day expiry
- [ ] Passwords hashed with bcryptjs, salt rounds ≥ 12
- [ ] Password policy enforced client + server
- [ ] Failed login rate-limited (5 attempts/15 min per email/IP)
- [ ] Email verification required before dashboard access
- [ ] Users can only access their own data (userId match in controller)

### 4.4 CORS & Headers

- [ ] CORS configured with `origin: process.env.CLIENT_URL`, `credentials: true`
- [ ] No wildcard `*` origin in production
- [ ] Security headers set (X-Content-Type-Options, X-Frame-Options, etc.)

### 4.5 Code Quality

- [ ] TypeScript compiles with `tsc --noEmit` (zero errors)
- [ ] ESLint passes with zero warnings
- [ ] Prettier formatting applied
- [ ] No `console.log`, `console.error`, or `debugger` statements in committed code
- [ ] No `any` types; explicit interfaces/types used
- [ ] Async handlers wrapped with `asyncHandler` utility
- [ ] Shared Zod schemas used on both client and server (where applicable)

### 4.6 Database

- [ ] Unique compound index on `ActivityLog` (user + date)
- [ ] Unique index on `User.email`
- [ ] Mongoose timestamps enabled (`createdAt`, `updatedAt`)
- [ ] Connection handles disconnect/reconnect gracefully

---

## 5. Local Deployment Verification

### 5.1 Prerequisites

- Node.js 20.x LTS installed
- MongoDB running locally (or Atlas connection string ready)
- VS Code with ESLint, Prettier, TypeScript extensions

### 5.2 Backend Setup & Run

```powershell
# From server/ directory
cd server
npm install
cp .env.example .env
# Edit .env with local MongoDB URI and JWT secrets
npm run dev
```

**Expected output:**
- `Server running on port 5000`
- `MongoDB connected`
- No `ENOTFOUND`, `MongooseServerSelectionError`, or JWT secret errors

**Verification endpoints:**
```powershell
GET http://localhost:5000/api/v1/auth/me
# 401 (no token) — expected, confirms route is protected
POST http://localhost:5000/api/v1/auth/register
# 201 with { user, token }
```

### 5.3 Frontend Setup & Run

```powershell
# From client/ directory
cd client
npm install
cp .env.example .env
# Verify VITE_API_BASE_URL=http://localhost:5000/api/v1
npm run dev
```

**Expected output:**
- `VITE ready in X ms`
- `Local: http://localhost:5173/`
- No Vite build errors or TypeScript overlay errors

### 5.4 End-to-End Smoke Test

1. Open `http://localhost:5173` in browser
2. Register → verify email (check mock/smtp) → login
3. Complete profile setup → redirected to `/dashboard`
4. Log an activity → verify entry saved and upserts on same date
5. Check dashboard KPI cards and weekly chart render
6. Check Diet & Macros page shows macro bars + meal cards
7. Open DevTools → Network tab → confirm API calls return 200/201
8. Open DevTools → Console tab → confirm zero errors/warnings
9. Resize browser from 320px to 1920px → layout adapts, no horizontal scroll
10. Toggle dark/light mode → colors switch, preference persists on refresh

### 5.5 VS Code-Specific Checks

- [ ] TypeScript server shows no red squiggles in `client/src/` or `server/src/`
- [ ] ESLint extension reports no problems panel
- [ ] Debugger can attach to `npm run dev` (both client and server)
- [ ] IntelliSense resolves imports from `package.json` dependencies

### 5.6 Zero-Error Criteria

Before marking Phase complete, confirm:
- [ ] `npm run lint` passes in both `client/` and `server/`
- [ ] `npx tsc --noEmit` passes in both directories
- [ ] `npm run dev` starts both frontend and backend with zero crashes
- [ ] Browser console is clean during smoke test
- [ ] All functional test cases (Section 1) pass
- [ ] All edge cases (Section 2) handled gracefully

---