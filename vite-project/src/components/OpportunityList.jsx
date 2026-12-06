import { OpportunityCard } from './OpportunityCard';

export function OpportunityList({
  opportunities,
  isSaved,
  onViewDetails,
  onToggleSave,
  registerDetailsButton,
}) {
  return (
    <ul className="opportunity-grid" aria-label="Available opportunities">
      {opportunities.map((opportunity) => (
        <li key={opportunity.id} className="opportunity-grid__item">
          <OpportunityCard
            opportunity={opportunity}
            isSaved={isSaved(opportunity.id)}
            onViewDetails={onViewDetails}
            onToggleSave={onToggleSave}
            detailsButtonRef={(node) => registerDetailsButton(opportunity.id, node)}
          />
        </li>
      ))}
    </ul>
  );
}
