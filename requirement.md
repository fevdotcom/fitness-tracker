# Fitness & Nutrition Tracker Web Application — Product Requirements Document

**Status:** Draft (v1)
**Owner:** Product Management & Architecture
**Target Platform:** Responsive web application (mobile-first)

---

## 1. Project Overview & Objectives

### 1.1 Problem Statement
Users lack a unified web platform to log daily physical activities, track biometric health metrics, and receive dynamic, personalized workout and diet recommendations aligned with their fitness goals. Existing tools typically fragment activity logging, nutrition tracking, and analytics across multiple apps without goal-aware, rules-based recommendations.

### 1.2 Objectives
- Provide a single web platform where users can log daily workouts, step counts, calories burnt, heart rate, and SpO2 levels.
- Enable biometric/health metric tracking over time with trend visibility.
- Deliver dynamic workout recommendations (progressive overload, active recovery, cardio boost) based on recent volume, intensity, and recovery metrics.
- Deliver personalized diet plans with BMR/TDEE-based calorie targets, macro breakdowns (Protein/Carbs/Fats in grams), and meal ideas (vegetarian and non-vegetarian Indian/global options).
- Surface daily, weekly, and monthly analytics of calories burned vs. intake, step streaks, and goal completion percentage.

### 1.3 Success Metrics (v1)
- 100% of registered users can complete profile setup including fitness goal selection.
- Users can log a daily activity entry in under 60 seconds.
- Recommendation engine returns a valid next-day workout target for 100% of logged days with sufficient history.
- Diet engine calculates macros within ±5% of Mifflin-St Jeor / TDEE formula outputs.
- Dashboard renders trend summaries for day/week/month views with zero JavaScript errors.
- Application loads above-the-fold content in under 3 seconds on 4G/mobile networks.

---

## 2. User Roles & Authentication

### 2.1 User Roles

| Role | Description | Permissions |
|------|-------------|-------------|
| **Registered User** | Authenticated individual tracking their own fitness & nutrition | Create/read/update/delete own profile, activity logs, diet logs, and view own analytics/recommendations |
| **Guest** | Unauthenticated visitor | View public landing page; cannot log data or access dashboards |

### 2.2 Authentication Requirements

#### 2.2.1 User Registration
- Users register with email address and password.
- Email must be unique and verified via confirmation link (or OTP) before full access.
- Password policy: minimum 8 characters, at least one uppercase, one lowercase, one number, one special character.

**Acceptance Criteria:**
- [ ] Registration form accepts email and password input.
- [ ] Duplicate email registration is rejected with a clear error message.
- [ ] Invalid email format is rejected with client-side and server-side validation.
- [ ] Password strength requirements are enforced and displayed to the user.
- [ ] Email verification step is required before profile setup and data logging are unlocked.
- [ ] Successful registration redirects to profile setup flow.

#### 2.2.2 User Login
- Users log in with registered email and password.
- "Remember me" option maintains session across browser restarts.
- Failed login attempts are rate-limited (max 5 attempts per 15 minutes per email/IP).
- Password reset flow via email is available.

**Acceptance Criteria:**
- [ ] Login form authenticates valid credentials and issues a secure session token (JWT or HTTP-only cookie).
- [ ] Invalid credentials return a generic error message (no account enumeration).
- [ ] Session expires after inactivity (configurable, default 24 hours).
- [ ] "Remember me" persists authentication token securely.
- [ ] Password reset email is sent with a time-limited, single-use token.

#### 2.2.3 Profile Setup
After first login, users complete a one-time profile:
- Age (years), Gender (Male/Female/Other/Prefer not to say), Height (cm), Weight (kg)
- Activity level: Sedentary, Lightly Active, Moderately Active, Very Active, Extra Active
- Primary goal: Fat Loss, Muscle Gain, Maintenance, Endurance
- Optional: target weight, target date, dietary preference (Vegetarian / Non-Vegetarian / Both)

**Acceptance Criteria:**
- [ ] All profile fields are captured with type-appropriate inputs (numeric ranges enforced).
- [ ] Age must be between 13 and 100.
- [ ] Height must be between 90 cm and 250 cm.
- [ ] Weight must be between 30 kg and 300 kg.
- [ ] Goal selection is one of the four enumerated values.
- [ ] Profile can be edited later; historical BMR/TDEE recalculates on profile update.
- [ ] Incomplete profile blocks access to dashboard and recommendation modules until completed.

---

## 3. Core Functional Modules

### 3.1 Daily Activity & Health Logger

