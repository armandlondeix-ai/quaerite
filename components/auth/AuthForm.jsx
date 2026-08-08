"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "../../lib/supabase";
import { useI18n } from "../i18n/I18nProvider";

export default function AuthForm() {
  const router = useRouter();
  const { t } = useI18n();
  const [mode, setMode] = useState("login");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  async function submit(event) {
    event.preventDefault();
    setMessage("");

    if (!supabase) {
      setMessage(t.noConfig);
      return;
    }

    setLoading(true);
    const result = mode === "login"
      ? await supabase.auth.signInWithPassword({ email, password })
      : await supabase.auth.signUp({
          email,
          password,
          options: { data: { display_name: name } }
        });

    setLoading(false);

    if (result.error) {
      setMessage(result.error.message);
      return;
    }

    if (mode === "signup" && !result.data.session) {
      setMessage(t.signupConfirmation);
      return;
    }

    router.push("/");
    router.refresh();
  }

  return (
    <form className="auth-form" onSubmit={submit}>
      <h1>{mode === "login" ? t.login : t.signup}</h1>

      {mode === "signup" && (
        <label>
          {t.name}
          <input required value={name} onChange={(event) => setName(event.target.value)} />
        </label>
      )}

      <label>
        {t.email}
        <input type="email" required value={email} onChange={(event) => setEmail(event.target.value)} />
      </label>

      <label>
        {t.password}
        <input type="password" minLength={6} required value={password} onChange={(event) => setPassword(event.target.value)} />
      </label>

      {message && <p className="auth-message" role="alert">{message}</p>}

      <button className="auth-submit" disabled={loading} type="submit">
        {loading ? t.loading : mode === "login" ? t.login : t.create}
      </button>

      <button className="auth-switch" onClick={() => setMode(mode === "login" ? "signup" : "login")} type="button">
        {mode === "login" ? t.signup : t.existing}
      </button>
    </form>
  );
}
