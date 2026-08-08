import { useI18n } from "../i18n/I18nProvider";

export default function Navigation({ canGoBack, canContinue, onPrevious, onNext }) {
  const { t } = useI18n();
  return (
    <nav className="nav-controls" aria-label="Navigation">
      <button className="nav-btn secondary" disabled={!canGoBack} onClick={onPrevious} type="button">
        ‹
      </button>
      <button className={`nav-btn primary${canContinue ? " show" : ""}`} disabled={!canContinue} onClick={onNext} type="button">
        {t.continue}
      </button>
    </nav>
  );
}
