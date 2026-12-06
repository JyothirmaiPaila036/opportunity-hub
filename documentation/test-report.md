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

### A. Initial Listing, Hero Metrics & Glass Theme
| ID | Test Case | Steps | Expected Result | Status | Actual Result |
| :--- | :--- | :--- | :--- | :--- | :--- |
| L-1 | All 6 records render | Open the app in a browser (`npm.cmd run dev`). | All 6 exact Starter Kit opportunities from `opportunities.csv` appear (`Community poster`, `Library cleanup`, `Club website`, `Event operations`, `Accessibility audit`, `Newsletter`) with exact ID, Category, Mode, Days, host, summary, and skills. | `[ ] Pending` | |
| L-2 | Hero KPIs & discipline bar | Inspect hero stat cards, discipline bar, and navbar on fresh load. | Hero shows `6` Curated Projects, `4 Remote · 2 Campus`, `7–21 day sprints`, `0/18 steps (0%)` Global Readiness, `0` Saved Favourites; clicking a discipline segment filters directly. | `[ ] Pending` | |
| L-3 | Light / Dark iOS Glass toggle | Click the `Dark` / `Light` toggle in the navbar and refresh (`F5`). | Theme switches between frosted Light Glass and Midnight Dark Glass smoothly and persists in `careerswami_glass_theme`. | `[ ] Pending` | |

### B. Search Tests
| ID | Test Case | Steps | Expected Result | Status | Actual Result |
| :--- | :--- | :--- | :--- | :--- | :--- |
| S-1 | Search by title (case-insensitive) | Type `POSTER` in search input. | Only `Community poster` appears (`Showing 1 of 6 opportunities`). | `[ ] Pending` | |
| S-2 | Search by category | Clear search, then type `tech`. | `Club website` and `Accessibility audit` appear (`Showing 2 of 6 opportunities`). | `[ ] Pending` | |
| S-3 | Search by mode | Clear search, then type `campus`. | `Library cleanup` and `Event operations` appear (`Showing 2 of 6 opportunities`). | `[ ] Pending` | |
| S-4 | Search by skill | Clear search, then type `wcag`. | `Accessibility audit` appears (`Showing 1 of 6 opportunities`). | `[ ] Pending` | |
| S-5 | Clear button inside search | Click the `Clear` button inside the search bar. | Search input clears and all 6 opportunities return. | `[ ] Pending` | |

### C. Category, Mode, Level & Layout Filter Tests
| ID | Test Case | Steps | Expected Result | Status | Actual Result |
| :--- | :--- | :--- | :--- | :--- | :--- |
| F-1 | Filter `Design`, `Data`, `Tech`, `Business`, `All` | Click each category chip sequentially. | Shows `2` (Design), `1` (Data), `2` (Tech), `1` (Business), and `6` (All) with `aria-pressed="true"` on the active chip. | `[ ] Pending` | |
| F-2 | Filter Delivery Mode & Skill Level | Test `Campus` (2) / `Remote` (4) and `Beginner` / `Intermediate`. | Each filter narrows accurately and combines via AND logic. | `[ ] Pending` | |
| F-3 | Grid / List layout toggle | Click `List`, then `Grid` in the results toolbar. | Desktop/tablet switches cleanly between multi-column cards (`Grid`) and horizontal row cards (`List`). | `[ ] Pending` | |

### D. Combined Search & Filter (AND Logic) Tests
| ID | Test Case | Steps | Expected Result | Status | Actual Result |
| :--- | :--- | :--- | :--- | :--- | :--- |
| C-1 | Search + Category match | Select `Design` and type `newsletter`. | Only `Newsletter` appears (`Showing 1 of 6 opportunities`). | `[ ] Pending` | |
| C-2 | Search + Category mismatch | Select `Tech` and type `poster`. | 0 results (`Showing 0 of 6 opportunities`), proving AND logic. | `[ ] Pending` | |
| C-3 | Category + Mode mismatch | Select `Design` and select `Campus`. | 0 results (`Showing 0 of 6 opportunities`) because both Design projects are Remote. | `[ ] Pending` | |

### E. Opportunity Detail View, Copy Brief & Readiness Tracker Tests
| ID | Test Case | Steps | Expected Result | Status | Actual Result |
| :--- | :--- | :--- | :--- | :--- | :--- |
| D-1 | Open rich detail view | Click `View details` on `Library cleanup`. | Detail view displays breadcrumb, ID `2`, Title `Library cleanup`, Category `Data`, Mode `Campus`, `14 days`, overview, deliverables, milestones, skills/outcomes, and specifications card. | `[ ] Pending` | |
| D-2 | Readiness checklist & notes persistence | Check 2 steps in `My Readiness Checklist`, type a note, reload (`F5`), and reopen `Library cleanup`. | Progress bar shows `2/3 (67%)`, Hero Global Readiness updates to `2/18 steps (11%)`, card shows `2/3 prep ready`, and typed note persists via `careerswami_opportunity_progress`. | `[ ] Pending` | |
| D-3 | Copy brief & Related projects | Click `Copy project brief` in `Club website` and click `Accessibility audit` under `More in Tech`. | Clipboard receives formatted brief; clicking a related project switches smoothly to that project's detail view. | `[ ] Pending` | |
| D-4 | Save sync & Back navigation | Click `Save Opportunity` inside details, then click `Back to opportunities` or `All opportunities`. | Returns to list with `Library cleanup` card showing `Saved` and focus returning to its `View details` button. | `[ ] Pending` | |

