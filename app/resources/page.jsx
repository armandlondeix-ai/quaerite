"use client";

import Link from "next/link";
import AuthGuard from "../../components/auth/AuthGuard";
import { useI18n } from "../../components/i18n/I18nProvider";
import Sidebar from "../../components/navigation/Sidebar";

function ResourcesContent() {
  const { t } = useI18n();
  const title = t.resources;

  return (
    <main className="settings-page">
      <section className="settings-card resources-panel">
        <Link className="settings-back" href="/">{t.back}</Link>
        <h1>{title}</h1>
        <p>{t.resourcesDescription}</p>
        <a className="catechism-link" href="/catechisme.pdf" rel="noreferrer" target="_blank">
          {t.readCatechism}
        </a>
      </section>
    </main>
  );
}

export default function ResourcesPage() {
  return (
    <AuthGuard>
      <Sidebar />
      <ResourcesContent />
    </AuthGuard>
  );
}
