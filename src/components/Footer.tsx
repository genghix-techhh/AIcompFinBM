"use client";

import React, { useState } from "react";
import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import { Logo } from "./Logo";

export function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail("");
  };

  return (
    <footer className="border-t border-white/[0.08] bg-[#06080D]">
      {/* Newsletter Strip */}
      <div className="border-b border-white/[0.08]">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-6 px-4 py-10 sm:px-6 lg:flex-row lg:items-center lg:px-8">
          <div className="max-w-xl">
            <p className="font-mono-tabular text-xs uppercase tracking-widest text-sky-400">
              Market Intelligence Briefing
            </p>
            <h3 className="mt-1 text-xl font-semibold tracking-tight text-white">
              Subscribe to the AIcompFinBM Research Digest
            </h3>
            <p className="mt-1 text-sm text-slate-400">
              Daily GPU clearing spreads, 36-month forward curve shifts, and
              token cost curves delivered straight to your desk.
            </p>
          </div>
          {subscribed ? (
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-4 py-2.5 text-sm text-emerald-300">
              <CheckCircle2 className="h-4 w-4" />
              Subscribed to daily 16:00 EST research briefings.
            </div>
          ) : (
            <form
              onSubmit={handleSubscribe}
              className="flex w-full max-w-md flex-col gap-2.5 sm:flex-row"
            >
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@institution.com"
                className="flex-1 rounded-full border border-white/15 bg-[#0D111A] px-4 py-2.5 text-sm text-white placeholder-slate-500 focus:border-sky-400 focus:outline-none"
              />
              <button
                type="submit"
                className="shrink-0 rounded-full bg-sky-400 px-6 py-2.5 text-sm font-semibold text-slate-950 transition hover:bg-sky-300"
              >
                Subscribe
              </button>
            </form>
          )}
        </div>
      </div>

      {/* Multi-column Directory */}
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <Logo />
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-400">
              <strong className="text-slate-200">AIcompFinBM.com</strong> is the
              institutional AI compute financial benchmark and market
              intelligence platform covering 95% of Neoclouds and 100% of
              Hyperscalers.
            </p>
            <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-3 py-1.5">
              <span className="h-2 w-2 rounded-full bg-emerald-400" />
              <span className="font-mono-tabular text-[11px] text-emerald-300">
                Market Feed Active — Updated Daily 16:00 EST
              </span>
            </div>
          </div>

          <div>
            <h4 className="font-mono-tabular text-xs font-semibold uppercase tracking-wider text-slate-300">
              Products
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-400">
              <li>
                <Link href="/products/comp-index" className="hover:text-sky-400">
                  CompIndex™
                </Link>
              </li>
              <li>
                <Link
                  href="/products/forward-curve"
                  className="hover:text-sky-400"
                >
                  GPU Forward Curve
                </Link>
              </li>
              <li>
                <Link href="/products/comp-mark" className="hover:text-sky-400">
                  CompMark™
                </Link>
              </li>
              <li>
                <Link href="/products/price-iq" className="hover:text-sky-400">
                  CompPriceIQ™
                </Link>
              </li>
              <li>
                <Link href="/products/site-iq" className="hover:text-sky-400">
                  CompSiteIQ™ & CompCarbon™
                </Link>
              </li>
              <li>
                <Link href="/products/datasets" className="hover:text-sky-400">
                  Index & Curve Datasets
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-mono-tabular text-xs font-semibold uppercase tracking-wider text-slate-300">
              Index Tickers
            </h4>
            <ul className="mt-4 space-y-2.5 font-mono-tabular text-xs text-slate-400">
              <li>
                <Link
                  href="/products/comp-index?ticker=ACFH100RT"
                  className="hover:text-sky-400"
                >
                  ACFH100RT · H100 Neocloud
                </Link>
              </li>
              <li>
                <Link
                  href="/products/comp-index?ticker=ACFB200RT"
                  className="hover:text-sky-400"
                >
                  ACFB200RT · B200 Neocloud
                </Link>
              </li>
              <li>
                <Link
                  href="/products/comp-index?ticker=ACFH200RT"
                  className="hover:text-sky-400"
                >
                  ACFH200RT · H200 Neocloud
                </Link>
              </li>
              <li>
                <Link
                  href="/products/comp-index?ticker=ACFA100RT"
                  className="hover:text-sky-400"
                >
                  ACFA100RT · A100 Neocloud
                </Link>
              </li>
              <li>
                <Link
                  href="/products/comp-index?ticker=ACFMI300RT"
                  className="hover:text-sky-400"
                >
                  ACFMI300RT · MI300X Index
                </Link>
              </li>
              <li>
                <Link
                  href="/products/comp-index?ticker=ACFLLMTK"
                  className="hover:text-sky-400"
                >
                  ACFLLMTK · LLM Token Index
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-mono-tabular text-xs font-semibold uppercase tracking-wider text-slate-300">
              Institution
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-400">
              <li>
                <Link href="/pricing" className="hover:text-sky-400">
                  Pricing & Plans
                </Link>
              </li>
              <li>
                <Link href="/portal" className="hover:text-sky-400">
                  Client Terminal
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-sky-400">
                  About AIcompFinBM
                </Link>
              </li>
              <li>
                <Link href="/about#methodology" className="hover:text-sky-400">
                  Index Methodology
                </Link>
              </li>
              <li>
                <Link href="/newsroom" className="hover:text-sky-400">
                  Newsroom & Research
                </Link>
              </li>
              <li>
                <Link href="/admin" className="hover:text-sky-400">
                  Admin Console
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/[0.08] pt-6 text-xs text-slate-500 sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} AIcompFinBM® · AIcompFinBM.com.
            IOSCO-Aligned Compute Financial Benchmarks.
          </p>
          <div className="flex flex-wrap items-center gap-5">
            <Link href="/about#methodology" className="hover:text-slate-300">
              Governance & IOSCO Controls
            </Link>
            <Link href="/pricing" className="hover:text-slate-300">
              Commercial Licensing
            </Link>
            <Link href="/portal" className="hover:text-slate-300">
              Terminal Status
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
