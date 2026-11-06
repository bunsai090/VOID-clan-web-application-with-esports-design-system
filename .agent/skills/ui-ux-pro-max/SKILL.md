---
name: ui-ux-pro-max
description: UI/UX design intelligence for web, mobile, and desktop. Use this skill when designing, building, reviewing, or fixing interfaces, including pages, components, design systems, accessibility, interaction, responsive layout, typography, color palettes, charts, and stack-specific UI implementation.
---

# UI/UX Pro Max

UI/UX Pro Max is a comprehensive design intelligence toolkit and methodology for creating polished, accessible, production-grade interfaces across web, mobile, and desktop platforms.

## Core Philosophy: Design System First

Never write raw UI code or style components in isolation without establishing a coherent design blueprint. Always define or align with the project's design system before generating or refactoring UI components.

---

## 1. Design Blueprint & System Foundations

Before implementing UI components, establish the foundational tokens:

### Spacing & Layout Grid
- **Scale:** Base-4 or Base-8 scale (`4px`, `8px`, `12px`, `16px`, `24px`, `32px`, `48px`, `64px`).
- **Containers:** Max-widths tailored for content density (`max-w-7xl` for dashboards, `max-w-5xl` for content/articles, `max-w-md` for auth/forms).
- **Whitespace:** Prioritize generous whitespace over dividers or heavy borders to establish group hierarchy.

### Typography Hierarchy
- **Pairing Rule:** Pair a distinct Display/Heading typeface with a highly legible Body font.
  - *Modern Tech / SaaS:* `Inter`, `Geist`, `Plus Jakarta Sans`, or `DM Sans`.
  - *Editorial / Content:* `Newsreader`, `Fraunces`, or `Merriweather` for headings + `Inter` or `Source Sans 3` for body.
  - *Technical / Developer:* `JetBrains Mono`, `Fira Code`, or `Geist Mono` for data and code.
- **Reading Comfort:** Body copy line-height between `1.5` and `1.65`. Limit line length to 60–75 characters (`max-w-prose` / `~65ch`).
- **Heading Line-Heights:** Tighter leading for large display headings (`leading-tight` or `1.1–1.2`).

### Color Systems (60-30-10 Rule)
- **60% Dominant (Surface & Background):** Clean neutrals, crisp whites, or deep slate dark modes.
- **30% Structural (Text & Borders):** High-contrast text, subtle border tones (`border-neutral-200` / `border-neutral-800`), muted secondary labels.
- **10% Accent (Interactive & Focus):** Strategic brand color reserved for primary CTAs, active indicators, and focal elements.
- **Accessibility:** Ensure minimum 4.5:1 contrast ratio for normal text and 3:1 for large text/icons against backgrounds (WCAG AA standard).

---

## 2. Component Design & Interaction Patterns

### Buttons & Call-to-Actions (CTAs)
- **Visual Hierarchy:** Exactly ONE primary CTA per screen or key section. Secondary actions use outline, ghost, or subtle tonal treatments.
- **Interactive States:** Explicit `:hover`, `:active`, and visible keyboard `:focus-visible` rings on all interactive elements.
- **Microcopy:** Use action-oriented, direct labels (`"Save changes"`, `"Create project"`, `"Deploy build"`) rather than generic words (`"Submit"`, `"Go"`).

### Forms & Input Ergonomics
- Always place persistent labels above inputs (avoid using placeholders as labels).
- Inline validation messages placed directly below the relevant input field with supportive icons and clear remediation instructions.
- Ensure minimum touch target size of `44x44px` on mobile/touch viewports.

### Cards & Grouping Containers
- Avoid nested cards ("cards inside cards"). Use subtle background shifts, indentation, or typographic grouping instead.
- Subtle borders (`1px solid rgba(..., 0.08)`) and soft, multi-layered box shadows (`shadow-sm`, `shadow-md`) instead of heavy, sharp drop shadows.

### Feedback, Loading & Empty States
- **Skeleton Screens:** Prefer content-shaped skeletons over generic spinning wheels for main views.
- **Empty States:** Provide three elements: a descriptive illustration/icon, clear explanation of why it is empty, and a primary CTA to create the first item.
- **Error States:** Clearly explain what went wrong and provide an immediate recovery path (retry button, link to help, or fallback view).

---

## 3. Responsive & Mobile-First Execution

- Design down to `360px`–`390px` mobile viewports smoothly.
- Prevent horizontal scrolling at all viewport widths.
- Convert multi-column table data into stacked cards or horizontally scrollable containers on smaller viewports.
- Sticky navigation headers or bottom action bars must respect mobile safe area insets (`env(safe-area-inset-bottom)`).

---

## 4. Motion & Animation Guidelines

- **Duration:** Micro-interactions (hover, click, toggle) must complete in `150ms`–`200ms`. Page transitions and modal reveals in `250ms`–`350ms`.
- **Easing:** Use natural easing curves (`cubic-bezier(0.16, 1, 0.3, 1)` or standard `ease-out`).
- **Reduced Motion:** Always respect accessibility settings:
  ```css
  @media (prefers-reduced-motion: reduce) {
    *, ::before, ::after {
      animation-duration: 0.01ms !important;
      animation-iteration-count: 1 !important;
      transition-duration: 0.01ms !important;
    }
  }
  ```

---

## 5. Review Checklist

Before finishing UI implementation, verify:
- [ ] Visual hierarchy is unmistakable; user's eye naturally lands on the primary action.
- [ ] All typography follows a consistent scale and body text is comfortably legible.
- [ ] Contrast meets WCAG AA standards in both light and dark modes.
- [ ] Responsive layouts tested on mobile (`390px`), tablet (`768px`), and desktop (`1280px+`).
- [ ] Interactive elements have distinct hover, active, and keyboard focus states.
- [ ] No generic placeholder text, broken icons, or unhandled loading/error states.

