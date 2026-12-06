import { NextResponse } from "next/server";
import type Stripe from "stripe";
import { getAuthenticatedAdmin } from "@/lib/adminAuth";
import { getStripeClient, isStripeConfigured } from "@/lib/stripe";
import { listSalesLeads } from "@/lib/salesLeads";
import { COMP_INDEX_SERIES } from "@/data/marketData";

export async function GET() {
  const auth = await getAuthenticatedAdmin();
  if (!auth.authenticated) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const stripe = getStripeClient();
  if (!stripe) {
    return NextResponse.json(
      {
        stripeConfigured: false,
        adminEmail: auth.email,
        sessions: [],
        subscriptions: [],
        customers: [],
        leads: listSalesLeads(),
        indicesCount: COMP_INDEX_SERIES.length,
      },
      { status: 200 }
    );
  }

  try {
    const [sessionsList, subsList, customersList, balance] = await Promise.all([
      stripe.checkout.sessions.list({ limit: 25 }),
      stripe.subscriptions.list({ limit: 25, status: "all" }),
      stripe.customers.list({ limit: 25 }),
      stripe.balance.retrieve(),
    ]);

    const sessions = sessionsList.data.map((s) => ({
      id: s.id,
      status: s.status,
      paymentStatus: s.payment_status,
      mode: s.mode,
      amountTotal: s.amount_total ?? 0,
      currency: s.currency ?? "usd",
      customerEmail:
        s.customer_details?.email ?? s.customer_email ?? "Pending checkout",
      customerId: typeof s.customer === "string" ? s.customer : s.customer?.id ?? null,
      planId: s.metadata?.planId ?? "custom",
      planName: s.metadata?.planName ?? "AIcompFinBM Checkout",
      createdAt: new Date(s.created * 1000).toISOString(),
    }));

    const subscriptions = subsList.data.map((sub: Stripe.Subscription) => {
      const firstItem = sub.items.data[0];
      const unitAmount = firstItem?.price?.unit_amount ?? 0;
      const interval = firstItem?.price?.recurring?.interval ?? "month";
      return {
        id: sub.id,
        customerId:
          typeof sub.customer === "string"
            ? sub.customer
            : sub.customer?.id ?? "",
        status: sub.status,
        planName: sub.metadata?.planName ?? "AIcompFinBM Pro",
        amountCents: unitAmount,
        interval,
        trialEnd: sub.trial_end
          ? new Date(sub.trial_end * 1000).toISOString()
          : null,
        currentPeriodEnd: new Date(
          (firstItem?.current_period_end ?? sub.trial_end ?? sub.created) *
            1000
        ).toISOString(),
        cancelAtPeriodEnd: sub.cancel_at_period_end,
        createdAt: new Date(sub.created * 1000).toISOString(),
      };
    });

    const customers = customersList.data.map((c) => ({
      id: c.id,
      email: c.email ?? "No email",
      name: c.name ?? "Institutional Account",
      createdAt: new Date(c.created * 1000).toISOString(),
    }));

    const availableUsdCents =
      balance.available.find((b) => b.currency === "usd")?.amount ?? 0;
    const pendingUsdCents =
      balance.pending.find((b) => b.currency === "usd")?.amount ?? 0;

    return NextResponse.json({
      stripeConfigured: isStripeConfigured(),
      adminEmail: auth.email,
      stripeMode: process.env.STRIPE_SECRET_KEY?.startsWith("sk_live_")
        ? "live"
        : "test",
      balance: {
        availableUsdCents,
        pendingUsdCents,
      },
      sessions,
      subscriptions,
      customers,
      leads: listSalesLeads(),
      indicesCount: COMP_INDEX_SERIES.length,
    });
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Failed to fetch Stripe admin telemetry.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
