import { SearchIcon } from './Icons';

export function SearchBar({ searchTerm, onSearchChange }) {
  const hasSearchTerm = searchTerm.length > 0;

  return (
    <div className="search-field">
      <label htmlFor="opportunity-search" className="field-label">
        Search opportunities
      </label>
      <div className="search-input-wrap">
        <div className="search-input-box">
          <SearchIcon className="icon icon--sm search-input-icon" />
          <input
            id="opportunity-search"
            type="text"
            inputMode="search"
            role="searchbox"
            className="search-input"
            value={searchTerm}
            onChange={(event) => onSearchChange(event.target.value)}
            placeholder="Try &quot;poster&quot;, &quot;Tech&quot;, &quot;Campus&quot;, or &quot;React&quot;"
            aria-describedby="opportunity-search-hint"
          />
        </div>
        {hasSearchTerm && (
          <button
            type="button"
            className="search-clear-btn"
            onClick={() => onSearchChange('')}
            aria-label="Clear search"
          >
            Clear
          </button>
        )}
      </div>
      <p id="opportunity-search-hint" className="field-hint">
        Case-insensitive matching across title, category, mode, and skills.
      </p>
    </div>
  );
}
