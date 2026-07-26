import { createClient } from "@/lib/supabase/server";
import { notFound, redirect } from "next/navigation";
import LessonList from "@/components/LessonList";

export default async function CoursePlayerPage({ params }: { params: { slug: string } }) {
  const supabase = createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  const { data: course } = await supabase
    .from("courses")
    .select("*")
    .eq("slug", params.slug)
    .single();

  if (!course) notFound();

  const { data: purchase } = await supabase
    .from("purchases")
    .select("id")
    .eq("user_id", user!.id)
    .eq("course_id", course.id)
    .maybeSingle();

  // Si no compró el curso, lo mandamos a la página de venta.
  if (!purchase) redirect(`/cursos/${course.slug}`);

  const { data: lessons } = await supabase
    .from("lessons")
    .select("*")
    .eq("course_id", course.id)
    .order("position");

  const { data: progress } = await supabase
    .from("lesson_progress")
    .select("lesson_id, completed")
    .eq("user_id", user!.id);

  const completedIds = new Set(
    (progress ?? []).filter((p) => p.completed).map((p) => p.lesson_id)
  );

  return (
    <div className="px-8 py-10 max-w-2xl">
      <span className="font-mono text-[11px] text-muted">{course.code}</span>
      <h1 className="font-display font-bold text-2xl my-2">{course.title}</h1>

      <LessonList lessons={lessons ?? []} completedIds={Array.from(completedIds)} />
    </div>
  );
}
