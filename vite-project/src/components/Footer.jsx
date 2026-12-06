export function Footer({ savedCount, isSubView, onNavigateHome }) {
  return (
    <footer className="site-footer">
      <div className="container site-footer__inner">
        <div>
          <p className="site-footer__brand">
            CareerSwami – Student Opportunity Dashboard
          </p>
          <p className="site-footer__note tabular-nums">
            Pure frontend React + Vite workspace · Saved items and prep checklists
            stay private in Local Storage ({savedCount} saved).
          </p>
        </div>

        <button
          type="button"
          className="btn btn-glass btn-compact"
          onClick={onNavigateHome}
        >
          {isSubView ? 'Back to opportunities' : 'Back to top'}
        </button>
      </div>
    </footer>
  );
}
