import { NextRequest, NextResponse } from "next/server";
import type Stripe from "stripe";
import { getAppBaseUrl, getStripeClient } from "@/lib/stripe";

interface CheckoutRequestBody {
  planId: string;
  planName: string;
  amountCents: number;
  billingMode: "subscription" | "payment";
  billingInterval?: "month" | "year";
  trialDays?: number;
  metadata?: Record<string, string>;
}

export async function POST(req: NextRequest) {
  const stripe = getStripeClient();
  if (!stripe) {
    return NextResponse.json(
      {
        configured: false,
        error:
          "STRIPE_SECRET_KEY is missing. Add it to .env.local to launch live Stripe Checkout.",
      },
      { status: 503 }
    );
  }

  try {
    const body = (await req.json()) as CheckoutRequestBody;
    const {
      planId,
      planName,
      amountCents,
      billingMode,
      billingInterval = "month",
      trialDays,
      metadata = {},
    } = body;

    if (!planId || !planName || !Number.isFinite(amountCents) || amountCents <= 0) {
      return NextResponse.json(
        { error: "Invalid checkout plan parameters." },
        { status: 400 }
      );
    }

    const requestOrigin = req.headers.get("origin") ?? undefined;
    const baseUrl = getAppBaseUrl(requestOrigin);

    const priceData: Stripe.Checkout.SessionCreateParams.LineItem.PriceData = {
      currency: "usd",
      product_data: {
        name: planName,
        description:
          billingMode === "subscription"
            ? "AIcompFinBM Institutional Compute Market Intelligence Terminal"
            : "AIcompFinBM Institutional Compute Dataset / Underwriting Pack",
      },
      unit_amount: Math.round(amountCents),
      ...(billingMode === "subscription"
        ? {
            recurring: {
              interval: billingInterval === "year" ? "year" : "month",
            },
          }
        : {}),
    };

    const sessionParams: Stripe.Checkout.SessionCreateParams = {
      mode: billingMode,
      line_items: [
        {
          price_data: priceData,
          quantity: 1,
        },
      ],
      ...(billingMode === "payment" ? { customer_creation: "always" } : {}),
      metadata: {
        planId,
        planName,
        billingMode,
        ...metadata,
      },
      success_url: `${baseUrl}/checkout/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${baseUrl}/checkout/cancel`,
      allow_promotion_codes: true,
    };

    if (
      billingMode === "subscription" &&
      typeof trialDays === "number" &&
      trialDays > 0
    ) {
      sessionParams.subscription_data = {
        trial_period_days: trialDays,
        metadata: {
          planId,
          planName,
        },
      };
    }

    const session = await stripe.checkout.sessions.create(sessionParams);

    return NextResponse.json({
      configured: true,
      sessionId: session.id,
      url: session.url,
    });
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Failed to create Stripe Checkout session.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
