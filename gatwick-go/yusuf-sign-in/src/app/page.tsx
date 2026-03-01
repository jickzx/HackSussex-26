"use client";

import { useEffect, useState } from "react";
import { supabase } from "../lib/supabaseClient";
import Link from "next/link";

export default function Home() {
  const [loading, setLoading] = useState(true);
  const [email, setEmail] = useState<string | null>(null);
  const [points, setPoints] = useState<number>(0);

  useEffect(() => {
    const run = async () => {
      const { data: auth } = await supabase.auth.getUser();
      const user = auth.user;

      if (!user) {
        setLoading(false);
        return;
      }

      setEmail(user.email ?? null);

      // Ensure profile exists
      const { data: existing } = await supabase
        .from("profiles")
        .select("id, points")
        .eq("id", user.id)
        .maybeSingle();

      if (!existing) {
        await supabase.from("profiles").insert({
          id: user.id,
          email: user.email,
          points: 0,
        });
        setPoints(0);
      } else {
        setPoints(existing.points ?? 0);
      }

      setLoading(false);
    };

    run();
  }, []);

  const signOut = async () => {
    await supabase.auth.signOut();
    window.location.href = "/signin";
  };

  if (loading) return <div style={{ padding: 24 }}>Loading…</div>;

  if (!email) {
    return (
      <div style={{ padding: 24 }}>
        <h1>Plane Hunt</h1>
        <p>You’re not signed in.</p>
        <Link href="/signin">Go to sign in</Link>
      </div>
    );
  }

  return (
    <div style={{ padding: 24 }}>
      <h1>Plane Hunt</h1>
      <p>Signed in as: {email}</p>
      <p>Points: {points}</p>

      <button onClick={signOut} style={{ marginTop: 12, padding: 12 }}>
        Sign out
      </button>
    </div>
  );
}