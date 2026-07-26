-- Ejecuta esto en el SQL Editor de tu proyecto de Supabase.

create table if not exists courses (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  code text not null,
  title text not null,
  blurb text not null,
  level text not null,           -- BASICO | INTERMEDIO | AVANZADO | BUNDLE
  hours numeric not null,
  price_cents integer not null,  -- precio en centavos, ej. 9900 = $99.00
  instructor text not null,
  icon text not null default 'cube',
  created_at timestamptz default now()
);

create table if not exists lessons (
  id uuid primary key default gen_random_uuid(),
  course_id uuid references courses(id) on delete cascade,
  position integer not null,
  title text not null,
  hours numeric not null default 1,
  video_url text,                -- URL de Mux/Bunny/YouTube no listado
  created_at timestamptz default now()
);

create table if not exists purchases (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete cascade,
  course_id uuid references courses(id) on delete cascade,
  stripe_session_id text unique,
  amount_cents integer not null,
  created_at timestamptz default now(),
  unique (user_id, course_id)
);

create table if not exists lesson_progress (
  user_id uuid references auth.users(id) on delete cascade,
  lesson_id uuid references lessons(id) on delete cascade,
  completed boolean not null default false,
  completed_at timestamptz,
  primary key (user_id, lesson_id)
);

-- Row Level Security
alter table courses enable row level security;
alter table lessons enable row level security;
alter table purchases enable row level security;
alter table lesson_progress enable row level security;

-- Cursos y lecciones son de lectura pública (es el catálogo)
create policy "Cursos visibles para todos" on courses for select using (true);
create policy "Lecciones visibles para todos" on lessons for select using (true);

-- Cada usuario solo ve sus propias compras y su propio progreso
create policy "Ver mis compras" on purchases for select using (auth.uid() = user_id);
create policy "Ver mi progreso" on lesson_progress for select using (auth.uid() = user_id);
create policy "Actualizar mi progreso" on lesson_progress for insert with check (auth.uid() = user_id);
create policy "Modificar mi progreso" on lesson_progress for update using (auth.uid() = user_id);

-- Datos de ejemplo (los mismos 6 cursos del prototipo)
insert into courses (slug, code, title, blurb, level, hours, price_cents, instructor, icon) values
('fundamentos-sketcher-part-design', 'CAT-101', 'Fundamentos de Sketcher y Part Design', 'El primer sólido, de cero. Restricciones, extrusiones y el flujo de trabajo base que usarás en cada pieza.', 'BASICO', 12, 9900, 'R. Almeyda', 'cube'),
('ensambles-assembly-design', 'CAT-201', 'Ensambles con Assembly Design', 'Restricciones de ensamble, análisis de interferencias y explosionados listos para plano.', 'INTERMEDIO', 16, 14900, 'R. Almeyda', 'gear'),
('superficies-avanzadas-gsd', 'CAT-301', 'Superficies avanzadas con GSD', 'Generative Shape Design: superficies complejas, continuidad y reconstrucción de geometría orgánica.', 'AVANZADO', 20, 19900, 'L. Farfán', 'surface'),
('planos-drafting-profesional', 'CAT-401', 'Planos y Drafting profesional', 'De la pieza 3D al plano de taller: vistas, cotas, tolerancias y cajetines listos para fabricación.', 'INTERMEDIO', 10, 8900, 'R. Almeyda', 'drafting'),
('chapa-metalica-sheet-metal', 'CAT-501', 'Chapa metálica: Sheet Metal Design', 'Paredes, pestañas, desdoblado y factor K aplicados a piezas reales de chapa.', 'AVANZADO', 14, 15900, 'L. Farfán', 'fold'),
('ruta-completa-certificacion', 'CAT-901', 'Ruta completa: cero a certificación', 'Los cinco cursos anteriores en una sola ruta, con seguimiento de progreso y examen final.', 'BUNDLE', 60, 49900, 'Equipo NURBS', 'cert')
on conflict (slug) do nothing;

-- Lecciones de ejemplo para CAT-101, así puedes probar el flujo de compra
-- y progreso de inmediato. Repite este patrón para los demás cursos,
-- o cárgalas desde un panel de administración más adelante.
insert into lessons (course_id, position, title, hours, video_url)
select id, 1, 'Interfaz y árbol de especificaciones', 1.5, null from courses where slug = 'fundamentos-sketcher-part-design'
union all
select id, 2, 'Sketcher: restricciones y cotas', 3, null from courses where slug = 'fundamentos-sketcher-part-design'
union all
select id, 3, 'Extrusión, revolución y bolsillos', 3, null from courses where slug = 'fundamentos-sketcher-part-design'
union all
select id, 4, 'Chaflanes, redondeos y patrones', 2.5, null from courses where slug = 'fundamentos-sketcher-part-design'
union all
select id, 5, 'Proyecto final: pieza mecanizada', 2, null from courses where slug = 'fundamentos-sketcher-part-design';
