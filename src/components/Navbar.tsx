"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ChevronDown,
  LineChart,
  TrendingUp,
  Cpu,
  SlidersHorizontal,
  Building2,
  Database,
  Menu,
  X,
  ArrowUpRight,
  Landmark,
  Server,
  Briefcase,
  BookOpen,
  FileText,
} from "lucide-react";
import { Logo } from "./Logo";
import { useSalesModal } from "./SalesModalContext";

const PRODUCT_ITEMS = [
  {
    name: "CompIndex™",
    href: "/products/comp-index",
    ticker: "ACFH100RT",
    desc: "Daily GPU rental, RAM & LLM token price indices",
    icon: LineChart,
  },
  {
    name: "GPU Forward Curve",
    href: "/products/forward-curve",
    ticker: "36M CURVE",
    desc: "36-month term structure & implied forward rates",
    icon: TrendingUp,
  },
  {
    name: "CompMark™",
    href: "/products/comp-mark",
    ticker: "TELEMETRY",
    desc: "Verified GPU, cluster & LLM inference benchmarks",
    icon: Cpu,
  },
  {
    name: "CompPriceIQ™",
    href: "/products/price-iq",
    ticker: "P10–P90",
    desc: "Predictive GPU pricing & regional spread simulator",
    icon: SlidersHorizontal,
  },
  {
    name: "CompSiteIQ™ & CompCarbon™",
    href: "/products/site-iq",
    ticker: "ESG / MW",
    desc: "Data center underwriting & Scope 2 ESG metrics",
    icon: Building2,
  },
  {
    name: "Index & Curve Datasets",
    href: "/products/datasets",
    ticker: "CSV / API",
    desc: "Full 8-year historical CSV & REST API feeds",
    icon: Database,
  },
];

const SOLUTION_ITEMS = [
  {
    name: "For Financial Institutions",
    href: "/#solutions-financial",
    desc: "Price compute swaps, futures, debt covenants & ESG mandates",
    icon: Landmark,
  },
  {
    name: "For Compute Buyers",
    href: "/#solutions-buyers",
    desc: "Benchmark Neocloud vs. Hyperscaler throughput & rates",
    icon: Briefcase,
  },
  {
    name: "For Data Centers",
    href: "/#solutions-datacenters",
    desc: "Differentiate clusters with verified CompMark™ & CompCarbon™",
    icon: Server,
  },
];

const RESOURCE_ITEMS = [
  {
    name: "Index Methodology",
    href: "/about#methodology",
    desc: "IOSCO-aligned settlement, weighting & governance standards",
    icon: BookOpen,
  },
  {
    name: "Newsroom & Research",
    href: "/newsroom",
    desc: "Quantitative market notes, curve reports & announcements",
    icon: FileText,
  },
];

