import type { Metadata } from "next";
import { ForwardCurveClient } from "@/components/products/ForwardCurveClient";

export const metadata: Metadata = {
  title: "GPU Forward Curve — 36-Month Term Structure & Implied Forward Rates",
  description:
    "Interactive 36-month GPU rental Term Structure and No-Arbitrage Implied Forward Curve across H100, B200, and A100 compute markets.",
};

export default async function ForwardCurvePage({
  searchParams,
}: {
  searchParams: Promise<{ gpu?: string }>;
}) {
  const params = await searchParams;

  return (
    <div className="bg-[#06080D] py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 max-w-3xl">
          <span className="font-mono-tabular text-xs font-semibold uppercase tracking-widest text-sky-400">
            Compute Term Structure & Derivatives
          </span>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            GPU Forward Curve (0–36 Months)
          </h1>
          <p className="mt-3 text-base text-slate-400">
            Compare live Neocloud multi-month Term Structures against
            no-arbitrage Implied Forward Curves to price swaps, leases, and
            GPU-collateralized debt.
          </p>
        </div>

        <ForwardCurveClient initialGpu={params.gpu} />
      </div>
    </div>
  );
}
