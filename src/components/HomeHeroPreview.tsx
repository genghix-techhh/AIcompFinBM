"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { COMP_INDEX_SERIES, FORWARD_CURVES } from "@/data/marketData";
import { IndexLineChart } from "./charts/IndexLineChart";
import { ForwardCurveChart } from "./charts/ForwardCurveChart";

type GpuTab = "H100" | "B200" | "A100";

const TICKER_BY_GPU: Record<GpuTab, string> = {
  H100: "ACFH100RT",
  B200: "ACFB200RT",
  A100: "ACFA100RT",
};

export function HomeHeroPreview() {
  const [gpu, setGpu] = useState<GpuTab>("H100");
  const [view, setView] = useState<"index" | "curve">("index");

  const series =
    COMP_INDEX_SERIES.find((s) => s.ticker === TICKER_BY_GPU[gpu]) ??
    COMP_INDEX_SERIES[0];
  const curve = FORWARD_CURVES[gpu];
  const positive = series.change24h >= 0;

  return (
    <div className="rounded-2xl border border-white/10 bg-[#0D111A]/95 p-5 shadow-2xl shadow-sky-950/30">
      {/* Header Row */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.08] pb-4">
        <div className="flex items-center gap-2">
          {(["H100", "B200", "A100"] as GpuTab[]).map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setGpu(tab)}
              className={`font-mono-tabular rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                gpu === tab
                  ? "border border-sky-400/50 bg-sky-400/15 text-sky-300"
                  : "border border-white/[0.06] bg-[#06080D] text-slate-400 hover:text-white"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        <div className="flex rounded-lg border border-white/[0.08] bg-[#06080D] p-0.5 text-xs">
          <button
            type="button"
            onClick={() => setView("index")}
            className={`rounded-md px-2.5 py-1 font-medium transition ${
              view === "index"
                ? "bg-sky-400 text-slate-950"
                : "text-slate-400 hover:text-white"
            }`}
          >
            Spot Index
          </button>
          <button
            type="button"
            onClick={() => setView("curve")}
            className={`rounded-md px-2.5 py-1 font-medium transition ${
              view === "curve"
                ? "bg-sky-400 text-slate-950"
                : "text-slate-400 hover:text-white"
            }`}
          >
            36M Curve
          </button>
        </div>
      </div>

      {/* KPI Strip */}
      <div className="mt-4 grid grid-cols-3 gap-3">
        <div className="rounded-xl border border-white/[0.06] bg-[#06080D] p-3">
          <div className="font-mono-tabular text-[11px] text-slate-400">
            {series.ticker}
          </div>
          <div className="mt-1 flex items-baseline gap-1.5">
            <span className="font-mono-tabular text-lg font-bold text-white">
              ${series.currentPrice.toFixed(2)}
            </span>
            <span className="text-[11px] text-slate-500">/hr</span>
          </div>
          <div
            className={`font-mono-tabular mt-0.5 text-[11px] font-medium ${
              positive ? "text-emerald-400" : "text-rose-400"
            }`}
          >
            {positive ? "+" : ""}
            {series.change24h.toFixed(1)}% (24h)
          </div>
        </div>

        <div className="rounded-xl border border-white/[0.06] bg-[#06080D] p-3">
          <div className="font-mono-tabular text-[11px] text-slate-400">
            6M Term Rate
          </div>
          <div className="mt-1 flex items-baseline gap-1.5">
            <span className="font-mono-tabular text-lg font-bold text-sky-400">
              ${curve.sixMonthTerm.toFixed(2)}
            </span>
            <span className="text-[11px] text-slate-500">/hr</span>
          </div>
          <div className="font-mono-tabular mt-0.5 text-[11px] text-slate-400">
            {curve.regime}
          </div>
        </div>

        <div className="rounded-xl border border-white/[0.06] bg-[#06080D] p-3">
          <div className="font-mono-tabular text-[11px] text-slate-400">
            6M Implied Fwd
          </div>
          <div className="mt-1 flex items-baseline gap-1.5">
            <span className="font-mono-tabular text-lg font-bold text-amber-400">
              ${curve.sixMonthImplied.toFixed(2)}
            </span>
            <span className="text-[11px] text-slate-500">/hr</span>
          </div>
          <div className="font-mono-tabular mt-0.5 text-[11px] text-slate-400">
            Spread{" "}
            {Math.round((curve.sixMonthImplied - curve.sixMonthTerm) * 100)} bps
          </div>
        </div>
      </div>

      {/* Chart Area */}
      <div className="mt-4">
        {view === "index" ? (
          <IndexLineChart
            points={series.series["90D"]}
            unit={series.unit}
            height={210}
          />
        ) : (
          <ForwardCurveChart
            points={curve.points}
            horizonMonths={36}
            height={210}
          />
        )}
      </div>

      <div className="mt-3 flex items-center justify-between border-t border-white/[0.06] pt-3 text-xs">
        <span className="font-mono-tabular text-slate-400">
          Settled Daily 16:00 EST · IOSCO Methodology
        </span>
        <Link
          href={
            view === "index"
              ? `/products/comp-index?ticker=${series.ticker}`
              : `/products/forward-curve?gpu=${gpu}`
          }
          className="inline-flex items-center gap-1 font-medium text-sky-400 hover:text-sky-300"
        >
          Open Terminal View
          <ArrowUpRight className="h-3.5 w-3.5" />
        </Link>
      </div>
    </div>
  );
}
