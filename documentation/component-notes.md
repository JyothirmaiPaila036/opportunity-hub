# Component Notes

This document summarizes the single responsibility and deliberate boundaries of every module in `vite-project/src/`.

---

## `src/data/opportunities.js`

- **Owns**: The exact 6 core student opportunities (`OPPORTUNITIES`) enriched with project briefs, skills, deliverables, learning outcomes, milestone roadmaps, and prep checklists, plus `CATEGORIES` and `MODES`.
- **Deliberately does not know**: React state, filtering rules, UI layout, or browser storage.

---

## `src/hooks/useSavedOpportunities.js`

- **Owns**:
  - The Local Storage key (`careerswami_saved_opportunities`).
  - Safe reading and validation of stored JSON (`readSavedIdsFromStorage`) protecting against missing `localStorage`, `null`, malformed JSON, non-array values, non-integer entries, unknown IDs, and duplicates.
  - Synchronization of `savedIds` back to `localStorage` in `useEffect`, plus `isSaved(id)` and `toggleSave(id)`.
- **Deliberately does not know**: UI markup, component names, search filters, or opportunity content.

---

## `src/hooks/useOpportunityProgress.js`

- **Owns**:
  - Local Storage persistence (`careerswami_opportunity_progress`) for each opportunity's preparation checklist indices and personal notes.
  - Defensive parsing and sanitization (`readProgressFromStorage`) plus `getProgress(id)`, `toggleStep(id, stepIndex)`, and `updateNote(id, note)`.
- **Deliberately does not know**: Card components, filtering, or saved-bookmark state.

---

## `src/App.jsx`

- **Owns**:
  - Top-level UI state (`searchTerm`, `selectedCategory`, `selectedMode`, `showSavedOnly`, `sortOrder`, `selectedOpportunityId`, `saveAnnouncement`).
  - Integration with `useSavedOpportunities` and `useOpportunityProgress`.
  - Combined AND filtering logic and non-mutating duration sorting.
  - Focus restoration (`lastViewedIdRef` + `detailsButtonRefs`) when closing `OpportunityDetails`.
  - Global accessibility landmarks (`<main>`, skip link, live regions for result counts and save announcements).
- **Deliberately does not know**: `localStorage` serialization details, JSON parsing, or SVG path markup.

---

## `src/components/Navbar.jsx`

- **Owns**: Rendering the CareerSwami brand header, the clickable/status `Saved: N` badge, and the `All opportunities` back button during detail view.
- **Deliberately does not know**: How `savedCount` is persisted, opportunity records, or search/category filter rules.

---

## `src/components/DashboardHero.jsx`

- **Owns**: Rendering the hero banner and live KPI metric cards (total projects, Remote/Campus split, timeline range, and clickable Saved Favourites filter card).
- **Deliberately does not know**: Individual opportunity objects, `localStorage`, or search query state.

---

## `src/components/SearchBar.jsx`

- **Owns**: Rendering the accessible `<label>` + `<input>` search control with search icon, descriptive hint (`aria-describedby`), and conditional `Clear` button.
- **Deliberately does not know**: Which fields `App` searches, active category/mode filters, or how many results match.

---

## `src/components/CategoryFilter.jsx`

- **Owns**: Rendering a semantic `<fieldset>` / `<legend>` group of category filter `<button>` controls with `aria-pressed` state and item count badges.
- **Deliberately does not know**: Opportunity details, search query, or mode/saved filter state.

---

## `src/components/OpportunityList.jsx`

- **Owns**: Rendering a semantic `<ul>` grid container of `<li>` items and passing props and ref registration callbacks to `OpportunityCard`.
- **Deliberately does not know**: Filtering or sorting implementation details, or how `localStorage` works.

---

## `src/components/OpportunityCard.jsx`

- **Owns**: Purely presentational card layout (`category`, `mode`, `id`, `title`, `hostTeam`, `summary`, `skills`, `days`, `weeklyHours`, `level`) and contextual action buttons (`View details for <title>`, `Save <title>` / `Unsave <title>`).
- **Deliberately does not know**: Browser `localStorage`, `useSavedOpportunities`, `useOpportunityProgress`, search/filter state, sibling cards, or detail view state.

---

## `src/components/OpportunityDetails.jsx`

- **Owns**: Rendering the full 2-column project detail view (overview, deliverables, milestone roadmap, skills/outcomes, exact specifications, save toggle, and interactive readiness checklist/notes), plus focusing `#opportunity-detail-title` on mount.
- **Deliberately does not know**: Other opportunities, search/filter state, or how `localStorage` serialization is implemented inside the hooks.

---

## `src/components/EmptyState.jsx`

- **Owns**: Rendering a friendly zero-results card summarizing active query/category/mode/saved-only filters and providing the `Clear search and filters` reset button.
- **Deliberately does not know**: Filter state internals beyond calling `onResetFilters`.

---

## `src/components/Footer.jsx`

- **Owns**: Rendering the grounded footer summarizing the frontend-only Local Storage scope and a quick navigation button.
- **Deliberately does not know**: Filtering, sorting, or individual opportunity records.

---

## `src/components/Icons.jsx`

- **Owns**: Reusable, decorative inline SVG icon components (`aria-hidden="true"`) so zero external icon dependencies are needed.
- **Deliberately does not know**: Application state, data, or component logic.
