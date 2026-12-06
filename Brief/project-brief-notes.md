# Project Brief Notes (Brief Folder)

## 1. Recorded Environment & Package Versions
- **Node.js**: `v26.14.0`
- **npm**: `11.21.3`
- **React**: `^19.3.1` (`react`, `react-dom`)
- **Vite**: `^8.4.0` (`@vitejs/plugin-react ^6.3.0`)
- **ESLint**: `^10.15.0` (`eslint-plugin-react-hooks ^7.1.1`, `eslint-plugin-react-refresh ^0.5.8`)
- **Browser Storage**: Native `window.localStorage` (no backend, no API key)

## 2. Learning Goal & Weekly Schedule
- **Learning Goal**: Master React state ownership, derived filtering (`AND` logic), reusable presentational components, focus restoration on view transitions, defensive `localStorage` parsing, and mobile-first accessible CSS (`320px` upward).
- **Schedule**: 6–8 hours/week across Checkpoints 01–06.

## 3. Raw Data vs. Working Data Distinction
- **Raw Data (Untouched)**: [`Brief/opportunities.csv`](./opportunities.csv) and [`Brief/starter-brief.txt`](./starter-brief.txt) contain the exact 6 records (`id, title, category, mode, days`) from the CareerSwami Starter Kit without modification.
- **Working Data**: [`vite-project/src/data/opportunities.js`](../vite-project/src/data/opportunities.js) stores `RAW_OPPORTUNITIES` (exact 6 CSV records with numeric `id` and `days` units) separately from `OPPORTUNITY_ENRICHMENT` (working UI briefs, skills, deliverables, milestones, and checklist steps keyed by ID).
- **Units**: `id` is an integer (`1`–`6`); `days` is numeric sprint duration in calendar days (`7`, `10`, `14`, `21`).
