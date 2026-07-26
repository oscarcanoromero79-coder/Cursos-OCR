"use client";

import { useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { useSearchParams } from "next/navigation";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");
  const searchParams = useSearchParams();
  const redirect = searchParams.get("redirect") ?? "/dashboard";
  const supabase = createClient();

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    const { error } = await supabase.auth.signInWithOtp({
      email,
      options: {
        emailRedirectTo: `${window.location.origin}/auth/callback?redirect=${redirect}`,
      },
    });
    if (error) setError(error.message);
    else setSent(true);
  }

  return (
    <div className="px-8 py-20 max-w-sm mx-auto text-center">
      <h1 className="font-display font-bold text-2xl mb-2">Iniciar sesión</h1>
      <p className="text-muted text-sm mb-8">
        Te enviamos un enlace mágico, sin contraseña.
      </p>

      {sent ? (
        <p className="font-mono text-sm text-cyan">
          Revisa tu correo ({email}) y haz clic en el enlace para entrar.
        </p>
      ) : (
        <form onSubmit={handleSubmit} className="flex flex-col gap-3">
          <input
            type="email"
            required
            placeholder="tu@correo.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="bg-surface border border-line/30 rounded px-3 py-2.5 text-sm outline-none focus:border-cyan"
          />
          <button
            type="submit"
            className="py-2.5 bg-amber text-bg rounded-sm font-mono text-[13px] tracking-wide"
          >
            ENVIAR ENLACE
          </button>
          {error && <p className="text-sm text-red-400">{error}</p>}
        </form>
      )}
    </div>
  );
}
