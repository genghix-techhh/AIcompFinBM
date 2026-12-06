"use client";

import React, { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { CheckCircle2, Loader2, AlertTriangle, ArrowRight } from "lucide-react";
import type { PortalEntitlements } from "@/components/PortalClient";

interface VerifiedSession {
  id: string;
  status: string;
  paymentStatus: string;
  mode: "subscription" | "payment";
  amountTotal: number | null;
  currency: string | null;
  customerEmail?: string | null;
  customerId?: string;
  planId: string;
  planName: string;
  subscriptionStatus?: string | null;
  trialEnd?: string | null;
}

const STORAGE_KEY = "aicompfinbm_portal_state";

export function CheckoutSuccessClient() {
  const searchParams = useSearchParams();
  const sessionId = searchParams.get("session_id");

  const [loading, setLoading] = useState(true);
  const [session, setSession] = useState<VerifiedSession | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!sessionId) {
      setError("No Stripe Checkout session ID found in URL.");
      setLoading(false);
      return;
    }

    let cancelled = false;
    async function verify() {
      try {
        const res = await fetch(
          `/api/checkout/session?session_id=${encodeURIComponent(sessionId as string)}`
        );
        const data = (await res.json()) as VerifiedSession & { error?: string };
        if (!res.ok || data.error) {
          if (!cancelled) {
            setError(data.error ?? "Could not verify checkout session.");
          }
          return;
        }
        if (!cancelled) {
          setSession(data);
          // Persist verified entitlements into /portal local state
          try {
            const existingRaw = localStorage.getItem(STORAGE_KEY);
            const existing: PortalEntitlements = existingRaw
              ? JSON.parse(existingRaw)
              : { tier: "basic", unlockedPacks: [] };

            const updated: PortalEntitlements = {
              tier:
                data.mode === "subscription" || data.planId.startsWith("pro")
                  ? "pro"
                  : existing.tier,
              customerId: data.customerId ?? existing.customerId,
              customerEmail: data.customerEmail ?? existing.customerEmail,
              subscriptionStatus:
                data.subscriptionStatus ?? existing.subscriptionStatus,
              unlockedPacks:
                data.mode === "payment"
                  ? Array.from(
                      new Set([...(existing.unlockedPacks ?? []), data.planName])
                    )
                  : existing.unlockedPacks ?? [],
              updatedAt: new Date().toISOString(),
            };
            localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
          } catch {
            // Ignore localStorage failure
          }
        }
      } catch {
        if (!cancelled) {
          setError("Network error while verifying Stripe session.");
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    verify();
    return () => {
      cancelled = true;
    };
  }, [sessionId]);

  if (loading) {
    return (
      <div className="rounded-2xl border border-white/[0.08] bg-[#0D111A] p-10 text-center">
        <Loader2 className="mx-auto h-8 w-8 animate-spin text-sky-400" />
        <p className="mt-4 text-sm text-slate-300">
          Verifying your Stripe Checkout settlement...
        </p>
      </div>
    );
  }

  if (error || !session) {
    return (
      <div className="rounded-2xl border border-amber-500/35 bg-[#0D111A] p-8 text-center">
        <AlertTriangle className="mx-auto h-10 w-10 text-amber-400" />
        <h1 className="mt-4 text-2xl font-bold text-white">
          Session Verification Unavailable
        </h1>
        <p className="mt-2 text-sm text-slate-400">{error}</p>
        <div className="mt-6 flex justify-center gap-3">
          <Link
            href="/pricing"
            className="rounded-full bg-sky-400 px-6 py-2.5 text-sm font-semibold text-slate-950"
          >
            Return to Pricing
          </Link>
          <Link
            href="/portal"
            className="rounded-full border border-white/15 px-6 py-2.5 text-sm font-semibold text-white"
          >
            Open Client Portal
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-2xl border border-emerald-500/30 bg-[#0D111A] p-8 shadow-2xl">
      <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-emerald-500/30 bg-emerald-500/15 text-emerald-400">
        <CheckCircle2 className="h-7 w-7" />
      </div>

      <div className="mt-5 text-center">
        <span className="font-mono-tabular text-xs font-semibold uppercase tracking-widest text-emerald-400">
          Stripe Verified Receipt
        </span>
        <h1 className="mt-2 text-3xl font-bold text-white">
          Access Unlocked: {session.planName}
        </h1>
        <p className="mt-2 text-sm text-slate-400">
          Your institutional entitlements have been synced to the AIcompFinBM
          Client Terminal.
        </p>
      </div>

      <dl className="mt-8 space-y-3 rounded-xl border border-white/[0.08] bg-[#06080D] p-5 text-xs sm:text-sm">
        <div className="flex justify-between">
          <dt className="text-slate-400">Stripe Session ID</dt>
          <dd className="font-mono-tabular text-slate-200">{session.id}</dd>
        </div>
        <div className="flex justify-between">
          <dt className="text-slate-400">Payment / Trial Status</dt>
          <dd className="font-mono-tabular font-semibold text-emerald-400">
            {session.subscriptionStatus ?? session.paymentStatus}
          </dd>
        </div>
        {session.customerEmail && (
          <div className="flex justify-between">
            <dt className="text-slate-400">Billing Email</dt>
            <dd className="font-mono-tabular text-white">
              {session.customerEmail}
            </dd>
          </div>
        )}
        <div className="flex justify-between">
          <dt className="text-slate-400">Amount Charged Today</dt>
          <dd className="font-mono-tabular font-semibold text-white">
            ${((session.amountTotal ?? 0) / 100).toFixed(2)}{" "}
            {(session.currency ?? "usd").toUpperCase()}
          </dd>
        </div>
        {session.trialEnd && (
          <div className="flex justify-between">
            <dt className="text-slate-400">7-Day Free Trial Ends</dt>
            <dd className="font-mono-tabular text-sky-400">
              {new Date(session.trialEnd).toLocaleDateString("en-US", {
                year: "numeric",
                month: "short",
                day: "numeric",
              })}
            </dd>
          </div>
        )}
      </dl>

      <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
        <Link
          href="/portal"
          className="inline-flex items-center gap-2 rounded-full bg-sky-400 px-7 py-3 text-sm font-semibold text-slate-950 transition hover:bg-sky-300"
        >
          Launch Client Terminal
          <ArrowRight className="h-4 w-4" />
        </Link>
        <Link
          href="/products/comp-index"
          className="rounded-full border border-white/15 px-6 py-3 text-sm font-semibold text-white transition hover:border-sky-400/60"
        >
          Explore CompIndex™
        </Link>
      </div>
    </div>
  );
}
