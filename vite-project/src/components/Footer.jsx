export function Footer({ savedCount, onNavigateHome }) {
  return (
    <footer className="site-footer">
      <div className="container site-footer__inner">
        <div>
          <p className="site-footer__brand">
            CareerSwami – Student Opportunity Dashboard
          </p>
          <p className="site-footer__note">
            Pure frontend React + Vite application. Saved items and prep notes
            stay private in your browser&apos;s Local Storage ({savedCount} saved).
          </p>
        </div>

        <button
          type="button"
          className="btn btn-ghost btn-compact"
          onClick={onNavigateHome}
        >
          Back to top
        </button>
      </div>
    </footer>
  );
}
