# Test Report & Verification Checklist

## 1. Automated Verification Executed

The following checks were executed directly against the final source code in `vite-project/`:

| Check | Command | Outcome | Notes |
| :--- | :--- | :--- | :--- |
| Static lint & React Hooks rules | `npm.cmd run lint` (inside `vite-project/`) | Passed (exit code `0`) | Verified JS, JSX, `eslint-plugin-react-hooks`, and `eslint-plugin-react-refresh` with zero errors or warnings. |
| Production bundle build | `npm.cmd run build` (inside `vite-project/`) | Passed (exit code `0`) | Vite bundled modules cleanly into `vite-project/dist/` (`index.html`, CSS, JS). |

> **Important**: Automated browser QA via Chrome DevTools could not run because Chrome remote debugging (`DevToolsActivePort`) was unavailable in this environment. Therefore, **all runtime functional, responsive, keyboard, and screen-reader tests below are listed as a manual execution checklist (`[ ] Pending`)** for you to execute and record real observations.

---

## 2. Manual Test Checklist

### A. Initial Listing & Hero Metrics
| ID | Test Case | Steps | Expected Result | Status | Actual Result |
| :--- | :--- | :--- | :--- | :--- | :--- |
| L-1 | Six exact records render | Open the app in a browser (`npm.cmd run dev`). | All 6 exact opportunities appear (`Community poster`, `Library cleanup`, `Club website`, `Event operations`, `Accessibility audit`, `Newsletter`) with exact ID, Category, Mode, and Days, plus host, summary, and skills. | `[ ] Pending` | |
| L-2 | Hero KPIs & initial counts | Inspect hero stat cards, results summary, and navbar on fresh load. | Hero shows `6` Total Projects, `4 Remote · 2 Campus`, `7–21 Days`, `0` Saved Favourites; results show `Showing 6 of 6 opportunities`; navbar shows `Saved: 0`. | `[ ] Pending` | |

### B. Search Tests
| ID | Test Case | Steps | Expected Result | Status | Actual Result |
| :--- | :--- | :--- | :--- | :--- | :--- |
| S-1 | Search by title (case-insensitive) | Type `POSTER` in search input. | Only `Community poster` appears (`Showing 1 of 6 opportunities`). | `[ ] Pending` | |
| S-2 | Search by category | Clear search, then type `tech`. | `Club website` and `Accessibility audit` appear (`Showing 2 of 6 opportunities`). | `[ ] Pending` | |
| S-3 | Search by mode | Clear search, then type `campus`. | `Library cleanup` and `Event operations` appear (`Showing 2 of 6 opportunities`). | `[ ] Pending` | |
| S-4 | Search by skill | Clear search, then type `wcag`. | `Accessibility audit` appears (`Showing 1 of 6 opportunities`). | `[ ] Pending` | |
| S-5 | Clear button inside search | Click the `Clear` button inside the search bar. | Search input clears and all 6 opportunities return. | `[ ] Pending` | |

### C. Category & Mode Filter Tests
| ID | Test Case | Steps | Expected Result | Status | Actual Result |
| :--- | :--- | :--- | :--- | :--- | :--- |
| F-1 | Filter `Design` | Click `Design` category button. | Shows `Community poster` and `Newsletter` (`2 of 6`), `aria-pressed="true"`. | `[ ] Pending` | |
| F-2 | Filter `Data` | Click `Data` category button. | Shows `Library cleanup` (`1 of 6`). | `[ ] Pending` | |
| F-3 | Filter `Tech` | Click `Tech` category button. | Shows `Club website` and `Accessibility audit` (`2 of 6`). | `[ ] Pending` | |
| F-4 | Filter `Business` | Click `Business` category button. | Shows `Event operations` (`1 of 6`). | `[ ] Pending` | |
| F-5 | Filter Delivery Mode | Click `Campus` mode chip, then `Remote`, then `All`. | `Campus` shows 2 items; `Remote` shows 4 items; `All` restores all 6. | `[ ] Pending` | |

### D. Combined Search & Filter (AND Logic) Tests
| ID | Test Case | Steps | Expected Result | Status | Actual Result |
| :--- | :--- | :--- | :--- | :--- | :--- |
| C-1 | Search + Category match | Select `Design` and type `newsletter`. | Only `Newsletter` appears (`Showing 1 of 6 opportunities`). | `[ ] Pending` | |
| C-2 | Search + Category mismatch | Select `Tech` and type `poster`. | 0 results (`Showing 0 of 6 opportunities`), proving AND logic. | `[ ] Pending` | |
| C-3 | Category + Mode mismatch | Select `Design` and select `Campus`. | 0 results (`Showing 0 of 6 opportunities`) because both Design projects are Remote. | `[ ] Pending` | |

