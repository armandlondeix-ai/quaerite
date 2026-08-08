export default function ProgressHeader({ current, total, historyDay, onBack }) {
  if (historyDay !== null) {
    return (
      <div className="history-banner">
        <button className="history-back" onClick={onBack} type="button">‹ Retour</button>
        <span className="history-date">{historyDay.date}</span>
      </div>
    );
  }

  return (
    <div className="progress-container">
      <div className="progress-bar-bg">
        <div className="progress-bar-fill" style={{ width: `${total ? (current / total) * 100 : 0}%` }} />
      </div>
      <div className="progress-count">{current + 1}/{total}</div>
    </div>
  );
}
