# Research Notes & Responsive Wireframes

## 1. Mobile Wireframe (`320px` – `375px`)

```text
+----------------------------------+
| [CS] CareerSwami  [Theme] [Saved]|
+----------------------------------+
| CareerSwami · iOS Glass          |
| Discover Student Opportunities   |
| [Design 2][Tech 2][Data 1][Biz 1]|
| [Curated: 6] [4 Remote·2 Campus] |
| [Readiness: 0/18] [Saved: 0]     |
+----------------------------------+
| Search opportunities               |
| [_______________________] [Clear]|
| Category: [All][Design][Data]... |
| Mode: [All|Remote|Campus]        |
| Level: [All|Beginner|Intermed.]  |
+----------------------------------+
| Showing 6 of 6 opportunities     |
| [Saved only] [Sort v] [Grid|List]|
+----------------------------------+
| +------------------------------+ |
| | [Design] [Remote]        #1  | |
| | Community poster             | |
| | Summary & skill tags         | |
| | Duration: 7d | Effort | Level| |
| | [View details][Compare][Save]| |
| +------------------------------+ |
+----------------------------------+
```

## 2. Desktop Wireframe (`>= 960px`)

```text
+--------------------------------------------------------------------------+
| [CS] CareerSwami Student Opportunity Hub          [Light/Dark] [Saved: 0]|
+--------------------------------------------------------------------------+
| [ Hero Intro + Metrics ]                 | [ Interactive Discipline Bar ]|
| [ 6 Projects ] [ 4 Remote · 2 Campus ]   [ Readiness 0/18 ] [ Saved: 0 ] |
+--------------------------------------------------------------------------+
| Search: [______________________________________________]                 |
| Categories: [All 6][Design 2][Data 1][Tech 2][Business 1]  [Mode] [Level]|
+--------------------------------------------------------------------------+
| Showing 6 of 6 opportunities   [Saved only] [Sort v] [Grid | List]       |
| +--------------------+  +--------------------+  +--------------------+   |
| | Card 1             |  | Card 2             |  | Card 3             |   |
| +--------------------+  +--------------------+  +--------------------+   |
| +--------------------+  +--------------------+  +--------------------+   |
| | Card 4             |  | Card 5             |  | Card 6             |   |
| +--------------------+  +--------------------+  +--------------------+   |
+--------------------------------------------------------------------------+
```

## 3. Official Learning Notes Applied
- **React Learn (`react.dev/learn`)**: Keep shared state lifted to the lowest common parent (`App.jsx`), derive filtered lists during render instead of storing duplicate state, use stable IDs as `key` props, and synchronize `localStorage` via `useEffect` with lazy `useState` initialization.
- **MDN Web Docs**: Use semantic landmarks (`<header>`, `<nav>`, `<main>`, `<section>`, `<aside>`, `<footer>`), native `<button type="button">` and `<label htmlFor>`, `aria-pressed` on toggle buttons, and `aria-live="polite"` status regions.
