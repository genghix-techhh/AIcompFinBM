"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  CheckCircle2,
  Minus,
  AlertCircle,
  ChevronDown,
  Sparkles,
} from "lucide-react";
import {
  DATASET_CATALOG,
  COMPARISON_MATRIX,
  PRICING_FAQS,
} from "@/data/marketData";
import { StripeCheckoutButton } from "@/components/StripeCheckoutButton";
import { TalkToSalesButton } from "@/components/TalkToSalesButton";

export function PricingClient() {
  const [annual, setAnnual] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const proMonthlyPrice = annual ? 848 : 998;
  const proAmountCents = annual ? 848 * 12 * 100 : 998 * 100;

  return (
    <div className="space-y-16">
      {/* Billing Toggle */}
      <div className="flex flex-col items-center justify-center gap-3">
        <div className="inline-flex items-center rounded-full border border-white/10 bg-[#0D111A] p-1">
          <button
            type="button"
            onClick={() => setAnnual(false)}
            className={`rounded-full px-5 py-2 text-xs font-semibold transition ${
              !annual
                ? "bg-sky-400 text-slate-950"
                : "text-slate-400 hover:text-white"
            }`}
          >
            Monthly Billing
          </button>
          <button
            type="button"
            onClick={() => setAnnual(true)}
            className={`inline-flex items-center gap-1.5 rounded-full px-5 py-2 text-xs font-semibold transition ${
              annual
                ? "bg-sky-400 text-slate-950"
                : "text-slate-400 hover:text-white"
            }`}
          >
            Annual Billing
            <span
              className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${
                annual
                  ? "bg-slate-950/20 text-slate-950"
                  : "bg-emerald-500/15 text-emerald-400"
              }`}
            >
              Save 15%
            </span>
          </button>
        </div>
        <p className="font-mono-tabular text-xs text-slate-400">
          Pro includes a 7-day free trial ($0 due today) · Cancel anytime in
          Stripe Billing Portal
        </p>
      </div>

      {/* 3 Core Institutional Plans */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Basic */}
        <div className="flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#0D111A] p-7">
          <div>
            <div className="font-mono-tabular text-xs font-semibold uppercase tracking-wider text-slate-400">
              Basic Tier
            </div>
            <div className="mt-3 flex items-baseline gap-2">
              <span className="font-mono-tabular text-4xl font-bold text-white">
                $0
              </span>
              <span className="text-sm text-slate-400">/ Free Forever</span>
            </div>
            <p className="mt-3 text-sm text-slate-400">
              Essential daily benchmark visibility for individual analysts and
              preliminary market checks.
            </p>

            <ul className="mt-6 space-y-3 border-t border-white/[0.08] pt-6 text-sm text-slate-300">
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-sky-400" />
                CompIndex™ 30-day rolling history
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-sky-400" />
                Limited Market Trends (no custom filters)
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-sky-400" />
                6-month Forward Curve (fixed settlement date)
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-sky-400" />
                3-month GPU Residual Value snapshot
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-sky-400" />
                1 CompSiteIQ™ credit/day & QuickMark suite
              </li>
            </ul>
          </div>

          <div className="mt-8 pt-4">
            <Link
              href="/portal"
              className="inline-flex w-full items-center justify-center rounded-full border border-white/15 py-3 text-sm font-semibold text-white transition hover:border-sky-400/60 hover:bg-white/[0.04]"
            >
              Launch Free Portal
            </Link>
          </div>
        </div>

        {/* Pro (Highlighted) */}
        <div className="relative flex flex-col justify-between rounded-2xl border-2 border-sky-400/70 bg-gradient-to-b from-[#0E1726] to-[#0D111A] p-7 shadow-[0_0_40px_rgba(56,189,248,0.14)]">
          <div className="absolute -top-3.5 right-6 inline-flex items-center gap-1 rounded-full bg-sky-400 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-slate-950">
            <Sparkles className="h-3 w-3" />
            Most Popular
          </div>

          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-mono-tabular text-xs font-semibold uppercase tracking-wider text-sky-400">
                Pro Terminal
              </span>
              <span className="font-mono-tabular rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-300">
                7-Day Free Trial · $0 due today
              </span>
            </div>

            <div className="mt-3 flex items-baseline gap-2">
              <span className="font-mono-tabular text-4xl font-bold text-white">
                ${proMonthlyPrice}
              </span>
              <span className="text-sm text-slate-400">
                / month {annual ? "(billed $10,176/yr)" : ""}
              </span>
            </div>
            <p className="mt-3 text-sm text-slate-300">
              Complete historical compute intelligence, 36-month curves, and
              unlimited underwriting tools.
            </p>

            <ul className="mt-6 space-y-3 border-t border-white/[0.08] pt-6 text-sm text-slate-200">
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-sky-400" />
                Full historical CompIndex™ (GPU, RAM & Token indices)
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-sky-400" />
                Full Market Trends filters & interactive analytics
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-sky-400" />
                36-month Forward Curve + historical date picker
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-sky-400" />
                Full GPU Residual Value (H100, A100, B200)
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-sky-400" />
                Unlimited CompPriceIQ™ & CompSiteIQ™ + CompMark™ Dashboard
              </li>
            </ul>
          </div>

          <div className="mt-8 pt-4">
            <StripeCheckoutButton
              planId={annual ? "pro-annual" : "pro-monthly"}
              planName={
                annual
                  ? "AIcompFinBM Pro (Annual · 7-Day Free Trial)"
                  : "AIcompFinBM Pro (Monthly · 7-Day Free Trial)"
              }
              amountCents={proAmountCents}
              billingMode="subscription"
              billingInterval={annual ? "year" : "month"}
              trialDays={7}
              metadata={{ tier: "pro", billing: annual ? "annual" : "monthly" }}
              label="Start 7-Day Pro Trial"
            />
          </div>
        </div>

        {/* Enterprise */}
        <div className="flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#0D111A] p-7">
          <div>
            <div className="font-mono-tabular text-xs font-semibold uppercase tracking-wider text-amber-400">
              Enterprise / Institutional License
            </div>
            <div className="mt-3 flex items-baseline gap-2">
              <span className="font-mono-tabular text-4xl font-bold text-white">
                Custom
              </span>
              <span className="text-sm text-slate-400">
                / Annual License
              </span>
            </div>
            <p className="mt-3 text-sm text-slate-400">
              Commercial index licensing, bulk historical data delivery, and
              private cluster benchmarking.
            </p>

            <ul className="mt-6 space-y-3 border-t border-white/[0.08] pt-6 text-sm text-slate-300">
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-sky-400" />
                Everything in Pro Terminal for unlimited seats
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-sky-400" />
                Raw CSV bulk exports & dedicated REST API feeds
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-sky-400" />
                Custom index licensing for swaps & derivatives settlement
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-sky-400" />
                CompMark™ Enterprise multi-node agent deployment
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-sky-400" />
                Dedicated quantitative onboarding & SLA support
              </li>
            </ul>
          </div>

          <div className="mt-8 pt-4">
            <TalkToSalesButton
              label="Talk to Sales"
              topic="Enterprise / Institutional Index License"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-sky-400/60 py-3 text-sm font-semibold text-sky-300 transition hover:bg-sky-400 hover:text-slate-950"
            />
          </div>
        </div>
      </div>

      {/* One-Time Data & Research Add-On Packs */}
      <div>
        <div className="mb-6 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
          <div>
            <span className="font-mono-tabular text-xs font-semibold uppercase tracking-widest text-sky-400">
              One-Time Payment Mode
            </span>
            <h2 className="mt-1 text-2xl font-bold text-white">
              One-Time Data & Research Add-On Packs
            </h2>
          </div>
          <Link
            href="/products/datasets"
            className="text-xs font-medium text-sky-400 hover:text-sky-300"
          >
            Inspect sample CSV / JSON schemas →
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {DATASET_CATALOG.map((pack) => (
            <div
              key={pack.id}
              className="flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#0D111A] p-6"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="font-mono-tabular text-xs font-semibold text-sky-400">
                    {pack.ticker}
                  </span>
                  <span className="font-mono-tabular text-xl font-bold text-white">
                    {pack.priceLabel}
                  </span>
                </div>
                <h3 className="mt-2 text-base font-bold text-white">
                  {pack.name}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-400">
                  {pack.description}
                </p>
              </div>
              <div className="mt-6">
                <StripeCheckoutButton
                  planId={pack.id}
                  planName={pack.name}
                  amountCents={pack.priceCents}
                  billingMode="payment"
                  metadata={{ pack_id: pack.id, ticker: pack.ticker }}
                  label={`Buy Now · ${pack.priceLabel}`}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-sky-400/50 bg-sky-400/10 px-5 py-2.5 text-xs font-semibold text-sky-300 transition hover:bg-sky-400 hover:text-slate-950"
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Full Comparison Matrix */}
      <div>
        <div className="mb-6">
          <span className="font-mono-tabular text-xs font-semibold uppercase tracking-widest text-sky-400">
            The Complete Suite
          </span>
          <h2 className="mt-1 text-2xl font-bold text-white">
            Institutional Feature Comparison Matrix
          </h2>
        </div>

        <div className="overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0D111A]">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead className="border-b border-white/[0.08] bg-[#090D16] font-mono-tabular text-slate-300">
                <tr>
                  <th className="px-5 py-4">Capability</th>
                  <th className="px-5 py-4 text-center">Basic ($0)</th>
                  <th className="px-5 py-4 text-center text-sky-400">
                    Pro ($998/mo)
                  </th>
                  <th className="px-5 py-4 text-center">Enterprise</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/[0.06]">
                {COMPARISON_MATRIX.map((row) => (
                  <tr key={row.feature} className="hover:bg-white/[0.02]">
                    <td className="px-5 py-4">
                      <span className="font-mono-tabular mr-2 rounded border border-white/10 bg-white/[0.03] px-1.5 py-0.5 text-[10px] text-sky-400">
                        {row.category}
                      </span>
                      <span className="font-medium text-white">
                        {row.feature}
                      </span>
                    </td>
                    {[
                      { state: row.basic, note: row.basicNote },
                      { state: row.pro, note: row.proNote },
                      { state: row.enterprise, note: row.enterpriseNote },
                    ].map((cell, idx) => (
                      <td key={idx} className="px-5 py-4 text-center">
                        <div className="inline-flex flex-col items-center gap-0.5">
                          {cell.state === "yes" ? (
                            <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                          ) : cell.state === "limited" ? (
                            <AlertCircle className="h-4 w-4 text-amber-400" />
                          ) : (
                            <Minus className="h-4 w-4 text-slate-600" />
                          )}
                          {cell.note && (
                            <span className="font-mono-tabular text-[11px] text-slate-400">
                              {cell.note}
                            </span>
                          )}
                        </div>
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Pricing FAQ */}
      <div className="mx-auto max-w-4xl">
        <h2 className="text-center text-2xl font-bold text-white">
          Questions about plans, trials & data licensing
        </h2>
        <div className="mt-6 space-y-3">
          {PRICING_FAQS.map((item, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div
                key={item.q}
                className="rounded-xl border border-white/[0.08] bg-[#0D111A]"
              >
                <button
                  type="button"
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                  className="flex w-full items-center justify-between px-5 py-4 text-left text-sm font-semibold text-white"
                >
                  <span>{item.q}</span>
                  <ChevronDown
                    className={`h-4 w-4 shrink-0 text-sky-400 transition-transform ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="border-t border-white/[0.06] px-5 py-4 text-sm leading-relaxed text-slate-400">
                    {item.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
