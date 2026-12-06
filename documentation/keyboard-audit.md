# Keyboard Accessibility Audit

> **Audit Status**: Code-level implementation verified; **live interactive keyboard and screen-reader testing is pending manual execution** (automated Chrome DevTools connection was unavailable in this environment). Do not mark items as passed until tested manually in a browser.

---

## 1. Expected Behaviour vs. Actual Behaviour

| Interaction Area | Expected Behaviour | Actual Behaviour (Live Browser) | Status |
| :--- | :--- | :--- | :--- |
| Skip link | Pressing `Tab` on initial page load reveals `Skip to main content`; pressing `Enter` moves focus into `#main-content`. | Not yet executed in live browser | `[ ] Pending` |
| Visible focus indicator | Every interactive control (`a`, `input`, `button`, `select`, `checkbox`, `textarea`) displays a clear, high-contrast focus ring when reached via `Tab` / `Shift+Tab`. | Not yet executed in live browser | `[ ] Pending` |
| Navbar & Hero quick toggle | `Tab` reaches navbar `Saved: N` button (in list view) or `All opportunities` (in detail view) and the Hero `Saved Favourites` card button cleanly. | Not yet executed in live browser | `[ ] Pending` |
| Search input & Clear button | `Tab` reaches `#opportunity-search` with its visible label; typing reveals `Clear` button reachable by `Tab` and activated with `Enter`/`Space`. | Not yet executed in live browser | `[ ] Pending` |
| Category, Mode & Saved filters | `Tab` moves across Category chips (`All`, `Design`, `Data`, `Tech`, `Business`), Mode chips (`All`, `Remote`, `Campus`), and `Saved only (N)`; `Enter`/`Space` toggles `aria-pressed`. | Not yet executed in live browser | `[ ] Pending` |
| Duration sort dropdown | `Tab` reaches `<select id="sort-opportunities">`; `ArrowUp`/`ArrowDown` updates sort order cleanly. | Not yet executed in live browser | `[ ] Pending` |
| Card action buttons | `Tab` reaches `View details` and `Save`/`Saved` on each visible card; `Enter`/`Space` opens detail view or toggles saved state. | Not yet executed in live browser | `[ ] Pending` |
| Detail view focus entry & tracker | Opening an opportunity focuses `#opportunity-detail-title`; `Tab` navigates through Save button, Return button, readiness `<input type="checkbox">` steps, and `<textarea>` personal notes. | Not yet executed in live browser | `[ ] Pending` |
| Detail view focus return | Activating `Back to opportunities`, `Return to list`, or `All opportunities` returns focus to the `View details` button of the inspected card. | Not yet executed in live browser | `[ ] Pending` |
| Empty state recovery | When 0 results show, `Tab` reaches `Clear search and filters`; pressing `Enter`/`Space` restores all 6 opportunities. | Not yet executed in live browser | `[ ] Pending` |

---

## 2. Static Source Code Evidence

1. **Native interactive elements only**: All interactive controls use `<button type="button">`, `<input>`, `<select>`, `<textarea>`, or `<a href="#main-content">`. All decorative SVG icons in `Icons.jsx` carry `aria-hidden="true"`.
2. **Focus ring styling**: `vite-project/src/index.css` sets `:focus-visible { outline: 3px solid var(--focus-color); outline-offset: 2px; }` globally (`--focus-color: #1d4ed8`).
3. **Explicit form labelling**:
   - `SearchBar.jsx`: `<label htmlFor="opportunity-search">` + `aria-describedby="opportunity-search-hint"`.
   - `App.jsx`: `<label htmlFor="sort-opportunities">` paired with `<select id="sort-opportunities">`.
   - `OpportunityDetails.jsx`: Every checklist `<input type="checkbox" id={checkboxId}>` has `<label htmlFor={checkboxId}>`, and the notes `<textarea>` has `<label htmlFor="prep-note-...">`.
4. **Contextual accessible names & live regions**:
   - Cards and Details use `aria-label="View details for <title>"`, `aria-label="Save <title>"` / `"Unsave <title>"`, and `aria-pressed={isSaved}`.
   - `App.jsx` maintains `role="status" aria-live="polite"` regions for both changing result counts and save/unsave announcements.
5. **Focus management**: `OpportunityDetails.jsx` focuses `#opportunity-detail-title` on mount; `App.jsx` restores focus to the source card's `View details` button on close.

---

## 3. Limitations of Current Evidence

- Live browser `Tab` traversal, focus ring rendering, `320px` overflow behavior, and screen-reader announcements (`aria-live`, `role="progressbar"`, `<dl>`) have not yet been executed in Chrome/NVDA/VoiceOver and require manual execution using [`test-report.md`](./test-report.md).
