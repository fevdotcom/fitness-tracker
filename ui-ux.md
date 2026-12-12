# Fitness & Nutrition Tracker — UI/UX Specification

**Status:** Draft (v1)
**Owner:** UX Design
**Target Platform:** Responsive web application (mobile-first)
**Based on:** `requirement.md` — Product Requirements Document v1

---

## 1. Design Philosophy & Aesthetic

### 1.1 Core Principles

| Principle | Description |
|-----------|-------------|
| **Energetic minimalism** | Bold accent colors against neutral dark/light backgrounds; every element has a purpose, zero decorative clutter. |
| **Health-tech credibility** | Clean typography, precise data visualization, high contrast, medical-grade readability (WCAG 2.1 AA). |
| **Mobile-first, responsive** | Designed for 320px–1920px viewports; touch targets ≥ 44px; no horizontal scroll on mobile. |
| **Dark/Light mode friendly** | Native system preference toggle with manual override; all colors defined as semantic tokens. |
| **Instant feedback** | Validation states, calorie-burn previews, toasts, and skeletons respond in < 100ms. |

### 1.2 Visual Tone

- **Motivational, not clinical**: Rounded corners (12–16px), subtle gradients on accent elements, generous whitespace.
- **Data-forward**: KPI cards front-and-center; charts use brand colors with clear legends; numbers are legible at a glance.
- **Action-oriented**: Primary CTAs use high-contrast accent color; secondary actions are outline or ghost buttons.

---

## 2. Color Palette & Typography

### 2.1 Semantic Color Tokens (Exact Hex Codes)

| Token | Light Mode | Dark Mode | Usage |
|-------|------------|-----------|-------|
| `--color-primary` | `#06B6D4` (Cyan 500) | `#22D3EE` (Cyan 400) | Primary CTAs, active nav links, focus rings |
| `--color-secondary` | `#14B8A6` (Teal 500) | `#0D9488` (Teal 600) | Secondary actions, secondary nav items |
| `--color-accent` | `#F43F5E` (Rose 500) | `#FB7185` (Rose 400) | Alerts, destructive actions, urgent notifications |
| `--color-background` | `#FFFFFF` | `#0F172A` (Slate 900) | App body background |
| `--color-surface` | `#F8FAFC` (Slate 50) | `#1E293B` (Slate 800) | Cards, modals, dropdowns |
| `--color-surface-hover` | `#F1F5F9` (Slate 100) | `#334155` (Slate 700) | Hovered cards, active states |
| `--color-success` | `#10B981` (Emerald 500) | `#34D399` (Emerald 400) | Goal met, positive trends, confirmations |
| `--color-warning` | `#F59E0B` (Amber 500) | `#FBBF24` (Amber 400) | Caution, near-target, incomplete data |
| `--color-error` | `#EF4444` (Red 500) | `#F87171` (Red 400) | Validation errors, destructive confirmations |
| `--color-text-primary` | `#0F172A` (Slate 900) | `#F8FAFC` (Slate 50) | Headings, primary body text |
| `--color-text-secondary` | `#475569` (Slate 600) | `#94A3B8` (Slate 400) | Captions, helper text, secondary labels |
| `--color-text-muted` | `#94A3B8` (Slate 400) | `#475569` (Slate 600) | Placeholders, disabled text |
| `--color-border` | `#E2E8F0` (Slate 200) | `#334155` (Slate 700) | Input borders, dividers, card borders |
| `--color-focus-ring` | `rgba(6, 182, 212, 0.4)` | `rgba(34, 211, 238, 0.4)` | Keyboard focus indicators |

### 2.2 Typography

#### 2.2.1 Font Pairings

