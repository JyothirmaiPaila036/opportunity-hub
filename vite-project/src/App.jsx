import { useCallback, useEffect, useRef, useState } from 'react';
import { CATEGORIES, MODES, OPPORTUNITIES } from './data/opportunities';
import { useSavedOpportunities } from './hooks/useSavedOpportunities';
import { useOpportunityProgress } from './hooks/useOpportunityProgress';
import { Navbar } from './components/Navbar';
import { DashboardHero } from './components/DashboardHero';
import { SearchBar } from './components/SearchBar';
import { CategoryFilter } from './components/CategoryFilter';
import { OpportunityList } from './components/OpportunityList';
import { OpportunityDetails } from './components/OpportunityDetails';
import { EmptyState } from './components/EmptyState';
import { Footer } from './components/Footer';

const VALID_OPPORTUNITY_IDS = OPPORTUNITIES.map((item) => item.id);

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

function App() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedMode, setSelectedMode] = useState('All');
  const [showSavedOnly, setShowSavedOnly] = useState(false);
  const [sortOrder, setSortOrder] = useState('default');
  const [selectedOpportunityId, setSelectedOpportunityId] = useState(null);
  const [saveAnnouncement, setSaveAnnouncement] = useState('');

  const { savedIds, isSaved, toggleSave } =
    useSavedOpportunities(VALID_OPPORTUNITY_IDS);
  const { getProgress, toggleStep, updateNote } = useOpportunityProgress();

  const lastViewedIdRef = useRef(null);
  const detailsButtonRefs = useRef(new Map());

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
   * an opportunity appears only when category, mode, saved-only filter,
   * and case-insensitive search (title, category, mode, or skills) all match.
   */
  const filteredOpportunities = OPPORTUNITIES.filter((opportunity) => {
    const matchesCategory =
      selectedCategory === 'All' || opportunity.category === selectedCategory;

    const matchesMode =
      selectedMode === 'All' || opportunity.mode === selectedMode;

    const matchesSearch =
      normalizedSearch === '' ||
      opportunity.title.toLowerCase().includes(normalizedSearch) ||
      opportunity.category.toLowerCase().includes(normalizedSearch) ||
      opportunity.mode.toLowerCase().includes(normalizedSearch) ||
      opportunity.skills.some((skill) =>
        skill.toLowerCase().includes(normalizedSearch)
      );

    const matchesSaved = !showSavedOnly || isSaved(opportunity.id);

    return matchesCategory && matchesMode && matchesSearch && matchesSaved;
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

  const hasActiveFilters =
    normalizedSearch !== '' ||
    selectedCategory !== 'All' ||
    selectedMode !== 'All' ||
    showSavedOnly;

  const handleViewDetails = (id) => {
    lastViewedIdRef.current = id;
    setSelectedOpportunityId(id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBackToList = () => {
    setSelectedOpportunityId(null);
  };

  const handleResetFilters = () => {
    setSearchTerm('');
    setSelectedCategory('All');
    setSelectedMode('All');
    setShowSavedOnly(false);
  };

  const handleToggleSavedOnly = () => {
    setShowSavedOnly((prev) => !prev);
  };

  const handleScrollTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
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
      setSaveAnnouncement(
        `${targetOpportunity.title} ${actionText}. ${countText}.`
      );
    }
  };

  return (
    <div className="app-shell">
      <a className="skip-link" href="#main-content">
        Skip to main content
      </a>

      <Navbar
        savedCount={savedIds.length}
        isDetailView={selectedOpportunity !== null}
        showSavedOnly={showSavedOnly}
        onToggleSavedOnly={handleToggleSavedOnly}
        onNavigateHome={handleBackToList}
      />

      <main id="main-content" className="main-content container">
        <p className="sr-only" role="status" aria-live="polite" aria-atomic="true">
          {saveAnnouncement}
        </p>

        {selectedOpportunity ? (
          <OpportunityDetails
            opportunity={selectedOpportunity}
            isSaved={isSaved(selectedOpportunity.id)}
            progress={getProgress(selectedOpportunity.id)}
            onToggleSave={handleToggleSave}
            onToggleChecklistStep={toggleStep}
            onUpdateNote={updateNote}
            onBack={handleBackToList}
          />
        ) : (
          <>
            <DashboardHero
              totalCount={OPPORTUNITIES.length}
              remoteCount={REMOTE_COUNT}
              campusCount={CAMPUS_COUNT}
              savedCount={savedIds.length}
              showSavedOnly={showSavedOnly}
              onToggleSavedOnly={handleToggleSavedOnly}
            />

            <section className="controls-panel" aria-label="Search and filter controls">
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

                <fieldset className="mode-filter">
                  <legend className="field-label">Delivery mode</legend>
                  <div className="mode-filter__list">
                    {MODES.map((mode) => {
                      const isActive = selectedMode === mode;

                      return (
                        <button
                          key={mode}
                          type="button"
                          className={`filter-chip ${isActive ? 'is-active' : ''}`}
                          aria-pressed={isActive}
                          onClick={() => setSelectedMode(mode)}
                        >
                          {mode}
                        </button>
                      );
                    })}
                  </div>
                </fieldset>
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
                  className="results-summary"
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
                    Saved only ({savedIds.length})
                  </button>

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

                  {hasActiveFilters && visibleOpportunities.length > 0 && (
                    <button
                      type="button"
                      className="btn btn-ghost btn-compact"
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
                  onViewDetails={handleViewDetails}
                  onToggleSave={handleToggleSave}
                  registerDetailsButton={registerDetailsButton}
                />
              ) : (
                <EmptyState
                  searchTerm={searchTerm}
                  selectedCategory={selectedCategory}
                  selectedMode={selectedMode}
                  showSavedOnly={showSavedOnly}
                  onResetFilters={handleResetFilters}
                />
              )}
            </section>
          </>
        )}
      </main>

      <Footer
        savedCount={savedIds.length}
        onNavigateHome={
          selectedOpportunity ? handleBackToList : handleScrollTop
        }
      />
    </div>
  );
}

export default App;
