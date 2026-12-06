"use client";

import React, { useState } from "react";
import { Building2, Leaf, Zap, DollarSign } from "lucide-react";

const GRID_REGIONS = [
  { name: "Nordic Hydro (NO/SE)", intensityKgPerKwh: 0.028, rating: "AAA" },
  { name: "Quebec Hydro (CA-QC)", intensityKgPerKwh: 0.018, rating: "AAA" },
  { name: "US-West (CAISO/ERCOT Mix)", intensityKgPerKwh: 0.245, rating: "A" },
  { name: "US-East (PJM Grid)", intensityKgPerKwh: 0.335, rating: "BBB+" },
  { name: "Central Europe (DE/NL)", intensityKgPerKwh: 0.295, rating: "A-" },
  { name: "APAC (Singapore Grid)", intensityKgPerKwh: 0.408, rating: "BBB" },
] as const;

const GPU_PROFILES = {
  "H100 SXM": { kwPerGpuWithOverhead: 1.02, hourlyRate: 3.19 },
  "B200 SXM": { kwPerGpuWithOverhead: 1.45, hourlyRate: 6.85 },
  "H200 SXM": { kwPerGpuWithOverhead: 1.05, hourlyRate: 4.12 },
} as const;

type SiteGpu = keyof typeof GPU_PROFILES;

