# CareerSwami – Student Opportunity Dashboard

A responsive, accessible **iOS Liquid Glass** React dashboard built for **CareerSwami Frontend Development (React) Project 1**. Students can browse 12 curated campus and remote opportunities (3 per discipline across Design, Data, Tech, and Business), switch between Light Glass and Midnight Dark Glass themes, search across title, category, mode, and skills, filter by category, mode, and skill level using combined AND logic, compare up to three opportunities side-by-side, inspect project briefs and related projects, track readiness checklists locally, and save favourites persistently in browser Local Storage.

---

## Technology Stack

- **React** (`^19.3.1`)
- **Vite** (`^8.4.0`)
- **JavaScript** (ES Modules + JSX)
- **HTML5** (Semantic landmarks, Open Graph & `theme-color` meta tags, native interactive controls)
- **CSS3** (iOS frosted glass `backdrop-filter`, mobile-first Grid & Flexbox, `prefers-reduced-transparency`, `prefers-reduced-motion`, `forced-colors`, and `hover: hover` media queries)
- **ESLint** (`^10.15.0` with `eslint-plugin-react-hooks` and `eslint-plugin-react-refresh`)
- **Browser Local Storage** (100% client-side persistence, zero backend required)
- **Git & GitHub**

---

## Project Features

- **iOS Liquid Glass Theme + Light/Dark Mode**: Translucent frosted glass panels (`backdrop-filter: blur(22px) saturate(185%)`) over ambient gradient orbs with specular edge highlights, Light/Dark Glass switcher persisted in `localStorage` (`careerswami_glass_theme`), and graceful fallbacks for `prefers-reduced-transparency` and older browsers.
- **Dashboard Overview Hero & Live Insights**: Displays dynamic project count (`12`), Remote vs. Campus split (`7 Remote · 5 Campus`), live global readiness progress (`X/36 steps`), an interactive **Category Distribution** bar, and a clickable **Saved Favourites** metric tile.
- **Rich Opportunity Cards & Grid/List View Switcher**: Renders 12 curated opportunities (preserving the 6 core Project 1 records plus 6 complementary projects) through purely presentational `OpportunityCard` components with live prep readiness pills and Grid/List layout switching.
- **Side-by-Side Comparison Workspace**: Select up to 3 opportunities using **Compare** to open a floating glass dock and inspect a structured side-by-side comparison matrix (`ComparisonPanel`) with `Escape`-key exit and focus restoration.
- **Case-Insensitive Search + Multi-Filter AND Logic**: Searches across **title**, **category**, **mode**, and **skills**, and combines **Category** (`All`, `Design`, `Data`, `Tech`, `Business`), **Delivery mode** (`All`, `Remote`, `Campus`), **Skill level** (`All`, `Beginner`, `Intermediate`), and **Saved only** via **AND logic**, plus one-click **Copy shortlist** when viewing saved items.
- **Comprehensive Opportunity Detail View**: Displays **Opportunity ID**, **Title**, **Category**, **Mode**, **Duration**, **Weekly Effort**, **Level**, **Project Overview**, **Key Deliverables**, **Suggested Roadmap Milestones**, **Skills & Learning Outcomes**, **Related Projects**, a one-click **Copy project brief** clipboard action, and an interactive **Readiness Checklist & Personal Notes** tracker persisted in `localStorage` (`careerswami_opportunity_progress`).
- **Save & Unsave Persistence**: Every opportunity has a save toggle persisted in `localStorage` (`careerswami_saved_opportunities`) via `useSavedOpportunities`, handling missing, `null`, non-array, or invalid JSON values safely.
- **Duration Sorting & Helpful Empty State**: Non-mutating sort (`Default (ID)`, `Shortest first`, `Longest first`) and an informative empty state with **Clear search and filters**.
- **Accessibility & Precision Responsive Design**: Tuned from `320px` and `375px` mobile up through `640px`, `960px`, and `1200px` desktop widths with `env(safe-area-inset-*)`, `tabular-nums`, `scroll-padding-top`, `:focus-visible` outlines, contextual `aria-label` names, `aria-pressed` states, and `aria-live="polite"` announcements.

---

## Folder Structure

> Note: The Vite React workspace was initialized inside `vite-project/`, while project documentation and this `README.md` live at the repository root for clear GitHub presentation.

```text
opportunity-hub/
├── documentation/
│   ├── component-tree.md
│   ├── component-notes.md
│   ├── keyboard-audit.md
│   └── test-report.md
├── vite-project/
│   ├── public/
│   │   └── favicon.svg
│   ├── src/
│   │   ├── components/
│   │   │   ├── CategoryFilter.jsx
│   │   │   ├── ComparisonPanel.jsx
│   │   │   ├── DashboardHero.jsx
│   │   │   ├── EmptyState.jsx
│   │   │   ├── Footer.jsx
│   │   │   ├── Icons.jsx
│   │   │   ├── Navbar.jsx
│   │   │   ├── OpportunityCard.jsx
│   │   │   ├── OpportunityDetails.jsx
│   │   │   ├── OpportunityList.jsx
│   │   │   └── SearchBar.jsx
│   │   ├── data/
│   │   │   └── opportunities.js
│   │   ├── hooks/
│   │   │   ├── useOpportunityProgress.js
│   │   │   ├── useSavedOpportunities.js
│   │   │   └── useTheme.js
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   ├── eslint.config.js
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
└── README.md
```

---

## Installation & Running Locally

All npm commands run inside the `vite-project/` directory:

```bash
# 1. Navigate to the Vite project directory
cd vite-project

# 2. Install dependencies (if not already installed)
npm install

# 3. Start the development server
npm run dev
```

### Other Available Scripts (from `vite-project/`)

```bash
# Run ESLint across all JavaScript and JSX files
npm run lint

# Build the production bundle into vite-project/dist/
npm run build

# Preview the production build locally
npm run preview
```

> **Windows PowerShell Note**: If `npm` fails in PowerShell with `running scripts is disabled on this system` (`npm.ps1` blocked by execution policy), run `npm.cmd run dev`, `npm.cmd run lint`, or `npm.cmd run build` instead, or use Command Prompt / Git Bash.

---

## Engineering Documentation

- [Component Tree & State Ownership](./documentation/component-tree.md)
- [Component Notes](./documentation/component-notes.md)
- [Keyboard Accessibility Audit](./documentation/keyboard-audit.md)
- [Test Report & Manual Verification Checklist](./documentation/test-report.md)
