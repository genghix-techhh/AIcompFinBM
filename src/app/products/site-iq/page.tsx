import type { Metadata } from "next";
import { SiteIqClient } from "@/components/products/SiteIqClient";

export const metadata: Metadata = {
  title: "CompSiteIQ™ & CompCarbon™ — Data Center Underwriting & ESG Accounting",
  description:
    "Estimate deployable GPU capacity, gross compute revenue yield, and Scope 2 kg CO2e/GPU-hr emissions across global power grids.",
};

export default function SiteIqPage() {
  return (
    <div className="bg-[#06080D] py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 max-w-3xl">
          <span className="font-mono-tabular text-xs font-semibold uppercase tracking-widest text-sky-400">
            CompSiteIQ™ & CompCarbon™
          </span>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Data Center Underwriting & ESG Carbon Accounting
          </h1>
          <p className="mt-3 text-base text-slate-400">
            Model deployable H100/B200 capacity from facility MW and PUE,
            project gross compute revenue yield, and calculate auditable Scope 2
            emissions per GPU-hour.
          </p>
        </div>

        <SiteIqClient />
      </div>
    </div>
  );
}
