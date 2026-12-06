"use client";

import React, { useState } from "react";
import { FORWARD_CURVES } from "@/data/marketData";
import { ForwardCurveChart } from "@/components/charts/ForwardCurveChart";
import { TrendingDown, TrendingUp, Activity } from "lucide-react";

type CurveGpu = "H100" | "B200" | "A100";

interface ForwardCurveClientProps {
  initialGpu?: string;
}

export function ForwardCurveClient({ initialGpu }: ForwardCurveClientProps) {
  const normalizedGpu: CurveGpu =
    initialGpu === "B200" || initialGpu === "A100" ? initialGpu : "H100";

  const [gpu, setGpu] = useState<CurveGpu>(normalizedGpu);
  const [horizon, setHorizon] = useState<6 | 36>(36);

  const curve = FORWARD_CURVES[gpu];
  const spread6m = Math.round((curve.sixMonthImplied - curve.sixMonthTerm) * 100);

  return (
    <div className="space-y-8">
      {/* Controls & KPI Cards */}
      <div className="rounded-2xl border border-white/[0.08] bg-[#0D111A] p-6">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/[0.08] pb-5">
          <div className="flex flex-wrap items-center gap-2">
            {(["H100", "B200", "A100"] as CurveGpu[]).map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setGpu(item)}
                className={`font-mono-tabular rounded-xl border px-4 py-2 text-sm font-semibold transition ${
                  gpu === item
                    ? "border-sky-400/60 bg-sky-400/15 text-sky-300"
                    : "border-white/[0.08] bg-[#06080D] text-slate-400 hover:text-white"
                }`}
              >
                {item} Curve
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2 rounded-lg border border-white/10 bg-[#06080D] p-1">
            {([6, 36] as const).map((m) => (
              <button
                key={m}
                type="button"
                onClick={() => setHorizon(m)}
                className={`font-mono-tabular rounded-md px-3.5 py-1.5 text-xs font-semibold transition ${
                  horizon === m
                    ? "bg-sky-400 text-slate-950"
                    : "text-slate-400 hover:text-white"
                }`}
              >
                {m}M Horizon
              </button>
            ))}
          </div>
        </div>

        {/* Metrics Row */}
        <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-xl border border-white/[0.06] bg-[#06080D] p-4">
            <div className="font-mono-tabular text-xs text-slate-400">
              Spot Index ({curve.ticker})
            </div>
            <div className="font-mono-tabular mt-1 text-2xl font-bold text-white">
              ${curve.spotPrice.toFixed(2)}
              <span className="text-xs font-normal text-slate-500">/hr</span>
            </div>
          </div>

          <div className="rounded-xl border border-sky-400/30 bg-sky-400/5 p-4">
            <div className="font-mono-tabular text-xs text-sky-300">
              6-Month Term Rate
            </div>
            <div className="font-mono-tabular mt-1 text-2xl font-bold text-sky-400">
              ${curve.sixMonthTerm.toFixed(2)}
              <span className="text-xs font-normal text-slate-400">/hr</span>
            </div>
          </div>

          <div className="rounded-xl border border-amber-500/30 bg-amber-500/5 p-4">
            <div className="font-mono-tabular text-xs text-amber-300">
              6-Month Implied Forward
            </div>
            <div className="font-mono-tabular mt-1 text-2xl font-bold text-amber-400">
              ${curve.sixMonthImplied.toFixed(2)}
              <span className="text-xs font-normal text-slate-400">/hr</span>
            </div>
            <div className="font-mono-tabular mt-1 text-[11px] text-slate-400">
              Basis vs Term: {spread6m > 0 ? `+${spread6m}` : spread6m} bps
            </div>
          </div>

          <div className="rounded-xl border border-white/[0.06] bg-[#06080D] p-4">
            <div className="flex items-center justify-between text-xs text-slate-400">
              <span>Curve Regime</span>
              {curve.regime === "Backwardation" ? (
                <TrendingDown className="h-4 w-4 text-amber-400" />
              ) : curve.regime === "Contango" ? (
                <TrendingUp className="h-4 w-4 text-emerald-400" />
              ) : (
                <Activity className="h-4 w-4 text-sky-400" />
              )}
            </div>
            <div className="mt-1 text-lg font-bold text-white">
              {curve.regime}
            </div>
            <p className="mt-1 text-[11px] leading-snug text-slate-400">
              {curve.regimeSummary}
            </p>
          </div>
        </div>

        {/* Interactive Dual-Curve SVG Chart */}
        <div className="mt-6">
          <ForwardCurveChart
            points={curve.points}
            horizonMonths={horizon}
            height={300}
          />
        </div>
      </div>

      {/* Full Monthly Tenor Table (M0 through M36) */}
      <div className="rounded-2xl border border-white/[0.08] bg-[#0D111A] p-6">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="text-lg font-semibold text-white">
              Full Monthly Tenor Schedule ({gpu} · Month 0 – Month 36)
            </h2>
            <p className="text-xs text-slate-400">
              No-arbitrage implied forward rates derived from adjacent term
              structure contracts.
            </p>
          </div>
          <span className="font-mono-tabular rounded border border-white/10 bg-[#06080D] px-3 py-1 text-xs text-sky-400">
            37 Monthly Tenors
          </span>
        </div>

        <div className="max-h-[420px] overflow-auto rounded-xl border border-white/[0.06]">
          <table className="w-full text-left text-xs">
            <thead className="sticky top-0 bg-[#090D16] font-mono-tabular text-slate-400">
              <tr className="border-b border-white/[0.08]">
                <th className="px-4 py-3">Tenor</th>
                <th className="px-4 py-3 text-right">
                  Term Structure ($/GPU-hr)
                </th>
                <th className="px-4 py-3 text-right">
                  Implied Forward ($/GPU-hr)
                </th>
                <th className="px-4 py-3 text-right">Spread (bps)</th>
                <th className="px-4 py-3 text-right">Implied Structure</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/[0.05] bg-[#06080D] font-mono-tabular">
              {curve.points.map((row) => {
                const isContango = row.spreadBps > 0;
                return (
                  <tr key={row.month} className="hover:bg-white/[0.02]">
                    <td className="px-4 py-2.5 font-semibold text-white">
                      {row.month === 0 ? "M0 (Spot)" : `Month ${row.month}`}
                    </td>
                    <td className="px-4 py-2.5 text-right text-sky-400">
                      ${row.termRate.toFixed(2)}
                    </td>
                    <td className="px-4 py-2.5 text-right text-amber-400">
                      ${row.impliedForward.toFixed(2)}
                    </td>
                    <td
                      className={`px-4 py-2.5 text-right ${
                        isContango ? "text-emerald-400" : "text-rose-400"
                      }`}
                    >
                      {isContango ? `+${row.spreadBps}` : row.spreadBps} bps
                    </td>
                    <td className="px-4 py-2.5 text-right font-sans text-slate-400">
                      {row.month === 0
                        ? "Spot Parity"
                        : isContango
                        ? "Contango"
                        : "Backwardation"}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
