"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "../../lib/supabase";

export default function AuthForm() {
  const router = useRouter();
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
      setMessage("Supabase n'est pas encore configuré. Ajoute les variables dans .env.local.");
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
      setMessage("Compte créé. Consulte ton email pour confirmer l'inscription.");
      return;
    }

    router.push("/");
    router.refresh();
  }

  return (
    <form className="auth-form" onSubmit={submit}>
      <h1>{mode === "login" ? "Se connecter" : "Créer un compte"}</h1>
      <p className="auth-subtitle">Révise ton catéchisme et retrouve ta progression.</p>

      {mode === "signup" && (
        <label>
          Nom
          <input required value={name} onChange={(event) => setName(event.target.value)} />
        </label>
      )}

      <label>
        Email
        <input type="email" required value={email} onChange={(event) => setEmail(event.target.value)} />
      </label>

      <label>
        Mot de passe
        <input type="password" minLength={6} required value={password} onChange={(event) => setPassword(event.target.value)} />
      </label>

      {message && <p className="auth-message" role="alert">{message}</p>}

      <button className="auth-submit" disabled={loading} type="submit">
        {loading ? "Chargement…" : mode === "login" ? "Se connecter" : "S'inscrire"}
      </button>

      <button className="auth-switch" onClick={() => setMode(mode === "login" ? "signup" : "login")} type="button">
        {mode === "login" ? "Créer un compte" : "J'ai déjà un compte"}
      </button>
    </form>
  );
}