| Role | Font Family | Fallback | Weight |
|------|-------------|----------|--------|
| Headings / Display | **Inter** | system-ui, -apple-system, sans-serif | 600–700 |
| Body / UI text | **Inter** | system-ui, -apple-system, sans-serif | 400–500 |
| Monospace (numbers, metrics) | **JetBrains Mono** | ui-monospace, SFMono-Regular, monospace | 400–500 |
| Accent / Badges | **Inter** | system-ui, -apple-system, sans-serif | 600 |

Google Fonts import: `https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap`

#### 2.2.2 Type Scale & Sizing Hierarchy

| Token | Size | Line Height | Weight | Usage |
|-------|------|-------------|--------|-------|
| `--text-display` | 2.5rem (40px) | 1.2 | 700 | Page hero headings |
| `--text-h1` | 1.875rem (30px) | 1.25 | 700 | Main section headings |
| `--text-h2` | 1.5rem (24px) | 1.33 | 600 | Subsection headings |
| `--text-h3` | 1.25rem (20px) | 1.4 | 600 | Card titles, modal headings |
| `--text-lg` | 1.125rem (18px) | 1.5 | 500 | Lead body text |
| `--text-base` | 1rem (16px) | 1.5 | 400 | Standard body text |
| `--text-sm` | 0.875rem (14px) | 1.5 | 400 | Captions, labels |
| `--text-xs` | 0.75rem (12px) | 1.4 | 400 | Fine print, timestamps |
| `--text-metric` | 1.5rem (24px) | 1.1 | 700 | Big metric numbers in KPI cards |

#### 2.2.3 Spacing Scale

| Token | Value | Usage |
|-------|-------|-------|
| `--space-1` | 0.25rem (4px) | Tight internal padding |
| `--space-2` | 0.5rem (8px) | Small gaps, icon padding |
| `--space-3` | 0.75rem (12px) | Default component gap |
| `--space-4` | 1rem (16px) | Card padding, section spacing |
| `--space-5` | 1.25rem (20px) | Modal padding, page padding |
| `--space-6` | 1.5rem (24px) | Large section gaps |
| `--space-8` | 2rem (32px) | Page margins, hero spacing |

#### 2.2.4 Border Radius & Shadows

| Token | Value | Usage |
|-------|-------|-------|
| `--radius-sm` | 6px | Buttons, badges, small pills |
| `--radius-md` | 12px | Cards, modals, inputs |
| `--radius-lg` | 16px | Hero sections, large containers |
| `--shadow-sm` | 0 1px 2px 0 rgb(0 0 0 / 0.05) | Subtle card elevation |
| `--shadow-md` | 0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1) | Hovered cards, dropdowns |
| `--shadow-lg` | 0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1) | Modals, overlays |

---

## 3. Information Architecture & Sitemap

### 3.1 Navigation Structure

#### Desktop (Sidebar Layout)

```
┌─────────────────────┬─────────────────────────────────────┐
│   LOGO              │                                       │
│   FitTrack          │  [Dashboard — current]              │
│                     │                                       │
│   ── Navigation ──  │  [Log Activity]                     │
│   • Dashboard       │                                       │
│   • Log Activity    │  [Main Content Area]                │
│   • Diet & Macros   │                                       │
│   • Analytics       │                                       │
│   • Profile         │                                       │
│                     │                                       │
│   ── Settings ──    │                                       │
│   • Theme Toggle    │                                       │
│   • Profile Settings│                                       │
│   • Sign Out        │                                       │
└─────────────────────┴─────────────────────────────────────┘
```

- **Sidebar**: Fixed left rail, 260px wide, collapsible to 72px icon-only on smaller desktop breakpoints (< 1024px).
- **Top bar**: User avatar, theme toggle, notifications bell, search.
- **Active state**: Primary color left border + tinted background on active nav item.

#### Mobile (Bottom Navigation)

```
┌─────────────────────────────────────────────────────────┐
│  [Header: Dashboard / profile avatar / menu]            │
│                                                         │
│  [Main Content Area — scrollable]                       │
│                                                         │
├─────────────────────────────────────────────────────────┤
│  [Dashboard] [Log] [Diet] [Analytics] [Profile]         │
│     (icon + label, active tinted)                       │
└─────────────────────────────────────────────────────────┘
```

