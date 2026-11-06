# VOID — Official Rules of Survival Clan Web Platform

> **"WE ARE VOID. BUILT TO SURVIVE."**  
> *One clan. One identity. Countless battles.*

An official, minimalist gaming website and competitive community portal for the **VOID** Rules of Survival clan. Built with a modern esports organization identity, tactical HUD design system, searchable member directory, squad management, trophy room, and private administrative dashboard.

---

## ⚡ Tech Stack & Architecture

- **Frontend Core:** React 18, TypeScript, Vite 5
- **Styling & Theme:** Tailwind CSS 3.4, CSS Custom Properties (Dark mode default with Light mode support)
- **Design System:** Custom 60-30-10 palette (`#101116` Midnight, `#252630` Graphite, `#A78BFA` Void Purple, `#F4F4F5` White)
- **Typography:** Geist & Geist Mono
- **Animations:** Framer Motion (Page transitions, HUD brackets, animated rosters)
- **Icons & Notifications:** Lucide React, Sonner toasts
- **Routing:** React Router v6 (Public routes + Protected Admin routes)
- **Data & Persistence:** `ClanDataContext` with `clanApi.ts` (localStorage persistence with 1:1 Supabase PostgreSQL schema parity)

---

## 🚀 Getting Started

### Prerequisites
- Node.js (version 18 or higher recommended)
- npm, pnpm, or yarn

### Installation
```bash
# 1. Clone the repository
git clone https://github.com/YOUR_USERNAME/void-clan-web.git
cd void-clan-web

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev
```

Visit [http://localhost:5173](http://localhost:5173) in your browser.

---

## 🛡️ Administrative Portal

The website includes a protected management suite at `/admin`:

- **Demo Admin Email:** `admin@void.gg`
- **Demo Admin Password:** `void-admin`

### Admin Capabilities
- **Overview:** Active/inactive roster statistics and pending recruitment application counters.
- **Roster & Leadership:** Add, edit, or remove players, promote leadership ranks, and assign squad affiliations.
- **Squad Formations:** Create and edit battle squads and designate squad commanders.
- **Trophy Room:** Catalog tournament victories, championships, and MVP honours.
- **Chronicle & Media:** Manage clan milestones, battles, and categorized screenshot galleries.
- **Recruitment Desk:** Review and accept/reject prospective member applications.
- **Clan Settings:** Update global slogans, mission/vision statements, social media links, and clan rules.

---

## 📁 Project Structure

```text
src/
├── components/
│   ├── brand/          # VOID crest, logos, and monograms
│   ├── layout/         # PublicLayout, Navbar, Footer, Mobile Drawer
│   ├── common/         # Primitives (LinkButton, CornerBrackets, EmptyState, ErrorState)
│   ├── home/           # Landing sections (HeroSection, OverviewStats, FeaturedRoster)
│   ├── members/        # Searchable player cards, filters, and skeletons
│   ├── leadership/     # Command hierarchy cards and duties
│   ├── squads/         # Formations, emblems, and roster accordions
│   ├── achievements/   # Trophy cards and category icons
│   ├── history/        # Chronological timeline nodes
│   ├── gallery/        # Media grids and fullscreen lightbox
│   ├── recruitment/    # Enlistment form and clan code of conduct
│   ├── admin/          # Admin headers, tables, sheets, and confirmation dialogs
│   └── ui/             # Core design system components (Button, Dialog, Sheet, Input)
├── contexts/           # ThemeContext, ClanDataContext, AuthContext
├── hooks/              # Custom hooks (useMemberDirectory, useEditorSheet, useDocumentTitle)
├── pages/              # 10 Public pages (Home, About, Members, Squads, Achievements, etc.)
├── pages/admin/        # 10 Protected admin views
├── types/              # Strict TypeScript interfaces (clan.ts)
└── utils/              # API data layer, validation, and Tailwind utility helpers
```

---

## 🌐 Deployment (Vercel / Netlify)

Pre-configured with SPA routing rules:
- **Vercel:** `vercel.json` rewrite routing enabled.
- **Netlify:** `public/_redirects` rule active.

Simply connect your GitHub repository to Vercel or Netlify and trigger a deploy (`npm run build`).

---

## 📄 License & Attribution

All content, branding, and player profiles are part of the VOID clan community platform.  
*Rules of Survival is a trademark of NetEase Games.*
