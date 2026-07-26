import { NextResponse } from "next/server";
import { stripe } from "@/lib/stripe";
import { createAdminClient } from "@/lib/supabase/server";
import Stripe from "stripe";

// Stripe necesita el cuerpo crudo de la petición para verificar la firma.
export const runtime = "nodejs";

export async function POST(req: Request) {
  const body = await req.text();
  const signature = req.headers.get("stripe-signature")!;

  let event: Stripe.Event;
  try {
    event = stripe.webhooks.constructEvent(
      body,
      signature,
      process.env.STRIPE_WEBHOOK_SECRET!
    );
  } catch (err) {
    console.error("Firma de webhook inválida:", err);
    return NextResponse.json({ error: "Firma inválida" }, { status: 400 });
  }

  if (event.type === "checkout.session.completed") {
    const session = event.data.object as Stripe.Checkout.Session;
    const userId = session.metadata?.user_id;
    const courseId = session.metadata?.course_id;

    if (userId && courseId) {
      const supabase = createAdminClient();
      const { error } = await supabase.from("purchases").insert({
        user_id: userId,
        course_id: courseId,
        stripe_session_id: session.id,
        amount_cents: session.amount_total ?? 0,
      });
      if (error) console.error("Error al registrar la compra:", error);
    }
  }

  return NextResponse.json({ received: true });
}
