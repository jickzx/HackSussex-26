"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "../../../lib/supabaseClient";

export default function AuthCallback() {
  const router = useRouter();

  useEffect(() => {
    const run = async () => {
      const { data } = await supabase.auth.getSession();
      if (data.session) router.replace("/");
      else router.replace("/signin");
    };
    run();
  }, [router]);

  return <div style={{ padding: 24 }}>Signing you in…</div>;
}