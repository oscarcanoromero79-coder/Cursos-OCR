import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import LogoutButton from "@/components/LogoutButton";

export default async function Nav() {
  const supabase = createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  return (
    <div className="flex items-center justify-between px-8 py-4 border-b border-line/20">
      <Link href="/" className="flex items-center gap-2.5">
        <svg width="22" height="22" viewBox="0 0 22 22">
          <rect x="1" y="1" width="20" height="20" fill="none" stroke="#FFB020" strokeWidth="1.2" />
          <line x1="1" y1="11" x2="21" y2="11" stroke="#FFB020" strokeWidth="1" opacity="0.6" />
          <line x1="11" y1="1" x2="11" y2="21" stroke="#FFB020" strokeWidth="1" opacity="0.6" />
        </svg>
        <span className="font-display font-bold text-base tracking-wide">NURBS ACADEMY</span>
      </Link>
      <div className="flex items-center gap-7 font-mono text-xs tracking-wide">
        <Link href="/" className="hover:text-cyan">CATÁLOGO</Link>
        {user ? (
          <>
            <Link href="/dashboard" className="hover:text-cyan">MIS CURSOS</Link>
            <LogoutButton />
          </>
        ) : (
          <Link href="/login" className="hover:text-cyan">INICIAR SESIÓN</Link>
        )}
      </div>
    </div>
  );
}
