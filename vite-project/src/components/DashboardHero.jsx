import {
  BookmarkIcon,
  CheckCircleIcon,
  GlobeIcon,
  SparklesIcon,
} from './Icons';

const DISCIPLINE_ORDER = ['Design', 'Tech', 'Data', 'Business'];

export function DashboardHero({
  totalCount,
  remoteCount,
  campusCount,
  durationRangeLabel,
  savedCount,
  totalCompletedSteps,
  totalPrepSteps,
  categoryCounts,
  selectedCategory,
  showSavedOnly,
  onSelectCategory,
  onToggleSavedOnly,
}) {
  const prepPercent =
    totalPrepSteps > 0
      ? Math.round((totalCompletedSteps / totalPrepSteps) * 100)
      : 0;

  return (
    <section
      className="hero-banner glass-surface"
      aria-labelledby="dashboard-heading"
    >
      <div className="hero-banner__top">
        <div className="hero-banner__content">
          <span className="hero-eyebrow">
            <SparklesIcon className="icon icon--sm" />
            <span>CareerSwami ·Glass Student Workspace</span>
          </span>
          <h1 id="dashboard-heading" className="hero-banner__title">
            Discover &amp; Organize Student Opportunities
          </h1>
          <p className="hero-banner__subtitle">
            Explore {totalCount} curated campus and remote projects across
            Design, Data, Tech, and Business. Compare deliverables
            side-by-side, track prep milestones, and save favourites locally.
          </p>
        </div>

        <div
          className="hero-discipline-panel"
          aria-label="Discipline mix quick filter"
        >
          <div className="hero-discipline-panel__head">
            <span className="hero-discipline-panel__label">
              Category Distribution
            </span>
            <span className="hero-discipline-panel__hint">
              Tap a discipline to filter
            </span>
          </div>

          <div className="discipline-bar">
            {DISCIPLINE_ORDER.map((category) => {
              const count = categoryCounts[category] ?? 0;
              const isSelected = selectedCategory === category;
              const slug = category.toLowerCase();

              return (
                <button
                  key={category}
                  type="button"
                  style={{ flexGrow: count }}
                  className={`discipline-segment discipline-segment--${slug} ${
                    isSelected ? 'is-selected' : ''
                  }`}
                  aria-pressed={isSelected}
                  aria-label={`Filter ${category} (${count} ${
                    count === 1 ? 'opportunity' : 'opportunities'
                  })`}
                  onClick={() =>
                    onSelectCategory(isSelected ? 'All' : category)
                  }
                >
                  <span className="discipline-segment__name">{category}</span>
                  <span className="discipline-segment__count tabular-nums">
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <div className="hero-stats" aria-label="Dashboard overview metrics">
        <div className="stat-card">
          <span className="stat-card__label">Curated Projects</span>
          <strong className="stat-card__value tabular-nums">{totalCount}</strong>
          <span className="stat-card__meta">4 student disciplines</span>
        </div>

        <div className="stat-card">
          <span className="stat-card__label">
            <GlobeIcon className="icon icon--xs" />
            <span>Delivery Split</span>
          </span>
          <strong className="stat-card__value tabular-nums">
            {remoteCount} Remote · {campusCount} Campus
          </strong>
          <span className="stat-card__meta tabular-nums">
            {durationRangeLabel}
          </span>
        </div>

        <div className="stat-card">
          <span className="stat-card__label">
            <CheckCircleIcon className="icon icon--xs" />
            <span>Global Readiness</span>
          </span>
          <strong className="stat-card__value tabular-nums">
            {totalCompletedSteps}/{totalPrepSteps} steps ({prepPercent}%)
          </strong>
          <div className="mini-progress" aria-hidden="true">
            <div
              className="mini-progress__fill"
              style={{ width: `${prepPercent}%` }}
            />
          </div>
        </div>

        <button
          type="button"
          className={`stat-card stat-card--interactive ${
            showSavedOnly ? 'is-active' : ''
          }`}
          aria-pressed={showSavedOnly}
          onClick={onToggleSavedOnly}
        >
          <span className="stat-card__label">
            <BookmarkIcon filled={savedCount > 0} className="icon icon--xs" />
            <span>Saved Favourites</span>
          </span>
          <strong className="stat-card__value tabular-nums">{savedCount}</strong>
          <span className="stat-card__meta">
            {showSavedOnly ? 'Filtering saved only' : 'Click to filter saved'}
          </span>
        </button>
      </div>
    </section>
  );
}
