"use client";

import React, { useState } from "react";
import { Loader2, AlertTriangle, ArrowRight } from "lucide-react";

interface StripeCheckoutButtonProps {
  planId: string;
  planName: string;
  amountCents: number;
  billingMode: "subscription" | "payment";
  billingInterval?: "month" | "year";
  trialDays?: number;
  metadata?: Record<string, string>;
  label: string;
  className?: string;
}

export function StripeCheckoutButton({
  planId,
  planName,
  amountCents,
  billingMode,
  billingInterval,
  trialDays,
  metadata,
  label,
  className = "inline-flex w-full items-center justify-center gap-2 rounded-full bg-sky-400 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-sky-300",
}: StripeCheckoutButtonProps) {
  const [loading, setLoading] = useState(false);
  const [configNotice, setConfigNotice] = useState<string | null>(null);

  const handleCheckout = async () => {
    setLoading(true);
    setConfigNotice(null);
    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          planId,
          planName,
          amountCents,
          billingMode,
          billingInterval,
          trialDays,
          metadata,
        }),
      });

      const data = (await res.json()) as {
        url?: string;
        configured?: boolean;
        error?: string;
      };

      if (!res.ok || !data.url) {
        setConfigNotice(
          data.error ??
            "Stripe checkout is not configured. Add STRIPE_SECRET_KEY in .env.local to enable live sessions."
        );
        return;
      }

      window.location.href = data.url;
    } catch {
      setConfigNotice(
        "Unable to initiate Stripe Checkout. Verify network connectivity and server configuration."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full">
      <button
        type="button"
        onClick={handleCheckout}
        disabled={loading}
        className={`${className} disabled:cursor-not-allowed disabled:opacity-60`}
      >
        {loading ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            Connecting Stripe...
          </>
        ) : (
          <>
            {label}
            <ArrowRight className="h-4 w-4" />
          </>
        )}
      </button>

      {configNotice && (
        <div className="mt-3 rounded-xl border border-amber-500/35 bg-amber-500/10 p-3 text-left text-xs text-amber-200">
          <div className="flex items-start gap-2">
            <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
            <div>
              <p className="font-semibold text-amber-300">
                Stripe Environment Configuration Required
              </p>
              <p className="mt-1 leading-relaxed text-amber-100/80">
                {configNotice} Copy{" "}
                <code className="rounded bg-black/40 px-1 py-0.5 font-mono-tabular">
                  .env.example
                </code>{" "}
                to{" "}
                <code className="rounded bg-black/40 px-1 py-0.5 font-mono-tabular">
                  .env.local
                </code>{" "}
                and set{" "}
                <code className="rounded bg-black/40 px-1 py-0.5 font-mono-tabular">
                  STRIPE_SECRET_KEY
                </code>
                .
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
