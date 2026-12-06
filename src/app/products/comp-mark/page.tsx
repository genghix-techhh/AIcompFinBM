import type { Metadata } from "next";
import { CompMarkClient } from "@/components/products/CompMarkClient";

export const metadata: Metadata = {
  title: "CompMark™ — GPU, Cluster & LLM Inference Benchmarking",
  description:
    "Independently verified GPU throughput, TTFT latency, InfiniBand RDMA fabric bandwidth, and sustained thermal drift benchmarks across Neoclouds and Hyperscalers.",
};

export default function CompMarkPage() {
  return (
    <div className="bg-[#06080D] py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 max-w-3xl">
          <span className="font-mono-tabular text-xs font-semibold uppercase tracking-widest text-sky-400">
            CompMark™ Telemetry Suite
          </span>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Verified GPU, Cluster & LLM Inference Benchmarking
          </h1>
          <p className="mt-3 text-base text-slate-400">
            Look past datasheet claims. Audit real-world FP8 throughput,
            time-to-first-token (TTFT), inter-node InfiniBand bandwidth, and
            thermal throttling across cloud operators.
          </p>
        </div>

        <CompMarkClient />
      </div>
    </div>
  );
}
