export default function History({ days, onSelect }) {
  return (
    <div className="week-history">
      {days.map((day, index) => (
        <button
          className={`week-dot-btn${day.isToday ? " today" : ""}`}
          disabled={!day.done}
          aria-label={`${day.date}${day.done ? ` — ${day.score}/5` : " — non fait"}`}
          key={`${day.date}-${index}`}
          onClick={() => onSelect(index)}
          type="button"
        >
          <span className="week-label">{day.label}</span>
          <span className={`week-dot${day.done ? " done" : ""}${day.future ? " future" : ""}`}>
            {day.done ? day.score : ""}
          </span>
        </button>
      ))}
    </div>
  );
}
