import { useCallback, useEffect, useRef, useState } from 'react';
import { CATEGORIES, LEVELS, MODES, OPPORTUNITIES } from './data/opportunities';
import { useSavedOpportunities } from './hooks/useSavedOpportunities';
import { useOpportunityProgress } from './hooks/useOpportunityProgress';
import { useTheme } from './hooks/useTheme';
import { Navbar } from './components/Navbar';
import { DashboardHero } from './components/DashboardHero';
import { SearchBar } from './components/SearchBar';
import { CategoryFilter } from './components/CategoryFilter';
import { OpportunityList } from './components/OpportunityList';
import { OpportunityDetails } from './components/OpportunityDetails';
import { ComparisonPanel } from './components/ComparisonPanel';
import { EmptyState } from './components/EmptyState';
import { Footer } from './components/Footer';
import {
  CheckIcon,
  ColumnsIcon,
  CopyIcon,
  GridIcon,
  ListIcon,
  XIcon,
} from './components/Icons';

const VALID_OPPORTUNITY_IDS = OPPORTUNITIES.map((item) => item.id);
const MAX_COMPARE_ITEMS = 3;

const CATEGORY_COUNTS = CATEGORIES.reduce((counts, category) => {
  counts[category] =
    category === 'All'
      ? OPPORTUNITIES.length
      : OPPORTUNITIES.filter((item) => item.category === category).length;
  return counts;
}, {});

const REMOTE_COUNT = OPPORTUNITIES.filter(
  (item) => item.mode === 'Remote'
).length;
const CAMPUS_COUNT = OPPORTUNITIES.filter(
  (item) => item.mode === 'Campus'
).length;
const DAY_VALUES = OPPORTUNITIES.map((item) => item.days);
const DURATION_RANGE_LABEL = `${Math.min(...DAY_VALUES)}–${Math.max(
  ...DAY_VALUES
)} day sprints`;
const TOTAL_PREP_STEPS = OPPORTUNITIES.reduce(
  (sum, item) => sum + item.prepChecklist.length,
  0
);

