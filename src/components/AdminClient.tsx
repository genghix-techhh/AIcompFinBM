"use client";

import React, { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import {
  ShieldCheck,
  Lock,
  LogOut,
  RefreshCw,
  CreditCard,
  Users,
  Activity,
  DollarSign,
  ExternalLink,
  XCircle,
  AlertTriangle,
  Loader2,
  Mail,
} from "lucide-react";

interface AdminOverviewData {
  stripeConfigured: boolean;
  adminEmail: string;
  stripeMode?: "test" | "live";
  balance?: {
    availableUsdCents: number;
    pendingUsdCents: number;
  };
  sessions: Array<{
    id: string;
    status: string | null;
    paymentStatus: string;
    mode: string;
    amountTotal: number;
    currency: string;
    customerEmail: string;
    customerId: string | null;
    planId: string;
    planName: string;
    createdAt: string;
  }>;
  subscriptions: Array<{
    id: string;
    customerId: string;
    status: string;
    planName: string;
    amountCents: number;
    interval: string;
    trialEnd: string | null;
    currentPeriodEnd: string;
    cancelAtPeriodEnd: boolean;
    createdAt: string;
  }>;
  customers: Array<{
    id: string;
    email: string;
    name: string;
    createdAt: string;
  }>;
  leads: Array<{
    id: string;
    fullName: string;
    workEmail: string;
    institution: string;
    segment: string;
    topic: string;
    notes: string;
    createdAt: string;
    status: string;
  }>;
  indicesCount: number;
}

interface AdminClientProps {
  initialAuthenticated: boolean;
  initialEmail?: string;
}

export function AdminClient({
  initialAuthenticated,
  initialEmail,
}: AdminClientProps) {
  const [authenticated, setAuthenticated] = useState(initialAuthenticated);
  const [adminEmail, setAdminEmail] = useState(initialEmail ?? "");
  const [emailInput, setEmailInput] = useState("admin@AIcompFinBM.com");
  const [passwordInput, setPasswordInput] = useState("");
  const [authError, setAuthError] = useState<string | null>(null);
  const [loggingIn, setLoggingIn] = useState(false);

  const [overview, setOverview] = useState<AdminOverviewData | null>(null);
  const [loadingData, setLoadingData] = useState(false);
  const [actionMsg, setActionMsg] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<
    "sessions" | "subscriptions" | "customers" | "leads"
  >("sessions");

  const fetchOverview = useCallback(async () => {
    setLoadingData(true);
    setActionMsg(null);
    try {
      const res = await fetch("/api/admin/overview", { cache: "no-store" });
      if (res.status === 401) {
        setAuthenticated(false);
        return;
      }
      const data = (await res.json()) as AdminOverviewData & {
        error?: string;
      };
      if (!res.ok) {
        setActionMsg(data.error ?? "Failed to load admin overview.");
        return;
      }
      setOverview(data);
      setAdminEmail(data.adminEmail);
    } catch {
      setActionMsg("Network error loading live Stripe & platform telemetry.");
    } finally {
      setLoadingData(false);
    }
  }, []);

  useEffect(() => {
    if (authenticated) {
      fetchOverview();
    }
  }, [authenticated, fetchOverview]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoggingIn(true);
    setAuthError(null);
    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: emailInput,
          password: passwordInput,
        }),
      });
      const data = (await res.json()) as {
        authenticated?: boolean;
        email?: string;
        error?: string;
      };
      if (!res.ok || !data.authenticated) {
        setAuthError(data.error ?? "Authentication failed.");
        return;
      }
      setAuthenticated(true);
      setAdminEmail(data.email ?? emailInput);
      setPasswordInput("");
    } catch {
      setAuthError("Unable to reach authentication endpoint.");
    } finally {
      setLoggingIn(false);
    }
  };

  const handleLogout = async () => {
    await fetch("/api/admin/logout", { method: "POST" });
    setAuthenticated(false);
    setOverview(null);
  };

  const handleCancelSubscription = async (subscriptionId: string) => {
    setActionMsg(null);
    try {
      const res = await fetch("/api/admin/billing-action", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "cancel_subscription",
          subscriptionId,
        }),
      });
      const data = (await res.json()) as { ok?: boolean; error?: string };
      if (!res.ok) {
        setActionMsg(data.error ?? "Could not cancel subscription.");
        return;
      }
      setActionMsg(`Subscription ${subscriptionId} canceled in Stripe.`);
      await fetchOverview();
    } catch {
      setActionMsg("Error canceling subscription.");
    }
  };

  const handleOpenCustomerPortal = async (customerId: string) => {
    setActionMsg(null);
    try {
      const res = await fetch("/api/admin/billing-action", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "customer_portal",
          customerId,
        }),
      });
      const data = (await res.json()) as { url?: string; error?: string };
      if (!res.ok || !data.url) {
        setActionMsg(
          data.error ??
            "Ensure Customer Portal is activated in your Stripe Test Dashboard."
        );
        return;
      }
      window.open(data.url, "_blank", "noopener,noreferrer");
    } catch {
      setActionMsg("Failed to launch Stripe Customer Portal.");
    }
  };

  if (!authenticated) {
    return (
      <div className="mx-auto max-w-md py-8">
        <div className="rounded-2xl border border-white/10 bg-[#0D111A] p-8 shadow-2xl">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-sky-400/30 bg-sky-400/10 px-3 py-1 font-mono-tabular text-[11px] font-semibold uppercase tracking-wider text-sky-300">
            <Lock className="h-3.5 w-3.5" />
            Restricted Institutional Console
          </div>
          <h1 className="text-2xl font-bold text-white">
            AIcompFinBM Admin Login
          </h1>
          <p className="mt-1.5 text-sm text-slate-400">
            Sign in with administrator credentials to inspect live Stripe
            sessions, trials, revenue, and sales inquiries.
          </p>

          <form onSubmit={handleLogin} className="mt-6 space-y-4">
            <div>
              <label
                htmlFor="admin-email"
                className="mb-1.5 block text-xs font-medium text-slate-300"
              >
                Admin Email
              </label>
              <input
                id="admin-email"
                type="email"
                required
                value={emailInput}
                onChange={(e) => setEmailInput(e.target.value)}
                placeholder="admin@AIcompFinBM.com"
                className="w-full rounded-xl border border-white/15 bg-[#06080D] px-3.5 py-2.5 text-sm text-white focus:border-sky-400 focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="admin-password"
                className="mb-1.5 block text-xs font-medium text-slate-300"
              >
                Password
              </label>
              <input
                id="admin-password"
                type="password"
                required
                value={passwordInput}
                onChange={(e) => setPasswordInput(e.target.value)}
                placeholder="••••••••••"
                className="w-full rounded-xl border border-white/15 bg-[#06080D] px-3.5 py-2.5 text-sm text-white focus:border-sky-400 focus:outline-none"
              />
            </div>

            {authError && (
              <div className="rounded-xl border border-rose-500/35 bg-rose-500/10 px-3.5 py-2.5 text-xs text-rose-300">
                {authError}
              </div>
            )}

            <button
              type="submit"
              disabled={loggingIn}
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-sky-400 py-3 text-sm font-semibold text-slate-950 transition hover:bg-sky-300 disabled:opacity-60"
            >
              {loggingIn ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Verifying Session...
                </>
              ) : (
                "Sign In to Admin Dashboard"
              )}
            </button>
          </form>
        </div>
      </div>
    );
  }

  const activeSubsCount =
    overview?.subscriptions.filter(
      (s) => s.status === "active" || s.status === "trialing"
    ).length ?? 0;

  const grossSessionUsd =
    (overview?.sessions
      .filter((s) => s.status === "complete")
      .reduce((acc, s) => acc + s.amountTotal, 0) ?? 0) / 100;

  const balanceTotalUsd =
    ((overview?.balance?.availableUsdCents ?? 0) +
      (overview?.balance?.pendingUsdCents ?? 0)) /
    100;

  return (
    <div className="space-y-8">
      {/* Header Bar */}
      <div className="flex flex-col justify-between gap-4 rounded-2xl border border-white/[0.08] bg-[#0D111A] p-6 sm:flex-row sm:items-center">
        <div>
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="inline-flex items-center gap-1.5 font-mono-tabular text-xs font-semibold uppercase tracking-wider text-sky-400">
              <ShieldCheck className="h-4 w-4" />
              AIcompFinBM Admin Console
            </span>
            {overview?.stripeConfigured && (
              <span className="font-mono-tabular rounded-full border border-emerald-500/35 bg-emerald-500/15 px-2.5 py-0.5 text-[11px] font-semibold uppercase text-emerald-300">
                Stripe {overview.stripeMode ?? "test"} Connected
              </span>
            )}
          </div>
          <h1 className="mt-1.5 text-2xl font-bold text-white">
            Billing, Subscriptions & Benchmark Operations
          </h1>
          <p className="font-mono-tabular mt-1 text-xs text-slate-400">
            Authenticated as {adminEmail}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <Link
            href="/pricing"
            className="rounded-full border border-white/15 bg-[#06080D] px-4 py-2 text-xs font-semibold text-slate-200 transition hover:border-sky-400/60"
          >
            Test Checkout (/pricing)
          </Link>
          <button
            type="button"
            onClick={fetchOverview}
            disabled={loadingData}
            className="inline-flex items-center gap-1.5 rounded-full border border-sky-400/40 bg-sky-400/10 px-4 py-2 text-xs font-semibold text-sky-300 transition hover:bg-sky-400 hover:text-slate-950"
          >
            <RefreshCw
              className={`h-3.5 w-3.5 ${loadingData ? "animate-spin" : ""}`}
            />
            Sync Stripe
          </button>
          <button
            type="button"
            onClick={handleLogout}
            className="inline-flex items-center gap-1.5 rounded-full border border-rose-500/30 bg-rose-500/10 px-4 py-2 text-xs font-semibold text-rose-300 transition hover:bg-rose-500/20"
          >
            <LogOut className="h-3.5 w-3.5" />
            Sign Out
          </button>
        </div>
      </div>

      {actionMsg && (
        <div className="flex items-center gap-2 rounded-xl border border-amber-500/35 bg-amber-500/10 px-4 py-3 text-xs text-amber-200">
          <AlertTriangle className="h-4 w-4 shrink-0 text-amber-400" />
          <span>{actionMsg}</span>
        </div>
      )}

      {/* KPI Strip */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-xl border border-white/[0.08] bg-[#0D111A] p-5">
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span>Active / Trialing Subscriptions</span>
            <Activity className="h-4 w-4 text-sky-400" />
          </div>
          <div className="font-mono-tabular mt-2 text-3xl font-bold text-white">
            {activeSubsCount}
          </div>
          <div className="mt-1 text-xs text-slate-500">
            Total subs tracked: {overview?.subscriptions.length ?? 0}
          </div>
        </div>

        <div className="rounded-xl border border-white/[0.08] bg-[#0D111A] p-5">
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span>Completed Checkout Volume</span>
            <CreditCard className="h-4 w-4 text-sky-400" />
          </div>
          <div className="font-mono-tabular mt-2 text-3xl font-bold text-emerald-400">
            ${grossSessionUsd.toLocaleString("en-US", { minimumFractionDigits: 2 })}
          </div>
          <div className="mt-1 text-xs text-slate-500">
            Recent sessions: {overview?.sessions.length ?? 0}
          </div>
        </div>

        <div className="rounded-xl border border-white/[0.08] bg-[#0D111A] p-5">
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span>Stripe Balance (Avail + Pending)</span>
            <DollarSign className="h-4 w-4 text-sky-400" />
          </div>
          <div className="font-mono-tabular mt-2 text-3xl font-bold text-white">
            ${balanceTotalUsd.toLocaleString("en-US", { minimumFractionDigits: 2 })}
          </div>
          <div className="mt-1 text-xs text-slate-500">
            Customers: {overview?.customers.length ?? 0}
          </div>
        </div>

        <div className="rounded-xl border border-white/[0.08] bg-[#0D111A] p-5">
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span>Institutional Sales Leads</span>
            <Users className="h-4 w-4 text-sky-400" />
          </div>
          <div className="font-mono-tabular mt-2 text-3xl font-bold text-sky-400">
            {overview?.leads.length ?? 0}
          </div>
          <div className="mt-1 text-xs text-slate-500">
            {overview?.indicesCount ?? 11} CompIndex™ feeds active
          </div>
        </div>
      </div>

      {/* Tab Switcher */}
      <div className="flex flex-wrap gap-2 border-b border-white/[0.08] pb-3">
        {[
          {
            id: "sessions",
            label: `Checkout Sessions (${overview?.sessions.length ?? 0})`,
          },
          {
            id: "subscriptions",
            label: `Subscriptions & Trials (${
              overview?.subscriptions.length ?? 0
            })`,
          },
          {
            id: "customers",
            label: `Stripe Customers (${overview?.customers.length ?? 0})`,
          },
          {
            id: "leads",
            label: `Sales Inquiries (${overview?.leads.length ?? 0})`,
          },
        ].map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() =>
              setActiveTab(
                tab.id as "sessions" | "subscriptions" | "customers" | "leads"
              )
            }
            className={`rounded-full px-4 py-2 text-xs font-semibold transition ${
              activeTab === tab.id
                ? "bg-sky-400 text-slate-950"
                : "border border-white/10 bg-[#0D111A] text-slate-300 hover:border-white/25"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Table Panels */}
      <div className="overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0D111A]">
        {activeTab === "sessions" && (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="border-b border-white/[0.08] bg-[#090D16] font-mono-tabular text-slate-400">
                <tr>
                  <th className="px-4 py-3.5">Session ID</th>
                  <th className="px-4 py-3.5">Plan / Pack</th>
                  <th className="px-4 py-3.5">Mode</th>
                  <th className="px-4 py-3.5">Customer</th>
                  <th className="px-4 py-3.5 text-right">Amount</th>
                  <th className="px-4 py-3.5">Status</th>
                  <th className="px-4 py-3.5 text-right">Created</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/[0.06] font-mono-tabular">
                {(overview?.sessions.length ?? 0) === 0 ? (
                  <tr>
                    <td
                      colSpan={7}
                      className="px-4 py-8 text-center font-sans text-slate-400"
                    >
                      No Stripe Checkout sessions yet. Create one from{" "}
                      <Link href="/pricing" className="text-sky-400 underline">
                        /pricing
                      </Link>
                      .
                    </td>
                  </tr>
                ) : (
                  overview?.sessions.map((s) => (
                    <tr key={s.id} className="hover:bg-white/[0.02]">
                      <td className="px-4 py-3 text-sky-300">
                        {s.id.slice(0, 22)}...
                      </td>
                      <td className="px-4 py-3 font-sans font-medium text-white">
                        {s.planName}
                      </td>
                      <td className="px-4 py-3 uppercase text-slate-300">
                        {s.mode}
                      </td>
                      <td className="px-4 py-3 text-slate-300">
                        {s.customerEmail}
                      </td>
                      <td className="px-4 py-3 text-right text-white">
                        ${(s.amountTotal / 100).toFixed(2)}
                      </td>
                      <td className="px-4 py-3">
                        <span
                          className={`rounded px-2 py-0.5 text-[11px] font-semibold ${
                            s.status === "complete"
                              ? "bg-emerald-500/15 text-emerald-300"
                              : s.status === "open"
                              ? "bg-amber-500/15 text-amber-300"
                              : "bg-slate-700/40 text-slate-400"
                          }`}
                        >
                          {s.status} ({s.paymentStatus})
                        </span>
                      </td>
                      <td className="px-4 py-3 text-right text-slate-400">
                        {new Date(s.createdAt).toLocaleString()}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        )}

        {activeTab === "subscriptions" && (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="border-b border-white/[0.08] bg-[#090D16] font-mono-tabular text-slate-400">
                <tr>
                  <th className="px-4 py-3.5">Subscription ID</th>
                  <th className="px-4 py-3.5">Plan</th>
                  <th className="px-4 py-3.5">Customer ID</th>
                  <th className="px-4 py-3.5">Status</th>
                  <th className="px-4 py-3.5 text-right">Rate</th>
                  <th className="px-4 py-3.5 text-right">Trial / Period End</th>
                  <th className="px-4 py-3.5 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/[0.06] font-mono-tabular">
                {(overview?.subscriptions.length ?? 0) === 0 ? (
                  <tr>
                    <td
                      colSpan={7}
                      className="px-4 py-8 text-center font-sans text-slate-400"
                    >
                      No Stripe subscriptions yet. Start a 7-day Pro trial on{" "}
                      <Link href="/pricing" className="text-sky-400 underline">
                        /pricing
                      </Link>
                      .
                    </td>
                  </tr>
                ) : (
                  overview?.subscriptions.map((sub) => (
                    <tr key={sub.id} className="hover:bg-white/[0.02]">
                      <td className="px-4 py-3 text-sky-300">{sub.id}</td>
                      <td className="px-4 py-3 font-sans font-medium text-white">
                        {sub.planName}
                      </td>
                      <td className="px-4 py-3 text-slate-300">
                        {sub.customerId}
                      </td>
                      <td className="px-4 py-3">
                        <span
                          className={`rounded px-2 py-0.5 text-[11px] font-semibold ${
                            sub.status === "active" || sub.status === "trialing"
                              ? "bg-emerald-500/15 text-emerald-300"
                              : "bg-rose-500/15 text-rose-300"
                          }`}
                        >
                          {sub.status}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-right text-white">
                        ${(sub.amountCents / 100).toFixed(0)}/{sub.interval}
                      </td>
                      <td className="px-4 py-3 text-right text-slate-400">
                        {new Date(
                          sub.trialEnd ?? sub.currentPeriodEnd
                        ).toLocaleDateString()}
                      </td>
                      <td className="px-4 py-3 text-right">
                        {sub.status !== "canceled" && (
                          <button
                            type="button"
                            onClick={() => handleCancelSubscription(sub.id)}
                            className="inline-flex items-center gap-1 rounded border border-rose-500/35 bg-rose-500/10 px-2.5 py-1 text-[11px] font-semibold text-rose-300 hover:bg-rose-500/20"
                          >
                            <XCircle className="h-3 w-3" />
                            Cancel
                          </button>
                        )}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        )}

        {activeTab === "customers" && (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="border-b border-white/[0.08] bg-[#090D16] font-mono-tabular text-slate-400">
                <tr>
                  <th className="px-4 py-3.5">Customer ID</th>
                  <th className="px-4 py-3.5">Email</th>
                  <th className="px-4 py-3.5">Name</th>
                  <th className="px-4 py-3.5 text-right">Created</th>
                  <th className="px-4 py-3.5 text-right">Portal</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/[0.06] font-mono-tabular">
                {(overview?.customers.length ?? 0) === 0 ? (
                  <tr>
                    <td
                      colSpan={5}
                      className="px-4 py-8 text-center font-sans text-slate-400"
                    >
                      No Stripe customers recorded yet.
                    </td>
                  </tr>
                ) : (
                  overview?.customers.map((c) => (
                    <tr key={c.id} className="hover:bg-white/[0.02]">
                      <td className="px-4 py-3 text-sky-300">{c.id}</td>
                      <td className="px-4 py-3 text-white">{c.email}</td>
                      <td className="px-4 py-3 font-sans text-slate-300">
                        {c.name}
                      </td>
                      <td className="px-4 py-3 text-right text-slate-400">
                        {new Date(c.createdAt).toLocaleDateString()}
                      </td>
                      <td className="px-4 py-3 text-right">
                        <button
                          type="button"
                          onClick={() => handleOpenCustomerPortal(c.id)}
                          className="inline-flex items-center gap-1 rounded border border-sky-400/35 bg-sky-400/10 px-2.5 py-1 text-[11px] font-semibold text-sky-300 hover:bg-sky-400/20"
                        >
                          Billing Portal
                          <ExternalLink className="h-3 w-3" />
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        )}

        {activeTab === "leads" && (
          <div className="divide-y divide-white/[0.06]">
            {overview?.leads.map((lead) => (
              <div
                key={lead.id}
                className="flex flex-col justify-between gap-3 p-5 sm:flex-row sm:items-center"
              >
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-semibold text-white">
                      {lead.fullName}
                    </span>
                    <span className="font-mono-tabular text-xs text-sky-400">
                      {lead.institution}
                    </span>
                    <span className="rounded border border-white/10 bg-white/[0.04] px-2 py-0.5 font-mono-tabular text-[10px] text-slate-300">
                      {lead.segment}
                    </span>
                  </div>
                  <div className="mt-1 flex items-center gap-2 text-xs text-slate-400">
                    <Mail className="h-3.5 w-3.5 text-slate-500" />
                    <span className="font-mono-tabular">{lead.workEmail}</span>
                    <span>· {lead.topic}</span>
                  </div>
                  {lead.notes && (
                    <p className="mt-2 text-xs text-slate-300">{lead.notes}</p>
                  )}
                </div>
                <div className="shrink-0 text-right font-mono-tabular text-xs">
                  <span className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-1 text-[11px] text-emerald-300">
                    {lead.status}
                  </span>
                  <div className="mt-1.5 text-[11px] text-slate-500">
                    {new Date(lead.createdAt).toLocaleDateString()}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
