import type { Metadata } from "next";
import { DatasetsClient } from "@/components/products/DatasetsClient";

export const metadata: Metadata = {
  title: "Index & Curve Datasets — Historical CSV & REST API Feeds",
  description:
    "Downloadable 8-year GPU pricing CSV datasets, 1-Month Index & Forward Curve REST API bundles, and CompSiteIQ underwriting packs.",
};

export default function DatasetsPage() {
  return (
    <div className="bg-[#06080D] py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 max-w-3xl">
          <span className="font-mono-tabular text-xs font-semibold uppercase tracking-widest text-sky-400">
            Institutional Data Feeds & Token Intelligence
          </span>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Index & Forward Curve Datasets
          </h1>
          <p className="mt-3 text-base text-slate-400">
            Inspect sample CSV and JSON schemas and unlock instant one-time
            access to normalized historical GPU pricing, 36-month curve feeds,
            and underwriting packs.
          </p>
        </div>

        <DatasetsClient />
      </div>
    </div>
  );
}
