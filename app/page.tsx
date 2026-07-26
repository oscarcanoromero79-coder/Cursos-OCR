import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import DimLine from "@/components/DimLine";
import CornerMarks from "@/components/CornerMarks";

export const revalidate = 60;

export default async function HomePage() {
  const supabase = createClient();
  const { data: courses } = await supabase
    .from("courses")
    .select("*")
    .order("code");

  return (
    <>
      <section className="relative overflow-hidden blueprint-grid px-8 pt-14 pb-12">
        <CornerMarks inset={16} size={22} />
        <div className="relative max-w-xl">
          <span className="font-mono text-[11px] text-amber tracking-wide">
            PROYECTO Nº 2026-CAT · ESCALA 1:1
          </span>
          <h1 className="font-display font-bold text-4xl leading-tight my-4">
            Domina CATIA V5 desde el primer sketch
          </h1>
          <p className="text-muted text-[15px] leading-relaxed max-w-md mb-7">
            Cursos técnicos de diseño mecánico e ingeniería, estructurados como
            proyectos reales: de la primera pieza al plano listo para taller.
          </p>
          <div className="max-w-xs">
            <DimLine label={`${courses?.length ?? 0} CURSOS DISPONIBLES`} />
          </div>
        </div>
      </section>

      <section className="px-8 pb-14">
        <div className="flex items-center gap-3 mb-5">
          <span className="font-mono text-xs text-muted tracking-wide">ÍNDICE DE LÁMINAS</span>
          <div className="flex-1 border-t border-line/20" />
        </div>
        <div className="grid gap-5" style={{ gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))" }}>
          {courses?.map((course) => (
            <Link
              key={course.id}
              href={`/cursos/${course.slug}`}
              className="relative block rounded border border-line/20 bg-surface px-5 pt-5 pb-4 hover:border-cyan transition-colors"
            >
              <CornerMarks inset={8} size={12} />
              <span className="font-mono text-[11px] text-muted">{course.code}</span>
              <h3 className="font-display font-bold text-lg my-3 leading-snug min-h-[46px]">
                {course.title}
              </h3>
              <p className="text-muted text-[13px] leading-relaxed min-h-[58px] mb-4">
                {course.blurb}
              </p>
              <DimLine label={`${course.hours} H`} className="mb-4" />
              <div className="flex justify-between items-center">
                <span className="font-mono text-[10px] border border-line px-2 py-0.5 rounded-sm tracking-wide">
                  {course.level}
                </span>
                <span className="font-mono text-xl text-amber">
                  ${(course.price_cents / 100).toFixed(0)}
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