Users log daily entries capturing:
- Workout type (e.g., Strength, Cardio, HIIT, Yoga, Walking, Sports, Rest)
- Duration (minutes)
- Intensity (Low / Medium / High) or RPE (1–10)
- Daily step count
- Calories burnt (estimated or device-input)
- Resting heart rate (bpm)
- SpO2 level (%)

**Acceptance Criteria:**
- [ ] Logger presents a single daily entry form for the current date (default) or a selected past date.
- [ ] Workout type is selected from a predefined dropdown with optional free-text "Other."
- [ ] Duration accepts numeric input in minutes (0–1440).
- [ ] Intensity accepts Low/Medium/High or numeric RPE 1–10.
- [ ] Step count accepts non-negative integers (0–100,000).
- [ ] Calories burnt accepts non-negative numbers (0–10,000 kcal).
- [ ] Heart rate accepts 30–220 bpm; SpO2 accepts 70–100%.
- [ ] Only one activity entry is allowed per user per calendar date (upsert semantics).
- [ ] Entry is timestamped with user timezone and stored persistently.
- [ ] Validation errors display inline and prevent submission until resolved.
- [ ] Logged entries are retrievable by date range for analytics.

### 3.2 Performance Recommendation Engine

A rules-based engine analyzes the user's recent activity history (default: last 7 days) and generates a next-day workout recommendation:

**Inputs:**
- Recent workout volume (total duration, frequency)
- Recent average intensity/RPE
- Recent heart rate trends and SpO2 readings
- Step count trend
- Rest days in the lookback window
- User profile: primary goal, activity level

**Recommendation categories:**
1. **Progressive Overload** — increase duration/intensity vs. recent average (for Muscle Gain/Endurance with consistent training and good recovery).
2. **Active Recovery** — low-intensity activity, yoga, or walk (after high-intensity consecutive days or elevated resting heart rate).
3. **Cardio Boost** — add cardio duration or step target (for Fat Loss/Endurance or low recent cardio volume).
4. **Maintenance / Maintenance deload** — maintain current volume (for Maintenance goal or mixed signals).

**Output:**
- Suggested workout type, target duration, target intensity, optional step target, and rationale text.

**Acceptance Criteria:**
- [ ] Engine runs on-demand when the user opens the recommendation module or after a new activity log is saved.
- [ ] With fewer than 2 logged days in the lookback window, engine returns a generic onboarding recommendation ("Log 2+ days to unlock personalized targets").
- [ ] Progressive overload is recommended only when recent average intensity ≥ Medium and no consecutive high-intensity days exceed 3.
- [ ] Active recovery is recommended when resting heart rate is elevated >5 bpm vs. baseline OR 3+ consecutive high-intensity days logged.
- [ ] Cardio boost is recommended for Fat Loss/Endurance goals when recent cardio days < 2 in 7 days.
- [ ] Each recommendation includes a short, user-readable rationale.
- [ ] Recommendations are stored with a timestamp and can be accepted, dismissed, or overridden by the user.
- [ ] Rules are configurable via a rules engine (no code change required to adjust thresholds).

### 3.3 Personalized Diet & Macro Engine

Calculates daily nutrition targets based on the user profile and goal.

**Calculations:**
1. **BMR** — Mifflin-St Jeor equation:
   - Men: BMR = 10 × weight(kg) + 6.25 × height(cm) − 5 × age(y) + 5
   - Women: BMR = 10 × weight(kg) + 6.25 × height(cm) − 5 × age(y) − 161
   - Other/Prefer not to say: average of male and female formulas
2. **TDEE** — BMR × activity multiplier:
   - Sedentary: 1.2; Lightly Active: 1.375; Moderately Active: 1.55; Very Active: 1.725; Extra Active: 1.9
3. **Calorie adjustment** based on primary goal:
   - Fat Loss: TDEE − 500 kcal (floor: BMR + 200 kcal)
   - Muscle Gain: TDEE + 300 kcal (ceiling: TDEE + 500 kcal)
   - Maintenance: TDEE
   - Endurance: TDEE + 200–400 kcal scaled by training volume
4. **Macronutrient split** (grams):
   - Protein: 1.6–2.2 g/kg body weight (goal-dependent; higher for Muscle Gain)
   - Fats: 0.8–1.2 g/kg body weight (remainder after protein)
   - Carbs: remaining calories / 4 kcal per gram
5. **Meal suggestions** — balanced meal ideas for breakfast, lunch, dinner, and snacks, tagged Vegetarian / Non-Vegetarian, with Indian and global options, approximate macros, and preparation time.

