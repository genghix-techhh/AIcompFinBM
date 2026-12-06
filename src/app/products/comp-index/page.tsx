import type { Metadata } from "next";
import { CompIndexClient } from "@/components/products/CompIndexClient";

export const metadata: Metadata = {
  title: "CompIndex™ — Daily GPU, RAM & LLM Token Price Indices",
  description:
    "Explore all 11 institutional CompIndex™ daily compute pricing benchmarks across H100, H200, B200, A100, MI300X, GDDR6 RAM, and LLM Token expenditure.",
};

export default async function CompIndexPage({
  searchParams,
}: {
  searchParams: Promise<{ ticker?: string }>;
}) {
  const params = await searchParams;

  return (
    <div className="bg-[#06080D] py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 max-w-3xl">
          <span className="font-mono-tabular text-xs font-semibold uppercase tracking-widest text-sky-400">
            CompIndex™ Benchmark Suite
          </span>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Daily GPU, RAM & LLM Token Price Indices
          </h1>
          <p className="mt-3 text-base text-slate-400">
            Standardized institutional compute benchmarks spanning 95% of
            Neoclouds and 100% of Hyperscalers, updated daily at 16:00 EST.
          </p>
        </div>

        <CompIndexClient initialTicker={params.ticker} />
      </div>
    </div>
  );
}
