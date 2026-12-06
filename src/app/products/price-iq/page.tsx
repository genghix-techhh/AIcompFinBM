import type { Metadata } from "next";
import { PriceIqClient } from "@/components/products/PriceIqClient";

export const metadata: Metadata = {
  title: "CompPriceIQ™ — Regional & Provider GPU Price Distribution Simulator",
  description:
    "Simulate P10, P50 Median, and P90 $/GPU-hr price distributions across GPU architectures, regions, Neocloud vs. Hyperscaler classes, and contract tenors.",
};

export default function PriceIqPage() {
  return (
    <div className="bg-[#06080D] py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 max-w-3xl">
          <span className="font-mono-tabular text-xs font-semibold uppercase tracking-widest text-sky-400">
            CompPriceIQ™ Simulator
          </span>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Regional & Provider GPU Price Distribution Simulator
          </h1>
          <p className="mt-3 text-base text-slate-400">
            Inspect live P10–P90 clearing spreads across regions, Neocloud vs.
            Hyperscaler classes, and contract terms—and benchmark any vendor
            quote instantly.
          </p>
        </div>

        <PriceIqClient />
      </div>
    </div>
  );
}
