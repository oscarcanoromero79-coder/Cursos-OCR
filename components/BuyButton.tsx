"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function BuyButton({
  courseId,
  isLoggedIn,
  slug,
}: {
  courseId: string;
  isLoggedIn: boolean;
  slug: string;
}) {
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  async function handleClick() {
    if (!isLoggedIn) {
      router.push(`/login?redirect=/cursos/${slug}`);
      return;
    }
    setLoading(true);
    const res = await fetch("/api/checkout", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ courseId }),
    });
    const data = await res.json();
    if (data.url) {
      window.location.href = data.url;
    } else {
      setLoading(false);
      alert(data.error ?? "No se pudo iniciar el pago. Intenta de nuevo.");
    }
  }

  return (
    <button
      onClick={handleClick}
      disabled={loading}
      className="w-full py-3 bg-amber text-bg rounded-sm font-mono text-[13px] tracking-wide mb-5 disabled:opacity-60"
    >
      {loading ? "REDIRIGIENDO..." : "INSCRIBIRME AHORA"}
    </button>
  );
}
