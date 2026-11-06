# Void Clan Web Application — Agent Guidelines

## 1. Project Overview & Architecture
This workspace contains the official web platform for the **Void Gaming Clan**.
- **Tech Stack:** React 18, TypeScript, Vite, Tailwind CSS 3.4, Framer Motion, Lucide React, React Router 6, Sonner (toasts).
- **Architecture:**
  - `src/components/layout/`: Public layout, header, footer, mobile navigation, toast container.
  - `src/components/admin/`: Admin panel layout, sidebar, protected route wrapper.
  - `src/components/home/`: Home sections (hero, overview stats, featured members/leadership, recent achievements, gallery, recruitment).
  - `src/contexts/`: ThemeContext (dark/light), ClanDataContext (clan data persistence), AuthContext (admin auth).
  - `src/pages/`: Public pages (Home, About, Leadership, Members, PlayerProfile, Squads, Achievements, Gallery, History, Recruitment, NotFound).
  - `src/pages/admin/`: Admin pages (Overview, Members, Applications, Squads, Achievements, Gallery, History, Leadership, Settings, Login).

---

## 2. Design & Styling Guidelines (ui-ux-pro-max & frontend-design)
- **Aesthetic Direction:** High-octane gaming clan aesthetic—sleek dark mode default, subtle glowing accents, clean typography, tactile interaction states.
- **Color Discipline (60-30-10):**
  - **60% Dominant:** Deep slate / dark backgrounds (`bg-neutral-950`, `bg-neutral-900`).
  - **30% Structure:** Muted borders (`border-neutral-800`), readable secondary text (`text-neutral-400`), card surfaces (`bg-neutral-900/60`).
  - **10% Accent:** Purposeful glowing brand accents for CTAs, live indicators, rank badges, and active tabs.
- **Typography:** Clear hierarchy with legible weights, line heights (1.5-1.6 for body, 1.1-1.2 for headings), and tabular figures for statistics.
- **Micro-interactions:** Responsive hover, active, and focus-visible states across all buttons and interactive cards. Respect `prefers-reduced-motion`.

---

## 3. Verification Protocol (verification-before-completion)
- **The Iron Law:** Evidence before claims, always. Never state that a bug is fixed, a feature is working, or a build succeeds without executing fresh verification commands and inspecting output.
- When modifying TypeScript, components, or styles, verify linting, types, and bundle health.

