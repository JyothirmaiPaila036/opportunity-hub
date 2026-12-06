import { SearchIcon } from './Icons';

export function EmptyState({
  searchTerm,
  selectedCategory,
  selectedMode,
  selectedLevel,
  showSavedOnly,
  onResetFilters,
}) {
  const trimmedSearch = searchTerm.trim();

  return (
    <section
      className="empty-state glass-surface"
      aria-labelledby="empty-state-heading"
    >
      <div className="empty-state__icon-wrap" aria-hidden="true">
        <SearchIcon className="icon icon--lg" />
      </div>
      <h3 id="empty-state-heading" className="empty-state__title">
        No matching opportunities found
      </h3>
      <p className="empty-state__message">
        No {showSavedOnly ? 'saved ' : ''}opportunities match
        {trimmedSearch ? ` "${trimmedSearch}"` : ' your active filters'}
        {selectedCategory !== 'All' ? ` in ${selectedCategory}` : ''}
        {selectedMode !== 'All' ? ` (${selectedMode} mode)` : ''}
        {selectedLevel !== 'All' ? ` (${selectedLevel} level)` : ''}. Try
        resetting your filters to browse all opportunities.
      </p>
      <button
        type="button"
        className="btn btn-primary"
        onClick={onResetFilters}
      >
        Clear search and filters
      </button>
    </section>
  );
}
