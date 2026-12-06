import type { Metadata } from "next";
import { PricingClient } from "@/components/PricingClient";

export const metadata: Metadata = {
  title: "Pricing — Basic, Pro ($998/mo 7-Day Trial), Enterprise & Datasets",
  description:
    "Select your AIcompFinBM compute market intelligence plan: Basic free portal, Pro 7-day trial ($998/mo), Enterprise licensing, or one-time dataset packs.",
};

export default function PricingPage() {
  return (
    <div className="bg-[#06080D] bg-dot-grid py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <span className="font-mono-tabular text-xs font-semibold uppercase tracking-widest text-sky-400">
            Institutional Plans & Data Packs
          </span>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-5xl">
            Select Your Plan
          </h1>
          <p className="mt-3 text-base text-slate-400">
            Unlock standardized daily GPU indices, 36-month forward curves, and
            verified cluster telemetry across global compute markets.
          </p>
        </div>

        <PricingClient />
      </div>
    </div>
  );
}