### E. Opportunity Detail View & Readiness Tracker Tests
| ID | Test Case | Steps | Expected Result | Status | Actual Result |
| :--- | :--- | :--- | :--- | :--- | :--- |
| D-1 | Open rich detail view | Click `View details` on `Library cleanup`. | Detail view displays ID `2`, Title `Library cleanup`, Category `Data`, Mode `Campus`, `14 days`, overview, deliverables, milestones, skills/outcomes, and specifications card. | `[ ] Pending` | |
| D-2 | Readiness checklist & notes persistence | Check 2 steps in `My Readiness Checklist`, type a note, reload (`F5`), and reopen `Library cleanup`. | Progress bar shows `2/3 (67%)` and typed note persists via `careerswami_opportunity_progress` in Local Storage. | `[ ] Pending` | |
| D-3 | Save sync & Back navigation | Click `Save Opportunity` inside details, then click `Back to opportunities` or `All opportunities`. | Returns to list with `Library cleanup` card showing `Saved` and navbar/hero showing `1` saved. | `[ ] Pending` | |

### F. Save / Unsave, Sort & Local Storage Persistence Tests
| ID | Test Case | Steps | Expected Result | Status | Actual Result |
| :--- | :--- | :--- | :--- | :--- | :--- |
| P-1 | Save and reload | Save `Community poster` (ID 1) and `Club website` (ID 3), inspect DevTools Local Storage, then refresh (`F5`). | `careerswami_saved_opportunities` equals `[1,3]`; after refresh both cards stay `Saved` and saved count stays `2`. | `[ ] Pending` | |
| P-2 | Unsave and reload | Click `Saved` (`Unsave`) on `Community poster`, then refresh. | Saved count updates to `1`, storage holds `[3]`, and persists across refresh. | `[ ] Pending` | |
| P-3 | Missing / null Local Storage | Delete `careerswami_saved_opportunities` and `careerswami_opportunity_progress` in DevTools and refresh. | App loads cleanly with `Saved: 0`, `0%` checklists, and no console errors. | `[ ] Pending` | |
| P-4 | Corrupt JSON in Local Storage | Run `localStorage.setItem('careerswami_saved_opportunities', '{invalid-json')` and `localStorage.setItem('careerswami_opportunity_progress', '{bad')` then refresh. | App catches parse errors safely, loads cleanly with `Saved: 0`, and throws zero uncaught errors. | `[ ] Pending` | |
| P-5 | Non-array / invalid types in storage | Run `localStorage.setItem('careerswami_saved_opportunities', '{"bad":true}')` or `'["x",999,2,2]'` and refresh. | Invalid object becomes `[]`; mixed array filters cleanly to `[2]` with zero errors. | `[ ] Pending` | |
| P-6 | Saved-only filter & duration sort | Save ID 2 (`14 days`) and ID 3 (`21 days`), click `Saved only`, then switch Sort between `Shortest first` and `Longest first`. | Only saved cards render and reorder cleanly (`14 days` vs `21 days`) without mutating base list order. | `[ ] Pending` | |

### G. Empty State Tests
| ID | Test Case | Steps | Expected Result | Status | Actual Result |
| :--- | :--- | :--- | :--- | :--- | :--- |
| E-1 | Zero results message | Search `nonexistent` or combine `Design` + `Campus`. | `No matching opportunities found` renders with active filter summary and `Clear search and filters` button. | `[ ] Pending` | |
| E-2 | Reset from empty state | Click `Clear search and filters`. | Search, category, mode, and saved-only filters all reset and all 6 opportunities reappear. | `[ ] Pending` | |

### H. Responsive Layout Tests
| ID | Viewport | Checks | Expected Result | Status | Actual Result |
| :--- | :--- | :--- | :--- | :--- | :--- |
| R-1 | `320px` width (mobile small) | Inspect list view, hero cards, controls, and detail view in DevTools (`320 x 640`). | Single-column layout, zero horizontal scrollbar (`scrollWidth <= innerWidth`), zero clipped buttons or inputs. | `[ ] Pending` | |
| R-2 | `375px` width (mobile standard) | Inspect list, controls, empty state, and detail view (`375 x 812`). | Clean spacing, filter pills wrap neatly, readable typography. | `[ ] Pending` | |
| R-3 | Tablet (`768px`) | Inspect dashboard and detail view at `768 x 1024`. | 2-column hero stats & card grid, clean spacing. | `[ ] Pending` | |
| R-4 | Desktop (`1280px`) | Inspect dashboard and detail view at `1280 x 800`. | 4-column hero stats, 3-column card grid, and 2-column detail + sidebar layout. | `[ ] Pending` | |

### I. Accessibility Tests
| ID | Test Case | Steps | Expected Result | Status | Actual Result |
| :--- | :--- | :--- | :--- | :--- | :--- |
| A-1 | Label association | Click `Search opportunities`, `Sort`, and checklist step labels in UI. | Clicking each label focuses/toggles its paired input, select, or checkbox. | `[ ] Pending` | |
| A-2 | Keyboard Tab traversal | Navigate entire app using `Tab`, `Shift+Tab`, `Enter`, `Space`. | All controls reachable with visible blue `:focus-visible` outline and zero traps. | `[ ] Pending` | |
| A-3 | Live region & progressbar | Test with screen reader (NVDA/Narrator/VoiceOver) while filtering, saving, and checking readiness items. | Live counts, save announcements, and checklist `progressbar` values read accurately. | `[ ] Pending` | |
| A-4 | Contrast & Lighthouse audit | Run Chrome DevTools Lighthouse Accessibility audit on desktop and mobile. | Verify landmarks, contrast, and accessible names pass cleanly. | `[ ] Pending` | |
