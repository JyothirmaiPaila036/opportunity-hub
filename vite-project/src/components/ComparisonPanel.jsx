import { useEffect, useRef } from 'react';
import {
  ArrowLeftIcon,
  ArrowRightIcon,
  BookmarkIcon,
  XIcon,
} from './Icons';

export function ComparisonPanel({
  opportunities,
  isSaved,
  getProgress,
  onToggleSave,
  onViewDetails,
  onRemoveCompare,
  onClearCompare,
  onClose,
}) {
  const headingRef = useRef(null);

  useEffect(() => {
    headingRef.current?.focus();
  }, []);

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  return (
    <section className="compare-view" aria-labelledby="compare-heading">
      <div className="compare-view__top">
        <button
          type="button"
          className="btn btn-glass back-btn"
          onClick={onClose}
        >
          <ArrowLeftIcon className="icon icon--sm" />
          <span>Back to opportunities</span>
        </button>

        <button
          type="button"
          className="btn btn-secondary btn-compact"
          onClick={onClearCompare}
        >
          Clear comparison
        </button>
      </div>

      <div className="compare-card glass-surface">
        <div className="compare-card__header">
          <div>
            <h2
              id="compare-heading"
              ref={headingRef}
              tabIndex={-1}
              className="compare-card__title"
            >
              Side-by-Side Opportunity Comparison
            </h2>
            <p className="compare-card__subtitle">
              Comparing {opportunities.length} selected projects across scope,
              effort, skills, and readiness progress. Press Escape or use Back to
              return.
            </p>
          </div>
        </div>

        <div
          className="compare-scroll-wrap"
          role="region"
          aria-label="Opportunity comparison table"
          tabIndex={0}
        >
          <table className="compare-table">
            <thead>
              <tr>
                <th scope="col" className="compare-table__metric-col">
                  Attribute
                </th>
                {opportunities.map((item) => (
                  <th key={item.id} scope="col" className="compare-table__item-col">
                    <div className="compare-col-head">
                      <span className={`badge badge--${item.category.toLowerCase()}`}>
                        {item.category}
                      </span>
                      <span className="compare-col-head__title">{item.title}</span>
                      <button
                        type="button"
                        className="compare-remove-btn"
                        aria-label={`Remove ${item.title} from comparison`}
                        onClick={() => onRemoveCompare(item.id)}
                      >
                        <XIcon className="icon icon--xs" />
                        <span>Remove</span>
                      </button>
                    </div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              <tr>
                <th scope="row">Opportunity ID</th>
                {opportunities.map((item) => (
                  <td key={item.id} className="tabular-nums">
                    #{item.id}
                  </td>
                ))}
              </tr>
              <tr>
                <th scope="row">Mode</th>
                {opportunities.map((item) => (
                  <td key={item.id}>{item.mode}</td>
                ))}
              </tr>
              <tr>
                <th scope="row">Duration</th>
                {opportunities.map((item) => (
                  <td key={item.id} className="tabular-nums">
                    {item.days} days
                  </td>
                ))}
              </tr>
              <tr>
                <th scope="row">Weekly Effort</th>
                {opportunities.map((item) => (
                  <td key={item.id}>{item.weeklyHours} / week</td>
                ))}
              </tr>
              <tr>
                <th scope="row">Skill Level</th>
                {opportunities.map((item) => (
                  <td key={item.id}>{item.level}</td>
                ))}
              </tr>
              <tr>
                <th scope="row">Host Team</th>
                {opportunities.map((item) => (
                  <td key={item.id}>{item.hostTeam}</td>
                ))}
              </tr>
              <tr>
                <th scope="row">Skills Focus</th>
                {opportunities.map((item) => (
                  <td key={item.id}>
                    <ul className="compare-skills-list">
                      {item.skills.map((skill) => (
                        <li key={skill} className="skill-tag">
                          {skill}
                        </li>
                      ))}
                    </ul>
                  </td>
                ))}
              </tr>
              <tr>
                <th scope="row">Deliverables</th>
                {opportunities.map((item) => (
                  <td key={item.id} className="tabular-nums">
                    {item.deliverables.length} items
                  </td>
                ))}
              </tr>
              <tr>
                <th scope="row">Readiness</th>
                {opportunities.map((item) => {
                  const done = getProgress(item.id).completedSteps.length;
                  const total = item.prepChecklist.length;
                  return (
                    <td key={item.id} className="tabular-nums">
                      {done}/{total} checklist steps
                    </td>
                  );
                })}
              </tr>
              <tr>
                <th scope="row">Actions</th>
                {opportunities.map((item) => {
                  const saved = isSaved(item.id);
                  return (
                    <td key={item.id}>
                      <div className="compare-cell-actions">
                        <button
                          type="button"
                          className="btn btn-secondary btn-compact"
                          onClick={() => onViewDetails(item.id)}
                          aria-label={`View details for ${item.title}`}
                        >
                          <span>Details</span>
                          <ArrowRightIcon className="icon icon--xs" />
                        </button>
                        <button
                          type="button"
                          className={`btn btn-compact ${
                            saved ? 'btn-saved' : 'btn-primary'
                          }`}
                          aria-pressed={saved}
                          aria-label={
                            saved ? `Unsave ${item.title}` : `Save ${item.title}`
                          }
                          onClick={() => onToggleSave(item.id)}
                        >
                          <BookmarkIcon filled={saved} className="icon icon--xs" />
                          <span>{saved ? 'Saved' : 'Save'}</span>
                        </button>
                      </div>
                    </td>
                  );
                })}
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
