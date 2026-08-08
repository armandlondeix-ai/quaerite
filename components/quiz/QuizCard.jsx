import { useI18n } from "../i18n/I18nProvider";

function Choice({ text, index, card, selected, locked, onSelect }) {
  const correct = index === card.correct;
  const wrong = selected === index && !correct;
  const className = [
    "choice",
    locked && correct ? "correct" : "",
    wrong ? "wrong" : "",
    locked && !correct && !wrong ? "dimmed" : ""
  ].filter(Boolean).join(" ");

  return (
    <button className={className} disabled={locked} onClick={() => onSelect(index)} type="button">
      {text}
    </button>
  );
}

export default function QuizCard({ card, selected, details, readOnly, onSelect, onToggleDetails }) {
  const { t } = useI18n();
  const locked = readOnly || selected !== null;

  return (
    <article className="card">
      <div className="ref-row">
        <div className="ref-left">
          <button className="part-tag" onClick={onToggleDetails} type="button">{card.part}</button>
          <span className="ref">{card.reference}</span>
        </div>
      </div>

      <div className={`arbo-path${details ? " show" : ""}`}>
        {card.arbo.split(" › ").map((level, index) => (
          <div className="arbo-level" key={`${level}-${index}`}>{index ? `› ${level}` : level}</div>
        ))}
      </div>

      <h1 className="question">{card.question}</h1>
      <div className="choices">
        {card.choices.map((choice, index) => (
          <Choice
            card={card}
            index={index}
            key={choice}
            locked={locked}
            onSelect={onSelect}
            selected={selected}
            text={choice}
          />
        ))}
      </div>

      {locked && (
        <div className="explanation show">
          <div className="exp-text">{card.explanation}</div>
          <div className="deepen">
            <button className="deepen-toggle" onClick={onToggleDetails} type="button">
              <span className="glyph">{details ? "−" : "+"}</span><span>{t.details}</span>
            </button>
            {details && <div className="deepen-body show">{card.more}</div>}
          </div>
        </div>
      )}
    </article>
  );
}
