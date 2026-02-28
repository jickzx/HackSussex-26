"use client";

import { useState } from "react";
import { supabase } from "../../lib/supabaseClient";

export default function SignInPage() {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const sendLink = async () => {
    setError(null);
    const { error } = await supabase.auth.signInWithOtp({
      email,
      options: {
        emailRedirectTo: `${window.location.origin}/auth/callback`,
      },
    });

    if (error) setError(error.message);
    else setSent(true);
  };

  return (
    <div style={{ padding: 24, maxWidth: 420, margin: "0 auto" }}>
      <h1>Sign in</h1>
      <p>We’ll email you a one-tap sign-in link.</p>

      <input
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="you@example.com"
        inputMode="email"
        style={{ width: "100%", padding: 12, marginTop: 12 }}
      />

      <button
        onClick={sendLink}
        style={{ width: "100%", padding: 12, marginTop: 12 }}
      >
        Send magic link
      </button>

      {sent && <p style={{ marginTop: 12 }}>Check your email for the link.</p>}
      {error && <p style={{ marginTop: 12 }}>Error: {error}</p>}
    </div>
  );
}