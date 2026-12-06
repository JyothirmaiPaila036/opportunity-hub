import { useEffect, useRef, useState } from 'react';
import {
  ArrowLeftIcon,
  ArrowRightIcon,
  BookmarkIcon,
  CheckCircleIcon,
  CheckIcon,
  ClockIcon,
  CopyIcon,
  GlobeIcon,
  MapPinIcon,
} from './Icons';

export function OpportunityDetails({
  opportunity,
  isSaved,
  progress,
  relatedOpportunities = [],
  onToggleSave,
  onToggleChecklistStep,
  onUpdateNote,
  onSelectOpportunity,
  onBack,
}) {
  const headingRef = useRef(null);
  const [copyFeedback, setCopyFeedback] = useState('');

  useEffect(() => {
    headingRef.current?.focus();
  }, [opportunity.id]);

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
    context,
    skills = [],
    deliverables = [],
    learningOutcomes = [],
    milestones = [],
    prepChecklist = [],
  } = opportunity;

  const durationLabel = `${days} ${days === 1 ? 'day' : 'days'}`;
  const categorySlug = category.toLowerCase();
  const completedSteps = progress?.completedSteps ?? [];
  const personalNote = progress?.note ?? '';
  const completedCount = prepChecklist.filter((_, idx) =>
    completedSteps.includes(idx)
  ).length;
  const progressPercent =
    prepChecklist.length > 0
      ? Math.round((completedCount / prepChecklist.length) * 100)
      : 0;

  const handleCopyBrief = async () => {
    const briefText = [
      `CareerSwami Opportunity #${id}: ${title}`,
      `Category: ${category} | Mode: ${mode} | Duration: ${durationLabel} (${weeklyHours}/wk)`,
      `Host Team: ${hostTeam}`,
      `Summary: ${summary}`,
      `Deliverables:\n${deliverables.map((d) => `- ${d}`).join('\n')}`,
    ].join('\n');

    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(briefText);
        setCopyFeedback('Brief copied');
      } else {
        setCopyFeedback('Clipboard unavailable');
      }
    } catch {
      setCopyFeedback('Copy blocked');
    }

    window.setTimeout(() => {
      setCopyFeedback('');
    }, 2400);
  };

  return (
    <section className="details-view" aria-labelledby="opportunity-detail-title">
      <div className="details-view__top">
        <button
          type="button"
          className="btn btn-glass back-btn"
          onClick={onBack}
          aria-label="Back to opportunity list"
        >
          <ArrowLeftIcon className="icon icon--sm" />
          <span>Back to opportunities</span>
        </button>

        <nav className="breadcrumb" aria-label="Breadcrumb">
          <span>Dashboard</span>
          <span aria-hidden="true">/</span>
          <span>{category}</span>
          <span aria-hidden="true">/</span>
          <span aria-current="page">{title}</span>
        </nav>
      </div>

      <div className="detail-layout">
        <article className="detail-main-card glass-surface">
          <div
            className={`detail-main-card__accent detail-main-card__accent--${categorySlug}`}
            aria-hidden="true"
          />

          <div className="detail-card__badges">
            <span className={`badge badge--${categorySlug}`}>{category}</span>
            <span className="badge badge--mode">
              {mode === 'Remote' ? (
                <GlobeIcon className="icon icon--xs" />
              ) : (
                <MapPinIcon className="icon icon--xs" />
              )}
              <span>{mode}</span>
            </span>
            <span className="opportunity-id-tag tabular-nums">ID #{id}</span>
            {progressPercent === 100 && (
              <span className="ready-pill">
                <CheckIcon className="icon icon--xs" />
                <span>Ready to start</span>
              </span>
            )}
          </div>

          <header className="detail-header">
            <h2
              id="opportunity-detail-title"
              ref={headingRef}
              tabIndex={-1}
              className="detail-card__title"
            >
              {title}
            </h2>
            <p className="detail-header__host">Hosted by {hostTeam}</p>
          </header>

          <section className="detail-section" aria-labelledby="detail-brief-heading">
            <h3 id="detail-brief-heading" className="detail-section__title">
              Project Overview
            </h3>
            <p className="detail-body-text">{summary}</p>
            <p className="detail-body-text detail-body-text--muted">{context}</p>
          </section>

          <section
            className="detail-section"
            aria-labelledby="detail-deliverables-heading"
          >
            <h3
              id="detail-deliverables-heading"
              className="detail-section__title"
            >
              Key Deliverables
            </h3>
            <ul className="detail-check-list">
              {deliverables.map((item) => (
                <li key={item} className="detail-check-list__item">
                  <CheckCircleIcon className="icon icon--sm detail-check-icon" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>

          <section
            className="detail-section"
            aria-labelledby="detail-milestones-heading"
          >
            <h3
              id="detail-milestones-heading"
              className="detail-section__title"
            >
              Suggested {durationLabel} Roadmap
            </h3>
            <ol className="milestone-list">
              {milestones.map((milestone) => (
                <li key={milestone.window} className="milestone-item">
                  <span className="milestone-item__window">
                    <ClockIcon className="icon icon--xs" />
                    <span>{milestone.window}</span>
                  </span>
                  <p className="milestone-item__task">{milestone.task}</p>
                </li>
              ))}
            </ol>
          </section>

          <section
            className="detail-section"
            aria-labelledby="detail-outcomes-heading"
          >
            <h3 id="detail-outcomes-heading" className="detail-section__title">
              Skills &amp; Learning Outcomes
            </h3>
            <ul className="skill-tags skill-tags--detail" aria-label="Skills practiced">
              {skills.map((skill) => (
                <li key={skill} className="skill-tag skill-tag--detail">
                  {skill}
                </li>
              ))}
            </ul>
            <ul className="outcomes-list">
              {learningOutcomes.map((outcome) => (
                <li key={outcome}>{outcome}</li>
              ))}
            </ul>
          </section>

          {relatedOpportunities.length > 0 && (
            <section
              className="detail-section"
              aria-labelledby="detail-related-heading"
            >
              <h3
                id="detail-related-heading"
                className="detail-section__title"
              >
                More in {category}
              </h3>
              <div className="related-grid">
                {relatedOpportunities.map((related) => (
                  <button
                    key={related.id}
                    type="button"
                    className="related-card"
                    onClick={() => onSelectOpportunity(related.id)}
                  >
                    <div className="related-card__top">
                      <span className="badge badge--mode">{related.mode}</span>
                      <span className="tabular-nums related-card__days">
                        {related.days} days
                      </span>
                    </div>
                    <strong className="related-card__title">
                      {related.title}
                    </strong>
                    <span className="related-card__cta">
                      <span>Inspect project</span>
                      <ArrowRightIcon className="icon icon--xs" />
                    </span>
                  </button>
                ))}
              </div>
            </section>
          )}
        </article>

        <aside
          className="detail-sidebar"
          aria-label="Project specifications and tracker"
        >
          <section
            className="sidebar-card glass-surface"
            aria-labelledby="specs-heading"
          >
            <h3 id="specs-heading" className="sidebar-card__title">
              Opportunity Specifications
            </h3>

            <dl className="detail-specs">
              <div className="detail-specs__row">
                <dt>Opportunity ID</dt>
                <dd className="tabular-nums">{id}</dd>
              </div>
              <div className="detail-specs__row">
                <dt>Title</dt>
                <dd>{title}</dd>
              </div>
              <div className="detail-specs__row">
                <dt>Category</dt>
                <dd>{category}</dd>
              </div>
              <div className="detail-specs__row">
                <dt>Mode</dt>
                <dd>{mode}</dd>
              </div>
              <div className="detail-specs__row">
                <dt>Duration</dt>
                <dd className="tabular-nums">{durationLabel}</dd>
              </div>
              <div className="detail-specs__row">
                <dt>Weekly Effort</dt>
                <dd>{weeklyHours} / week</dd>
              </div>
              <div className="detail-specs__row">
                <dt>Level</dt>
                <dd>{level}</dd>
              </div>
            </dl>

            <div className="sidebar-card__actions">
              <button
                type="button"
                className={`btn ${isSaved ? 'btn-saved' : 'btn-primary'}`}
                aria-pressed={isSaved}
                aria-label={isSaved ? `Unsave ${title}` : `Save ${title}`}
                onClick={() => onToggleSave(id)}
              >
                <BookmarkIcon filled={isSaved} className="icon icon--sm" />
                <span>{isSaved ? 'Saved to Favourites' : 'Save Opportunity'}</span>
              </button>

              <button
                type="button"
                className="btn btn-secondary"
                onClick={handleCopyBrief}
              >
                {copyFeedback === 'Brief copied' ? (
                  <CheckIcon className="icon icon--sm" />
                ) : (
                  <CopyIcon className="icon icon--sm" />
                )}
                <span>{copyFeedback || 'Copy project brief'}</span>
              </button>

              <button
                type="button"
                className="btn btn-glass"
                onClick={onBack}
              >
                Return to list
              </button>
            </div>
          </section>

          <section
            className="sidebar-card glass-surface"
            aria-labelledby="prep-tracker-heading"
          >
            <div className="prep-header">
              <h3 id="prep-tracker-heading" className="sidebar-card__title">
                My Readiness Checklist
              </h3>
              <span className="prep-badge tabular-nums">
                {completedCount}/{prepChecklist.length} ({progressPercent}%)
              </span>
            </div>

            <div
              className="progress-bar"
              role="progressbar"
              aria-label="Preparation checklist progress"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={progressPercent}
            >
              <div
                className="progress-bar__fill"
                style={{ width: `${progressPercent}%` }}
              />
            </div>

            <ul className="prep-checklist">
              {prepChecklist.map((stepText, index) => {
                const checkboxId = `prep-step-${id}-${index}`;
                const isChecked = completedSteps.includes(index);

                return (
                  <li key={checkboxId} className="prep-checklist__item">
                    <input
                      id={checkboxId}
                      type="checkbox"
                      className="prep-checkbox"
                      checked={isChecked}
                      onChange={() => onToggleChecklistStep(id, index)}
                    />
                    <label
                      htmlFor={checkboxId}
                      className={`prep-label ${isChecked ? 'is-done' : ''}`}
                    >
                      {stepText}
                    </label>
                  </li>
                );
              })}
            </ul>

            <div className="prep-note-field">
              <div className="prep-note-head">
                <label htmlFor={`prep-note-${id}`} className="field-label">
                  Personal project notes
                </label>
                {personalNote.length > 0 && (
                  <button
                    type="button"
                    className="note-clear-link"
                    onClick={() => onUpdateNote(id, '')}
                  >
                    Clear note
                  </button>
                )}
              </div>
              <textarea
                id={`prep-note-${id}`}
                className="prep-textarea"
                rows={3}
                value={personalNote}
                onChange={(event) => onUpdateNote(id, event.target.value)}
                placeholder="Jot down questions, links, or ideas (saved locally in your browser)..."
              />
              <p className="prep-note-count tabular-nums">
                {personalNote.length} characters · Auto-saved locally
              </p>
            </div>
          </section>
        </aside>
      </div>
    </section>
  );
}
