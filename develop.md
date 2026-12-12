# Fitness & Nutrition Tracker — Technical Implementation Guide

**Status:** Draft (v1)
**Owner:** Staff Full-Stack Engineering
**Based on:** `requirement.md` (PRD v1), `ui-ux.md` (UI/UX v1), `planner.md` (Execution Plan v1)

---

## 1. Coding Standards & Conventions

### 1.1 Language & Tooling

| Layer | Language | Linter | Formatter | Config |
|-------|----------|--------|-----------|--------|
| Client | TypeScript (React) | ESLint (TypeScript-ESLint) | Prettier | `client/eslint.config.js`, `client/prettier.config.js` |
| Server | TypeScript (Node/Express) | ESLint | Prettier | `server/eslint.config.js`, `server/prettier.config.js` |

- All source files must be `.ts` or `.tsx`. No plain `.js` in `src/`.
- Run `npm run lint` and `npm run format` before committing.
- Husky pre-commit hook runs `lint-staged` on staged files.

### 1.2 Component Rules (Client)

| Rule | Requirement |
|------|-------------|
| **Single responsibility** | One component per file, max ~200 lines. Extract sub-components when exceeded. |
| **File naming** | PascalCase for components (`KPICard.tsx`), camelCase for hooks (`useAuth.ts`), kebab-case for utilities (`date-utils.ts`). |
| **Folder colocation** | Keep component styles, types, and tests next to the component (e.g., `components/KPICard/`). |
| **No business logic in UI** | Components receive data via props; calculations live in `lib/calculations.ts` or server services. |
| **Props typing** | Every component props interface exported; no `any`. |
| **Event handlers** | Named `handle<Event>` (e.g., `handleSubmit`, `handleChange`). |

**Component template:**
```tsx
import { type FC, useCallback } from 'react';
import { cn } from '@/lib/utils';
import { KPICardProps } from './KPICard.types';

export const KPICard: FC<KPICardProps> = ({ value, label, trend }) => {
  const handleClick = useCallback(() => {}, []);
  return (
    <div className={cn('rounded-md p-4 shadow-sm', 'dark:bg-slate-800')} onClick={handleClick}>
      <span className="text-metric font-mono font-bold">{value}</span>
      <span className="text-sm text-text-secondary">{label}</span>
      {trend && <span className="text-xs">{trend}</span>}
    </div>
  );
};
```

### 1.3 Async/Await Error Handling (Server)

- All route handlers wrapped with `asyncHandler` (`server/src/utils/asyncHandler.ts`).
- Never use `.then()` chains; use `async/await` exclusively.
- Errors thrown inside handlers propagate to centralized `errorHandler` middleware.
- Standard error shape:
```ts
{ success: false, error: { code: 'VALIDATION_ERROR', message: '...', details?: any } }
```
- Client catches Axios errors and maps to toast via `useToasts` store.

### 1.4 Environment Variables

**Never hardcode secrets.** Use `.env` files (gitignored) + `.env.example` (committed, no real values).

`client/.env.example`:
```
VITE_API_BASE_URL=http://localhost:5000/api/v1
VITE_APP_NAME=FitnessTracker
```

`server/.env.example`:
```
PORT=5000
NODE_ENV=development
SUPABASE_URL=https://your-project-ref.supabase.co
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
SUPABASE_ANON_KEY=your-anon-key
JWT_ACCESS_SECRET=replace-with-strong-secret-min-32-chars
JWT_REFRESH_SECRET=replace-with-strong-refresh-secret-min-32-chars
JWT_ACCESS_EXPIRY=15m
JWT_REFRESH_EXPIRY=7d
BCRYPT_SALT_ROUNDS=12
CLIENT_URL=http://localhost:5173
EMAIL_FROM=noreply@fitnesstracker.local
SMTP_HOST=
SMTP_PORT=
SMTP_USER=
SMTP_PASS=
```

Access via validated config module (`server/src/config/env.ts`) using `zod` schema; crash on missing required vars at startup.

### 1.5 REST Status Codes

