"use client";

import React, { createContext, useContext, useState } from "react";
import { X, CheckCircle2, Building2, ShieldCheck } from "lucide-react";

interface SalesModalContextValue {
  openSalesModal: (defaultTopic?: string) => void;
}

const SalesModalContext = createContext<SalesModalContextValue>({
  openSalesModal: () => {},
});

export function useSalesModal() {
  return useContext(SalesModalContext);
}

export function SalesModalProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [isOpen, setIsOpen] = useState(false);
  const [topic, setTopic] = useState("Enterprise Index & API Licensing");
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    fullName: "",
    workEmail: "",
    institution: "",
    segment: "Financial Institution / Trading Desk",
    notes: "",
  });

  const openSalesModal = (defaultTopic?: string) => {
    if (defaultTopic) {
      setTopic(defaultTopic);
    }
    setSubmitted(false);
    setIsOpen(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await fetch("/api/sales-inquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName: form.fullName,
          workEmail: form.workEmail,
          institution: form.institution,
          segment: form.segment,
          topic,
          notes: form.notes,
        }),
      });
    } catch {
      // Non-blocking fallback
    }
    setSubmitted(true);
  };

  return (
    <SalesModalContext.Provider value={{ openSalesModal }}>
      {children}
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="sales-modal-title"
        >
          <div className="relative w-full max-w-lg rounded-2xl border border-white/10 bg-[#0D111A] p-6 shadow-2xl shadow-sky-500/10 sm:p-8">
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              className="absolute right-4 top-4 rounded-lg border border-white/10 p-1.5 text-slate-400 transition hover:border-white/20 hover:text-white"
              aria-label="Close sales modal"
            >
              <X className="h-4 w-4" />
            </button>

            {submitted ? (
              <div className="py-6 text-center">
                <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full border border-emerald-500/30 bg-emerald-500/10 text-emerald-400">
                  <CheckCircle2 className="h-6 w-6" />
                </div>
                <h3
                  id="sales-modal-title"
                  className="text-xl font-semibold text-white"
                >
                  Institutional Desk Request Received
                </h3>
                <p className="mt-2 text-sm text-slate-300">
                  Our quantitative coverage team has logged your inquiry for{" "}
                  <span className="font-medium text-sky-400">{topic}</span> and
                  will respond to{" "}
                  <span className="font-mono-tabular text-white">
                    {form.workEmail || "your work email"}
                  </span>{" "}
                  within 1 business day.
                </p>
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  className="mt-6 rounded-full bg-sky-400 px-6 py-2.5 text-sm font-semibold text-slate-950 transition hover:bg-sky-300"
                >
                  Return to Terminal
                </button>
              </div>
            ) : (
              <div>
                <div className="mb-5 flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-sky-400">
                  <Building2 className="h-3.5 w-3.5" />
                  Institutional Sales & Index Licensing
                </div>
                <h3
                  id="sales-modal-title"
                  className="text-2xl font-semibold tracking-tight text-white"
                >
                  Talk to the AIcompFinBM Desk
                </h3>
                <p className="mt-1.5 text-sm text-slate-400">
                  Request custom API feeds, settlement index licensing, or
                  multi-node CompMark™ enterprise deployments.
                </p>

                <form onSubmit={handleSubmit} className="mt-5 space-y-4">
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <div>
                      <label className="mb-1 block text-xs font-medium text-slate-300">
                        Full Name
                      </label>
                      <input
                        type="text"
                        required
                        value={form.fullName}
                        onChange={(e) =>
                          setForm({ ...form, fullName: e.target.value })
                        }
                        placeholder="Alex Mercer"
                        className="w-full rounded-lg border border-white/10 bg-[#06080D] px-3 py-2 text-sm text-white placeholder-slate-500 focus:border-sky-400 focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="mb-1 block text-xs font-medium text-slate-300">
                        Work Email
                      </label>
                      <input
                        type="email"
                        required
                        value={form.workEmail}
                        onChange={(e) =>
                          setForm({ ...form, workEmail: e.target.value })
                        }
                        placeholder="alex@fund.com"
                        className="w-full rounded-lg border border-white/10 bg-[#06080D] px-3 py-2 text-sm text-white placeholder-slate-500 focus:border-sky-400 focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <div>
                      <label className="mb-1 block text-xs font-medium text-slate-300">
                        Organization
                      </label>
                      <input
                        type="text"
                        required
                        value={form.institution}
                        onChange={(e) =>
                          setForm({ ...form, institution: e.target.value })
                        }
                        placeholder="Quant Capital / Hyperscale Ops"
                        className="w-full rounded-lg border border-white/10 bg-[#06080D] px-3 py-2 text-sm text-white placeholder-slate-500 focus:border-sky-400 focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="mb-1 block text-xs font-medium text-slate-300">
                        Client Segment
                      </label>
                      <select
                        value={form.segment}
                        onChange={(e) =>
                          setForm({ ...form, segment: e.target.value })
                        }
                        className="w-full rounded-lg border border-white/10 bg-[#06080D] px-3 py-2 text-sm text-white focus:border-sky-400 focus:outline-none"
                      >
                        <option>Financial Institution / Trading Desk</option>
                        <option>Enterprise Compute Buyer</option>
                        <option>Data Center / Neocloud Operator</option>
                        <option>Infrastructure Credit / Private Equity</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="mb-1 block text-xs font-medium text-slate-300">
                      Topic / Requirements
                    </label>
                    <input
                      type="text"
                      value={topic}
                      onChange={(e) => setTopic(e.target.value)}
                      className="w-full rounded-lg border border-white/10 bg-[#06080D] px-3 py-2 text-sm text-white focus:border-sky-400 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="mb-1 block text-xs font-medium text-slate-300">
                      Notes (Optional)
                    </label>
                    <textarea
                      rows={2}
                      value={form.notes}
                      onChange={(e) =>
                        setForm({ ...form, notes: e.target.value })
                      }
                      placeholder="Specify GPU models, historical lookback, or settlement feed requirements..."
                      className="w-full rounded-lg border border-white/10 bg-[#06080D] px-3 py-2 text-sm text-white placeholder-slate-500 focus:border-sky-400 focus:outline-none"
                    />
                  </div>

                  <div className="flex items-center justify-between pt-2">
                    <span className="inline-flex items-center gap-1.5 text-xs text-slate-400">
                      <ShieldCheck className="h-3.5 w-3.5 text-sky-400" />
                      IOSCO-aligned benchmark support
                    </span>
                    <button
                      type="submit"
                      className="rounded-full bg-sky-400 px-6 py-2.5 text-sm font-semibold text-slate-950 transition hover:bg-sky-300"
                    >
                      Request Briefing
                    </button>
                  </div>
                </form>
              </div>
            )}
          </div>
        </div>
      )}
    </SalesModalContext.Provider>
  );
}
