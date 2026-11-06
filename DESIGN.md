# VOID — Official Rules of Survival Clan Website
## Master Design System & Architectural Specification (`DESIGN.md`)

> **Concept Thesis:** A minimalist gaming website with a premium esports organization identity. Designed to feel like an established, tier-one competitive gaming organization rather than a typical, cluttered clan template.

---

## 1. Brand Identity & Creative Direction

### 1.1 Brand Overview
* **Clan Name:** VOID
* **Clan Tag:** `[VOID]`
* **Title Game:** *Rules of Survival*
* **Active Roster:** 20–50 Competitive Players
* **Aesthetic Direction:** Minimalist Gaming / Premium Esports
* **Primary Slogan:** *"WE ARE VOID. BUILT TO SURVIVE."*
* **Tagline:** *"One clan. One identity. Countless battles."*

### 1.2 Brand Personality & Pillars
1. **Mysterious & Imposing:** Deep void midnight tones, subtle luminous violet accents, atmospheric depth without chaotic visual noise.
2. **Competitive & Disciplined:** Clean statistical tables, high-contrast typography, crisp borders, and tactical esports player profiles.
3. **Professional & Modern:** Generous whitespace, precise typography scales, lack of excessive neon or gimmicky gamer clipart.
4. **Strong Community Identity:** Unified roster presentation, squad affiliations, shared history timeline, and verified achievement showcases.

---

## 2. Visual Design System & Design Tokens

### 2.1 Color Palette
The color system avoids standard red/black gaming clichés, establishing a distinctive identity through atmospheric blacks and **Void Purple**.

| Token Name | Hex Code | HSL / CSS Variable | Role & Usage |
| :--- | :--- | :--- | :--- |
| **Midnight Black** | `#101116` | `--background` (dark) | Primary surface & canvas background (60% dominant). |
| **Graphite** | `#252630` | `--card`, `--border` (dark) | Card surfaces, modal layers, structural dividers (30% structural). |
| **Void Purple** | `#A78BFA` | `--primary`, `--ring` (dark) | Brand accent, active tabs, CTAs, focus rings, badge highlights (10% accent). |
| **Deep Purple (Light)** | `#7C5CE6` | `--primary` (light) | High-contrast purple accent for light mode readability. |
| **Pure White / Off-White** | `#F4F4F5` | `--foreground` (dark) | High-contrast headings, primary text, prominent stats. |
| **Secondary Gray** | `#92939F` | `--muted-foreground` | Secondary labels, body copy, timestamps, inactive icons. |

### 2.2 Color Discipline (60-30-10 Rule)
* **60% Dominant (Midnight Canvas):** Clean deep background (`#101116`) creates focus and immersion.
* **30% Structure (Graphite & Borders):** Card layers (`#16171E` / `#252630`), structural borders (`#252630`), and muted text (`#92939F`).
* **10% Accent (Void Purple):** Purposeful glow and color reserved exclusively for call-to-actions, live indicators, rank badges, and active navigation states.

### 2.3 Theme Mapping (Tailwind & CSS Tokens)

```css
/* Dark Theme (Default) */
:root.dark {
  --background: #101116;
  --foreground: #f4f4f5;
  --card: #16171e;
  --card-foreground: #f4f4f5;
  --popover: #16171e;
  --popover-foreground: #f4f4f5;
  --primary: #a78bfa;          /* Void Purple */
  --primary-foreground: #101116;
  --secondary: #252630;        /* Graphite */
  --secondary-foreground: #f4f4f5;
  --muted: #1c1d25;
  --muted-foreground: #92939f; /* Secondary Gray */
  --accent: #252630;
  --accent-foreground: #f4f4f5;
  --border: #252630;
  --input: #2e2f3a;
  --ring: #a78bfa;
  --radius: 0.625rem;
}

/* Light Theme (Adaptive Support) */
:root {
  --background: #f4f4f5;
  --foreground: #101116;
  --card: #ffffff;
  --card-foreground: #101116;
  --primary: #7c5ce6;
  --primary-foreground: #ffffff;
  --secondary: #e6e6ea;
  --muted: #ebebee;
  --muted-foreground: #5d5e6a;
  --border: #dcdce2;
  --ring: #7c5ce6;
}
```

