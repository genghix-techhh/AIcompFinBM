"use client";

import React, { useState } from "react";
import {
  computePriceIqDistribution,
  type PriceIqGpu,
  type PriceIqRegion,
  type PriceIqProviderClass,
  type PriceIqTerm,
} from "@/data/marketData";
import { SlidersHorizontal, CheckCircle2, AlertCircle } from "lucide-react";

const GPUS: PriceIqGpu[] = ["B200", "H100 SXM", "H200", "A100 80GB", "MI300X"];
const REGIONS: PriceIqRegion[] = ["US-East", "US-West", "Europe", "APAC"];
const CLASSES: PriceIqProviderClass[] = ["Neocloud", "Hyperscaler"];
const TERMS: PriceIqTerm[] = ["Spot", "On-Demand", "3-Mo", "6-Mo", "12-Mo"];

export function PriceIqClient() {
  const [gpu, setGpu] = useState<PriceIqGpu>("H100 SXM");
  const [region, setRegion] = useState<PriceIqRegion>("US-East");
  const [providerClass, setProviderClass] =
    useState<PriceIqProviderClass>("Neocloud");
  const [term, setTerm] = useState<PriceIqTerm>("6-Mo");
  const [customQuote, setCustomQuote] = useState<string>("2.95");

  const dist = computePriceIqDistribution({
    gpu,
    region,
    providerClass,
    term,
  });

  const parsedQuote = Number.parseFloat(customQuote);
  const validQuote = Number.isFinite(parsedQuote) && parsedQuote > 0;

  let quoteVerdict = "Enter a vendor quote ($/GPU-hr) to benchmark percentile.";
  let quoteTone = "text-slate-300";
  let quotePositionPct = 50;

  if (validQuote) {
    const span = Math.max(0.1, dist.p90 - dist.p10);
    quotePositionPct = Math.max(
      2,
      Math.min(98, ((parsedQuote - dist.p10) / span) * 100)
    );

    if (parsedQuote <= dist.p10) {
      quoteVerdict = `Top-Decile Deal (< P10): ${(
        ((dist.p50 - parsedQuote) / dist.p50) *
        100
      ).toFixed(1)}% below market median ($${dist.p50.toFixed(2)}).`;
      quoteTone = "text-emerald-400";
    } else if (parsedQuote <= dist.p50) {
      quoteVerdict = `Competitive Quote (P10–P50): $${(
        dist.p50 - parsedQuote
      ).toFixed(2)}/GPU-hr below median clearing rate.`;
      quoteTone = "text-sky-400";
    } else if (parsedQuote <= dist.p75) {
      quoteVerdict = `Above Median (P50–P75): +$${(
        parsedQuote - dist.p50
      ).toFixed(2)}/GPU-hr premium above market midpoint.`;
      quoteTone = "text-amber-400";
    } else {
      quoteVerdict = `Overpriced (> P75): +${(
        ((parsedQuote - dist.p50) / dist.p50) *
        100
      ).toFixed(1)}% above median. Renegotiate toward P25 ($${dist.p25.toFixed(
        2
      )}).`;
      quoteTone = "text-rose-400";
    }
  }

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
      {/* Left Parameter Controls */}
      <div className="space-y-6 rounded-2xl border border-white/[0.08] bg-[#0D111A] p-6 lg:col-span-5">
        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-sky-400">
          <SlidersHorizontal className="h-4 w-4" />
          Contract & Market Parameters
        </div>

        <div>
          <label className="mb-2 block text-xs font-medium text-slate-300">
            GPU Architecture
          </label>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
            {GPUS.map((g) => (
              <button
                key={g}
                type="button"
                onClick={() => setGpu(g)}
                className={`font-mono-tabular rounded-lg border px-3 py-2 text-xs font-semibold transition ${
                  gpu === g
                    ? "border-sky-400/60 bg-sky-400/15 text-sky-300"
                    : "border-white/[0.06] bg-[#06080D] text-slate-400 hover:text-white"
                }`}
              >
                {g}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="mb-2 block text-xs font-medium text-slate-300">
            Region
          </label>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
            {REGIONS.map((r) => (
              <button
                key={r}
                type="button"
                onClick={() => setRegion(r)}
                className={`rounded-lg border px-3 py-2 text-xs font-medium transition ${
                  region === r
                    ? "border-sky-400/60 bg-sky-400/15 text-sky-300"
                    : "border-white/[0.06] bg-[#06080D] text-slate-400 hover:text-white"
                }`}
              >
                {r}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="mb-2 block text-xs font-medium text-slate-300">
            Provider Class
          </label>
          <div className="grid grid-cols-2 gap-2">
            {CLASSES.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setProviderClass(c)}
                className={`rounded-lg border px-3 py-2 text-xs font-semibold transition ${
                  providerClass === c
                    ? "border-sky-400/60 bg-sky-400/15 text-sky-300"
                    : "border-white/[0.06] bg-[#06080D] text-slate-400 hover:text-white"
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="mb-2 block text-xs font-medium text-slate-300">
            Contract Term
          </label>
          <div className="flex flex-wrap gap-2">
            {TERMS.map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => setTerm(t)}
                className={`font-mono-tabular rounded-lg border px-3 py-2 text-xs font-medium transition ${
                  term === t
                    ? "border-sky-400/60 bg-sky-400/15 text-sky-300"
                    : "border-white/[0.06] bg-[#06080D] text-slate-400 hover:text-white"
                }`}
              >
                {t}
              </button>
            ))}
          </div>
        </div>

        <div className="border-t border-white/[0.08] pt-5">
          <label
            htmlFor="custom-quote-input"
            className="mb-2 block text-xs font-medium text-slate-300"
          >
            Benchmark Your Vendor Quote ($ / GPU-hr)
          </label>
          <input
            id="custom-quote-input"
            type="number"
            step="0.01"
            min="0.1"
            value={customQuote}
            onChange={(e) => setCustomQuote(e.target.value)}
            className="font-mono-tabular w-full rounded-xl border border-white/15 bg-[#06080D] px-4 py-2.5 text-sm text-white focus:border-sky-400 focus:outline-none"
          />
        </div>
      </div>

      {/* Right Distribution & Quote Percentile */}
      <div className="space-y-6 lg:col-span-7">
        <div className="rounded-2xl border border-white/[0.08] bg-[#0D111A] p-6">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.08] pb-4">
            <div>
              <span className="font-mono-tabular text-xs text-sky-400">
                P10–P90 CLEARING DISTRIBUTION
              </span>
              <h2 className="mt-1 text-xl font-bold text-white">
                {gpu} · {region} · {providerClass} ({term})
              </h2>
            </div>
            <span className="font-mono-tabular rounded-full border border-white/10 bg-[#06080D] px-3 py-1 text-xs text-slate-300">
              {dist.observedQuotes} verified quotes
            </span>
          </div>

          <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-5">
            {[
              { label: "P10 (Floor)", value: dist.p10, color: "text-emerald-400" },
              { label: "P25", value: dist.p25, color: "text-sky-300" },
              { label: "P50 (Median)", value: dist.p50, color: "text-white" },
              { label: "P75", value: dist.p75, color: "text-amber-300" },
              { label: "P90 (Ceiling)", value: dist.p90, color: "text-rose-400" },
            ].map((item) => (
              <div
                key={item.label}
                className="rounded-xl border border-white/[0.06] bg-[#06080D] p-3.5"
              >
                <div className="font-mono-tabular text-[11px] text-slate-400">
                  {item.label}
                </div>
                <div
                  className={`font-mono-tabular mt-1 text-xl font-bold ${item.color}`}
                >
                  ${item.value.toFixed(2)}
                </div>
                <div className="text-[10px] text-slate-500">$/GPU-hr</div>
              </div>
            ))}
          </div>

          {/* Visual Distribution Band + Marker */}
          <div className="mt-6 rounded-xl border border-white/[0.06] bg-[#06080D] p-5">
            <div className="mb-3 flex items-center justify-between text-xs text-slate-400">
              <span>Market Spread Spectrum (P10 → P90)</span>
              <span className="font-mono-tabular">
                IQR: ${dist.interquartileSpread.toFixed(2)}/hr
              </span>
            </div>
            <div className="relative h-5 w-full rounded-full bg-slate-900">
              <div className="absolute inset-y-1 left-[8%] right-[8%] rounded-full bg-gradient-to-r from-emerald-400 via-sky-400 to-rose-400 opacity-85" />
              {validQuote && (
                <div
                  style={{ left: `${quotePositionPct}%` }}
                  className="absolute top-1/2 h-7 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white shadow-[0_0_12px_#fff]"
                  title={`Your Quote: $${parsedQuote.toFixed(2)}`}
                />
              )}
            </div>
            <div className="mt-2 flex justify-between font-mono-tabular text-[11px] text-slate-400">
              <span>${dist.p10.toFixed(2)}</span>
              <span>${dist.p50.toFixed(2)}</span>
              <span>${dist.p90.toFixed(2)}</span>
            </div>
          </div>

          {/* Quote Verdict Box */}
          <div className="mt-5 rounded-xl border border-white/[0.08] bg-[#06080D] p-4">
            <div className="flex items-start gap-3">
              {validQuote && parsedQuote <= dist.p50 ? (
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-400" />
              ) : (
                <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-amber-400" />
              )}
              <div>
                <div className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                  Vendor Quote Evaluation
                </div>
                <p className={`mt-1 text-sm font-medium ${quoteTone}`}>
                  {quoteVerdict}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* 8x GPU Cluster Cost Projection */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="rounded-xl border border-white/[0.08] bg-[#0D111A] p-4">
            <div className="text-xs text-slate-400">
              8-GPU Node Monthly (Median)
            </div>
            <div className="font-mono-tabular mt-1 text-xl font-bold text-white">
              ${Math.round(dist.p50 * 8 * 730).toLocaleString()}
            </div>
            <div className="text-[11px] text-slate-500">730 hrs / month</div>
          </div>
          <div className="rounded-xl border border-white/[0.08] bg-[#0D111A] p-4">
            <div className="text-xs text-slate-400">
              128-GPU Cluster Annual (P50)
            </div>
            <div className="font-mono-tabular mt-1 text-xl font-bold text-sky-400">
              ${Math.round(dist.p50 * 128 * 8760).toLocaleString()}
            </div>
            <div className="text-[11px] text-slate-500">8,760 hrs / year</div>
          </div>
          <div className="rounded-xl border border-white/[0.08] bg-[#0D111A] p-4">
            <div className="text-xs text-slate-400">
              Annual P10 vs P50 Savings
            </div>
            <div className="font-mono-tabular mt-1 text-xl font-bold text-emerald-400">
              $
              {Math.round(
                (dist.p50 - dist.p10) * 128 * 8760
              ).toLocaleString()}
            </div>
            <div className="text-[11px] text-slate-500">
              Per 128-GPU reservation
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
