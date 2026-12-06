import type { Metadata } from "next";
import Link from "next/link";
import { ShieldCheck, Scale, Database, Cpu } from "lucide-react";

export const metadata: Metadata = {
  title: "About & Methodology — Institutional Governance",
  description:
    "AIcompFinBM mission, IOSCO-aligned benchmark methodology, data collection standards, and institutional oversight.",
};

export default function AboutPage() {
  return (
    <div className="bg-[#06080D] py-14">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Mission Header */}
        <div className="max-w-3xl">
          <span className="font-mono-tabular text-xs font-semibold uppercase tracking-widest text-sky-400">
            About AIcompFinBM
          </span>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-5xl">
            Bringing Wall Street Benchmark Rigor to Global AI Compute
          </h1>
          <p className="mt-4 text-base leading-relaxed text-slate-300">
            AIcompFinBM (AIcompFinBM.com) was built by quantitative market
            structure engineers and high-performance infrastructure architects to
            establish transparent, auditable clearing prices and performance
            benchmarks for the AI compute economy.
          </p>
        </div>

        {/* Core Pillars */}
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          <div className="rounded-2xl border border-white/[0.08] bg-[#0D111A] p-6">
            <Database className="h-5 w-5 text-sky-400" />
            <h2 className="mt-4 text-lg font-bold text-white">
              3.5M+ Validated Datapoints
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-400">
              Continuous pricing telemetry spanning 95% of global Neoclouds and
              100% of Hyperscalers with up to 8 years of normalized history.
            </p>
          </div>
          <div className="rounded-2xl border border-white/[0.08] bg-[#0D111A] p-6">
            <Scale className="h-5 w-5 text-sky-400" />
            <h2 className="mt-4 text-lg font-bold text-white">
              IOSCO Benchmark Controls
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-400">
              Designed around the IOSCO Principles for Financial Benchmarks to
              support cash-settled swaps, futures, and infrastructure debt.
            </p>
          </div>
          <div className="rounded-2xl border border-white/[0.08] bg-[#0D111A] p-6">
            <Cpu className="h-5 w-5 text-sky-400" />
            <h2 className="mt-4 text-lg font-bold text-white">
              Hardware-Verified Telemetry
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-400">
              CompMark™ pairs financial rate discovery with independent FP8
              throughput, InfiniBand RDMA, and thermal stability verification.
            </p>
          </div>
        </div>

        {/* Methodology Section */}
        <section
          id="methodology"
          className="mt-16 scroll-mt-24 rounded-2xl border border-white/[0.08] bg-[#0D111A] p-8"
        >
          <div className="flex items-center gap-2 font-mono-tabular text-xs uppercase tracking-widest text-sky-400">
            <ShieldCheck className="h-4 w-4" />
            Index & Curve Methodology
          </div>
          <h2 className="mt-2 text-2xl font-bold text-white">
            How CompIndex™ & GPU Forward Curves Are Constructed
          </h2>

          <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="rounded-xl border border-white/[0.06] bg-[#06080D] p-5">
              <h3 className="font-mono-tabular text-sm font-semibold text-sky-300">
                01. Eligible Quote & Transaction Universe
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-400">
                Eligible observations include live API rate cards, institutional
                OTC cluster quotes, and executed reservation contracts across
                NVIDIA B200, H200, H100, A100, and AMD MI300X deployments.
                Multi-GPU node prices are normalized to effective per-GPU-hour
                rates excluding non-compute storage add-ons.
              </p>
            </div>

            <div className="rounded-xl border border-white/[0.06] bg-[#06080D] p-5">
              <h3 className="font-mono-tabular text-sm font-semibold text-sky-300">
                02. Winsorization & Capacity Weighting
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-400">
                Each daily settlement window applies a 5% symmetric winsorization
                filter to remove promotional loss-leaders and stale quotes,
                followed by liquidity-weighted median calculation across
                verified operator cluster capacities.
              </p>
            </div>

            <div className="rounded-xl border border-white/[0.06] bg-[#06080D] p-5">
              <h3 className="font-mono-tabular text-sm font-semibold text-sky-300">
                03. No-Arbitrage Implied Forward Curve
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-400">
                Using adjacent committed-term contracts (Spot, 3M, 6M, 12M, 24M,
                36M), AIcompFinBM bootstraps continuous monthly forward rates
                adjusted for financing cost and hardware generational
                depreciation velocity.
              </p>
            </div>

            <div className="rounded-xl border border-white/[0.06] bg-[#06080D] p-5">
              <h3 className="font-mono-tabular text-sm font-semibold text-sky-300">
                04. Daily 16:00 EST Publication & Audit Trail
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-400">
                Every settlement print is frozen at 16:00 EST with an immutable
                timestamp and component attribution log, distributed simultaneously
                via REST API, CSV packs, and the AIcompFinBM Client Portal.
              </p>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/products/comp-index"
              className="rounded-full bg-sky-400 px-6 py-2.5 text-sm font-semibold text-slate-950 transition hover:bg-sky-300"
            >
              Explore CompIndex™ Live
            </Link>
            <Link
              href="/products/forward-curve"
              className="rounded-full border border-white/15 px-6 py-2.5 text-sm font-semibold text-slate-200 transition hover:border-sky-400/60"
            >
              Inspect 36M Forward Curve
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