- **Bottom nav**: 5 items, fixed at bottom, 64px height, active item uses primary color + filled icon; inactive items use text-muted.
- **Floating Action Button (FAB)**: + Log Entry, anchored above bottom nav on Log Activity screen, centered-x.
- **Hamburger menu** (top-left): Opens drawer with Settings, Theme, Profile, Sign Out.

### 3.2 Sitemap (Page Hierarchy)

```
Landing Page (Guest)
  └─ Login / Register (Auth)
       └─ Profile Setup (First-time, blocked until complete)
            └─ App Shell (Authenticated)
                 ├─ Dashboard (Home)
                 │   ├─ KPI Summary Cards
                 │   ├─ Recommendation Banners
                 │   └─ Weekly Activity Chart
                 ├─ Log Activity (Form + Modal)
                 │   └─ Activity & Vitals Entry
                 ├─ Diet & Macros
                 │   ├─ Macro Progress Bars
                 │   └─ Meal Cards (categorized)
                 ├─ Analytics
                 │   ├─ Daily / Weekly / Monthly toggle
                 │   ├─ Calories In vs Out chart
                 │   ├─ Step streak
                 │   └─ Goal completion %
                 └─ Profile Settings
                      ├─ Personal details
                      ├─ Fitness goal
                      ├─ Dietary preference
                      └─ Theme / Account
```

### 3.3 Route Map

| Route | Page | Auth Required | Mobile Nav |
|-------|------|---------------|------------|
| `/` | Landing (Guest) / Dashboard (Auth) | No (redirects if authed) | Yes |
| `/login` | Login | No | No |
| `/register` | Register | No | No |
| `/setup` | Profile Setup | Yes | No |
| `/dashboard` | Dashboard | Yes | Yes |
| `/log` | Log Activity | Yes | Yes |
| `/diet` | Diet & Macros | Yes | Yes |
| `/analytics` | Analytics | Yes | Yes |
| `/profile` | Profile Settings | Yes | Yes (via drawer) |

---

## 4. Screen-by-Screen Component Layouts

### 4.1 Dashboard (Home)

**Layout: Single-column, mobile-first; two-column on tablet+**

```
┌─────────────────────────────────────────────────────────────┐
│  Header: "Good morning, [Name]"  [Avatar] [Notifications]   │
├─────────────────────────────────────────────────────────────┤
│  KPI SUMMARY CARDS (scrollable horizontal on mobile)        │
│  [Steps: 8,242 / 8,000] [Calories Burned: 420 kcal]         │
│  [Active Mins: 45 / 60] [Heart Rate: 72 bpm | SpO2: 98%]    │
├─────────────────────────────────────────────────────────────┤
│  SMART RECOMMENDATION BANNER (dismissible)                  │
│  ▶ Next-Day Workout: "Active Recovery — 30 min Walk"       │
│    Rationale: Elevated resting HR + 3 high-intensity days   │
│    [Accept] [Dismiss] [View Details]                        │
│                                                             │
│  ▶ Today's Diet Target: "2,100 kcal • P: 140g C: 210g F: 70g"│
│    [View Meal Plan]                                         │
├─────────────────────────────────────────────────────────────┤
│  WEEKLY ACTIVITY CHART (interactive, responsive)            │
│  [Bar/Line chart: Steps & Calories, last 7 days]            │
│  [Tooltip on hover/tap: date, value, change %]              │
├─────────────────────────────────────────────────────────────┤
│  QUICK ACTIONS                                              │
│  [+ Log Activity] [View Diet] [View Analytics]              │
└─────────────────────────────────────────────────────────────┘
```

**Component details:**

