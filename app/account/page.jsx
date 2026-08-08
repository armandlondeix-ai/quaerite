"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import AuthGuard from "../../components/auth/AuthGuard";
import Sidebar from "../../components/navigation/Sidebar";
import { useI18n } from "../../components/i18n/I18nProvider";
import { supabase } from "../../lib/supabase";

function AccountContent() {
  const router = useRouter();
  const { t } = useI18n();
  const [email, setEmail] = useState("");

  useEffect(() => {
    supabase?.auth.getUser().then(({ data }) => setEmail(data.user?.email || ""));
  }, []);

  async function signOut() {
    await supabase?.auth.signOut();
    router.replace("/login");
  }

  return (
    <main className="settings-page">
      <section className="settings-card">
        <Link className="settings-back" href="/">{t.back}</Link>
        <h1>{t.account}</h1>
        <p className="settings-label">{t.connected}</p>
        <p className="settings-email">{email || t.user}</p>
        <button className="settings-logout" onClick={signOut} type="button">{t.logout}</button>
      </section>
    </main>
  );
}

export default function AccountPage() {
  return <AuthGuard><Sidebar /><AccountContent /></AuthGuard>;
}
