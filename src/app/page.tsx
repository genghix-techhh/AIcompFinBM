import type { Metadata } from "next";
import Link from "next/link";
import {
  CheckCircle2,
  ShieldCheck,
  Database,
  Layers,
  Globe2,
  BarChart3,
} from "lucide-react";
import { HomeHeroPreview } from "@/components/HomeHeroPreview";
import { HomeProductShowcase } from "@/components/HomeProductShowcase";
import { OrbitalGlobeSvg } from "@/components/OrbitalGlobeSvg";
import { TalkToSalesButton } from "@/components/TalkToSalesButton";

export const metadata: Metadata = {
  title:
    "AIcompFinBM | GPU Performance & Financial Market Intelligence for the AI Economy",
  description:
    "Standardized daily GPU price indices, 36-month forward curves, and institutional benchmarks delivering systematic visibility across global compute markets.",
};

const PARTNERS = [
  "DRW Compute Desk",
  "Jump Quantitative",
  "NordicGrid Capital",
  "CoreFabric Labs",
  "Meridian Infrastructure",
];

const KEY_METRICS = [
  { label: "Validated Datapoints", value: "3.5M+" },
  { label: "Daily Index & Curve Series", value: "17" },
  { label: "Normalized History", value: "Up to 8 Years" },
  { label: "Market Coverage", value: "95% Neocloud · 100% Hyperscaler" },
];

