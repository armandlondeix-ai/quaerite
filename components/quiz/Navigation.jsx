export default function Navigation({ canGoBack, canContinue, onPrevious, onNext }) {
  return (
    <nav className="nav-controls" aria-label="Navigation">
      <button className="nav-btn secondary" disabled={!canGoBack} onClick={onPrevious} type="button">
        ‹
      </button>
      <button className={`nav-btn primary${canContinue ? " show" : ""}`} disabled={!canContinue} onClick={onNext} type="button">
        Continuer ›
      </button>
    </nav>
  );
}
