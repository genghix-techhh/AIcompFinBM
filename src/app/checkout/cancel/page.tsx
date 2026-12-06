import type { Metadata } from "next";
import Link from "next/link";
import { XCircle } from "lucide-react";

export const metadata: Metadata = {
  title: "Checkout Canceled — AIcompFinBM",
  description: "Your Stripe Checkout session was canceled.",
};

export default function CheckoutCancelPage() {
  return (
    <div className="bg-[#06080D] py-20">
      <div className="mx-auto max-w-xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-white/[0.08] bg-[#0D111A] p-8 text-center">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-rose-500/30 bg-rose-500/10 text-rose-400">
            <XCircle className="h-6 w-6" />
          </div>
          <h1 className="mt-4 text-2xl font-bold text-white">
            Checkout Canceled
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-slate-400">
            No charges were made. You can restart your 7-day Pro free trial ($0
            due today), select a one-time dataset pack, or continue using the
            Basic Free Portal.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link
              href="/pricing"
              className="rounded-full bg-sky-400 px-6 py-2.5 text-sm font-semibold text-slate-950 transition hover:bg-sky-300"
            >
              Return to Pricing
            </Link>
            <Link
              href="/portal"
              className="rounded-full border border-white/15 px-6 py-2.5 text-sm font-semibold text-white transition hover:border-sky-400/60"
            >
              Launch Free Portal
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