export function SiteIqClient() {
  const [powerMw, setPowerMw] = useState<number>(48);
  const [pue, setPue] = useState<number>(1.22);
  const [regionIdx, setRegionIdx] = useState<number>(0);
  const [gpuType, setGpuType] = useState<SiteGpu>("H100 SXM");

  const region = GRID_REGIONS[regionIdx];
  const profile = GPU_PROFILES[gpuType];

  const itCriticalMw = powerMw / pue;
  const deployableGpus = Math.floor(
    (itCriticalMw * 1000) / profile.kwPerGpuWithOverhead
  );
  // 88% institutional utilization assumption
  const annualRevenueUsd =
    deployableGpus * profile.hourlyRate * 8760 * 0.88;
  const kwhPerGpuHr = profile.kwPerGpuWithOverhead * pue;
  const kgCo2ePerGpuHr = kwhPerGpuHr * region.intensityKgPerKwh;
  const annualTonsCo2e =
    (deployableGpus * kgCo2ePerGpuHr * 8760 * 0.88) / 1000;

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
      {/* Left Underwriting Inputs */}
      <div className="space-y-6 rounded-2xl border border-white/[0.08] bg-[#0D111A] p-6 lg:col-span-5">
        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-sky-400">
          <Building2 className="h-4 w-4" />
          Facility & Grid Underwriting Inputs
        </div>

        <div>
          <div className="mb-2 flex justify-between text-xs">
            <span className="font-medium text-slate-300">
              Total Facility Power Capacity
            </span>
            <span className="font-mono-tabular font-semibold text-sky-400">
              {powerMw} MW
            </span>
          </div>
          <input
            type="range"
            min={5}
            max={250}
            step={1}
            value={powerMw}
            onChange={(e) => setPowerMw(Number(e.target.value))}
            className="w-full accent-sky-400"
          />
          <div className="mt-1 flex justify-between font-mono-tabular text-[11px] text-slate-500">
            <span>5 MW</span>
            <span>125 MW</span>
            <span>250 MW</span>
          </div>
        </div>

        <div>
          <div className="mb-2 flex justify-between text-xs">
            <span className="font-medium text-slate-300">
              Design PUE (Power Usage Effectiveness)
            </span>
            <span className="font-mono-tabular font-semibold text-sky-400">
              {pue.toFixed(2)}
            </span>
          </div>
          <input
            type="range"
            min={1.08}
            max={1.65}
            step={0.01}
            value={pue}
            onChange={(e) => setPue(Number(e.target.value))}
            className="w-full accent-sky-400"
          />
          <div className="mt-1 flex justify-between font-mono-tabular text-[11px] text-slate-500">
            <span>1.08 (Direct Liquid)</span>
            <span>1.35</span>
            <span>1.65 (Legacy Air)</span>
          </div>
        </div>

        <div>
          <label className="mb-2 block text-xs font-medium text-slate-300">
            Target GPU Deployment Profile
          </label>
          <div className="grid grid-cols-3 gap-2">
            {(Object.keys(GPU_PROFILES) as SiteGpu[]).map((g) => (
              <button
                key={g}
                type="button"
                onClick={() => setGpuType(g)}
                className={`font-mono-tabular rounded-lg border px-3 py-2 text-xs font-semibold transition ${
                  gpuType === g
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
            Grid Power Mix (CompCarbon™)
          </label>
          <select
            value={regionIdx}
            onChange={(e) => setRegionIdx(Number(e.target.value))}
            className="w-full rounded-xl border border-white/15 bg-[#06080D] px-3.5 py-2.5 text-sm text-white focus:border-sky-400 focus:outline-none"
          >
            {GRID_REGIONS.map((reg, idx) => (
              <option key={reg.name} value={idx}>
                {reg.name} — {reg.intensityKgPerKwh} kg CO2e/kWh
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Right Outputs */}
      <div className="space-y-6 lg:col-span-7">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="rounded-2xl border border-white/[0.08] bg-[#0D111A] p-6">
            <div className="flex items-center justify-between text-xs text-slate-400">
              <span>Deployable {gpuType} GPUs</span>
              <Zap className="h-4 w-4 text-sky-400" />
            </div>
            <div className="font-mono-tabular mt-2 text-3xl font-bold text-white">
              {deployableGpus.toLocaleString()}
            </div>
            <div className="font-mono-tabular mt-1 text-xs text-slate-400">
              Critical IT Load: {itCriticalMw.toFixed(1)} MW ({Math.floor(deployableGpus / 8).toLocaleString()} x 8-GPU nodes)
            </div>
          </div>

          <div className="rounded-2xl border border-white/[0.08] bg-[#0D111A] p-6">
            <div className="flex items-center justify-between text-xs text-slate-400">
              <span>Est. Annual Gross Compute Yield</span>
              <DollarSign className="h-4 w-4 text-sky-400" />
            </div>
            <div className="font-mono-tabular mt-2 text-3xl font-bold text-sky-400">
              ${(annualRevenueUsd / 1_000_000).toFixed(1)}M
            </div>
            <div className="font-mono-tabular mt-1 text-xs text-slate-400">
              At ${profile.hourlyRate.toFixed(2)}/hr spot · 88% utilization
            </div>
          </div>
        </div>

        {/* CompCarbon ESG Panel */}
        <div className="rounded-2xl border border-emerald-500/25 bg-[#0D111A] p-6">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.08] pb-4">
            <div className="flex items-center gap-2">
              <Leaf className="h-5 w-5 text-emerald-400" />
              <div>
                <span className="font-mono-tabular text-xs uppercase tracking-wider text-emerald-400">
                  CompCarbon™ ESG Accounting
                </span>
                <h2 className="text-lg font-bold text-white">
                  Scope 2 Carbon Footprint ({region.name})
                </h2>
              </div>
            </div>
            <span className="font-mono-tabular rounded-full border border-emerald-500/35 bg-emerald-500/15 px-3 py-1 text-xs font-bold text-emerald-300">
              ESG Rating: {region.rating}
            </span>
          </div>

          <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div className="rounded-xl border border-white/[0.06] bg-[#06080D] p-4">
              <div className="text-xs text-slate-400">kg CO2e / GPU-hr</div>
              <div className="font-mono-tabular mt-1 text-2xl font-bold text-emerald-400">
                {kgCo2ePerGpuHr.toFixed(3)}
              </div>
              <div className="text-[11px] text-slate-500">
                Includes PUE {pue.toFixed(2)} cooling load
              </div>
            </div>

            <div className="rounded-xl border border-white/[0.06] bg-[#06080D] p-4">
              <div className="text-xs text-slate-400">
                Annual Scope 2 Emissions
              </div>
              <div className="font-mono-tabular mt-1 text-2xl font-bold text-white">
                {Math.round(annualTonsCo2e).toLocaleString()} t
              </div>
              <div className="text-[11px] text-slate-500">
                Metric tons CO2e / yr
              </div>
            </div>

            <div className="rounded-xl border border-white/[0.06] bg-[#06080D] p-4">
              <div className="text-xs text-slate-400">
                Power per GPU-hr (Wall)
              </div>
              <div className="font-mono-tabular mt-1 text-2xl font-bold text-sky-400">
                {kwhPerGpuHr.toFixed(2)} kWh
              </div>
              <div className="text-[11px] text-slate-500">
                Grid factor {region.intensityKgPerKwh} kg/kWh
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