### 2.4 Typography & Font Hierarchy
* **Primary Sans & Display:** `Geist` (Inter/System fallback). Geometric, highly legible, professional.
* **Data, Statistics & Code:** `Geist Mono` / `ui-monospace`. Used for player IDs, founding dates, match timestamps, and numeric stats with tabular figures (`tabular-nums`).
* **Scale & Line Heights:**
  * **Hero Display:** `text-4xl` to `text-6xl`, `font-extrabold`, `tracking-tight`, line-height `1.1`.
  * **Section Headings (H2):** `text-2xl` to `text-3xl`, `font-bold`, uppercase, subtle letter-spacing (`tracking-wider`).
  * **Card Titles (H3):** `text-lg` to `text-xl`, `font-semibold`.
  * **Body Text:** `text-sm` to `text-base`, `text-muted-foreground`, line-height `1.6`.
  * **Microcopy & Badges:** `text-xs`, `font-medium`, uppercase `tracking-widest`.

### 2.5 Elevation, Borders & Shadows
* **Borders:** Thin, defined 1px borders (`border border-border`) separating content groups.
* **Card Elevation:** Glassmorphism overlay (`bg-card/80 backdrop-blur-md border border-border/80`).
* **Subtle Glow:** Hover states use gentle ambient shadows rather than harsh neon:
  ```css
  box-shadow: 0 0 25px -5px rgba(167, 139, 250, 0.15);
  ```

### 2.6 Micro-Interactions & Animation Standards
* **Hover Transitions:** `150ms`–`200ms` with `ease-out` on cards and buttons.
* **Card Lift:** Subtle vertical translation (`-translate-y-1`) on card hover with border brightening.
* **Reduced Motion:** Full compliance with `prefers-reduced-motion` to disable animations for accessibility.

---

## 3. Information Architecture & Page Specifications

### 3.1 Public Experience

```
[Public Website]
  ├── Home (Landing, Hero, Clan Stats, Featured Roster, Trophies, Gallery Sneak-Peek, Recruitment CTA)
  ├── About (Clan Origin, Mission, Vision, Core Values, Founders, Play Philosophy)
  ├── Leadership (Clan Leader, Co-Leaders, Officers, Moderators with Responsibilities)
  ├── Members (Searchable 20-50 player roster, role filters, squad filters, status badges)
  │     └── [Player Profile] (/members/:memberId) (Dedicated esports profile, weapons, role, verified stats)
  ├── Squads (Tactical squads, assignments, active status, squad leader cards)
  ├── Achievements (Tournament wins, MVP badges, trophy-inspired milestone cards)
  ├── History (Interactive chronological timeline from founding to present)
  ├── Gallery (Categorized screenshots, scrims, tournament highlights, lightbox viewer)
  └── Recruitment (Requirements, clan code of conduct, interactive multi-field application form)
```

#### Detailed Public Page Blueprint:

1. **Home (`/`):**
   * **Hero Section:** Minimalist typography, clan crest/monogram, slogan (`"WE ARE VOID. BUILT TO SURVIVE."`), primary CTAs (*"Explore Roster"* and *"Join VOID"*).
   * **Overview Counter Bar:** Live count of active Members (`20-50`), Squads, Achievements, and Founding Date.
   * **Featured Leadership:** Spotlight cards for Clan Leader, Co-Leaders, and Head Officers.
   * **Featured Roster:** Selected active tournament players with IGN, role badge, and link to profile.
   * **Recent Achievements:** Latest tournament podiums and MVP awards.
   * **Media Teaser:** High-resolution gameplay highlight cards with category tags.
   * **Recruitment Banner:** Call-to-action panel inviting competitive players to apply.
   * **Global Footer:** VOID branding, social links (Discord, Facebook, TikTok), copyright, and discreet admin login link.

