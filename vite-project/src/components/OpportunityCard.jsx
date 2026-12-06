import {
  ArrowRightIcon,
  BookmarkIcon,
  CheckCircleIcon,
  CheckIcon,
  ClockIcon,
  ColumnsIcon,
  GlobeIcon,
  MapPinIcon,
} from './Icons';

export function OpportunityCard({
  opportunity,
  isSaved,
  isCompared,
  prepDoneCount = 0,
  prepTotalCount = 0,
  viewLayout = 'grid',
  onViewDetails,
  onToggleSave,
  onToggleCompare,
  detailsButtonRef,
}) {
  const {
    id,
    title,
    category,
    mode,
    days,
    level,
    weeklyHours,
    hostTeam,
    summary,
    skills,
  } = opportunity;
  const durationLabel = `${days} ${days === 1 ? 'day' : 'days'}`;
  const categorySlug = category.toLowerCase();
  const isPrepComplete =
    prepTotalCount > 0 && prepDoneCount >= prepTotalCount;

  return (
    <article
      className={`opportunity-card glass-surface opportunity-card--${categorySlug} ${
        viewLayout === 'list' ? 'opportunity-card--row' : ''
      }`}
    >
      <div className="opportunity-card__accent" aria-hidden="true" />

      <div className="opportunity-card__body">
        <div className="opportunity-card__top">
          <div className="opportunity-card__badges">
            <span className={`badge badge--${categorySlug}`}>{category}</span>
            <span className="badge badge--mode">
              {mode === 'Remote' ? (
                <GlobeIcon className="icon icon--xs" />
              ) : (
                <MapPinIcon className="icon icon--xs" />
              )}
              <span>{mode}</span>
            </span>
          </div>
          <span className="opportunity-id-tag tabular-nums">#{id}</span>
        </div>

        <div className="opportunity-card__heading-group">
          <h3 className="opportunity-card__title">{title}</h3>
          <p className="opportunity-card__host">{hostTeam}</p>
        </div>

        <p className="opportunity-card__summary">{summary}</p>

        {Array.isArray(skills) && skills.length > 0 && (
          <ul className="skill-tags" aria-label={`Skills for ${title}`}>
            {skills.slice(0, 3).map((skill) => (
              <li key={skill} className="skill-tag">
                {skill}
              </li>
            ))}
          </ul>
        )}
      </div>

      <div className="opportunity-card__footer">
        {prepDoneCount > 0 && (
          <div
            className={`card-prep-pill tabular-nums ${
              isPrepComplete ? 'is-complete' : ''
            }`}
          >
            <CheckCircleIcon className="icon icon--xs" />
            <span>
              {isPrepComplete
                ? 'Checklist complete'
                : `${prepDoneCount}/${prepTotalCount} prep ready`}
            </span>
          </div>
        )}

        <dl className="opportunity-card__meta">
          <div className="meta-item">
            <dt>Duration</dt>
            <dd className="meta-item__value tabular-nums">
              <ClockIcon className="icon icon--xs" />
              <span>{durationLabel}</span>
            </dd>
          </div>
          <div className="meta-item">
            <dt>Effort</dt>
            <dd className="meta-item__value">{weeklyHours}/wk</dd>
          </div>
          <div className="meta-item">
            <dt>Level</dt>
            <dd className="meta-item__value">{level}</dd>
          </div>
        </dl>

        <div className="opportunity-card__actions">
          <button
            type="button"
            ref={detailsButtonRef}
            className="btn btn-secondary"
            onClick={() => onViewDetails(id)}
            aria-label={`View details for ${title}`}
          >
            <span>View details</span>
            <ArrowRightIcon className="icon icon--sm" />
          </button>

          <button
            type="button"
            className={`btn btn-compare ${isCompared ? 'is-compared' : ''}`}
            aria-pressed={isCompared}
            aria-label={
              isCompared
                ? `Remove ${title} from comparison`
                : `Compare ${title}`
            }
            onClick={() => onToggleCompare(id)}
          >
            {isCompared ? (
              <CheckIcon className="icon icon--sm" />
            ) : (
              <ColumnsIcon className="icon icon--sm" />
            )}
            <span>{isCompared ? 'Compared' : 'Compare'}</span>
          </button>

          <button
            type="button"
            className={`btn ${isSaved ? 'btn-saved' : 'btn-primary'}`}
            aria-pressed={isSaved}
            aria-label={isSaved ? `Unsave ${title}` : `Save ${title}`}
            onClick={() => onToggleSave(id)}
          >
            <BookmarkIcon filled={isSaved} className="icon icon--sm" />
            <span>{isSaved ? 'Saved' : 'Save'}</span>
          </button>
        </div>
      </div>
    </article>
  );
}
