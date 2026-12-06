import { NextRequest, NextResponse } from "next/server";
import { getAppBaseUrl, getStripeClient } from "@/lib/stripe";

interface PortalRequestBody {
  customerId?: string;
  customerEmail?: string;
}

export async function POST(req: NextRequest) {
  const stripe = getStripeClient();
  if (!stripe) {
    return NextResponse.json(
      {
        configured: false,
        error:
          "STRIPE_SECRET_KEY is missing in .env.local. Configure Stripe to launch the Customer Billing Portal.",
      },
      { status: 503 }
    );
  }

  try {
    const body = (await req.json()) as PortalRequestBody;
    let customerId = body.customerId;

    if (!customerId && body.customerEmail) {
      const customers = await stripe.customers.list({
        email: body.customerEmail,
        limit: 1,
      });
      customerId = customers.data[0]?.id;
    }

    if (!customerId) {
      return NextResponse.json(
        {
          error:
            "No Stripe customer record found in this browser session. Start a 7-day Pro trial on /pricing first to initialize your Stripe customer profile.",
        },
        { status: 400 }
      );
    }

    const requestOrigin = req.headers.get("origin") ?? undefined;
    const baseUrl = getAppBaseUrl(requestOrigin);

    const portalSession = await stripe.billingPortal.sessions.create({
      customer: customerId,
      return_url: `${baseUrl}/portal`,
    });

    return NextResponse.json({ url: portalSession.url });
  } catch (err) {
    const message =
      err instanceof Error
        ? err.message
        : "Unable to create Stripe Billing Portal session.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
