"use client";

import React, { useState } from "react";
import {
  COMP_INDEX_SERIES,
  type Timeframe,
  type CompIndexSeries,
} from "@/data/marketData";
import { IndexLineChart } from "@/components/charts/IndexLineChart";
import { ShieldCheck, Info, Download } from "lucide-react";

interface CompIndexClientProps {
  initialTicker?: string;
}

const TIMEFRAMES: Timeframe[] = ["30D", "90D", "1Y", "ALL"];

export function CompIndexClient({ initialTicker }: CompIndexClientProps) {
  const defaultSeries =
    COMP_INDEX_SERIES.find(
      (s) => s.ticker.toUpperCase() === (initialTicker ?? "").toUpperCase()
    ) ?? COMP_INDEX_SERIES[0];

  const [selectedId, setSelectedId] = useState<string>(defaultSeries.id);
  const [timeframe, setTimeframe] = useState<Timeframe>("1Y");
  const [categoryFilter, setCategoryFilter] = useState<string>("ALL");

  const filteredSeries =
    categoryFilter === "ALL"
      ? COMP_INDEX_SERIES
      : COMP_INDEX_SERIES.filter((s) => s.category === categoryFilter);

  const activeSeries: CompIndexSeries =
    COMP_INDEX_SERIES.find((s) => s.id === selectedId) ?? COMP_INDEX_SERIES[0];

  const points = activeSeries.series[timeframe];

  const handleDownloadCsv = () => {
    const csvHeader = "date,ticker,value,unit,volume_index\n";
    const csvBody = points
      .map(
        (p) =>
          `${p.date},${activeSeries.ticker},${p.value.toFixed(2)},${activeSeries.unit},${p.volumeIndex}`
      )
      .join("\n");
    const blob = new Blob([csvHeader + csvBody], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${activeSeries.ticker}_${timeframe}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
      {/* Left Series Explorer List */}
      <div className="lg:col-span-4">
        <div className="rounded-2xl border border-white/[0.08] bg-[#0D111A] p-4">
          <div className="mb-3 flex items-center justify-between">
            <h2 className="text-sm font-semibold text-white">
              11 CompIndex™ Series
            </h2>
            <span className="font-mono-tabular text-[11px] text-sky-400">
              16:00 EST
            </span>
          </div>

          <div className="mb-3 flex flex-wrap gap-1.5">
            {[
              "ALL",
              "GPU Neocloud",
              "GPU Hyperscaler",
              "Memory",
              "LLM Token",
            ].map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategoryFilter(cat)}
                className={`rounded-md px-2 py-1 text-[11px] font-medium transition ${
                  categoryFilter === cat
                    ? "bg-sky-400 text-slate-950"
                    : "border border-white/[0.06] bg-[#06080D] text-slate-400 hover:text-white"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="space-y-1.5">
            {filteredSeries.map((series) => {
              const active = series.id === activeSeries.id;
              const positive = series.change24h >= 0;
              return (
                <button
                  key={series.id}
                  type="button"
                  onClick={() => setSelectedId(series.id)}
                  className={`flex w-full items-center justify-between rounded-xl border px-3.5 py-3 text-left transition ${
                    active
                      ? "border-sky-400/60 bg-sky-400/10"
                      : "border-white/[0.05] bg-[#06080D]/80 hover:border-white/15 hover:bg-[#131926]"
                  }`}
                >
                  <div className="min-w-0 pr-2">
                    <div className="flex items-center gap-2">
                      <span className="font-mono-tabular text-xs font-bold text-white">
                        {series.ticker}
                      </span>
                      <span className="rounded bg-white/[0.05] px-1.5 py-0.5 text-[10px] text-slate-400">
                        {series.category}
                      </span>
                    </div>
                    <div className="mt-0.5 truncate text-xs text-slate-400">
                      {series.shortName}
                    </div>
                  </div>
                  <div className="shrink-0 text-right">
                    <div className="font-mono-tabular text-sm font-semibold text-white">
                      ${series.currentPrice.toFixed(2)}
                    </div>
                    <div
                      className={`font-mono-tabular text-[11px] font-medium ${
                        positive ? "text-emerald-400" : "text-rose-400"
                      }`}
                    >
                      {positive ? "+" : ""}
                      {series.change24h.toFixed(1)}%
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Right Chart & Telemetry Terminal */}
      <div className="space-y-6 lg:col-span-8">
        <div className="rounded-2xl border border-white/[0.08] bg-[#0D111A] p-6">
          <div className="flex flex-wrap items-start justify-between gap-4 border-b border-white/[0.08] pb-5">
            <div>
              <div className="flex items-center gap-2.5">
                <span className="font-mono-tabular rounded-md border border-sky-400/30 bg-sky-400/10 px-2.5 py-0.5 text-xs font-bold text-sky-400">
                  {activeSeries.ticker}
                </span>
                <span className="text-xs text-slate-400">
                  {activeSeries.coverage}
                </span>
              </div>
              <h2 className="mt-2 text-2xl font-bold text-white">
                {activeSeries.name}
              </h2>
              <p className="mt-1 max-w-2xl text-sm text-slate-400">
                {activeSeries.description}
              </p>
            </div>

            <div className="flex items-center gap-2">
              <div className="flex rounded-lg border border-white/10 bg-[#06080D] p-1">
                {TIMEFRAMES.map((tf) => (
                  <button
                    key={tf}
                    type="button"
                    onClick={() => setTimeframe(tf)}
                    className={`font-mono-tabular rounded-md px-3 py-1 text-xs font-semibold transition ${
                      timeframe === tf
                        ? "bg-sky-400 text-slate-950"
                        : "text-slate-400 hover:text-white"
                    }`}
                  >
                    {tf}
                  </button>
                ))}
              </div>
              <button
                type="button"
                onClick={handleDownloadCsv}
                className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-[#06080D] px-3 py-2 text-xs font-medium text-slate-200 transition hover:border-sky-400/60 hover:text-white"
                title="Download visible series as CSV"
              >
                <Download className="h-3.5 w-3.5 text-sky-400" />
                CSV
              </button>
            </div>
          </div>

          {/* 5 KPI Metrics */}
          <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-5">
            <div className="rounded-xl border border-white/[0.06] bg-[#06080D] p-3">
              <div className="text-[11px] text-slate-400">Current Settlement</div>
              <div className="font-mono-tabular mt-1 text-xl font-bold text-white">
                ${activeSeries.currentPrice.toFixed(2)}
              </div>
              <div className="font-mono-tabular text-[11px] text-slate-500">
                {activeSeries.unit}
              </div>
            </div>

            {[
              { label: "24h Delta", val: activeSeries.change24h },
              { label: "7d Delta", val: activeSeries.change7d },
              { label: "30d Delta", val: activeSeries.change30d },
            ].map((item) => {
              const pos = item.val >= 0;
              return (
                <div
                  key={item.label}
                  className="rounded-xl border border-white/[0.06] bg-[#06080D] p-3"
                >
                  <div className="text-[11px] text-slate-400">{item.label}</div>
                  <div
                    className={`font-mono-tabular mt-1 text-xl font-bold ${
                      pos ? "text-emerald-400" : "text-rose-400"
                    }`}
                  >
                    {pos ? "+" : ""}
                    {item.val.toFixed(1)}%
                  </div>
                  <div className="font-mono-tabular text-[11px] text-slate-500">
                    vs prior close
                  </div>
                </div>
              );
            })}

            <div className="rounded-xl border border-white/[0.06] bg-[#06080D] p-3">
              <div className="text-[11px] text-slate-400">52W Range</div>
              <div className="font-mono-tabular mt-1 text-sm font-semibold text-white">
                ${activeSeries.low52w.toFixed(2)} – $
                {activeSeries.high52w.toFixed(2)}
              </div>
              <div className="font-mono-tabular text-[11px] text-slate-500">
                High / Low
              </div>
            </div>
          </div>

          {/* Interactive SVG Chart */}
          <div className="mt-6">
            <IndexLineChart
              points={points}
              unit={activeSeries.unit}
              height={290}
            />
          </div>
        </div>

        {/* Methodology Breakdown */}
        <div className="rounded-2xl border border-white/[0.08] bg-[#0D111A] p-6">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-sky-400">
            <ShieldCheck className="h-4 w-4" />
            IOSCO-Aligned Index Methodology
          </div>
          <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div className="rounded-xl border border-white/[0.06] bg-[#06080D] p-4">
              <div className="flex items-center gap-1.5 text-xs font-semibold text-white">
                <Info className="h-3.5 w-3.5 text-sky-400" />
                1. Quote Ingestion & Normalization
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
                Collects spot, on-demand, and committed-term quotes every 15
                minutes across verified Neoclouds and Hyperscalers, normalized to
                single-GPU effective hourly rates.
              </p>
            </div>
            <div className="rounded-xl border border-white/[0.06] bg-[#06080D] p-4">
              <div className="flex items-center gap-1.5 text-xs font-semibold text-white">
                <Info className="h-3.5 w-3.5 text-sky-400" />
                2. Liquidity Weighting & Winsorization
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
                Applies capacity-weighted median aggregation and trims top/bottom
                5% promotional outliers to eliminate bait pricing and illiquid
                skew.
              </p>
            </div>
            <div className="rounded-xl border border-white/[0.06] bg-[#06080D] p-4">
              <div className="flex items-center gap-1.5 text-xs font-semibold text-white">
                <Info className="h-3.5 w-3.5 text-sky-400" />
                3. Daily 16:00 EST Settlement
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
                Published daily with immutable hash verification for derivatives
                settlement, debt covenant valuation, and REST API redistribution.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
