"use client";

import { useState } from "react";
import { createClient } from "@/lib/supabase/client";

type Lesson = {
  id: string;
  title: string;
  hours: number;
  video_url: string | null;
};

export default function LessonList({
  lessons,
  completedIds,
}: {
  lessons: Lesson[];
  completedIds: string[];
}) {
  const [completed, setCompleted] = useState(new Set(completedIds));
  const supabase = createClient();

  const progressPct = lessons.length ? Math.round((completed.size / lessons.length) * 100) : 0;

  async function toggle(lessonId: string) {
    const isDone = completed.has(lessonId);
    const next = new Set(completed);
    isDone ? next.delete(lessonId) : next.add(lessonId);
    setCompleted(next);

    const {
      data: { user },
    } = await supabase.auth.getUser();
    if (!user) return;

    await supabase.from("lesson_progress").upsert({
      user_id: user.id,
      lesson_id: lessonId,
      completed: !isDone,
      completed_at: !isDone ? new Date().toISOString() : null,
    });
  }

  return (
    <div>
      <div className="flex items-center gap-3 mb-2">
        <span className="font-mono text-xs text-muted">{progressPct}% completado</span>
      </div>
      <div className="w-full h-1.5 bg-surface2 rounded-full mb-8 overflow-hidden">
        <div
          className="h-full bg-amber transition-all"
          style={{ width: `${progressPct}%` }}
        />
      </div>

      <div className="flex flex-col gap-2">
        {lessons.map((lesson, i) => {
          const done = completed.has(lesson.id);
          return (
            <div
              key={lesson.id}
              className="flex items-center gap-4 border border-line/20 bg-surface rounded px-4 py-3"
            >
              <button
                onClick={() => toggle(lesson.id)}
                aria-label={done ? "Marcar como pendiente" : "Marcar como completada"}
                className={`w-5 h-5 flex-shrink-0 rounded-sm border flex items-center justify-center font-mono text-[11px] ${
                  done ? "bg-amber border-amber text-bg" : "border-line text-transparent"
                }`}
              >
                ✓
              </button>
              <span className="font-mono text-xs text-muted w-6">{String(i + 1).padStart(2, "0")}</span>
              <span className={`text-sm flex-1 ${done ? "text-muted line-through" : "text-paper"}`}>
                {lesson.title}
              </span>
              <span className="font-mono text-xs text-muted">{lesson.hours} h</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
