"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  CheckCircle2,
  ChevronRight,
  LineChart,
  TrendingUp,
  Cpu,
  SlidersHorizontal,
  Building2,
} from "lucide-react";
import {
  COMP_INDEX_SERIES,
  FORWARD_CURVES,
  COMPMARK_BENCHMARKS,
  computePriceIqDistribution,
} from "@/data/marketData";
import { IndexLineChart } from "./charts/IndexLineChart";
import { ForwardCurveChart } from "./charts/ForwardCurveChart";

const TABS = [
  {
    id: "comp-index",
    name: "CompIndex™",
    eyebrow: "AIcompFinBM Indices",
    headline: "Standardized GPU, RAM & Token price indexing",
    href: "/products/comp-index",
    icon: LineChart,
    bullets: [
      "Track daily rental and resale clearing rates across 95% of Neoclouds and 100% of Hyperscalers.",
      "Ingest 11 daily benchmark indices via REST API, CSV feeds, or institutional terminal views.",
      "Analyze up to 8 years of normalized historical market data across 3.5M+ validated datapoints.",
    ],
  },
  {
    id: "forward-curve",
    name: "GPU Forward Curve",
    eyebrow: "Term Structure & Derivatives",
    headline: "See where GPU rental rates are heading over 36 months",
    href: "/products/forward-curve",
    icon: TrendingUp,
    bullets: [
      "Compare observed contract Term Structures against No-Arbitrage Implied Forward rates.",
      "Identify contango and backwardation regimes across H100, B200, and A100 tenors.",
      "Price GPU-backed debt facilities, compute swaps, and structured capacity leases.",
    ],
  },
  {
    id: "comp-mark",
    name: "CompMark™",
    eyebrow: "Verified Hardware Telemetry",
    headline: "Instant, verified GPU & cluster performance benchmarking",
    href: "/products/comp-mark",
    icon: Cpu,
    bullets: [
      "Audit advertised TFLOPS and VRAM against real-world verified token throughput and TTFT.",
      "Measure inter-node InfiniBand RDMA fabric bandwidth and sustained thermal drift.",
      "Compare Neocloud and Hyperscaler execution quality before committing multi-million contracts.",
    ],
  },
  {
    id: "price-iq",
    name: "CompPriceIQ™",
    eyebrow: "Predictive Price Discovery",
    headline: "Predictive distribution intelligence for GPU procurement",
    href: "/products/price-iq",
    icon: SlidersHorizontal,
    bullets: [
      "Simulate P10, Median (P50), and P90 $/GPU-hr spreads by GPU, region, and contract term.",
      "Benchmark incoming vendor quotes instantly against live institutional market percentiles.",
      "Quantify Neocloud vs. Hyperscaler arbitrage spreads before signing committed reservations.",
    ],
  },
  {
    id: "site-iq",
    name: "CompSiteIQ™",
    eyebrow: "Underwriting & ESG Carbon",
    headline: "Underwrite any AI data center’s deployable GPU capacity",
    href: "/products/site-iq",
    icon: Building2,
    bullets: [
      "Translate facility MW power and PUE into deployable H100/B200 rack counts and revenue yield.",
      "Compute hourly Scope 2 kg CO2e per GPU-hour using CompCarbon™ grid intensity curves.",
      "Deliver audit-ready technical & ESG underwriting memos for infrastructure credit lenders.",
    ],
  },
] as const;

type TabId = (typeof TABS)[number]["id"];

