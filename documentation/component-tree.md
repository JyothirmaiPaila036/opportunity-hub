# Component Tree & Architecture

## 1. Visual Component Hierarchy

```text
main.jsx
└── App
    ├── Skip Link (<a href="#main-content">)
    ├── Navbar (with Icons)
    ├── Screen-reader Save Status Live Region (aria-live="polite")
    │
    ├── [When selectedOpportunity !== null]
    │   └── OpportunityDetails (with Icons & Readiness Checklist/Notes)
    │
    └── [When selectedOpportunity === null]
        ├── DashboardHero (with Overview Metrics & Saved Favourites Toggle)
        ├── Controls Panel (<section>)
        │   ├── SearchBar (with SearchIcon)
        │   ├── CategoryFilter (All, Design, Data, Tech, Business + Counts)
        │   └── Delivery Mode Filter (All, Remote, Campus)
        └── Results Section (<section>)
            ├── Results Summary Live Region (aria-live="polite")
            ├── Toolbar Actions (Saved-only Toggle, Duration Sort Select, Optional Clear Filters Button)
            ├── [When visibleOpportunities.length > 0]
            │   └── OpportunityList
            │       └── OpportunityCard (× N visible items, with Icons)
            └── [When visibleOpportunities.length === 0]
                └── EmptyState (with SearchIcon)
    └── Footer
```

---

## 2. State Ownership

All shared UI state is owned in `App.jsx` or encapsulated inside dedicated Local Storage hooks (`useSavedOpportunities.js` and `useOpportunityProgress.js`). Nothing is duplicated in child component state.

| State | Owner | Type / Initial Value | Why It Lives Here |
| :--- | :--- | :--- | :--- |
| `searchTerm` | `App` | `string` (`""`) | Read by `SearchBar`, `App` filtering logic, and `EmptyState`; reset from `App` and `EmptyState`. |
| `selectedCategory` | `App` | `string` (`"All"`) | Read by `CategoryFilter`, `App` filtering logic, and `EmptyState`; reset alongside `searchTerm`. |
| `selectedMode` | `App` | `string` (`"All"`) | Controls `All` / `Remote` / `Campus` filtering in `App` and appears in `EmptyState` context. |
| `showSavedOnly` | `App` | `boolean` (`false`) | Shared across `Navbar`, `DashboardHero`, the toolbar toggle, `App` filter pipeline, and `EmptyState`. |
| `sortOrder` | `App` | `'default' \| 'days-asc' \| 'days-desc'` (`'default'`) | Controls non-mutating duration sort order (`Default (ID)`, `Shortest first`, `Longest first`) of visible cards. |
| `selectedOpportunityId` | `App` | `number \| null` (`null`) | Stores only the ID rather than cloning an opportunity object so there is a single source of truth (`OPPORTUNITIES`). Shared across `Navbar`, `OpportunityList`, `OpportunityDetails`, and `Footer`. |
| `saveAnnouncement` | `App` | `string` (`""`) | Updated on save/unsave actions from either `OpportunityCard` or `OpportunityDetails` to notify screen readers via a single polite live region in `App`. |
| `savedIds` | `useSavedOpportunities` (called by `App`) | `number[]` (hydrated from `localStorage`) | Centralizes saved-ID Local Storage read/parse/write logic in one reusable hook and keeps `Navbar`, `DashboardHero`, `OpportunityCard`, and `OpportunityDetails` synchronized. |
| `progressMap` | `useOpportunityProgress` (called by `App`) | `Record<string, { completedSteps, note }>` | Centralizes per-opportunity preparation checklist & personal notes persistence separately from presentational cards. |

### Derived Values (Computed During Render, Not Stored in State)

- `filteredOpportunities`: Filtered from `OPPORTUNITIES` on every render using `searchTerm`, `selectedCategory`, `selectedMode`, and `showSavedOnly`.
- `visibleOpportunities`: Non-mutating shallow copy of `filteredOpportunities` sorted according to `sortOrder`.
- `selectedOpportunity`: Derived via `OPPORTUNITIES.find((item) => item.id === selectedOpportunityId) ?? null`.
- `hasActiveFilters`: Derived boolean (`normalizedSearch !== '' || selectedCategory !== 'All' || selectedMode !== 'All' || showSavedOnly`).
- `savedCount`: Derived from `savedIds.length` and passed to `Navbar`, `DashboardHero`, `Footer`, and the `Saved only` toggle.

---

## 3. Filtering Behaviour (AND Logic)

In `App.jsx`, search, category, mode, and saved-only filters combine using **AND logic**:

1. **Category match**: `selectedCategory === 'All' || opportunity.category === selectedCategory`
2. **Mode match**: `selectedMode === 'All' || opportunity.mode === selectedMode`
3. **Search match** (case-insensitive, trimmed): `normalizedSearch === ''` or `normalizedSearch` appears in `opportunity.title`, `opportunity.category`, `opportunity.mode`, or `opportunity.skills`.
4. **Saved match**: `!showSavedOnly || isSaved(opportunity.id)`
5. **Combined result**: `matchesCategory && matchesMode && matchesSearch && matchesSaved`

An opportunity is shown **only if all active conditions evaluate to `true`**. Sorting (`sortOrder`) is then applied to a shallow copy (`[...filteredOpportunities].sort(...)`) without mutating `OPPORTUNITIES`.

---

## 4. Props, Callbacks & Data Flow

| Component | Incoming Props | Outgoing Callbacks |
| :--- | :--- | :--- |
| `Navbar` | `savedCount`, `isDetailView`, `showSavedOnly` | `onToggleSavedOnly()`, `onNavigateHome()` |
| `DashboardHero` | `totalCount`, `remoteCount`, `campusCount`, `savedCount`, `showSavedOnly` | `onToggleSavedOnly()` |
| `SearchBar` | `searchTerm` | `onSearchChange(nextValue)` |
| `CategoryFilter` | `categories`, `categoryCounts`, `selectedCategory` | `onCategoryChange(category)` |
| `OpportunityList` | `opportunities`, `isSaved` | `onViewDetails(id)`, `onToggleSave(id)`, `registerDetailsButton(id, node)` |
| `OpportunityCard` | `opportunity`, `isSaved`, `detailsButtonRef` | `onViewDetails(id)`, `onToggleSave(id)` |
| `OpportunityDetails` | `opportunity`, `isSaved`, `progress` | `onToggleSave(id)`, `onToggleChecklistStep(id, index)`, `onUpdateNote(id, text)`, `onBack()` |
| `EmptyState` | `searchTerm`, `selectedCategory`, `selectedMode`, `showSavedOnly` | `onResetFilters()` |
| `Footer` | `savedCount` | `onNavigateHome()` |
