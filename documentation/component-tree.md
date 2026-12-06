# Component Tree & Architecture

## 1. Visual Component Hierarchy

```text
main.jsx
└── App
    ├── Ambient Gradient Backdrop (aria-hidden="true")
    ├── Skip Link (<a href="#main-content">)
    ├── Navbar (Theme Switcher, Saved Pill / Home Button)
    ├── Screen-reader Status Live Region (aria-live="polite")
    │
    ├── [When selectedOpportunity !== null]
    │   └── OpportunityDetails (Brief, Deliverables, Roadmap, Copy Action, Readiness Checklist/Notes)
    │
    ├── [Else when isCompareOpen]
    │   └── ComparisonPanel (Side-by-Side Comparison Matrix)
    │
    └── [Default Dashboard List View]
        ├── DashboardHero (Category Distribution Bar, 4 Live Stat Cards, Saved Toggle)
        ├── Controls Panel (<section>)
        │   ├── SearchBar (with SearchIcon)
        │   ├── CategoryFilter (All, Design, Data, Tech, Business + Counts)
        │   ├── Delivery Mode Segmented Control (All, Remote, Campus)
        │   └── Skill Level Segmented Control (All, Beginner, Intermediate)
        ├── Results Section (<section>)
        │   ├── Results Summary Live Region (aria-live="polite")
        │   ├── Toolbar Actions (Saved-only Chip, Copy Shortlist, Duration Sort Select, Grid/List Toggle, Clear Filters)
        │   ├── [When visibleOpportunities.length > 0]
        │   │   └── OpportunityList (Grid or Compact Row Mode)
        │   │       └── OpportunityCard (× N visible items)
        │   └── [When visibleOpportunities.length === 0]
        │       └── EmptyState
        └── [When comparedOpportunities.length > 0]
            └── Floating Compare Dock (<aside>)
    └── Footer
```

---

## 2. State Ownership

All shared UI state is owned in `App.jsx` or encapsulated inside dedicated Local Storage custom hooks (`useSavedOpportunities.js`, `useOpportunityProgress.js`, `useTheme.js`).

| State | Owner | Type / Initial Value | Why It Lives Here |
| :--- | :--- | :--- | :--- |
| `searchTerm` | `App` | `string` (`""`) | Read by `SearchBar`, `App` filtering logic, and `EmptyState`; reset from `App` and `EmptyState`. |
| `selectedCategory` | `App` | `string` (`"All"`) | Shared across `DashboardHero` discipline bar, `CategoryFilter`, `App` filtering, and `EmptyState`. |
| `selectedMode` | `App` | `string` (`"All"`) | Controls `All` / `Remote` / `Campus` filtering in `App` and appears in `EmptyState` context. |
| `selectedLevel` | `App` | `string` (`"All"`) | Controls `All` / `Beginner` / `Intermediate` filtering in `App` and appears in `EmptyState` context. |
| `showSavedOnly` | `App` | `boolean` (`false`) | Shared across `Navbar`, `DashboardHero`, toolbar toggle, `App` filter pipeline, and `EmptyState`. |
| `sortOrder` | `App` | `'default' \| 'days-asc' \| 'days-desc'` (`'default'`) | Controls non-mutating duration sort order (`Default (ID)`, `Shortest first`, `Longest first`). |
| `viewLayout` | `App` | `'grid' \| 'list'` (`'grid'`) | Toggles card grid vs. compact horizontal list presentation. |
| `selectedOpportunityId` | `App` | `number \| null` (`null`) | Stores only the ID rather than cloning an opportunity object so `OPPORTUNITIES` remains the single source of truth. |
| `compareIds` | `App` | `number[]` (`[]`, max 3) | Shared across `OpportunityCard`, the floating compare dock, and `ComparisonPanel`. |
| `isCompareRequested` | `App` | `boolean` (`false`) | Controls opening/closing `ComparisonPanel` (derived `isCompareOpen` ensures >= 2 items exist). |
| `statusAnnouncement` | `App` | `string` (`""`) | Updates polite live announcements for Save/Unsave and Compare selection events. |
| `savedIds` | `useSavedOpportunities` | `number[]` (persisted) | Isolates `careerswami_saved_opportunities` Local Storage persistence from UI cards. |
| `progressMap` | `useOpportunityProgress` | `Record<string, { completedSteps, note }>` | Isolates `careerswami_opportunity_progress` checklist and notes persistence. |
| `theme` | `useTheme` | `'light' \| 'dark'` | Syncs `data-theme` on `<html>` and `careerswami_glass_theme` in Local Storage. |

