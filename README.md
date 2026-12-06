# CareerSwami – Student Opportunity Dashboard

A responsive, accessible React application built for **CareerSwami Frontend Development (React) Project 1**. Students can browse six richly detailed campus and remote opportunities, search across title, category, mode, and skills, filter by category and delivery mode using combined AND logic, inspect comprehensive project briefs and milestones, track readiness checklists locally, and save favourites persistently in browser Local Storage.

---

## Technology Stack

- **React** (`^19.3.1`)
- **Vite** (`^8.4.0`)
- **JavaScript** (ES Modules + JSX)
- **HTML5** (Semantic landmarks and native interactive controls)
- **CSS3** (Mobile-first responsive Grid & Flexbox with reduced-motion support)
- **ESLint** (`^10.15.0` with `eslint-plugin-react-hooks` and `eslint-plugin-react-refresh`)
- **Browser Local Storage** (100% client-side persistence, zero backend required)
- **Git & GitHub**

---

## Project Features

- **Dashboard Overview Hero & Live Metrics**: Displays total project count (`6`), Remote vs. Campus split (`4 Remote · 2 Campus`), timeline range (`7–21 Days`), and an interactive **Saved Favourites** quick-filter metric card.
- **Rich Opportunity Cards**: Renders the exact 6 sample opportunities (`Community poster`, `Library cleanup`, `Club website`, `Event operations`, `Accessibility audit`, `Newsletter`) with category accent bars, host team, summary, skill tags, duration, weekly effort, level, and contextual actions through reusable presentational `OpportunityCard` components.
- **Case-Insensitive Search**: Filters opportunities across **title**, **category**, **mode**, and **skills** using a properly labelled search input (`<label htmlFor="opportunity-search">`) with a keyboard-accessible clear button.
- **Category & Mode Filters (AND Logic)**: Supports `All`, `Design`, `Data`, `Tech`, and `Business` categories (with live item counts), plus `All`, `Remote`, and `Campus` delivery mode filtering and a **Saved only** toggle—all combined via **AND logic**.
- **Comprehensive Opportunity Detail View**: Opens a 2-column project brief displaying **Opportunity ID**, **Title**, **Category**, **Mode**, **Duration**, **Weekly Effort**, **Level**, **Project Overview**, **Key Deliverables**, **Suggested Roadmap Milestones**, **Skills & Learning Outcomes**, and an interactive **Readiness Checklist & Personal Notes** tracker persisted in Local Storage (`careerswami_opportunity_progress`).
- **Save & Unsave Persistence**: Every opportunity has a save toggle persisted in `localStorage` under key `careerswami_saved_opportunities` via the `useSavedOpportunities` hook. Missing, null, non-array, or corrupt JSON storage values are handled safely without errors.
- **Duration Sorting & Helpful Empty State**: Supports non-mutating sorting (`Default (ID)`, `Shortest first`, `Longest first`) and renders an informative empty state with a **Clear search and filters** button when zero items match.
- **Accessibility & Responsive Design**: Built mobile-first for `320px`, `375px`, tablet, and desktop widths with zero horizontal overflow, visible `:focus-visible` outlines, contextual `aria-label` names (e.g., `Save Library cleanup`), `aria-pressed` states, and `aria-live="polite"` status announcements.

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
│   │   │   └── useSavedOpportunities.js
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

Detailed architecture, state ownership, accessibility audit notes, and manual testing checklists are in [`documentation/`](./documentation/):

- [Component Tree & State Ownership](./documentation/component-tree.md)
- [Component Notes](./documentation/component-notes.md)
- [Keyboard Accessibility Audit](./documentation/keyboard-audit.md)
- [Test Report & Manual Verification Checklist](./documentation/test-report.md)
