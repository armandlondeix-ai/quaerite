"use client";

import Link from "next/link";
import AuthGuard from "../../components/auth/AuthGuard";
import { useTheme } from "../../components/theme/ThemeProvider";
import { useI18n } from "../../components/i18n/I18nProvider";
import Sidebar from "../../components/navigation/Sidebar";

function SettingsContent() {
  const { theme, setTheme } = useTheme();
  const { language, languages, setLanguage, t } = useI18n();

  return (
    <main className="settings-page">
      <section className="settings-card">
        <Link className="settings-back" href="/">{t.back}</Link>
        <>
            <h1>{t.settings}</h1>
            <div className="theme-setting">
              <div>
                <p className="settings-label">{t.appearance}</p>
                <p className="settings-email">{theme === "dark" ? t.dark : t.light}</p>
              </div>
              <button
                aria-label="Changer de thème"
                className="theme-toggle"
                onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
                type="button"
              >
                {theme === "dark" ? t.lightButton : t.darkButton}
              </button>
            </div>
            <div className="language-setting">
              <label className="settings-label" htmlFor="language-select">{t.language}</label>
              <select id="language-select" value={language} onChange={(event) => setLanguage(event.target.value)}>
                {languages.map(([code, label]) => <option key={code} value={code}>{label}</option>)}
              </select>
            </div>
        </>

      </section>
    </main>
  );
}

export default function SettingsPage() {
  return (
    <AuthGuard>
      <Sidebar />
      <SettingsContent />
    </AuthGuard>
  );
}
