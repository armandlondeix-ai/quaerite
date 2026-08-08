"use client";

import { useState } from "react";
import { useI18n } from "../components/i18n/I18nProvider";
import Sidebar from "../components/navigation/Sidebar";
import { historyDecks, todayCards, weekHistory } from "../data/cards";
import { getDeckForHistoryDay, isSessionFinished } from "../lib/quiz";
import AuthGuard from "../components/auth/AuthGuard";
import EndView from "../components/quiz/EndView";
import Navigation from "../components/quiz/Navigation";
import ProgressHeader from "../components/quiz/ProgressHeader";
import QuizCard from "../components/quiz/QuizCard";

export default function HomePage() {
  const [deck, setDeck] = useState(todayCards);
  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState(null);
  const [details, setDetails] = useState(false);
  const [historyDayIndex, setHistoryDayIndex] = useState(null);
  const { t } = useI18n();

  const finished = isSessionFinished(current, deck.length);
  const card = deck[current];
  const historyDay = historyDayIndex === null ? null : weekHistory[historyDayIndex];
  const readOnly = historyDay !== null;
  const canContinue = readOnly || selected !== null;

  function resetSession(nextDeck, startAt = 0) {
    setDeck(nextDeck);
    setCurrent(startAt);
    setSelected(null);
    setDetails(false);
  }

  function openHistory(dayIndex) {
    const nextDeck = getDeckForHistoryDay(dayIndex, todayCards, historyDecks, weekHistory);
    setHistoryDayIndex(dayIndex);
    resetSession(nextDeck);
  }

  function returnToToday() {
    setHistoryDayIndex(null);
    resetSession(todayCards, todayCards.length);
  }

  function selectAnswer(index) {
    if (!readOnly && selected === null) setSelected(index);
  }

  function nextCard() {
    if (!canContinue || current >= deck.length) return;
    setCurrent((value) => value + 1);
    setSelected(null);
    setDetails(false);
  }

  function previousCard() {
    if (current === 0) return;
    setCurrent((value) => value - 1);
    setSelected(null);
    setDetails(false);
  }

  return (
    <AuthGuard>
      <Sidebar />
      <main className="stage">
      <header className="top-bar">
        {!finished && (
          <ProgressHeader
            current={current}
            historyDay={historyDay}
            onBack={returnToToday}
            total={deck.length}
          />
        )}
      </header>

      <section className="deck-area" aria-live="polite">
        {!finished && card && (
          <>
            <div className="deck">
              <div className={`stack-edge e2${!readOnly && deck.length - current > 2 ? " visible" : ""}`} />
              <div className={`stack-edge e1${!readOnly && deck.length - current > 1 ? " visible" : ""}`} />
              <QuizCard
                card={card}
                details={details}
                onSelect={selectAnswer}
                onToggleDetails={() => setDetails((value) => !value)}
                readOnly={readOnly}
                selected={selected}
              />
            </div>
            <Navigation
              canContinue={canContinue}
              canGoBack={current > 0}
              onNext={nextCard}
              onPrevious={previousCard}
            />
          </>
        )}

        {finished && <EndView days={weekHistory} onSelect={openHistory} />}
      </section>

      <aside className="testbar">
        <div className="warning">{t.test}</div>
      </aside>
      </main>
    </AuthGuard>
  );
}
