"use client";

import React, { useState } from "react";
import { DATASET_CATALOG } from "@/data/marketData";
import { StripeCheckoutButton } from "@/components/StripeCheckoutButton";
import { Database, FileCode2, FileSpreadsheet } from "lucide-react";

export function DatasetsClient() {
  const [selectedPackId, setSelectedPackId] = useState<string>(
    DATASET_CATALOG[0].id
  );
  const [previewFormat, setPreviewFormat] = useState<"csv" | "json">("csv");

  const activePack =
    DATASET_CATALOG.find((d) => d.id === selectedPackId) ?? DATASET_CATALOG[0];

  return (
    <div className="space-y-8">
      {/* Dataset Pack Cards */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {DATASET_CATALOG.map((pack) => {
          const selected = pack.id === activePack.id;
          return (
            <div
              key={pack.id}
              className={`flex flex-col justify-between rounded-2xl border p-6 transition ${
                selected
                  ? "border-sky-400/60 bg-[#0D111A]"
                  : "border-white/[0.08] bg-[#0D111A]/75 hover:border-white/20"
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono-tabular rounded border border-sky-400/30 bg-sky-400/10 px-2 py-0.5 text-[11px] font-semibold text-sky-400">
                    {pack.ticker}
                  </span>
                  <span className="font-mono-tabular text-xs text-slate-400">
                    {pack.format}
                  </span>
                </div>
                <h2 className="mt-3 text-lg font-bold text-white">
                  {pack.name}
                </h2>
                <p className="mt-2 text-xs leading-relaxed text-slate-400">
                  {pack.description}
                </p>

                <dl className="mt-4 space-y-2 border-t border-white/[0.06] pt-4 text-xs">
                  <div className="flex justify-between">
                    <dt className="text-slate-500">Coverage</dt>
                    <dd className="text-right text-slate-200">{pack.coverage}</dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-slate-500">Cadence</dt>
                    <dd className="font-mono-tabular text-slate-200">
                      {pack.cadence}
                    </dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-slate-500">Volume</dt>
                    <dd className="font-mono-tabular text-sky-300">
                      {pack.rows}
                    </dd>
                  </div>
                </dl>
              </div>

              <div className="mt-6 space-y-3 border-t border-white/[0.06] pt-5">
                <div className="flex items-baseline justify-between">
                  <span className="text-xs text-slate-400">One-Time Access</span>
                  <span className="font-mono-tabular text-2xl font-bold text-white">
                    {pack.priceLabel}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedPackId(pack.id)}
                  className="w-full rounded-full border border-white/15 py-2 text-xs font-semibold text-slate-200 transition hover:border-sky-400/60 hover:text-white"
                >
                  {selected ? "Previewing Schema Below" : "Inspect Sample Schema"}
                </button>

                <StripeCheckoutButton
                  planId={pack.id}
                  planName={pack.name}
                  amountCents={pack.priceCents}
                  billingMode="payment"
                  metadata={{ dataset_ticker: pack.ticker, category: pack.category }}
                  label={`Purchase ${pack.priceLabel}`}
                />
              </div>
            </div>
          );
        })}
      </div>

      {/* Interactive Schema Previewer */}
      <div className="rounded-2xl border border-white/[0.08] bg-[#0D111A] p-6">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/[0.08] pb-4">
          <div className="flex items-center gap-2.5">
            <Database className="h-5 w-5 text-sky-400" />
            <div>
              <span className="font-mono-tabular text-xs text-sky-400">
                SCHEMA & PAYLOAD INSPECTOR — {activePack.ticker}
              </span>
              <h3 className="text-base font-semibold text-white">
                {activePack.name}
              </h3>
            </div>
          </div>

          <div className="flex rounded-lg border border-white/10 bg-[#06080D] p-1 text-xs">
            <button
              type="button"
              onClick={() => setPreviewFormat("csv")}
              className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 font-medium transition ${
                previewFormat === "csv"
                  ? "bg-sky-400 text-slate-950"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              <FileSpreadsheet className="h-3.5 w-3.5" />
              CSV Format
            </button>
            <button
              type="button"
              onClick={() => setPreviewFormat("json")}
              className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 font-medium transition ${
                previewFormat === "json"
                  ? "bg-sky-400 text-slate-950"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              <FileCode2 className="h-3.5 w-3.5" />
              REST JSON
            </button>
          </div>
        </div>

        <pre className="font-mono-tabular mt-4 overflow-x-auto rounded-xl border border-white/[0.06] bg-[#06080D] p-4 text-xs leading-relaxed text-sky-200">
          {previewFormat === "csv" ? activePack.sampleCsv : activePack.sampleJson}
        </pre>
      </div>
    </div>
  );
}
