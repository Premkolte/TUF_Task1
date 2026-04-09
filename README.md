# 🗓️ Wall Calendar

A production-quality interactive wall calendar built with Next.js 14, TypeScript, Tailwind CSS, and Zustand. Designed to feel like a real physical wall calendar with a hero image section, interactive monthly grid, and a rich notes system.

---

## ✨ Features

### Core
- **Monthly Calendar Grid** — Full calendar with proper week alignment, month navigation, and today highlighting
- **Date Range Selection** — Click to set start, click again to complete range; highlights the entire span with rounded endpoints; handles reverse selection
- **Month Navigation** — Previous/Next buttons + keyboard `PageUp`/`PageDown`; animated grid transition on month change
- **Notes System** — Add notes scoped to the current month or a selected date range; auto-save with 600ms debounce; color tagging; delete support
- **Dark / Light Mode** — Toggle with instant persistence to `localStorage`; no flash on reload (inline script in `<head>`)
- **Fully Responsive** — Desktop side-by-side layout, tablet balanced stack, mobile single column with touch-friendly tap targets

### Bonus / Advanced
- **Keyboard Navigation** — Arrow keys move focus date; `Enter`/`Space` selects; `Escape` clears; `PageUp`/`PageDown` navigates months
- **Holiday & Observance Markers** — US public holidays, observances, and seasonal events marked with colored dots; full list in sidebar
- **Hero Image Per Month** — High-quality Unsplash photo changes with the month, with smooth cross-fade transition and poetic caption
- **Micro-interactions** — Day cells scale on hover/select; selection summary animates in; calendar grid slides in on month change
- **Color-tagged Notes** — 5 accent colors to tag month and range notes; color strip displayed in notes list
- **Selection Summary** — Live banner showing selected range label and day count, with clear button
- **Auto-save** — Notes debounce-save as you type; "Saved" confirmation indicator

---

## 🛠 Tech Stack

| Tool | Purpose |
|---|---|
| **Next.js 14** (App Router) | Framework, SSG, image optimization |
| **TypeScript** (strict) | Full type safety across all components |
| **Tailwind CSS** | Utility-first styling with custom design tokens |
| **Zustand** + `persist` | Global state + localStorage persistence |
| **date-fns** | All date arithmetic (no moment.js bloat) |
| **Lucide React** | Crisp, consistent icon set |
| **Framer Motion** | Available for page-level transitions |

---

## 📁 Folder Structure

```
src/
├── app/
│   ├── layout.tsx          # Root layout with anti-flash theme script
│   ├── page.tsx            # Entry point
│   └── globals.css         # CSS variables, animations, global styles
│
├── components/
│   ├── calendar/
│   │   ├── WallCalendar.tsx      # Main orchestrator, layout shell
│   │   ├── CalendarGrid.tsx      # Month header + weekday labels + grid
│   │   ├── DayCell.tsx           # Individual day tile (memo'd)
│   │   ├── HeroImage.tsx         # Month photo with caption
│   │   ├── SelectionSummary.tsx  # Range selection banner
│   │   └── HolidayList.tsx       # Monthly holiday sidebar
│   │
│   ├── notes/
│   │   └── NotesPanel.tsx        # Month/range notes with tabs + color picker
│   │
│   └── ui/
│       └── ThemeToggle.tsx       # Animated sun/moon toggle
│
├── hooks/
│   └── useCalendar.ts      # useKeyboardNavigation, useThemePersistence, useDebouncedValue
│
├── lib/
│   └── utils.ts            # cn(), buildCalendarDays(), holidays map, key helpers
│
└── store/
    └── calendarStore.ts    # Zustand store: navigation, selection, notes, theme
```

---

## 🚀 Setup

### Prerequisites
- Node.js 18+
- npm 9+

### Install & Run

```bash
# Clone or unzip the project
cd wall-calendar

# Install dependencies
npm install

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Build for Production

```bash
npm run build
npm start
```

The app is fully static — no backend, no API routes, no environment variables needed.

---

## 🏗 Architecture Decisions

### State Management — Zustand with `persist`
Zustand was chosen over React Context for several reasons:
- **No provider wrapping** — store imported directly, avoids prop drilling and context re-renders
- **Selective persistence** — `partialize` option persists only `notes`, `theme`, and `currentDate` to localStorage; transient UI state (hover, animation flags) stays in-memory
- **Derived state co-location** — `handleDayClick` encapsulates all range selection logic (start fresh vs. complete range vs. reverse) in one place

### Date Handling — date-fns
Pure functions, tree-shakeable, no global state. `buildCalendarDays` computes the 35–42 day grid including leading/trailing days from adjacent months, computed with `useMemo` so it only recalculates when `currentDate` changes.

### Performance
- `DayCell` is `memo()`'d — only re-renders when its specific date's selection/hover state changes
- The store separates `hoverDate` from `selectedStart/End` so hover changes only trigger cells that care
- Calendar grid gets a new React `key` on month change to trigger the CSS slide-up animation cleanly

### Theme — CSS Variables over Tailwind classes
All colors live in CSS variables (`:root` and `.dark`). This means:
- Zero JavaScript for color switching — just toggling a class on `<html>`
- No Tailwind `dark:` variant proliferation throughout every component
- Smooth CSS transitions on background/color changes

### Note Keys
- **Month note key**: `"YYYY-MM"` (e.g., `"2026-04"`)
- **Range note key**: `"YYYY-MM-DD:YYYY-MM-DD"` (start to end, normalized so earlier date is always first)

This makes note lookup O(1) with a simple `.find()` and produces stable, human-readable localStorage keys.

### No Backend
All data lives in `localStorage` via Zustand's `persist` middleware. The store is hydrated automatically on mount. The anti-flash script in `layout.tsx`'s `<head>` reads the stored theme before React renders, preventing the light→dark flicker on page load.

---

## 🎨 Design System

The UI uses an editorial, warm-neutral palette inspired by high-quality physical stationery:

- **Cream / Ink** — primary background and text system
- **Sage green** — primary accent (selections, CTAs)
- **Terracotta** — secondary accent (today indicator, public holidays)
- **Warm gold** — decorative highlights, observance markers
- **Playfair Display** — display font for month names and headings (elegant serif)
- **DM Sans** — body font (clean, geometric, highly legible)
- **DM Mono** — monospaced labels, year indicators, keyboard shortcuts

---

## ♿ Accessibility

- All day cells have `role="gridcell"`, `aria-label` with full date + holiday name, `aria-selected`, `aria-current="date"` for today
- Calendar grid has `role="grid"` with month label
- All interactive elements are keyboard-reachable (`tabIndex={0}`, `focus-visible` outline)
- Theme toggle has descriptive `aria-label`
- Color is never the sole indicator — shapes, labels, and positions reinforce all meaning

---

## 📦 Deployment

The app is pre-configured for static export. For Vercel:

```bash
vercel deploy
```

For any static host:

```bash
npm run build
# Upload .next/ or use `next export` for pure static files
```

No environment variables required.