| Component | Spec |
|-----------|------|
| **KPI Cards** | Surface background, 12px radius, md shadow, metric number large (24px, 700, monospace), label below (14px, text-secondary), micro trend chip (success/warning colored pill, 12px). |
| **Recommendation Banner** | Gradient left accent (primary→secondary), dismiss X button, rationale text, primary/secondary action buttons stacked on mobile, inline on desktop. |
| **Weekly Activity Chart** | Canvas/SVG chart, 7-day range, dual-axis (steps left, calories right), tap/hover tooltip, empty state when no data. Respects `prefers-reduced-motion`. |
| **Header** | Greeting by time of day (morning/afternoon/evening), user avatar 40px circle, bell icon with dot badge for unread toasts. |

### 4.2 Activity & Vitals Entry (Log Activity)

**Layout: Full-page form on mobile; modal overlay on desktop (triggered from Dashboard FAB or Log Activity page)**

```
┌─────────────────────────────────────────────────────────────┐
│  Log Activity              [Close X]  [Save] (primary)      │
├─────────────────────────────────────────────────────────────┤
│  Date: [2026-12-11 ▼]                                       │
│                                                             │
│  Workout Type: [Strength ▼]  [Other: ________]              │
│                                                             │
│  Duration (min): [60]      Intensity: [Medium ▼]           │
│                                                             │
│  Steps: [8,242]                                    [🔥]     │
│  Calories Burned: [420 kcal]                    ← preview   │
│                                                             │
│  Resting Heart Rate: [72] bpm                               │
│  SpO2: [98] %                                               │
│                                                             │
│  [Validation inline errors appear under each field]         │
│                                                             │
│  Instant Preview: "~420 kcal estimated for 60 min Strength" │
└─────────────────────────────────────────────────────────────┘
```

**Component details:**

| Component | Spec |
|-----------|------|
| **Quick-entry inputs** | Numeric inputs with stepper controls (+/-), unit labels inline (min, kcal, bpm, %). Workout type is a searchable dropdown with "Other" free-text option. |
| **Validation states** | Default: border-color border. Error: border-error + error text below (12px, error color). Success: border-success + checkmark icon. |
| **Instant calorie-burn preview** | Computed client-side as user types duration/intensity; shows estimated kcal with "estimated" label; updates on blur or input debounce (300ms). |
| **Save button** | Primary, full-width on mobile, disabled until form valid, shows loading spinner on submit. |
| **Close** | X button top-right; on mobile, swipe-down-to-dismiss gesture. |

### 4.3 Diet Planner View

**Layout: Macro progress header + categorized meal grid**

```
┌─────────────────────────────────────────────────────────────┐
│  Diet & Macros           [Date: 2026-12-11 ▼]              │
├─────────────────────────────────────────────────────────────┤
│  MACRO PROGRESS BARS                                        │
│  ┌─────────────────────────────────────────────────────┐    │
│  │ Protein  140g / 140g  ████████████████████ 100%   │    │
│  │ Carbs    180g / 210g  ████████████░░░░░░░░░  86%   │    │
│  │ Fats     60g / 70g    ███████████░░░░░░░░░░░░  86% │    │
│  └─────────────────────────────────────────────────────┘    │
│  Calories: 1,850 / 2,100 kcal  [Net: -250 kcal ✓]         │
├─────────────────────────────────────────────────────────────┤
│  MEALS                                                      │
│  ┌─────────┬─────────┬─────────┬─────────┐                 │
│  │ Breakfast│ Lunch   │ Dinner  │ Snacks  │                 │
│  │         │         │         │         │                 │
│  │ [Card]  │ [Card]  │ [Card]  │ [Card]  │                 │
│  │ Poha    │ Rajma   │ Grilled │ Fruit   │                 │
│  │ Veg     │ Curry   │ Chicken │ Salad   │                 │
│  │ 320 kcal│ 480 kcal│ 550 kcal│ 120 kcal│                 │
│  │ [+ Log] │ [+ Log] │ [+ Log] │ [+ Log] │                 │
│  └─────────┴─────────┴─────────┴─────────┘                 │
├─────────────────────────────────────────────────────────────┤
│  SUGGESTED MEALS (Vegetarian / Non-Veg, Indian + Global)   │
│  [Card] [Card] [Card] [Card] (scrollable horizontal)       │
│  Each: image placeholder, name, cuisine tag, macros, prep   │
│  time, [Add to Log] button                                  │
└─────────────────────────────────────────────────────────────┘
```

