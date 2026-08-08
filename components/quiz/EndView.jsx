import History from "./History";
import { useI18n } from "../i18n/I18nProvider";

export default function EndView({ days, onSelect }) {
  const { t } = useI18n();
  return (
    <section className="endview show" aria-label="Fin de session">
      <div className="end-icon" aria-hidden="true">✓</div>
      <div className="msg">{t.done}</div>
      <div className="sub">{t.tomorrow}</div>
      <History days={days} onSelect={onSelect} />
    </section>
  );
}