export function HomeProductShowcase() {
  const [activeTab, setActiveTab] = useState<TabId>("comp-index");
  const current = TABS.find((t) => t.id === activeTab) ?? TABS[0];

  const h100Series = COMP_INDEX_SERIES[0];
  const h100Curve = FORWARD_CURVES.H100;
  const priceIqSample = computePriceIqDistribution({
    gpu: "H100 SXM",
    region: "US-East",
    providerClass: "Neocloud",
    term: "6-Mo",
  });

  return (
    <section className="border-b border-white/[0.08] bg-[#06080D]">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        {/* 5-Tab Bar */}
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-5">
          {TABS.map((tab) => {
            const Icon = tab.icon;
            const active = tab.id === activeTab;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2.5 rounded-xl border px-4 py-3.5 text-left transition ${
                  active
                    ? "border-sky-400/60 bg-sky-400/10 text-white shadow-[0_0_24px_rgba(56,189,248,0.12)]"
                    : "border-white/[0.08] bg-[#0D111A] text-slate-400 hover:border-white/20 hover:text-slate-200"
                }`}
              >
                <Icon
                  className={`h-4 w-4 shrink-0 ${
                    active ? "text-sky-400" : "text-slate-500"
                  }`}
                />
                <span className="truncate text-sm font-semibold">
                  {tab.name}
                </span>
              </button>
            );
          })}
        </div>

        {/* 2-Column Showcase Panel */}
        <div className="mt-8 grid grid-cols-1 items-center gap-10 rounded-2xl border border-white/[0.08] bg-[#0D111A]/60 p-6 sm:p-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="font-mono-tabular text-xs font-medium uppercase tracking-widest text-sky-400">
              {current.eyebrow}
            </p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight text-white sm:text-3xl">
              {current.headline}
            </h2>
            <ul className="mt-6 space-y-4">
              {current.bullets.map((bullet, idx) => (
                <li key={idx} className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-sky-400" />
                  <span className="text-sm leading-relaxed text-slate-300">
                    {bullet}
                  </span>
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                href={current.href}
                className="inline-flex items-center gap-1.5 rounded-full border border-sky-400/60 px-5 py-2.5 text-sm font-semibold text-sky-300 transition hover:bg-sky-400 hover:text-slate-950"
              >
                Explore {current.name}
                <ChevronRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-xl border border-white/[0.08] bg-[#090D16] p-5">
              {activeTab === "comp-index" && (
                <div>
                  <div className="mb-3 flex items-center justify-between">
                    <div>
                      <span className="font-mono-tabular text-xs text-sky-400">
                        ACFH100RT
                      </span>
                      <h3 className="text-sm font-semibold text-white">
                        H100 Neocloud Rental Index (1Y)
                      </h3>
                    </div>
                    <span className="font-mono-tabular rounded-md border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-1 text-xs font-semibold text-emerald-400">
                      $3.19/hr (+0.6%)
                    </span>
                  </div>
                  <IndexLineChart
                    points={h100Series.series["1Y"]}
                    unit="$/GPU-hr"
                    height={220}
                  />
                </div>
              )}

              {activeTab === "forward-curve" && (
                <div>
                  <div className="mb-3 flex items-center justify-between">
                    <div>
                      <span className="font-mono-tabular text-xs text-sky-400">
                        ACFH100FC
                      </span>
                      <h3 className="text-sm font-semibold text-white">
                        Rental Term Structure & Implied Forward (H100)
                      </h3>
                    </div>
                    <span className="font-mono-tabular rounded-md border border-amber-500/30 bg-amber-500/10 px-2.5 py-1 text-xs font-semibold text-amber-400">
                      36M Horizon
                    </span>
                  </div>
                  <ForwardCurveChart
                    points={h100Curve.points}
                    horizonMonths={36}
                    height={220}
                  />
                </div>
              )}

              {activeTab === "comp-mark" && (
                <div>
                  <div className="mb-3 flex items-center justify-between">
                    <div>
                      <span className="font-mono-tabular text-xs text-sky-400">
                        COMPMARK™ TELEMETRY
                      </span>
                      <h3 className="text-sm font-semibold text-white">
                        Verified Real-World Cluster Performance
                      </h3>
                    </div>
                    <span className="font-mono-tabular text-xs text-slate-400">
                      Live Audit
                    </span>
                  </div>
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs">
                      <thead>
                        <tr className="border-b border-white/[0.08] font-mono-tabular text-slate-400">
                          <th className="py-2 pr-3">Provider</th>
                          <th className="py-2 px-2">GPU</th>
                          <th className="py-2 px-2 text-right">Throughput</th>
                          <th className="py-2 px-2 text-right">TTFT</th>
                          <th className="py-2 pl-2 text-right">Score</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-white/[0.06] font-mono-tabular">
                        {COMPMARK_BENCHMARKS.slice(0, 5).map((row) => (
                          <tr key={row.id} className="text-slate-200">
                            <td className="py-2.5 pr-3 font-sans font-medium text-white">
                              {row.provider}
                            </td>
                            <td className="py-2.5 px-2 text-sky-400">
                              {row.gpuModel}
                            </td>
                            <td className="py-2.5 px-2 text-right">
                              {row.verifiedThroughputTokSec.toLocaleString()} tok/s
                            </td>
                            <td className="py-2.5 px-2 text-right text-slate-300">
                              {row.ttftMs} ms
                            </td>
                            <td className="py-2.5 pl-2 text-right font-semibold text-emerald-400">
                              {row.compositeScore.toFixed(1)}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {activeTab === "price-iq" && (
                <div>
                  <div className="mb-4 flex items-center justify-between">
                    <div>
                      <span className="font-mono-tabular text-xs text-sky-400">
                        COMPPRICEIQ™ DISTRIBUTION
                      </span>
                      <h3 className="text-sm font-semibold text-white">
                        H100 SXM · US-East · Neocloud · 6-Mo Contract
                      </h3>
                    </div>
                    <span className="font-mono-tabular text-xs text-slate-400">
                      n = {priceIqSample.observedQuotes} quotes
                    </span>
                  </div>
                  <div className="grid grid-cols-3 gap-3">
                    <div className="rounded-lg border border-white/[0.06] bg-[#06080D] p-3">
                      <div className="font-mono-tabular text-[11px] text-slate-400">
                        P10 (Floor)
                      </div>
                      <div className="font-mono-tabular mt-1 text-xl font-bold text-emerald-400">
                        ${priceIqSample.p10.toFixed(2)}
                      </div>
                    </div>
                    <div className="rounded-lg border border-sky-400/40 bg-sky-400/10 p-3">
                      <div className="font-mono-tabular text-[11px] text-sky-300">
                        P50 (Median)
                      </div>
                      <div className="font-mono-tabular mt-1 text-xl font-bold text-white">
                        ${priceIqSample.p50.toFixed(2)}
                      </div>
                    </div>
                    <div className="rounded-lg border border-white/[0.06] bg-[#06080D] p-3">
                      <div className="font-mono-tabular text-[11px] text-slate-400">
                        P90 (Ceiling)
                      </div>
                      <div className="font-mono-tabular mt-1 text-xl font-bold text-amber-400">
                        ${priceIqSample.p90.toFixed(2)}
                      </div>
                    </div>
                  </div>
                  <div className="mt-5 rounded-lg border border-white/[0.06] bg-[#06080D] p-4">
                    <div className="mb-2 flex justify-between font-mono-tabular text-[11px] text-slate-400">
                      <span>P10 ${priceIqSample.p10.toFixed(2)}</span>
                      <span>Median ${priceIqSample.p50.toFixed(2)}/GPU-hr</span>
                      <span>P90 ${priceIqSample.p90.toFixed(2)}</span>
                    </div>
                    <div className="relative h-3 w-full overflow-hidden rounded-full bg-slate-800">
                      <div className="absolute inset-y-0 left-[12%] right-[12%] rounded-full bg-gradient-to-r from-emerald-400 via-sky-400 to-amber-400" />
                    </div>
                  </div>
                </div>
              )}

              {activeTab === "site-iq" && (
                <div>
                  <div className="mb-4 flex items-center justify-between">
                    <div>
                      <span className="font-mono-tabular text-xs text-sky-400">
                        COMPSITEIQ™ + COMPCARBON™
                      </span>
                      <h3 className="text-sm font-semibold text-white">
                        Sample Facility Underwriting: 48 MW US-East Site
                      </h3>
                    </div>
                    <span className="font-mono-tabular rounded border border-emerald-500/30 bg-emerald-500/10 px-2 py-0.5 text-[11px] text-emerald-400">
                      PUE 1.22
                    </span>
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div className="rounded-lg border border-white/[0.06] bg-[#06080D] p-3.5">
                      <div className="text-xs text-slate-400">
                        Deployable H100 SXM GPUs
                      </div>
                      <div className="font-mono-tabular mt-1 text-2xl font-bold text-white">
                        38,400
                      </div>
                    </div>
                    <div className="rounded-lg border border-white/[0.06] bg-[#06080D] p-3.5">
                      <div className="text-xs text-slate-400">
                        Est. Annual Gross Yield
                      </div>
                      <div className="font-mono-tabular mt-1 text-2xl font-bold text-sky-400">
                        $78.4M
                      </div>
                    </div>
                    <div className="rounded-lg border border-white/[0.06] bg-[#06080D] p-3.5">
                      <div className="text-xs text-slate-400">
                        CompCarbon™ Intensity
                      </div>
                      <div className="font-mono-tabular mt-1 text-xl font-bold text-emerald-400">
                        0.284 kg CO2e/hr
                      </div>
                    </div>
                    <div className="rounded-lg border border-white/[0.06] bg-[#06080D] p-3.5">
                      <div className="text-xs text-slate-400">
                        Collateral Coverage Ratio
                      </div>
                      <div className="font-mono-tabular mt-1 text-xl font-bold text-amber-400">
                        2.14x DSCR
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* 5 Core Product Cards Grid */}
        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {TABS.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.id}
                href={item.href}
                className="group flex flex-col justify-between rounded-xl border border-white/[0.08] bg-[#0D111A] p-5 transition hover:border-sky-400/50 hover:bg-[#131926]"
              >
                <div>
                  <div className="mb-3 inline-flex rounded-lg border border-sky-400/20 bg-sky-400/10 p-2 text-sky-400">
                    <Icon className="h-4 w-4" />
                  </div>
                  <h3 className="text-base font-semibold text-white group-hover:text-sky-300">
                    {item.name}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
                    {item.headline}
                  </p>
                </div>
                <span className="mt-4 inline-flex items-center gap-1 text-xs font-medium text-sky-400">
                  Open tool
                  <ChevronRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                </span>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