**Acceptance Criteria:**
- [ ] BMR is calculated using Mifflin-St Jeor with gender-specific constants.
- [ ] TDEE applies the correct activity multiplier from the user profile.
- [ ] Calorie target adjusts per goal rules with floor/ceiling guards.
- [ ] Protein target is within 1.6–2.2 g/kg range and scales with goal.
- [ ] Fat and carb targets sum (with protein) to the daily calorie target within ±5% rounding tolerance.
- [ ] Macro targets are displayed in grams and as % of total calories.
- [ ] Meal suggestions include at least 4 vegetarian and 4 non-vegetarian options (mix of Indian and global cuisine).
- [ ] Each meal suggestion includes name, cuisine type, dietary tag, approximate macros, and prep time.
- [ ] Users can log actual food intake (meal name, calories, macros) per day; actual vs. target is comparabledashboard.
- [ ] Engine recalculates targets automatically when profile (weight/goal/activity) is updated.

### 3.4 Analytics & Progress Dashboard

**Views:** Daily, Weekly, Monthly

**Metrics:**
- Calories burned (from activity logs) vs. calories intake (from food logs)
- Net calorie balance
- Step count and step streaks (consecutive days meeting daily step goal, default 8,000 steps)
- Workout frequency and total duration
- Average heart rate and SpO2 trends
- Weight trend (if weight logs are added)
- Goal completion percentage (days on-target for calories/macros/steps vs. total days in period)

**Acceptance Criteria:**
- [ ] Dashboard defaults to the current day view with weekly and monthly toggle options.
- [ ] Charts render calories burned vs. intake as a grouped bar or line chart per selected period.
- [ ] Step streak is calculated as consecutive days meeting the daily step goal; streak resets on a missed day.
- [ ] Goal completion percentage = (days meeting all primary targets ÷ total days in period) × 100.
- [ ] Weekly view aggregates the last 7 days; monthly view aggregates the last 30 days.
- [ ] Empty states display guidance ("No data yet — start logging your first activity").
- [ ] Data can be filtered by date range.
- [ ] All charts are responsive and legible on mobile breakpoints.

---

## 4. Non-Functional Requirements

| Category | Requirement | Acceptance Criteria |
|----------|-------------|---------------------|
| **Design / Responsiveness** | Mobile-first responsive design | Layout adapts to 320px–1920px viewports; touch targets ≥ 44px; no horizontal scroll on mobile |
| **Performance** | Fast load times | Above-the-fold content < 3s on 4G; Lighthouse performance score ≥ 90 |
| **Input Validation** | Client + server-side validation | All forms validate types, ranges, and required fields; malformed inputs rejected with clear messages |
| **Persistent Storage** | Durable user data | All profile, activity, diet, and recommendation data persisted in a relational database; survives browser refresh and device change |
| **Security** | Authentication & authorization | Passwords hashed (bcrypt/argon2); JWT/HTTP-only cookies; routes protected by auth middleware; users access only own data |
| **Accessibility** | WCAG 2.1 AA | Semantic HTML, ARIA labels, color contrast ≥ 4.5:1, keyboard navigable |
| **Browser Support** | Modern evergreen browsers | Chrome, Edge, Safari, Firefox (last 2 versions) |
| **Data Retention** | v1 retention | User data retained indefinitely until account deletion; export available (CSV/JSON) |

---

## 5. Out of Scope (v1)

The following features are explicitly excluded from v1 and may be considered for v2+:

- **Wearable Bluetooth hardware syncing** — no direct integration with fitness bands, smartwatches, or heart-rate monitors; all metrics are manually entered.
- **Third-party payment gateways** — no subscriptions, in-app purchases, or paid tiers in v1; application is free to use.
- **Social features** — no friend connections, leaderboards, sharing, or community feeds.
- **AI/ML-based recommendations** — recommendations are rules-based only, not machine-learning models.
- **Barcode scanning / food database integration** — food logging is manual entry only.
- **Weight progress photo uploads** — no media uploads in v1.
- **Admin dashboard / multi-tenancy** — single-tenant application with no admin role in v1.
- **Mobile native applications (iOS/Android)** — web application only; mobile web via responsive design.
- **Offline mode / PWA** — requires an active internet connection.

---

## 6. Assumptions & Dependencies

- Users have a modern web browser and internet access.
- Backend API and database are hosted; frontend is a SPA or SSR web application.
- Timezone handling uses the user's browser timezone or a stored preference.
- Email delivery service is available for verification and password reset.
- All biometric inputs are self-reported; no medical-grade accuracy is claimed.
