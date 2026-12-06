import Stripe from "stripe";

const globalForStripe = globalThis as unknown as {
  stripeClient?: Stripe;
};

export function isStripeConfigured(): boolean {
  const key = process.env.STRIPE_SECRET_KEY;
  return Boolean(
    key &&
      key.trim().length > 10 &&
      !key.includes("replace_with_your_stripe_secret_key")
  );
}

export function isWebhookSecretConfigured(): boolean {
  const secret = process.env.STRIPE_WEBHOOK_SECRET;
  return Boolean(
    secret &&
      secret.trim().length > 10 &&
      !secret.includes("replace_with_your_webhook_secret")
  );
}

export function getStripeClient(): Stripe | null {
  if (!isStripeConfigured()) {
    return null;
  }

  if (!globalForStripe.stripeClient) {
    globalForStripe.stripeClient = new Stripe(
      process.env.STRIPE_SECRET_KEY as string,
      {
        apiVersion: "2025-02-24.acacia" as Stripe.LatestApiVersion,
        appInfo: {
          name: "AIcompFinBM",
          version: "1.0.0",
        },
      }
    );
  }

  return globalForStripe.stripeClient;
}

export function getAppBaseUrl(requestOrigin?: string): string {
  if (requestOrigin && requestOrigin.trim().length > 0) {
    return requestOrigin.replace(/\/$/, "");
  }
  const configured = process.env.NEXT_PUBLIC_APP_URL;
  if (configured && configured.trim().length > 0) {
    return configured.replace(/\/$/, "");
  }
  return "http://localhost:3001";
}
