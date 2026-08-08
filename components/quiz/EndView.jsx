import History from "./History";

export default function EndView({ days, onSelect }) {
  return (
    <section className="endview show" aria-label="Fin de session">
      <div className="end-icon" aria-hidden="true">✓</div>
      <div className="msg">C&apos;est fait pour aujourd&apos;hui.</div>
      <div className="sub">5 nouvelles cartes t&apos;attendent demain.</div>
      <History days={days} onSelect={onSelect} />
    </section>
  );
}
