import React, { Suspense } from "react";
import type { Metadata } from "next";
import { CheckoutSuccessClient } from "@/components/CheckoutSuccessClient";

export const metadata: Metadata = {
  title: "Checkout Confirmed — AIcompFinBM",
  description: "Verified Stripe Checkout confirmation for AIcompFinBM.",
};

export default function CheckoutSuccessPage() {
  return (
    <div className="bg-[#06080D] py-16">
      <div className="mx-auto max-w-2xl px-4 sm:px-6 lg:px-8">
        <Suspense
          fallback={
            <div className="rounded-2xl border border-white/[0.08] bg-[#0D111A] p-10 text-center text-sm text-slate-400">
              Loading Stripe receipt...
            </div>
          }
        >
          <CheckoutSuccessClient />
        </Suspense>
      </div>
    </div>
  );
}
