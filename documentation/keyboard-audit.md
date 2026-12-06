# Keyboard Accessibility Audit

> **Audit Status**: Code-level implementation verified; **live interactive keyboard and screen-reader testing is pending manual execution** (automated Chrome DevTools connection was unavailable in this environment). Do not mark items as passed until tested manually in a browser.

---

## 1. Expected Behaviour vs. Actual Behaviour

| Interaction Area | Expected Behaviour | Actual Behaviour (Live Browser) | Status |
| :--- | :--- | :--- | :--- |
| Skip link | Pressing `Tab` on initial page load reveals `Skip to main content`; pressing `Enter` moves focus into `#main-content`. | Not yet executed in live browser | `[ ] Pending` |
| Visible focus indicator | Every interactive control (`a`, `input`, `button`, `select`, `checkbox`, `textarea`, scrollable comparison region) displays a clear high-contrast focus ring in both Light and Dark Glass themes. | Not yet executed in live browser | `[ ] Pending` |
| Navbar & Hero controls | `Tab` reaches theme toggle (`Light`/`Dark`), `Saved: N` button, `All opportunities` button (in sub-views), Hero discipline segments, and Saved Favourites card button cleanly. | Not yet executed in live browser | `[ ] Pending` |
| Search input & Clear button | `Tab` reaches `#opportunity-search` with its visible label; typing reveals `Clear` button reachable by `Tab` and activated with `Enter`/`Space`. | Not yet executed in live browser | `[ ] Pending` |
| Category, Mode, Level, Saved & Layout toggles | `Tab` moves across Category chips, Mode and Level segmented buttons, `Saved only (N)`, `Copy shortlist` (when visible), `Grid`/`List` segmented buttons, and `Sort` select cleanly. | Not yet executed in live browser | `[ ] Pending` |
| Card actions & Compare Dock | `Tab` reaches `View details`, `Compare`, and `Save`/`Saved` on cards; selecting 1–3 items populates the floating Compare dock with keyboard-accessible remove chips, `Clear`, and `Compare (N)`. | Not yet executed in live browser | `[ ] Pending` |
| Comparison view & Escape | Opening Compare focuses `#compare-heading`; scrollable table region has `tabIndex={0}` for keyboard arrow scrolling; pressing `Escape` or Back closes Compare and returns focus to the Compare trigger. | Not yet executed in live browser | `[ ] Pending` |
| Detail view focus & tracker | Opening an opportunity focuses `#opportunity-detail-title`; `Tab` navigates Related projects, Copy brief, Save, Return, checklist `<input type="checkbox">` steps, Clear note, and `<textarea>` notes; Back returns focus to the card's `View details` button. | Not yet executed in live browser | `[ ] Pending` |
| Empty state recovery | When 0 results show, `Tab` reaches `Clear search and filters`; pressing `Enter`/`Space` restores all 6 opportunities. | Not yet executed in live browser | `[ ] Pending` |

---

## 2. Static Source Code Evidence

1. **Native interactive elements only**: All controls use `<button type="button">`, `<input>`, `<select>`, `<textarea>`, or `<a href="#main-content">`. All decorative SVG icons in `Icons.jsx` carry `aria-hidden="true"`.
2. **Focus ring & environmental CSS**: `vite-project/src/index.css` sets `:focus-visible { outline: 3px solid var(--focus-color); outline-offset: 2px; }` in both Light (`#1d4ed8`) and Dark (`#60a5fa`) glass themes, plus `@media (prefers-reduced-transparency: reduce)`, `@media (prefers-reduced-motion: reduce)`, `@media (forced-colors: active)`, and `html { scroll-padding-top: 5.75rem }`.
3. **Explicit form labelling**: `SearchBar.jsx`, `App.jsx` (`#sort-opportunities`), and `OpportunityDetails.jsx` (checklist checkboxes and personal notes textarea) bind explicit `<label htmlFor>` elements.
4. **Contextual accessible names & live regions**: Cards, Details, and Comparison cells expose contextual `aria-label` names and `aria-pressed` states; `App.jsx` maintains polite `role="status" aria-live="polite"` regions for result counts, saves, and comparison updates.
5. **Focus management**: `OpportunityDetails.jsx` focuses `#opportunity-detail-title`; `ComparisonPanel.jsx` focuses `#compare-heading` and listens for `Escape`; `App.jsx` restores focus on return.

---

## 3. Limitations of Current Evidence

- Live browser `Tab` traversal, focus ring contrast in Light vs. Dark Glass, `320px` overflow behavior, and screen-reader announcements must still be manually verified using [`test-report.md`](./test-report.md).