function App() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedMode, setSelectedMode] = useState('All');
  const [selectedLevel, setSelectedLevel] = useState('All');
  const [showSavedOnly, setShowSavedOnly] = useState(false);
  const [sortOrder, setSortOrder] = useState('default');
  const [viewLayout, setViewLayout] = useState('grid');
  const [selectedOpportunityId, setSelectedOpportunityId] = useState(null);
  const [compareIds, setCompareIds] = useState([]);
  const [isCompareRequested, setIsCompareRequested] = useState(false);
  const [statusAnnouncement, setStatusAnnouncement] = useState('');
  const [shortlistFeedback, setShortlistFeedback] = useState('');

  const { isDark, toggleTheme } = useTheme();
  const { savedIds, isSaved, toggleSave } =
    useSavedOpportunities(VALID_OPPORTUNITY_IDS);
  const { getProgress, toggleStep, updateNote, totalCompletedSteps } =
    useOpportunityProgress();

  const lastViewedIdRef = useRef(null);
  const detailsButtonRefs = useRef(new Map());
  const compareTriggerRef = useRef(null);

  const registerDetailsButton = useCallback((id, node) => {
    if (node) {
      detailsButtonRefs.current.set(id, node);
    } else {
      detailsButtonRefs.current.delete(id);
    }
  }, []);

  useEffect(() => {
    if (selectedOpportunityId === null && lastViewedIdRef.current !== null) {
      const targetButton = detailsButtonRefs.current.get(lastViewedIdRef.current);
      targetButton?.focus();
      lastViewedIdRef.current = null;
    }
  }, [selectedOpportunityId]);

  const normalizedSearch = searchTerm.trim().toLowerCase();

  /**
   * Combined filtering uses AND logic:
   * an opportunity appears only when category, mode, level, saved-only filter,
   * and case-insensitive search (title, category, mode, or skills) all match.
   */
  const filteredOpportunities = OPPORTUNITIES.filter((opportunity) => {
    const matchesCategory =
      selectedCategory === 'All' || opportunity.category === selectedCategory;

    const matchesMode =
      selectedMode === 'All' || opportunity.mode === selectedMode;

    const matchesLevel =
      selectedLevel === 'All' || opportunity.level === selectedLevel;

    const matchesSearch =
      normalizedSearch === '' ||
      opportunity.title.toLowerCase().includes(normalizedSearch) ||
      opportunity.category.toLowerCase().includes(normalizedSearch) ||
      opportunity.mode.toLowerCase().includes(normalizedSearch) ||
      opportunity.skills.some((skill) =>
        skill.toLowerCase().includes(normalizedSearch)
      );

    const matchesSaved = !showSavedOnly || isSaved(opportunity.id);

    return (
      matchesCategory &&
      matchesMode &&
      matchesLevel &&
      matchesSearch &&
      matchesSaved
    );
  });

  // Sort a shallow copy so the base dataset order is never mutated.
  const visibleOpportunities = [...filteredOpportunities].sort((a, b) => {
    if (sortOrder === 'days-asc') {
      return a.days - b.days;
    }
    if (sortOrder === 'days-desc') {
      return b.days - a.days;
    }
    return a.id - b.id;
  });

  const selectedOpportunity =
    OPPORTUNITIES.find((item) => item.id === selectedOpportunityId) ?? null;

  const relatedOpportunities = selectedOpportunity
    ? OPPORTUNITIES.filter(
        (item) =>
          item.id !== selectedOpportunity.id &&
          item.category === selectedOpportunity.category
      ).slice(0, 2)
    : [];

  const comparedOpportunities = compareIds
    .map((id) => OPPORTUNITIES.find((item) => item.id === id))
    .filter(Boolean);

  const isCompareOpen =
    selectedOpportunity === null &&
    isCompareRequested &&
    comparedOpportunities.length >= 2;

  const hasActiveFilters =
    normalizedSearch !== '' ||
    selectedCategory !== 'All' ||
    selectedMode !== 'All' ||
    selectedLevel !== 'All' ||
    showSavedOnly;

  const getPrepCounts = useCallback(
    (opportunity) => ({
      done: getProgress(opportunity.id).completedSteps.length,
      total: opportunity.prepChecklist.length,
    }),
    [getProgress]
  );

  const handleViewDetails = (id) => {
    lastViewedIdRef.current = id;
    setIsCompareRequested(false);
    setSelectedOpportunityId(id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBackToList = () => {
    setSelectedOpportunityId(null);
    setIsCompareRequested(false);
  };

  const handleCloseCompare = useCallback(() => {
    setIsCompareRequested(false);
    window.requestAnimationFrame(() => {
      compareTriggerRef.current?.focus();
    });
  }, []);

  const handleResetFilters = () => {
    setSearchTerm('');
    setSelectedCategory('All');
    setSelectedMode('All');
    setSelectedLevel('All');
    setShowSavedOnly(false);
  };

  const handleToggleSavedOnly = () => {
    setShowSavedOnly((prev) => !prev);
  };

  const handleScrollTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCopySavedShortlist = async () => {
    const savedList = OPPORTUNITIES.filter((item) => isSaved(item.id));
    const lines = savedList.map(
      (item) =>
        `#${item.id} ${item.title} (${item.category} · ${item.mode} · ${item.days} days · ${item.weeklyHours}/wk)`
    );
    const payload = `CareerSwami Saved Opportunities (${savedList.length}):\n${lines.join(
      '\n'
    )}`;

    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(payload);
        setShortlistFeedback('Shortlist copied');
      } else {
        setShortlistFeedback('Clipboard unavailable');
      }
    } catch {
      setShortlistFeedback('Copy blocked');
    }

    window.setTimeout(() => {
      setShortlistFeedback('');
    }, 2400);
  };

  const handleToggleCompare = (id) => {
    const target = OPPORTUNITIES.find((item) => item.id === id);
    if (!target) {
      return;
    }

    if (compareIds.includes(id)) {
      const next = compareIds.filter((itemId) => itemId !== id);
      setCompareIds(next);
      if (next.length < 2) {
        setIsCompareRequested(false);
      }
      setStatusAnnouncement(`${target.title} removed from comparison.`);
      return;
    }

    if (compareIds.length >= MAX_COMPARE_ITEMS) {
      setStatusAnnouncement(
        `Comparison limit reached (${MAX_COMPARE_ITEMS} projects max). Remove one before adding ${target.title}.`
      );
      return;
    }

    const next = [...compareIds, id];
    setCompareIds(next);
    setStatusAnnouncement(
      `${target.title} added to comparison (${next.length} of ${MAX_COMPARE_ITEMS}).`
    );
  };

  const handleClearCompare = () => {
    setCompareIds([]);
    setIsCompareRequested(false);
    setStatusAnnouncement('Comparison tray cleared.');
  };

  const handleToggleSave = (id) => {
    const targetOpportunity = OPPORTUNITIES.find((item) => item.id === id);
    const wasSaved = isSaved(id);
    const nextSavedCount = wasSaved ? savedIds.length - 1 : savedIds.length + 1;

    toggleSave(id);

    if (targetOpportunity) {
      const actionText = wasSaved ? 'removed from saved' : 'saved';
      const countText = `${nextSavedCount} ${
        nextSavedCount === 1 ? 'opportunity' : 'opportunities'
      } saved`;
      setStatusAnnouncement(
        `${targetOpportunity.title} ${actionText}. ${countText}.`
      );
    }
  };

  const hasCompareDock =
    selectedOpportunity === null && !isCompareOpen && comparedOpportunities.length > 0;

  return (
    <div className={`app-shell ${hasCompareDock ? 'has-compare-dock' : ''}`}>
      <div className="ambient-backdrop" aria-hidden="true">
        <span className="ambient-orb ambient-orb--one" />
        <span className="ambient-orb ambient-orb--two" />
        <span className="ambient-orb ambient-orb--three" />
      </div>

      <a className="skip-link" href="#main-content">
        Skip to main content
      </a>

      <Navbar
        savedCount={savedIds.length}
        isSubView={selectedOpportunity !== null || isCompareOpen}
        showSavedOnly={showSavedOnly}
        isDark={isDark}
        onToggleTheme={toggleTheme}
        onToggleSavedOnly={handleToggleSavedOnly}
        onNavigateHome={handleBackToList}
      />

      <main id="main-content" className="main-content container">
        <p className="sr-only" role="status" aria-live="polite" aria-atomic="true">
          {statusAnnouncement}
        </p>

        {selectedOpportunity ? (
          <OpportunityDetails
            opportunity={selectedOpportunity}
            isSaved={isSaved(selectedOpportunity.id)}
            progress={getProgress(selectedOpportunity.id)}
            relatedOpportunities={relatedOpportunities}
            onToggleSave={handleToggleSave}
            onToggleChecklistStep={toggleStep}
            onUpdateNote={updateNote}
            onSelectOpportunity={handleViewDetails}
            onBack={handleBackToList}
          />
        ) : isCompareOpen ? (
          <ComparisonPanel
            opportunities={comparedOpportunities}
            isSaved={isSaved}
            getProgress={getProgress}
            onToggleSave={handleToggleSave}
            onViewDetails={handleViewDetails}
            onRemoveCompare={handleToggleCompare}
            onClearCompare={handleClearCompare}
            onClose={handleCloseCompare}
          />
        ) : (
          <>
            <DashboardHero
              totalCount={OPPORTUNITIES.length}
              remoteCount={REMOTE_COUNT}
              campusCount={CAMPUS_COUNT}
              durationRangeLabel={DURATION_RANGE_LABEL}
              savedCount={savedIds.length}
              totalCompletedSteps={totalCompletedSteps}
              totalPrepSteps={TOTAL_PREP_STEPS}
              categoryCounts={CATEGORY_COUNTS}
              selectedCategory={selectedCategory}
              showSavedOnly={showSavedOnly}
              onSelectCategory={setSelectedCategory}
              onToggleSavedOnly={handleToggleSavedOnly}
            />

            <section
              className="controls-panel glass-surface"
              aria-label="Search and filter controls"
            >
              <div className="controls-panel__search">
                <SearchBar
                  searchTerm={searchTerm}
                  onSearchChange={setSearchTerm}
                />
              </div>

              <div className="controls-panel__filters">
                <CategoryFilter
                  categories={CATEGORIES}
                  categoryCounts={CATEGORY_COUNTS}
                  selectedCategory={selectedCategory}
                  onCategoryChange={setSelectedCategory}
                />

                <div className="controls-panel__subfilters">
                  <fieldset className="mode-filter">
                    <legend className="field-label">Delivery mode</legend>
                    <div className="segmented-control">
                      {MODES.map((mode) => {
                        const isActive = selectedMode === mode;

                        return (
                          <button
                            key={mode}
                            type="button"
                            className={`segmented-control__btn ${
                              isActive ? 'is-active' : ''
                            }`}
                            aria-pressed={isActive}
                            onClick={() => setSelectedMode(mode)}
                          >
                            {mode}
                          </button>
                        );
                      })}
                    </div>
                  </fieldset>

                  <fieldset className="mode-filter">
                    <legend className="field-label">Skill level</legend>
                    <div className="segmented-control">
                      {LEVELS.map((level) => {
                        const isActive = selectedLevel === level;

                        return (
                          <button
                            key={level}
                            type="button"
                            className={`segmented-control__btn ${
                              isActive ? 'is-active' : ''
                            }`}
                            aria-pressed={isActive}
                            onClick={() => setSelectedLevel(level)}
                          >
                            {level}
                          </button>
                        );
                      })}
                    </div>
                  </fieldset>
                </div>
              </div>
            </section>

            <section
              className="results-section"
              aria-labelledby="results-heading"
            >
              <div className="results-toolbar">
                <h2 id="results-heading" className="sr-only">
                  Opportunity results
                </h2>

                <p
                  className="results-summary tabular-nums"
                  role="status"
                  aria-live="polite"
                  aria-atomic="true"
                >
                  Showing {visibleOpportunities.length} of{' '}
                  {OPPORTUNITIES.length} opportunities
                </p>

                <div className="results-actions">
                  <button
                    type="button"
                    className={`filter-chip filter-chip--saved ${
                      showSavedOnly ? 'is-saved-active' : ''
                    }`}
                    aria-pressed={showSavedOnly}
                    onClick={handleToggleSavedOnly}
                  >
                    <span className="tabular-nums">
                      Saved only ({savedIds.length})
                    </span>
                  </button>

                  {showSavedOnly && visibleOpportunities.length > 0 && (
                    <button
                      type="button"
                      className="btn btn-secondary btn-compact"
                      onClick={handleCopySavedShortlist}
                    >
                      {shortlistFeedback === 'Shortlist copied' ? (
                        <CheckIcon className="icon icon--xs" />
                      ) : (
                        <CopyIcon className="icon icon--xs" />
                      )}
                      <span>{shortlistFeedback || 'Copy shortlist'}</span>
                    </button>
                  )}

                  <div className="sort-control">
                    <label
                      htmlFor="sort-opportunities"
                      className="sort-control__label"
                    >
                      Sort
                    </label>
                    <select
                      id="sort-opportunities"
                      className="sort-select"
                      value={sortOrder}
                      onChange={(event) => setSortOrder(event.target.value)}
                    >
                      <option value="default">Default (ID)</option>
                      <option value="days-asc">Shortest first</option>
                      <option value="days-desc">Longest first</option>
                    </select>
                  </div>

                  <div
                    className="segmented-control layout-toggle"
                    role="group"
                    aria-label="Card layout"
                  >
                    <button
                      type="button"
                      className={`segmented-control__btn segmented-control__btn--icon ${
                        viewLayout === 'grid' ? 'is-active' : ''
                      }`}
                      aria-pressed={viewLayout === 'grid'}
                      aria-label="Grid layout"
                      onClick={() => setViewLayout('grid')}
                    >
                      <GridIcon className="icon icon--xs" />
                      <span className="layout-toggle__label">Grid</span>
                    </button>
                    <button
                      type="button"
                      className={`segmented-control__btn segmented-control__btn--icon ${
                        viewLayout === 'list' ? 'is-active' : ''
                      }`}
                      aria-pressed={viewLayout === 'list'}
                      aria-label="List layout"
                      onClick={() => setViewLayout('list')}
                    >
                      <ListIcon className="icon icon--xs" />
                      <span className="layout-toggle__label">List</span>
                    </button>
                  </div>

                  {hasActiveFilters && visibleOpportunities.length > 0 && (
                    <button
                      type="button"
                      className="btn btn-glass btn-compact"
                      onClick={handleResetFilters}
                    >
                      Clear filters
                    </button>
                  )}
                </div>
              </div>

              {visibleOpportunities.length > 0 ? (
                <OpportunityList
                  opportunities={visibleOpportunities}
                  isSaved={isSaved}
                  compareIds={compareIds}
                  getPrepCounts={getPrepCounts}
                  viewLayout={viewLayout}
                  onViewDetails={handleViewDetails}
                  onToggleSave={handleToggleSave}
                  onToggleCompare={handleToggleCompare}
                  registerDetailsButton={registerDetailsButton}
                />
              ) : (
                <EmptyState
                  searchTerm={searchTerm}
                  selectedCategory={selectedCategory}
                  selectedMode={selectedMode}
                  selectedLevel={selectedLevel}
                  showSavedOnly={showSavedOnly}
                  onResetFilters={handleResetFilters}
                />
              )}
            </section>
          </>
        )}
      </main>

      {hasCompareDock && (
        <aside
          className="compare-dock-wrap"
          aria-label="Comparison selection dock"
        >
          <div className="compare-dock glass-surface">
            <div className="compare-dock__chips">
              <span className="compare-dock__label tabular-nums">
                Compare ({comparedOpportunities.length}/{MAX_COMPARE_ITEMS}):
              </span>
              {comparedOpportunities.map((item) => (
                <span key={item.id} className="compare-dock__chip">
                  <span>{item.title}</span>
                  <button
                    type="button"
                    className="compare-dock__chip-remove"
                    aria-label={`Remove ${item.title} from comparison`}
                    onClick={() => handleToggleCompare(item.id)}
                  >
                    <XIcon className="icon icon--xs" />
                  </button>
                </span>
              ))}
            </div>

            <div className="compare-dock__actions">
              <button
                type="button"
                className="btn btn-secondary btn-compact"
                onClick={handleClearCompare}
              >
                Clear
              </button>
              <button
                type="button"
                ref={compareTriggerRef}
                className="btn btn-primary btn-compact"
                disabled={comparedOpportunities.length < 2}
                onClick={() => {
                  setIsCompareRequested(true);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
              >
                <ColumnsIcon className="icon icon--xs" />
                <span>
                  {comparedOpportunities.length < 2
                    ? 'Select 1 more'
                    : `Compare (${comparedOpportunities.length})`}
                </span>
              </button>
            </div>
          </div>
        </aside>
      )}

      <Footer
        savedCount={savedIds.length}
        isSubView={selectedOpportunity !== null || isCompareOpen}
        onNavigateHome={
          selectedOpportunity || isCompareOpen
            ? handleBackToList
            : handleScrollTop
        }
      />
    </div>
  );
}

export default App;
