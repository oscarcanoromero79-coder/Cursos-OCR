import { createClient } from "@/lib/supabase/server";
import Link from "next/link";

export default async function DashboardPage() {
  const supabase = createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  const { data: purchases } = await supabase
    .from("purchases")
    .select("course_id, courses(*)")
    .eq("user_id", user!.id);

  const courses = (purchases ?? []).map((p: any) => p.courses).filter(Boolean);

  return (
    <div className="px-8 py-10">
      <h1 className="font-display font-bold text-2xl mb-1">Mis cursos</h1>
      <p className="text-muted text-sm mb-8">{user?.email}</p>

      {courses.length === 0 ? (
        <p className="text-muted text-sm">
          Todavía no tienes cursos.{" "}
          <Link href="/" className="text-cyan">
            Explora el catálogo
          </Link>
          .
        </p>
      ) : (
        <div className="grid gap-4" style={{ gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))" }}>
          {courses.map((course: any) => (
            <Link
              key={course.id}
              href={`/dashboard/${course.slug}`}
              className="block border border-line/20 bg-surface rounded p-5 hover:border-cyan transition-colors"
            >
              <span className="font-mono text-[11px] text-muted">{course.code}</span>
              <h3 className="font-display font-bold text-base mt-2">{course.title}</h3>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
