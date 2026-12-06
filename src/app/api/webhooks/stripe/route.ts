import { NextRequest, NextResponse } from "next/server";
import type Stripe from "stripe";
import { getStripeClient, isWebhookSecretConfigured } from "@/lib/stripe";

export async function POST(req: NextRequest) {
  const stripe = getStripeClient();
  if (!stripe || !isWebhookSecretConfigured()) {
    return NextResponse.json(
      {
        error:
          "Stripe webhook handler requires STRIPE_SECRET_KEY and STRIPE_WEBHOOK_SECRET.",
      },
      { status: 503 }
    );
  }

  const signature = req.headers.get("stripe-signature");
  if (!signature) {
    return NextResponse.json(
      { error: "Missing stripe-signature header." },
      { status: 400 }
    );
  }

  const rawBody = await req.text();
  let event: Stripe.Event;

  try {
    event = stripe.webhooks.constructEvent(
      rawBody,
      signature,
      process.env.STRIPE_WEBHOOK_SECRET as string
    );
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Webhook signature verification failed.";
    return NextResponse.json({ error: message }, { status: 400 });
  }

  switch (event.type) {
    case "checkout.session.completed": {
      const session = event.data.object as Stripe.Checkout.Session;
      console.info("[AIcompFinBM Stripe Webhook] checkout.session.completed", {
        sessionId: session.id,
        mode: session.mode,
        planId: session.metadata?.planId,
        customerId: session.customer,
      });
      break;
    }
    case "customer.subscription.trial_will_end": {
      const sub = event.data.object as Stripe.Subscription;
      console.info(
        "[AIcompFinBM Stripe Webhook] customer.subscription.trial_will_end",
        {
          subscriptionId: sub.id,
          customerId: sub.customer,
          trialEnd: sub.trial_end,
        }
      );
      break;
    }
    case "customer.subscription.updated": {
      const sub = event.data.object as Stripe.Subscription;
      console.info(
        "[AIcompFinBM Stripe Webhook] customer.subscription.updated",
        {
          subscriptionId: sub.id,
          status: sub.status,
        }
      );
      break;
    }
    case "customer.subscription.deleted": {
      const sub = event.data.object as Stripe.Subscription;
      console.info(
        "[AIcompFinBM Stripe Webhook] customer.subscription.deleted",
        {
          subscriptionId: sub.id,
          customerId: sub.customer,
        }
      );
      break;
    }
    default:
      break;
  }

  return NextResponse.json({ received: true, type: event.type });
}
