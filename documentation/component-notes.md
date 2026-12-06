# Component Notes

This document summarizes the single responsibility and deliberate boundaries of every module in `vite-project/src/`.

---

## `src/data/opportunities.js`

- **Owns**: The 12 curated student opportunities (`OPPORTUNITIES`, 3 per category) enriched with project briefs, skills, deliverables, learning outcomes, milestone roadmaps, and prep checklists, plus `CATEGORIES`, `MODES`, and `LEVELS`.
- **Deliberately does not know**: React state, filtering rules, UI layout, or browser storage.

---

## `src/hooks/useSavedOpportunities.js`

- **Owns**: Safe Local Storage persistence (`careerswami_saved_opportunities`) for saved IDs, defensive JSON validation, `isSaved(id)`, and `toggleSave(id)`.
- **Deliberately does not know**: UI markup, component names, search filters, or opportunity content.

---

## `src/hooks/useOpportunityProgress.js`

- **Owns**: Safe Local Storage persistence (`careerswami_opportunity_progress`) for per-opportunity checklist step indices and personal notes, `getProgress(id)`, `toggleStep(id, index)`, `updateNote(id, note)`, and `totalCompletedSteps`.
- **Deliberately does not know**: Card components, filtering, or saved-bookmark state.

---

## `src/hooks/useTheme.js`

- **Owns**: Light Glass / Dark Glass theme state (`careerswami_glass_theme`), OS `prefers-color-scheme` fallback detection, and syncing `data-theme` on `<html>`.
- **Deliberately does not know**: Opportunity records, filtering, or navigation state.

---

## `src/App.jsx`

- **Owns**: Top-level UI state (`searchTerm`, `selectedCategory`, `selectedMode`, `selectedLevel`, `showSavedOnly`, `sortOrder`, `viewLayout`, `selectedOpportunityId`, `compareIds`, `isCompareRequested`, `statusAnnouncement`), combined AND filtering, non-mutating sorting, shortlist copying, focus restoration, and floating compare dock orchestration.
- **Deliberately does not know**: `localStorage` serialization details, JSON parsing, or SVG path markup.

---

## `src/components/Navbar.jsx`

- **Owns**: Rendering the sticky frosted glass header, Light/Dark Glass theme switcher, clickable/status `Saved: N` pill, and `All opportunities` back button during sub-views.
- **Deliberately does not know**: How `savedCount` or `theme` is persisted, opportunity records, or filter rules.

---

## `src/components/DashboardHero.jsx`

- **Owns**: Rendering the glass hero banner, interactive Discipline Breakdown bar, and 4 live KPI cards (including global readiness progress and Saved Favourites toggle).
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

- **Owns**: Rendering a semantic `<ul>` grid/list container of `<li>` items and passing props and ref registration callbacks to `OpportunityCard`.
- **Deliberately does not know**: Filtering or sorting implementation details, or how `localStorage` works.

---

## `src/components/OpportunityCard.jsx`

- **Owns**: Purely presentational glass card layout (`category`, `mode`, `id`, `title`, `hostTeam`, `summary`, `skills`, `days`, `weeklyHours`, `level`, optional `prepDoneCount`/`prepTotalCount` pill) and contextual action buttons (`View details for <title>`, `Compare <title>`, `Save <title>` / `Unsave <title>`).
- **Deliberately does not know**: Browser `localStorage`, hooks, search/filter state, sibling cards, or detail/comparison views.

---

## `src/components/OpportunityDetails.jsx`

- **Owns**: Rendering the full 2-column project detail view (breadcrumbs, overview, deliverables, milestone roadmap, skills/outcomes, related projects in the same category, exact specifications, copy-brief clipboard button, save toggle, and interactive readiness checklist/notes), plus focusing `#opportunity-detail-title` on mount.
- **Deliberately does not know**: Other opportunities, search/filter state, or `localStorage` serialization internals.

---

## `src/components/ComparisonPanel.jsx`

- **Owns**: Rendering the accessible side-by-side comparison matrix for 2–3 selected opportunities, focusing `#compare-heading` on open, and closing on `Escape` or Back action.
- **Deliberately does not know**: Filter state, search query, or `localStorage` internals.

---

## `src/components/EmptyState.jsx`

- **Owns**: Rendering a friendly zero-results glass card summarizing active filters and providing the `Clear search and filters` reset button.
- **Deliberately does not know**: Filter state internals beyond calling `onResetFilters`.

---

## `src/components/Footer.jsx` & `src/components/Icons.jsx`

- **Footer owns**: Grounded glass footer summarizing client-only storage and quick top/home navigation.
- **Icons owns**: Reusable decorative inline SVG icon components (`aria-hidden="true"`).