2. **About (`/about`):**
   * Clan introduction and identity statement.
   * The founding story and history summary.
   * Mission (*"Discipline, loyalty, and competitive excellence"*) and Vision statements.
   * Core clan values (*Discipline, Honor, Team Synergy, Continuous Improvement*).
   * Founders tribute showcase.

3. **Leadership (`/leadership`):**
   * Tiered leadership cards: Clan Leader $\rightarrow$ Co-Leaders $\rightarrow$ Officers $\rightarrow$ Moderators.
   * Detailed breakdown: Avatar, IGN, clan position, join date, primary responsibilities, and bio.

4. **Members Directory (`/members`):**
   * Real-time search bar (by IGN or Real Name).
   * Multi-criteria filters: Position (Leader, Officer, Member), Squad, Player Status (Active, Inactive).
   * Alphabetical sorting and status pills (Green for Active, Muted for Inactive).
   * Responsive grid layout with quick-link to dedicated player profiles.

5. **Player Profile (`/members/:memberId`):**
   * Esports player profile layout: Large profile avatar, verified clan badge, and banner.
   * Identity block: IGN, Clan Rank, Squad assignment, Join Date.
   * Combat profile: Playstyle (Aggressive Rusher, Sniper, Shotcaller, Support), Favorite Weapon loadouts.
   * Verified statistics module: Only administrator-verified statistics are displayed.
   * Player biography and personal achievements list.
   * Direct social links (Discord, TikTok, Facebook).

6. **Squad Management (`/squads`):**
   * Overview of active battle squads (e.g. *Alpha Squad, Shadow Squad, Phantom Squad*).
   * Squad card includes: Name, status badge (Active / Recruiting), squad leader profile, member count, and roster list.

7. **Achievements (`/achievements`):**
   * Category filter: All, Championships, Tournaments, MVP Awards, Special Recognitions.
   * Trophy-styled cards featuring event date, description, placement, and associated player/squad.

8. **Clan History (`/history`):**
   * Vertical interactive timeline connecting founding milestones, tournament milestones, and clan expansion.
   * Event badges distinguishing *Founding*, *Battle*, *Growth*, and *Milestone*.

9. **Media Gallery (`/gallery`):**
   * Category pills: All, Gameplay, Group Photos, Scrims & Matches, Highlights.
   * Responsive media grid with hover overlay displaying caption and upload date.
   * Fullscreen Lightbox modal on image click with keyboard escape and arrow navigation.

10. **Recruitment (`/recruitment`):**
    * Eligibility requirements checklist (Voice chat, active hours, competitive mindset).
    * Clan rules & code of conduct.
    * Interactive application form: IGN, Age (optional), Previous Clan, Competitive Experience, Motivation, Contact Details.
    * Instant submission with toast confirmation (persisting to application review pipeline).

---

### 3.2 Private Admin Dashboard (`/admin/*`)

```
[Private Admin Area] (Protected by AuthGuard)
  ├── Overview (Clan KPIs, active/inactive counts, pending application counters)
  ├── Member Management (CRUD members, upload avatar, set status, assign squad)
  ├── Leadership Management (Promote/demote leadership hierarchy, edit duties)
  ├── Squad Management (Create/edit squads, reassign squad leaders, transfer players)
  ├── Achievements (Log tournament victories, assign MVPs, upload trophy images)
  ├── History (Add historical milestones, edit timeline points)
  ├── Gallery (Upload screenshots, manage categories, delete media)
  ├── Recruitment (Review submitted applications, approve/reject workflow)
  └── Settings (Global clan details, slogan, logo URL, social links, rules)
```

* **Authentication & Access Control:** Public visitors browse without credentials; admin routes require valid authentication (`/admin/login`).
* **Destructive Action Guards:** All delete or purge actions require explicit confirmation dialogs.
* **Immediate Feedback:** Toast notifications via Sonner for every save, update, delete, or status shift.

---

## 4. Component Anatomy & UI Patterns