**Component details:**

| Component | Spec |
|-----------|------|
| **Macro Progress Bars** | Horizontal bar, filled portion color-coded (Protein: primary, Carbs: secondary, Fats: accent), text label + grams + % at right end. Bar height 8px, radius 4px. |
| **Calorie summary** | Large metric number, net balance chip (success if within ±10% of target, warning otherwise). |
| **Meal cards** | Surface background, 12px radius, sm shadow, meal name (16px, 600), cuisine tag (10px pill), macros line (12px, text-secondary), prep time icon + text, "+ Log" primary button (sm, full-width). |
| **Categorized tabs** | Breakfast / Lunch / Dinner / Snacks, horizontal scroll on mobile, sticky header on desktop. Active tab underlined in primary. |
| **Suggested meals** | Horizontal scrollable cards on mobile, grid (2–4 cols) on desktop. Each card shows thumbnail placeholder (16:9), name, dietary tag (Veg / Non-Veg chip), approx macros, prep time. |

---

## 5. UX States

### 5.1 Empty States

**First-time user — zero logs (Dashboard)**

```
┌─────────────────────────────────────────────────────────────┐
│  (Illustration: sneakers + apple, 160px, muted color)       │
│                                                             │
│  No activity logged yet                                     │
│                                                             │
│  Start your fitness journey by logging your first           │
│  activity. It takes under 60 seconds.                       │
│                                                             │
│  [+ Log Your First Activity]  (primary, full-width)         │
│                                                             │
│  [Learn about recommendations]                              │
└─────────────────────────────────────────────────────────────┐
```

**Empty analytics / chart**

```
┌─────────────────────────────────────────────────────────────┐
│  (Chart skeleton area replaced by:)                         │
│                                                             │
│  [Chart icon]                                               │
│  No data for this period                                    │
│  Log activities to see trends and progress.                 │
│                                                             │
│  [+ Log Activity]                                           │
└─────────────────────────────────────────────────────────────┘
```

**Empty state specs:**

| Element | Spec |
|---------|------|
| Illustration | 120–160px, line-art style, primary color tint (light) / secondary tint (dark), max-width 600px centered. |
| Heading | 18px, 600, text-primary. |
| Body | 14px, text-secondary, centered, max 2 lines. |
| CTA | Primary button, full-width on mobile, inline on desktop. |
| Secondary link | 12px, text-secondary, underlined on hover. |

### 5.2 Loading Skeletons

**Skeleton styling:**

| Property | Value |
|----------|-------|
| Background | `--color-surface-hover` |
| Shimmer gradient | linear-gradient(90deg, surface-hover, surface, surface-hover) |
| Animation | 1.5s ease-in-out infinite |
| Border radius | 4px (text), 8px (cards/charts), 50% (avatars) |

**Skeleton placement:**

| Screen | Skeletons shown |
|--------|-----------------|
| Dashboard | 4 KPI cards, 2 recommendation banners, chart container |
| Log Activity | Form fields (shimmer on inputs), preview text |
| Diet Planner | 3 macro bars, 4 meal cards |
| Analytics | Chart area, metric summary |
| Profile | Form fields, avatar placeholder |

### 5.3 Toast Notifications

**Toast anatomy:**