| Code | Usage |
|------|-------|
| `200` | Successful GET/PUT/PATCH |
| `201` | Successful POST (resource created) |
| `204` | Successful DELETE (no content) |
| `400` | Validation error / malformed request |
| `401` | Missing or invalid authentication |
| `403` | Authenticated but not authorized |
| `404` | Resource not found |
| `409` | Conflict (e.g., duplicate email, activity already exists for date) |
| `429` | Rate limit exceeded |
| `500` | Server error (unhandled) |

All responses follow the standard wrapper from `planner.md` Section 4.6.

---

## 2. Exact Mathematical Formulas (Core Engine Logic)

### 2.1 Calorie Burn Formula (MET-Based)

Estimated calories burned per activity:
```
caloriesBurned = MET × weight(kg) × duration(hours)
```

Intensity-adjusted MET table:

| Activity | Low MET | Medium MET | High MET | Notes |
|----------|---------|------------|----------|-------|
| Walking | 2.8 | 3.5 | 5.0 | Pace-dependent |
| Running | 7.0 | 9.8 | 12.0 | Speed-dependent |
| Cycling | 4.0 | 7.5 | 10.0 | Stationary/road |
| Weightlifting | 3.0 | 5.0 | 6.0 | Resistance training |
| Yoga | 2.5 | 3.0 | 4.0 | Hatha/Vinyasa |
| HIIT | 8.0 | 10.0 | 12.0 | Interval-based |

**Intensity factor multiplier:**
- Low: `× 0.9`
- Medium: `× 1.0`
- High: `× 1.1`

**Implementation (client `lib/calculations.ts`):**
```ts
const MET_TABLE: Record<string, { low: number; medium: number; high: number }> = {
  walking: { low: 2.8, medium: 3.5, high: 5.0 },
  running: { low: 7.0, medium: 9.8, high: 12.0 },
  cycling: { low: 4.0, medium: 7.5, high: 10.0 },
  weightlifting: { low: 3.0, medium: 5.0, high: 6.0 },
  yoga: { low: 2.5, medium: 3.0, high: 4.0 },
  hiit: { low: 8.0, medium: 10.0, high: 12.0 },
  other: { low: 3.0, medium: 4.0, high: 5.0 },
};

export function estimateCaloriesBurned({
  workoutType,
  intensity,
  durationMinutes,
  weightKg,
}: {
  workoutType: string;
  intensity: 'low' | 'medium' | 'high' | number;
  durationMinutes: number;
  weightKg: number;
}): number {
  const metEntry = MET_TABLE[workoutType.toLowerCase()] ?? MET_TABLE.other;
  let met: number;
  if (typeof intensity === 'number') {
    met = metEntry.low + ((intensity - 1) / 9) * (metEntry.high - metEntry.low);
  } else {
    met = metEntry[intensity];
  }
  const intensityFactor = intensity === 'low' ? 0.9 : intensity === 'high' ? 1.1 : 1.0;
  const durationHours = durationMinutes / 60;
  return Math.round(met * weightKg * durationHours * intensityFactor);
}
```

### 2.2 BMR & TDEE Calculation

**Mifflin-St Jeor BMR:**
- Men: `BMR = 10 × weight(kg) + 6.25 × height(cm) − 5 × age(y) + 5`
- Women: `BMR = 10 × weight(kg) + 6.25 × height(cm) − 5 × age(y) − 161`
- Other / Prefer not to say: average of male and female results

**TDEE Activity Multipliers:**
| Level | Multiplier |
|-------|------------|
| Sedentary | 1.2 |
| Lightly Active | 1.375 |
| Moderately Active | 1.55 |
| Very Active | 1.725 |
| Extra Active | 1.9 |

`TDEE = BMR × activityMultiplier`

**Goal-Based Calorie Target:**
- Fat Loss: `TDEE − 500`, floor `BMR + 200`
- Muscle Gain: `TDEE + 300`, ceiling `TDEE + 500`
- Maintenance: `TDEE`
- Endurance: `TDEE + 200 to 400` scaled by training volume