### 4.1 Esports Player Card
```
+-----------------------------------------------------------+
| [AVATAR]  IGN: "V0ID_REAPER"               [ACTIVE BADGE] |
|           Position: Squad Leader                          |
|           Squad: Phantom Squad                            |
| --------------------------------------------------------- |
| Role: Sniper / Scout      Favorite Gun: AWM / M4A1        |
| Join Date: 2024-03-15     Verified MVP Awards: 04         |
| --------------------------------------------------------- |
| [ View Full Profile -> ]                                  |
+-----------------------------------------------------------+
```

### 4.2 Achievement Trophy Card
```
+-----------------------------------------------------------+
| [TROPHY ICON / BADGE]                   Category: CHAMPION|
| Title: ROS Regional Championship 2024                     |
| Date: November 2024                                       |
| Description: 1st Place overall squad finish with 34 kills |
| Squad: Alpha Squad                      MVP: V0ID_GHOST   |
+-----------------------------------------------------------+
```

---

## 5. Backend Architecture & Database Schema (Supabase)

The application utilizes an abstraction layer (`src/utils/clanApi.ts`) that persists locally for rapid development and directly maps to PostgreSQL tables on Supabase.

```
                    +--------------------+
                    |   clan_settings    |
                    +--------------------+
                              |
      +-----------------------+-----------------------+
      |                       |                       |
+-------------+         +-------------+         +-------------+
|   squads    |1       *|   members   |1       *|  history    |
+-------------+<--------+-------------+         +-------------+
      |                       |1
      |                       |
      |                      *|
      |                 +-------------+
      |                 |achievements |
      |                 +-------------+
      |
+-------------+         +-------------+         +-------------+
|   gallery   |         |applications |         |  profiles   |
+-------------+         +-------------+         +-------------+
```

### 5.1 Relational Table Definitions (PostgreSQL)

```sql
-- 1. Profiles (Authenticated Admin Users)
CREATE TABLE profiles (
  id UUID REFERENCES auth.users ON DELETE CASCADE PRIMARY KEY,
  username TEXT NOT NULL,
  role TEXT DEFAULT 'admin' CHECK (role IN ('admin', 'super_admin')),
  avatar_url TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 2. Squads
CREATE TABLE squads (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  description TEXT,
  leader_id UUID,
  image_url TEXT,
  status TEXT DEFAULT 'active' CHECK (status IN ('active', 'recruiting', 'inactive')),
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 3. Members
CREATE TABLE members (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  ign TEXT NOT NULL UNIQUE,
  real_name TEXT,
  biography TEXT,
  profile_image TEXT,
  clan_position TEXT NOT NULL CHECK (clan_position IN ('leader', 'co_leader', 'officer', 'moderator', 'member')),
  squad_id UUID REFERENCES squads(id) ON DELETE SET NULL,
  join_date DATE NOT NULL DEFAULT CURRENT_DATE,
  player_status TEXT NOT NULL DEFAULT 'active' CHECK (player_status IN ('active', 'inactive')),
  favorite_weapon TEXT,
  playstyle TEXT,
  responsibilities JSONB DEFAULT '[]'::jsonb,
  social_links JSONB DEFAULT '{}'::jsonb,
  stats JSONB DEFAULT '[]'::jsonb,
  featured BOOLEAN DEFAULT false,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Add foreign key constraint for squad leader
ALTER TABLE squads
  ADD CONSTRAINT fk_squad_leader FOREIGN KEY (leader_id) REFERENCES members(id) ON DELETE SET NULL;

-- 4. Achievements
CREATE TABLE achievements (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  achievement_date DATE NOT NULL,
  image_url TEXT,
  member_id UUID REFERENCES members(id) ON DELETE SET NULL,
  category TEXT NOT NULL CHECK (category IN ('victory', 'tournament', 'championship', 'mvp', 'individual', 'recognition')),
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 5. Clan History
CREATE TABLE clan_history (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  event_date DATE NOT NULL,
  image_url TEXT,
  event_type TEXT NOT NULL CHECK (event_type IN ('founding', 'battle', 'milestone', 'growth')),
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 6. Gallery
CREATE TABLE gallery (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  image_url TEXT NOT NULL,
  caption TEXT NOT NULL,
  category TEXT NOT NULL CHECK (category IN ('gameplay', 'group', 'tournament', 'matches', 'highlights')),
  upload_date TIMESTAMPTZ DEFAULT NOW()
);

-- 7. Applications
CREATE TABLE applications (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  ign TEXT NOT NULL,
  age INTEGER,
  previous_clan TEXT,
  experience TEXT NOT NULL,
  reason TEXT NOT NULL,
  contact TEXT NOT NULL,
  status TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'reviewing', 'approved', 'rejected')),
  submitted_at TIMESTAMPTZ DEFAULT NOW()
);

-- 8. Clan Settings
CREATE TABLE clan_settings (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  clan_name TEXT NOT NULL DEFAULT 'VOID',
  clan_tag TEXT NOT NULL DEFAULT 'VOID',
  game TEXT NOT NULL DEFAULT 'Rules of Survival',
  slogan TEXT NOT NULL,
  tagline TEXT,
  description TEXT NOT NULL,
  background TEXT,
  founding_date TEXT,
  founders JSONB DEFAULT '[]'::jsonb,
  mission TEXT,
  vision TEXT,
  social_links JSONB DEFAULT '{}'::jsonb,
  recruitment_requirements JSONB DEFAULT '[]'::jsonb,
  expected_behavior JSONB DEFAULT '[]'::jsonb,
  clan_rules JSONB DEFAULT '[]'::jsonb,
  updated_at TIMESTAMPTZ DEFAULT NOW()
);
```