export default function HomePage() {
  return (
    <div>
      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-white/[0.08] bg-[#06080D] bg-hairline-grid">
        <div className="pointer-events-none absolute inset-x-0 top-0 h-80 bg-[radial-gradient(ellipse_at_top,rgba(56,189,248,0.16),transparent_65%)]" />
        <div className="relative mx-auto max-w-7xl px-4 pb-14 pt-14 sm:px-6 lg:px-8 lg:pb-20 lg:pt-20">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-sky-400/30 bg-sky-400/10 px-3.5 py-1 text-xs font-medium text-sky-300">
                <ShieldCheck className="h-3.5 w-3.5" />
                IOSCO-Aligned Compute Financial Benchmarks
              </div>
              <h1 className="mt-5 text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-[52px] lg:leading-[1.08]">
                GPU Performance & Financial Market Intelligence for the AI
                Economy
              </h1>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
                Standardized daily GPU price indices, 36-month forward curves,
                and institutional benchmarks delivering systematic visibility
                across global compute markets.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <Link
                  href="/pricing"
                  className="rounded-full bg-sky-400 px-7 py-3 text-sm font-semibold text-slate-950 transition hover:bg-sky-300"
                >
                  Getting Started
                </Link>
                <TalkToSalesButton label="Talk to Sales" />
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-slate-400">
                <span className="font-mono-tabular">
                  ✓ 7-Day Pro Trial ($0 due today)
                </span>
                <span className="font-mono-tabular">
                  ✓ Daily 16:00 EST Settlement
                </span>
                <span className="font-mono-tabular">✓ REST API & CSV</span>
              </div>
            </div>

            <div className="lg:col-span-6">
              <HomeHeroPreview />
            </div>
          </div>

          {/* Partner Strip */}
          <div className="mt-14 border-t border-white/[0.08] pt-8">
            <p className="text-center font-mono-tabular text-[11px] uppercase tracking-[0.2em] text-slate-500">
              Trusted Across Quantitative Trading Desks, Credit Funds & AI
              Infrastructure Operators
            </p>
            <div className="mt-5 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
              {PARTNERS.map((partner) => (
                <div
                  key={partner}
                  className="flex items-center justify-center rounded-xl border border-white/[0.06] bg-[#0D111A]/60 px-4 py-3 font-mono-tabular text-xs font-semibold tracking-wider text-slate-400"
                >
                  {partner}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5 Core Product Interactive Showcase */}
      <HomeProductShowcase />

      {/* 3 Institutional Audience Pillars */}
      <section className="border-b border-white/[0.08] bg-[#06080D]">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            {/* Sticky Left Visual + Rail */}
            <div className="lg:col-span-5">
              <div className="lg:sticky lg:top-24">
                <p className="font-mono-tabular text-xs uppercase tracking-widest text-sky-400">
                  Institutional Solutions
                </p>
                <h2 className="mt-2 text-3xl font-semibold tracking-tight text-white">
                  Built for every side of the compute capital stack
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-slate-400">
                  From derivatives desks pricing compute swaps to hyperscale
                  buyers and data center credit underwriters.
                </p>
                <div className="mt-8 hidden lg:block">
                  <OrbitalGlobeSvg />
                </div>
              </div>
            </div>

            {/* 3 Vertical Pillars */}
            <div className="space-y-8 lg:col-span-7">
              <div
                id="solutions-financial"
                className="scroll-mt-24 rounded-2xl border border-white/[0.08] bg-[#0D111A] p-7"
              >
                <span className="font-mono-tabular text-xs font-semibold uppercase tracking-widest text-sky-400">
                  01 FOR FINANCIAL INSTITUTIONS
                </span>
                <h3 className="mt-2 text-2xl font-semibold text-white">
                  Understand the global compute market in real time
                </h3>
                <ul className="mt-5 space-y-3 text-sm text-slate-300">
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-sky-400" />
                    Price compute swaps, futures, and structured notes using
                    auditable CompIndex™ settlement feeds.
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-sky-400" />
                    Hedge GPU rental volatility and residual depreciation using
                    36-month Implied Forward Curves.
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-sky-400" />
                    Underwrite GPU-collateralized debt facilities and satisfy
                    ESG mandates with CompCarbon™ intensity reporting.
                  </li>
                </ul>
              </div>

              <div
                id="solutions-buyers"
                className="scroll-mt-24 rounded-2xl border border-white/[0.08] bg-[#0D111A] p-7"
              >
                <span className="font-mono-tabular text-xs font-semibold uppercase tracking-widest text-sky-400">
                  02 FOR COMPUTE BUYERS
                </span>
                <h3 className="mt-2 text-2xl font-semibold text-white">
                  Know you are getting maximum throughput per compute dollar
                </h3>
                <ul className="mt-5 space-y-3 text-sm text-slate-300">
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-sky-400" />
                    Compare Neocloud vs. Hyperscaler hourly rental and resale
                    rates across 140+ live SKUs.
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-sky-400" />
                    Validate real-world token throughput, TTFT latency, and
                    InfiniBand bandwidth before deployment with CompMark™.
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-sky-400" />
                    Negotiate committed reservations with P10–P90 regional
                    percentile visibility in CompPriceIQ™.
                  </li>
                </ul>
              </div>

              <div
                id="solutions-datacenters"
                className="scroll-mt-24 rounded-2xl border border-white/[0.08] bg-[#0D111A] p-7"
              >
                <span className="font-mono-tabular text-xs font-semibold uppercase tracking-widest text-sky-400">
                  03 FOR DATA CENTERS
                </span>
                <h3 className="mt-2 text-2xl font-semibold text-white">
                  Give institutional tenants transparency and execution proof
                </h3>
                <ul className="mt-5 space-y-3 text-sm text-slate-300">
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-sky-400" />
                    Differentiate cluster infrastructure with independently
                    verified CompMark™ thermal and bandwidth reports.
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-sky-400" />
                    Align multi-year capacity contracts and colocation pricing
                    directly to daily CompIndex™ clearing benchmarks.
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-sky-400" />
                    Win ESG-mandated enterprise AI workloads using standardized
                    CompCarbon™ Scope 2 emissions certificates.
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Metrics & Institutional Endorsements */}
      <section className="border-b border-white/[0.08] bg-[#06080D] bg-dot-grid">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono-tabular text-xs uppercase tracking-widest text-sky-400">
                Institutional Scale & Governance
              </p>
              <h2 className="mt-2 text-3xl font-semibold tracking-tight text-white">
                Backed by leaders in AI infrastructure & quantitative finance
              </h2>
            </div>
            <Link
              href="/about#methodology"
              className="text-sm font-medium text-sky-400 hover:text-sky-300"
            >
              Read Index Methodology →
            </Link>
          </div>

          {/* 4 Key Metrics */}
          <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[Database, Layers, BarChart3, Globe2].map((Icon, i) => (
              <div
                key={KEY_METRICS[i].label}
                className="rounded-xl border border-white/[0.08] bg-[#0D111A] p-6"
              >
                <Icon className="h-5 w-5 text-sky-400" />
                <div className="font-mono-tabular mt-4 text-2xl font-bold text-white">
                  {KEY_METRICS[i].value}
                </div>
                <div className="mt-1 text-xs text-slate-400">
                  {KEY_METRICS[i].label}
                </div>
              </div>
            ))}
          </div>

          {/* 2x2 Institutional Quotes & Distribution Grid */}
          <div className="mt-6 grid grid-cols-1 gap-4 lg:grid-cols-2">
            <div className="rounded-2xl border border-white/[0.08] bg-[#0D111A] p-7">
              <div className="text-3xl font-bold leading-none text-sky-400">
                “
              </div>
              <p className="mt-3 text-base leading-relaxed text-slate-200">
                Standardized daily clearing benchmarks and 36-month forward
                curves are essential for turning GPU capacity into an
                underwritable, hedgeable institutional asset class.
              </p>
              <div className="mt-5 font-mono-tabular text-xs text-slate-400">
                <span className="font-semibold text-white">
                  Managing Director, Compute Trading
                </span>{" "}
                · Quantitative Principal Liquidity Firm
              </div>
            </div>

            <div className="rounded-2xl border border-white/[0.08] bg-[#0D111A] p-7">
              <div className="text-3xl font-bold leading-none text-sky-400">
                “
              </div>
              <p className="mt-3 text-base leading-relaxed text-slate-200">
                AIcompFinBM bridges hardware telemetry with institutional index
                governance—giving credit funds, hyperscalers, and AI labs a
                single source of price truth.
              </p>
              <div className="mt-5 font-mono-tabular text-xs text-slate-400">
                <span className="font-semibold text-white">
                  Head of Infrastructure Credit
                </span>{" "}
                · Global Digital Infrastructure Fund
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="bg-[#06080D]">
        <div className="mx-auto max-w-4xl px-4 py-20 text-center sm:px-6 lg:px-8">
          <p className="font-mono-tabular text-xs uppercase tracking-widest text-sky-400">
            Start Today
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Make better compute capital decisions today
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-slate-400">
            Start your 7-day Pro trial with $0 due today, explore the free
            terminal, or license raw settlement feeds for your desk.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/pricing"
              className="rounded-full bg-sky-400 px-8 py-3 text-sm font-semibold text-slate-950 transition hover:bg-sky-300"
            >
              Getting Started
            </Link>
            <TalkToSalesButton label="Talk to Sales" />
          </div>
        </div>
      </section>
    </div>
  );
}
