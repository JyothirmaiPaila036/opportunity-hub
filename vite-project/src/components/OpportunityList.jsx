import { OpportunityCard } from './OpportunityCard';

export function OpportunityList({
  opportunities,
  isSaved,
  compareIds = [],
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
      {opportunities.map((opportunity) => (
        <li key={opportunity.id} className="opportunity-grid__item">
          <OpportunityCard
            opportunity={opportunity}
            isSaved={isSaved(opportunity.id)}
            isCompared={compareIds.includes(opportunity.id)}
            viewLayout={viewLayout}
            onViewDetails={onViewDetails}
            onToggleSave={onToggleSave}
            onToggleCompare={onToggleCompare}
            detailsButtonRef={(node) => registerDetailsButton(opportunity.id, node)}
          />
        </li>
      ))}
    </ul>
  );
}
