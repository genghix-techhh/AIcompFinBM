"use client";

import React, { useState } from "react";
import { COMPMARK_BENCHMARKS } from "@/data/marketData";
import { Cpu, Zap, Thermometer, Network } from "lucide-react";

export function CompMarkClient() {
  const [gpuFilter, setGpuFilter] = useState<string>("ALL");
  const [classFilter, setClassFilter] = useState<string>("ALL");
  const [sortBy, setSortBy] = useState<"score" | "throughput" | "ttft">("score");

  const filtered = COMPMARK_BENCHMARKS.filter((row) => {
    const matchGpu = gpuFilter === "ALL" || row.gpuModel === gpuFilter;
    const matchClass =
      classFilter === "ALL" || row.providerClass === classFilter;
    return matchGpu && matchClass;
  }).sort((a, b) => {
    if (sortBy === "throughput") {
      return b.verifiedThroughputTokSec - a.verifiedThroughputTokSec;
    }
    if (sortBy === "ttft") {
      return a.ttftMs - b.ttftMs;
    }
    return b.compositeScore - a.compositeScore;
  });

  return (
    <div className="space-y-6">
      {/* Highlights Strip */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-4">
        <div className="rounded-xl border border-white/[0.08] bg-[#0D111A] p-4">
          <div className="flex items-center gap-2 text-xs text-slate-400">
            <Cpu className="h-4 w-4 text-sky-400" />
            Spec Realization Avg
          </div>
          <div className="font-mono-tabular mt-2 text-2xl font-bold text-white">
            93.4%
          </div>
          <div className="text-xs text-slate-500">
            Verified vs. Advertised FP8 TFLOPS
          </div>
        </div>
        <div className="rounded-xl border border-white/[0.08] bg-[#0D111A] p-4">
          <div className="flex items-center gap-2 text-xs text-slate-400">
            <Zap className="h-4 w-4 text-sky-400" />
            Fastest TTFT Latency
          </div>
          <div className="font-mono-tabular mt-2 text-2xl font-bold text-emerald-400">
            28 ms
          </div>
          <div className="text-xs text-slate-500">
            B200 SXM · 70B FP8 Inference
          </div>
        </div>
        <div className="rounded-xl border border-white/[0.08] bg-[#0D111A] p-4">
          <div className="flex items-center gap-2 text-xs text-slate-400">
            <Network className="h-4 w-4 text-sky-400" />
            Peak Fabric Bandwidth
          </div>
          <div className="font-mono-tabular mt-2 text-2xl font-bold text-white">
            6,180 Gbps
          </div>
          <div className="text-xs text-slate-500">
            Verified Inter-Node RDMA AllReduce
          </div>
        </div>
        <div className="rounded-xl border border-white/[0.08] bg-[#0D111A] p-4">
          <div className="flex items-center gap-2 text-xs text-slate-400">
            <Thermometer className="h-4 w-4 text-sky-400" />
            Thermal Drift Audit
          </div>
          <div className="font-mono-tabular mt-2 text-2xl font-bold text-sky-400">
            95.6 / 100
          </div>
          <div className="text-xs text-slate-500">
            Sustained 4-hr Clock Stability
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-white/[0.08] bg-[#0D111A] p-4">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-medium text-slate-400">GPU:</span>
          {["ALL", "B200 SXM", "H200 SXM", "H100 SXM", "A100 80GB", "MI300X"].map(
            (g) => (
              <button
                key={g}
                type="button"
                onClick={() => setGpuFilter(g)}
                className={`font-mono-tabular rounded-lg px-2.5 py-1.5 text-xs font-medium transition ${
                  gpuFilter === g
                    ? "bg-sky-400 text-slate-950"
                    : "border border-white/[0.06] bg-[#06080D] text-slate-400 hover:text-white"
                }`}
              >
                {g}
              </button>
            )
          )}
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-1.5">
            <span className="text-xs text-slate-400">Class:</span>
            {["ALL", "Neocloud", "Hyperscaler"].map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setClassFilter(c)}
                className={`rounded-lg px-2.5 py-1.5 text-xs font-medium transition ${
                  classFilter === c
                    ? "border border-sky-400/50 bg-sky-400/15 text-sky-300"
                    : "border border-white/[0.06] bg-[#06080D] text-slate-400 hover:text-white"
                }`}
              >
                {c}
              </button>
            ))}
          </div>

          <select
            value={sortBy}
            onChange={(e) =>
              setSortBy(e.target.value as "score" | "throughput" | "ttft")
            }
            className="rounded-lg border border-white/10 bg-[#06080D] px-3 py-1.5 text-xs text-white focus:border-sky-400 focus:outline-none"
          >
            <option value="score">Sort: CompMark™ Score</option>
            <option value="throughput">Sort: Verified Throughput</option>
            <option value="ttft">Sort: Lowest TTFT</option>
          </select>
        </div>
      </div>

      {/* Benchmark Table */}
      <div className="overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0D111A]">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="border-b border-white/[0.08] bg-[#090D16] font-mono-tabular text-slate-400">
              <tr>
                <th className="px-4 py-3.5">Provider / Region</th>
                <th className="px-4 py-3.5">GPU & VRAM</th>
                <th className="px-4 py-3.5 text-right">
                  Advertised vs. Verified TFLOPS
                </th>
                <th className="px-4 py-3.5 text-right">
                  Verified Throughput
                </th>
                <th className="px-4 py-3.5 text-right">TTFT</th>
                <th className="px-4 py-3.5 text-right">InfiniBand RDMA</th>
                <th className="px-4 py-3.5 text-right">Thermal Drift</th>
                <th className="px-4 py-3.5 text-right">Hourly Rate</th>
                <th className="px-4 py-3.5 text-right">CompMark™</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/[0.06]">
              {filtered.map((row) => {
                const realizationPct = (
                  (row.verifiedTflops / row.advertisedTflops) *
                  100
                ).toFixed(1);
                return (
                  <tr key={row.id} className="hover:bg-white/[0.02]">
                    <td className="px-4 py-3.5">
                      <div className="font-semibold text-white">
                        {row.provider}
                      </div>
                      <div className="font-mono-tabular text-[11px] text-slate-400">
                        {row.providerClass} · {row.region}
                      </div>
                    </td>
                    <td className="px-4 py-3.5 font-mono-tabular">
                      <div className="text-sky-400">{row.gpuModel}</div>
                      <div className="text-[11px] text-slate-400">
                        {row.vramGb} GB HBM
                      </div>
                    </td>
                    <td className="px-4 py-3.5 text-right font-mono-tabular">
                      <div className="text-white">
                        {row.verifiedTflops.toLocaleString()} TF{" "}
                        <span className="text-emerald-400">
                          ({realizationPct}%)
                        </span>
                      </div>
                      <div className="text-[11px] text-slate-500">
                        Spec: {row.advertisedTflops.toLocaleString()} TF
                      </div>
                    </td>
                    <td className="px-4 py-3.5 text-right font-mono-tabular font-semibold text-white">
                      {row.verifiedThroughputTokSec.toLocaleString()} tok/s
                    </td>
                    <td className="px-4 py-3.5 text-right font-mono-tabular text-slate-200">
                      {row.ttftMs} ms
                    </td>
                    <td className="px-4 py-3.5 text-right font-mono-tabular text-slate-200">
                      {row.infinibandGbps.toLocaleString()} Gbps
                    </td>
                    <td className="px-4 py-3.5 text-right font-mono-tabular text-sky-300">
                      {row.thermalDriftScore}/100
                    </td>
                    <td className="px-4 py-3.5 text-right font-mono-tabular text-slate-200">
                      ${row.hourlyIndexRate.toFixed(2)}/hr
                    </td>
                    <td className="px-4 py-3.5 text-right font-mono-tabular">
                      <span className="rounded-md border border-emerald-500/30 bg-emerald-500/10 px-2 py-1 font-bold text-emerald-400">
                        {row.compositeScore.toFixed(1)}
                      </span>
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
