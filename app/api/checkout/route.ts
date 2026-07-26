import { NextResponse } from "next/server";
import { stripe } from "@/lib/stripe";
import { createClient } from "@/lib/supabase/server";

export async function POST(req: Request) {
  const supabase = createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json({ error: "Debes iniciar sesión." }, { status: 401 });
  }

  const { courseId } = await req.json();

  const { data: course } = await supabase
    .from("courses")
    .select("*")
    .eq("id", courseId)
    .single();

  if (!course) {
    return NextResponse.json({ error: "Curso no encontrado." }, { status: 404 });
  }

  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

  const session = await stripe.checkout.sessions.create({
    mode: "payment",
    payment_method_types: ["card"],
    customer_email: user.email,
    line_items: [
      {
        price_data: {
          currency: "usd",
          unit_amount: course.price_cents,
          product_data: {
            name: course.title,
            description: course.blurb,
          },
        },
        quantity: 1,
      },
    ],
    metadata: {
      user_id: user.id,
      course_id: course.id,
    },
    success_url: `${siteUrl}/dashboard/${course.slug}?compra=exitosa`,
    cancel_url: `${siteUrl}/cursos/${course.slug}`,
  });

  return NextResponse.json({ url: session.url });
}