**Macronutrient Split (grams):**
- Protein: `1.6–2.2 g/kg` body weight (2.2 for Muscle Gain, 1.6 for Fat Loss/Maintenance)
- Fats: `0.8–1.2 g/kg` body weight
- Carbs: `(calorieTarget − (protein × 4 + fats × 9)) / 4`

Tolerance: protein + fat + carb calories must sum within ±5% of calorie target.

**Implementation (server `services/dietEngine.ts`):**
```ts
export function calculateBMR({ weightKg, heightCm, ageY, gender }): number {
  const male = 10 * weightKg + 6.25 * heightCm - 5 * ageY + 5;
  const female = 10 * weightKg + 6.25 * heightCm - 5 * ageY - 161;
  switch (gender) {
    case 'male': return male;
    case 'female': return female;
    default: return (male + female) / 2;
  }
}

export function calculateTDEE(bmr, activityLevel): number {
  const multipliers = { sedentary: 1.2, lightly_active: 1.375, moderately_active: 1.55, very_active: 1.725, extra_active: 1.9 };
  return bmr * multipliers[activityLevel];
}

export function calculateCalorieTarget(tdee, goal): number {
  switch (goal) {
    case 'fat_loss': return Math.max(tdee - 500, bmr + 200);
    case 'muscle_gain': return Math.min(tdee + 300, tdee + 500);
    case 'endurance': return tdee + 300; // midpoint of 200-400
    default: return tdee;
  }
}
```

### 2.3 Adaptive Recommendation Algorithm

**Inputs:** Last 7 days of `ActivityLog`, user `Profile`.

**Rules (evaluated in order):**

```ts
export function generateRecommendation(logs, profile): Recommendation {
  const recent = logs.slice(-7);
  const avgIntensity = averageIntensity(recent);
  const consecutiveHigh = countConsecutiveHighIntensity(recent);
  const avgRestingHR = averageRestingHR(recent);
  const baselineHR = profile.baselineRestingHR ?? 70;
  const cardioDays = countCardioDays(recent);
  const totalDuration = sumDuration(recent);

  // 1. Active Recovery: elevated recovery or overtraining
  if (avgRestingHR > baselineHR + 5 || consecutiveHigh >= 3) {
    return {
      category: 'active_recovery',
      workoutType: 'yoga',
      targetDuration: 30,
      targetIntensity: 'low',
      stepTarget: 5000,
      rationale: 'Elevated resting heart rate or consecutive high-intensity days detected. Prioritize recovery.',
    };
  }

  // 2. Cardio Boost: fat loss/endurance with low cardio volume
  if ((profile.primaryGoal === 'fat_loss' || profile.primaryGoal === 'endurance') && cardioDays < 2) {
    return {
      category: 'cardio_boost',
      workoutType: 'walking',
      targetDuration: 45,
      targetIntensity: 'medium',
      stepTarget: 10000,
      rationale: 'Increase cardiovascular volume to support fat loss / endurance goal.',
    };
  }

  // 3. Progressive Overload: consistent training, good recovery
  if (avgIntensity >= 'medium' && consecutiveHigh < 3 && totalDuration >= 150) {
    return {
      category: 'progressive_overload',
      workoutType: profile.primaryGoal === 'muscle_gain' ? 'weightlifting' : 'running',
      targetDuration: Math.min(recent avgDuration * 1.1, 90),
      targetIntensity: 'high',
      stepTarget: 8000,
      rationale: 'Consistent volume with good recovery. Progressive overload recommended.',
    };
  }

  // 4. Maintenance / Deload
  return {
    category: 'maintenance',
    workoutType: 'walking',
    targetDuration: 30,
    targetIntensity: 'medium',
    stepTarget: 8000,
    rationale: 'Maintain current activity level.',
  };
}
```

**Macro Split Percentages by Goal:**

