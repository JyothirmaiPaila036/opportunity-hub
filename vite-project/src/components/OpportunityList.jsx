import { OpportunityCard } from './OpportunityCard';

export function OpportunityList({
  opportunities,
  isSaved,
  compareIds = [],
  getPrepCounts,
  viewLayout = 'grid',
  onViewDetails,
  onToggleSave,
  onToggleCompare,
  registerDetailsButton,
}) {
  return (
    <ul
      className={`opportunity-grid ${
        viewLayout === 'list' ? 'opportunity-grid--list' : ''
      }`}
      aria-label="Available opportunities"
    >
      {opportunities.map((opportunity) => {
        const prepCounts = getPrepCounts
          ? getPrepCounts(opportunity)
          : { done: 0, total: 0 };

        return (
          <li key={opportunity.id} className="opportunity-grid__item">
            <OpportunityCard
              opportunity={opportunity}
              isSaved={isSaved(opportunity.id)}
              isCompared={compareIds.includes(opportunity.id)}
              prepDoneCount={prepCounts.done}
              prepTotalCount={prepCounts.total}
              viewLayout={viewLayout}
              onViewDetails={onViewDetails}
              onToggleSave={onToggleSave}
              onToggleCompare={onToggleCompare}
              detailsButtonRef={(node) =>
                registerDetailsButton(opportunity.id, node)
              }
            />
          </li>
        );
      })}
    </ul>
  );
}
