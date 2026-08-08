"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import AuthGuard from "../../components/auth/AuthGuard";
import Sidebar from "../../components/navigation/Sidebar";
import { useI18n } from "../../components/i18n/I18nProvider";
import { historyDecks, todayCards, weekHistory } from "../../data/cards";

function LessonContent() {
  const { t } = useI18n();
  const searchParams = useSearchParams();
  const dayIndex = Number(searchParams.get("day"));
  const isHistory = Number.isInteger(dayIndex) && dayIndex >= 0 && weekHistory[dayIndex];
  const cards = isHistory ? historyDecks[dayIndex] || todayCards : todayCards;
  const title = isHistory ? weekHistory[dayIndex].date : t.todayLesson;

  return (
    <main className="settings-page">
      <section className="settings-card lesson-card">
        <h1>{title}</h1>
        <p className="calendar-intro">{cards.length} {t.lessonCards}</p>
        <div className="lesson-list">
          {cards.map((card, index) => (
            <article className="lesson-item" key={`${card.part}-${index}`}>
              <span className="lesson-number">{index + 1}</span>
              <div>
                <strong>{card.reference}</strong>
                <p>{card.question}</p>
              </div>
            </article>
          ))}
        </div>
        {!isHistory && <Link className="lesson-start" href="/">{t.startLesson}</Link>}
      </section>
    </main>
  );
}

export default function LessonPage() {
  return <AuthGuard><Sidebar /><LessonContent /></AuthGuard>;
}