### 5.2 Row Level Security (RLS) Policy Blueprint
* **Public Tables (`members`, `squads`, `achievements`, `clan_history`, `gallery`, `clan_settings`):**
  * `SELECT`: Allowed for `anon` (public visitors) and `authenticated`.
  * `INSERT`, `UPDATE`, `DELETE`: Allowed **only** for `authenticated` users with `admin` role.
* **Applications Table (`applications`):**
  * `INSERT`: Allowed for `anon` (public recruitment candidates).
  * `SELECT`, `UPDATE`, `DELETE`: Allowed **only** for `authenticated` admins.

---

## 6. User Experience & Quality Assurance

### 6.1 Accessibility Standards
* **WCAG AA Conformance:** Minimum contrast ratio of 4.5:1 for body text against `#101116` / `#16171E`.
* **Keyboard Navigation:** Explicit, glowing `:focus-visible` rings (`outline: 2px solid #A78BFA`) on all interactive buttons, cards, and input fields.
* **Touch Targets:** Minimum touch target size of `44x44px` across all mobile buttons and navigation links.

### 6.2 Error, Empty & Loading State Protocols
* **Loading:** Contextual, skeleton placeholders matching card shapes instead of jarring full-screen spinners.
* **Empty States:** Clear icon illustration, helpful context explanation, and an action button (e.g. *"No members found in this squad"*, *"Clear filters"*).
* **Error Remediation:** Non-intrusive alert banners with inline *"Retry"* buttons connected to `ClanDataContext.reload()`.

---

## 7. Implementation Roadmap

1. **Phase 1: Design System & Token Alignment**
   * Confirm CSS variable tokens in `src/index.css` matching `#101116` (Midnight), `#252630` (Graphite), `#A78BFA` (Void Purple).
   * Verify font loading for Geist & Geist Mono in `index.html` / `tailwind.config.js`.

2. **Phase 2: Public Navigation & Page Refinement**
   * Refine Home landing page (`src/pages/Home.tsx`) to match the minimal esports identity.
   * Verify roster filtering and player profile routes (`/members` and `/members/:memberId`).
   * Audit About, Leadership, Squads, Achievements, History, Gallery, and Recruitment.

3. **Phase 3: Admin Management & Persistence**
   * Ensure admin routes (`/admin/*`) protect data manipulation.
   * Provide seamless bridge between `src/utils/clanApi.ts` and Supabase SQL schema.

