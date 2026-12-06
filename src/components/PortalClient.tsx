"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  COMP_INDEX_SERIES,
  computePriceIqDistribution,
  type PriceIqGpu,
  type PriceIqRegion,
  type PriceIqTerm,
} from "@/data/marketData";
import { IndexLineChart } from "@/components/charts/IndexLineChart";
import {
  Terminal,
  CreditCard,
  Download,
  Lock,
  CheckCircle2,
  AlertTriangle,
  Loader2,
  ArrowUpRight,
} from "lucide-react";

export interface PortalEntitlements {
  tier: "basic" | "pro";
  customerId?: string;
  customerEmail?: string;
  subscriptionStatus?: string;
  unlockedPacks: string[];
  updatedAt?: string;
}

const STORAGE_KEY = "aicompfinbm_portal_state";

export function PortalClient() {
  const [entitlements, setEntitlements] = useState<PortalEntitlements>({
    tier: "basic",
    unlockedPacks: [],
  });
  const [selectedTicker, setSelectedTicker] = useState<string>("ACFH100RT");
  const [quickGpu, setQuickGpu] = useState<PriceIqGpu>("H100 SXM");
  const [quickRegion, setQuickRegion] = useState<PriceIqRegion>("US-East");
  const [quickTerm, setQuickTerm] = useState<PriceIqTerm>("6-Mo");
  const [portalLoading, setPortalLoading] = useState(false);
  const [billingMessage, setBillingMessage] = useState<string | null>(null);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as PortalEntitlements;
        setEntitlements(parsed);
      }
    } catch {
      // Ignore storage errors
    }
  }, []);

  const activeSeries =
    COMP_INDEX_SERIES.find((s) => s.ticker === selectedTicker) ??
    COMP_INDEX_SERIES[0];

  const isPro = entitlements.tier === "pro";
  const quickDist = computePriceIqDistribution({
    gpu: quickGpu,
    region: quickRegion,
    providerClass: "Neocloud",
    term: quickTerm,
  });

  const handleOpenBillingPortal = async () => {
    setPortalLoading(true);
    setBillingMessage(null);
    try {
      const res = await fetch("/api/billing-portal", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customerId: entitlements.customerId,
          customerEmail: entitlements.customerEmail,
        }),
      });
      const data = (await res.json()) as { url?: string; error?: string };
      if (!res.ok || !data.url) {
        setBillingMessage(
          data.error ??
            "Billing Portal requires a configured STRIPE_SECRET_KEY and an active Stripe Checkout customer session."
        );
        return;
      }
      window.location.href = data.url;
    } catch {
      setBillingMessage("Could not connect to Stripe Billing Portal endpoint.");
    } finally {
      setPortalLoading(false);
    }
  };

  const handleExportSampleCsv = () => {
    const header =
      "date,ticker,name,category,settlement_price,unit,change_24h_pct,change_30d_pct\n";
    const rows = COMP_INDEX_SERIES.map(
      (s) =>
        `2026-12-01,${s.ticker},"${s.name}",${s.category},${s.currentPrice.toFixed(
          2
        )},${s.unit},${s.change24h.toFixed(1)},${s.change30d.toFixed(1)}`
    ).join("\n");
    const blob = new Blob([header + rows], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = isPro
      ? "AIcompFinBM_Pro_Settlement_Feed.csv"
      : "AIcompFinBM_Sample_Settlement_Feed.csv";
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-8">
      {/* Terminal Status Bar */}
      <div className="flex flex-col justify-between gap-4 rounded-2xl border border-white/[0.08] bg-[#0D111A] p-6 lg:flex-row lg:items-center">
        <div>
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="inline-flex items-center gap-1.5 font-mono-tabular text-xs font-semibold uppercase tracking-wider text-sky-400">
              <Terminal className="h-4 w-4" />
              AIcompFinBM Client Terminal
            </span>
            {isPro ? (
              <span className="inline-flex items-center gap-1 rounded-full border border-emerald-500/35 bg-emerald-500/15 px-3 py-0.5 font-mono-tabular text-xs font-semibold text-emerald-300">
                <CheckCircle2 className="h-3.5 w-3.5" />
                Pro Terminal Active{" "}
                {entitlements.subscriptionStatus
                  ? `(${entitlements.subscriptionStatus})`
                  : ""}
              </span>
            ) : (
              <span className="rounded-full border border-white/15 bg-white/[0.04] px-3 py-0.5 font-mono-tabular text-xs font-medium text-slate-300">
                Basic Tier (Free Forever)
              </span>
            )}
          </div>
          <p className="mt-2 text-sm text-slate-400">
            {isPro
              ? "Full 8-year CompIndex™ history, 36-month Forward Curves, and unlimited CompPriceIQ™ enabled."
              : "Viewing 30D CompIndex™ history and sample lookups. Upgrade to Pro (7-day free trial) for 8-year history and 36M curves."}
          </p>
          {entitlements.unlockedPacks.length > 0 && (
            <div className="mt-2 flex flex-wrap gap-2">
              {entitlements.unlockedPacks.map((pack) => (
                <span
                  key={pack}
                  className="font-mono-tabular rounded border border-sky-400/30 bg-sky-400/10 px-2 py-0.5 text-[11px] text-sky-300"
                >
                  Unlocked Pack: {pack}
                </span>
              ))}
            </div>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={handleExportSampleCsv}
            className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#06080D] px-4 py-2 text-xs font-semibold text-white transition hover:border-sky-400/60"
          >
            <Download className="h-3.5 w-3.5 text-sky-400" />
            {isPro ? "Download CSV Feed" : "Download Sample CSV"}
          </button>

          <button
            type="button"
            onClick={handleOpenBillingPortal}
            disabled={portalLoading}
            className="inline-flex items-center gap-2 rounded-full border border-sky-400/50 bg-sky-400/10 px-4 py-2 text-xs font-semibold text-sky-300 transition hover:bg-sky-400 hover:text-slate-950 disabled:opacity-60"
          >
            {portalLoading ? (
              <Loader2 className="h-3.5 w-3.5 animate-spin" />
            ) : (
              <CreditCard className="h-3.5 w-3.5" />
            )}
            Manage Billing (Stripe Portal)
          </button>

          {!isPro && (
            <Link
              href="/pricing"
              className="inline-flex items-center gap-1 rounded-full bg-sky-400 px-5 py-2 text-xs font-semibold text-slate-950 transition hover:bg-sky-300"
            >
              Start 7-Day Pro Trial
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          )}
          <Link
            href="/admin"
            className="inline-flex items-center gap-1 rounded-full border border-white/15 px-4 py-2 text-xs font-semibold text-slate-300 transition hover:border-sky-400/60 hover:text-white"
          >
            Admin
          </Link>
        </div>
      </div>

      {billingMessage && (
        <div className="rounded-xl border border-amber-500/35 bg-amber-500/10 p-4 text-xs text-amber-200">
          <div className="flex items-start gap-2.5">
            <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
            <div>
              <p className="font-semibold text-amber-300">
                Stripe Customer Portal Notice
              </p>
              <p className="mt-1 leading-relaxed">{billingMessage}</p>
            </div>
          </div>
        </div>
      )}

      {/* Main Terminal Grid */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Live Watchlist */}
        <div className="rounded-2xl border border-white/[0.08] bg-[#0D111A] p-5 lg:col-span-5">
          <div className="mb-3 flex items-center justify-between">
            <h2 className="text-sm font-semibold text-white">
              CompIndex™ Live Watchlist (11 Series)
            </h2>
            <span className="font-mono-tabular text-[11px] text-emerald-400">
              ● 16:00 EST
            </span>
          </div>
          <div className="divide-y divide-white/[0.06]">
            {COMP_INDEX_SERIES.map((item) => {
              const active = item.ticker === selectedTicker;
              const pos = item.change24h >= 0;
              return (
                <button
                  key={item.ticker}
                  type="button"
                  onClick={() => setSelectedTicker(item.ticker)}
                  className={`flex w-full items-center justify-between px-2.5 py-2.5 text-left transition ${
                    active ? "bg-sky-400/10" : "hover:bg-white/[0.02]"
                  }`}
                >
                  <div>
                    <div className="font-mono-tabular text-xs font-bold text-white">
                      {item.ticker}
                    </div>
                    <div className="text-[11px] text-slate-400">
                      {item.shortName}
                    </div>
                  </div>
                  <div className="text-right font-mono-tabular">
                    <div className="text-xs font-semibold text-white">
                      ${item.currentPrice.toFixed(2)}{" "}
                      <span className="text-[10px] text-slate-500">
                        {item.unit}
                      </span>
                    </div>
                    <div
                      className={`text-[11px] ${
                        pos ? "text-emerald-400" : "text-rose-400"
                      }`}
                    >
                      {pos ? "+" : ""}
                      {item.change24h.toFixed(1)}%
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right: Active Index Chart + Quick CompPriceIQ */}
        <div className="space-y-6 lg:col-span-7">
          <div className="rounded-2xl border border-white/[0.08] bg-[#0D111A] p-6">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
              <div>
                <span className="font-mono-tabular text-xs text-sky-400">
                  {activeSeries.ticker}
                </span>
                <h3 className="text-lg font-bold text-white">
                  {activeSeries.name}
                </h3>
              </div>
              <div className="flex items-center gap-2 font-mono-tabular text-xs">
                <span className="rounded border border-white/10 bg-[#06080D] px-2.5 py-1 text-slate-300">
                  Window: {isPro ? "ALL (8-Yr Full)" : "30D (Basic)"}
                </span>
                {!isPro && (
                  <Link
                    href="/pricing"
                    className="inline-flex items-center gap-1 rounded border border-sky-400/30 bg-sky-400/10 px-2.5 py-1 text-sky-300 hover:bg-sky-400/20"
                  >
                    <Lock className="h-3 w-3" />
                    Unlock 8-Yr
                  </Link>
                )}
              </div>
            </div>

            <IndexLineChart
              points={activeSeries.series[isPro ? "ALL" : "30D"]}
              unit={activeSeries.unit}
              height={230}
            />
          </div>

          {/* Quick CompPriceIQ Widget */}
          <div className="rounded-2xl border border-white/[0.08] bg-[#0D111A] p-6">
            <div className="mb-4 flex items-center justify-between">
              <div>
                <span className="font-mono-tabular text-xs text-sky-400">
                  COMPPRICEIQ™ QUICK LOOKUP
                </span>
                <h3 className="text-base font-bold text-white">
                  Instant Neocloud P10 / P50 / P90 Quote Check
                </h3>
              </div>
              <Link
                href="/products/price-iq"
                className="text-xs font-medium text-sky-400 hover:text-sky-300"
              >
                Full Simulator →
              </Link>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
              <select
                value={quickGpu}
                onChange={(e) => setQuickGpu(e.target.value as PriceIqGpu)}
                className="rounded-lg border border-white/10 bg-[#06080D] px-3 py-2 text-xs text-white focus:border-sky-400 focus:outline-none"
              >
                <option value="B200">B200</option>
                <option value="H100 SXM">H100 SXM</option>
                <option value="H200">H200</option>
                <option value="A100 80GB">A100 80GB</option>
                <option value="MI300X">MI300X</option>
              </select>

              <select
                value={quickRegion}
                onChange={(e) => setQuickRegion(e.target.value as PriceIqRegion)}
                className="rounded-lg border border-white/10 bg-[#06080D] px-3 py-2 text-xs text-white focus:border-sky-400 focus:outline-none"
              >
                <option value="US-East">US-East</option>
                <option value="US-West">US-West</option>
                <option value="Europe">Europe</option>
                <option value="APAC">APAC</option>
              </select>

              <select
                value={quickTerm}
                onChange={(e) => setQuickTerm(e.target.value as PriceIqTerm)}
                className="rounded-lg border border-white/10 bg-[#06080D] px-3 py-2 text-xs text-white focus:border-sky-400 focus:outline-none"
              >
                <option value="Spot">Spot</option>
                <option value="On-Demand">On-Demand</option>
                <option value="3-Mo">3-Mo</option>
                <option value="6-Mo">6-Mo</option>
                <option value="12-Mo">12-Mo</option>
              </select>
            </div>

            <div className="mt-4 grid grid-cols-3 gap-3 font-mono-tabular">
              <div className="rounded-xl border border-white/[0.06] bg-[#06080D] p-3">
                <div className="text-[11px] text-slate-400">P10 Floor</div>
                <div className="mt-1 text-lg font-bold text-emerald-400">
                  ${quickDist.p10.toFixed(2)}/hr
                </div>
              </div>
              <div className="rounded-xl border border-sky-400/30 bg-sky-400/10 p-3">
                <div className="text-[11px] text-sky-300">P50 Median</div>
                <div className="mt-1 text-lg font-bold text-white">
                  ${quickDist.p50.toFixed(2)}/hr
                </div>
              </div>
              <div className="rounded-xl border border-white/[0.06] bg-[#06080D] p-3">
                <div className="text-[11px] text-slate-400">P90 Ceiling</div>
                <div className="mt-1 text-lg font-bold text-amber-400">
                  ${quickDist.p90.toFixed(2)}/hr
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