```
┌─────────────────────────────────────────────────────────────┐
│  [✓] Activity logged successfully    [X dismiss]            │
│                                                             │
│  Steps: 8,242 • Calories: 420 kcal                          │
└─────────────────────────────────────────────────────────────┘
          └─ position: bottom-right (desktop), top-center (mobile)
```

**Toast variants:**

| Variant | Icon | Border left | Background | Text | Auto-dismiss |
|---------|------|-------------|------------|------|--------------|
| Success | ✓ | success | surface | text-primary | 4s |
| Warning | ⚠ | warning | surface | text-primary | 6s |
| Error | ✕ | error | surface | text-primary | 8s (dismissible) |
| Info | ℹ | primary | surface | text-primary | 4s |

**Toast specs:**

- Position: `bottom-right` on desktop (stacks up to 3), `top-center` below header on mobile (stacks up to 2).
- Slide-in animation: 200ms ease-out from bottom (desktop) or top (mobile).
- Dismiss: X button, click anywhere, or auto-timer (hover pauses timer).
- Max width: 400px; text truncates with ellipsis after 2 lines.
- Action toasts include a secondary button (e.g., "Undo", "View Details").

### 5.4 Additional State Specs

| State | Visual Treatment |
|-------|------------------|
| **Disabled button** | Opacity 50%, cursor not-allowed, no hover/active states. |
| **Loading button** | Primary button shows spinner + "Saving…" text, disabled. |
| **Focus ring** | 2px solid `--color-focus-ring`, offset 2px, radius matches component. |
| **Error inline** | Red border on input, error text 12px error color directly below field, icon ✕ inline-left of text. |
| **Success inline** | Green border, checkmark icon, optional success text. |
| **Skeleton pulse** | Shimmer animation on background, no content visible until data arrives. |

---

## 6. Responsive Breakpoints

| Breakpoint | Width | Layout |
|------------|-------|--------|
| `--xs` | 320px+ | Mobile: bottom nav, stacked cards, horizontal scroll for charts/tables |
| `--sm` | 640px+ | Mobile landscape: two-column KPI grid |
| `--md` | 768px+ | Tablet: sidebar collapsible, grid meals 2-col |
| `--lg` | 1024px+ | Desktop: fixed sidebar, grid meals 3–4 col, chart full width |
| `--xl` | 1280px+ | Wide desktop: max-width content container 1200px centered |

---

## 7. Accessibility Checklist (WCAG 2.1 AA)

- [ ] Color contrast ≥ 4.5:1 for normal text, ≥ 3:1 for large text.
- [ ] All interactive elements ≥ 44×44px touch targets.
- [ ] Focus visible on all keyboard-focusable elements.
- [ ] ARIA labels on icon-only buttons, chart data points, and macro bars.
- [ ] Form fields have associated `<label>` elements; errors announced via `aria-live="polite"`.
- [ ] `prefers-reduced-motion` disables shimmer/slide animations.
- [ ] Semantic HTML: `<nav>`, `<main>`, `<section>`, `<article>`, heading hierarchy h1→h6.
- [ ] Toast announcements via ARIA live region.

---

## 8. Acceptance Criteria (UI/UX)

- [ ] Dark/light mode toggle persists user preference (localStorage + system sync).
- [ ] All screens render without horizontal scroll on 320px width.
- [ ] KPI cards display metric value, label, and trend chip on all breakpoints.
- [ ] Activity form shows inline validation errors and blocks submit until valid.
- [ ] Calorie-burn preview updates within 300ms of input change.
- [ ] Macro bars fill proportionally and show grams + %; sum within ±5% of calorie target.
- [ ] Empty state displays on Dashboard with zero logs; CTA navigates to Log Activity.
- [ ] Loading skeletons display while data fetches; replaced by content on load.
- [ ] Toasts appear for save/delete actions; auto-dismiss per variant timing.
- [ ] Keyboard navigation reaches all interactive elements in logical tab order.
- [ ] Focus ring visible on all focusable components.

---