| Goal | Protein % | Carbs % | Fats % | Protein g/kg |
|------|-----------|---------|--------|--------------|
| Fat Loss | 35% | 40% | 25% | 2.2 |
| Muscle Gain | 30% | 45% | 25% | 2.2 |
| Maintenance | 25% | 50% | 25% | 1.6 |
| Endurance | 20% | 60% | 20% | 1.6 |

**Fewer than 2 logged days:** Return generic onboarding: `"Log 2+ days to unlock personalized targets."`

---

## 3. Security & Validation Rules

### 3.1 Input Sanitization

- All request bodies validated with `express-validator` + Zod schemas before controller logic.
- Sanitize strings: trim whitespace, escape HTML, reject null bytes.
- Numeric fields: range-checked per schema (age 13–100, height 90–250 cm, weight 30–300 kg, HR 30–220, SpO2 70–100, steps 0–100,000, calories 0–10,000, duration 0–1440).
- Date fields: parsed to UTC start-of-day; reject future dates beyond +1 day.
- Enum fields: strict membership check against allowed values.

### 3.2 Password Hashing (`bcryptjs`)

```ts
import bcrypt from 'bcryptjs';

export async function hashPassword(plain: string): Promise<string> {
  return bcrypt.hash(plain, Number(process.env.BCRYPT_SALT_ROUNDS ?? 12));
}

export async function comparePassword(plain: string, hash: string): Promise<boolean> {
  return bcrypt.compare(plain, hash);
}
```

- Salt rounds ≥ 12.
- Password policy enforced client + server: min 8 chars, ≥1 uppercase, ≥1 lowercase, ≥1 number, ≥1 special character.
- Never log or return plaintext passwords.

### 3.3 JWT Middleware Protection

```ts
// server/src/middleware/auth.ts
import jwt from 'jsonwebtoken';

export const authenticate = (req, res, next) => {
  const token = req.cookies.token ?? req.headers.authorization?.split(' ')[1];
  if (!token) return res.status(401).json({ success: false, error: { code: 'UNAUTHORIZED', message: 'Missing token' } });
  try {
    const decoded = jwt.verify(token, process.env.JWT_ACCESS_SECRET!) as { userId: string; email: string };
    req.user = { id: decoded.userId, email: decoded.email };
    next();
  } catch {
    res.status(401).json({ success: false, error: { code: 'INVALID_TOKEN', message: 'Invalid or expired token' } });
  }
};
```

- Access token: 15 min expiry, HTTP-only cookie.
- Refresh token: 7 day expiry, HTTP-only cookie, rotating.
- Routes protected: `/profile`, `/activities`, `/recommendations`, `/diet` — all require `authenticate`.
- Public routes: `/auth/register`, `/auth/login`, `/auth/verify-email`, `/auth/forgot-password`, `/auth/reset-password`.

### 3.4 CORS Setup

```ts
import cors from 'cors';

app.use(cors({
  origin: process.env.CLIENT_URL,
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE'],
  allowedHeaders: ['Content-Type', 'Authorization'],
}));
```

- `credentials: true` to send cookies.
- Origin restricted to `CLIENT_URL` env var; no wildcard in production.
- Preflight handled automatically.

### 3.5 Rate Limiting

- Auth routes: max 5 attempts per 15 min per email/IP.
- General API: 100 requests per 15 min per IP.

---

## 4. Execution Instructions for AI Agent

Build the application strictly phase-by-phase from `@planner.md`. Do not skip phases. Do not start Phase N until Phase N−1 is complete and verified.

### 4.1 Before Starting Each Phase

1. Read the phase checklist in `planner.md` Section 5.
2. Verify `package.json` (client and server) contains all required dependencies for that phase.
3. Run `npm install` in both `client/` and `server/` if new dependencies were added.
4. Confirm TypeScript compiles: `npx tsc --noEmit` in both directories.
5. Confirm lint passes: `npm run lint` in both directories.

### 4.2 Phase-by-Phase Execution

