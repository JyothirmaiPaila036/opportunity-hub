# CareerSwami – Student Opportunity Dashboard

A responsive, accessible **iOS Liquid Glass** React dashboard built for **CareerSwami Frontend Development (React) Project 1**, organized according to the CareerSwami Starter Kit (`Brief`, `Research`, `Build`, `Test`, `Final`) alongside the runnable `vite-project/` application and `documentation/`.

---

## Technology Stack & Recorded Versions

- **Node.js**: `v26.14.0` · **npm**: `11.21.3`
- **React**: `^19.3.1` (`react`, `react-dom`)
- **Vite**: `^8.4.0` (`@vitejs/plugin-react ^6.3.0`)
- **ESLint**: `^10.15.0` (`eslint-plugin-react-hooks ^7.1.1`, `eslint-plugin-react-refresh ^0.5.8`)
- **HTML5 & CSS3**: Semantic landmarks, Open Graph & `theme-color` meta tags, iOS frosted glass `backdrop-filter`, mobile-first Grid & Flexbox (`320px`–`1200px+`), `prefers-reduced-transparency`, `prefers-reduced-motion`, `forced-colors`, and `hover: hover` media queries
- **Browser Local Storage**: 100% client-side persistence (no backend or API key required)

---

## Project Features & Starter Kit Alignment

- **Raw vs. Working Data Separation**: Preserves an untouched raw copy of [`Brief/opportunities.csv`](./Brief/opportunities.csv) (6 core records: `Community poster`, `Library cleanup`, `Club website`, `Event operations`, `Accessibility audit`, `Newsletter`) and keeps `RAW_OPPORTUNITIES` separate from `OPPORTUNITY_ENRICHMENT` in [`vite-project/src/data/opportunities.js`](./vite-project/src/data/opportunities.js).
- **iOS Liquid Glass Theme + Light/Dark Mode**: Translucent frosted glass panels over ambient gradient orbs with Light/Dark Glass switching persisted in `localStorage` (`careerswami_glass_theme`), plus `@supports` and `@media (prefers-reduced-transparency: reduce)` fallbacks.
- **Dashboard Overview Hero & Live Insights**: Displays dynamic project count (`6`), Remote vs. Campus split (`4 Remote · 2 Campus`), sprint range (`7–21 day sprints`), global readiness (`X/18 steps`), interactive **Category Distribution** bar, and clickable **Saved Favourites** card.
- **Search & Multi-Filter AND Logic**: Case-insensitive search across **title**, **category**, **mode**, and **skills**, combined via **AND logic** with **Category** (`All`, `Design`, `Data`, `Tech`, `Business`), **Delivery mode** (`All`, `Remote`, `Campus`), **Skill level** (`All`, `Beginner`, `Intermediate`), and **Saved only** (plus one-click **Copy shortlist**).
- **Side-by-Side Comparison Workspace**: Compare up to 3 opportunities simultaneously in `ComparisonPanel` with `Escape`-key exit and focus restoration.
- **Detail View, Focus Restoration & Local Persistence**: Displays `ID`, `Title`, `Category`, `Mode`, `Days`, deliverables, roadmap milestones, related category projects, copy-brief button, and a Local Storage readiness checklist & notes tracker (`careerswami_opportunity_progress`), returning focus to the triggering card button when closed. Saved IDs persist via `useSavedOpportunities` (`careerswami_saved_opportunities`) with safe handling for missing, `null`, non-array, or corrupt JSON values.

---

## Folder Structure

```text
opportunity-hub/
├── Brief/
│   ├── opportunities.csv          # Untouched raw Starter Kit dataset (6 records)
│   ├── starter-brief.txt          # Untouched Starter Kit brief
│   └── project-brief-notes.md     # Tool versions, schedule, raw vs working data notes
├── Research/
│   ├── worksheet-01.csv           # Checkpoint 01: Component & state map
│   ├── worksheet-02.csv           # Checkpoint 02: Card/detail semantics & keyboard map
│   └── wireframes-and-notes.md    # 320px mobile & desktop wireframes + MDN/React notes
├── Build/
│   ├── worksheet-03.csv           # Checkpoint 03: Interactive state & persistence table
│   ├── worksheet-05.csv           # Checkpoint 05: Refinements & simplicity trade-offs
│   └── build-notes.md             # Build architecture & simplicity decisions
├── Test/
│   ├── worksheet-04.csv           # Checkpoint 04: 10 edge-case & awkward-case tests
│   └── evidence-log.csv           # Automated pass evidence & pending manual checks
├── Final/
│   ├── worksheet-06.csv           # Checkpoint 06: Reviewer handover walkthrough
│   ├── file-index.csv             # Master index of all deliverables
│   └── handover-reflection.md     # Final checklist, credits/AI disclosure, limitation & next step
├── documentation/
│   ├── component-tree.md
│   ├── component-notes.md
│   ├── keyboard-audit.md
│   └── test-report.md
├── vite-project/                  # Runnable React + Vite application
│   ├── public/favicon.svg
│   ├── src/
│   │   ├── components/            # Navbar, DashboardHero, SearchBar, CategoryFilter, OpportunityList/Card/Details, ComparisonPanel, EmptyState, Footer, Icons
│   │   ├── data/opportunities.js
│   │   ├── hooks/                 # useSavedOpportunities, useOpportunityProgress, useTheme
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

## Setup, Start, Reset & Test Steps

### 1. Setup & Start
```bash
cd vite-project
npm install
npm run dev
```
*(In Windows PowerShell if `npm.ps1` is blocked by execution policy, use `npm.cmd install` and `npm.cmd run dev`.)*

### 2. Automated Lint & Build Tests
```bash
cd vite-project
npm.cmd run lint
npm.cmd run build
```

### 3. Reset Local Storage State
To reset all saved bookmarks, readiness checklists, personal notes, and theme preference back to a clean initial state, run this in your browser DevTools Console and refresh (`F5`):
```js
localStorage.removeItem('careerswami_saved_opportunities');
localStorage.removeItem('careerswami_opportunity_progress');
localStorage.removeItem('careerswami_glass_theme');
```

### 4. Manual Handover Journey (Checkpoint 06)
Search (`tech` / `TECH`) → Filter by Category → Open `Library cleanup` details → Back (verify focus returns) → Save an item → Reload (`F5`) → Toggle **Saved only** to verify persistence. Record actual observations in [`Test/worksheet-04.csv`](./Test/worksheet-04.csv) and [`Test/evidence-log.csv`](./Test/evidence-log.csv).

---

## Credits, AI Assistance & Reflection

- **Sources**: CareerSwami Frontend Development (React) Starter Kit (`opportunities.csv`, `starter-brief.txt`, checkpoint CSV templates), [React Learn](https://react.dev/learn), and [MDN Web Docs](https://developer.mozilla.org/en-US/docs/Learn_web_development).
- **AI Assistance**: Antigravity AI assisted with component architecture, iOS Liquid Glass styling, accessibility attributes, Starter Kit documentation structuring, and automated lint/build verification.
- **Limitation & Next Step**: Live browser, keyboard, and `320px` viewport checks could not run in this environment because Chrome remote debugging (`DevToolsActivePort`) was unavailable, and `localStorage` is scoped to a single browser. Next step: run `npm.cmd run dev`, execute the manual checks in [`Test/worksheet-04.csv`](./Test/worksheet-04.csv) and [`documentation/test-report.md`](./documentation/test-report.md), and record the actual results before final submission.
