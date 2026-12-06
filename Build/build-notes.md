# Build Notes (Build Folder)

The runnable React + Vite application lives inside [`vite-project/`](../vite-project/).

## Key Architecture Decisions
- **Exact Starter Kit Dataset + Enrichment Split**: [`opportunities.js`](../vite-project/src/data/opportunities.js) defines `RAW_OPPORTUNITIES` using the exact 6 rows from `opportunities.csv` and separates UI enrichment into `OPPORTUNITY_ENRICHMENT`.
- **Single Source of Truth**: `App.jsx` stores `selectedOpportunityId` rather than copying opportunity objects, and derives `filteredOpportunities` and `visibleOpportunities` during render without duplicate state.
- **Resilient Local Storage**: `useSavedOpportunities.js`, `useOpportunityProgress.js`, and `useTheme.js` wrap all `localStorage` reads/writes in `try/catch` and validate parsed JSON shapes (`Array.isArray`, integer IDs, allow-list filtering).
- **Deliberate Simplicity Trade-Off (Checkpoint 05)**: No backend, no external CSS/UI component library, and no client-side router were added. All icons are lightweight inline SVGs in `Icons.jsx`.