**Phase 1: Project Setup & Database**
- Initialize `client/` (Vite + React + TS + Tailwind) and `server/` (Express + TS + `@supabase/supabase-js`).
- Configure Tailwind with dark mode and custom tokens from `ui-ux.md` Section 2.
- Create the Supabase (PostgreSQL) project; apply `server/supabase/schema.sql` to create the `users`, `activity_logs`, and `daily_recommendations` tables; implement the repository functions in `server/src/models/` with exact schemas from `planner.md` Section 3.
- Create shared Zod validation schemas in `client/lib/validation.ts` and mirror on server.
- Verify: `npm run dev` runs both client and server concurrently; DB connection succeeds.

**Phase 2: Auth & User Profile**
- Implement JWT sign/verify, bcrypt password hashing, auth middleware.
- Build auth controllers/routes (register, login, logout, verify, forgot, reset, me).
- Build profile controller/routes (get, update, diet-targets).
- Client: Axios instance with auth interceptor, token storage in HTTP-only cookies via Axios withCredentials.
- Client: Auth pages (Login, Register, Landing), Profile setup (`/setup`), PrivateRoute guard, Zustand auth store.
- Verify: Register → login → profile setup → dashboard redirect works end-to-end.

**Phase 3: Activity & Vitals CRUD**
- Build activity controllers/routes with upsert semantics (one entry per user per date).
- Client: Activity API service, form component with Zod validation, inline error states.
- Client: Instant calorie-burn preview using MET formula (debounced 300ms).
- Client: Log Activity page (mobile full-page / desktop modal), history view.
- Verify: Field range validation enforced; duplicate-date submission upserts rather than duplicates.

**Phase 4: Recommendation & Diet Engine**
- Implement `recommendationEngine.ts` with exact if/else rules from Section 2.3.
- Implement `dietEngine.ts` with Mifflin-St Jeor BMR, TDEE, macro split from Section 2.2.
- Build recommendation and diet controllers/routes.
- Client: Diet & Macros page with macro progress bars + categorized meal cards.
- Client: Dashboard recommendation banners (next-day workout, today's diet target).
- Verify: BMR/TDEE within ±5% of formula; macro grams sum within ±5% of calorie target.

**Phase 5: Dashboard UI & Charts**
- Client: Dashboard page with KPI cards, recommendation banners, WeeklyActivityChart (Recharts).
- Client: Analytics page (daily/weekly/monthly toggle, step streak, goal completion %).
- Client: Empty states, loading skeletons, toast notifications per `ui-ux.md` Section 5.
- Client: Profile settings, dark/light mode persistence, bottom nav (mobile) + sidebar (desktop).
- Offline: IndexedDB queue for offline action retry.
- Verify: All 8 UI/UX acceptance criteria (`ui-ux.md` Section 8); Lighthouse ≥ 90; above-the-fold < 3s on 4G.

### 4.3 Dependency Matching Rule

Before writing any import statement, confirm the package exists in the corresponding `package.json`:

| Import | Package | Location |
|--------|---------|----------|
| `react`, `react-dom` | react, react-dom | client |
| `lucide-react` | lucide-react | client |
| `recharts` | recharts | client |
| `zustand` | zustand | client |
| `@tanstack/react-query` | @tanstack/react-query | client |
| `react-hook-form` | react-hook-form | client |
| `zod` | zod | client + server |
| `axios` | axios | client |
| `express` | express | server |
| `@supabase/supabase-js` | @supabase/supabase-js | server |
| `jsonwebtoken` | jsonwebtoken | server |
| `bcryptjs` | bcryptjs | server |
| `cors` | cors | server |
| `dotenv` | dotenv | server |
| `express-validator` | express-validator | server |
| `winston` | winston | server |

If a package is missing, add it to `package.json` and run `npm install` before importing.

### 4.4 Verification Checklist (End of Each Phase)

- [ ] TypeScript compiles with no errors (`tsc --noEmit`)
- [ ] ESLint passes with no warnings
- [ ] All new endpoints tested (Postman or automated tests)
- [ ] Responsive breakpoints verified (320px–1920px)
- [ ] Dark/light mode verified on all new screens
- [ ] WCAG 2.1 AA contrast on new components
- [ ] Phase checkboxes in `planner.md` marked complete

---