# NURBS Academy

Plataforma de cursos (CATIA V5) con catálogo, login sin contraseña, pagos con
Stripe y seguimiento de progreso por lección.

Stack: **Next.js 14 (App Router) + Supabase (auth y base de datos) + Stripe
(pagos)**, pensado para desplegarse en **Vercel**.

## 1. Crear el proyecto de Supabase

1. Crea un proyecto en https://supabase.com
2. Ve a **SQL Editor** y pega el contenido de `supabase/schema.sql`, luego
   ejecútalo. Esto crea las tablas (`courses`, `lessons`, `purchases`,
   `lesson_progress`), las políticas de seguridad (RLS) y carga los 6 cursos
   de ejemplo.
3. En **Authentication → Providers**, confirma que el proveedor de **Email**
   esté activo (funciona con "magic link", sin contraseña, ya configurado en
   el código).
4. En **Authentication → URL Configuration**, agrega tu dominio de Vercel
   (y `http://localhost:3000` para desarrollo) a las Redirect URLs.
5. Copia `Project URL` y `anon public key` desde **Project Settings → API**.

## 2. Crear la cuenta de Stripe

1. Crea una cuenta en https://stripe.com (modo test para empezar).
2. Copia tu **Secret key** desde **Developers → API keys**.
3. Instala el CLI de Stripe para probar el webhook en local:
   `stripe listen --forward-to localhost:3000/api/webhooks/stripe`
   Te dará un `whsec_...` — ese es tu `STRIPE_WEBHOOK_SECRET` local.
4. En producción, crea el webhook desde el dashboard de Stripe apuntando a
   `https://tu-dominio.vercel.app/api/webhooks/stripe`, evento
   `checkout.session.completed`, y copia el `whsec_...` que te den ahí.

## 3. Variables de entorno

Copia `.env.example` a `.env.local` y rellena los valores:

```
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=
STRIPE_SECRET_KEY=
STRIPE_WEBHOOK_SECRET=
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

## 4. Correr en local

```bash
npm install
npm run dev
```

Abre http://localhost:3000

## 5. Desplegar en Vercel

1. Sube este proyecto a un repositorio de GitHub.
2. En https://vercel.com, "Add New Project" → importa el repo.
3. En **Environment Variables**, agrega las mismas variables del paso 3
   (con `NEXT_PUBLIC_SITE_URL` apuntando a tu dominio real de Vercel).
4. Despliega. Luego actualiza el webhook de Stripe y las Redirect URLs de
   Supabase con la URL final de producción.

## Cómo agregar tus propios cursos

Puedes hacerlo directo en la tabla `courses` y `lessons` desde el **Table
Editor** de Supabase (sin escribir código), o insertando filas por SQL
siguiendo el patrón de `supabase/schema.sql`.

## Videos de las lecciones

El campo `video_url` en la tabla `lessons` está listo para recibir la URL de
tu proveedor de video (Mux, Bunny Stream, o incluso un YouTube "no listado"
para empezar). Aún no hay un reproductor embebido — es el siguiente paso
natural una vez que definas qué proveedor usar.

## Qué falta para producción real

- Reproductor de video embebido en `app/dashboard/[slug]/page.tsx`
- Panel de administración para crear/editar cursos sin tocar SQL
- Emails transaccionales (confirmación de compra, bienvenida)
- Manejo de reembolsos / cancelaciones desde Stripe
