import { ArrowLeftIcon, BookmarkIcon, MoonIcon, SunIcon } from './Icons';

export function Navbar({
  savedCount,
  isSubView,
  showSavedOnly,
  isDark,
  onToggleTheme,
  onToggleSavedOnly,
  onNavigateHome,
}) {
  const savedLabel = isSubView
    ? `${savedCount} saved ${savedCount === 1 ? 'opportunity' : 'opportunities'}`
    : `${showSavedOnly ? 'Show all opportunities' : 'Filter by saved opportunities'} (${savedCount} saved)`;

  return (
    <header className="site-header">
      <div className="container site-header__inner">
        <div className="brand">
          <span className="brand__mark" aria-hidden="true">
            CS
          </span>
          <div className="brand__text">
            <span className="brand__name">CareerSwami</span>
            <span className="brand__tagline">Student Opportunity Hub</span>
          </div>
        </div>

        <nav className="site-nav" aria-label="Primary">
          <button
            type="button"
            className="glass-icon-btn"
            aria-pressed={isDark}
            aria-label={
              isDark
                ? 'Switch to iOS Light Glass theme'
                : 'Switch to iOS Dark Glass theme'
            }
            onClick={onToggleTheme}
          >
            {isDark ? (
              <SunIcon className="icon icon--sm" />
            ) : (
              <MoonIcon className="icon icon--sm" />
            )}
            <span className="glass-icon-btn__text">
              {isDark ? 'Light' : 'Dark'}
            </span>
          </button>

          {isSubView ? (
            <>
              <button
                type="button"
                className="btn btn-glass btn-compact nav-home-btn"
                onClick={onNavigateHome}
              >
                <ArrowLeftIcon className="icon icon--sm" />
                <span>All opportunities</span>
              </button>
              <div className="saved-pill" aria-label={savedLabel}>
                <BookmarkIcon filled={savedCount > 0} className="icon icon--xs" />
                <span className="tabular-nums">Saved: {savedCount}</span>
              </div>
            </>
          ) : (
            <button
              type="button"
              className={`saved-pill saved-pill--button ${
                showSavedOnly ? 'is-active' : ''
              }`}
              aria-pressed={showSavedOnly}
              aria-label={savedLabel}
              onClick={onToggleSavedOnly}
            >
              <BookmarkIcon
                filled={savedCount > 0 || showSavedOnly}
                className="icon icon--xs"
              />
              <span className="tabular-nums">Saved: {savedCount}</span>
            </button>
          )}
        </nav>
      </div>
    </header>
  );
}