export function Navbar() {
  const pathname = usePathname();
  const { openSalesModal } = useSalesModal();
  const [openMenu, setOpenMenu] = useState<
    "products" | "solutions" | "resources" | null
  >(null);
  const [mobileOpen, setMobileOpen] = useState(false);

  const isProductsActive = pathname.startsWith("/products");
  const isPricingActive = pathname === "/pricing";
  const isResourcesActive = pathname === "/newsroom" || pathname === "/about";
  const isPortalActive = pathname === "/portal";

  return (
    <header
      className="sticky top-0 z-40 border-b border-white/[0.08] bg-[#06080D]/90 backdrop-blur-md"
      onMouseLeave={() => setOpenMenu(null)}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="shrink-0" onClick={() => setOpenMenu(null)}>
          <Logo />
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-1 lg:flex">
          <div
            className="relative"
            onMouseEnter={() => setOpenMenu("products")}
          >
            <button
              type="button"
              onClick={() =>
                setOpenMenu(openMenu === "products" ? null : "products")
              }
              className={`inline-flex items-center gap-1 rounded-lg px-3 py-2 text-sm font-medium transition ${
                isProductsActive || openMenu === "products"
                  ? "text-sky-400"
                  : "text-slate-300 hover:text-white"
              }`}
            >
              Products
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform ${
                  openMenu === "products" ? "rotate-180" : ""
                }`}
              />
            </button>
          </div>

          <div
            className="relative"
            onMouseEnter={() => setOpenMenu("solutions")}
          >
            <button
              type="button"
              onClick={() =>
                setOpenMenu(openMenu === "solutions" ? null : "solutions")
              }
              className={`inline-flex items-center gap-1 rounded-lg px-3 py-2 text-sm font-medium transition ${
                openMenu === "solutions"
                  ? "text-sky-400"
                  : "text-slate-300 hover:text-white"
              }`}
            >
              Solutions
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform ${
                  openMenu === "solutions" ? "rotate-180" : ""
                }`}
              />
            </button>
          </div>

          <Link
            href="/pricing"
            onMouseEnter={() => setOpenMenu(null)}
            className={`rounded-lg px-3 py-2 text-sm font-medium transition ${
              isPricingActive
                ? "text-sky-400"
                : "text-slate-300 hover:text-white"
            }`}
          >
            Pricing
          </Link>

          <div
            className="relative"
            onMouseEnter={() => setOpenMenu("resources")}
          >
            <button
              type="button"
              onClick={() =>
                setOpenMenu(openMenu === "resources" ? null : "resources")
              }
              className={`inline-flex items-center gap-1 rounded-lg px-3 py-2 text-sm font-medium transition ${
                isResourcesActive || openMenu === "resources"
                  ? "text-sky-400"
                  : "text-slate-300 hover:text-white"
              }`}
            >
              Resources
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform ${
                  openMenu === "resources" ? "rotate-180" : ""
                }`}
              />
            </button>
          </div>
        </nav>

        {/* Right Actions */}
        <div className="hidden items-center gap-3 lg:flex">
          <Link
            href="/portal"
            className={`inline-flex items-center gap-1 rounded-lg px-3 py-1.5 text-sm font-medium transition ${
              isPortalActive
                ? "text-sky-400"
                : "text-slate-300 hover:text-white"
            }`}
          >
            Client Portal
            <ArrowUpRight className="h-3.5 w-3.5 text-sky-400" />
          </Link>
          <button
            type="button"
            onClick={() => openSalesModal("Institutional Sales Inquiry")}
            className="rounded-full border border-white/15 px-4 py-1.5 text-sm font-medium text-slate-200 transition hover:border-sky-400/60 hover:text-white"
          >
            Talk to Sales
          </button>
          <Link
            href="/pricing"
            className="rounded-full bg-sky-400 px-4 py-1.5 text-sm font-semibold text-slate-950 transition hover:bg-sky-300"
          >
            Get Started
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen(!mobileOpen)}
          className="inline-flex items-center justify-center rounded-lg border border-white/10 p-2 text-slate-200 lg:hidden"
          aria-label="Toggle navigation menu"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Desktop Mega-Menus */}
      {openMenu === "products" && (
        <div className="absolute left-0 right-0 top-full hidden border-b border-white/10 bg-[#0A0E17]/98 shadow-2xl backdrop-blur-xl lg:block">
          <div className="mx-auto max-w-7xl px-8 py-6">
            <div className="mb-3 flex items-center justify-between">
              <span className="font-mono-tabular text-[11px] uppercase tracking-widest text-sky-400">
                AIcompFinBM Institutional Suite
              </span>
              <span className="font-mono-tabular text-[11px] text-slate-400">
                17 Daily Indices · 3.5M+ Datapoints
              </span>
            </div>
            <div className="grid grid-cols-3 gap-3">
              {PRODUCT_ITEMS.map((item) => {
                const Icon = item.icon;
                const active = pathname === item.href;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setOpenMenu(null)}
                    className={`group flex items-start gap-3 rounded-xl border p-3.5 transition ${
                      active
                        ? "border-sky-400/50 bg-sky-500/10"
                        : "border-white/[0.06] bg-[#0D111A] hover:border-sky-400/35 hover:bg-[#131926]"
                    }`}
                  >
                    <div className="mt-0.5 rounded-lg border border-sky-400/20 bg-sky-400/10 p-2 text-sky-400">
                      <Icon className="h-4 w-4" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-sm font-semibold text-white group-hover:text-sky-300">
                          {item.name}
                        </span>
                        <span className="font-mono-tabular rounded border border-white/10 bg-white/[0.03] px-1.5 py-0.5 text-[10px] text-sky-400">
                          {item.ticker}
                        </span>
                      </div>
                      <p className="mt-1 text-xs leading-relaxed text-slate-400">
                        {item.desc}
                      </p>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {openMenu === "solutions" && (
        <div className="absolute left-0 right-0 top-full hidden border-b border-white/10 bg-[#0A0E17]/98 shadow-2xl backdrop-blur-xl lg:block">
          <div className="mx-auto max-w-5xl px-8 py-6">
            <div className="mb-3 font-mono-tabular text-[11px] uppercase tracking-widest text-sky-400">
              Tailored By Market Participant
            </div>
            <div className="grid grid-cols-3 gap-4">
              {SOLUTION_ITEMS.map((item) => {
                const Icon = item.icon;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setOpenMenu(null)}
                    className="group flex items-start gap-3 rounded-xl border border-white/[0.06] bg-[#0D111A] p-4 transition hover:border-sky-400/35 hover:bg-[#131926]"
                  >
                    <div className="rounded-lg border border-sky-400/20 bg-sky-400/10 p-2 text-sky-400">
                      <Icon className="h-4 w-4" />
                    </div>
                    <div>
                      <div className="text-sm font-semibold text-white group-hover:text-sky-300">
                        {item.name}
                      </div>
                      <p className="mt-1 text-xs leading-relaxed text-slate-400">
                        {item.desc}
                      </p>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {openMenu === "resources" && (
        <div className="absolute left-0 right-0 top-full hidden border-b border-white/10 bg-[#0A0E17]/98 shadow-2xl backdrop-blur-xl lg:block">
          <div className="mx-auto max-w-4xl px-8 py-6">
            <div className="mb-3 font-mono-tabular text-[11px] uppercase tracking-widest text-sky-400">
              Governance, Methodology & Briefings
            </div>
            <div className="grid grid-cols-2 gap-4">
              {RESOURCE_ITEMS.map((item) => {
                const Icon = item.icon;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setOpenMenu(null)}
                    className="group flex items-start gap-3 rounded-xl border border-white/[0.06] bg-[#0D111A] p-4 transition hover:border-sky-400/35 hover:bg-[#131926]"
                  >
                    <div className="rounded-lg border border-sky-400/20 bg-sky-400/10 p-2 text-sky-400">
                      <Icon className="h-4 w-4" />
                    </div>
                    <div>
                      <div className="text-sm font-semibold text-white group-hover:text-sky-300">
                        {item.name}
                      </div>
                      <p className="mt-1 text-xs leading-relaxed text-slate-400">
                        {item.desc}
                      </p>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* Mobile Slide-Over Drawer */}
      {mobileOpen && (
        <div className="border-t border-white/10 bg-[#06080D] px-4 py-5 lg:hidden">
          <div className="space-y-5">
            <div>
              <p className="mb-2 font-mono-tabular text-[11px] uppercase tracking-wider text-sky-400">
                Products
              </p>
              <div className="grid grid-cols-1 gap-2">
                {PRODUCT_ITEMS.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className={`flex items-center justify-between rounded-lg border px-3 py-2.5 text-sm ${
                      pathname === item.href
                        ? "border-sky-400/50 bg-sky-500/10 text-sky-300"
                        : "border-white/[0.06] bg-[#0D111A] text-slate-200"
                    }`}
                  >
                    <span>{item.name}</span>
                    <span className="font-mono-tabular text-[11px] text-sky-400">
                      {item.ticker}
                    </span>
                  </Link>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <Link
                href="/pricing"
                onClick={() => setMobileOpen(false)}
                className="rounded-lg border border-white/[0.08] bg-[#0D111A] px-3 py-2.5 text-sm font-medium text-slate-200"
              >
                Pricing
              </Link>
              <Link
                href="/portal"
                onClick={() => setMobileOpen(false)}
                className="rounded-lg border border-white/[0.08] bg-[#0D111A] px-3 py-2.5 text-sm font-medium text-sky-400"
              >
                Client Portal
              </Link>
              <Link
                href="/newsroom"
                onClick={() => setMobileOpen(false)}
                className="rounded-lg border border-white/[0.08] bg-[#0D111A] px-3 py-2.5 text-sm font-medium text-slate-200"
              >
                Newsroom
              </Link>
              <Link
                href="/about#methodology"
                onClick={() => setMobileOpen(false)}
                className="rounded-lg border border-white/[0.08] bg-[#0D111A] px-3 py-2.5 text-sm font-medium text-slate-200"
              >
                Methodology
              </Link>
            </div>

            <div className="flex flex-col gap-2.5 pt-2">
              <Link
                href="/pricing"
                onClick={() => setMobileOpen(false)}
                className="w-full rounded-full bg-sky-400 py-2.5 text-center text-sm font-semibold text-slate-950"
              >
                Get Started
              </Link>
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  openSalesModal("Institutional Sales Inquiry");
                }}
                className="w-full rounded-full border border-white/15 py-2.5 text-center text-sm font-medium text-slate-200"
              >
                Talk to Sales
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