### Derived Values (Computed During Render, Not Stored in State)

- `filteredOpportunities`: Filtered from `OPPORTUNITIES` using `searchTerm`, `selectedCategory`, `selectedMode`, `selectedLevel`, and `showSavedOnly`.
- `visibleOpportunities`: Non-mutating shallow copy of `filteredOpportunities` sorted by `sortOrder`.
- `selectedOpportunity`: Derived via `OPPORTUNITIES.find((item) => item.id === selectedOpportunityId) ?? null`.
- `relatedOpportunities`: Up to 2 other opportunities sharing `selectedOpportunity.category`.
- `comparedOpportunities`: Mapped from `compareIds` to matching items in `OPPORTUNITIES`.
- `isCompareOpen`: `selectedOpportunity === null && isCompareRequested && comparedOpportunities.length >= 2`.
- `hasActiveFilters`: `normalizedSearch !== '' || selectedCategory !== 'All' || selectedMode !== 'All' || selectedLevel !== 'All' || showSavedOnly`.

---

## 3. Filtering Behaviour (AND Logic)

In `App.jsx`, search, category, mode, level, and saved-only filters combine using **AND logic**:

1. **Category match**: `selectedCategory === 'All' || opportunity.category === selectedCategory`
2. **Mode match**: `selectedMode === 'All' || opportunity.mode === selectedMode`
3. **Level match**: `selectedLevel === 'All' || opportunity.level === selectedLevel`
4. **Search match** (case-insensitive, trimmed): `normalizedSearch === ''` or `normalizedSearch` appears in `opportunity.title`, `opportunity.category`, `opportunity.mode`, or `opportunity.skills`.
5. **Saved match**: `!showSavedOnly || isSaved(opportunity.id)`
6. **Combined result**: `matchesCategory && matchesMode && matchesLevel && matchesSearch && matchesSaved`

---

## 4. Props & Callbacks

| Component | Incoming Props | Outgoing Callbacks |
| :--- | :--- | :--- |
| `Navbar` | `savedCount`, `isSubView`, `showSavedOnly`, `isDark` | `onToggleTheme()`, `onToggleSavedOnly()`, `onNavigateHome()` |
| `DashboardHero` | `totalCount`, `remoteCount`, `campusCount`, `durationRangeLabel`, `savedCount`, `totalCompletedSteps`, `totalPrepSteps`, `categoryCounts`, `selectedCategory`, `showSavedOnly` | `onSelectCategory(category)`, `onToggleSavedOnly()` |
| `SearchBar` | `searchTerm` | `onSearchChange(nextValue)` |
| `CategoryFilter` | `categories`, `categoryCounts`, `selectedCategory` | `onCategoryChange(category)` |
| `OpportunityList` | `opportunities`, `isSaved`, `compareIds`, `getPrepCounts`, `viewLayout` | `onViewDetails(id)`, `onToggleSave(id)`, `onToggleCompare(id)`, `registerDetailsButton(id, node)` |
| `OpportunityCard` | `opportunity`, `isSaved`, `isCompared`, `prepDoneCount`, `prepTotalCount`, `viewLayout`, `detailsButtonRef` | `onViewDetails(id)`, `onToggleSave(id)`, `onToggleCompare(id)` |
| `OpportunityDetails` | `opportunity`, `isSaved`, `progress`, `relatedOpportunities` | `onToggleSave(id)`, `onToggleChecklistStep(id, index)`, `onUpdateNote(id, text)`, `onSelectOpportunity(id)`, `onBack()` |
| `ComparisonPanel` | `opportunities`, `isSaved`, `getProgress` | `onToggleSave(id)`, `onViewDetails(id)`, `onRemoveCompare(id)`, `onClearCompare()`, `onClose()` |
| `EmptyState` | `searchTerm`, `selectedCategory`, `selectedMode`, `selectedLevel`, `showSavedOnly` | `onResetFilters()` |
| `Footer` | `savedCount`, `isSubView` | `onNavigateHome()` |
