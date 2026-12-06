import { BookmarkIcon, ClockIcon, GlobeIcon, SparklesIcon } from './Icons';

export function DashboardHero({
  totalCount,
  remoteCount,
  campusCount,
  savedCount,
  showSavedOnly,
  onToggleSavedOnly,
}) {
  return (
    <section className="hero-banner" aria-labelledby="dashboard-heading">
      <div className="hero-banner__content">
        <span className="hero-eyebrow">
          <SparklesIcon className="icon icon--sm" />
          <span>CareerSwami · Student Portfolio Track</span>
        </span>
        <h1 id="dashboard-heading" className="hero-banner__title">
          Discover &amp; Organize Student Opportunities
        </h1>
        <p className="hero-banner__subtitle">
          Explore curated campus and remote projects across Design, Data, Tech,
          and Business. Inspect deliverables, track your prep checklist, and
          bookmark favourites locally.
        </p>
      </div>

      <div className="hero-stats" aria-label="Dashboard overview metrics">
        <div className="stat-card">
          <span className="stat-card__label">Total Projects</span>
          <strong className="stat-card__value">{totalCount}</strong>
          <span className="stat-card__meta">Across 4 disciplines</span>
        </div>

        <div className="stat-card">
          <span className="stat-card__label">
            <GlobeIcon className="icon icon--xs" />
            <span>Delivery Split</span>
          </span>
          <strong className="stat-card__value">
            {remoteCount} Remote · {campusCount} Campus
          </strong>
          <span className="stat-card__meta">Flexible student formats</span>
        </div>

        <div className="stat-card">
          <span className="stat-card__label">
            <ClockIcon className="icon icon--xs" />
            <span>Timeline Range</span>
          </span>
          <strong className="stat-card__value">7–21 Days</strong>
          <span className="stat-card__meta">Short sprint commitments</span>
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
          <strong className="stat-card__value">{savedCount}</strong>
          <span className="stat-card__meta">
            {showSavedOnly ? 'Showing saved only' : 'Click to filter saved'}
          </span>
        </button>
      </div>
    </section>
  );
}
