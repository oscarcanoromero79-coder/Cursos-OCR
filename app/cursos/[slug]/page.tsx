import { createClient } from "@/lib/supabase/server";
import { notFound } from "next/navigation";
import CornerMarks from "@/components/CornerMarks";
import BuyButton from "@/components/BuyButton";

export default async function CourseDetailPage({ params }: { params: { slug: string } }) {
  const supabase = createClient();

  const { data: course } = await supabase
    .from("courses")
    .select("*")
    .eq("slug", params.slug)
    .single();

  if (!course) notFound();

  const { data: lessons } = await supabase
    .from("lessons")
    .select("*")
    .eq("course_id", course.id)
    .order("position");

  const {
    data: { user },
  } = await supabase.auth.getUser();

  let alreadyOwned = false;
  if (user) {
    const { data: purchase } = await supabase
      .from("purchases")
      .select("id")
      .eq("user_id", user.id)
      .eq("course_id", course.id)
      .maybeSingle();
    alreadyOwned = !!purchase;
  }

  const totalHours = lessons?.reduce((sum, l) => sum + Number(l.hours), 0) ?? course.hours;

  return (
    <div className="px-8 py-10 grid gap-10" style={{ gridTemplateColumns: "1.4fr 1fr" }}>
      <div>
        <span className="font-mono text-[11px] text-muted tracking-wide">{course.code}</span>
        <h1 className="font-display font-bold text-3xl my-3 leading-tight">{course.title}</h1>
        <p className="text-muted text-sm leading-relaxed max-w-lg">{course.blurb}</p>

        <div className="flex items-center gap-3 my-7">
          <span className="font-mono text-xs text-muted tracking-wide">LISTA DE MATERIALES</span>
          <div className="flex-1 border-t border-line/20" />
        </div>

        <div className="border border-line/20 rounded">
          <div className="grid grid-cols-[48px_1fr_70px] px-4 py-2.5 border-b border-line/20 font-mono text-[10px] text-muted tracking-wide">
            <span>ÍTEM</span>
            <span>DESCRIPCIÓN</span>
            <span className="text-right">HORAS</span>
          </div>
          {(lessons ?? []).map((l, i) => (
            <div
              key={l.id}
              className="grid grid-cols-[48px_1fr_70px] px-4 py-3 border-b border-line/10 items-center"
            >
              <span className="font-mono text-xs text-amber">{String(i + 1).padStart(2, "0")}</span>
              <span className="text-[13px]">{l.title}</span>
              <span className="font-mono text-xs text-muted text-right">{l.hours} h</span>
            </div>
          ))}
          <div className="grid grid-cols-[48px_1fr_70px] px-4 py-2.5">
            <span />
            <span className="font-mono text-[11px] text-muted tracking-wide">TOTAL</span>
            <span className="font-mono text-xs text-right">{totalHours} h</span>
          </div>
        </div>
      </div>

      <div className="relative bg-surface border border-line/20 rounded p-6 h-fit">
        <CornerMarks inset={10} size={14} />
        <div className="text-center my-2">
          <span className="font-mono text-3xl text-amber">${(course.price_cents / 100).toFixed(0)}</span>
        </div>

        {alreadyOwned ? (
          <a
            href={`/dashboard/${course.slug}`}
            className="block text-center w-full py-3 bg-amber text-bg rounded-sm font-mono text-[13px] tracking-wide mb-5"
          >
            IR AL CURSO
          </a>
        ) : (
          <BuyButton courseId={course.id} isLoggedIn={!!user} slug={course.slug} />
        )}

        <div className="flex flex-col gap-3.5 pt-4 border-t border-line/20 font-mono text-xs">
          <Field label="INSTRUCTOR" value={course.instructor} />
          <Field label="NIVEL" value={course.level} />
          <Field label="DURACIÓN" value={`${course.hours} horas`} />
          <Field label="ACCESO" value="De por vida" />
        </div>
      </div>
    </div>
  );
}

function Field({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex flex-col gap-0.5">
      <span className="text-[9px] tracking-wide text-muted">{label}</span>
      <span className="text-paper">{value}</span>
    </div>
  );
}
