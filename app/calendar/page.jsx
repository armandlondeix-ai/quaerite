"use client";

import Link from "next/link";
import AuthGuard from "../../components/auth/AuthGuard";
import Sidebar from "../../components/navigation/Sidebar";
import { useI18n } from "../../components/i18n/I18nProvider";
import { weekHistory } from "../../data/cards";

function CalendarContent() {
  const { t } = useI18n();

  return (
    <main className="settings-page">
      <section className="settings-card calendar-card">
        <h1>{t.calendar}</h1>
        <p className="calendar-intro">{t.todayLesson} et ton historique de révision.</p>
        <div className="calendar-grid">
          {weekHistory.map((day, index) => (
            <Link
              className={`calendar-day${day.isToday ? " today" : ""}${day.done ? " done" : ""}`}
              href={day.done ? `/lesson?day=${index}` : "/lesson"}
              key={`${day.date}-${index}`}
            >
              <span className="calendar-day-name">{day.label}</span>
              <strong>{day.done ? day.score : "·"}</strong>
              <span className="calendar-day-date">{day.date}</span>
              <span className="calendar-day-status">{day.done ? t.completed : day.future ? t.upcoming : "—"}</span>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}

export default function CalendarPage() {
  return <AuthGuard><Sidebar /><CalendarContent /></AuthGuard>;
}
