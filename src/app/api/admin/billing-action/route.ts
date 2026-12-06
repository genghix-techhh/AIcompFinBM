import { NextRequest, NextResponse } from "next/server";
import { getAuthenticatedAdmin } from "@/lib/adminAuth";
import { getAppBaseUrl, getStripeClient } from "@/lib/stripe";

export async function POST(req: NextRequest) {
  const auth = await getAuthenticatedAdmin();
  if (!auth.authenticated) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const stripe = getStripeClient();
  if (!stripe) {
    return NextResponse.json(
      { error: "Stripe secret key is not configured." },
      { status: 503 }
    );
  }

  try {
    const body = (await req.json()) as {
      action: "cancel_subscription" | "customer_portal";
      subscriptionId?: string;
      customerId?: string;
    };

    const baseUrl = getAppBaseUrl(req.headers.get("origin") ?? undefined);

    if (body.action === "cancel_subscription" && body.subscriptionId) {
      const canceled = await stripe.subscriptions.cancel(body.subscriptionId);
      return NextResponse.json({
        ok: true,
        subscriptionId: canceled.id,
        status: canceled.status,
      });
    }

    if (body.action === "customer_portal" && body.customerId) {
      const portal = await stripe.billingPortal.sessions.create({
        customer: body.customerId,
        return_url: `${baseUrl}/admin`,
      });
      return NextResponse.json({ ok: true, url: portal.url });
    }

    return NextResponse.json(
      { error: "Unsupported admin billing action or missing identifier." },
      { status: 400 }
    );
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Admin billing action failed.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