### F. Side-by-Side Comparison Tests
| ID | Test Case | Steps | Expected Result | Status | Actual Result |
| :--- | :--- | :--- | :--- | :--- | :--- |
| M-1 | Compare dock & limit | Click `Compare` on 1, 2, 3, and attempt a 4th card. | Floating glass dock appears; button enables at 2 items; 4th card triggers polite limit notice (max 3). | `[ ] Pending` | |
| M-2 | Comparison matrix & Escape | Click `Compare (2)` in the dock, inspect table, then press `Escape`. | Matrix compares ID, Mode, Duration, Effort, Level, Host, Skills, Deliverables, and Readiness; `Escape` returns cleanly to the list. | `[ ] Pending` | |

### G. Save / Unsave, Sort & Local Storage Persistence Tests
| ID | Test Case | Steps | Expected Result | Status | Actual Result |
| :--- | :--- | :--- | :--- | :--- | :--- |
| P-1 | Save and reload | Save `Community poster` (ID 1) and `Club website` (ID 3), inspect DevTools Local Storage, then refresh (`F5`). | `careerswami_saved_opportunities` equals `[1,3]`; after refresh both cards stay `Saved` and saved count stays `2`. | `[ ] Pending` | |
| P-2 | Unsave and reload | Click `Saved` (`Unsave`) on `Community poster`, then refresh. | Saved count updates to `1`, storage holds `[3]`, and persists across refresh. | `[ ] Pending` | |
| P-3 | Missing / null Local Storage | Delete `careerswami_saved_opportunities` and `careerswami_opportunity_progress` in DevTools and refresh. | App loads cleanly with `Saved: 0`, `0%` checklists, and no console errors. | `[ ] Pending` | |
| P-4 | Corrupt JSON in Local Storage | Run `localStorage.setItem('careerswami_saved_opportunities', '{invalid-json')` and `localStorage.setItem('careerswami_opportunity_progress', '{bad')` then refresh. | App catches parse errors safely, loads cleanly with `Saved: 0`, and throws zero uncaught errors. | `[ ] Pending` | |
| P-5 | Non-array / invalid types in storage | Run `localStorage.setItem('careerswami_saved_opportunities', '{"bad":true}')` or `'["x",999,2,2]'` and refresh. | Invalid object becomes `[]`; mixed array filters cleanly to `[2]` with zero errors. | `[ ] Pending` | |
| P-6 | Saved-only, Copy shortlist & Sort | Save ID 2 (`14 days`) and ID 3 (`21 days`), click `Saved only`, click `Copy shortlist`, then switch Sort between `Shortest first` and `Longest first`. | Only saved cards render, shortlist copies cleanly, and cards reorder (`14 days` vs `21 days`) without mutating base order. | `[ ] Pending` | |

### H. Empty State Tests
| ID | Test Case | Steps | Expected Result | Status | Actual Result |
| :--- | :--- | :--- | :--- | :--- | :--- |
| E-1 | Zero results message | Search `nonexistent` or combine `Design` + `Campus`. | `No matching opportunities found` renders with active filter summary and `Clear search and filters` button. | `[ ] Pending` | |
| E-2 | Reset from empty state | Click `Clear search and filters`. | Search, category, mode, and saved-only filters all reset and all 6 opportunities reappear. | `[ ] Pending` | |

### I. Responsive Layout & Environmental Media Query Tests
| ID | Viewport / Setting | Checks | Expected Result | Status | Actual Result |
| :--- | :--- | :--- | :--- | :--- | :--- |
| R-1 | `320px` width (mobile small) | Inspect list view, hero, controls, compare dock, comparison matrix, and detail view (`320 x 640`). | Single-column layout, `scrollWidth <= innerWidth` (zero page overflow), zero clipped buttons or inputs. | `[ ] Pending` | |
| R-2 | `375px` width (mobile standard) | Inspect list, controls, empty state, and detail view (`375 x 812`). | Clean spacing, 3-column card meta strip, theme text visible, readable typography. | `[ ] Pending` | |
| R-3 | Tablet (`768px`) | Inspect dashboard, list mode, and detail view at `768 x 1024`. | 2-column hero stats & card grid, horizontal row mode, clean spacing. | `[ ] Pending` | |
| R-4 | Desktop (`1280px`) | Inspect dashboard and detail view at `1280 x 800`. | 4-column hero stats, 3-column card grid, sticky detail sidebar (`top: 5.25rem`). | `[ ] Pending` | |
| R-5 | Reduced transparency & motion | Toggle OS/DevTools `prefers-reduced-transparency` and `prefers-reduced-motion`. | Glass panels switch to high-opacity surfaces without blur; transitions/lifts disable cleanly. | `[ ] Pending` | |

### J. Accessibility Tests
| ID | Test Case | Steps | Expected Result | Status | Actual Result |
| :--- | :--- | :--- | :--- | :--- | :--- |
| A-1 | Label association | Click `Search opportunities`, `Sort`, and checklist step labels in UI. | Clicking each label focuses/toggles its paired input, select, or checkbox. | `[ ] Pending` | |
| A-2 | Keyboard Tab traversal | Navigate entire app using `Tab`, `Shift+Tab`, `Enter`, `Space`, `Escape`. | All controls reachable with visible focus outline in both Light and Dark themes and zero traps. | `[ ] Pending` | |
| A-3 | Live region & progressbar | Test with screen reader (NVDA/Narrator/VoiceOver) while filtering, saving, comparing, and checking readiness items. | Live counts, save/compare announcements, and checklist `progressbar` values read accurately. | `[ ] Pending` | |
| A-4 | Contrast & Lighthouse audit | Run Chrome DevTools Lighthouse Accessibility audit in both Light Glass and Dark Glass modes. | Verify landmarks, contrast, and accessible names pass cleanly. | `[ ] Pending` | |
