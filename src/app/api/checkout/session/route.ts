import { NextRequest, NextResponse } from "next/server";
import type Stripe from "stripe";
import { getStripeClient } from "@/lib/stripe";

export async function GET(req: NextRequest) {
  const sessionId = req.nextUrl.searchParams.get("session_id");
  if (!sessionId) {
    return NextResponse.json(
      { error: "Missing session_id query parameter." },
      { status: 400 }
    );
  }

  const stripe = getStripeClient();
  if (!stripe) {
    return NextResponse.json(
      {
        configured: false,
        error: "STRIPE_SECRET_KEY is not configured.",
      },
      { status: 503 }
    );
  }

  try {
    const session = await stripe.checkout.sessions.retrieve(sessionId, {
      expand: ["subscription", "line_items"],
    });

    const subscription =
      typeof session.subscription === "object" && session.subscription !== null
        ? (session.subscription as Stripe.Subscription)
        : null;

    const customerId =
      typeof session.customer === "string"
        ? session.customer
        : session.customer?.id ?? undefined;

    return NextResponse.json({
      id: session.id,
      status: session.status,
      paymentStatus: session.payment_status,
      mode: session.mode,
      amountTotal: session.amount_total,
      currency: session.currency,
      customerEmail: session.customer_details?.email ?? session.customer_email,
      customerId,
      planId: session.metadata?.planId ?? "pro-monthly",
      planName:
        session.metadata?.planName ??
        session.line_items?.data?.[0]?.description ??
        "AIcompFinBM Plan",
      subscriptionStatus: subscription?.status ?? null,
      trialEnd: subscription?.trial_end
        ? new Date(subscription.trial_end * 1000).toISOString()
        : null,
    });
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Unable to retrieve Stripe session.";
    return NextResponse.json({ error: message }, { status: 404 });
  }
}
